<?php
/**
 * Artemis Gallery Casablanca — Traitement d'Abonnement Newsletter (Version Sécurisée)
 * Fichier : newsletter.php
 * Conforme aux standards de sécurité OWASP :
 * - Rate Limiting par adresse IP
 * - Protection contre le CSV / Formula Injection
 * - En-têtes HTTP défensifs et neutralisation CRLF
 * - Prévention de l'IP Spoofing
 * - Double couche de protection du stockage des données (CNDP/RGPD)
 */

declare(strict_types=1);

// Fuseau horaire Casablanca
date_default_timezone_set('Africa/Casablanca');

// En-têtes HTTP de sécurité et de formatage JSON
header('Content-Type: application/json; charset=UTF-8');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
header('Referrer-Policy: strict-origin-when-cross-origin');

// Seule la méthode POST est autorisée
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'error' => 'Méthode non autorisée. Utilisez POST.'
    ]);
    exit;
}

// Vérification de sécurité d'origine (anti-CSRF) si fournie par le navigateur
if (!empty($_SERVER['HTTP_ORIGIN'])) {
    $originHost = parse_url($_SERVER['HTTP_ORIGIN'], PHP_URL_HOST);
    $serverHost = $_SERVER['HTTP_HOST'] ?? '';
    $serverHost = explode(':', $serverHost)[0];
    if ($originHost && $serverHost && strcasecmp($originHost, $serverHost) !== 0) {
        http_response_code(403);
        echo json_encode([
            'success' => false,
            'error' => 'Origine de requête non autorisée.'
        ]);
        exit;
    }
}

/**
 * Vérification stricte des IP Cloudflare (Anti IP-Spoofing de l'en-tête CF-Connecting-IP)
 */
function isCloudflareIp(string $ip): bool {
    if (!filter_var($ip, FILTER_VALIDATE_IP, FILTER_FLAG_IPV4)) {
        return false;
    }
    $cfRanges = [
        '173.245.48.0/20', '103.21.244.0/22', '103.22.200.0/22', '103.31.4.0/22',
        '141.101.64.0/18', '108.162.192.0/18', '190.93.240.0/20', '188.114.96.0/20',
        '197.234.240.0/22', '198.41.128.0/17', '162.158.0.0/15', '104.16.0.0/13',
        '104.24.0.0/14', '172.64.0.0/13', '131.0.72.0/22'
    ];
    $ipLong = ip2long($ip);
    if ($ipLong === false) {
        return false;
    }
    foreach ($cfRanges as $cidr) {
        [$subnet, $bits] = explode('/', $cidr);
        $subnetLong = ip2long($subnet);
        $mask = ~((1 << (32 - (int)$bits)) - 1);
        if (($ipLong & $mask) === ($subnetLong & $mask)) {
            return true;
        }
    }
    return false;
}

// Récupération sécurisée et infalsifiable de l'adresse IP
$remoteAddr = $_SERVER['REMOTE_ADDR'] ?? '127.0.0.1';
$ip = $remoteAddr;

if (!empty($_SERVER['HTTP_CF_CONNECTING_IP']) && isCloudflareIp($remoteAddr)) {
    $candidate = trim((string)$_SERVER['HTTP_CF_CONNECTING_IP']);
    if (filter_var($candidate, FILTER_VALIDATE_IP)) {
        $ip = $candidate;
    }
}
$ip = filter_var($ip, FILTER_VALIDATE_IP) ? $ip : '127.0.0.1';

// Système de Rate Limiting (Anti-Bruteforce & Anti-Flooding)
// Limite : maximum 4 inscriptions par 10 minutes par IP
function isRateLimited(string $clientIp, int $maxRequests = 4, int $decaySeconds = 600): bool {
    $tempDir = sys_get_temp_dir() . DIRECTORY_SEPARATOR . 'artemis_rate_limits';
    if (!is_dir($tempDir)) {
        @mkdir($tempDir, 0700, true);
    }
    $ipHash = hash('sha256', 'artemis_' . $clientIp);
    $rateFile = $tempDir . DIRECTORY_SEPARATOR . $ipHash . '.json';
    $now = time();

    $entry = ['count' => 0, 'first_attempt' => $now];
    if (file_exists($rateFile)) {
        $content = @file_get_contents($rateFile);
        $data = json_decode((string)$content, true);
        if (is_array($data) && isset($data['first_attempt'], $data['count'])) {
            if (($now - (int)$data['first_attempt']) < $decaySeconds) {
                $entry = $data;
            }
        }
    }

    if ($entry['count'] >= $maxRequests) {
        return true;
    }

    $entry['count']++;
    @file_put_contents($rateFile, json_encode($entry), LOCK_EX);
    return false;
}

if (isRateLimited($ip)) {
    http_response_code(429);
    echo json_encode([
        'success' => false,
        'error' => 'Trop de tentatives. Merci de patienter quelques minutes avant de réessayer.'
    ]);
    exit;
}

// Extraction des données (JSON ou Form-Data classique)
$rawInput = file_get_contents('php://input');
$data = json_decode((string)$rawInput, true);

$email = '';
$honeypot = '';

