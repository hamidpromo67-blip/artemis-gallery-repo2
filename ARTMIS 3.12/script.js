// Photo du fauteuil (rubrique « Meubles & Fauteuils ») hébergée en local
const FAUTEUIL_IMG = 'images/meubles-fauteuils/FAUTEUIL.webp';

    const CATEGORIES = [
      {
        id: 'nouveautes',
        label: 'NOUVEAUTÉS',
        subtitle: 'Les Dernières Arrivées du Showroom',
        era: 'Nouvelles Pièces',
        description: 'Découvrez en avant-première les dernières pièces arrivées au showroom.',
        featuredImage: 'https://i.postimg.cc/qqVjq4xt/MURANO-NW-BG.jpg',
      },
      {
        id: 'bronze-statues',
        label: 'BRONZE & STATUES',
        subtitle: 'Sculptures & Bronzes d\'Art',
        era: 'Sculpture Ancienne & Fonte d\'Art',
        description: 'Bronzes patinés, statuettes et sculptures de collection, choisis pour la finesse de leur modelé et leur présence décorative.',
        featuredImage: 'https://i.postimg.cc/R0msbStZ/Hauteur-36cm.jpg',
        introImage: 'https://i.postimg.cc/R0msbStZ/Hauteur-36cm.jpg'
      },
      {
        id: 'murano',
        label: 'MURANO',
        subtitle: 'Maîtres Verriers de Venise',
        era: 'XXe Siècle Artisanal',
        description: 'Magnifique lampe champignon en verre de Murano soufflé. Ses motifs tourbillonnants blancs diffusent une lumière douce, créant une ambiance chaleureuse.',
        featuredImage: 'https://i.postimg.cc/qqVjq4xt/MURANO-NW-BG.jpg',
      },
      {
        id: 'cristal',
        label: 'CRISTAL & VERRERIE',
        subtitle: 'Verrerie Taillée & Cristallerie d\'Art',
        era: 'Saint-Louis & Bohême',
        description: 'Élégante carafe accompagnée de sa coupe en cristal richement taillé. Les motifs géométriques profonds accrochent la lumière pour des reflets éclatants.',
        featuredImage: 'https://i.postimg.cc/15cRNTm4/CUT-CRISTAL-NW-BG.jpg',
      },
      {
        id: 'porcelaine',
        label: 'PORCELAINE',
        subtitle: 'Porcelaines Rares & Faïences d\'Art',
        era: 'Manufacture Impériale & Siècle d\'Or',
        description: 'Vase majestueux en porcelaine fine, minutieusement peint à la main avec des motifs floraux délicats et rehaussé de somptueuses finitions en or.',
        featuredImage: 'https://i.postimg.cc/vmCp7RtJ/PORCLAIN-NW-BG.jpg',
      },
      {
        id: 'argenterie',
        label: 'ARGENTERIE',
        subtitle: 'Orfèvrerie & Métal Précieux Massif',
        era: 'Poinçons Français & Anglais',
        description: 'Somptueux service à thé et café en argent massif. Ses courbes classiques et ses détails finement ciselés reflètent l\'excellence de la haute orfèvrerie.',
        featuredImage: 'https://i.postimg.cc/NFFY7qW4/TEA-SERVICE-NW-BG-UNZOOMED-TAKE.jpg',
      },
      {
        id: 'mirroirs',
        label: 'MIROIRS',
        subtitle: 'Glaces Anciennes & Laiton Doré',
        era: 'Époque Regency & Années 1950',
        description: 'Miroir classique somptueusement encadré de bois sculpté et doré à la feuille. Son fronton ajouré et ses détails rococo subliment la glace ancienne.',
        featuredImage: 'https://i.postimg.cc/pLZt0XqW/MIROIR.jpg',
        introImage: 'https://i.postimg.cc/pLZt0XqW/MIROIR.jpg'
      },
      {
        id: 'cocktails',
        label: 'COCKTAILS & CO',
        subtitle: 'Accessoires de Bar & Art de Recevoir',
        era: 'Design Rétro & Années 1950',
        description: 'Shakers, accessoires de bar et pièces de service vintage pour recevoir avec élégance.',
        featuredImage: 'https://i.postimg.cc/90T6yWDt/COCKTAILS.jpg'
      },
      {
        id: 'curiosites',
        label: 'CURIOSITÉS & VINTAGE',
        subtitle: 'Objets Insolites & Curiosités Anciennes',
        era: 'Objets de Collection & Cabinet de Curiosités',
        description: 'Objets singuliers et pièces de collection qui racontent une histoire, entre arts décoratifs et curiosités anciennes.',
        featuredImage: 'https://i.postimg.cc/W3zYwsHN/gramophone-patine-vert.jpg',
        introImage: 'https://i.postimg.cc/W3zYwsHN/gramophone-patine-vert.jpg'
      },
      {
        id: 'meubles-fauteuils',
        label: 'MEUBLES & FAUTEUILS',
        subtitle: 'Mobilier Ancien & Sièges d\'Époque',
        era: 'Styles Classiques & Pièces de Caractère',
        description: 'Fauteuils, commodes, consoles et meubles anciens sélectionnés pour leur caractère, leur patine et la qualité de leur fabrication.',
        featuredImage: FAUTEUIL_IMG,
        // Intro : dernière photo = 2e photo de Bronze & Statues (Hauteur : 32cm) ; la carte garde la photo du fauteuil
        introImage: 'https://i.postimg.cc/zfkdsswt/Hauteur-32cm.jpg'
      },
      {
        id: 'lustres',
        label: 'LUMINAIRES & ÉCLAIRAGE',
        subtitle: 'Cascades de Pampilles & Bronze Ciselé',
        era: 'Montgolfières & Style Maria-Theresia',
        description: 'Lustre spectaculaire aux multiples bras en bronze, sublimé par une généreuse cascade de pampilles en cristal qui réfractent une lumière féérique.',
        featuredImage: 'images/luminaires-eclairage/LUSTRE.webp',
      },
      {
        id: 'tableaux',
        label: 'TABLEAUX',
        subtitle: 'Peintures à l\'Huile & Toiles de Maître',
        era: 'Écoles Européennes & Orientalistes',
        description: 'Œuvre picturale contemporaine fascinante, mêlant des textures minérales organiques à de subtils éclats de feuille d\'or pour une profondeur visuelle unique.',
        featuredImage: 'https://i.postimg.cc/0yD85Gsw/UNKNOWN-03-03-11.png',
      }
    ];

    const PRODUCTS = [
      { id: 1, category: 'murano', title: 'Lampe Champignon Murano Blanche', era: 'Murano Certifié', image: 'https://i.postimg.cc/qqVjq4xt/MURANO-NW-BG.jpg', stock: 'Pièce Signée', description: 'Magnifique lampe champignon en verre de Murano soufflé. Ses motifs tourbillonnants blancs diffusent une lumière douce, créant une ambiance chaleureuse.' },
      { id: 2, category: 'cristal', title: 'Carafe & Coupe en Cristal Taillé', era: 'Cristallerie d\'Art Ciselée', image: 'https://i.postimg.cc/15cRNTm4/CUT-CRISTAL-NW-BG.jpg', stock: 'Pièce Rare', description: 'Élégante carafe accompagnée de sa coupe en cristal richement taillé. Les motifs géométriques profonds accrochent la lumière pour des reflets éclatants.' },
      { id: 3, category: 'porcelaine', title: 'Vase Floral aux Finitions d\'Or', era: 'Manufacture d\'Art', image: 'https://i.postimg.cc/vmCp7RtJ/PORCLAIN-NW-BG.jpg', stock: 'Pièce Rare', description: 'Vase majestueux en porcelaine fine, minutieusement peint à la main avec des motifs floraux délicats et rehaussé de somptueuses finitions en or.' },
      { id: 9, category: 'tableaux', title: 'Huile sur toile', dimensions: '74cm x 58cm', image: 'https://i.postimg.cc/0yD85Gsw/UNKNOWN-03-03-11.png' },
      { id: 18, category: 'tableaux', title: 'Bas Relief Huile sur bois', dimensions: '50cm x 40cm', image: 'https://i.postimg.cc/gkRjTRQz/Bas-Relief-Huile-sur-bois-50cm-x-40cm-copy.webp' },
      { id: 19, category: 'tableaux', title: 'Huile sur toile', dimensions: '142cm x 72cm', image: 'https://i.postimg.cc/CxvqSQKj/Huile-sur-toile-142cm-x-72cm.png' },
      { id: 21, category: 'tableaux', title: 'Impression sur toile', dimensions: '51cm x 43cm', image: 'https://i.postimg.cc/Z5fd4Mqy/Impression-sur-toile-43cm-x-51cm.jpg' },
      { id: 22, category: 'tableaux', title: 'Impression sur toile', dimensions: '51cm x 59cm', image: 'https://i.postimg.cc/bw6tpBvs/Impression-sur-toile-51cm-x-59cm.png' },
      { id: 23, category: 'tableaux', title: 'Sérigraphie limitée numérotée 112/125', dimensions: '78cm x 81cm', image: 'https://i.postimg.cc/C1BSfppJ/Serigraphie-limitee-numerotee-112-125-78cm-x-81cm-copy.webp' },
      { id: 24, category: 'tableaux', title: 'Huile sur toile', dimensions: '60cm x 52cm', image: 'https://i.postimg.cc/cJHw7Rwr/Huile-sur-toile-60cm-x-52cm-copy.jpg' },
      { id: 25, category: 'tableaux', title: 'Huile sur toile', dimensions: '60cm x 52cm', image: 'https://i.postimg.cc/zvhz4Zdy/Huile-sur-toile-60cm-x-52cm.jpg' },
      { id: 41, category: 'tableaux', title: 'Peinture sur soie & Huile sur toile', pieces: [{ title: 'Huile sur toile', dimensions: '2 x 30cm x 30cm' }, { title: 'Peinture sur soie', dimensions: '2 x 33cm x 25cm' }], zoom: 1.6, image: 'https://i.postimg.cc/gc8LCrZx/Whats-App-Image-2026-12-03-at-21-58-54.jpg' },
      { id: 26, category: 'tableaux', title: 'Paire Impression sur soie', dimensions: '25cm x 32cm', image: 'https://i.postimg.cc/VN9VRkxK/Paire-Impression-sur-soie-H32cm-x-L25cm.jpg' },
      { id: 27, category: 'tableaux', title: 'Sérigraphie numérotée 258/400', dimensions: '40cm x 40cm', image: 'https://i.postimg.cc/v8nGYyzW/Serigraphie-numerotee-258-400-40cm-x-40cm-copy.jpg' },
      { id: 28, category: 'tableaux', title: 'Sérigraphie numérotée 258/400', dimensions: '80cm x 40cm', image: 'https://i.postimg.cc/XJVDD0W8/Serigraphie-numerotee-258-400-80cm-x-40cm.jpg' },
      { id: 29, category: 'tableaux', title: 'Sérigraphie numérotée 354/400', dimensions: '40cm x 40cm', image: 'https://i.postimg.cc/15Zs4dCG/Serigraphie-numerotee-354-400-40cm-x-40cm-copy.jpg' },
      { id: 4, category: 'tableaux', title: 'Huile sur toile', dimensions: '50cm x 43cm', image: 'https://i.postimg.cc/0j48jcj2/BURNEY-03-11.png' },
      { id: 39, category: 'tableaux', title: 'Calligraphies Persanes', pieces: [{ title: 'Calligraphie Persane', dimensions: '44cm x 25cm' }, { title: 'Calligraphie Persane', dimensions: '29cm x 36cm' }], zoom: 2.6, zoomMax: 1.15, image: 'https://i.postimg.cc/BvW0mN4n/Calligraphie-Persane-44cm-x-25cm-Calligraphie-Persane-29cm-x-36cm.webp' },
      { id: 40, category: 'tableaux', title: 'Calligraphies Persanes', dimensions: '2 x 24cm x 31cm', zoom: 2.6, zoomMax: 1.15, infoShift: 10, image: 'https://i.postimg.cc/85KX0PMh/Calligraphies-Persanes-2-x-24cm-x-31cm.webp' },
      { id: 10, category: 'argenterie', title: 'Service à Thé en Argent Massif', era: 'Haute Orfèvrerie', image: 'https://i.postimg.cc/NFFY7qW4/TEA-SERVICE-NW-BG-UNZOOMED-TAKE.jpg', stock: 'Pièce Unique', description: 'Somptueux service à thé et café en argent massif. Ses courbes classiques et ses détails finement ciselés reflètent l\'excellence de la haute orfèvrerie.' },
      { id: 12, category: 'lustres', title: 'Lustre en Cristal', era: 'Pièce de Collection', image: 'images/luminaires-eclairage/LUSTRE.webp', stock: 'Pièce Unique', description: 'Lustre spectaculaire aux multiples bras en bronze, sublimé par une généreuse cascade de pampilles en cristal qui réfractent une lumière féérique.' },
      { id: 11, category: 'lustres', title: 'Lustre à Pampilles en Cristal', era: 'Pièce Architecturale', image: 'https://i.postimg.cc/Th8F5n9y/ECLAIRAGE-NW-BG.png', stock: 'Pièce Unique', description: 'Lustre spectaculaire aux multiples bras en bronze, sublimé par une généreuse cascade de pampilles en cristal qui réfractent une lumière féérique.' },
      { id: 13, category: 'mirroirs', title: 'Miroir Sculpté à Fronton Doré', era: 'Style Rococo', image: 'https://i.postimg.cc/pLZt0XqW/MIROIR.jpg', stock: 'Pièce d\'Apparat', description: 'Miroir classique somptueusement encadré de bois sculpté et doré à la feuille. Son fronton ajouré et ses détails rococo subliment la glace ancienne.' },
      { id: 31, category: 'bronze-statues', title: 'Hauteur : 36cm', image: 'https://i.postimg.cc/R0msbStZ/Hauteur-36cm.jpg' },
      { id: 32, category: 'bronze-statues', title: 'Hauteur : 32cm', image: 'https://i.postimg.cc/zfkdsswt/Hauteur-32cm.jpg' },
      { id: 33, category: 'bronze-statues', title: 'Hauteur : 25cm', image: 'https://i.postimg.cc/GpjMWWJn/Hauteur-25cm.jpg' },
      { id: 34, category: 'bronze-statues', title: 'Hauteur : 24cm', image: 'https://i.postimg.cc/FKvWnrSW/Hauteur-24cm.jpg' },
      { id: 35, category: 'bronze-statues', title: 'Hauteur : 16cm', image: 'https://i.postimg.cc/wBTfp6qs/Hauteur-16cm.jpg' },
      { id: 36, category: 'bronze-statues', title: 'Hauteur : 14cm', image: 'https://i.postimg.cc/mD2dBm8L/Hauteur-14cm.jpg' },
      { id: 37, category: 'bronze-statues', title: 'Hauteur : 14cm', image: 'https://i.postimg.cc/DzcC99QM/Hauteur-14cm.jpg' },
      { id: 38, category: 'bronze-statues', title: 'Hauteur : 13cm', image: 'https://i.postimg.cc/B6Qh4mMZ/Hauteur-13cm.jpg' },
      { id: 15, category: 'cocktails', title: 'Shaker Vintage en Aluminium', era: 'Design Rétro', image: 'https://i.postimg.cc/90T6yWDt/COCKTAILS.jpg', stock: 'Design Vintage', description: 'Shaker rétro en aluminium, pièce de bar au dessin sobre et intemporel.' },
      { id: 16, category: 'curiosites', title: 'Gramophone Ancien à Pavillon', era: 'Objet de Collection', image: 'https://i.postimg.cc/W3zYwsHN/gramophone-patine-vert.jpg', stock: 'Pièce Historique', description: 'Gramophone ancien à pavillon vert patiné, témoin singulier de l’histoire des objets et de la musique.' },
      { id: 17, category: 'meubles-fauteuils', title: 'Fauteuil Ancien', era: 'Mobilier d\'Époque', image: FAUTEUIL_IMG, stock: 'Pièce Unique', description: 'Fauteuil ancien sélectionné pour sa ligne, sa patine et la qualité de sa fabrication.' }
    ];

    let lastActiveCatId = 'lustres';

    const ARC = { stepX: 0.82, drop: 0.36, lift: 0.11, tilt: 8 };
    // ── STYLE « ROUE iPHONE » (sélecteur de date) pour le carrousel de l'accueil ──
    // true = tambour incurvé + pastille de sélection ; false = ancien carrousel en arc.
    const WHEEL_STYLE = true;
    // Rendu WebGL (Three.js) des cartes du carrousel. false = rendu CSS classique (aucun changement).
    // Si WebGL / Three.js est indisponible, le rendu classique prend automatiquement le relais.
    const GL_CAROUSEL = true;
    // ── ANIMATION « NOUVEAUTÉS » : simple fondu (fade in) de la carte, à sa place sous le carrousel ──
    // enabled : false = la carte est posée d'emblée, sans animation · duration : durée du fondu (ms)
    // Le fondu démarre exactement quand l'animation du carrousel se termine.
    const NOUVEAUTES_DROP = { enabled: true, duration: 600 };
    const WHEEL = { angle: 26, depth: 300, shrink: 0.06, zoom: 1.0, shiftY: 0, tilt: 6 }; // zoom : taille du carrousel (1 = ancienne taille) · shiftY : descente du carrousel en px · tilt : inclinaison 3D de la carte centrale à la souris (°, WebGL)

    // ── COURBES D'ANIMATION DES CARROUSELS (équivalent cubic-bezier CSS) ──
    // EASE_IN_OUT  = « ease & ease » : démarrage doux, accélération, puis arrivée très douce.
    // EASE_RELEASE = relâchement du doigt/souris : le carrousel est déjà en mouvement, donc départ plus court.
    function makeBezier(x1, y1, x2, y2) {
      return function (t) {
        if (t <= 0) return 0;
        if (t >= 1) return 1;
        let lo = 0, hi = 1, u = t;
        for (let i = 0; i < 24; i++) {
          const x = 3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u;
          if (Math.abs(x - t) < 1e-5) break;
          if (x < t) lo = u; else hi = u;
          u = (lo + hi) / 2;
        }
        return 3 * (1 - u) * (1 - u) * u * y1 + 3 * (1 - u) * u * u * y2 + u * u * u;
      };
    }
    const EASE_IN_OUT = makeBezier(0.65, 0, 0.35, 1);
    const EASE_RELEASE = makeBezier(0.4, 0, 0.2, 1);
    // EASE_FOLLOW = fin de geste « collée au doigt ». EASE_RELEASE démarre à vitesse nulle :
    // après le relâchement, la carte semblait marquer un temps mort avant de repartir.
    // Cette courbe part déjà en mouvement (pente initiale ~2) puis se pose en douceur.
    const EASE_FOLLOW = makeBezier(0.25, 0.5, 0.3, 1);
    // ── MOTEUR DE SCÈNE COVERFLOW : 5 CASIERS INTERACTIFS (1 AU CENTRE, 2 DE CHAQUE CÔTÉ) ──
    // Appel sûr aux icônes Lucide (aucune erreur si la librairie n'est pas (encore) chargée)
    function refreshIcons() {
      if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
    }

    // Regroupe les appels fréquents (resize, pointermove…) en un seul par image affichée
    function rafThrottle(fn) {
      let queued = false;
      return function (...args) {
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => { queued = false; fn.apply(this, args); });
      };
    }

    // ── DIAPORAMA « NOUVEAUTÉS » : fondu enchaîné entre les images des cartes du carrousel ──
    // Uniquement les images déjà affichées sur les cartes de la page d'accueil (aucun autre produit).
    function startNouveautesSlideshow(baseImg, slideImg) {
      // Images à fond blanc : exclues du diaporama (ajoute un id ici pour en retirer une autre)
      const EXCLUDED = ['nouveautes', 'mirroirs', 'bronze-statues', 'cocktails', 'curiosites'];
      const items = CATEGORIES
        .filter((c) => !EXCLUDED.includes(c.id) && c.featuredImage)
        .map((c) => ({ src: c.featuredImage, zoom: c.id === 'tableaux' }));
      if (items.length < 2) return;

      // Même rendu que sur la carte d'origine (le Tableau est recadré/zoomé sur sa carte)
      const apply = (img, item) => {
        img.src = item.src;
        img.classList.toggle('slide-tableaux', item.zoom);
      };
      apply(baseImg, items[0]);
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const HOLD = 3200;   // durée d'affichage de chaque image
      const FADE = 1000;   // durée du fondu (doit rester égale à la transition CSS de .casier-slide)
      let index = 0;
      let busy = false;

      function next() {
        if (busy || document.hidden) return;
        busy = true;
        const nextIndex = (index + 1) % items.length;
        const item = items[nextIndex];
        const pre = new Image();
        const go = () => {
          apply(slideImg, item);
          requestAnimationFrame(() => {
            slideImg.classList.add('is-on');
            setTimeout(() => {
              apply(baseImg, item);
              slideImg.style.transition = 'none';
              slideImg.classList.remove('is-on');
              void slideImg.offsetWidth;
              slideImg.style.transition = '';
              index = nextIndex;
              busy = false;
            }, FADE + 60);
          });
        };
        pre.onload = go;
        pre.onerror = () => { index = nextIndex; busy = false; }; // image introuvable : on passe à la suivante
        pre.src = item.src;
      }

      setInterval(next, HOLD + FADE);
    }


    // ══════════════════════════════════════════════════════════════════════════
    // CARROUSEL WEBGL (Three.js r128)
    // Les cartes sont dessinées en vrai 3D (caméra à perspective, mêmes positions que le rendu CSS).
    // Le moteur existant (glissement, clics, titres, ouverture des sections) reste en place :
    // les cartes DOM restent cliquables et gardent leur titre, seule l'image est peinte en WebGL.
    // ══════════════════════════════════════════════════════════════════════════
    const GL_VERT = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`;

    const GL_SDF = `
      float sdRoundBox(vec2 p, vec2 b, float r) {
        vec2 q = abs(p) - b + r;
        return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
      }`;

    const GL_FRAG_CARD = `
      precision highp float;
      uniform sampler2D uTexA;
      uniform sampler2D uTexB;
      uniform float uHasB;
      uniform float uMix;
      uniform vec2 uSize;
      uniform float uRadius;
      uniform float uZoomA;
      uniform float uZoomB;
      uniform float uAspA;
      uniform float uFocA;
      uniform float uAspB;
      uniform float uOpacity;
      uniform float uBias;
      uniform float uShade;
      uniform float uSheen;
      uniform float uSheenPos;
      uniform vec2 uPar;
      uniform float uTint;
      uniform vec3 uBg;
      uniform float uTitleShade;
      varying vec2 vUv;
      ${GL_SDF}
      vec2 coverUV(vec2 uv, float asp, float cardAsp, float zoom, float foc) {
        vec2 s = vec2(1.0);
        if (asp > cardAsp) { s.x = cardAsp / asp; } else { s.y = asp / cardAsp; }
        // foc = point d'ancrage vertical (comme object-position : 0 = haut, 0.5 = centré)
        float h = s.y * zoom;
        float shiftY = max(0.0, 1.0 - h) * (0.5 - foc);
        return (uv - 0.5) * s * zoom + 0.5 + vec2(0.0, shiftY);
      }
      void main() {
        vec2 p = (vUv - 0.5) * uSize;
        float d = sdRoundBox(p, uSize * 0.5, uRadius);
        float cardAsp = uSize.x / uSize.y;

        // Texture A (alpha pré-multiplié) posée sur le fond vert, comme le fait la carte CSS
        vec4 ta = texture2D(uTexA, coverUV(vUv + uPar, uAspA, cardAsp, uZoomA, uFocA), uBias);
        vec3 col = ta.rgb + uBg * (1.0 - ta.a);
        // Texture B : fondu enchaîné (carte Nouveautés)
        vec4 tb = texture2D(uTexB, coverUV(vUv + uPar, uAspB, cardAsp, uZoomB, 0.5), uBias);
        vec3 colB = tb.rgb + uBg * (1.0 - tb.a);
        col = mix(col, colB, uMix * uHasB);

        // Lumière : les cartes qui s'éloignent / tournent s'assombrissent
        col *= uShade;
        // Lumière douce venant du haut à gauche
        float key = smoothstep(1.1, 0.0, length((vUv - vec2(0.12, 0.95)) * vec2(1.0, 1.4)));
        col += key * 0.07;
        // Reflet qui balaie la carte pendant le glissement
        float band = smoothstep(0.16, 0.0, abs((vUv.x + vUv.y * 0.35) - uSheenPos));
        col += band * uSheen * 0.30;
        // Ombre sous le titre (carte active)
        float tb2 = smoothstep(0.30, 0.0, vUv.y);
        col *= 1.0 - tb2 * 0.42 * uTitleShade;
        // Fin liseré de lumière sur le bord
        float rim = (1.0 - smoothstep(0.0, 1.2, -d)) * step(d, 0.0);
        col += rim * 0.08;
        // Fondu dans le vert du showroom en bout de carrousel
        col = mix(col, uBg, uTint);

        float cover = 1.0 - smoothstep(-0.75, 0.75, d);
        if (cover <= 0.002) discard;
        gl_FragColor = vec4(col, cover * uOpacity);
      }`;

    const GL_FRAG_SHADOW = `
      precision highp float;
      uniform vec2 uSize;
      uniform vec2 uInner;
      uniform float uRadius;
      uniform float uBlur;
      uniform float uOpacity;
      varying vec2 vUv;
      ${GL_SDF}
      void main() {
        vec2 p = (vUv - 0.5) * uSize;
        float d = sdRoundBox(p, uInner * 0.5 - vec2(uBlur * 0.25), uRadius);
        float a = 1.0 - smoothstep(-uBlur * 0.2, uBlur, d);
        gl_FragColor = vec4(0.04, 0.095, 0.082, a * a * uOpacity);
      }`;

    class GLScene {
      static create(engine) {
        try {
          if (typeof THREE === 'undefined' || location.protocol === 'file:') return null;
          return new GLScene(engine);
        } catch (err) {
          console.warn('[Carrousel WebGL] indisponible, rendu classique conservé.', err);
          return null;
        }
      }

      constructor(engine) {
        this.engine = engine;
        this.track = engine.track;
        this.cards = engine.cards;
        this.dead = false;
        this._raf = 0;
        this.burstUntil = 0;
        this.tilt = { card: null, nx: 0, ny: 0 };
        this.texCache = new Map();
        this.bg = new THREE.Color(0x97c0ba);
        this.cardW = 240;
        this.cardH = 180;
        this.radius = 12;
        this.tabZoom = 2.35;

        this.canvas = document.createElement('canvas');
        this.canvas.className = 'gl-canvas';
        this.canvas.setAttribute('aria-hidden', 'true');
        this.track.insertBefore(this.canvas, this.track.firstChild);

        try {
          this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
        } catch (err) {
          this.canvas.remove();
          throw err;
        }
        this.renderer.setClearColor(0x000000, 0);
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(30, 1, 10, 6000);
        this.camera.position.z = 1000; // = la perspective CSS de la scène (1000px) : mêmes positions, mêmes tailles
        this.geo = new THREE.PlaneGeometry(1, 1);

        this.items = this.cards.map((card) => this.makeItem(card));
        this.resize();

        this._onResize = () => { this.resize(); this.request(); };
        window.addEventListener('resize', this._onResize);
        if (typeof ResizeObserver !== 'undefined') {
          this.ro = new ResizeObserver(this._onResize);
          this.ro.observe(this.track);
        }
        // Les cartes changent de classe (active, vide, retour…) sans repasser par renderStage : on redessine
        this.mo = new MutationObserver((muts) => {
          for (const m of muts) {
            const t = m.target;
            if (t.classList && (t.classList.contains('casier') || t.classList.contains('casier-slide'))) {
              this.burstUntil = performance.now() + 1300;
              this.request();
              break;
            }
          }
        });
        this.mo.observe(this.track, { subtree: true, attributes: true, attributeFilter: ['class'] });

        this._onLost = (e) => { e.preventDefault(); this.fail(); };
        this.canvas.addEventListener('webglcontextlost', this._onLost);

        this.track.classList.add('gl-mode');
        this.shown = false;
        this.waitIntro();
        this.request();
      }

      // On attend la fin de l'animation d'arrivée des cartes (mélange) avant de passer au rendu WebGL,
      // puis fondu enchaîné : le canvas apparaît pendant que l'image des cartes CSS disparaît.
      waitIntro() {
        let stable = 0;
        this._introTimer = setInterval(() => {
          if (this.dead) return;
          const anims = this.engine.shuffleAnimations;
          const busy = this.track.style.opacity === '0' || (anims && anims.length > 0);
          const ready = this.items.some((it) => it.ready);
          stable = (!busy && ready) ? stable + 1 : 0;
          if (stable >= 2) {
            clearInterval(this._introTimer);
            this._introTimer = null;
            this.shown = true;
            this.track.classList.add('gl-show');
            this.request();
          }
        }, 150);
      }

      loadTex(src) {
        if (this.texCache.has(src)) return this.texCache.get(src);
        const p = new Promise((resolve, reject) => {
          const loader = new THREE.TextureLoader();
          loader.setCrossOrigin('anonymous');
          loader.load(src, (t) => {
            t.generateMipmaps = true;
            t.minFilter = THREE.LinearMipmapLinearFilter;
            t.magFilter = THREE.LinearFilter;
            t.premultiplyAlpha = true;
            t.anisotropy = Math.min(16, this.renderer.capabilities.getMaxAnisotropy()); // filtrage maximal
            t.needsUpdate = true;
            resolve(t);
          }, undefined, reject);
        });
        this.texCache.set(src, p);
        return p;
      }

      makeItem(card) {
        const cardMat = new THREE.ShaderMaterial({
          uniforms: {
            uTexA: { value: null }, uTexB: { value: null }, uHasB: { value: 0 }, uMix: { value: 0 },
            uSize: { value: new THREE.Vector2(1, 1) }, uRadius: { value: 12 },
            uZoomA: { value: 1 }, uZoomB: { value: 1 }, uAspA: { value: 1 }, uAspB: { value: 1 }, uFocA: { value: 0.5 },
            uOpacity: { value: 1 }, uBias: { value: 0 }, uShade: { value: 1 },
            uSheen: { value: 0 }, uSheenPos: { value: 0.5 }, uPar: { value: new THREE.Vector2() },
            uTint: { value: 0 }, uBg: { value: this.bg }, uTitleShade: { value: 0 }
          },
          vertexShader: GL_VERT,
          fragmentShader: GL_FRAG_CARD,
          transparent: true, depthTest: false, depthWrite: false
        });
        const shadowMat = new THREE.ShaderMaterial({
          uniforms: {
            uSize: { value: new THREE.Vector2(1, 1) }, uInner: { value: new THREE.Vector2(1, 1) },
            uRadius: { value: 12 }, uBlur: { value: 26 }, uOpacity: { value: 0 }
          },
          vertexShader: GL_VERT,
          fragmentShader: GL_FRAG_SHADOW,
          transparent: true, depthTest: false, depthWrite: false
        });
        const mesh = new THREE.Mesh(this.geo, cardMat);
        const shadow = new THREE.Mesh(this.geo, shadowMat);
        mesh.frustumCulled = false;
        shadow.frustumCulled = false;
        const group = new THREE.Group();
        group.add(shadow);
        group.add(mesh);
        group.visible = false;
        this.scene.add(group);

        const imgs = Array.from(card.querySelectorAll('.casier-img'));
        const item = {
          card, group, mesh, shadow, cardMat, shadowMat, imgs,
          slides: imgs.filter((im) => im.classList.contains('casier-slide')),
          tex: imgs.map(() => null), ready: false, failed: false,
          tx: 0, ty: 0, lastOn: null, onT0: 0, mixV: 0, focY: 0.5
        };
        // Ancrage vertical de la photo (variable CSS --casier-focus-y, ex. 10 %) : même cadrage que la carte CSS
        const focRaw = parseFloat(getComputedStyle(card).getPropertyValue('--casier-focus-y'));
        if (isFinite(focRaw)) item.focY = Math.max(0, Math.min(1, focRaw / 100));

        if (!imgs.length) { item.failed = true; card.classList.add('gl-failed'); return item; }
        this.loadTex(imgs[0].currentSrc || imgs[0].src).then((t) => {
          if (this.dead) return;
          item.tex[0] = t;
          item.ready = true;
          this.request();
        }).catch(() => {
          item.failed = true;
          card.classList.add('gl-failed'); // cette carte garde son rendu classique
        });
        // Images secondaires (carte Nouveautés) : chargées sans bloquer
        imgs.forEach((im, i) => {
          if (i === 0) return;
          this.loadTex(im.currentSrc || im.src).then((t) => { item.tex[i] = t; this.request(); }).catch(() => {});
        });
        return item;
      }

      resize() {
        const ref = this.cards.find((c) => c.offsetWidth > 0);
        if (ref) {
          const cs = getComputedStyle(ref);
          this.cardW = ref.offsetWidth;
          this.cardH = ref.offsetHeight;
          this.radius = parseFloat(cs.borderTopLeftRadius) || 12;
          this.tabZoom = (parseFloat(cs.getPropertyValue('--tableau-image-zoom')) || 235) / 100;
        }
        const green = getComputedStyle(document.documentElement).getPropertyValue('--store-green').trim();
        if (/^#[0-9a-f]{6}$/i.test(green)) this.bg.set(green);

        const cw = this.canvas.clientWidth;
        const ch = this.canvas.clientHeight;
        if (!cw || !ch) return;
        this.renderer.setPixelRatio(Math.min(Math.max(window.devicePixelRatio || 1, 2), 3)); // haute définition : 2x minimum, 3x max
        this.renderer.setSize(cw, ch, false);
        this.camera.aspect = cw / ch;
        this.camera.fov = (2 * Math.atan(ch / 2 / 1000) * 180) / Math.PI;
        this.camera.updateProjectionMatrix();
      }

      imgZoom(item, i) {
        const im = item.imgs[i];
        if (!im) return 1;
        if (item.card.classList.contains('casier-tableaux') || im.classList.contains('slide-tableaux')) return this.tabZoom;
        return 1;
      }

      setTilt(card, nx = 0, ny = 0) {
        this.tilt = card ? { card, nx, ny } : { card: null, nx: 0, ny: 0 };
        this.request();
      }

      request() {
        if (this.dead || this._raf) return;
        this._raf = requestAnimationFrame(() => { this._raf = 0; this.frame(); });
      }

      frame() {
        if (this.dead) return;
        const now = performance.now();
        let animating = now < this.burstUntil;
        const w = this.cardW;
        const h = this.cardH;
        const PAD = 46;
        const RAD = Math.PI / 180;
        const tiltRad = WHEEL.tilt * RAD;

        for (const it of this.items) {
          const card = it.card;
          const g = card._gl;
          const hidden = !g || !it.ready || g.opacity < 0.004 ||
            card.classList.contains('is-casier-empty') || card.classList.contains('is-returning');
          it.group.visible = !hidden;
          if (hidden) continue;

          // Inclinaison 3D vers la souris (carte centrale), lissée
          const isT = this.tilt.card === card;
          const tx = isT ? this.tilt.nx : 0;
          const ty = isT ? this.tilt.ny : 0;
          it.tx += (tx - it.tx) * 0.16;
          it.ty += (ty - it.ty) * 0.16;
          if (Math.abs(tx - it.tx) > 0.002 || Math.abs(ty - it.ty) > 0.002) animating = true;
          const tiltAmt = Math.min(1, Math.hypot(it.tx, it.ty) / 1.4142);

          it.group.position.set(g.x, 0, g.z);
          it.group.rotation.set(it.ty * tiltRad, g.theta * RAD + it.tx * tiltRad, 0);
          it.group.scale.setScalar(g.scale);
          it.mesh.scale.set(w, h, 1);
          it.shadow.scale.set(w + PAD * 2, h + PAD * 2, 1);
          it.shadow.position.set(0, -14, -2);

          // Ordre de dessin = ordre d'empilement des cartes CSS (ombre juste avant sa carte)
          const ro = Math.round(50 - g.absD * 12);
          it.shadow.renderOrder = ro * 2;
          it.mesh.renderOrder = ro * 2 + 1;

          const u = it.cardMat.uniforms;
          const cosT = Math.max(0, Math.cos(g.theta * RAD));
          const blurPx = Math.max(0, Math.min(g.absD, 3) - 0.35) * 0.85;
          u.uSize.value.set(w, h);
          u.uRadius.value = this.radius;
          u.uOpacity.value = Math.min(1, g.opacity);
          u.uBias.value = Math.min(3, blurPx * 1.8);                 // profondeur de champ (mip bias)
          u.uShade.value = 0.80 + 0.20 * Math.pow(cosT, 1.5);        // les cartes de côté s'assombrissent
          u.uSheen.value = g.glint;
          u.uSheenPos.value = 0.55 - g.diff * 0.9;
          u.uTitleShade.value = Math.max(0, 1 - g.absD * 2.4);
          u.uTint.value = g.tint;
          u.uPar.value.set(-it.tx * 0.012, it.ty * 0.009);          // parallaxe de l'image
          const texA = it.tex[0];
          u.uTexA.value = texA;
          const imA = texA && texA.image;
          u.uAspA.value = imA ? ((imA.naturalWidth || imA.width) / (imA.naturalHeight || imA.height) || 1) : 1;
          u.uZoomA.value = (1 / this.imgZoom(it, 0)) * (1 - 0.05 * tiltAmt);
          u.uFocA.value = it.focY;

          // Carte Nouveautés : fondu enchaîné vers la diapositive affichée
          let hasB = 0;
          if (it.slides.length) {
            let on = null;
            for (const s of it.slides) if (s.classList.contains('is-on')) on = s;
            if (on !== it.lastOn) { it.lastOn = on; it.onT0 = now; }
            if (on) {
              const idx = it.imgs.indexOf(on);
              const texB = it.tex[idx];
              if (texB) {
                const k = Math.min(1, (now - it.onT0) / 1000);
                it.mixV = k * k * (3 - 2 * k);
                if (k < 1) animating = true;
                const imB = texB.image;
                u.uTexB.value = texB;
                u.uAspB.value = (imB.naturalWidth || imB.width) / (imB.naturalHeight || imB.height) || 1;
                u.uZoomB.value = (1 / this.imgZoom(it, idx)) * (1 - 0.05 * tiltAmt);
                u.uMix.value = it.mixV;
                hasB = 1;
              }
            }
          }
          if (!hasB) {
            // Texture B factice (= A) pour que le shader ait toujours un échantillon valide
            u.uTexB.value = texA;
            u.uAspB.value = u.uAspA.value;
            u.uZoomB.value = u.uZoomA.value;
            u.uMix.value = 0;
          }
          u.uHasB.value = hasB;

          const su = it.shadowMat.uniforms;
          su.uSize.value.set(w + PAD * 2, h + PAD * 2);
          su.uInner.value.set(w, h);
          su.uRadius.value = this.radius;
          su.uOpacity.value = Math.min(1, g.opacity) * (0.20 + 0.28 * Math.max(0, 1 - g.absD));
        }

        this.renderer.render(this.scene, this.camera);
        if (animating) this.request();
      }

      destroy() {
        this.dead = true;
        if (this._raf) cancelAnimationFrame(this._raf);
        if (this._introTimer) clearInterval(this._introTimer);
        window.removeEventListener('resize', this._onResize);
        if (this.ro) this.ro.disconnect();
        if (this.mo) this.mo.disconnect();
        this.canvas.removeEventListener('webglcontextlost', this._onLost);
        this.track.classList.remove('gl-mode', 'gl-show');
        this.cards.forEach((c) => { c.classList.remove('gl-failed'); c._gl = null; });
        try {
          this.items.forEach((it) => { it.cardMat.dispose(); it.shadowMat.dispose(); });
          this.texCache.forEach((p) => p.then((t) => t.dispose()).catch(() => {}));
          this.geo.dispose();
          this.renderer.dispose();
        } catch (_) {}
        this.canvas.remove();
      }

      // Perte du contexte WebGL : retour immédiat au rendu CSS classique
      fail() {
        this.destroy();
        if (this.engine.gl === this) this.engine.gl = null;
      }
    }

    class CasiersCoverFlowEngine {
      constructor() {
        this.track = document.getElementById('casiersTrack');
        // La carte « Nouveautés » n'est plus dans le carrousel : elle est posée juste en dessous (renderNouveautesCard)
        this.categories = CATEGORIES.filter((c) => c.id !== 'nouveautes');
        this.N = this.categories.length;
        this.pos = 0;          // Position continue fluide (flottant)
        this.targetPos = 0;    // Position cible crantée (entier)
        this.cards = [];
        this.shuffleAnimations = [];
        this.counterEl = document.getElementById('casiersCounter');
        this.metrics = this.getMetrics();
        
        // État du drag tactile / souris
        this.isDragging = false;
        this.isLocked = false;
        this.didDrag = false;
        this.startX = 0;
        this.startY = 0;
        this.dragStartPos = 0;
        this.dragStartTarget = 0;
        this.lastX = 0;
        this.lastTime = 0;
        this.velocityX = 0;
        this.pointerId = null;

        // Boucle d'animation fluide RequestAnimationFrame
        this.rafId = null;
        this.glideStartPos = this.pos;
        this.glideStartTime = null;
        this.glideDuration = 900;
        this.loop = this.loop.bind(this);

        if (this.track) this.init();
      }

      // Métriques : bel effet d'arc incurvé avec cartes inclinées sur mobile comme sur desktop
      getMetrics() {
        const m = this.getBaseMetrics();
        const w = window.innerWidth;

        if (w < 768) {
          // Sur mobile : 5 rubriques visibles (2 sur les côtés à ~30% visibles)
          m.maxVisibleDiff = Math.min(m.maxVisibleDiff, 2.35);
          m.arcOffset2 = 0.72;
        } else {
          // Sur desktop : 5 rubriques au repos (1 centre + 2 de chaque côté)
          m.maxVisibleDiff = Math.min(m.maxVisibleDiff, 2.65);
          m.arcOffset2 = 1.04;
        }

        if (WHEEL_STYLE) {
          m.step1 = Math.round(m.step1 * WHEEL.zoom);
          m.step2 = Math.round(m.step2 * WHEEL.zoom);
          m.step3 = Math.round(m.step3 * WHEEL.zoom);
        }

        return m;
      }

      getBaseMetrics() {
        const w = window.innerWidth;
        // Garde les mesures desktop synchronisées avec --casier-h dans style.css.
        const vh = window.innerHeight;
        const cardHeight = w <= 640
          ? Math.max(100, Math.min(132, w * 0.29))
          : w < 768
            ? Math.max(110, Math.min(140, w * 0.20))
            : w < 1024
              ? Math.max(200, Math.min(250, vh * 0.27))
              : Math.max(150, Math.min(205, w * 0.135));
        if (w < 480) {
          // Mobile compact (320px - 480px) : 5 rubriques visibles, les 2 extérieures à ~30%
          return {
            cardHeight,
            maxVisibleDiff: 2.35,
            outerArcStep: 0.3,
            step1: Math.round(w * 0.24),
            step2: Math.round(w * 0.50),
            step3: Math.round(w * 0.58),
            scale0: 1.0,
            scale1: 0.85,
            scale2: 0.68
          };
        } else if (w < 768) {
          // Mobile grand / Tablette portrait (480px - 768px) : 5 rubriques visibles, les 2 extérieures à ~30%
          return {
            cardHeight,
            maxVisibleDiff: 2.35,
            outerArcStep: 0.3,
            step1: Math.round(w * 0.23),
            step2: Math.round(w * 0.48),
            step3: Math.round(w * 0.56),
            scale0: 1.0,
            scale1: 0.86,
            scale2: 0.69
          };
        } else if (w < 1024) {
          // Tablette paysage : keep the carousel within the left half beside the storefront.
          return {
            cardHeight,
            maxVisibleDiff: 2.4,
            outerArcStep: 0.48,
            step1: Math.round(Math.min(135, w * 0.16)),
            step2: Math.round(Math.min(155, w * 0.21)),
            step3: Math.round(Math.min(160, w * 0.22)),
            scale0: 1,
            scale1: 0.85,
            scale2: 0.68
          };
        } else if (w < 1440) {
          // Desktop standard (1024px - 1440px)
          return {
            cardHeight,
            maxVisibleDiff: 2.65,
            outerArcStep: 0.48,
            step1: Math.round(Math.min(150, w * 0.11)),
            step2: Math.round(Math.min(235, w * 0.18)),
            step3: Math.round(Math.min(270, w * 0.20)),
            scale0: 1,
            scale1: 0.85,
            scale2: 0.68
          };
        } else {
          // Grand écran (1440px+)
          return {
            cardHeight,
            maxVisibleDiff: 2.65,
            outerArcStep: 0.48,
            step1: Math.round(Math.min(170, w * 0.10)),
            step2: Math.round(Math.min(260, w * 0.16)),
            step3: Math.round(Math.min(300, w * 0.18)),
            scale0: 1,
            scale1: 0.86,
            scale2: 0.70
          };
        }
      }

      // Distance circulaire relative continue dans [-N/2, N/2]
      getDiff(idx, pos) {
        let diff = (idx - pos) % this.N;
        diff = (diff + this.N) % this.N;
        if (diff > this.N / 2) diff -= this.N;
        return diff;
      }

      // Rendu d'une carte avec calcul parabolique et transformations 2D
      renderCard(card, diff, metrics, isMobile = window.innerWidth < 768) {
        const absD = Math.abs(diff);
        const wheel = WHEEL_STYLE && !isMobile;

        // Hide cards outside the visible range for the current viewport.
        if (absD >= metrics.maxVisibleDiff) {
          card._gl = null;
          if (card._visible) {
            card.style.display = 'none';
            card.style.pointerEvents = 'none';
            card._visible = false;
            card._clickable = false;
            if (card._active) {
              card.classList.remove('is-active-casier');
              card._active = false;
            }
          }
          return;
        }

        if (!card._visible) {
          card.style.display = 'block';
          card._visible = true;
        }
        // 1. Déplacement horizontal fluide (interpolation par morceaux)
        let x = 0;
        if (absD <= 1) {
          x = diff * metrics.step1;
        } else if (absD <= 2) {
          x = Math.sign(diff) * (metrics.step1 + (absD - 1) * (metrics.step2 - metrics.step1));
        } else {
          x = Math.sign(diff) * (metrics.step2 + (absD - 2) * (metrics.step3 - metrics.step2));
        }

        // 2. Position verticale en arc continue et fluide
        let arcOffset;
        const a2 = metrics.arcOffset2 || (isMobile ? 0.96 : 1.04);
        const dropFactor = isMobile ? 0.2 : 0.42;
        if (absD <= 1) {
          arcOffset = absD * dropFactor;
        } else if (absD <= 2) {
          arcOffset = dropFactor + (absD - 1) * (a2 - dropFactor);
        } else {
          arcOffset = a2 + (absD - 2) * metrics.outerArcStep;
        }
        const arcY = wheel ? 0 : arcOffset * metrics.cardHeight;
        const tilt = wheel ? 0 : diff * (isMobile ? 4 : ARC.tilt);

        // 3. Échelle continue
        let scale = metrics.scale0;
        if (absD <= 1) {
          scale = metrics.scale0 - absD * (metrics.scale0 - metrics.scale1);
        } else if (absD <= 2) {
          scale = metrics.scale1 - (absD - 1) * (metrics.scale1 - metrics.scale2);
        } else {
          scale = Math.max(0.48, metrics.scale2 - (absD - 2) * 0.14);
        }

        // 4. Opacité réduite progressivement sans rendre les images illisibles.
        let opacity = 1.0;
        if (absD <= 1) {
          opacity = 1.0 - absD * (1.0 - (isMobile ? 0.85 : 0.82));
        } else if (absD <= 2) {
          opacity = (isMobile ? 0.85 : 0.82) - (absD - 1) * (0.82 - 0.55);
        } else {
          opacity = Math.max(0.45, 0.55 - (absD - 2) * (0.10 / 0.65));
        }

        // Roue iPhone : le centre est net, les voisines s'estompent vite (comme les lignes du sélecteur)
        if (wheel) {
          scale = 1 - Math.min(absD, 3) * WHEEL.shrink;
          if (absD <= 1) opacity = 1 - absD * 0.38;
          else if (absD <= 2) opacity = 0.62 - (absD - 1) * 0.32;
          else opacity = Math.max(0.1, 0.30 - (absD - 2) * 0.2);
        }

        // Les cartes se fondent progressivement dans le vert du showroom en quittant le carrousel.
        const fadeRange = isMobile ? 0.35 : 0.5;
        const edgeProgress = Math.max(0, Math.min(1, (absD - (metrics.maxVisibleDiff - fadeRange)) / fadeRange));
        opacity *= 1 - edgeProgress;

        // Fondu de bord appliqué DIRECTEMENT sur le voile, sans passer par une variable CSS :
        // une variable personnalisée invaliderait tout le sous-arbre de la carte à chaque frame.
        let tintEl = card._tintEl;
        if (tintEl === undefined) {
          tintEl = card._tintEl = card.querySelector('.casier-edge-tint');
        }
        if (tintEl) {
          const tintValue = (edgeProgress * 0.72).toFixed(3);
          if (card._tint !== tintValue) {
            tintEl.style.opacity = tintValue;
            card._tint = tintValue;
          }
        }

        // 5. Empilement : la carte centrale prime (écrit seulement si la valeur change)
        const zIndex = Math.round(50 - absD * 12);
        if (card._z !== zIndex) {
          card.style.zIndex = zIndex;
          card._z = zIndex;
        }

        // Positionnement SUB-PIXEL + composition GPU (translate3d) :
        // la carte suit le doigt au pixel près, sans « marche d'escalier » ni saccade.
        if (wheel) {
          // Tambour : la carte pivote autour de l'axe vertical et recule en profondeur (perspective sur la scène)
          const theta = Math.max(-72, Math.min(72, diff * WHEEL.angle));
          const zDepth = -WHEEL.depth * (1 - Math.cos(theta * Math.PI / 180));
          card.style.transform =
            `translate3d(calc(-50% + ${x.toFixed(2)}px), -50%, ${zDepth.toFixed(2)}px) ` +
            `rotateY(${theta.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
          // Mêmes valeurs transmises au rendu WebGL (carte peinte exactement au même endroit)
          const gl = card._gl || (card._gl = {});
          const frac = Math.abs(this.pos - Math.round(this.pos));
          gl.x = x; gl.theta = theta; gl.z = zDepth; gl.scale = scale; gl.opacity = opacity;
          gl.absD = absD; gl.diff = diff; gl.tint = edgeProgress * 0.72;
          gl.glint = Math.min(1, frac * 3.2) * Math.max(0, 1 - absD * 0.9);
        } else {
          card._gl = null;
          card.style.transform =
            `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${arcY.toFixed(2)}px), 0) ` +
            `rotate(${tilt.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        }

        // L'opacité n'est réécrite que si elle change vraiment (évite un recalc inutile).
        const opacityValue = opacity.toFixed(3);
        if (card._opacity !== opacityValue) {
          card.style.opacity = opacityValue;
          card._opacity = opacityValue;
        }

        const shouldBeClickable = opacity > 0.15;
        if (card._clickable !== shouldBeClickable) {
          card.style.pointerEvents = shouldBeClickable ? 'auto' : 'none';
          card._clickable = shouldBeClickable;
        }

        // Indicateur visuel d'activation au centre (mise à jour uniquement si l'état change)
        const isActive = absD < 0.42;
        if (card._active !== isActive) {
          card.classList.toggle('is-active-casier', isActive);
          card._active = isActive;
        }
      }

      scheduleRender() {
        if (this._renderQueued) return;
        this._renderQueued = true;
        requestAnimationFrame(() => {
          this._renderQueued = false;
          this.renderStage();
        });
      }

      renderStage() {
        const metrics = this.metrics;
        // Lu une seule fois pour tout le lot de cartes : évite 10 lectures de
        // window.innerWidth par image d'animation pendant le glissement au doigt.
        const isMobile = window.innerWidth < 768;
        this.cards.forEach((card, idx) => {
          const diff = this.getDiff(idx, this.pos);
          this.renderCard(card, diff, metrics, isMobile);
        });
        if (this.gl) this.gl.request();

        if (this.counterEl) {
          const activeIdx = ((Math.round(this.pos) % this.N) + this.N) % this.N;
          const label = `${String(activeIdx + 1).padStart(2, '0')} / ${String(this.N).padStart(2, '0')}`;
          // Écriture DOM uniquement quand le compteur change vraiment
          if (this.counterEl.textContent !== label) this.counterEl.textContent = label;
        }
      }

      // Glissement soyeux avec ralentissement progressif à l'arrivée
      startGlide(opts = {}) {
        if (this.gl) this.gl.setTilt(null);
        this.glideStartPos = this.pos;
        this.glideStartTime = null;
        this.customEase = opts.ease || null;
        const distance = Math.abs(this.targetPos - this.pos);
        this.glideDuration = opts.duration || Math.min(1300, 900 + Math.max(0, distance - 1) * 120);

        if (!this.rafId) {
          this.rafId = requestAnimationFrame(this.loop);
        }
      }

      stopGlide() {
        if (this.rafId) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
        if (this.cards) {
          this.cards.forEach(card => {
            const t = card.querySelector('.casier-title');
            if (t && typeof t._typingCleanup === 'function') t._typingCleanup();
          });
        }
      }

      // Abandon propre d'un geste (intention verticale, pointeur perdu, annulation) :
      // le carrousel revient doucement sur la carte qu'il visait au lieu de rester
      // bloqué au milieu de l'arc.
      cancelDrag() {
        if (!this.isDragging) return;
        this.isDragging = false;
        this.isLocked = false;
        try {
          if (this.pointerId !== null && this.track.releasePointerCapture) {
            this.track.releasePointerCapture(this.pointerId);
          }
        } catch (_) {}
        this.pointerId = null;
        this.velocityX = 0;

        const baseTarget = Math.round(
          Number.isFinite(this.dragStartTarget) ? this.dragStartTarget : this.dragStartPos
        );
        this.targetPos = baseTarget;
        this.startGlide({ duration: 420, ease: EASE_RELEASE });
      }

      loop() {
        if (this.isDragging) {
          this.rafId = null;
          return;
        }

        if (this.glideStartTime === null) {
          this.glideStartTime = performance.now();
        }

        const progress = Math.min(1, (performance.now() - this.glideStartTime) / this.glideDuration);
        const easedProgress = this.customEase
          ? this.customEase(progress)
          : EASE_IN_OUT(progress);
        this.pos = this.glideStartPos + (this.targetPos - this.glideStartPos) * easedProgress;
        this.renderStage();

        if (progress >= 1) {
          this.pos = this.targetPos;
          this.renderStage();
          this.rafId = null;
          this.glideStartTime = null;
          return;
        }

        this.rafId = requestAnimationFrame(this.loop);
      }

      goTo(newIndex) {
        this.targetPos = newIndex;
        this.startGlide();
      }

      swipe(direction) {
        const base = Math.round(this.targetPos);
        this.targetPos = direction === 'next' ? base + 1 : base - 1;
        this.startGlide({
          duration: 900,
          ease: EASE_IN_OUT
        });
      }

      render() {
        if (this.gl) { this.gl.destroy(); this.gl = null; }
        this.track.innerHTML = '';
        this.cards = [];

        this.categories.forEach((cat, idx) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'casier';
          if (cat.id === 'tableaux') btn.classList.add('casier-tableaux');
          if (cat.id === 'bronze-statues') btn.classList.add('casier-bronze');
          if (cat.id === 'curiosites') btn.classList.add('casier-curiosites');
          if (cat.id === 'meubles-fauteuils') btn.classList.add('casier-meubles');

          btn.dataset.catId = cat.id;
          btn.dataset.idx = idx;
          btn.setAttribute('aria-label', cat.label);
          btn._visible = true;
          btn._active = false;
          btn._clickable = true;

          const image = document.createElement('img');
          image.className = 'casier-img';
          image.src = cat.featuredImage;
          image.alt = cat.label;
          image.draggable = false;
          image.loading = 'eager';
          image.decoding = 'async';
          image.fetchPriority = 'low'; // la façade du showroom (LCP) passe avant

          const edgeTint = document.createElement('span');
          edgeTint.className = 'casier-edge-tint';
          edgeTint.setAttribute('aria-hidden', 'true');

          const body = document.createElement('span');
          body.className = 'casier-body';
          const title = document.createElement('span');
          title.className = 'casier-title';
          title.textContent = cat.label;
          title.dataset.fullTitle = cat.label;
          if (cat.label.trim().split(/\s+/).length === 1) {
            title.classList.add('is-single-word');
          }
          if (['lustres', 'meubles-fauteuils', 'curiosites'].includes(cat.id)) {
            title.classList.add('is-long-title');
          }
          body.appendChild(title);
          btn.append(image, edgeTint, body);

          // Carte « Nouveautés » : tous les produits défilent en fondu (fade in) dans la carte
          if (cat.id === 'nouveautes') {
            btn.classList.add('casier-nouveautes');
            const slide = document.createElement('img');
            slide.className = 'casier-img casier-slide';
            slide.alt = '';
            slide.draggable = false;
            slide.decoding = 'async';
            slide.setAttribute('aria-hidden', 'true');
            btn.insertBefore(slide, edgeTint);
            startNouveautesSlideshow(image, slide);
          }

          // Clic interactif :
          // - Si c'est le casier actif au centre : ouverture immédiate de la modale d'exposition
          // - Si c'est un casier latéral : glissement direct vers le centre
          btn.addEventListener('click', (e) => {
            if (this.didDrag) {
              e.preventDefault();
              // On consomme le drapeau : sans cela, après un glissement il resterait
              // bloqué à true et empêcherait toute activation au clavier / lecteur d'écran
              // (aucun pointerdown ne vient le réarmer dans ce cas).
              this.didDrag = false;
              return;
            }

            const diff = this.getDiff(idx, this.pos);
            if (Math.abs(diff) < 0.42) {
              if (cat.id === 'nouveautes') openNouveautes();
              else openCollectionModal(cat.id, btn);
            } else {
              this.targetPos = Math.round(this.pos + diff);
              this.startGlide();
            }
          });

          this.track.appendChild(btn);
          this.cards.push(btn);
        });

        if (WHEEL_STYLE && window.innerWidth >= 768) {
          this.track.classList.add('wheel-mode');
          this.track.style.setProperty('--wheel-zoom', String(WHEEL.zoom));
          this.track.style.setProperty('--wheel-shift-y', WHEEL.shiftY + 'px');
          if (GL_CAROUSEL) this.gl = GLScene.create(this);
        }

        this.renderStage();
        this.setupShuffleIntro();
        this.renderNouveautesCard();
      }

      // ── CARTE « NOUVEAUTÉS » : posée sous le carrousel (hors de la roue), toujours « active » ──
      renderNouveautesCard() {
        const slot = document.getElementById('nouveautesSlot');
        const cat = CATEGORIES.find((c) => c.id === 'nouveautes');
        if (!slot || !cat || this._nouveautesCard) return;
        slot.style.setProperty('--wheel-zoom', String(WHEEL.zoom)); // même taille que les cartes du carrousel // une seule fois (le diaporama ne doit démarrer qu'une fois)

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'casier casier-nouveautes nouveautes-standalone is-active-casier';
        // Cachée jusqu'à ce que l'animation de descente démarre (sauf mouvement réduit / pas d'animation possible)
        if (!this._skipNouveautesDrop && NOUVEAUTES_DROP.enabled) btn.classList.add('is-awaiting-drop');
        btn.dataset.catId = cat.id;
        btn.setAttribute('aria-label', cat.label);

        const image = document.createElement('img');
        image.className = 'casier-img';
        image.src = cat.featuredImage;
        image.alt = cat.label;
        image.draggable = false;
        image.loading = 'eager';
        image.decoding = 'async';
        image.fetchPriority = 'low';

        const slide = document.createElement('img');
        slide.className = 'casier-img casier-slide';
        slide.alt = '';
        slide.draggable = false;
        slide.decoding = 'async';
        slide.setAttribute('aria-hidden', 'true');

        const edgeTint = document.createElement('span');
        edgeTint.className = 'casier-edge-tint';
        edgeTint.setAttribute('aria-hidden', 'true');

        const body = document.createElement('span');
        body.className = 'casier-body';
        const title = document.createElement('span');
        title.className = 'casier-title is-single-word';
        title.textContent = cat.label;
        body.appendChild(title);

        btn.append(image, slide, edgeTint, body);
        btn.addEventListener('click', () => openNouveautes());
        slot.appendChild(btn);
        this._nouveautesCard = btn;
        startNouveautesSlideshow(image, slide);
      }

      // ── ENTRÉE "SHUFFLE" : la 1re carte (BRONZE & STATUES) reste au centre pendant que les autres cartes tournent en place ──
      setupShuffleIntro() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { this._skipNouveautesDrop = true; return; }
        if (!('IntersectionObserver' in window)) { this._skipNouveautesDrop = true; return; }

        this.pos = this.targetPos = 0;
        this.renderStage();
        this.track.style.opacity = '0';

        const section = document.getElementById('rubriquesSection') || this.track;
        const observer = new IntersectionObserver((entries) => {
          if (!entries.some(entry => entry.isIntersecting)) return;
          observer.disconnect();
          whenIntroDone(() => this.playShuffleIntro());
        }, { threshold: 0.35 });
        observer.observe(section);
      }

      playShuffleIntro() {
        // Si l'utilisateur a déjà pris la main, on ne force rien
        if (this.isDragging) {
          this.track.style.opacity = '1';
          this.dropNouveautesCard(false);
          return;
        }
        this.track.style.transition = 'opacity 500ms ease-out';
        this.track.style.opacity = '1';

        if (typeof Element.prototype.animate !== 'function') {
          this.dropNouveautesCard(false);
          return;
        }

        // Fin du shuffle (la carte Nouveautés démarre juste avant)
        let shuffleEnd = 0;

        const stageRect = this.track.getBoundingClientRect();
        const centerX = stageRect.left + stageRect.width / 2;
        const centerY = stageRect.top + stageRect.height / 2;
        const orbitRadius = Math.min(105, Math.max(55, stageRect.height * 0.32));

        this.cards.forEach((card, index) => {
          if (!card._visible) return;

          const rect = card.getBoundingClientRect();
          const targetTransform = getComputedStyle(card).transform;
          const isCenterCard = index === 0;
          const targetOpacity = getComputedStyle(card).opacity;
          const keyframes = [];

          for (let step = 0; step <= 12; step++) {
            const progress = step / 12;
            if (isCenterCard) {
              keyframes.push({
                offset: progress,
                transform: `${targetTransform} scale(${0.92 + progress * 0.08})`,
                opacity: 0.72 + (targetOpacity - 0.72) * progress
              });
            } else {
              const cardX = rect.left + rect.width / 2;
              const cardY = rect.top + rect.height / 2;
              const dx = centerX - cardX;
              const dy = centerY - cardY;
              const initialAngle = Math.atan2(cardY - centerY, cardX - centerX);
              const angle = initialAngle + Math.PI * 2 * progress;
              const radius = orbitRadius * Math.sin(Math.PI * progress);
              const settle = Math.max(0, Math.min(1, (progress - 0.82) / 0.18));
              const translateX = (dx + Math.cos(angle) * radius) * (1 - settle);
              const translateY = (dy + Math.sin(angle) * radius) * (1 - settle);
              const scale = 0.16 + 0.84 * progress;

              keyframes.push({
                offset: progress,
                transform: progress === 1
                  ? targetTransform
                  : `translate3d(${translateX}px, ${translateY}px, 0) ${targetTransform} scale(${scale})`,
                opacity: 0.12 + (targetOpacity - 0.12) * progress
              });
            }
          }

          const cardDuration = isCenterCard ? 760 : 1350;
          const cardDelay = isCenterCard ? 0 : Math.round(Math.abs(this.getDiff(index, this.pos)) * 45);
          shuffleEnd = Math.max(shuffleEnd, cardDelay + cardDuration);
          const animation = card.animate(keyframes, {
            duration: cardDuration,
            delay: cardDelay,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
            fill: 'both'
          });
          this.shuffleAnimations.push(animation);
          animation.onfinish = () => {
            animation.cancel();
            this.shuffleAnimations = this.shuffleAnimations.filter((active) => active !== animation);
          };
        });

        // La carte Nouveautés part EXACTEMENT quand l'animation du carrousel se termine (dernière carte posée)
        const runs = this.shuffleAnimations.slice();
        const startDrop = () => this.dropNouveautesCard();
        if (runs.length && typeof Promise.allSettled === 'function') {
          Promise.allSettled(runs.map((a) => a.finished)).then(startDrop);
        }
        setTimeout(startDrop, shuffleEnd + 150); // filet de sécurité (ne joue qu'une seule fois)
      }

      // ── ANIMATION « NOUVEAUTÉS » : simple fondu (fade in), quand l'animation du carrousel est terminée ──
      dropNouveautesCard(animated = true) {
        const card = this._nouveautesCard;
        if (!card || this._nouveautesDropped) return;
        this._nouveautesDropped = true;

        const cfg = NOUVEAUTES_DROP;
        const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (!animated || !cfg.enabled || reduced || typeof card.animate !== 'function') {
          card.classList.remove('is-awaiting-drop');
          return;
        }

        card.classList.add('is-dropping'); // non cliquable pendant le fondu
        const anim = card.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: cfg.duration,
          easing: 'cubic-bezier(0.33, 0, 0.67, 1)',
          fill: 'both'
        });
        card.classList.remove('is-awaiting-drop');

        let finished = false;
        const done = () => {
          if (finished) return;
          finished = true;
          card.classList.remove('is-dropping');
          try { anim.cancel(); } catch (e) { /* déjà annulée */ }
        };
        anim.onfinish = done;
        anim.oncancel = () => { finished = true; card.classList.remove('is-dropping'); };
        setTimeout(done, cfg.duration + 300); // filet de sécurité
      }

      init() {
        this.render();

        // Inclinaison 3D de la carte centrale vers la souris (ordinateur uniquement)
        if (WHEEL_STYLE && GL_CAROUSEL && window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
          const release = () => { if (this.gl) this.gl.setTilt(null); };
          this.track.addEventListener('pointermove', (e) => {
            if (!this.gl) return;
            if (e.pointerType !== 'mouse' || this.isDragging) { release(); return; }
            const card = e.target.closest && e.target.closest('.casier');
            if (!card || !card.classList.contains('is-active-casier')) { release(); return; }
            const r = card.getBoundingClientRect();
            const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
            const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
            this.gl.setTilt(card, nx, ny);
          }, { passive: true });
          this.track.addEventListener('pointerleave', release);
          this.track.addEventListener('pointerdown', release);
        }

        // ── 1. GESTION TACTILE & SOURIS ULTRA-FLUIDE 1:1 EN TEMPS RÉEL ──
        this.track.addEventListener('pointerdown', (e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          if (!e.target.closest('.casier')) return;
          // Un second doigt ne doit pas réinitialiser la base du geste en cours
          // (sinon la carte saute sous le premier doigt).
          if (this.isDragging && this.pointerId !== null && this.pointerId !== e.pointerId) return;
          this.shuffleAnimations.forEach((animation) => animation.cancel());
          this.shuffleAnimations = [];
          this.isDragging = true;
          this.isLocked = false;
          this.didDrag = false;
          this.startX = e.clientX;
          this.startY = e.clientY;
          this.lastX = e.clientX;
          this.lastTime = performance.now();
          // Position CONTINUE (non arrondie) : si l'utilisateur touche pendant un glissement,
          // la carte ne saute plus d'un demi-cran au premier mouvement du doigt.
          this.dragStartPos = this.pos;
          this.dragStartTarget = this.targetPos;
          this.velocityX = 0;
          this.pointerId = e.pointerId;
          this.stopGlide();
        }, { passive: true });

        window.addEventListener('pointermove', (e) => {
          if (!this.isDragging) return;
          // Seul le doigt qui a démarré le geste pilote le carrousel.
          if (this.pointerId !== null && e.pointerId !== this.pointerId) return;
          let dx = e.clientX - this.startX;
          const dy = e.clientY - this.startY;

          // Détection d'intention affinée : ne pas annuler un swipe horizontal si le doigt est légèrement incliné
          if (!this.isLocked) {
            if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
            if (Math.abs(dy) > Math.abs(dx) * 1.25) {
              // Geste vertical : on rend la main au défilement de la page.
              // On repose aussi le carrousel sur sa carte cible, sinon il resterait
              // figé entre deux crans (impression de « blocage » au doigt).
              this.cancelDrag();
              return;
            }
            this.isLocked = true;
            this.didDrag = true;
            // Compensation de la zone morte : au verrouillage, la carte repart de 0
            // déplacement (aucun micro-saut de 6px), puis suit le doigt au pixel près.
            this.startX += Math.sign(dx) * 6;
            dx = e.clientX - this.startX;
            try {
              if (this.track.setPointerCapture) this.track.setPointerCapture(e.pointerId);
            } catch (_) {}
          }

          // Mesure lissée de la vitesse d'éjection (flick / inertie)
          const now = performance.now();
          const dt = now - this.lastTime;
          if (dt > 8) {
            const v = (e.clientX - this.lastX) / dt;
            this.velocityX = this.velocityX * 0.35 + v * 0.65;
            this.lastX = e.clientX;
            this.lastTime = now;
          }

          // Suivi direct du doigt avec résistance élastique au-delà de 1 cran.
          // La bande continue de suivre le doigt (jusqu'à 1.5 cran) au lieu de se figer,
          // ce qui donne une sensation « collée au doigt » même sur un geste ample.
          // Résistance volontairement légère (0.42 / plafond 0.5) : un swipe franc doit
          // continuer d'accompagner le doigt, sinon la carte s'arrête sous le doigt.
          const rawDeltaSlots = -dx / this.metrics.step1;
          let clampedDelta = rawDeltaSlots;
          if (Math.abs(clampedDelta) > 1.0) {
            const sign = Math.sign(clampedDelta);
            const excess = Math.abs(clampedDelta) - 1.0;
            clampedDelta = sign * (1.0 + Math.min(0.5, excess * 0.42));
          }
          this.pos = this.dragStartPos + clampedDelta;
          this.targetPos = this.pos;
          this.scheduleRender();
        }, { passive: true });

        const onPointerEnd = (e) => {
          if (!this.isDragging) return;
          // Le relâchement d'un autre doigt ne doit pas terminer le geste en cours.
          if (this.pointerId !== null && e.pointerId !== this.pointerId) return;
          const wasCancelled = e.type === 'pointercancel';
          this.isDragging = false;
          this.isLocked = false;

          try {
            if (this.pointerId !== null && this.track.releasePointerCapture) {
              this.track.releasePointerCapture(this.pointerId);
            }
          } catch (_) {}
          this.pointerId = null;

          // Cible de repos garantie entière : la destination du glissement en cours
          // (ou la carte la plus proche si aucune cible n'est connue).
          const baseTarget = Math.round(
            Number.isFinite(this.dragStartTarget) ? this.dragStartTarget : this.dragStartPos
          );

          if (this.didDrag && !wasCancelled) {
            const rawDeltaSlots = -(e.clientX - this.startX) / this.metrics.step1;
            // Une vitesse mesurée il y a plus de 120 ms n'est plus un « flick » :
            // le doigt s'est arrêté avant de relâcher. Sans ce garde-fou, un swipe
            // suivi d'une pause repartait d'un cran dans le sens de la vitesse périmée.
            const isVelocityStale = performance.now() - this.lastTime > 120;
            const speed = isVelocityStale ? 0 : Math.abs(this.velocityX);

            // Décision : max 1 seule catégorie vers l'avant ou l'arrière
            let step = 0;
            if (speed > 0.14) {
              step = this.velocityX < 0 ? 1 : -1;
            } else if (Math.abs(rawDeltaSlots) > 0.16) {
              step = rawDeltaSlots > 0 ? 1 : -1;
            }

            // LIMITE STRICTE : STRICTEMENT 1 SEULE CATÉGORIE MAXIMUM (+1 ou -1)
            step = Math.max(-1, Math.min(1, step));
            // Geste trop court : on rejoint simplement la carte déjà visée, sans à-coup.
            this.targetPos = step === 0
              ? baseTarget
              : Math.round(this.dragStartPos) + step;
          } else {
            this.targetPos = baseTarget;
          }

          const isMobile = window.innerWidth < 768;
          // Durée courte + vitesse-aware : le doigt ne doit pas attendre,
          // le glide doit suivre la main 1:1 sans pause.
          const glideDuration = isMobile
            ? Math.max(140, Math.min(420, 200 - Math.abs(this.velocityX) * 100))
            : 800;

          const ease = isMobile ? EASE_FOLLOW : EASE_RELEASE;

          this.startGlide({
            duration: glideDuration,
            ease: ease
          });
        };

        window.addEventListener('pointerup', onPointerEnd, { passive: true });
        window.addEventListener('pointercancel', onPointerEnd, { passive: true });

        // ── 2. DÉFILEMENT MOLETTE / TRACKPAD : STRICTEMENT 1 CATÉGORIE PAR GESTE ──
        // Même en cas de geste très ample sur le trackpad ("wakha itla3 b ido bzaf"),
        // le carrousel ne doit avancer QUE d'une seule rubrique (+1 ou -1) sans s'emballer ("mayhrebch").
        let isWheelLocked = false;
        let wheelEndTimer = null;
        let wheelAccum = 0;
        let lastGestureSign = 0;

        const carouselWrap = this.track.closest('.rubriques-track-wrap') || this.track;

        carouselWrap.addEventListener('wheel', (e) => {
          // Si une modale d'exposition ou page secondaire est ouverte, on laisse son défilement natif
          if (isCollectionModalOpen() || isContactPageOpen() || isAboutPageOpen() || isNouveautesOpen()) {
            return;
          }

          // Le scroll du carrousel ne s'active QUE si le curseur est directement posé sur un casier
          if (!e.target.closest('.casier')) {
            return;
          }

          const absX = Math.abs(e.deltaX);
          const absY = Math.abs(e.deltaY);
          const isHorizontal = absX > absY;
          const rawDelta = isHorizontal ? e.deltaX : e.deltaY;
          const currentSign = Math.sign(rawDelta);

          // Filtrer les micro-bruits de capteur / doigts immobiles sur trackpad
          if (absX < 2.5 && absY < 2.5) return;

          // L'événement appartient au carrousel : on évite le scroll de page accidentel
          e.preventDefault();

          // Toute impulsion (y compris la queue d'inertie matérielle) réarme le silence
          clearTimeout(wheelEndTimer);
          wheelEndTimer = setTimeout(() => {
            isWheelLocked = false;
            wheelAccum = 0;
            lastGestureSign = 0;
          }, 240); // 240ms de silence = doigt levé et inertie finie

          // Si un geste a déjà consommé son unique transition :
          if (isWheelLocked) {
            // Renversement délibéré de direction en cours de geste (ex: coup sec dans l'autre sens)
            const hasReversed = (lastGestureSign !== 0) && (currentSign !== 0) && (currentSign !== lastGestureSign);
            if (hasReversed && Math.abs(rawDelta) > 16) {
              isWheelLocked = false;
              wheelAccum = 0;
            } else {
              // Absorption complète de l'inertie : IMPOSSIBLE de sauter plus d'une rubrique
              return;
            }
          }

          // Accumuler pour confirmer l'intention du swipe
          wheelAccum += rawDelta;

          // Seuil d'activation (12px) : réactif immédiatement mais filtre les effleurements
          if (Math.abs(wheelAccum) < 12) {
            return;
          }

          // VERROUILLAGE : strictement 1 passage pour toute la durée du geste
          isWheelLocked = true;
          lastGestureSign = Math.sign(wheelAccum);
          const dir = lastGestureSign > 0 ? 'next' : 'prev';
          wheelAccum = 0;

          this.swipe(dir);
        }, { passive: false });

        // ── 3. NAVIGATION CLAVIER ──
        window.addEventListener('keydown', (e) => {
          if (e.key === 'Escape') {
            closeCollectionModal();
            closeContactPage();
            closeAboutPage();
            closeNouveautesPage();
            return;
          }
          if (isCollectionModalOpen() && hc.items.length) {
            if (e.key === 'ArrowRight') { e.preventDefault(); hcStep(1); return; }
            if (e.key === 'ArrowLeft') { e.preventDefault(); hcStep(-1); return; }
          }
          if (isCollectionModalOpen() || isContactPageOpen() || isAboutPageOpen() || isNouveautesOpen()) return;
          if (e.key === 'ArrowRight') {
            e.preventDefault();
            this.swipe('next');
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            this.swipe('prev');
          }
        });

        // ── 4. REDIMENSIONNEMENT FLUIDE AVEC MISE EN CACHE ──
        const onResize = rafThrottle(() => {
          this.metrics = this.getMetrics();
          this.renderStage();
        });
        window.addEventListener('resize', onResize, { passive: true });
        window.addEventListener('load', onResize);
      }
    }

    let casiersEngine = null;
    let luxuryScrollEngine = null;

    function swipeCasiers(dir) {
      if (casiersEngine) casiersEngine.swipe(dir);
    }

    // ── GESTION HISTORIQUE & NAVIGATION "PRÉCÉDENT" TACTILE (SWIPE BACK MOBILE) ──
    let activeModal = null;
    let isHandlingPopState = false;

    function setModalHistory(modalName, extra = '') {
      activeModal = modalName;
      const hash = '#' + modalName + (extra ? '-' + extra : '');
      if (window.location.hash !== hash) {
        try {
          history.pushState({ modal: modalName, extra: extra || null }, '', hash);
        } catch (_) {}
      }
    }

    function removeModalHistory() {
      if (isHandlingPopState) {
        activeModal = null;
        return;
      }
      activeModal = null;
      if (history.state && history.state.modal) {
        isHandlingPopState = true;
        try {
          history.back();
        } catch (_) {}
        setTimeout(() => {
          isHandlingPopState = false;
        }, 250);
      } else if (window.location.hash) {
        try {
          history.replaceState(null, '', window.location.pathname + window.location.search);
        } catch (_) {}
      }
    }

    function initHistoryNavigation() {
      if (!history.state) {
        try {
          history.replaceState({ modal: null }, '', window.location.href);
        } catch (_) {}
      }

      window.addEventListener('popstate', () => {
        if (isHandlingPopState) return;
        isHandlingPopState = true;
        try {
          if (isCollectionModalOpen()) {
            closeCollectionModal();
          } else if (isContactPageOpen()) {
            closeContactPage();
          } else if (isAboutPageOpen()) {
            closeAboutPage();
          } else if (isNouveautesOpen()) {
            closeNouveautesPage();
          }
        } finally {
          setTimeout(() => {
            isHandlingPopState = false;
          }, 350);
        }
      });

      handleInitialHash();
      initEdgeSwipeBack();
    }

    function handleInitialHash() {
      const hash = window.location.hash;
      if (!hash) return;
      setTimeout(() => {
        if (hash === '#contact') {
          openContactPage();
        } else if (hash === '#about') {
          openAboutPage();
        } else if (hash === '#nouveautes') {
          openNouveautes();
        } else if (hash.startsWith('#collection')) {
          const catId = hash.replace('#collection-', '') || 'murano';
          openCollectionModal(catId);
        }
      }, 100);
    }

    // Geste de glissement depuis le bord gauche (compatible webview Instagram/WhatsApp/Safari/Android)
    function initEdgeSwipeBack() {
      const modals = document.querySelectorAll('.catalogue-page.fixed');
      modals.forEach((modal) => {
        let touchStartX = 0;
        let touchStartY = 0;
        let isEligible = false;

        modal.addEventListener('touchstart', (e) => {
          if (e.touches.length !== 1) return;
          const t = e.touches[0];
          touchStartX = t.clientX;
          touchStartY = t.clientY;
          isEligible = touchStartX <= 52;
        }, { passive: true });

        modal.addEventListener('touchend', (e) => {
          if (!isEligible) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - touchStartX;
          const dy = t.clientY - touchStartY;
          if (dx > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
            if (modal.id === 'collectionModal') closeCollectionModal();
            else if (modal.id === 'contactPage') closeContactPage();
            else if (modal.id === 'aboutPage') closeAboutPage();
            else if (modal.id === 'nouveautesPage') closeNouveautesPage();
          }
          isEligible = false;
        }, { passive: true });
      });
    }

    // ==========================================================================
    // EFFET GÉNIE MAC (macOS Window Genie Animation)
    // ==========================================================================
    const Genie = (() => {
      const OPEN_MS = 680;    // durée d'ouverture
      const CLOSE_MS = 520;   // durée de fermeture
      const KAPPA = 0.4;      // part du pincement portée par la déformation du contenu
      const STEPS = 28;       // nombre de points par côté pour dessiner la courbe en S

      const states = new WeakMap();
      const reduced = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
      const lerp = (a, b, t) => a + (b - a) * t;
      const easeOut = (k) => 1 - Math.pow(1 - k, 3);
      const easeInOut = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
      const logistic = (s) => { const x = Math.pow(s, 2.4), y = Math.pow(1 - s, 2.4); return x / (x + y); };
      const sCurve = (s) => KAPPA * s + (1 - KAPPA) * logistic(s);

      // Homographie « carré unité → quadrilatère » (Heckbert)
      function homography(p) {
        const x0 = p[0][0], y0 = p[0][1], x1 = p[1][0], y1 = p[1][1];
        const x2 = p[2][0], y2 = p[2][1], x3 = p[3][0], y3 = p[3][1];
        const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3;
        const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3;
        let g = 0, h = 0;
        if (Math.abs(dx3) > 1e-9 || Math.abs(dy3) > 1e-9) {
          const den = dx1 * dy2 - dx2 * dy1;
          g = (dx3 * dy2 - dx2 * dy3) / den;
          h = (dx1 * dy3 - dx3 * dy1) / den;
        }
        return [x1 - x0 + g * x1, x3 - x0 + h * x3, x0,
                y1 - y0 + g * y1, y3 - y0 + h * y3, y0,
                g, h, 1];
      }

      // Inverse d'une matrice 3×3 (rangée par rangée)
      function invert3(m) {
        const [a, b, c, d, e, f, g, h, i] = m;
        const A = e * i - f * h, B = -(d * i - f * g), C = d * h - e * g;
        const det = a * A + b * B + c * C;
        const k = 1 / det;
        return [A * k, -(b * i - c * h) * k, (b * f - c * e) * k,
                B * k, (a * i - c * g) * k, -(a * f - c * d) * k,
                C * k, -(a * h - b * g) * k, (a * e - b * d) * k];
      }

      function frame(t, W, H, o, dir, fromRect) {
        const aF  = easeOut(clamp(t / 0.72));
        const aFw = easeOut(clamp(t / 0.60));
        const aN  = easeInOut(clamp((t - 0.16) / 0.84));
        const aNw = easeInOut(clamp((t - 0.30) / 0.70));

        const fr = fromRect || {
          cx: W / 2, cy: H / 2, w: W, h: H,
          yFar1: dir > 0 ? 0 : H,
          yNear1: dir > 0 ? H : 0
        };

        const yFar0 = dir > 0 ? o.cy - o.h / 2 : o.cy + o.h / 2;
        const yNear0 = dir > 0 ? o.cy + o.h / 2 : o.cy - o.h / 2;

        const yf = lerp(yFar0, fr.yFar1, aF);
        const yn = lerp(yNear0, fr.yNear1, aN);
        const Wf = lerp(o.w, fr.w, aFw), cf = lerp(o.cx, fr.cx, aFw);
        const Wn = lerp(o.w, fr.w, aNw), cn = lerp(o.cx, fr.cx, aNw);

        const Lf = cf - Wf / 2, Rf = cf + Wf / 2;
        const Ln = cn - Wn / 2, Rn = cn + Wn / 2;

        const Lq = lerp(Lf, Ln, KAPPA), Rq = lerp(Rf, Rn, KAPPA);
        const quad = dir > 0
          ? [[Lf, yf], [Rf, yf], [Rq, yn], [Lq, yn]]
          : [[Lq, yn], [Rq, yn], [Rf, yf], [Lf, yf]];

        const M = homography(quad);
        const Mi = invert3(M);
        const toLocal = (x, y) => {
          const u = Mi[0] * x + Mi[1] * y + Mi[2];
          const v = Mi[3] * x + Mi[4] * y + Mi[5];
          const w = Mi[6] * x + Mi[7] * y + Mi[8];
          return [(u / w) * W, (v / w) * H];
        };

        const left = [], right = [];
        for (let k = 0; k <= STEPS; k++) {
          const s = k / STEPS;
          const y = lerp(yf, yn, s);
          const S = sCurve(s);
          left.push(toLocal(lerp(Lf, Ln, S), y));
          right.push(toLocal(lerp(Rf, Rn, S), y));
        }
        const pts = left.concat(right.reverse());
        const clip = 'polygon(' + pts.map(p => p[0].toFixed(1) + 'px ' + p[1].toFixed(1) + 'px').join(',') + ')';

        const matrix = 'matrix3d(' + [
          M[0] / W, M[3] / W, 0, M[6] / W,
          M[1] / H, M[4] / H, 0, M[7] / H,
          0, 0, 1, 0,
          M[2], M[5], 0, 1
        ].map(n => n.toFixed(12)).join(',') + ')';

        return { matrix, clip, quad };
      }

      function get(el) {
        let st = states.get(el);
        if (!st) {
          st = { t: 0, target: 0, raf: 0, timer: 0, active: false, originEl: null, o: null, dir: 1, W: 0, H: 0, fromRect: null, onOpened: null, onClosed: null };
          states.set(el, st);
        }
        return st;
      }

      function measureOrigin(st, W, H) {
        let r = st.originEl && st.originEl.isConnected ? st.originEl.getBoundingClientRect() : null;
        if (!r || (!r.width && !r.height)) r = { left: W / 2 - 60, top: H - 36, width: 120, height: 24 };
        const w = Math.min(Math.max(r.width, 64), W);
        const h = Math.min(Math.max(r.height, 28), H);
        st.o = {
          cx: clamp(r.left + r.width / 2, w / 2, W - w / 2),
          cy: clamp(r.top + r.height / 2, h / 2, H - h / 2),
          w, h
        };
        const refY = st.fromRect ? st.fromRect.cy : H / 2;
        st.dir = st.o.cy >= refY ? 1 : -1;
      }

      function paint(el, st) {
        const f = frame(st.t, st.W, st.H, st.o, st.dir, st.fromRect);
        el.style.transform = f.matrix;
        el.style.clipPath = f.clip;
        el.style.webkitClipPath = f.clip;
      }

      function clearInline(el) {
        el.style.transform = '';
        el.style.clipPath = '';
        el.style.webkitClipPath = '';
      }

      function begin(el, st) {
        st.W = el.offsetWidth || window.innerWidth;
        st.H = el.offsetHeight || window.innerHeight;
        measureOrigin(st, st.W, st.H);
      }

      function tween(el, st, target) {
        cancelAnimationFrame(st.raf);
        st.target = target;
        const from = st.t;
        const dist = Math.abs(target - from);
        const dur = Math.max(160, (target === 1 ? OPEN_MS : CLOSE_MS) * dist);
        const ease = target === 1
          ? (k) => 1 - (1 - k) * (1 - k)
          : (k) => (k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2);
        const t0 = performance.now();
        st.active = true;
        const step = (now) => {
          const k = clamp((now - t0) / dur);
          st.t = lerp(from, target, ease(k));
          if (k < 1) {
            paint(el, st);
            st.raf = requestAnimationFrame(step);
          } else {
            st.t = target;
            st.active = false;
            finish(el, st, target);
          }
        };
        st.raf = requestAnimationFrame(step);
      }

      function finish(el, st, target) {
        clearInline(el);
        el.classList.remove('is-genie');
        if (target === 0) {
          el.classList.add('hidden');
          el.classList.remove('is-visible');
          const cb = st.onClosed; st.onClosed = null;
          if (cb) cb();
        } else {
          const cb = st.onOpened; st.onOpened = null;
          if (cb) cb();
        }
      }

      function open(el, originEl, onShown, onOpened) {
        const st = get(el);
        const hidden = el.classList.contains('hidden');
        clearTimeout(st.timer);
        if (originEl) st.originEl = originEl;
        st.fromRect = null;

        if (reduced()) {
          st.t = 1; st.target = 1;
          el.classList.remove('is-visible');
          el.classList.remove('hidden');
          el.scrollTop = 0;
          if (onShown) onShown();
          requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-visible')));
          if (onOpened) onOpened();
          return;
        }

        if (!hidden && st.target === 1) return;
        st.onOpened = onOpened || null;

        if (hidden) {
          el.classList.remove('is-visible');
          el.classList.add('is-genie');
          el.classList.remove('hidden');
          el.scrollTop = 0;
          st.t = 0;
          begin(el, st);
          paint(el, st);
          if (onShown) onShown();
          void el.offsetWidth;
          el.classList.add('is-visible');
        } else {
          el.classList.add('is-genie');
          begin(el, st);
        }
        tween(el, st, 1);
      }

      function close(el, onClosed) {
        const st = get(el);
        if (el.classList.contains('hidden')) return;
        clearTimeout(st.timer);

        if (reduced()) {
          st.t = 0; st.target = 0;
          el.classList.remove('is-visible');
          st.timer = setTimeout(() => {
            el.classList.add('hidden');
            if (onClosed) onClosed();
          }, 260);
          return;
        }

        if (st.target === 0 && st.active) return;
        st.onClosed = onClosed || null;
        st.onOpened = null;
        st.fromRect = null;
        el.classList.add('is-genie');
        begin(el, st);
        if (!st.active) st.t = 1;
        paint(el, st);
        tween(el, st, 0);
      }

      // ── ANIMATION D'ÉCRITURE PROGRESSIVE DU TITRE LORS DU RETOUR CASIER (CALLIGRAPHIE DORÉE) ──
      function animateCasierTitleTyping(casierCard) {
        if (!casierCard) return;
        const title = casierCard.querySelector('.casier-title');
        if (!title) return;

        if (reduced()) return;

        const fullText = (title.dataset.fullTitle || title.textContent || '').trim();
        if (!fullText) return;
        title.dataset.fullTitle = fullText;

        if (typeof title._typingCleanup === 'function') {
          title._typingCleanup();
        }

        let typingTimer = null;
        let startTimer = null;

        const cleanup = () => {
          if (startTimer) clearTimeout(startTimer);
          if (typingTimer) clearTimeout(typingTimer);
          title.textContent = fullText;
          title.classList.remove('is-typing');
          title._typingCleanup = null;
        };

        title._typingCleanup = cleanup;

        // Préparation du conteneur avec écriture lettre par lettre pure (sans tiret/curseur)
        title.classList.add('is-typing');
        title.innerHTML = '';

        const charsContainer = document.createElement('span');
        charsContainer.className = 'casier-title-chars';

        title.appendChild(charsContainer);

        // Vitesse d'écriture adaptée à la longueur du mot pour une synchronisation idéale avec l'ombre
        const charDelay = Math.max(22, Math.min(32, Math.floor(480 / fullText.length)));

        // Démarre à ~70ms quand le dégradé sombre monte du sol pour un contraste parfait
        startTimer = setTimeout(() => {
          let index = 0;

          function typeNext() {
            if (!title._typingCleanup) return;

            if (index < fullText.length) {
              const ch = fullText[index];
              const charSpan = document.createElement('span');
              charSpan.className = 'casier-char casier-char-pop';
              charSpan.textContent = ch === ' ' ? '\u00A0' : ch;
              charsContainer.appendChild(charSpan);
              index++;

              typingTimer = setTimeout(typeNext, charDelay);
            } else {
              // Fin de frappe : le texte reste exactement tel quel, SANS aucun mouvement ni saut parasite
              typingTimer = null;
            }
          }

          typeNext();
        }, 70);
      }

      // Fermeture spécialisée : retour fluide de l'image produit vers le casier SANS DÉFORMATION
      // Fermeture spécialisée : retour fluide de l'image produit vers le casier SANS DÉFORMATION
      function closeImage(targetImg, targetCasierEl, onClosed, opts) {
        opts = opts || {};
        if (!targetImg || !targetCasierEl || reduced()) {
          document.querySelectorAll('.casier.is-casier-empty, .casier.is-returning').forEach(c => {
            c.classList.remove('is-casier-empty', 'is-returning');
          });
          if (onClosed) onClosed();
          return;
        }

        // Casier de destination visible (la carte avec coins arrondis et overflow:hidden)
        const casierCard = (targetCasierEl.closest && targetCasierEl.closest('.casier')) ||
                           (targetCasierEl.classList && targetCasierEl.classList.contains('casier') ? targetCasierEl : null) ||
                           document.querySelector('.casier.is-active-casier') ||
                           targetCasierEl;

        const vw = window.innerWidth;
        const vh = window.innerHeight;

        let startRect = (targetImg.getBoundingClientRect && targetImg.isConnected)
          ? targetImg.getBoundingClientRect()
          : null;

        let endRect = (casierCard && casierCard.getBoundingClientRect && casierCard.isConnected)
          ? casierCard.getBoundingClientRect()
          : null;

        // Sécurité si les dimensions de départ sont invalides ou masquées
        if (!startRect || startRect.width < 10 || startRect.height < 10) {
          const defH = Math.min(vh * 0.45, 340);
          const defW = Math.min(vw * 0.75, defH * (4 / 3));
          startRect = {
            left: (vw - defW) / 2,
            top: Math.max(50, (vh - defH) / 2 - 30),
            width: defW,
            height: defH
          };
        } else {
          // Normaliser startRect dans le viewport visible pour un départ toujours propre
          const clW = Math.min(startRect.width, vw * 0.9);
          const clH = Math.min(startRect.height, vh * 0.8);
          const clL = Math.max(8, Math.min(vw - clW - 8, startRect.left));
          const clT = Math.max(16, Math.min(vh - clH - 16, startRect.top));
          startRect = { left: clL, top: clT, width: clW, height: clH };
        }

        // Sécurité si le casier de destination est masqué ou hors écran
        if (!endRect || endRect.width < 10 || endRect.height < 10) {
          const cardH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--casier-h')) || Math.min(vh * 0.28, 240);
          const cardW = cardH * (4 / 3);
          endRect = {
            left: (vw - cardW) / 2,
            top: (vh - cardH) / 2,
            width: cardW,
            height: cardH
          };
        }

        const startRadius = parseFloat(window.getComputedStyle(targetImg).borderRadius) ||
          parseFloat(window.getComputedStyle(targetImg.parentElement || targetImg).borderRadius) || 0;
        const endRadius = (casierCard && casierCard.isConnected) ? (parseFloat(window.getComputedStyle(casierCard).borderRadius) || 12) : 12;

        // Pré-synchroniser immédiatement l'image du casier pour qu'elle corresponde exactement dès l'envol
        const targetSrc = targetImg.currentSrc || targetImg.src;
        const casierImg = casierCard.querySelector ? casierCard.querySelector('.casier-img') : null;
        // Mode fondu enchaîné (carrousels) : le casier garde SON artwork, le clone s'y fond à l'arrivée
        if (!opts.crossfade && casierImg && targetSrc && casierImg.src !== targetSrc) {
          casierImg.src = targetSrc;
        }

        // Pendant tout le vol retour, le casier reste rigoureusement vide (alcôve d'attente)
        if (casierCard.classList) {
          casierCard.classList.add('is-returning');
          if (!opts.crossfade) casierCard.classList.add('is-casier-empty');
        }

        // Clone volant : conteneur autonome qui vole vers le casier
        const clone = document.createElement('div');
        clone.className = 'genie-flying-image';
        clone.style.position = 'fixed';
        clone.style.left = '0px';
        clone.style.top = '0px';
        clone.style.width = startRect.width.toFixed(2) + 'px';
        clone.style.height = startRect.height.toFixed(2) + 'px';
        clone.style.transform = `translate3d(${startRect.left.toFixed(2)}px, ${startRect.top.toFixed(2)}px, 0)`;
        clone.style.transformOrigin = '0 0';
        clone.style.zIndex = '999999';
        clone.style.pointerEvents = 'none';
        clone.style.overflow = 'hidden';
        clone.style.borderRadius = startRadius + 'px';
        clone.style.boxShadow = '0 20px 45px rgba(10, 24, 21, 0.28), 0 4px 12px rgba(10, 24, 21, 0.15)';
        clone.style.willChange = 'transform, width, height, border-radius, box-shadow';

        // L'image interne garde strictement son ratio naturel (object-fit: cover, aucune déformation)
        // Elle vole PURE (sans aucun shadow pendant le vol)
        const cloneImg = document.createElement('img');
        cloneImg.src = targetSrc;
        cloneImg.alt = '';
        cloneImg.style.width = '100%';
        cloneImg.style.height = '100%';
        cloneImg.style.objectFit = 'cover';
        {
          const focRaw = casierCard ? parseFloat(getComputedStyle(casierCard).getPropertyValue('--casier-focus-y')) : NaN;
          cloneImg.style.objectPosition = isFinite(focRaw) ? `center ${focRaw}%` : 'center';
        }
        cloneImg.style.display = 'block';
        cloneImg.style.transformOrigin = '50% 50%';
        clone.appendChild(cloneImg);

        // Le casier « Tableaux » affiche l'image agrandie (zoom centré). Le clone s'agrandit donc pendant
        // le vol pour atterrir exactement sur le même cadrage : plus de saut visuel à l'arrivée.
        let endZoom = 1;
        if (casierCard.classList && casierCard.classList.contains('casier-tableaux')) {
          const z = parseFloat(getComputedStyle(casierCard).getPropertyValue('--tableau-image-zoom'));
          if (z > 100) endZoom = z / 100;
        }
        document.body.appendChild(clone);

        // Masquer temporairement l'image originale dans la modale pendant le vol
        if (targetImg.style) targetImg.style.visibility = 'hidden';

        const dur = Math.min(460, Math.max(380, CLOSE_MS));
        const t0 = performance.now();

        // Easing fluide inspiré Apple : départ énergique, décélération ultra-douce
        const ease = (k) => 1 - Math.pow(1 - k, 3.5);

        function paintFrame(p) {
          // p va de 0 (position de départ dans la modale) à 1 (arrivée exacte sur le casier)
          const curX = lerp(startRect.left, endRect.left, p);
          const curY = lerp(startRect.top, endRect.top, p);
          const curW = lerp(startRect.width, endRect.width, p);
          const curH = lerp(startRect.height, endRect.height, p);
          const curRadius = lerp(startRadius, endRadius, p);

          const shadowBlur = lerp(45, 20, p);
          const shadowAlpha = lerp(0.28, 0.35, p);

          clone.style.transform = `translate3d(${curX.toFixed(2)}px, ${curY.toFixed(2)}px, 0)`;
          clone.style.width = `${curW.toFixed(2)}px`;
          clone.style.height = `${curH.toFixed(2)}px`;
          clone.style.borderRadius = `${curRadius.toFixed(1)}px`;
          if (endZoom !== 1) cloneImg.style.transform = `scale(${lerp(1, endZoom, p).toFixed(4)})`;
          clone.style.boxShadow = `0 ${lerp(20, 10, p).toFixed(1)}px ${shadowBlur.toFixed(1)}px rgba(10, 24, 21, ${shadowAlpha.toFixed(2)})`;
        }

        const cleanup = () => {
          if (!opts.crossfade) clone.remove();
          if (targetImg.style) targetImg.style.visibility = '';

          // ── L'IMAGE ATTERRIT DANS LE CASIER VIDE : IL SE REMPLIT EXACTEMENT À CE MOMENT ──
          // ── TATRJA3 TSWIRA 3AD L'OMBRE ITLA3 MN L-TE7T L L-FOQ B ANIMATION FADE ──
          // ── W TA TITRE ITKTEB B ANIMATION MZYANA (ÉCRITURE CALLIGRAPHIQUE DORÉE) ──
          if (casierCard && casierCard.classList) {
            casierCard.classList.remove('is-returning', 'is-casier-empty', 'casier-body-wait');
            void casierCard.offsetWidth; // Force reflow : le texte (rangé en bas) remonte ici, comme à la sélection
            casierCard.classList.add('casier-shadow-reveal');

            // Plus d'écriture lettre par lettre : le titre reste tel quel et remonte avec la carte (lift)

            setTimeout(() => {
              casierCard.classList.remove('casier-shadow-reveal');
            }, 850);
          }

          if (opts.crossfade) clone.remove();
          if (onClosed) onClosed();
        };

        let casierRevealed = false;
        let rafId;
        const step = (now) => {
          const k = clamp((now - t0) / dur);
          const p = ease(k);
          paintFrame(p);

          // Mode carrousel : l'artwork de la carte réapparaît en opacity dès le début de la fermeture,
          // il est donc déjà en place quand l'image volante arrive dessus.
          if (opts.crossfade && !casierRevealed) {
            casierRevealed = true;
            if (casierCard.classList) {
              casierCard.classList.add('casier-body-wait'); // le texte reste rangé en bas jusqu'à l'atterrissage
              casierCard.classList.remove('is-returning', 'is-casier-empty');
              void casierCard.offsetWidth;
              casierCard.classList.add('casier-fade-in');
              setTimeout(() => casierCard.classList.remove('casier-fade-in'), 700);
            }
          }

          // Mode carrousel : l'image volante s'estompe pendant le vol pour laisser apparaître
          // l'artwork de la carte (déjà là depuis le début). À l'arrivée, il n'y a plus rien à attendre.
          if (opts.crossfade) {
            const fadeT = clamp((k - 0.2) / 0.65);
            clone.style.setProperty('opacity', (1 - fadeT).toFixed(3), 'important');
            // Morphing : l'image volante se défocalise en s'estompant (le flou se dissout dans l'artwork de la carte)
            cloneImg.style.filter = fadeT > 0 ? `blur(${(fadeT * 7).toFixed(1)}px)` : '';
          }

          if (k < 1) {
            rafId = requestAnimationFrame(step);
          } else {
            // Atterrissage exact au pixel près sur le casier
            paintFrame(1);
            cleanup();
          }
        };

        rafId = requestAnimationFrame(step);
      }

      return { open, close, closeImage, animateCasierTitleTyping, _frame: frame };
    })();

    // ── GESTION DES MODALES D'EXPOSITION ──
    // Rétablit le défilement de la page seulement quand plus aucune page modale n'est ouverte
    function releaseBodyScroll() {
      if (!isCollectionModalOpen() && !isContactPageOpen() && !isAboutPageOpen() && !isNouveautesOpen()) {
        document.body.style.overflow = '';
        document.querySelectorAll('.casier.is-casier-empty, .casier.is-returning').forEach(c => {
          c.classList.remove('is-casier-empty', 'is-returning');
        });
      }
    }

    let isCollectionModalClosing = false;

    function openCollectionModal(catId, originEl) {
      isCollectionModalClosing = false;
      lastActiveCatId = catId || 'murano';
      const modal = document.getElementById('collectionModal');
      if (!modal) return;
      modal.scrollTop = 0; // Toujours ouvrir tout en haut au premier produit
      setModalHistory('collection', lastActiveCatId);
      document.body.style.overflow = 'hidden';

      modal.classList.remove('is-visible', 'is-product-closing', 'hc-intro-pending', 'hc-intro-running', 'hc-intro-closing');
      modal.classList.remove('hidden');
      renderModalProducts(lastActiveCatId);
      refreshIcons();
      void modal.offsetWidth;
      requestAnimationFrame(() => {
        if (!isCollectionModalClosing && !modal.classList.contains('hidden')) {
          modal.classList.add('is-visible');
        }
      });
    }

    function closeCollectionModal() {
      const modal = document.getElementById('collectionModal');
      if (!modal || modal.classList.contains('hidden') || isCollectionModalClosing) return;
      isCollectionModalClosing = true;

      // Masquer l'indicateur vertical dès la fermeture
      const tracker = document.getElementById('verticalReelTracker');
      if (tracker) tracker.classList.add('hidden');

      removeModalHistory();
      hcStop();

      // Assurer que le casier actif de cette catégorie est bien au centre et visible
      if (typeof casiersEngine !== 'undefined' && casiersEngine && typeof casiersEngine.getDiff === 'function') {
        const catIdx = casiersEngine.categories.findIndex(c => c.id === lastActiveCatId);
        if (catIdx !== -1) {
          const diff = casiersEngine.getDiff(catIdx, casiersEngine.pos);
          if (Math.abs(diff) > 0.05) {
            casiersEngine.pos = catIdx;
            casiersEngine.targetPos = catIdx;
            casiersEngine.renderStage();
          }
        }
      }

      const activeCasier = document.querySelector(`.casier[data-cat-id="${lastActiveCatId}"]`) ||
                           document.querySelector('.casier.is-active-casier') ||
                           document.querySelector('.casier');

      // Carrousel (Tableaux / Luminaires) : l'image du produit affiché (peu importe lequel) vole vers la carte,
      // rétrécit, puis se fond en opacity sur l'artwork du casier.
      const isCarouselClose = !!(hc.items.length && hc.area && hc.area.isConnected);

      // Le casier reste vide en attente de l'arrivée du produit (sauf crossfade carrousel: l'artwork reste visible)
      if (activeCasier && activeCasier.classList && !isCarouselClose) {
        activeCasier.classList.add('is-casier-empty');
      }

      // L'image qui doit retourner au casier est TOUJOURS le premier produit (l'image emblématique du casier)
      const catObj = CATEGORIES.find(c => c.id === lastActiveCatId) || CATEGORIES[0];
      const firstArticle = modal.querySelector('#modalProductsGrid .product-editorial-article:first-child');
      let targetImg = (firstArticle ? firstArticle.querySelector('img') : null) ||
                      modal.querySelector('#modalProductsGrid img.photo-rounded') ||
                      modal.querySelector('#modalProductsGrid img');
      if (isCarouselClose) {
        const curIdx = Math.max(0, Math.min(hc.items.length - 1, Math.round(hc.pos)));
        const curCarouselImg = hc.items[curIdx].querySelector('img');
        if (curCarouselImg) targetImg = curCarouselImg;
      }

      if (!targetImg) {
        targetImg = new Image();
        targetImg.src = catObj.featuredImage;
      }

      // Synchronisation absolue de l'image du casier avec la photo emblématique de la catégorie (featuredImage)
      if (activeCasier) {
        const casierImg = activeCasier.querySelector('.casier-img');
        if (casierImg && catObj.featuredImage && casierImg.getAttribute('src') !== catObj.featuredImage) {
          casierImg.src = catObj.featuredImage;
        }
      }

      const executeClose = () => hcRunOutro(() => {
        modal.classList.add('is-product-closing');

        Genie.closeImage(targetImg, activeCasier, () => {
          modal.classList.add('hidden');
          modal.classList.remove('is-visible', 'is-product-closing', 'hc-intro-pending', 'hc-intro-running', 'hc-intro-closing');
          hcCancelIntro();
          modal.scrollTop = 0;
          document.querySelectorAll('.casier.is-casier-empty, .casier.is-returning, .casier.casier-body-wait').forEach(c => {
            c.classList.remove('is-casier-empty', 'is-returning', 'casier-body-wait');
          });
          releaseBodyScroll();
          isCollectionModalClosing = false;
        }, { crossfade: isCarouselClose });
      });

      const runClose = executeClose;

      // Si le client a scrollé vers le bas (dans tableaux, lustres, etc.) :
      // On remonte fluidement la page vers le tout premier produit AVANT de fermer ("lpage tla3 l awal produit 3ad tsed")
      if (modal.scrollTop > 30) {
        const startScroll = modal.scrollTop;
        // Durée posée et feutrée (environ 520ms à 700ms) pour bien apprécier la remontée élégante
        const scrollDur = Math.min(700, Math.max(500, startScroll * 0.35));
        const scrollT0 = performance.now();
        const easeOutQuart = (t) => 1 - Math.pow(1 - t, 4);

        const scrollStep = (now) => {
          const p = Math.min(1, (now - scrollT0) / scrollDur);
          modal.scrollTop = startScroll * (1 - easeOutQuart(p));

          if (p < 1) {
            requestAnimationFrame(scrollStep);
          } else {
            modal.scrollTop = 0;
            // Retard posé ("zid chwiya lwa9t fdak retard") : pause d'environ 180ms pour que l'œil
            // se pose bien sur le premier produit avant le décollage majestueux vers le casier
            setTimeout(() => {
              runClose();
            }, 180);
          }
        };

        requestAnimationFrame(scrollStep);
      } else {
        modal.scrollTop = 0;
        runClose();
      }
    }

    function isCollectionModalOpen() {
      const modal = document.getElementById('collectionModal');
      return modal && !modal.classList.contains('hidden');
    }

    // ==========================================================================
    // Animations fluides des fenêtres ouvertes depuis la navigation du footer
    // ==========================================================================
    const NavAnimations = {
      open(pageId, type, onReady) {
        const page = document.getElementById(pageId);
        if (!page) return;

        // Nettoyer les éventuels timers précédents
        if (page._navTimer) clearTimeout(page._navTimer);

        // Supprimer l'ancien overlay s'il existe
        const oldOverlay = document.getElementById('navTransitionOverlay');
        if (oldOverlay) oldOverlay.remove();

        // Réinitialiser la fenêtre dans son état discret avant le fade-in.
        page.classList.remove('is-nav-closing', 'is-nav-open');
        page.classList.remove('hidden');
        page.scrollTop = 0;

        if (typeof onReady === 'function') onReady();

        // Forcer le reflow afin que le navigateur enregistre l'état initial.
        void page.offsetHeight;

        // Deux frames séparent l'état initial de l'état ouvert pour lancer la transition.
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            page.classList.add('is-nav-open');
          });
        });
      },

      close(pageId, onComplete) {
        const page = document.getElementById(pageId);
        if (!page || page.classList.contains('hidden')) return;

        if (page._navTimer) clearTimeout(page._navTimer);

        // Lance le fade-out/scale-out de la fenêtre.
        page.classList.remove('is-nav-open');
        page.classList.add('is-nav-closing');

        // Masquer la fenêtre après la transition CSS.
        page._navTimer = setTimeout(() => {
          page.classList.add('hidden');
          page.classList.remove('is-nav-closing');
          page.scrollTop = 0;
          if (typeof onComplete === 'function') onComplete();
        }, 480);
      }
    };

    function openContactPage() {
      const page = document.getElementById('contactPage');
      if (!page) return;
      setModalHistory('contact');
      document.body.style.overflow = 'hidden';
      NavAnimations.open('contactPage', 'contact', () => {
        refreshIcons();
      });
    }

    function closeContactPage() {
      const page = document.getElementById('contactPage');
      if (!page || page.classList.contains('hidden')) return;
      removeModalHistory();
      NavAnimations.close('contactPage', () => {
        releaseBodyScroll();
      });
    }

    function isContactPageOpen() {
      const page = document.getElementById('contactPage');
      return page && !page.classList.contains('hidden');
    }

    // ── À PROPOS : chaque produit s'ouvre en 2 plans reliés par un effet de morphing ──
    //   Plan 1 : la photo ENTIÈRE, dans sa forme d'origine (même proportions que l'image).
    //   Plan 2 : un rectangle zoomé sur UN point précis du produit (`spot`).
    //   Entre les deux, le cadre change de forme et la photo glisse / zoome en continu (morphing).
    // spot = [x, y, size]   (+ `aspect` facultatif : proportions largeur/hauteur du rectangle zoomé, ex. 1.5 = plus haut, 2.0 = plus large)
    //   x, y = point de la photo à montrer, en fraction de l'image
    //          (0 = bord gauche/haut, 1 = bord droit/bas ; [0.5, 0.5] = le centre)
    //   size = part de la largeur de la photo visible dans le rectangle (0.4 = 40 %) : plus petit = plus zoomé.
    // QUALITÉ : la photo n'est jamais agrandie au-delà de sa résolution réelle (pas de flou).
    const ABOUT_PRODUCTS = [
      { id: 'murano',     src: null, spot: [0.61, 0.43, 0.45] },   // les TÊTES des deux poules ensemble (crêtes, yeux, becs)
      { id: 'luminaires', src: 'https://i.postimg.cc/Th8F5n9y/ECLAIRAGE-NW-BG.png',                 spot: [0.50, 0.74, 0.95], aspect: 2.4 },   // les TROIS ampoules allumées ensemble (bande large centrée sur la lumière)
      { id: 'porcelaine', src: 'https://i.postimg.cc/vmCp7RtJ/PORCLAIN-NW-BG.jpg',                  spot: [0.50, 0.50, 0.45] },
      { id: 'argenterie', src: 'https://i.postimg.cc/NFFY7qW4/TEA-SERVICE-NW-BG-UNZOOMED-TAKE.jpg', spot: [0.50, 0.50, 0.88], aspect: 1.5 },   // zoom très léger : le service à thé reste visible en entier
      { id: 'cristal',    src: 'https://i.postimg.cc/15cRNTm4/CUT-CRISTAL-NW-BG.jpg',               spot: [0.50, 0.50, 0.88], aspect: 1.5 }   // zoom très léger : carafe et coupe visibles en entier
    ];

    // Une couche par produit (créée une seule fois) : <div masque rectangle> → <img>
    function ensureAboutRevealLayers(page) {
      if (page._aboutLayers) return page._aboutLayers;
      const background = page.querySelector('.about-murano-background');
      const muranoImg = page.querySelector('.about-murano-image');
      if (!background) return [];
      const stack = document.createElement('div');
      stack.className = 'about-reveal-stack';
      background.appendChild(stack);
      page._aboutLayers = ABOUT_PRODUCTS.map((def) => {
        const layer = document.createElement('div');
        layer.className = 'about-reveal-layer';
        const img = new Image();
        img.className = 'about-reveal-img';
        img.alt = '';
        img.decoding = 'async';
        const ready = new Promise((resolve) => {
          img.onload = () => resolve(true);
          img.onerror = () => resolve(false);
        });
        img.src = def.src || (muranoImg && muranoImg.getAttribute('src')) || '';
        layer.appendChild(img);
        stack.appendChild(layer);
        return { def, layer, img, ready };
      });
      return page._aboutLayers;
    }

    function cancelAboutReveals(page) {
      page._aboutToken = (page._aboutToken || 0) + 1;
      (page._aboutAnims || []).forEach((animation) => animation.cancel());
      page._aboutAnims = [];
      (page._aboutLayers || []).forEach((item) => {
        item.layer.style.clipPath = '';
        item.img.style.transform = '';
      });
    }

    async function playAboutReveals(page) {
      const layers = ensureAboutRevealLayers(page);
      if (!layers.length) return;
      cancelAboutReveals(page);
      const token = page._aboutToken;

      // On attend (3 s max) que les photos soient chargées pour connaître leurs dimensions.
      await Promise.race([
        Promise.all(layers.map((item) => item.ready)),
        new Promise((resolve) => setTimeout(resolve, 3000))
      ]);
      if (token !== page._aboutToken || page.classList.contains('hidden')) return;

      const usable = layers.filter((item) => item.img.complete && item.img.naturalWidth > 0);
      if (!usable.length) return;

      // Le produit qui ouvre la séquence change à chaque ouverture de la page.
      const rotation = (page._aboutRun || 0) % usable.length;
      page._aboutRun = (page._aboutRun || 0) + 1;
      const order = usable.slice(rotation).concat(usable.slice(0, rotation));

      const width = window.innerWidth;
      const height = window.innerHeight;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const snap = (v) => Math.round(v * dpr) / dpr;           // alignement sur les pixels de l'écran = netteté

      // Emplacements : UNIQUEMENT dans les marges. On mesure le texte et on évite sa zone (+ marge de sécurité).
      const copy = page.querySelector('.about-copy');
      const header = page.querySelector('.sticky');
      const GAP = 32;
      const topLimit = (header ? header.getBoundingClientRect().bottom : 64) + 8;
      const tr = copy ? copy.getBoundingClientRect() : { left: width / 2, right: width / 2, top: height / 2, bottom: height / 2 };
      const isMobile = width < 768;
      let side;
      let placeCell;

      if (isMobile) {
        // ── VERSION TÉLÉPHONE : ANIMATION MORPHING EN HAUT (LFO9) ET EN BAS (LTA7T), CENTRÉE (LWST) ──
        const topSpace = Math.max(0, tr.top - topLimit);
        const bottomSpace = Math.max(0, height - tr.bottom);

        // Taille de la cellule carrée adaptée aux téléphones
        side = Math.round(Math.max(120, Math.min(170, width * 0.46, (topSpace - 16) * 0.92, (bottomSpace - 16) * 0.92)));

        // Position horizontale : STRICTEMENT AU CENTRE ("lwst dyl lfo9 olwst ta dyl lta7t")
        const xCenter = snap((width - side) / 2);

        // Position verticale au centre de l'espace haut (entre header et texte)
        const yTop = snap(topLimit + Math.max(6, (topSpace - side) / 2));

        // Position verticale au centre de l'espace bas (entre texte et bas d'écran)
        const yBottom = snap(tr.bottom + Math.max(6, (bottomSpace - side) / 2));

        placeCell = (n) => {
          // Alternance : haut (lfo9) / bas (lta7t), tous les deux parfaitement centrés
          const isTop = (n % 2 === 0);
          return {
            x: xCenter,
            y: isTop ? yTop : yBottom
          };
        };
      } else {
        // ── VERSION DESKTOP : MARGES AUTOUR DU TEXTE (GAUCHE, DROITE, HAUT, BAS) ──
        let zones = [
          { x0: 8, y0: topLimit, x1: tr.left - GAP, y1: height - 8 },            // à gauche du texte
          { x0: tr.right + GAP, y0: topLimit, x1: width - 8, y1: height - 8 },   // à droite du texte
          { x0: 8, y0: topLimit, x1: width - 8, y1: tr.top - GAP },              // au-dessus du texte
          { x0: 8, y0: tr.bottom + GAP, x1: width - 8, y1: height - 8 }          // sous le texte
        ].map((z) => Object.assign(z, { fit: Math.min(z.x1 - z.x0, z.y1 - z.y0) })).filter((z) => z.fit >= 110);
        if (zones.length) {
          const bestFit = Math.max.apply(null, zones.map((z) => z.fit));
          side = Math.round(Math.min(300, bestFit));
          zones = zones.filter((z) => z.fit >= side);
        } else {
          side = 140;
          zones = [{ x0: 8, y0: Math.max(topLimit, height - side - 8), x1: width - 8, y1: height - 8, fit: side }];
        }
        const FX = [0.5, 0.15, 0.85, 0.3, 0.7];
        const FY = [0.3, 0.7, 0.2, 0.8, 0.5];
        placeCell = (n) => {
          const z = zones[n % zones.length];
          return {
            x: z.x0 + (z.x1 - z.x0 - side) * FX[n % FX.length],
            y: z.y0 + (z.y1 - z.y0 - side) * FY[(n * 2 + 1) % FY.length]
          };
        };
      }

      // Rythme d'un produit (fractions de PRODUCT_MS) :
      // ouverture → plan 1 → MORPHING → plan 2 → fermeture
      const PRODUCT_MS = 3400;
      const OPEN_END = 0.14;
      const HOLD1_END = 0.34;
      const MORPH_END = 0.62;
      const HOLD2_END = 0.90;
      const EASE_OPEN = 'cubic-bezier(0.22, 1, 0.36, 1)';
      const EASE_MORPH = 'cubic-bezier(0.76, 0, 0.24, 1)';
      const EASE_CLOSE = 'cubic-bezier(0.65, 0, 0.35, 1)';
      const EPS = 0.00001;
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const count = order.length;
      const anims = [];
      const rect = (x, y, w, h) => `inset(${y}px ${width - x - w}px ${height - y - h}px ${x}px)`;

      order.forEach((item, p) => {
        const img = item.img;
        const nw = img.naturalWidth;
        const nh = img.naturalHeight;
        const spot = item.def.spot;
        const cell = placeCell(p);
        const cx = cell.x + side / 2;
        const cy = cell.y + side / 2;

        // PLAN 1 : photo entière, forme d'origine, centrée dans la cellule (jamais agrandie au-delà de sa résolution).
        const s1 = Math.min(side / nw, side / nh, 1 / dpr);
        const w1 = nw * s1;
        const h1 = nh * s1;
        const x1 = snap(cx - w1 / 2);
        const y1 = snap(cy - h1 / 2);

        // PLAN 2 : rectangle (jamais carré) zoomé sur le point précis du produit.
        const aspect2 = item.def.aspect || (nw / nh >= 1.15 ? 2.0 : 1.5);   // `aspect` du produit s'il est défini
        const w2 = side;
        const h2 = Math.round(side / aspect2);
        const x2 = snap(cx - w2 / 2);
        const y2 = snap(cy - h2 / 2);
        let s2 = Math.min(1 / dpr, w2 / (spot[2] * nw));
        s2 = Math.max(s2, w2 / nw, h2 / nh);                         // la photo couvre toujours le rectangle
        const iw2 = nw * s2;
        const ih2 = nh * s2;
        const left2 = snap(Math.min(x2, Math.max(x2 + w2 - iw2, cx - spot[0] * iw2)));
        const top2 = snap(Math.min(y2, Math.max(y2 + h2 - ih2, cy - spot[1] * ih2)));

        // La photo est posée à l'échelle la plus nette ; le plan 1 la réduit (jamais d'agrandissement).
        const base = Math.max(s1, s2);
        img.style.width = nw * base + 'px';
        img.style.height = nh * base + 'px';
        const view1 = `translate(${x1}px, ${y1}px) scale(${s1 / base})`;
        const view2 = `translate(${left2}px, ${top2}px) scale(${s2 / base})`;
        const open1 = rect(x1, y1, w1, h1);
        const open2 = rect(x2, y2, w2, h2);
        const closed1 = rect(x1, y1 + h1 / 2, w1, 0);                // ligne horizontale au centre
        const closed2 = rect(x2, y2 + h2 / 2, w2, 0);

        if (reduceMotion) {
          if (p === 0) {
            item.layer.style.clipPath = open1;
            img.style.transform = view1;
          }
          return;
        }

        const t0 = p / count;
        const t1 = (p + 1) / count;
        const span = t1 - t0;
        const frames = [];
        if (t0 > 0) frames.push({ clipPath: closed1, transform: view1, offset: 0, easing: 'linear' });   // fermé en attendant son tour
        frames.push(
          { clipPath: closed1, transform: view1, offset: t0, easing: EASE_OPEN },                            // ouverture
          { clipPath: open1, transform: view1, offset: t0 + span * OPEN_END, easing: 'linear' },             // plan 1 : photo entière
          { clipPath: open1, transform: view1, offset: t0 + span * HOLD1_END, easing: EASE_MORPH },          // début du morphing
          { clipPath: open2, transform: view2, offset: t0 + span * MORPH_END, easing: 'linear' },            // plan 2 : zoom sur le spot
          { clipPath: open2, transform: view2, offset: t0 + span * HOLD2_END, easing: EASE_CLOSE },          // fin de la pause
          { clipPath: closed2, transform: view2, offset: t1 - EPS, easing: 'linear' },                       // refermé
          { clipPath: closed2, transform: view2, offset: 1, easing: 'linear' }
        );

        const timing = { duration: PRODUCT_MS * count, iterations: Infinity, fill: 'both' };
        // Deux animations synchronisées (même easing) : le masque change de forme, la photo glisse et zoome dedans.
        anims.push(item.layer.animate(frames.map((f) => ({ clipPath: f.clipPath, offset: f.offset, easing: f.easing })), timing));
        anims.push(img.animate(frames.map((f) => ({ transform: f.transform, offset: f.offset, easing: f.easing })), timing));
      });

      page._aboutAnims = anims;
    }

    function openAboutPage() {
      const page = document.getElementById('aboutPage');
      if (!page) return;
      setModalHistory('about');
      document.body.style.overflow = 'hidden';
      ensureAboutRevealLayers(page); // lance le chargement des photos pendant l'ouverture de la page
      NavAnimations.open('aboutPage', 'about', () => {
        refreshIcons();
        playAboutReveals(page);
      });
    }

    function closeAboutPage() {
      const page = document.getElementById('aboutPage');
      if (!page || page.classList.contains('hidden')) return;
      removeModalHistory();
      cancelAboutReveals(page);
      NavAnimations.close('aboutPage', () => {
        releaseBodyScroll();
      });
    }

    function isAboutPageOpen() {
      const page = document.getElementById('aboutPage');
      return page && !page.classList.contains('hidden');
    }

    let aboutResizeTimer = null;
    window.addEventListener('resize', () => {
      if (isAboutPageOpen()) {
        clearTimeout(aboutResizeTimer);
        aboutResizeTimer = setTimeout(() => {
          const page = document.getElementById('aboutPage');
          if (page && isAboutPageOpen()) playAboutReveals(page);
        }, 220);
      }
    }, { passive: true });

    function openNouveautes() {
      const page = document.getElementById('nouveautesPage');
      if (!page) return;
      setModalHistory('nouveautes');
      document.body.style.overflow = 'hidden';
      NavAnimations.open('nouveautesPage', 'nouveautes', () => {
        refreshIcons();
        const input = document.getElementById('newsEmail');
        if (input) setTimeout(() => input.focus(), 250);
      });
    }

    function closeNouveautesPage() {
      const page = document.getElementById('nouveautesPage');
      if (!page || page.classList.contains('hidden')) return;
      removeModalHistory();
      NavAnimations.close('nouveautesPage', () => {
        releaseBodyScroll();
      });
    }

    function isNouveautesOpen() {
      const page = document.getElementById('nouveautesPage');
      return page && !page.classList.contains('hidden');
    }

    // ── HORIZONTAL ARC-CAROUSEL POUR TABLEAUX DANS LA MODALE ──
    const hc = {
      area: null, track: null, info: null, items: [], products: [],
      pos: 0, target: 0, active: -1, raf: null, dragging: false,
      startX: 0, startTarget: 0, snapTimer: null, lastWheel: 0,
      metrics: null, velocityX: 0, lastX: 0, lastTime: 0, didDrag: false,
      pointerId: null, cleanups: []
    };

    // Toutes les rubriques s'affichent en carrousel horizontal slide dans la modale (même mise en page que Tableaux & Luminaires)
    const HC_CATEGORIES = null; // (ancienne liste ['tableaux', 'lustres'] — plus utilisée)

    // Flèches du slide (Tableaux / Luminaires) : simples chevrons, sans cadre ni fond
    const HC_ARROW_SVG = (d) => `<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
    const HC_ARROW_PREV = `<button type="button" class="hc-arrow" data-dir="-1" aria-label="Précédent">${HC_ARROW_SVG('M15 5l-7 7 7 7')}</button>`;
    const HC_ARROW_NEXT = `<button type="button" class="hc-arrow" data-dir="1" aria-label="Suivant">${HC_ARROW_SVG('M9 5l7 7-7 7')}</button>`;

    // ── MÉTRAGE ANIMÉ (Tableaux) : flèches qui s'étirent autour du tableau actif, avec ses dimensions ──
    // Largeur = flèche horizontale au-dessus, hauteur = flèche verticale à droite (convention « L x H » du champ dimensions).
    const HC_MEASURE_HTML = `<div id="hcMeasure" class="hc-measure" aria-hidden="true">
      <div class="hc-m hc-m-w"><span class="hc-m-line"></span><span class="hc-m-label" id="hcMeasureW"></span></div>
      <div class="hc-m hc-m-h"><span class="hc-m-line"></span><span class="hc-m-label" id="hcMeasureH"></span></div>
    </div>`;

    function hcParseDims(str) {
      if (!str) return null;
      const m = String(str).match(/(\d+(?:[.,]\d+)?)\s*(?:cm)?\s*[x×]\s*(\d+(?:[.,]\d+)?)\s*cm/i);
      return m ? { w: m[1].replace(',', '.'), h: m[2].replace(',', '.') } : null;
    }

    // Synchronise l'overlay avec le tableau actif : il se retracte dès que le slide bouge,
    // puis s'étire (largeur + hauteur) quand le nouveau tableau est bien en place.
    function hcMeasureSync(cur) {
      const m = hc.measure;
      if (!m || !m.isConnected) return;
      const N = hc.products.length;
      const idx = Math.max(0, Math.min(N - 1, Math.round(cur)));
      const product = hc.products[idx];
      const el = hc.items[idx];
      const dims = product ? hcParseDims(product.dimensions) : null;
      const settled = Math.abs(cur - idx) < 0.002 && !hc.dragging;
      // On attend que la photo soit chargée et détourée pour connaître la vraie taille affichée (2,5 s max)
      const ready = !!(dims && el && el._hcW && el._hcRatio &&
        (el._hcTrimDone || performance.now() - (hc.initTime || 0) > 2500));

      if (!(settled && ready)) {
        if (hc.measureState === 'on') {
          m.classList.remove('is-on');
          m.classList.add('is-leaving');
          hc.measureState = 'leaving';
        }
        return;
      }

      // Géométrie : l'overlay épouse exactement le tableau affiché (suit aussi les redimensionnements)
      if (m._w !== el._hcW || m._h !== el._hcH) {
        m.style.width = el._hcW + 'px';
        m.style.height = el._hcH + 'px';
        m._w = el._hcW; m._h = el._hcH;
      }
      if (hc.measureState === 'on' && hc.measureIdx === idx) return;

      const lw = m.querySelector('#hcMeasureW');
      const lh = m.querySelector('#hcMeasureH');
      if (lw) lw.textContent = dims.w + ' cm';
      if (lh) lh.textContent = dims.h + ' cm';
      m.style.setProperty('--hc-m-delay', (hc.measureDelay || 0) + 'ms');
      hc.measureDelay = 0;
      m.classList.remove('is-leaving', 'is-on');
      void m.offsetWidth; // relance l'animation d'étirement
      m.classList.add('is-on');
      hc.measureState = 'on';
      hc.measureIdx = idx;
    }

    // Avance / recule d'un produit (flèches clavier)
    function hcStep(dir) {
      if (!hc.items.length) return;
      hc.target = Math.max(0, Math.min(hc.products.length - 1, Math.round(hc.target) + dir));
      if (!hc.raf) hc.raf = requestAnimationFrame(hcLoop);
    }

    // Écouteurs globaux du carrousel : retirés à chaque réouverture (avant, ils s'empilaient)
    function hcWin(type, fn, opts) {
      window.addEventListener(type, fn, opts);
      hc.cleanups.push(() => window.removeEventListener(type, fn, opts));
    }
    const hcScheduleRender = rafThrottle(() => { hcRender(); hcFitInfo(); });

    function hcStop() {
      if (hc.raf) cancelAnimationFrame(hc.raf);
      clearTimeout(hc.snapTimer);
      hc.raf = null;
      hc._ts = 0;
      hc.tweenTo = null; // la prochaine animation repart toujours de la position réelle
      hc.dragging = false;
    }

    function hcUpdateMetrics() {
      if (!hc.area) return;
      const w = hc.area.clientWidth || window.innerWidth || 800;
      const h = hc.area.clientHeight || 300;
      const isMobile = w < 640;
      // Tableaux & Luminaires : photos détourées, affichées en slide horizontal sans déformation
      // Toutes les rubriques : même mise en page slide que Tableaux & Luminaires
      const isSlide = !!(hc.products && hc.products.length);
      if (isSlide) {
        // Slide horizontal (sans arc), tous les produits dans une même boîte,
        // pour que le titre et les détails restent entièrement visibles en dessous.
        // La zone (#hcArea) s'adapte à la hauteur de l'écran (voir style.css).
        const sH = h * (isMobile ? 0.90 : 0.86);
        const sW = Math.min(sH * 1.8, w - (isMobile ? 4 : 64));
        const shiftY = 0;
        hc.metrics = { w, h, itemH: sH, itemW: sW, step: w, slide: true, shiftY };
        hc.items.forEach((el) => { el._hcW = null; el._hcH = null; });
        return;
      }
      const itemH = h * (isMobile ? 0.70 : 0.68);
      const itemW = Math.min(itemH * 1.35, w * (isMobile ? 0.86 : 0.74));
      const step = itemW * (isMobile ? 0.76 : ARC.stepX);
      hc.metrics = { w, h, itemH, itemW, step };
    }

    // Tableau de référence = N°3 de la liste (Bas Relief Huile sur bois). Sa hauteur affichée sert à tous les autres.
    function hcRefIndex() {
      const i = hc.products.findIndex(p => p.id === 18);
      return i >= 0 ? i : Math.min(2, hc.products.length - 1);
    }
    // Tant que le tableau de référence n'est pas chargé, on ne peut pas connaître la hauteur commune : on masque
    // les tableaux (2,5 s max) plutôt que de les afficher à une taille provisoire.
    function hcLayoutReady() {
      const isTableaux = hc.products && hc.products[0] && hc.products[0].category === 'tableaux';
      if (!isTableaux) return true;
      const ref = hc.items[hcRefIndex()];
      return !!(ref && ref._hcRatio && ref._hcTrimDone) || (performance.now() - (hc.initTime || 0) > 2500);
    }
    // Une photo n'apparaît qu'une fois sa taille définitive connue (ratio + marges transparentes mesurées) :
    // plus de petit saut / double zoom à l'ouverture.
    function hcItemReady(el) {
      if (!el || !el._hcRatio || !hcLayoutReady()) return false;
      return !!el._hcTrimDone || (performance.now() - (hc.initTime || 0) > 2500);
    }
    function hcSlideSize(el, boxW, boxH) {
      const r = el._hcRatio;
      if (!r) return { w: boxW, h: boxH };
      const isTableaux = hc.products && hc.products[0] && hc.products[0].category === 'tableaux';
      let refH = boxH;
      if (isTableaux) {
        const ref = hc.items[hcRefIndex()];
        const rRef = ref && ref._hcRatio;
        if (rRef) refH = Math.min(boxH, boxW / rRef);
      }
      let hh = refH, ww = refH * r;
      if (ww > boxW) { ww = boxW; hh = boxW / r; }
      const isMobileSlide = (hc.metrics && hc.metrics.w < 640) || window.innerWidth < 640;
      if (isMobileSlide && el._hcPid === 22) {
        ww *= 1.08;
        hh *= 1.08;
        if (ww > boxW) { ww = boxW; hh = boxW / r; }
        if (hh > boxH) { hh = boxH; ww = boxH * r; }
      }
      // Agrandissement propre à un produit (champ « zoom »), limité à la zone ; zoomMax : dépassement autorisé de la hauteur
      const zp = hc.products && hc.products.find(p => p.id === el._hcPid);
      if (zp && zp.zoom) {
        const capW = hc.metrics ? hc.metrics.w - (isMobileSlide ? 16 : 40) : boxW;
        const capH = (hc.metrics ? hc.metrics.h : boxH) * (zp.zoomMax || 1);
        ww *= zp.zoom;
        hh *= zp.zoom;
        if (ww > capW) { ww = capW; hh = capW / r; }
        if (hh > capH) { hh = capH; ww = capH * r; }
      }
      return { w: Math.round(ww), h: Math.round(hh) };
    }

    // Les PNG de certains tableaux ont de grandes marges transparentes : le tableau paraît alors tout petit.
    // On mesure la zone réellement visible (canvas) et on l'agrandit pour qu'elle remplisse la boîte.
    function hcMeasureTrim(el, src) {
      const probe = new Image();
      probe.crossOrigin = 'anonymous';
      probe.onload = () => {
        try {
          const nw = probe.naturalWidth, nh = probe.naturalHeight;
          if (!nw || !nh) return;
          const sc = Math.min(1, 320 / Math.max(nw, nh));
          const cw = Math.max(1, Math.round(nw * sc)), ch = Math.max(1, Math.round(nh * sc));
          const cv = document.createElement('canvas');
          cv.width = cw; cv.height = ch;
          const ctx = cv.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(probe, 0, 0, cw, ch);
          const data = ctx.getImageData(0, 0, cw, ch).data;
          let x0 = cw, y0 = ch, x1 = -1, y1 = -1;
          for (let y = 0; y < ch; y++) {
            for (let x = 0; x < cw; x++) {
              if (data[(y * cw + x) * 4 + 3] > 24) {
                if (x < x0) x0 = x; if (x > x1) x1 = x;
                if (y < y0) y0 = y; if (y > y1) y1 = y;
              }
            }
          }
          if (x1 < x0 || y1 < y0) return;
          hcSetTrim(el, { x0: x0 / cw, y0: y0 / ch, x1: (x1 + 1) / cw, y1: (y1 + 1) / ch }, nw / nh);
        } catch (err) {
          /* canvas bloqué (CORS) : on garde l'affichage normal, sauf le Tableau Inconnu III (recadrage de secours immédiat) */
          if (el._hcPid === 9 && probe.naturalWidth && probe.naturalHeight && !el._hcTrim) {
            hcSetTrim(el, { x0: 0.287, y0: 0.287, x1: 0.713, y1: 0.713 }, probe.naturalWidth / probe.naturalHeight);
          }
        }
        finally { el._hcTrimDone = true; hcScheduleRender(); }
      };
      probe.onerror = () => { el._hcTrimDone = true; hcScheduleRender(); };
      probe.src = src;
    }
    function hcSetTrim(el, t, natRatio) {
      el._hcTrim = t;
      el._hcRatio = ((t.x1 - t.x0) * natRatio) / (t.y1 - t.y0);
      hc.items.forEach((it) => { it._hcW = null; it._hcH = null; });
      hcScheduleRender();
    }
    // Place l'image dans la boîte : seule la partie visible du tableau remplit le cadre
    function hcApplyTrim(el, w, h) {
      const t = el._hcTrim;
      const img = el.firstElementChild;
      if (!img) return;
      if (!t) { img.style.position = ''; img.style.width = ''; img.style.height = ''; img.style.left = ''; img.style.top = ''; return; }
      const iw = w / (t.x1 - t.x0), ih = h / (t.y1 - t.y0);
      img.style.position = 'absolute';
      img.style.maxWidth = 'none';
      img.style.maxHeight = 'none';
      img.style.objectFit = 'fill';
      img.style.width = iw + 'px';
      img.style.height = ih + 'px';
      img.style.left = (-t.x0 * iw) + 'px';
      img.style.top = (-t.y0 * ih) + 'px';
    }

    function hcRender() {
      if (!hc.area || !hc.items.length) return;
      if (!hc.metrics) hcUpdateMetrics();
      const { itemW, itemH, step, w, slide, shiftY } = hc.metrics;
      const isMobile = (w && w < 640) || window.innerWidth < 640;
      const N = hc.products.length;
      const cur = Math.max(0, Math.min(N - 1, hc.pos));

      hc.items.forEach((el, idx) => {
        const d = idx - cur;
        const a = Math.abs(d);
        if (a > 1.8) { el.style.display = 'none'; return; }
        if (slide) {
          el.style.display = 'flex';
          // Tous les tableaux prennent la même hauteur que le tableau N°3 (référence), largeur selon le ratio de l'image
          const sz = hcSlideSize(el, itemW, itemH);
          if (el._hcW !== sz.w || el._hcH !== sz.h) {
            el.style.width = sz.w + 'px';
            el.style.height = sz.h + 'px';
            el._hcW = sz.w; el._hcH = sz.h;
            hcApplyTrim(el, sz.w, sz.h);
          }
          el.style.opacity = hcItemReady(el) ? '1' : '0';
          el.style.zIndex = String(100 - Math.round(a * 10));
          el.style.transform = `translate(calc(-50% + ${Math.round(d * step)}px), calc(-50% - ${shiftY || 0}px))`;
          return;
        }
        const proximity = Math.max(0, 1 - (a / 2.6));
        const opacity = Math.max(0.12, Math.pow(proximity, 1.8));
        const x = d * step;
        const y = (ARC.drop * d * d - ARC.lift) * itemH;
        const tilt = d * ARC.tilt;
        const scale = 0.88 + proximity * 0.18;
        el.style.display = 'flex';
        if (el._hcW !== itemW || el._hcH !== itemH) {
          el.style.width = itemW + 'px';
          el.style.height = itemH + 'px';
          el._hcW = itemW; el._hcH = itemH;
        }
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(100 - Math.round(a * 10));
        el.style.transform = `translate(calc(-50% + ${Math.round(x)}px), calc(-50% + ${Math.round(y)}px)) rotate(${tilt.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
      });
      if (slide && hc.introPending) {
        const shown = hc.items[Math.round(cur)];
        if (shown && shown.style.opacity === '1') {
          hc.introPending = false;
          clearTimeout(hc._introTimer);
          hc._introTimer = setTimeout(hcRunIntro, 120);
        }
      }
      if (slide) hcMeasureSync(cur);
    }

    function hcUpdateArrows() {
      if (!hc.arrows || !hc.arrows.length) return;
      const last = hc.products.length - 1;
      const i = Math.max(0, Math.min(last, hc.active));
      hc.arrows.forEach((btn) => {
        const dir = Number(btn.dataset.dir);
        btn.disabled = dir < 0 ? i <= 0 : i >= last;
      });
    }

    // Téléphone : la pièce et son texte (titre + descriptif + dimensions) forment un seul bloc,
    // centré verticalement sous la barre du haut, avec un petit espace constant entre photo et titre.
    // Déplacement par transform (aucun reflow). Tablette et ordinateur : inchangés.
    const HC_PHONE_GAP = 18;
    const HC_PHONE_GAP_TABLEAUX = 4;
    const HC_PHONE_TEXT_DOWN_TABLEAUX = 14; // Tableaux : même espace visible photo → titre que Luminaires (~23px)
    function hcFitInfo() {
      if (!hc.info) return;
      const wrap = hc.area && hc.area.closest('.hc-wrap');
      const isSlide = !!(hc.metrics && hc.metrics.slide);
      const isPhone = window.matchMedia('(max-width: 767px)').matches;
      if (!isSlide || !isPhone || !wrap) {
        hc.info.style.transform = '';
        if (wrap) wrap.style.transform = '';
        // Tablette / ordinateur : pièce agrandie au-delà de la zone (zoomMax) → le texte passe ~14px sous le bas réel de l'image
        const prod = isSlide && hc.products[hc.active];
        const it = hc.items[hc.active];
        if (prod && prod.zoomMax && it && it._hcH) {
          const cs = getComputedStyle(hc.info);
          const push = Math.round((it._hcH - hc.metrics.h) / 2 - (parseFloat(cs.marginTop) || 0) - (parseFloat(cs.paddingTop) || 0) + 14);
          const ty = Math.max(0, push) + (prod.infoShift || 0);
          if (ty > 0.5) hc.info.style.transform = `translateY(${ty}px)`;
        }
        return;
      }
      const item = hc.items[hc.active];
      const areaH = hc.metrics.h;
      const pieceH = (item && item._hcH) || hc.metrics.itemH;
      const ready = hcItemReady(item);

      const content = hc.info.firstElementChild;
      const titleOff = content ? content.offsetTop : 0;
      const textH = content ? content.offsetHeight : 0;
      // Tableaux : titre + dimensions un peu plus près du tableau
      const isTab = !!(hc.products && hc.products[0] && hc.products[0].category === 'tableaux');
      const gap = isTab ? HC_PHONE_GAP_TABLEAUX : HC_PHONE_GAP;
      const blockH = pieceH + (textH ? gap + textH : 0);

      const modal = document.getElementById('collectionModal');
      const bar = modal && modal.querySelector(':scope > .sticky');
      const barH = bar ? bar.offsetHeight : 0;
      const viewH = window.innerHeight;
      const ref = wrap.offsetParent || modal;
      const refTop = ref ? ref.getBoundingClientRect().top : 0;

      const pieceTop = refTop + wrap.offsetTop + hc.area.offsetTop + (areaH - pieceH) / 2;
      const titleTop = refTop + hc.info.offsetTop + titleOff;
      const targetTop = barH + Math.max(12, (viewH - barH - blockH) / 2);

      const wrapY = Math.round(targetTop - pieceTop);
      const infoY = Math.round(targetTop + pieceH + gap + (isTab ? HC_PHONE_TEXT_DOWN_TABLEAUX : 0) - titleTop);

      // Pas d'animation tant que la première photo n'est pas affichée : le bloc apparaît directement à sa place
      const anim = hc._fitAnimated ? '' : 'none';
      wrap.style.transition = anim || 'transform 320ms cubic-bezier(.65, 0, .35, 1)';
      hc.info.style.transition = anim;
      wrap.style.transform = `translateY(${wrapY}px)`;
      hc.info.style.transform = `translateY(${infoY}px)`;
      if (ready && !hc._fitAnimated) {
        requestAnimationFrame(() => {
          hc._fitAnimated = true;
          wrap.style.transition = 'transform 320ms cubic-bezier(.65, 0, .35, 1)';
          if (hc.info) hc.info.style.transition = '';
        });
      }
    }

    function hcUpdateInfo() {
      hcUpdateArrows();
      if (!hc.info) return;
      const product = hc.products[hc.active];
      if (!product) return;
      if (product.hideInfo) { hc.info.innerHTML = ''; hcFitInfo(); return; }
      hc.info.classList.toggle('hc-info-compact', !!product.zoomMax);
      // Produit à plusieurs pièces : un titre + ses dimensions pour chaque pièce
      if (product.pieces && product.pieces.length) {
        hc.info.innerHTML = `
        <div class="hc-pieces text-center">
          ${product.pieces.map((pc, n) => `
          <div class="hc-piece">
            <h3 class="hc-piece-title font-normal tracking-tight text-[#121816] modal-reveal-title" style="animation-delay: ${80 + n * 100}ms;">${pc.title}</h3>
            ${pc.dimensions ? `<p class="hc-piece-dims font-light tracking-wide text-[#121816] modal-reveal-desc" style="animation-delay: ${180 + n * 100}ms;">${pc.dimensions}</p>` : ''}
          </div>`).join('')}
        </div>
      `;
        hcFitInfo();
        return;
      }
      hc.info.innerHTML = `
        <div class="flex flex-col items-center gap-2 text-center hc-product-info">
          <h3 class="font-normal tracking-tight text-[#121816] modal-reveal-title hc-product-title" style="animation-delay: 80ms;">${product.title}</h3>
          ${product.description ? `<p class="leading-relaxed text-[#7A756D] max-w-md modal-reveal-desc hc-product-desc ${(product.category === 'tableaux' || product.category === 'lustres') ? 'hc-product-desc-large' : ''}" style="animation-delay: 180ms;">${product.description}</p>` : ''}
          ${product.dimensions ? `<p class="text-base sm:text-[16px] font-light tracking-wide text-[#121816] modal-reveal-desc" style="animation-delay: 180ms;">${product.dimensions}</p>` : ''}
        </div>
      `;
      hcFitInfo();
    }

    function hcLoop(ts) {
      if (!hc.area || !hc.area.isConnected) { hc.raf = null; hc._ts = 0; return; }
      const now = ts || performance.now();

      // Nouvelle cible → nouvelle animation temporelle (ease in-out), depuis la position actuelle
      if (hc.tweenTo !== hc.target) {
        hc.tweenFrom = hc.pos;
        hc.tweenTo = hc.target;
        hc.tweenStart = now;
        const dist = Math.abs(hc.tweenTo - hc.tweenFrom);
        // Même mouvement « ease & ease » que le carrousel de l'accueil : mêmes courbes, mêmes durées.
        //  - molette / flèches / clic : 900 ms (EASE_IN_OUT), comme swipe() de l'accueil
        //  - relâchement du doigt / souris : 800 ms desktop, 620-760 ms mobile (EASE_RELEASE), comme onPointerEnd
        const isMobileHc = window.innerWidth < 768;
        hc.tweenDur = dist < 0.001 ? 0
          : (hc.gentleRelease
              ? (isMobileHc ? Math.max(620, Math.min(760, 740 - (hc.releaseSpeed || 0) * 110)) : 800)
              : Math.min(1300, 900 + Math.max(0, dist - 1) * 120));
        hc.tweenEase = hc.gentleRelease ? EASE_RELEASE : EASE_IN_OUT;
        hc.gentleRelease = false;
      }

      const p = hc.tweenDur > 0 ? Math.min(1, (now - hc.tweenStart) / hc.tweenDur) : 1;
      hc.pos = p >= 1 ? hc.tweenTo : hc.tweenFrom + (hc.tweenTo - hc.tweenFrom) * hc.tweenEase(p);
      hcRender();

      const idx = Math.max(0, Math.min(hc.products.length - 1, Math.round(hc.pos)));
      if (idx !== hc.active) {
        hc.active = idx;
        hcUpdateInfo();
      }
      if (p < 1 || hc.dragging) {
        hc.raf = requestAnimationFrame(hcLoop);
      } else {
        hc.raf = null;
        hc._ts = 0;
      }
    }

    // ── INTRO DU CARROUSEL (Tableaux / Luminaires) ──
    // Flèches, titre, bouton fermer et descriptif démarrent au centre de la page, DERRIÈRE la première photo,
    // puis glissent (avec un fondu) jusqu'à leur place normale.
    function hcCancelIntro() {
      hc.introPending = false;
      clearTimeout(hc._introSafety);
      clearTimeout(hc._introTimer);
      (hc._introAnims || []).forEach((a) => { try { a.cancel(); } catch (_) {} });
      hc._introAnims = [];
    }

    // Fermeture : tout retourne au centre, derrière la photo, puis seulement on quitte la section.
    function hcRunOutro(done) {
      const modal = document.getElementById('collectionModal');
      const reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      const ok = modal && hc.area && hc.area.isConnected && hc.metrics && hc.metrics.slide &&
                 typeof Element.prototype.animate === 'function' && !reduced;
      if (!ok) { hcCancelIntro(); if (modal) modal.classList.remove('hc-intro-pending', 'hc-intro-running'); done(); return; }

      // Si l'intro n'est pas finie : on la coupe, les éléments reprennent leur place avant de repartir
      hcCancelIntro();
      modal.classList.remove('hc-intro-pending');

      const ar = hc.area.getBoundingClientRect();
      const cx = ar.left + ar.width / 2;
      const cy = ar.top + ar.height / 2;
      const list = [];
      if (hc.info) list.push({ el: hc.info, delay: 0, from: 1 });
      const heading = document.getElementById('modalCategoryHeading');
      const closeBtn = modal.querySelector('.catalogue-close');
      if (heading) list.push({ el: heading, delay: 40, from: 1 });
      if (closeBtn) list.push({ el: closeBtn, delay: 40, from: 1 });
      (hc.arrows || []).forEach((btn) => list.push({ el: btn, delay: 80, from: btn.disabled ? 0.18 : 1 }));

      const moves = list.map((o) => {
        const r = o.el.getBoundingClientRect();
        return { ...o, dx: cx - (r.left + r.width / 2), dy: cy - (r.top + r.height / 2) };
      });

      modal.classList.add('hc-intro-running', 'hc-intro-closing');
      hc._introAnims = moves.map((m) => m.el.animate([
        { translate: '0px 0px', opacity: m.from, offset: 0 },
        { opacity: 0, offset: 0.6 },
        { translate: m.dx + 'px ' + m.dy + 'px', opacity: 0, offset: 1 }
      ], { duration: 450, delay: m.delay, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'both' }));

      let finished = false;
      const finish = () => { if (finished) return; finished = true; done(); };
      Promise.all(hc._introAnims.map((a) => a.finished)).then(finish).catch(finish);
      setTimeout(finish, 1200); // sécurité
    }

    function hcRunIntro() {
      const modal = document.getElementById('collectionModal');
      if (!modal || !hc.area || !hc.area.isConnected || !modal.classList.contains('hc-intro-pending')) return;
      hc.introPending = false;
      clearTimeout(hc._introSafety);

      const ar = hc.area.getBoundingClientRect();
      const cx = ar.left + ar.width / 2;
      const cy = ar.top + ar.height / 2;
      const list = [];
      (hc.arrows || []).forEach((btn) => list.push({ el: btn, delay: 0, to: btn.disabled ? 0.18 : 1 }));
      const heading = document.getElementById('modalCategoryHeading');
      const closeBtn = modal.querySelector('.catalogue-close');
      if (heading) list.push({ el: heading, delay: 50, to: 1 });
      if (closeBtn) list.push({ el: closeBtn, delay: 50, to: 1 });
      if (hc.info) list.push({ el: hc.info, delay: 110, to: 1 });

      // Positions mesurées à leur place normale (l'opacité n'influence pas la mise en page)
      const moves = list.map((o) => {
        const r = o.el.getBoundingClientRect();
        return { ...o, dx: cx - (r.left + r.width / 2), dy: cy - (r.top + r.height / 2) };
      });

      modal.classList.remove('hc-intro-pending');
      modal.classList.add('hc-intro-running');

      if (typeof Element.prototype.animate !== 'function') { modal.classList.remove('hc-intro-running'); return; }
      hc._introAnims = moves.map((m) => m.el.animate([
        { translate: m.dx + 'px ' + m.dy + 'px', opacity: 0, offset: 0 },
        { opacity: m.to, offset: 0.25 },
        { translate: '0px 0px', opacity: m.to, offset: 1 }
      ], { duration: 700, delay: m.delay, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }));

      Promise.all(hc._introAnims.map((a) => a.finished)).then(() => {
        modal.classList.remove('hc-intro-running');
      }).catch(() => { modal.classList.remove('hc-intro-running'); });
    }

    function hcInit(products) {
      hcStop();
      hc.area = document.getElementById('hcArea');
      hc.track = document.getElementById('hcTrack');
      hc.info = document.getElementById('hcInfo');
      if (!hc.area || !hc.track) return;

      // Métrage animé (Tableaux uniquement) : petit délai au premier affichage, le temps que la modale s'ouvre
      hc.measure = document.getElementById('hcMeasure');
      hc.measureState = 'off';
      hc.measureIdx = -1;
      hc.measureDelay = 450;
      hc.initTime = performance.now();
      if (hc.measure) setTimeout(() => { hcScheduleRender(); }, 2600);

      hc.cleanups.forEach(off => off());
      hc.cleanups = [];

      hc.products = products;
      hc.pos = 0;
      hc.target = 0;
      hc.active = 0;
      hc.items = [];
      hc._fitAnimated = false;
      hcUpdateMetrics();

      // Intro : tout reste caché (derrière la première photo) jusqu'à ce que la photo soit affichée
      hcCancelIntro();
      const introModal = document.getElementById('collectionModal');
      const introReduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
      if (introModal && hc.metrics && hc.metrics.slide && !introReduced) {
        introModal.classList.add('hc-intro-pending');
        hc.introPending = true;
        hc._introSafety = setTimeout(() => { if (hc.introPending) { hc.introPending = false; hcRunIntro(); } }, 3800);
      } else if (introModal) {
        introModal.classList.remove('hc-intro-pending', 'hc-intro-running');
      }

      // Flèches précédent / suivant (Tableaux : slide) — sans cadre
      const hcWrapEl = hc.area.closest('.hc-wrap');
      hc.arrows = hcWrapEl ? Array.from(hcWrapEl.querySelectorAll('.hc-arrow')) : [];
      hc.arrows.forEach((btn) => {
        btn.addEventListener('click', () => hcStep(Number(btn.dataset.dir)));
      });

      products.forEach((product, idx) => {
        const el = document.createElement('button');
        el.type = 'button';
        el._hcPid = product.id;
        el.className = 'absolute left-1/2 top-1/2 items-center justify-center overflow-hidden cursor-pointer';
        el.style.display = 'none';
        el.innerHTML = `<img src="${product.image}" alt="${product.title}" class="photo-rounded select-none" draggable="false" decoding="async" />`;
        // Tableaux & Luminaires : photos détourées sans cadre blanc ni ombre rectangulaire,
        // l'ombre suit directement la forme de la pièce.
        const isSlideProduct = true; // toutes les rubriques : même rendu que Tableaux & Luminaires
        if (isSlideProduct) {
          el.style.transition = 'opacity 0.35s ease';
          // Toutes les photos produits : angles droits (aucun coin arrondi).
          const roundedPhoto = false;
          el.style.overflow = roundedPhoto ? 'hidden' : 'visible';
          el.style.borderRadius = roundedPhoto ? '16px' : '0';
          el.style.boxShadow = 'none';
          el.style.background = 'transparent';
          const pngImg = el.firstElementChild;
          pngImg.style.objectFit = 'contain';
          pngImg.style.filter = 'none';
          pngImg.style.boxShadow = 'none';
          if (roundedPhoto) pngImg.style.borderRadius = '16px';
          const grabRatio = () => {
            if (pngImg.naturalWidth && pngImg.naturalHeight && !el._hcTrim) {
              el._hcRatio = pngImg.naturalWidth / pngImg.naturalHeight;
              hc.items.forEach((it) => { it._hcW = null; it._hcH = null; });
              hcScheduleRender();
            }
          };
          if (pngImg.complete) grabRatio();
          pngImg.addEventListener('load', grabRatio);
          pngImg.addEventListener('error', () => {
            el._hcRatio = 1200 / 896;
            el._hcTrimDone = true;
            hcScheduleRender();
          });
          hcMeasureTrim(el, product.image);
          // Secours si le canvas est bloqué : le Tableau Inconnu III reprend le même recadrage que sa carte d'accueil
          if (product.id === 9) {
            setTimeout(() => {
              if (!el._hcTrim && pngImg.naturalWidth) {
                hcSetTrim(el, { x0: 0.287, y0: 0.287, x1: 0.713, y1: 0.713 }, pngImg.naturalWidth / pngImg.naturalHeight);
              }
            }, 2500);
          }
        }
        el.addEventListener('click', () => {
          if (!hc.didDrag) {
            hc.target = idx;
            if (!hc.raf) hc.raf = requestAnimationFrame(hcLoop);
          }
        });
        hc.track.appendChild(el);
        hc.items.push(el);
      });

      if (!hc.area._bound) {
        hc.area._bound = true;

        let isLocked = false;

        // --- GESTION POINTER (SOURIS / DESKTOP) ---
        hc.area.addEventListener('pointerdown', (e) => {
          if (e.pointerType === 'mouse' && e.button !== 0) return;
          if (e.pointerType === 'touch') return; // géré nativement ci-dessous par touchstart
          hcStop();
          hc.dragging = true;
          hc.didDrag = false;
          isLocked = false;
          hc.startX = e.clientX;
          hc.startY = e.clientY;
          hc.startTarget = Math.round(hc.pos);
          hc.lastX = e.clientX;
          hc.lastTime = performance.now();
          hc.velocityX = 0;
          try {
            if (hc.area.setPointerCapture) hc.area.setPointerCapture(e.pointerId);
          } catch (_) {}
        });

        hcWin('pointermove', (e) => {
          if (!hc.dragging || e.pointerType === 'touch') return;
          const dx = e.clientX - hc.startX;
          const dy = e.clientY - hc.startY;

          if (!isLocked) {
            if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
            if (Math.abs(dy) > Math.abs(dx)) {
              hc.dragging = false;
              return;
            }
            isLocked = true;
            hc.didDrag = true;
          }

          const now = performance.now();
          const dt = now - hc.lastTime;
          if (dt > 8) {
            const v = (e.clientX - hc.lastX) / dt;
            hc.velocityX = hc.velocityX * 0.35 + v * 0.65;
            hc.lastX = e.clientX;
            hc.lastTime = now;
          }

          const step = hc.metrics ? hc.metrics.step : 220;
          let deltaSlots = - (dx / step);
          if (Math.abs(deltaSlots) > 1.0) {
            const sign = Math.sign(deltaSlots);
            const excess = Math.abs(deltaSlots) - 1.0;
            deltaSlots = sign * (1.0 + Math.min(0.25, excess * 0.16));
          }
          hc.pos = Math.max(-0.35, Math.min(hc.products.length - 0.65, hc.startTarget + deltaSlots));
          hc.target = hc.pos;
          hcScheduleRender();
          const idx = Math.max(0, Math.min(hc.products.length - 1, Math.round(hc.pos)));
          if (idx !== hc.active) {
            hc.active = idx;
            hcUpdateInfo();
          }
        });

        const onHcPointerEnd = (e) => {
          if (!hc.dragging || (e && e.pointerType === 'touch')) return;
          hc.dragging = false;
          isLocked = false;
          const startIdx = Math.round(hc.startTarget);
          let dir = 0;
          const speed = Math.abs(hc.velocityX);
          const step = hc.metrics ? hc.metrics.step : 220;
          const rawDeltaSlots = -((e ? e.clientX : hc.lastX) - hc.startX) / step;
          if (speed > 0.14 || Math.abs(rawDeltaSlots) > 0.16) {
            dir = speed > 0.14 ? (hc.velocityX < 0 ? 1 : -1) : (rawDeltaSlots > 0 ? 1 : -1);
          }
          dir = Math.max(-1, Math.min(1, dir));
          hc.target = Math.max(0, Math.min(hc.products.length - 1, startIdx + dir));
          hc.releaseSpeed = speed;
          hc.gentleRelease = true;
          if (!hc.raf) hc.raf = requestAnimationFrame(hcLoop);
        };

        hcWin('pointerup', onHcPointerEnd);
        hcWin('pointercancel', onHcPointerEnd);

        // --- GESTION TACTILE NATURELLE ET ULTRA-RÉACTIVE SUR MOBILE (SWIPE B IDI) ---
        let touchStartTarget = 0;
        let touchStartX = 0;
        let touchStartY = 0;
        let touchLastX = 0;
        let touchLastTime = 0;
        let touchVelocityX = 0;
        let isTouchDragging = false;
        let isTouchLocked = false;

        hc.area.addEventListener('touchstart', (e) => {
          if (e.touches.length !== 1) return;
          const t = e.touches[0];
          isTouchDragging = true;
          isTouchLocked = false;
          hc.didDrag = false;
          touchStartX = t.clientX;
          touchStartY = t.clientY;
          touchLastX = t.clientX;
          touchLastTime = performance.now();
          touchStartTarget = Math.round(hc.pos);
          touchVelocityX = 0;
          hcStop();
        }, { passive: true });

        hcWin('touchmove', (e) => {
          if (!isTouchDragging) return;
          const t = e.touches[0];
          const dx = t.clientX - touchStartX;
          const dy = t.clientY - touchStartY;

          if (!isTouchLocked) {
            if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
            // Si geste vertical, on libère le scroll naturel de la page
            if (Math.abs(dy) > Math.abs(dx)) {
              isTouchDragging = false;
              return;
            }
            isTouchLocked = true;
            hc.didDrag = true;
          }

          if (e.cancelable && isTouchLocked) {
            e.preventDefault();
          }

          const now = performance.now();
          const dt = now - touchLastTime;
          if (dt > 8) {
            const v = (t.clientX - touchLastX) / dt;
            touchVelocityX = touchVelocityX * 0.35 + v * 0.65;
            touchLastX = t.clientX;
            touchLastTime = now;
          }

          const step = hc.metrics ? hc.metrics.step : 200;
          let deltaSlots = - (dx / step);
          if (Math.abs(deltaSlots) > 1.0) {
            const sign = Math.sign(deltaSlots);
            const excess = Math.abs(deltaSlots) - 1.0;
            deltaSlots = sign * (1.0 + Math.min(0.25, excess * 0.16));
          }
          hc.pos = Math.max(-0.35, Math.min(hc.products.length - 0.65, touchStartTarget + deltaSlots));
          hc.target = hc.pos;
          hcScheduleRender();
          const idx = Math.max(0, Math.min(hc.products.length - 1, Math.round(hc.pos)));
          if (idx !== hc.active) {
            hc.active = idx;
            hcUpdateInfo();
          }
        }, { passive: false });

        const onTouchEnd = (e) => {
          if (!isTouchDragging && !isTouchLocked) return;
          isTouchDragging = false;
          isTouchLocked = false;

          if (hc.didDrag) {
            const changedTouch = e.changedTouches && e.changedTouches[0];
            const rawDelta = touchStartX - (changedTouch ? changedTouch.clientX : touchLastX);
            const step = hc.metrics ? hc.metrics.step : 200;
            const rawDeltaSlots = rawDelta / step;
            const speed = Math.abs(touchVelocityX);
            let dir = 0;
            if (speed > 0.14 || Math.abs(rawDeltaSlots) > 0.16) {
              dir = speed > 0.14 ? (touchVelocityX < 0 ? 1 : -1) : (rawDeltaSlots > 0 ? 1 : -1);
            }
            dir = Math.max(-1, Math.min(1, dir));
            hc.target = Math.max(0, Math.min(hc.products.length - 1, touchStartTarget + dir));
            setTimeout(() => { hc.didDrag = false; }, 140);
          } else {
            hc.target = touchStartTarget;
          }

          hc.releaseSpeed = Math.abs(touchVelocityX);
          hc.gentleRelease = true;
          if (!hc.raf) hc.raf = requestAnimationFrame(hcLoop);
        };

        hcWin('touchend', onTouchEnd, { passive: true });
        hcWin('touchcancel', onTouchEnd, { passive: true });

        let hcWheelLocked = false;
        let hcWheelTimer = null;
        let hcWheelAccum = 0;
        let hcLastSign = 0;

        hc.area.addEventListener('wheel', (e) => {
          e.preventDefault();
          const absX = Math.abs(e.deltaX);
          const absY = Math.abs(e.deltaY);
          const rawDelta = absX > absY ? e.deltaX : e.deltaY;
          const currentSign = Math.sign(rawDelta);
          if (absX < 2.5 && absY < 2.5) return;

          clearTimeout(hcWheelTimer);
          hcWheelTimer = setTimeout(() => {
            hcWheelLocked = false;
            hcWheelAccum = 0;
            hcLastSign = 0;
          }, 240);

          if (hcWheelLocked) {
            const hasReversed = (hcLastSign !== 0) && (currentSign !== 0) && (currentSign !== hcLastSign);
            if (hasReversed && Math.abs(rawDelta) > 16) {
              hcWheelLocked = false;
              hcWheelAccum = 0;
            } else {
              return;
            }
          }

          hcWheelAccum += rawDelta;
          if (Math.abs(hcWheelAccum) < 12) return;

          hcWheelLocked = true;
          hcLastSign = Math.sign(hcWheelAccum);
          const dir = hcLastSign > 0 ? 1 : -1;
          hcWheelAccum = 0;

          hc.target = Math.max(0, Math.min(hc.products.length - 1, Math.round(hc.target) + dir));
          if (!hc.raf) hc.raf = requestAnimationFrame(hcLoop);
        }, { passive: false });

        hcWin('resize', rafThrottle(() => {
          if (hc.area && hc.area.isConnected) {
            hcUpdateMetrics();
            hcRender();
            hcFitInfo();
          }
        }), { passive: true });
      }

      hcRender();
      hcUpdateInfo();
      hc.raf = requestAnimationFrame(hcLoop);
      requestAnimationFrame(() => {
        if (!hc.area) return;
        hcUpdateMetrics();
        hcRender();
        hcFitInfo();
      });
    }

    function renderModalProducts(catId) {
      const cat = CATEGORIES.find(c => c.id === catId) || CATEGORIES[0];
      const heading = document.getElementById('modalCategoryHeading');
      if (heading) {
        heading.textContent = cat.label;
        heading.classList.remove('modal-reveal-title');
        void heading.offsetWidth;
        heading.classList.add('modal-reveal-title');
      }

      const grid = document.getElementById('modalProductsGrid');
      if (!grid) return;
      hcStop();
      if (typeof hc !== 'undefined') {
        hc.items = [];
        hc.products = [];
        hc.active = -1;
      }

      const modal = document.getElementById('collectionModal');
      const filtered = PRODUCTS.filter(p => p.category === cat.id);
      const isMulti = filtered.length > 1;
      const isTableau = cat.id === 'tableaux';
      // TOUTES les rubriques : carrousel horizontal slide (comme Tableaux et Luminaires)
      const isCarousel = filtered.length > 0;
      const isSlide = isCarousel;
      const isLustreLayout = cat.id !== 'tableaux'; // mise en page compacte de Luminaires pour toutes les rubriques sauf Tableaux

      if (modal) {
        modal.classList.toggle('modal-has-reel', false);
        modal.classList.toggle('modal-has-hc', isCarousel);
        modal.classList.toggle('modal-content-lower', isCarousel);
        modal.classList.toggle('modal-mobile-center', isCarousel && ['tableaux', 'lustres', 'bronze-statues'].includes(cat.id));
        if (!isCarousel) modal.classList.remove('hc-intro-pending', 'hc-intro-running');
      }

      if (isCarousel) {
        grid.className = 'w-full';
        grid.innerHTML = `
          <div class="hc-wrap ${isSlide ? 'hc-slide' : ''} ${isLustreLayout ? 'hc-lustres' : ''} ${isMulti ? '' : 'hc-single'}">
            ${isSlide ? HC_ARROW_PREV : ''}
            <div class="hc-mask">
              <div id="hcArea"><div id="hcTrack"></div></div>
            </div>
            ${isSlide ? HC_ARROW_NEXT : ''}
            ${isTableau ? HC_MEASURE_HTML : ''}
          </div>
          <div id="hcInfo" class="${isSlide ? 'hc-info-slide' : ''} ${isLustreLayout ? 'hc-info-lustres' : ''}"></div>
        `;
        const tr = document.getElementById('verticalReelTracker');
        if (tr) tr.classList.add('hidden');
        refreshIcons();
        hcInit(filtered);
        return;
      }

      // Définir la classe de conteneur : vertical reel si multi-produits
      grid.className = isMulti 
        ? "w-full vertical-products-reel" 
        : "w-full space-y-12 sm:space-y-16 md:space-y-20";

      grid.innerHTML = filtered.map((product, index) => {
        const delayBase = index === 0 ? 60 : 0;
        return `
        <article class="product-editorial-article ${isMulti ? 'vertical-product-slide' : ''} ${index === 0 ? 'is-active-slide' : ''}" data-index="${index}">
          <div class="product-editorial-row">
            <!-- Photo du produit -->
            <div class="product-image-col modal-reveal-img" style="animation-delay: ${delayBase + 60}ms;">
              <div class="product-media-wrapper ${isTableau ? 'is-tableau' : ''}">
                <img src="${product.image}" alt="${product.title}" class="photo-rounded product-clean-img select-none" decoding="async" ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} />
              </div>
            </div>
            <!-- Détails Typographiques -->
            <div class="product-info-col">
              <h3 class="product-heading-title slide-text-title modal-reveal-title" style="animation-delay: ${delayBase + 100}ms;">${product.title}</h3>
              <div class="product-gold-divider slide-text-divider"></div>
              <p class="product-desc-text slide-text-desc modal-reveal-desc" style="animation-delay: ${delayBase + 180}ms;${(product.category === 'tableaux' || product.category === 'lustres') ? '' : ' font-size: 10px; line-height: 1.6;'}">${product.description || cat.description}</p>
            </div>
          </div>
        </article>
      `;
      }).join('');

      refreshIcons();

      // Indicateur de progression minimaliste chic "01 / 05"
      const tracker = document.getElementById('verticalReelTracker');
      const countTotal = document.getElementById('reelCountTotal');
      const thumb = document.getElementById('reelProgressThumb');

      if (tracker) {
        if (isMulti) {
          tracker.classList.remove('hidden');
          const totalCount = filtered.length;
          if (countTotal) countTotal.textContent = String(totalCount).padStart(2, '0');
          const roller = document.getElementById('reelCountRoller');
          if (roller) {
            roller.innerHTML = `
              <div class="reel-digit-column" id="reelTensColumn">
                <span class="reel-digit-slot is-current">0</span>
              </div>
              <div class="reel-digit-column" id="reelUnitsColumn">
                <span class="reel-digit-slot is-current">1</span>
              </div>
            `;
          }
          if (thumb) {
            const h = Math.max(16, Math.round(100 / totalCount));
            thumb.style.height = h + '%';
            thumb.style.top = '0%';
          }
        } else {
          tracker.classList.add('hidden');
        }
      }

      // Intersection Observer pour gérer l'animation et l'opacité active/inactive
      if (isMulti) {
        initVerticalReelObserver();
      }
    }

    function initVerticalReelObserver() {
      const slides = document.querySelectorAll('.vertical-product-slide');
      if (!slides.length) return;

      const modal = document.getElementById('collectionModal');
      if (modal && modal._reelObserver) {
        modal._reelObserver.disconnect();
      }

      const thumb = document.getElementById('reelProgressThumb');
      const totalSlides = slides.length;
      let lastReelIdx = 0;

      // Animation horlogère par colonne : le '0' des dizaines reste 100% statique tant qu'on est < 10
      const rollColumnDigit = (columnId, newChar, dir) => {
        const col = document.getElementById(columnId);
        if (!col) return;
        const currentSlot = col.querySelector('.reel-digit-slot.is-current');
        if (currentSlot && currentSlot.textContent.trim() === newChar) {
          // Aucun changement sur ce chiffre (ex: '0' reste '0') -> strictement immobile !
          return;
        }

        const newSlot = document.createElement('span');
        newSlot.className = 'reel-digit-slot';
        newSlot.textContent = newChar;

        if (dir === 'up') {
          // Scroll vers le bas : l'ancien monte (-100%), le nouveau monte depuis le bas (100% -> 0%)
          newSlot.style.transform = 'translate3d(0, 100%, 0)';
          newSlot.style.opacity = '0';
          col.appendChild(newSlot);
          void newSlot.offsetWidth;

          if (currentSlot) {
            currentSlot.style.transform = 'translate3d(0, -100%, 0)';
            currentSlot.style.opacity = '0';
            currentSlot.classList.remove('is-current');
            setTimeout(() => currentSlot.remove(), 420);
          }

          newSlot.style.transform = 'translate3d(0, 0, 0)';
          newSlot.style.opacity = '1';
          newSlot.classList.add('is-current');
        } else {
          // Scroll vers le haut : l'ancien descend (100%), le nouveau descend depuis le haut (-100% -> 0%)
          newSlot.style.transform = 'translate3d(0, -100%, 0)';
          newSlot.style.opacity = '0';
          col.appendChild(newSlot);
          void newSlot.offsetWidth;

          if (currentSlot) {
            currentSlot.style.transform = 'translate3d(0, 100%, 0)';
            currentSlot.style.opacity = '0';
            currentSlot.classList.remove('is-current');
            setTimeout(() => currentSlot.remove(), 420);
          }

          newSlot.style.transform = 'translate3d(0, 0, 0)';
          newSlot.style.opacity = '1';
          newSlot.classList.add('is-current');
        }
      };

      const rollReelNumber = (formatted, dir) => {
        const tens = formatted.charAt(0);
        const units = formatted.charAt(1);
        rollColumnDigit('reelTensColumn', tens, dir);
        rollColumnDigit('reelUnitsColumn', units, dir);
      };

      const updateProgress = (activeIdx) => {
        const formatted = String(activeIdx + 1).padStart(2, '0');
        const dir = activeIdx >= lastReelIdx ? 'up' : 'down';
        lastReelIdx = activeIdx;
        rollReelNumber(formatted, dir);

        if (thumb) {
          const h = Math.max(16, Math.round(100 / totalSlides));
          const maxTop = 100 - h;
          const topPercent = totalSlides > 1 ? (activeIdx / (totalSlides - 1)) * maxTop : 0;
          thumb.style.top = topPercent + '%';
        }
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
            const activeIdx = parseInt(entry.target.getAttribute('data-index') || '0', 10);
            slides.forEach((s, idx) => {
              s.classList.remove('is-active-slide');
              if (idx < activeIdx) {
                s.classList.add('is-past-slide');
                s.classList.remove('is-future-slide');
              } else if (idx > activeIdx) {
                s.classList.add('is-future-slide');
                s.classList.remove('is-past-slide');
              } else {
                s.classList.remove('is-past-slide', 'is-future-slide');
                s.classList.add('is-active-slide');
              }
            });
            updateProgress(activeIdx);
          }
        });
      }, {
        root: modal,
        threshold: [0.3, 0.55, 0.8]
      });

      if (modal) modal._reelObserver = observer;
      slides.forEach(slide => observer.observe(slide));

      // Clic interactif sur la jauge pour sauter directement au produit
      const track = document.getElementById('reelProgressTrack');
      if (track) {
        track.onclick = (e) => {
          const rect = track.getBoundingClientRect();
          const ratio = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
          const targetIdx = Math.min(totalSlides - 1, Math.floor(ratio * totalSlides));
          const targetSlide = slides[targetIdx];
          if (targetSlide && modal) {
            targetSlide.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        };
      }
    }

    // ── FORMULAIRE NOUVEAUTÉS ──
    (function initNewsForm() {
      const form = document.getElementById('newsForm');
      const field = document.getElementById('newsField');
      const input = document.getElementById('newsEmail');
      const msg = document.getElementById('newsMsg');
      const success = document.getElementById('newsSuccess');
      const successMsg = document.getElementById('newsSuccessMsg');
      if (!form || !field || !input) return;

      const syncActive = () => field.classList.toggle('is-active', document.activeElement === input || input.value.length > 0);
      input.addEventListener('focus', syncActive);
      input.addEventListener('blur', syncActive);
      input.addEventListener('input', () => {
        syncActive();
        if (msg.textContent) {
          msg.textContent = '';
          field.classList.remove('is-error');
        }
      });

      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = input.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
          msg.textContent = "Merci d'entrer une adresse e-mail valide.";
          field.classList.add('is-error', 'is-shake');
          setTimeout(() => field.classList.remove('is-shake'), 450);
          return;
        }

        try {
          const hp = document.getElementById('newsHp')?.value || '';
          const res = await fetch('newsletter.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, _art_hp_check: hp })
          });
          const data = await res.json();
          if (!res.ok || data.success === false) {
            msg.textContent = data.error || "Une erreur est survenue. Veuillez réessayer.";
            field.classList.add('is-error', 'is-shake');
            setTimeout(() => field.classList.remove('is-shake'), 450);
            return;
          }
          form.classList.add('hidden');
          success.classList.remove('hidden');
          success.classList.add('flex');
          successMsg.textContent = data.message || "Merci ! Vous recevrez nos nouveautés en avant-première.";
        } catch(err) {
          window.open(`mailto:Nadia.elamrani@artemisgallery.ma?subject=Inscription Nouveautés Showroom&body=Email: ${email}`);
          form.classList.add('hidden');
          success.classList.remove('hidden');
          success.classList.add('flex');
          successMsg.textContent = "Merci ! Votre inscription a bien été enregistrée.";
        }
        refreshIcons();
      });
    })();

    // ==========================================================================
    // DÉFILEMENT VELOUTÉ & PONDÉRÉ (SMOOTH WEIGHTED SCROLL "T9IL CHWIYA")
    // ==========================================================================
    class LuxurySmoothScrollEngine {
      constructor() {
        this.currentY = window.pageYOffset || 0;
        this.targetY = this.currentY;
        this.rafId = null;
        this.ease = 0.082; // Inertie feutrée et posée ("t9il chwiya")
        this.running = false;
        this.isProgrammatic = false;
        this.lastTs = 0;          // pour un lissage indépendant de la fréquence d'écran (60 / 120 / 144 Hz)
        this.maxY = 0;            // hauteur de scroll max mise en cache (évite de forcer un layout à chaque cran)
        this.lastFineWheel = 0;   // dernier événement "fin" (trackpad) : on laisse alors le scroll natif

        this.onWheel = this.onWheel.bind(this);
        this.loop = this.loop.bind(this);
        this.onScrollSync = this.onScrollSync.bind(this);

        this.init();
      }

      init() {
        // Uniquement sur desktop / laptop avec souris ou trackpad
        const isTouchOnly = ('ontouchstart' in window) && window.innerWidth < 768;
        if (isTouchOnly) return;

        window.addEventListener('wheel', this.onWheel, { passive: false });
        window.addEventListener('scroll', this.onScrollSync, { passive: true });
        window.addEventListener('resize', rafThrottle(() => {
          this.targetY = Math.min(this.targetY, this.maxScroll());
        }), { passive: true });
      }

      maxScroll() {
        return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      }

      stop() {
        if (this.rafId) cancelAnimationFrame(this.rafId);
        this.rafId = null;
        this.running = false;
        this.lastTs = 0;
      }

      onScrollSync() {
        if (!this.running && !this.isProgrammatic) {
          this.currentY = window.pageYOffset || 0;
          this.targetY = this.currentY;
        }
      }

      onWheel(e) {
        if (e.ctrlKey || e.metaKey || e.altKey) return;

        // Ne pas bloquer le scroll natif à l'intérieur des modales d'exposition
        if (isCollectionModalOpen() || isContactPageOpen() || isAboutPageOpen() || isNouveautesOpen()) {
          return;
        }

        // Ne pas intercepter si le pointeur survole un carrousel horizontal (casiers ou tableaux)
        if (e.target.closest('.casier') || e.target.closest('#hcArea')) {
          return;
        }

        // Trackpad / souris à défilement fin : le scroll natif est déjà parfaitement fluide (thread GPU)
        // et le doubler en JavaScript le rend plus lourd. On ne lisse que les molettes "à crans".
        const now = performance.now();
        const isNotchWheel = e.deltaMode !== 0 || Math.abs(e.deltaY) >= 50;
        if (!isNotchWheel || Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
          this.lastFineWheel = now;
          if (this.running) this.stop();
          return;
        }
        if (now - this.lastFineWheel < 250) return; // en plein geste de trackpad

        e.preventDefault();

        if (this.isProgrammatic) {
          if (this.rafId) cancelAnimationFrame(this.rafId);
          this.rafId = null;
          this.isProgrammatic = false;
          this.currentY = window.pageYOffset || 0;
          this.targetY = this.currentY;
        }

        const delta = e.deltaY;
        const multiplier = e.deltaMode === 1 ? 26 : (e.deltaMode === 2 ? window.innerHeight : 1);
        const step = delta * multiplier * 0.85;

        if (!this.running) this.maxY = this.maxScroll(); // une seule mesure par geste
        this.targetY = Math.max(0, Math.min(this.maxY, this.targetY + step));

        if (!this.running) {
          this.running = true;
          this.currentY = window.pageYOffset || 0;
          this.lastTs = 0;
          this.rafId = requestAnimationFrame(this.loop);
        }
      }

      loop(ts) {
        const dt = this.lastTs ? Math.min(50, ts - this.lastTs) : 16.667;
        this.lastTs = ts;
        const diff = this.targetY - this.currentY;

        if (Math.abs(diff) < 0.6) {
          this.currentY = this.targetY;
          window.scrollTo(0, Math.round(this.currentY));
          this.running = false;
          this.rafId = null;
          this.lastTs = 0;
          return;
        }

        const k = 1 - Math.pow(1 - this.ease, dt / 16.667);
        this.currentY += diff * k;
        window.scrollTo(0, Math.round(this.currentY));
        this.rafId = requestAnimationFrame(this.loop);
      }

      smoothScrollTo(destY, duration = 1350) {
        if (this.rafId) {
          cancelAnimationFrame(this.rafId);
          this.rafId = null;
        }
        this.running = false;
        this.isProgrammatic = true;

        const startY = window.pageYOffset || 0;
        const max = this.maxScroll();
        const target = Math.max(0, Math.min(max, destY));
        const distance = target - startY;
        let startTime = null;

        const easeInOutCubic = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        const animate = (timestamp) => {
          if (!startTime) startTime = timestamp;
          const elapsed = timestamp - startTime;
          const progress = Math.min(1, elapsed / duration);
          const ease = easeInOutCubic(progress);

          const y = Math.round(startY + distance * ease);
          window.scrollTo(0, y);
          this.currentY = y;
          this.targetY = y;

          if (progress < 1) {
            this.rafId = requestAnimationFrame(animate);
          } else {
            this.rafId = null;
            this.isProgrammatic = false;
          }
        };

        this.rafId = requestAnimationFrame(animate);
      }
    }

    // Descente douce et calme vers les rubriques lors du clic sur le bouton d'exploration ("ihbet bchwiya")
    function scrollToRubriques(e) {
      if (e && e.preventDefault) e.preventDefault();
      const target = document.getElementById('rubriquesSection');
      if (!target) return;
      const startY = window.pageYOffset || document.documentElement.scrollTop || 0;
      const targetY = target.getBoundingClientRect().top + startY;

      if (luxuryScrollEngine) {
        luxuryScrollEngine.smoothScrollTo(targetY, 1350); // 1.35 secondes de descente lente et fluide
      } else {
        const distance = targetY - startY;
        const duration = 1350;
        let start = null;
        const easeInOutCubic = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        function step(ts) {
          if (!start) start = ts;
          const progress = Math.min(1, (ts - start) / duration);
          window.scrollTo(0, Math.round(startY + distance * easeInOutCubic(progress)));
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      }
    }
    window.scrollToRubriques = scrollToRubriques;
    window.openContactPage = openContactPage;
    window.closeContactPage = closeContactPage;
    window.openAboutPage = openAboutPage;
    window.closeAboutPage = closeAboutPage;
    window.openNouveautes = openNouveautes;
    window.closeNouveautesPage = closeNouveautesPage;
    window.openCollectionModal = openCollectionModal;
    window.closeCollectionModal = closeCollectionModal;

    function initFooterReveal() {
      const footer = document.getElementById('siteFooter');
      if (!footer) return;

      if (!('IntersectionObserver' in window)) {
        footer.classList.add('is-visible');
        return;
      }

      const observer = new IntersectionObserver((entries) => {
        if (entries.some(entry => entry.isIntersecting)) {
          footer.classList.add('is-visible');
          observer.disconnect();
        }
      }, { threshold: 0.15 });
      observer.observe(footer);
    }

    function initQuickNav() {
      const root = document.querySelector('.quick-nav');
      const toggle = document.getElementById('quickNavToggle');
      const menu = document.getElementById('quickNavMenu');
      if (!root || !toggle || !menu) return;

      const actions = {
        contact: openContactPage,
        about: openAboutPage
      };

      function setOpen(open, restoreFocus = true) {
        if (!open && restoreFocus && menu.contains(document.activeElement)) toggle.focus({ preventScroll: true });
        root.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Fermer la navigation' : 'Ouvrir la navigation');
        menu.setAttribute('aria-hidden', String(!open));
      }

      const modalPages = document.querySelectorAll('.catalogue-page.fixed');
      const syncPageVisibility = () => {
        const pageOpen = Array.from(modalPages).some((page) => !page.classList.contains('hidden'));
        root.classList.toggle('is-page-hidden', pageOpen);
        if (pageOpen) setOpen(false, false);
      };
      const pageObserver = new MutationObserver(syncPageVisibility);
      modalPages.forEach((page) => pageObserver.observe(page, { attributes: true, attributeFilter: ['class'] }));
      syncPageVisibility();

      toggle.addEventListener('click', () => {
        const opening = toggle.getAttribute('aria-expanded') !== 'true';
        setOpen(opening);
        if (opening && typeof window.skipOpeningIntro === 'function') window.skipOpeningIntro();
      });

      menu.querySelectorAll('[data-quick-nav]').forEach((button) => {
        button.addEventListener('click', () => {
          const action = actions[button.dataset.quickNav];
          setOpen(false);
          if (action) action();
        });
      });

      document.addEventListener('pointerdown', (event) => {
        if (!root.contains(event.target)) setOpen(false);
      });

      document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
          setOpen(false);
          toggle.focus();
        }
      });
    }

    function initFooterNavMicroInteractions() {
      const links = document.querySelectorAll('.footer-nav-link');
      if (!links.length || typeof gsap === 'undefined') return;

      links.forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
          gsap.to(btn, { y: -2, duration: 0.25, ease: 'power2.out' });
        });
        btn.addEventListener('mouseleave', () => {
          gsap.to(btn, { y: 0, duration: 0.25, ease: 'power2.out' });
        });
        btn.addEventListener('pointerdown', () => {
          gsap.to(btn, { scale: 0.93, duration: 0.12, ease: 'power2.out' });
        });
        btn.addEventListener('pointerup', () => {
          gsap.to(btn, { scale: 1, duration: 0.35, ease: 'back.out(2)' });
        });
        btn.addEventListener('pointercancel', () => {
          gsap.to(btn, { scale: 1, duration: 0.25, ease: 'power2.out' });
        });
      });
    }

    // Initialisation générale
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        casiersEngine = new CasiersCoverFlowEngine();
        luxuryScrollEngine = new LuxurySmoothScrollEngine();
        initFooterReveal();
        initQuickNav();
        initFooterNavMicroInteractions();
        initHistoryNavigation();
        refreshIcons();
      });
    } else {
      casiersEngine = new CasiersCoverFlowEngine();
      luxuryScrollEngine = new LuxurySmoothScrollEngine();
      initFooterReveal();
      initQuickNav();
      initFooterNavMicroInteractions();
      initHistoryNavigation();
      refreshIcons();
    }

// ==========================================================================
// INTRO D'OUVERTURE
// Les images des rubriques défilent au centre sur fond blanc ; le cadre se déforme
// d'une dimension à l'autre (morphing). À la fin, le fond passe au vert showroom et
// le cadre se fond exactement dans la façade du hero.
// ==========================================================================
function whenIntroDone(fn) {
  if (!document.documentElement.classList.contains('is-intro')) fn();
  else window.addEventListener('intro:done', fn, { once: true });
}

(function initIntro() {
  const html = document.documentElement;
  const overlay = document.getElementById('introOverlay');
  if (!overlay || !html.classList.contains('is-intro')) {
    if (overlay) overlay.remove();
    return;
  }

  // Le filet de 9 s posé dans <head> compte depuis le début du chargement : sur iPhone (réseau mobile),
  // il tombait en pleine animation et coupait l'intro sur la dernière photo. L'intro gère désormais son propre filet.
  clearTimeout(window.__introSafety);

  const CFG = {
    // Rubriques affichées dans l'intro, dans cet ordre (ids de CATEGORIES). La dernière mène à la façade.
    introIds: ['murano', 'cristal', 'lustres', 'bronze-statues', 'meubles-fauteuils'],
    // Décalage vertical du cadre dans l'intro, par rubrique, en fraction de la hauteur de l'écran (0.04 = 4 % vers le bas).
    // Vide = toutes les photos de l'intro sont exactement à la même position (centrées).
    introShiftY: {},
    fastCount: 2,         // nombre d'images au début qui défilent vite (les suivantes ralentissent jusqu'à l'atterrissage)
    fastStep: 620,        // ms par image pendant la phase rapide (~3.7s au total pour l'enchaînement)
    fastMorph: 480,       // morphing pendant la phase rapide (ms)
    step: 980,            // ms par image à la toute fin du cooldown (l'atterrissage)
    morph: 680,           // morphing à la fin du cooldown, aussi utilisé pour l'arrivée sur la façade
    // Courbe du cooldown, comme les poignées du graphique de vitesse d'After Effects (cubic-bezier x1, y1, x2, y2).
    // x = avancée dans les images restantes, y = niveau de ralentissement (0 = encore rapide, 1 = atterrissage).
    cooldownCurve: [0.4, 0, 0.8, 0.6],
    // ── Transition finale : dernière image (FAUTEUIL) → façade / page principale ──
    heroMorph: 1000,      // durée du morphing final (ms) : monte pour plus de douceur
    heroEase: 'cubic-bezier(.45, 0, .25, 1)', // ease-in-out doux : démarre sans à-coup, se pose en douceur
    // ── Morphing entre deux images ──
    stepEase: 'cubic-bezier(.76, 0, .24, 1)', // courbe du morphing entre deux images
    settleZoom: 0.18,     // petit zoom d'arrivée (18 %) quand le format de l'image ne change pas
    settleSpan: 1.6,      // le zoom d'arrivée dure 1,6 × la durée du morphing
    sameBoxRatio: 0.04,   // deux images dont les proportions diffèrent de moins de 4 % partagent EXACTEMENT le même cadre
                          // (plus de micro-déformation du cadre entre deux photos presque identiques = plus de tremblement aux coins)
    maxImages: 5,         // nombre max d'images dans l'intro
    preloadTimeout: 4000  // on n'attend jamais plus longtemps le chargement des images
  };

  // Équivalent JS de cubic-bezier() en CSS : renvoie y pour un x donné (0..1)
  function cubicBezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const X = (t) => ((ax * t + bx) * t + cx) * t;
    const Y = (t) => ((ay * t + by) * t + cy) * t;
    const dX = (t) => (3 * ax * t + 2 * bx) * t + cx;
    return (x) => {
      if (x <= 0) return 0;
      if (x >= 1) return 1;
      let t = x;
      for (let k = 0; k < 8; k++) {            // Newton
        const e = X(t) - x;
        if (Math.abs(e) < 1e-6) return Y(t);
        const d = dX(t);
        if (Math.abs(d) < 1e-6) break;
        t -= e / d;
      }
      let lo = 0, hi = 1; t = x;                // filet de sécurité : bissection
      for (let k = 0; k < 30; k++) { if (X(t) < x) lo = t; else hi = t; t = (lo + hi) / 2; }
      return Y(t);
    };
  }
  const cooldownEase = cubicBezier(...CFG.cooldownCurve);

  // Lit une courbe CSS « cubic-bezier(x1, y1, x2, y2) » et renvoie la fonction correspondante
  function bezierFromCss(str, fallback) {
    const n = (String(str).match(/-?\d*\.?\d+/g) || []).map(Number);
    return n.length === 4 ? cubicBezier(n[0], n[1], n[2], n[3]) : cubicBezier(...fallback);
  }

  // Vitesse de l'image i (sur n) : plateau rapide pour les `fastCount` premières, puis cooldown :
  // la durée de chaque image s'allonge en suivant la courbe (vitesse qui retombe, façon "timing & spacing").
  function timingFor(i, n) {
    if (i < CFG.fastCount || n <= CFG.fastCount) return { step: CFG.fastStep, morph: CFG.fastMorph };
    const t = (i - CFG.fastCount + 1) / (n - CFG.fastCount); // 0 → 1 sur les images restantes
    const e = cooldownEase(t);
    return {
      step: CFG.fastStep + (CFG.step - CFG.fastStep) * e,
      morph: CFG.fastMorph + (CFG.morph - CFG.fastMorph) * e
    };
  }

  const frame = overlay.querySelector('.intro-frame');
  // Les 2 calques statiques du HTML ne servent plus : on crée UN calque par image (pré-décodé, jamais décodé en cours d'animation)
  overlay.querySelectorAll('.intro-layer').forEach((n) => n.remove());
  const shadow = document.createElement('div');
  shadow.className = 'intro-shadow';
  overlay.insertBefore(shadow, frame);

  const hero = document.getElementById('storePhoto');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  let skipped = false, finished = false, skipNow = () => {};
  const skipSignal = new Promise((r) => { skipNow = r; });
  const pause = (ms) => Promise.race([wait(ms), skipSignal]);

  const easeStep = bezierFromCss(CFG.stepEase, [0.76, 0, 0.24, 1]);
  const easeHero = bezierFromCss(CFG.heroEase, [0.45, 0, 0.25, 1]);
  const easeSettle = cubicBezier(0.16, 1, 0.3, 1);

  // Fond blanc → vert showroom : calculé à la main, sur la même horloge que le reste
  const GREEN = (function () {
    const v = (getComputedStyle(html).getPropertyValue('--store-green') || '').trim().replace('#', '');
    const h = v.length === 3 ? v.replace(/./g, '$&$&') : v;
    return /^[0-9a-f]{6}$/i.test(h) ? [0, 2, 4].map((k) => parseInt(h.substr(k, 2), 16)) : [151, 192, 186];
  })();

  window.scrollTo(0, 0);
  const safety = setTimeout(() => finish(true), 16000);

  // Clic / tap / Entrée / Espace / Échap : passer l'intro (va directement à la façade)
  function skip() { skipped = true; skipNow(); }
  window.skipOpeningIntro = skip;
  function onKey(e) {
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') { e.preventDefault(); skip(); }
  }
  overlay.addEventListener('click', skip);
  window.addEventListener('keydown', onKey);
  ['wheel', 'touchmove'].forEach((t) =>
    overlay.addEventListener(t, (e) => { e.preventDefault(); e.stopPropagation(); }, { passive: false }));

  // Un calque <img> par image, décodé AVANT le début de l'intro (plus de decode() au moment de l'affichage)
  function loadImg(src) {
    return new Promise((resolve) => {
      const img = document.createElement('img');
      img.className = 'intro-layer';
      img.alt = '';
      img.draggable = false;
      img.decoding = 'async';
      img.src = src;
      const ready = () => {
        if (!img.naturalWidth) return resolve(null);
        frame.appendChild(img); // invisible (opacity 0) tant qu'on ne l'affiche pas
        resolve({ src, layer: img, ratio: img.naturalWidth / img.naturalHeight, box: null });
      };
      if (img.decode) {
        img.decode().then(ready, () => {
          if (img.complete && img.naturalWidth) { ready(); return; }
          img.addEventListener('load', ready, { once: true });
          img.addEventListener('error', () => resolve(null), { once: true });
        });
      } else {
        img.addEventListener('load', ready, { once: true });
        img.addEventListener('error', () => resolve(null), { once: true });
      }
    });
  }

  // Alignement sur les pixels physiques de l'écran : fenêtre, ombre et image tombent sur les MÊMES pixels
  // (des bords à virgule, arrondis différemment pour le clip-path et l'ombre, faisaient trembler les coins)
  const DPR = window.devicePixelRatio || 1;
  const snap = (v) => Math.round(v * DPR) / DPR;

  // Dimensions du cadre pour une image : elle tient dans la boîte max en gardant son ratio
  function fitBox(ratio) {
    const vw = window.innerWidth, vh = window.innerHeight;
    const maxW = Math.min(vw * 0.78, 560), maxH = Math.min(vh * 0.6, 600);
    let w = maxW, h = w / ratio;
    if (h > maxH) { h = maxH; w = h * ratio; }
    w = snap(w); h = snap(h);
    return { w, h, x: snap((vw - w) / 2), y: snap((vh - h) / 2) };
  }

  // ── MOTEUR : une seule horloge pour la fenêtre, l'image, l'ombre et le fond ──────────────────────
  // Tout est écrit dans le MÊME callback requestAnimationFrame, à partir du MÊME temps (performance.now) :
  // la fenêtre (clip-path), le zoom de l'image (transform), l'ombre et le fond sont donc toujours posés
  // dans la même image à l'écran, même si le processeur rame (on saute des images, on ne ralentit jamais).
  let win = { x: 0, y: 0, w: 0, h: 0 }; // fenêtre actuellement visible (px, repère de l'écran)
  let current = null;                   // calque actuellement affiché
  let z = 1, tweenStop = null;

  function setWindow(r) {
    win = r; // valeurs exactes conservées pour les calculs du morphing
    const vw = window.innerWidth, vh = window.innerHeight;
    // Bords alignés sur les pixels de l'écran, identiques pour le clip-path ET l'ombre
    const x0 = snap(r.x), y0 = snap(r.y), x1 = snap(r.x + r.w), y1 = snap(r.y + r.h);
    frame.style.clipPath = 'inset(' + y0 + 'px ' + (vw - x1) + 'px ' + (vh - y1) + 'px ' + x0 + 'px)';
    shadow.style.left = x0 + 'px';
    shadow.style.top = y0 + 'px';
    shadow.style.width = (x1 - x0) + 'px';
    shadow.style.height = (y1 - y0) + 'px';
  }
  function placeLayer(layer, b) {
    layer.style.left = b.x + 'px';
    layer.style.top = b.y + 'px';
    layer.style.width = b.w + 'px';
    layer.style.height = b.h + 'px';
  }
  const lerp = (a, b, t) => a + (b - a) * t;

  function stopTween() { if (tweenStop) { tweenStop(false); tweenStop = null; } }
  function runTween(dur, tick) {
    stopTween();
    return new Promise((resolve) => {
      const t0 = performance.now();
      let raf = 0, timer = 0, over = false;
      const end = (final) => {
        if (over) return;
        over = true;
        cancelAnimationFrame(raf);
        clearTimeout(timer);
        if (final) tick(1);
        resolve();
      };
      tweenStop = end;
      const loop = () => {
        if (over) return;
        const p = Math.min(1, (performance.now() - t0) / dur);
        tick(p);
        if (p >= 1) { over = true; clearTimeout(timer); resolve(); return; }
        raf = requestAnimationFrame(loop);
      };
      tick(0); // 1re image posée tout de suite, dans la même tâche que la bascule d'image
      raf = requestAnimationFrame(loop);
      timer = setTimeout(() => end(true), dur + 150); // filet : onglet en arrière-plan (rAF suspendu)
    });
  }

  // Affiche `layer` (coupe franche, à t = 0) et fait morpher la fenêtre de sa forme actuelle vers `to`.
  // L'image garde sa taille finale (`to`) et n'est jamais redimensionnée : elle est seulement zoomée (transform)
  // pour recouvrir exactement la fenêtre à chaque instant, d'un « cover » de la fenêtre de départ jusqu'à 100 %.
  // opt : { morph, ease, settle (petit zoom d'arrivée), onEase(e) (fond, ombre…) }
  function playStep(layer, to, opt) {
    const from = { x: win.x, y: win.y, w: win.w, h: win.h };
    const s0 = Math.max(from.w / to.w, from.h / to.h);
    const dx = (from.x + from.w / 2) - (to.x + to.w / 2);
    const dy = (from.y + from.h / 2) - (to.y + to.h / 2);
    const total = opt.settle ? opt.morph * CFG.settleSpan : opt.morph;

    // Bascule : l'ancienne image disparaît et la nouvelle apparaît dans la même tâche = un seul rendu
    if (current && current !== layer) current.classList.remove('is-on');
    layer.style.zIndex = ++z;
    layer.classList.remove('is-warm');
    layer.classList.add('is-on');
    current = layer;

    return runTween(total, (p) => {
      const e = opt.ease(Math.min(1, (p * total) / opt.morph));
      const k = (s0 + (1 - s0) * e) * (opt.settle ? 1 + CFG.settleZoom * (1 - easeSettle(p)) : 1);
      layer.style.transform = 'translate3d(' + dx * (1 - e) + 'px,' + dy * (1 - e) + 'px,0) scale(' + k + ')';
      setWindow({ x: lerp(from.x, to.x, e), y: lerp(from.y, to.y, e), w: lerp(from.w, to.w, e), h: lerp(from.h, to.h, e) });
      if (opt.onEase) opt.onEase(e);
    });
  }

  function heroRect() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const hb = hero ? (hero.closest('.hero-photo') || hero).getBoundingClientRect() : null;
    const ok = hb && hb.width > 10 && hb.height > 10;
    return ok ? { x: hb.left, y: hb.top, w: hb.width, h: hb.height } : { x: 0, y: 0, w: vw, h: vh };
  }

  // Dernier morphing : fauteuil → façade de la page principale, fond blanc → vert.
  // La façade est PRÉ-DÉCODÉE (calque prêt avant le début de l'intro) : elle remplace le fauteuil à l'instant même
  // où le mouvement démarre, sans temps mort, et fenêtre + zoom + fond + ombre partagent la même horloge.
  async function morphToHero(heroItem) {
    window.scrollTo(0, 0);
    stopTween();
    // Si l'utilisateur a passé l'intro, on garde un morphing court ; sinon le morphing long et fluide
    const dur = skipped ? CFG.morph : CFG.heroMorph;
    const end = heroRect();

    if (!heroItem || !win.w) {
      // Secours (façade indisponible) : fondu rapide vers le vert
      overlay.style.setProperty('--hero-morph', '280ms');
      overlay.style.setProperty('--hero-ease', 'ease-out');
      overlay.classList.add('is-green');
      await wait(300);
      return;
    }

    placeLayer(heroItem.layer, end);
    overlay.style.transition = 'none'; // le fond est piloté image par image, pas par une transition CSS
    shadow.style.transition = 'none';
    await playStep(heroItem.layer, end, {
      morph: dur,
      ease: easeHero,
      settle: false,
      onEase: (e) => {
        overlay.style.backgroundColor = 'rgb(' + GREEN.map((g) => Math.round(lerp(255, g, e))).join(',') + ')';
        shadow.style.opacity = String(1 - e);
      }
    });
    // On laisse la dernière image se poser à l'écran avant de retirer l'overlay (la façade réelle est dessous, au pixel près)
    await Promise.race([
      new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))),
      wait(120) // filet (onglet en arrière-plan : requestAnimationFrame est suspendu)
    ]);
  }

  async function finish(quick) {
    if (finished) return;
    finished = true;
    clearTimeout(safety);
    try { sessionStorage.setItem('artemis_intro_seen', '1'); } catch (e) {}
    stopTween();
    window.removeEventListener('keydown', onKey);
    if (quick) { overlay.classList.add('is-green'); await wait(450); }
    // Pas de fondu de sortie : le cadre est déjà posé pile sur la façade, l'overlay disparaît net.
    // Téléphone : la façade n'occupe que le haut de l'écran, l'overlay s'efface en douceur (plus d'apparition brutale du reste de la page).
    const soft = !quick && window.matchMedia('(max-width: 767px)').matches;
    if (soft) {
      overlay.style.display = 'block';
      overlay.style.pointerEvents = 'none';
    }
    html.classList.remove('is-intro');
    window.dispatchEvent(new Event('intro:done'));
    if (!soft) { overlay.remove(); return; }
    overlay.style.transition = 'opacity 320ms ease-out';
    requestAnimationFrame(() => { overlay.style.opacity = '0'; });
    setTimeout(() => overlay.remove(), 400);
  }

  async function run() {
    const srcs = Array.from(new Set(
      CFG.introIds.map((id) => {
        const cat = CATEGORIES.find((c) => c.id === id);
        return cat ? (cat.introImage || cat.featuredImage) : null;
      }).filter(Boolean)
    )).slice(0, CFG.maxImages);
    const results = new Array(srcs.length);
    // Les images de l'intro ET la façade sont chargées + décodées en parallèle, avant que rien ne bouge
    const heroSrc = hero ? (hero.currentSrc || hero.src) : '';
    let heroItem = null;
    const heroP = heroSrc ? loadImg(heroSrc).then((it) => { heroItem = it; }) : Promise.resolve();
    const all = Promise.all(srcs.map((s, i) => loadImg(s).then((it) => { results[i] = it; })));
    const deadline = wait(CFG.preloadTimeout);
    await Promise.race([all, deadline, skipSignal]);
    await Promise.race([heroP, deadline, skipSignal]);
    // La vraie façade doit être affichée (hauteur définitive) avant qu'on mesure la cible du morphing final
    if (hero && !(hero.complete && hero.naturalWidth)) {
      await Promise.race([new Promise((r) => {
        hero.addEventListener('load', r, { once: true });
        hero.addEventListener('error', r, { once: true });
      }), deadline, skipSignal]);
    }

    const items = results.filter(Boolean);
    if (skipped || items.length < 2) return finish(true);
    items.forEach((it) => {
      it.box = fitBox(it.ratio);
      // Petit décalage vertical propre à la rubrique (ex. Bronze & Statues légèrement plus bas)
      const catId = CFG.introIds.find((id) => {
        const c = CATEGORIES.find((cc) => cc.id === id);
        return c && (c.introImage || c.featuredImage) === it.src;
      });
      const sh = (catId && CFG.introShiftY && CFG.introShiftY[catId]) || 0;
      if (sh) it.box.y = snap(it.box.y + sh * window.innerHeight);
      it.shiftY = sh;
    });
    // Photos aux proportions presque identiques : MÊME cadre (même objet) => la fenêtre ne bouge plus d'un poil entre elles
    // (c'est ce micro-changement de dimensions qui faisait trembler les coins). `object-fit: cover` ajuste l'image.
    let anchor = items[0];
    for (let i = 1; i < items.length; i++) {
      const it = items[i];
      if (Math.abs(it.ratio - anchor.ratio) <= CFG.sameBoxRatio && it.shiftY === anchor.shiftY) {
        it.box = anchor.box;
      } else {
        anchor = it;
      }
    }
    items.forEach((it) => placeLayer(it.layer, it.box));
    if (heroItem) placeLayer(heroItem.layer, heroRect());

    for (let i = 0; i < items.length && !skipped; i++) {
      const tm = timingFor(i, items.length);
      const it = items[i];
      const prevRatio = i > 0 ? items[i - 1].ratio : it.ratio;
      const ratioChanged = Math.abs(it.ratio - prevRatio) > 0.08;

      if (i === 0) {
        setWindow(it.box); // la fenêtre démarre déjà à la bonne forme, elle apparaît en fondu
        frame.classList.add('is-in');
        shadow.classList.add('is-in');
      }
      // Coupe franche à l'instant exact où le cadre se met en mouvement : aucun timer, aucun decode() entre les deux.
      // Si le format change, l'image arrive « recouvrant » l'ancienne fenêtre puis se déploie jusqu'à sa vraie forme ;
      // sinon, petit zoom d'arrivée comme avant.
      playStep(it.layer, it.box, { morph: tm.morph, ease: easeStep, settle: !ratioChanged });
      // iPhone : l'image suivante est déjà peinte (invisible, sous la photo affichée) => pas de trou au moment de la bascule
      const next = i + 1 < items.length ? items[i + 1] : heroItem;
      if (next) next.layer.classList.add('is-warm');
      await pause(Math.round(tm.step));
    }

    await morphToHero(heroItem);
    return finish(false);
  }

  run().catch(() => finish(true));
})();
