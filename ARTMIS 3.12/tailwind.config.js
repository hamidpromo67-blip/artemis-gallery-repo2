/** Config Tailwind identique à celle qui était dans index.html (CDN), mais compilée une seule fois. */
module.exports = {
  content: ['./index.html', './script.js'],
  theme: {
    extend: {
      colors: {
        store: {
          green: '#7ecdce',
          deep: '#2F645E',
          gold: '#C9A465',
          ecru: '#F7F5F0',
          text: '#121816',
          muted: '#2A4A45'
        }
      },
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif']
      }
    }
  }
};