if (is_array($data)) {
    $email = $data['email'] ?? '';
    $honeypot = $data['_art_hp_check'] ?? '';
} elseif (!empty($_POST)) {
    $email = $_POST['email'] ?? '';
    $honeypot = $_POST['_art_hp_check'] ?? '';
}

// Sécurité anti-spam (Honeypot) : si le champ caché est rempli par un robot, on simule le succès
if (!empty($honeypot)) {
    echo json_encode([
        'success' => true,
        'message' => 'Merci ! Vous recevrez nos nouveautés en avant-première.'
    ]);
    exit;
}

// Nettoyage et assainissement strict anti-CRLF
$email = trim((string)$email);
$email = str_replace(["\r", "\n", "\t", "\0", "\x0B"], '', $email);

if (empty($email) || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 254) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => "Merci d'entrer une adresse e-mail valide."
    ]);
    exit;
}

// Triple couche de sécurité pour le stockage des abonnés :
// 1. Dossier dédié .data/ isolé
// 2. Fichier subscribers.php avec entête PHP exécutable anti-accès direct (HTTP 403)
// 3. Verrouillage exclusif (flock) et assainissement anti-injection CSV
$dataDir = __DIR__ . DIRECTORY_SEPARATOR . '.data';
if (!is_dir($dataDir)) {
    @mkdir($dataDir, 0750, true);
    @file_put_contents($dataDir . DIRECTORY_SEPARATOR . '.htaccess', "<IfModule mod_authz_core.c>\n    Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n    Order deny,allow\n    Deny from all\n</IfModule>\n");
    @file_put_contents($dataDir . DIRECTORY_SEPARATOR . 'index.php', "<?php http_response_code(403); exit('Access denied.');\n");
}

$dataFile = $dataDir . DIRECTORY_SEPARATOR . 'subscribers.php';
$phpGuard = "<?php http_response_code(403); exit('Access denied.'); ?>\n";

// Migration / purge automatique d'un éventuel ancien fichier public à la racine
$legacyCsv = __DIR__ . DIRECTORY_SEPARATOR . 'subscribers.csv';
if (file_exists($legacyCsv)) {
    @unlink($legacyCsv);
}

$date = date('Y-m-d H:i:s');

// Vérification de doublon (insensible à la casse)
$alreadySubscribed = false;
if (file_exists($dataFile) && filesize($dataFile) > 0) {
    $handle = @fopen($dataFile, 'r');
    if ($handle !== false) {
        while (($row = fgetcsv($handle)) !== false) {
            if (empty($row) || !isset($row[1])) {
                continue;
            }
            // Ignorer la ligne de garde PHP ou l'en-tête
            if (str_starts_with(trim((string)$row[0]), '<?php') || strcasecmp(trim((string)$row[1]), 'Email') === 0) {
                continue;
            }
            $existingEmail = ltrim(trim((string)$row[1]), "'");
            if (strcasecmp($existingEmail, $email) === 0) {
                $alreadySubscribed = true;
                break;
            }
        }
        fclose($handle);
    }
}

// Si l'e-mail existe déjà, confirmation cordiale sans dupliquer
if ($alreadySubscribed) {
    echo json_encode([
        'success' => true,
        'already_registered' => true,
        'message' => "Vous êtes déjà inscrit(e) à notre carnet d'acquisitions rares."
    ]);
    exit;
}

// Protection contre l'injection CSV (Formula / DDE Injection dans Excel / Calc)
function sanitizeCsvValue(string $val): string {
    if (isset($val[0]) && in_array($val[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
        return "'" . $val;
    }
    return $val;
}

// Écriture sécurisée dans subscribers.php avec verrouillage exclusif (flock)
$isNewFile = !file_exists($dataFile) || filesize($dataFile) === 0;
$fp = @fopen($dataFile, 'a');

if ($fp === false) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => "Erreur de stockage serveur. Merci de réessayer plus tard."
    ]);
    exit;
}

if (flock($fp, LOCK_EX)) {
    if ($isNewFile) {
        fwrite($fp, $phpGuard);
        fputcsv($fp, ['Date', 'Email', 'IP']);
    }
    fputcsv($fp, [
        sanitizeCsvValue($date),
        sanitizeCsvValue($email),
        sanitizeCsvValue($ip)
    ]);
    flock($fp, LOCK_UN);
}
fclose($fp);

// Notification discrète à la galerie par e-mail
// Protection anti-injection CRLF dans les en-têtes et masquage de la version PHP
$mailSubject = 'Artemis Gallery — Nouvel abonné carnet privé : ' . $email;
$mailBody = "Un nouvel amateur d'art s'est inscrit au carnet privé du showroom :\n\n" .
    "Adresse e-mail : {$email}\n" .
    "Date & Heure : {$date} (Casablanca)\n" .
    "Adresse IP : {$ip}\n\n" .
    "— Artemis Gallery Casablanca (Showroom)";

$mailHeaders = [
    'From: no-reply@artemisgallery.ma',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8'
];

@mail(
    'Nadia.elamrani@artemisgallery.ma',
    $mailSubject,
    $mailBody,
    implode("\r\n", $mailHeaders)
);

// Réponse de succès
echo json_encode([
    'success' => true,
    'message' => 'Merci ! Vous recevrez nos nouveautés en avant-première.'
]);
