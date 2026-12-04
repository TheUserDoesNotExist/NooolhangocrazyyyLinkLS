/* ==========================================================================
   SCRIPT — page de liens perso
   --------------------------------------------------------------------------
   Tout est en JavaScript natif, sans bibliothèque.
   Les données viennent de links.json (le seul fichier à modifier au quotidien).
   ========================================================================== */
'use strict';

(() => {
  /* ========================================================================
     CONFIG — réglages des effets. Mets `false` pour couper un effet.
     ======================================================================== */
  const CONFIG = {
    dataUrl: 'links.json',     // fichier de données

    particles: true,           // petites formes flottantes en arrière-plan
    particlesCount: 26,        // nombre sur ordi
    particlesCountMobile: 12,  // nombre sur téléphone
    cursorGlow: true,          // halo lumineux qui suit la souris (ordi)
    parallax: true,            // la bannière défile moins vite que la page
    tilt: true,                // la bannière bouge selon l'inclinaison du téléphone (Android)
    bannerBlur: true,          // la bannière se floute quand on descend
    cardGlow: true,            // lueur qui suit la souris sur les cartes
    ripple: true,              // onde au clic sur les cartes
    vibrate: true,             // petite vibration au tap (mobile, si disponible)
    typewriter: true,          // bio qui s'écrit au chargement
    typewriterSpeed: 28,       // millisecondes par lettre
    cascade: true,             // cartes qui apparaissent une par une
    highlightAnimation: true,  // bordure animée + brillance des liens "highlight"
    autoDisableIfSlow: true,   // coupe les particules si l'appareil rame
    music: true,               // lecteur "Mix DJ" de tes prods (réglages dans links.json > music)
    musicVideo: true,          // clip de la prod en fond d'écran pendant le mix (false = image fixe)
    musicVisuals: true,        // fond qui réagit à la musique (pulsation, spectre, particules)

    // URL publique de ta page, utilisée pour le QR code et le bouton Partager.
    // Laisse vide pour utiliser automatiquement l'adresse actuelle.
    siteUrl: '',

    // Statistiques de clics : désactivées par défaut (voir README).
    analytics: { enabled: false },
  };

  /* ========================================================================
     COPIE DE SECOURS des données
     ------------------------------------------------------------------------
     Utilisée UNIQUEMENT quand tu ouvres index.html par double-clic (file://)
     et que le navigateur bloque la lecture de links.json.
     En ligne (ou avec `python -m http.server`), c'est links.json qui est lu.
     Tu n'es pas obligé de la tenir à jour : c'est juste pour l'aperçu local.
     ======================================================================== */
  const FALLBACK_DATA = {
    "languages": [
      "fr",
      "en",
      "es",
      "zh",
      "de",
      "pt"
    ],
    "defaultLanguage": "fr",
    "profile": {
      "name": "nooolhan",
      "logo": "assets/logo.webp",
      "bio": {
        "fr": "Voici tout ce que je fais dans ma vie.",
        "en": "Here's everything I do in my life.",
        "es": "Aquí está todo lo que hago en mi vida.",
        "zh": "这里是我生活中所做的一切。",
        "de": "Hier ist alles, was ich in meinem Leben mache.",
        "pt": "Aqui está tudo o que eu faço na minha vida."
      },
      "avatar": "assets/avatar.jpg",
      "banner": "assets/banner.jpg",
      "verified": true,
      "status": {
        "fr": "Entrepreneur",
        "en": "Entrepreneur",
        "es": "Emprendedor",
        "zh": "创业者",
        "de": "Unternehmer",
        "pt": "Empreendedor"
      }
    },
    "theme": {
      "accent": "#7c5cff",
      "accent2": "#ff5ca8"
    },
    "links": [
      {
        "section": "SaaS",
        "title": "SkinView",
        "url": "https://skinview.app/",
        "icon": "project",
        "description": {
          "fr": "Essaie ton tatouage en 3D avant de passer sous l'aiguille",
          "en": "Try your tattoo in 3D before going under the needle",
          "es": "Prueba tu tatuaje en 3D antes de pasar por la aguja",
          "zh": "纹身之前，先在 3D 中预览效果",
          "de": "Probier dein Tattoo in 3D aus, bevor die Nadel kommt",
          "pt": "Experimente sua tatuagem em 3D antes de encarar a agulha"
        },
        "highlight": true,
        "enabled": true
      },
      {
        "section": "SaaS",
        "title": "MindPlan",
        "url": "https://mindplan-planmylife.vercel.app/",
        "icon": "globe",
        "description": {
          "fr": "Gère ta vie d'étudiant",
          "en": "Manage your student life",
          "es": "Organiza tu vida de estudiante",
          "zh": "管理你的学生生活",
          "de": "Organisiere dein Studentenleben",
          "pt": "Organize sua vida de estudante"
        },
        "highlight": false,
        "enabled": true
      },
      {
        "section": {
          "fr": "Cybersécurité",
          "en": "Cybersecurity",
          "es": "Ciberseguridad",
          "zh": "网络安全",
          "de": "Cybersicherheit",
          "pt": "Cibersegurança"
        },
        "title": "Root-Me",
        "url": "https://www.root-me.org/TheUserDoesNotExist?lang=fr",
        "icon": "rootme",
        "description": {
          "fr": "Mes challenges de hacking",
          "en": "My hacking challenges",
          "es": "Mis retos de hacking",
          "zh": "我的黑客挑战",
          "de": "Meine Hacking-Challenges",
          "pt": "Meus desafios de hacking"
        },
        "highlight": false,
        "enabled": true
      },
      {
        "section": {
          "fr": "Cybersécurité",
          "en": "Cybersecurity",
          "es": "Ciberseguridad",
          "zh": "网络安全",
          "de": "Cybersicherheit",
          "pt": "Cibersegurança"
        },
        "title": "TryHackMe",
        "url": "https://tryhackme.com/p/NeverBrokeAgain",
        "icon": "tryhackme",
        "description": {
          "fr": "Mon parcours en cybersécurité",
          "en": "My cybersecurity journey",
          "es": "Mi recorrido en ciberseguridad",
          "zh": "我的网络安全之路",
          "de": "Mein Weg in der Cybersicherheit",
          "pt": "Minha jornada em cibersegurança"
        },
        "highlight": false,
        "enabled": true
      },
      {
        "section": {
          "fr": "Cybersécurité",
          "en": "Cybersecurity",
          "es": "Ciberseguridad",
          "zh": "网络安全",
          "de": "Cybersicherheit",
          "pt": "Cibersegurança"
        },
        "title": "GitHub",
        "url": "https://github.com/TheUserDoesNotExist",
        "icon": "github",
        "description": {
          "fr": "Mon code",
          "en": "My code",
          "es": "Mi código",
          "zh": "我的代码",
          "de": "Mein Code",
          "pt": "Meu código"
        },
        "highlight": false,
        "enabled": true
      },
      {
        "section": {
          "fr": "Musique",
          "en": "Music",
          "es": "Música",
          "zh": "音乐",
          "de": "Musik",
          "pt": "Música"
        },
        "title": "YouTube · nooolhangocrazyyy",
        "url": "https://www.youtube.com/@nooolhangocrazyyy",
        "icon": "youtube",
        "description": {
          "fr": "Ma chaîne musique",
          "en": "My music channel",
          "es": "Mi canal de música",
          "zh": "我的音乐频道",
          "de": "Mein Musikkanal",
          "pt": "Meu canal de música"
        },
        "highlight": false,
        "enabled": true
      },
      {
        "section": {
          "fr": "Musique",
          "en": "Music",
          "es": "Música",
          "zh": "音乐",
          "de": "Musik",
          "pt": "Música"
        },
        "title": "YouTube · NbaNooolhan",
        "url": "https://www.youtube.com/@NbaNooolhan",
        "icon": "youtube",
        "description": {
          "fr": "Ma deuxième chaîne",
          "en": "My second channel",
          "es": "Mi segundo canal",
          "zh": "我的第二个频道",
          "de": "Mein zweiter Kanal",
          "pt": "Meu segundo canal"
        },
        "highlight": false,
        "enabled": true
      },
      {
        "section": {
          "fr": "Musique",
          "en": "Music",
          "es": "Música",
          "zh": "音乐",
          "de": "Musik",
          "pt": "Música"
        },
        "title": "BeatStars",
        "url": "https://www.beatstars.com/nooolhangocrazyyy",
        "icon": "beatstars",
        "description": {
          "fr": "Écoute mes prods",
          "en": "Listen to my beats",
          "es": "Escucha mis beats",
          "zh": "听听我的伴奏",
          "de": "Hör dir meine Beats an",
          "pt": "Ouça meus beats"
        },
        "highlight": false,
        "enabled": true
      },
      {
        "section": {
          "fr": "Acheter ma musique",
          "en": "Buy my music",
          "es": "Compra mi música",
          "zh": "购买我的音乐",
          "de": "Meine Musik kaufen",
          "pt": "Compre minha música"
        },
        "title": {
          "fr": "Offre 1",
          "en": "Offer 1",
          "es": "Oferta 1",
          "zh": "方案 1",
          "de": "Angebot 1",
          "pt": "Oferta 1"
        },
        "url": "https://buy.stripe.com/14AbJ35016pb2gz9eOfjG01",
        "icon": "cart",
        "description": {
          "fr": "Paiement sécurisé via Stripe",
          "en": "Secure payment via Stripe",
          "es": "Pago seguro con Stripe",
          "zh": "通过 Stripe 安全支付",
          "de": "Sichere Zahlung über Stripe",
          "pt": "Pagamento seguro via Stripe"
        },
        "highlight": false,
        "enabled": true
      },
      {
        "section": {
          "fr": "Acheter ma musique",
          "en": "Buy my music",
          "es": "Compra mi música",
          "zh": "购买我的音乐",
          "de": "Meine Musik kaufen",
          "pt": "Compre minha música"
        },
        "title": {
          "fr": "Offre 2",
          "en": "Offer 2",
          "es": "Oferta 2",
          "zh": "方案 2",
          "de": "Angebot 2",
          "pt": "Oferta 2"
        },
        "url": "https://buy.stripe.com/bJe9AVfEF4h32gzbmWfjG02",
        "icon": "cart",
        "description": {
          "fr": "Paiement sécurisé via Stripe",
          "en": "Secure payment via Stripe",
          "es": "Pago seguro con Stripe",
          "zh": "通过 Stripe 安全支付",
          "de": "Sichere Zahlung über Stripe",
          "pt": "Pagamento seguro via Stripe"
        },
        "highlight": false,
        "enabled": true
      },
      {
        "section": {
          "fr": "Acheter ma musique",
          "en": "Buy my music",
          "es": "Compra mi música",
          "zh": "购买我的音乐",
          "de": "Meine Musik kaufen",
          "pt": "Compre minha música"
        },
        "title": {
          "fr": "Offre 3",
          "en": "Offer 3",
          "es": "Oferta 3",
          "zh": "方案 3",
          "de": "Angebot 3",
          "pt": "Oferta 3"
        },
        "url": "https://buy.stripe.com/6oU14p6459Bn4oH3UufjG03",
        "icon": "cart",
        "description": {
          "fr": "Paiement sécurisé via Stripe",
          "en": "Secure payment via Stripe",
          "es": "Pago seguro con Stripe",
          "zh": "通过 Stripe 安全支付",
          "de": "Sichere Zahlung über Stripe",
          "pt": "Pagamento seguro via Stripe"
        },
        "highlight": false,
        "enabled": true
      }
    ],
    "socials": [
      {
        "platform": "instagram",
        "url": "https://www.instagram.com/nooolhangocrazyyy/",
        "label": {
          "fr": "Instagram musique (@nooolhangocrazyyy)",
          "en": "Instagram music (@nooolhangocrazyyy)",
          "es": "Instagram música (@nooolhangocrazyyy)",
          "zh": "Instagram 音乐 (@nooolhangocrazyyy)",
          "de": "Instagram Musik (@nooolhangocrazyyy)",
          "pt": "Instagram música (@nooolhangocrazyyy)"
        }
      },
      {
        "platform": "instagram",
        "url": "https://www.instagram.com/nooolhan/",
        "label": "Instagram (@nooolhan)"
      },
      {
        "platform": "youtube",
        "url": "https://www.youtube.com/@nooolhangocrazyyy"
      },
      {
        "platform": "beatstars",
        "url": "https://www.beatstars.com/nooolhangocrazyyy"
      },
      {
        "platform": "github",
        "url": "https://github.com/TheUserDoesNotExist"
      }
    ]
  };

  /* ========================================================================
     ICÔNES CONNUES
     ------------------------------------------------------------------------
     Clé = valeur de "icon" (liens) ou "platform" (réseaux) dans links.json.
     Le fichier utilisé est assets/icons/<clé>.svg.
     Pour ajouter une plateforme : dépose son SVG (blanc) dans assets/icons/
     puis ajoute une ligne ici avec son nom et sa couleur officielle.
     `light: true` = couleur de marque claire -> icône foncée par-dessus.
     ======================================================================== */
  const ICONS = {
    youtube:   { label: 'YouTube',   color: '#FF0000' },
    tiktok:    { label: 'TikTok',    color: '#000000' },
    instagram: { label: 'Instagram', color: '#E4405F' },
    github:    { label: 'GitHub',    color: '#181717' },
    x:         { label: 'X',         color: '#000000' },
    twitch:    { label: 'Twitch',    color: '#9146FF' },
    discord:   { label: 'Discord',   color: '#5865F2' },
    spotify:   { label: 'Spotify',   color: '#1DB954' },
    threads:   { label: 'Threads',   color: '#000000' },
    bluesky:   { label: 'Bluesky',   color: '#1185FE' },
    patreon:   { label: 'Patreon',   color: '#000000' },
    snapchat:  { label: 'Snapchat',  color: '#FFFC00', light: true },
    facebook:  { label: 'Facebook',  color: '#0866FF' },
    kofi:      { label: 'Ko-fi',     color: '#FF6433' },
    substack:  { label: 'Substack',  color: '#FF6719' },
    beatstars: { label: 'BeatStars', color: '#EB0000' },
    rootme:    { label: 'Root-Me',   color: '#000000' },
    tryhackme: { label: 'TryHackMe', color: '#212C42' },
    cart:      { label: 'Acheter',   color: null },
    music:     { label: 'Musique',   color: null },
    mail:      { label: 'Email',     color: null },   // null = dégradé d'accent
    link:      { label: 'Lien',      color: null },
    globe:     { label: 'Site web',  color: null },
    project:   { label: 'Projet',    color: null },
  };

  const ALLOWED_PROTOCOLS = ['https:', 'http:', 'mailto:'];
  const DEFAULT_AVATAR = 'assets/avatar.jpg';
  const DEFAULT_BANNER = 'assets/banner.jpg';
  const THEME_KEY = 'linkpage-theme';
  const THEME_COLORS = { dark: '#0e0c1c', light: '#f4f2ff' };
  const LANG_KEY = 'linkpage-lang';

  /* ========================================================================
     LANGUES — textes de l'interface (boutons, messages, accessibilité)
     ------------------------------------------------------------------------
     Les textes de TON contenu (bio, sections, descriptions…) se traduisent
     dans links.json (voir README). Ici, ce sont les textes de la page elle-même.
     Pour ajouter une langue : copie un bloc (ex. "en"), change le code et traduis,
     puis ajoute ce code dans "languages" de links.json.
     ======================================================================== */
  const I18N = {
    fr: {
      name: 'Français', skip: 'Aller directement aux liens', share: 'Partager cette page',
      qr: 'Afficher le QR code de la page', toLight: 'Passer au thème clair', toDark: 'Passer au thème sombre',
      language: 'Changer de langue', navLinks: 'Mes liens', navSocials: 'Mes réseaux sociaux',
      newTab: '(s\'ouvre dans un nouvel onglet)', newTabShort: '(nouvel onglet)', verified: '(compte vérifié)',
      avatarAlt: 'Avatar de {name}', qrTitle: 'Scanne pour ouvrir la page', qrAlt: 'QR code de la page',
      download: 'Télécharger', close: 'Fermer', copied: '✓ Lien copié !',
      copyFail: 'Copie impossible, copie le lien à la main', titleSuffix: 'Tous mes liens',
      listen: 'Écouter mes prods', mixLabel: 'Mix DJ', pause: 'Mettre en pause', resume: 'Reprendre', next: 'Prod suivante', loading: 'Chargement…', mixError: 'Lecture impossible',
    },
    en: {
      name: 'English', skip: 'Skip to links', share: 'Share this page',
      qr: 'Show the page QR code', toLight: 'Switch to light theme', toDark: 'Switch to dark theme',
      language: 'Change language', navLinks: 'My links', navSocials: 'My social networks',
      newTab: '(opens in a new tab)', newTabShort: '(new tab)', verified: '(verified account)',
      avatarAlt: '{name}\'s avatar', qrTitle: 'Scan to open the page', qrAlt: 'QR code of the page',
      download: 'Download', close: 'Close', copied: '✓ Link copied!',
      copyFail: 'Couldn\'t copy, please copy the link manually', titleSuffix: 'All my links',
      listen: 'Listen to my beats', mixLabel: 'DJ Mix', pause: 'Pause', resume: 'Resume', next: 'Next beat', loading: 'Loading…', mixError: 'Playback failed',
    },
    es: {
      name: 'Español', skip: 'Ir directamente a los enlaces', share: 'Compartir esta página',
      qr: 'Mostrar el código QR de la página', toLight: 'Cambiar al tema claro', toDark: 'Cambiar al tema oscuro',
      language: 'Cambiar idioma', navLinks: 'Mis enlaces', navSocials: 'Mis redes sociales',
      newTab: '(se abre en una nueva pestaña)', newTabShort: '(nueva pestaña)', verified: '(cuenta verificada)',
      avatarAlt: 'Avatar de {name}', qrTitle: 'Escanea para abrir la página', qrAlt: 'Código QR de la página',
      download: 'Descargar', close: 'Cerrar', copied: '✓ ¡Enlace copiado!',
      copyFail: 'No se pudo copiar, copia el enlace manualmente', titleSuffix: 'Todos mis enlaces',
      listen: 'Escucha mis beats', mixLabel: 'Mix DJ', pause: 'Pausar', resume: 'Reanudar', next: 'Siguiente beat', loading: 'Cargando…', mixError: 'No se pudo reproducir',
    },
    zh: {
      name: '中文', skip: '跳转到链接', share: '分享此页面',
      qr: '显示页面二维码', toLight: '切换到浅色主题', toDark: '切换到深色主题',
      language: '切换语言', navLinks: '我的链接', navSocials: '我的社交媒体',
      newTab: '（在新标签页中打开）', newTabShort: '（新标签页）', verified: '（已认证账号）',
      avatarAlt: '{name} 的头像', qrTitle: '扫码打开页面', qrAlt: '页面二维码',
      download: '下载', close: '关闭', copied: '✓ 链接已复制！',
      copyFail: '无法复制，请手动复制链接', titleSuffix: '我的所有链接',
      listen: '听我的伴奏', mixLabel: 'DJ 混音', pause: '暂停', resume: '继续播放', next: '下一首伴奏', loading: '加载中…', mixError: '无法播放',
    },
    de: {
      name: 'Deutsch', skip: 'Direkt zu den Links', share: 'Diese Seite teilen',
      qr: 'QR-Code der Seite anzeigen', toLight: 'Zum hellen Design wechseln', toDark: 'Zum dunklen Design wechseln',
      language: 'Sprache ändern', navLinks: 'Meine Links', navSocials: 'Meine sozialen Netzwerke',
      newTab: '(öffnet in neuem Tab)', newTabShort: '(neuer Tab)', verified: '(verifiziertes Konto)',
      avatarAlt: 'Avatar von {name}', qrTitle: 'Scannen, um die Seite zu öffnen', qrAlt: 'QR-Code der Seite',
      download: 'Herunterladen', close: 'Schließen', copied: '✓ Link kopiert!',
      copyFail: 'Kopieren fehlgeschlagen, bitte Link manuell kopieren', titleSuffix: 'Alle meine Links',
      listen: 'Hör meine Beats', mixLabel: 'DJ-Mix', pause: 'Pausieren', resume: 'Fortsetzen', next: 'Nächster Beat', loading: 'Wird geladen…', mixError: 'Wiedergabe fehlgeschlagen',
    },
    pt: {
      name: 'Português', skip: 'Ir direto para os links', share: 'Compartilhar esta página',
      qr: 'Mostrar o QR code da página', toLight: 'Mudar para o tema claro', toDark: 'Mudar para o tema escuro',
      language: 'Mudar idioma', navLinks: 'Meus links', navSocials: 'Minhas redes sociais',
      newTab: '(abre em uma nova aba)', newTabShort: '(nova aba)', verified: '(conta verificada)',
      avatarAlt: 'Avatar de {name}', qrTitle: 'Escaneie para abrir a página', qrAlt: 'QR code da página',
      download: 'Baixar', close: 'Fechar', copied: '✓ Link copiado!',
      copyFail: 'Não foi possível copiar, copie o link manualmente', titleSuffix: 'Todos os meus links',
      listen: 'Ouça meus beats', mixLabel: 'Mix DJ', pause: 'Pausar', resume: 'Retomar', next: 'Próximo beat', loading: 'Carregando…', mixError: 'Falha na reprodução',
    },
  };

  // État de la langue (rempli au démarrage)
  const LANG = { current: 'fr', default: 'fr', available: Object.keys(I18N) };

  /** Texte de l'interface dans la langue courante ({name} est remplacé). */
  function t(key, vars) {
    const text = (I18N[LANG.current] && I18N[LANG.current][key]) || I18N.fr[key] || key;
    return vars ? text.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m)) : text;
  }

  /**
   * Texte venant de links.json : soit une simple chaîne, soit un objet par langue
   * { "fr": "…", "en": "…" }. Repli : langue par défaut, puis la première trouvée.
   */
  function tr(value) {
    if (typeof value === 'string') return value.trim();
    if (!value || typeof value !== 'object' || Array.isArray(value)) return '';
    const pick = value[LANG.current] ?? value[LANG.default] ?? Object.values(value).find((v) => typeof v === 'string');
    return typeof pick === 'string' ? pick.trim() : '';
  }

  /* ---------- Détection de l'environnement ---------- */
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const mq = (q) => window.matchMedia(q).matches;
  const reducedMotion = mq('(prefers-reduced-motion: reduce)');
  const finePointer = mq('(hover: hover) and (pointer: fine)');
  const isTouch = mq('(hover: none), (pointer: coarse)');

  /* ========================================================================
     OUTILS DE SÉCURITÉ
     ======================================================================== */

  /** Renvoie l'URL nettoyée si elle est en https/http/mailto, sinon null. */
  function safeUrl(raw) {
    if (typeof raw !== 'string' || !raw.trim()) return null;
    try {
      const url = new URL(raw.trim());
      return ALLOWED_PROTOCOLS.includes(url.protocol) ? url.href : null;
    } catch {
      return null;
    }
  }

  /** Chemin d'image LOCAL uniquement (ex. "assets/photo.webp"), sinon null. */
  function safeAssetPath(raw) {
    if (typeof raw !== 'string') return null;
    const path = raw.trim();
    if (path.includes('..') || path.startsWith('//')) return null; // pas de remontée ni d'autre domaine
    return /^[\w\-./]+\.(jpe?g|png|webp|avif|gif|svg)$/i.test(path) ? path : null;
  }

  /** Chemin de fichier audio/vidéo LOCAL uniquement (ex. "assets/music/01-beat.mp3"), sinon null. */
  function safeMediaPath(raw) {
    if (typeof raw !== 'string') return null;
    const path = raw.trim();
    if (path.includes('..') || path.startsWith('//')) return null;
    return /^[\w\-./]+\.(mp3|m4a|aac|ogg|opus|wav|flac|mp4|webm|mov)$/i.test(path) ? path : null;
  }

  /** "#7c5cff" -> "124 92 255" (ou null si la couleur est invalide). */
  function hexToRgb(hex) {
    if (typeof hex !== 'string') return null;
    let h = hex.trim().replace(/^#/, '');
    if (!/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(h)) return null;
    if (h.length === 3) h = h.split('').map((c) => c + c).join('');
    const n = parseInt(h, 16);
    return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
  }

  /** Texte propre : chaîne non vide, sinon ''. */
  const str = (v) => (typeof v === 'string' ? v.trim() : '');

  /** Crée un élément avec des classes et (optionnellement) un texte. Jamais d'innerHTML. */
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function iconFor(key) {
    const k = str(key).toLowerCase();
    return ICONS[k] ? { key: k, ...ICONS[k] } : { key: 'link', ...ICONS.link, label: str(key) || 'Lien' };
  }

  /* ========================================================================
     THÈME CLAIR / SOMBRE
     ======================================================================== */
  function storageGet(key) {
    try { return window.localStorage.getItem(key); } catch { return null; }
  }
  function storageSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch { /* stockage indisponible : tant pis */ }
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    const btn = $('btn-theme');
    btn.setAttribute('aria-label', theme === 'dark' ? t('toLight') : t('toDark'));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[theme]);
  }

  function initTheme() {
    const saved = storageGet(THEME_KEY);
    applyTheme(saved === 'light' || saved === 'dark' ? saved : 'dark'); // sombre par défaut
    $('btn-theme').addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      storageSet(THEME_KEY, next);
    });
  }

  /* ========================================================================
     CHARGEMENT DES DONNÉES
     ======================================================================== */
  class DataError extends Error {
    constructor(title, details) {
      super(title);
      this.details = details || '';
    }
  }

  async function loadData() {
    let response;
    try {
      response = await fetch(CONFIG.dataUrl, { cache: 'no-cache' });
    } catch {
      // Page ouverte par double-clic : le navigateur bloque fetch() sur les fichiers locaux.
      if (location.protocol === 'file:') return { data: FALLBACK_DATA, offline: true };
      throw new DataError('Impossible de charger links.json.', 'Vérifie ta connexion et que le fichier est bien à côté de index.html.');
    }
    if (!response.ok) {
      throw new DataError(`links.json est introuvable (erreur ${response.status}).`, 'Vérifie que le fichier est bien à côté de index.html et qu\'il s\'appelle exactement "links.json".');
    }
    const text = await response.text();
    if (!text.trim()) throw new DataError('links.json est vide.', 'Copie le modèle du README dans le fichier pour repartir d\'une base saine.');

    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      throw new DataError(
        'links.json contient une erreur de syntaxe.',
        `Détail : ${err.message}. Causes fréquentes : une virgule en trop après le dernier élément, un guillemet oublié, ou des guillemets “courbes” au lieu de "droits". Tu peux coller le fichier sur jsonlint.com pour trouver la ligne fautive.`
      );
    }
    return { data, offline: false };
  }

  function validate(data) {
    if (!data || typeof data !== 'object' || Array.isArray(data)) {
      throw new DataError('links.json n\'a pas le bon format.', 'Le fichier doit commencer par { et contenir "profile", "links" et "socials".');
    }
    if (!data.profile || typeof data.profile !== 'object') {
      throw new DataError('Il manque la partie "profile" dans links.json.', 'Ajoute un bloc "profile": { "name": "…", "bio": "…" }.');
    }
    if (!Array.isArray(data.links)) {
      throw new DataError('Il manque la liste "links" dans links.json.', 'Ajoute "links": [ … ] (une liste entre crochets, même vide).');
    }
    if (data.socials !== undefined && !Array.isArray(data.socials)) {
      throw new DataError('"socials" doit être une liste entre crochets [ … ].');
    }
    return data;
  }

  /* ========================================================================
     AFFICHAGE
     ======================================================================== */
  function showError(err) {
    const box = $('error');
    box.replaceChildren(
      el('strong', '', `⚠️ ${err.message || 'Une erreur est survenue.'}`),
      el('p', '', err.details || 'Ouvre la console du navigateur (F12) pour plus de détails.')
    );
    box.hidden = false;
  }

  function showOfflineNote() {
    const box = $('offline-note');
    const p = el('p');
    p.append('Tu as ouvert le fichier directement : c\'est la copie de secours de ');
    p.append(el('code', '', 'script.js'));
    p.append(' qui s\'affiche. Pour voir ton ');
    p.append(el('code', '', 'links.json'));
    p.append(', lance ');
    p.append(el('code', '', 'python -m http.server'));
    p.append(' dans le dossier puis ouvre http://localhost:8000.');
    box.replaceChildren(el('strong', '', 'Aperçu local'), p);
    box.hidden = false;
  }

  function applyAccent(theme) {
    const t = theme && typeof theme === 'object' ? theme : {};
    [['accent', t.accent], ['accent2', t.accent2]].forEach(([name, value]) => {
      const rgb = hexToRgb(value);
      if (!rgb) return; // couleur invalide -> on garde celle par défaut
      root.style.setProperty(`--${name}`, value.trim());
      root.style.setProperty(`--${name}-rgb`, rgb);
    });
  }

  /** Remplace l'image d'un <picture> si links.json pointe vers un autre fichier. */
  function swapPicture(img, source, path, fallbackPath) {
    const safe = safeAssetPath(path);
    if (safe && safe !== fallbackPath) {
      if (source) source.remove();
      img.src = safe;
    }
  }

  /** Images du profil (logo, avatar, bannière) : une seule fois au chargement. */
  function renderProfileMedia(p) {
    const name = str(p.name) || 'Mes liens';

    // Logo à la place du nom (image locale). Le nom reste lu par les lecteurs d'écran via alt.
    const logoPath = safeAssetPath(p.logo);
    if (logoPath) {
      const logo = $('name-logo');
      logo.alt = name;
      logo.addEventListener('load', () => {
        logo.hidden = false;
        $('name-text').hidden = true;
      }, { once: true });
      // Si le logo ne charge pas, le nom en texte reste affiché
      logo.src = logoPath;
    }

    // Avatar
    const avatar = $('avatar');
    const customAvatar = safeAssetPath(p.avatar);
    if (customAvatar && customAvatar !== DEFAULT_AVATAR) $('avatar-static').remove();
    swapPicture(avatar, $('avatar-webp'), p.avatar, DEFAULT_AVATAR);
    avatar.addEventListener('error', () => { avatar.src = 'assets/favicon.svg'; }, { once: true });

    // Bannière
    const banner = $('banner');
    swapPicture(banner, $('banner-webp'), p.banner, DEFAULT_BANNER);
    watchBanner(banner);
  }

  /** Textes du profil : rappelé à chaque changement de langue. */
  function renderProfileText(p, animateBio) {
    const name = str(p.name) || 'Mes liens';
    $('name-text').textContent = name;
    $('footer-name').textContent = name;
    $('avatar').alt = t('avatarAlt', { name });
    document.title = `${name} · ${t('titleSuffix')}`;

    $('verified').hidden = p.verified !== true;

    // Le point animé remplace un éventuel emoji rond en début de texte ("🔴 En live" -> "En live")
    const status = tr(p.status).replace(/^[\u{1F534}\u{1F7E0}-\u{1F7E3}\u{1F535}\u26AB\u26AA\u25CF]\uFE0F?\s*/u, '');
    $('status-text').textContent = status;
    $('status').hidden = !status;

    const bio = tr(p.bio);
    $('bio-full').textContent = bio;
    $('bio-ghost').textContent = bio;
    typewriter($('bio-typed'), bio, animateBio);
  }

  /** Bannière chargée -> on prépare la copie floutée. Échec -> dégradé animé de repli. */
  function watchBanner(img) {
    const ok = () => {
      root.classList.add('has-banner');
      if (CONFIG.bannerBlur && !reducedMotion) {
        const blur = $('banner-blur');
        blur.src = img.currentSrc || img.src;
        blur.hidden = false;
      }
    };
    const fail = () => root.classList.add('no-banner');
    if (img.complete && img.getAttribute('src')) {
      img.naturalWidth ? ok() : fail();
    } else {
      img.addEventListener('load', ok, { once: true });
      img.addEventListener('error', fail, { once: true });
    }
  }

  function renderLinks(links) {
    const container = $('links');
    const frag = document.createDocumentFragment();
    let index = 0;
    // Sections : les liens qui se suivent avec le même "section" sont regroupés sous un titre
    let currentSection = null;
    let list = null;

    links.forEach((link, i) => {
      if (!link || typeof link !== 'object' || link.enabled === false) return; // masqué
      const title = tr(link.title);
      const url = safeUrl(link.url);
      if (!title || !url) {
        console.warn(`[links.json] Lien n°${i + 1} ignoré : titre manquant ou URL refusée (seuls https, http et mailto sont acceptés).`, link);
        return;
      }

      const li = el('li', 'links__item');
      li.style.setProperty('--i', index++);

      const a = el('a', 'link card');
      a.href = url;
      if (!url.startsWith('mailto:')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      if (link.highlight === true) a.classList.add('link--highlight');

      const icon = iconFor(link.icon);
      const iconBox = el('span', 'link__icon');
      if (icon.color) iconBox.style.setProperty('--brand', icon.color);
      if (icon.light) iconBox.classList.add('is-light-brand');
      const iconImg = el('img');
      iconImg.src = `assets/icons/${icon.key}.svg`;
      iconImg.alt = '';
      iconImg.width = 22;
      iconImg.height = 22;
      iconBox.append(iconImg);

      const text = el('span', 'link__text');
      text.append(el('span', 'link__title', title));
      const desc = tr(link.description);
      if (desc) text.append(el('span', 'link__desc', desc));
      if (a.target === '_blank') text.append(el('span', 'sr-only', ` ${t('newTab')}`));

      const arrow = el('img', 'link__arrow');
      arrow.src = 'assets/icons/arrow.svg';
      arrow.alt = '';
      arrow.width = 18;
      arrow.height = 18;

      a.append(el('span', 'link__glow'), el('span', 'link__sheen'));
      if (link.highlight === true) a.append(el('span', 'link__border'));
      a.append(iconBox, text, arrow);
      a.dataset.track = title;
      li.append(a);

      const section = tr(link.section);
      if (!list || section !== currentSection) {
        currentSection = section;
        const group = el('div', 'links-group');
        if (section) group.append(el('h2', 'links-heading', section));
        list = el('ul', 'links');
        group.append(list);
        frag.append(group);
      }
      list.append(li);
    });

    container.replaceChildren(frag);
    return index;
  }

  function renderSocials(socials) {
    const list = $('socials');
    const frag = document.createDocumentFragment();
    let index = 0;

    (socials || []).forEach((s, i) => {
      const url = s && safeUrl(s.url);
      if (!url) {
        console.warn(`[links.json] Réseau n°${i + 1} ignoré : URL manquante ou refusée.`, s);
        return;
      }
      const icon = iconFor(s.platform);
      const li = el('li', 'socials__item');
      li.style.setProperty('--i', index++);

      const a = el('a', 'social');
      a.href = url;
      if (!url.startsWith('mailto:')) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      // Pas de texte visible -> aria-label obligatoire pour les lecteurs d'écran
      // "label" optionnel dans links.json pour distinguer deux comptes d'une même plateforme
      const label = tr(s.label) || icon.label;
      a.setAttribute('aria-label', a.target ? `${label} ${t('newTabShort')}` : label);
      a.title = label;
      if (icon.color) a.style.setProperty('--brand', icon.color);
      if (icon.light) a.classList.add('is-light-brand');
      a.dataset.track = label;

      const img = el('img');
      img.src = `assets/icons/${icon.key}.svg`;
      img.alt = '';
      img.width = 22;
      img.height = 22;
      a.append(img);
      li.append(a);
      frag.append(li);
    });

    list.replaceChildren(frag);
    return index;
  }

  /* ========================================================================
     EFFETS
     ======================================================================== */

  /** Bio qui s'écrit lettre par lettre. */
  let typingRun = 0;
  function typewriter(node, text, animate = true) {
    const run = ++typingRun; // un nouvel appel annule l'écriture en cours
    node.classList.remove('is-typing');
    if (!animate || !CONFIG.typewriter || reducedMotion || !text) {
      node.textContent = text;
      return;
    }
    const chars = Array.from(text); // gère correctement les emojis
    let i = 0;
    node.textContent = '';
    node.classList.add('is-typing');
    const step = () => {
      if (run !== typingRun) return;
      i += 1;
      node.textContent = chars.slice(0, i).join('');
      if (i < chars.length) {
        setTimeout(step, CONFIG.typewriterSpeed);
      } else {
        setTimeout(() => node.classList.remove('is-typing'), 1200);
      }
    };
    setTimeout(step, 450);
  }

  /** Lueur qui suit la souris sur les cartes + onde au clic + vibration. */
  function initCardEffects() {
    const list = $('links');

    if (CONFIG.cardGlow && finePointer && !reducedMotion) {
      let frame = 0;
      let last = null;
      list.addEventListener('pointermove', (e) => {
        last = e;
        if (frame) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          const link = last.target.closest('.link');
          if (!link) return;
          const r = link.getBoundingClientRect();
          const glow = link.querySelector('.link__glow');
          glow.style.transform = `translate3d(${last.clientX - r.left}px, ${last.clientY - r.top}px, 0)`;
        });
      });
    }

    if (CONFIG.ripple && !reducedMotion) {
      list.addEventListener('pointerdown', (e) => {
        const link = e.target.closest('.link');
        if (!link) return;
        const r = link.getBoundingClientRect();
        const ripple = el('span', 'ripple');
        ripple.style.left = `${e.clientX - r.left}px`;
        ripple.style.top = `${e.clientY - r.top}px`;
        link.append(ripple);
        ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
        if (CONFIG.vibrate && e.pointerType === 'touch' && typeof navigator.vibrate === 'function') {
          navigator.vibrate(12);
        }
      });
    }
  }

  /** Parallaxe au défilement + flou progressif + inclinaison du téléphone. */
  function initBackgroundMotion() {
    if (reducedMotion) return;
    const sharp = document.querySelector('.bg__layer--sharp');
    const blur = document.querySelector('.bg__layer--blur');
    const useParallax = CONFIG.parallax;
    const useBlur = CONFIG.bannerBlur;
    let tiltX = 0, tiltY = 0, targetX = 0, targetY = 0;
    let frame = 0;

    const render = () => {
      frame = 0;
      const vh = window.innerHeight;
      const y = window.scrollY;
      const shift = useParallax ? -Math.min(y * 0.2, vh * 0.17) : 0;

      // lissage de l'inclinaison
      tiltX += (targetX - tiltX) * 0.1;
      tiltY += (targetY - tiltY) * 0.1;
      const moving = Math.abs(targetX - tiltX) > 0.05 || Math.abs(targetY - tiltY) > 0.05;

      const transform = `translate3d(${tiltX.toFixed(2)}px, ${(shift + tiltY).toFixed(2)}px, 0) scale(1.06)`;
      sharp.style.transform = transform;
      blur.style.transform = transform;
      if (useBlur) blur.style.opacity = Math.min(1, y / (vh * 0.6)).toFixed(3);

      if (moving) request();
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(render); };

    if (useParallax || useBlur) {
      window.addEventListener('scroll', request, { passive: true });
      window.addEventListener('resize', request, { passive: true });
    }

    // Inclinaison : Android uniquement (iOS demande une autorisation -> on laisse tomber)
    const needsPermission = typeof window.DeviceOrientationEvent !== 'undefined'
      && typeof window.DeviceOrientationEvent.requestPermission === 'function';
    if (CONFIG.tilt && isTouch && 'DeviceOrientationEvent' in window && !needsPermission) {
      let baseBeta = null;
      window.addEventListener('deviceorientation', (e) => {
        if (e.beta === null || e.gamma === null) return;
        if (baseBeta === null) baseBeta = e.beta;
        const clamp = (v) => Math.max(-30, Math.min(30, v)) / 30;
        targetX = clamp(e.gamma) * 14;
        targetY = clamp(e.beta - baseBeta) * 14;
        request();
      }, { passive: true });
    }
    request();
  }

  /** Halo doux qui suit la souris (ordi uniquement). */
  function initCursorGlow() {
    const glow = $('cursor-glow');
    if (!CONFIG.cursorGlow || !finePointer || reducedMotion) {
      glow.remove();
      return;
    }
    let x = window.innerWidth / 2, y = window.innerHeight / 3, tx = x, ty = y, frame = 0;
    const loop = () => {
      x += (tx - x) * 0.15;
      y += (ty - y) * 0.15;
      glow.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX;
      ty = e.clientY;
      glow.classList.add('is-active');
      if (!frame) frame = requestAnimationFrame(loop);
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => glow.classList.remove('is-active'));
  }

  /** Petites particules flottantes (canvas). En pause quand l'onglet est caché. */
  function initParticles() {
    const canvas = $('particles');
    if (!CONFIG.particles || reducedMotion || !canvas.getContext) {
      canvas.remove();
      return;
    }
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const count = isTouch ? CONFIG.particlesCountMobile : CONFIG.particlesCount;
    const styles = getComputedStyle(root);
    const colors = [styles.getPropertyValue('--accent-rgb'), styles.getPropertyValue('--accent2-rgb'), '255 255 255']
      .map((c) => c.trim().split(/\s+/).join(','));
    let w = 0, h = 0, frame = 0, last = 0;
    let slowFrames = 0, measured = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    const rand = (a, b) => a + Math.random() * (b - a);
    const particles = Array.from({ length: count }, () => ({
      x: rand(0, w),
      y: rand(0, h),
      r: rand(1, 3.2),
      vy: rand(-0.25, -0.06),       // montent doucement
      sway: rand(0.2, 0.6),
      phase: rand(0, Math.PI * 2),
      alpha: rand(0.15, 0.5),
      color: colors[Math.floor(Math.random() * colors.length)],
    }));

    const draw = (t) => {
      frame = requestAnimationFrame(draw);
      const dt = last ? Math.min(t - last, 50) : 16;
      last = t;

      // Si l'appareil rame (moyenne > 28 ms par image sur ~2 s), on coupe les particules.
      if (CONFIG.autoDisableIfSlow && measured < 120) {
        measured += 1;
        if (dt > 28) slowFrames += 1;
        if (measured === 120 && slowFrames > 60) {
          cancelAnimationFrame(frame);
          canvas.remove();
          console.info('[effets] Particules désactivées : appareil trop lent.');
          return;
        }
      }

      ctx.clearRect(0, 0, w, h);
      // AUDIO.level / AUDIO.bass : énergie de la musique (0 si le mix ne joue pas)
      const k = (dt / 16) * (1 + AUDIO.level * 5);
      for (const p of particles) {
        p.y += p.vy * k;
        p.phase += 0.01 * k;
        const x = p.x + Math.sin(p.phase) * 12 * p.sway;
        if (p.y < -10) { p.y = h + 10; p.x = rand(0, w); }
        ctx.beginPath();
        ctx.arc(x, p.y, p.r * (1 + AUDIO.bass * 1.2), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${Math.min(1, p.alpha + AUDIO.bass * 0.4)})`;
        ctx.fill();
      }
    };

    const start = () => { if (!frame) { last = 0; frame = requestAnimationFrame(draw); } };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
  }

  /* ========================================================================
     BONUS : partager, QR code, statistiques
     ======================================================================== */

  /** URL publique de la page (pour le partage et le QR code). */
  function pageUrl() {
    if (safeUrl(CONFIG.siteUrl)) return safeUrl(CONFIG.siteUrl);
    if (location.protocol === 'http:' || location.protocol === 'https:') return location.href.split('#')[0];
    const canonical = document.querySelector('link[rel="canonical"]');
    return canonical ? canonical.href : location.href;
  }

  let toastTimer = 0;
  function toast(message) {
    const t = $('toast');
    t.textContent = message;
    t.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-visible'), 2200);
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Repli pour les anciens navigateurs / contextes non sécurisés
      const area = el('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.className = 'sr-only';
      document.body.append(area);
      area.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch { ok = false; }
      area.remove();
      return ok;
    }
  }

  function initShare() {
    $('btn-share').addEventListener('click', async () => {
      const url = pageUrl();
      // Feuille de partage native sur mobile
      if (isTouch && typeof navigator.share === 'function') {
        try {
          await navigator.share({ title: document.title, url });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return; // l'utilisateur a annulé
        }
      }
      toast((await copyText(url)) ? t('copied') : t('copyFail'));
    });
  }

  function initQr() {
    const dialog = $('qr-dialog');
    const canvas = $('qr-canvas');

    $('btn-qr').addEventListener('click', () => {
      const url = pageUrl();
      try {
        drawQr(canvas, url);
        $('qr-download').href = canvas.toDataURL('image/png');
        $('qr-download').hidden = false;
      } catch (err) {
        console.warn(err);
        $('qr-download').hidden = true;
      }
      $('qr-url').textContent = url;
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
    $('qr-close').addEventListener('click', () => dialog.close());
    // Clic en dehors de la fenêtre -> fermeture
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  }

  function drawQr(canvas, text) {
    const qr = QR.encode(text);
    const quiet = 4; // marge blanche obligatoire autour du QR
    const scale = Math.max(2, Math.floor(264 / (qr.size + quiet * 2)));
    const px = (qr.size + quiet * 2) * scale;
    canvas.width = px;
    canvas.height = px;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, px, px);
    ctx.fillStyle = '#0e0c1c';
    for (let y = 0; y < qr.size; y++) {
      for (let x = 0; x < qr.size; x++) {
        if (qr.isDark(x, y)) ctx.fillRect((x + quiet) * scale, (y + quiet) * scale, scale, scale);
      }
    }
  }

  /**
   * STATISTIQUES (désactivées par défaut).
   * Pour brancher Plausible ou Umami : voir la section "Statistiques" du README.
   */
  function trackClick(label, url) {
    if (!CONFIG.analytics.enabled) return;
    // --- Plausible ---
    // if (typeof window.plausible === 'function') window.plausible('Clic lien', { props: { lien: label } });
    // --- Umami ---
    // if (window.umami && typeof window.umami.track === 'function') window.umami.track('clic-lien', { lien: label, url });
    void label; void url;
  }

  function initTracking() {
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[data-track]');
      if (a) trackClick(a.dataset.track, a.href);
    });
  }

  /* ========================================================================
     QR CODE — encodeur natif (octets, correction d'erreur niveau M, versions 1 à 20)
     Basé sur la norme ISO/IEC 18004. Pas besoin d'y toucher.
     ======================================================================== */
  const QR = (() => {
    // Index = version. Niveau de correction M.
    const ECC_PER_BLOCK = [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26];
    const NUM_BLOCKS = [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16];
    const MASKS = [
      (x, y) => (x + y) % 2 === 0,
      (x, y) => y % 2 === 0,
      (x) => x % 3 === 0,
      (x, y) => (x + y) % 3 === 0,
      (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0,
      (x, y) => ((x * y) % 2) + ((x * y) % 3) === 0,
      (x, y) => (((x * y) % 2) + ((x * y) % 3)) % 2 === 0,
      (x, y) => (((x + y) % 2) + ((x * y) % 3)) % 2 === 0,
    ];

    const rawModules = (v) => {
      let r = (16 * v + 128) * v + 64;
      if (v >= 2) {
        const n = Math.floor(v / 7) + 2;
        r -= (25 * n - 10) * n - 55;
        if (v >= 7) r -= 36;
      }
      return r;
    };
    const dataCodewords = (v) => Math.floor(rawModules(v) / 8) - ECC_PER_BLOCK[v] * NUM_BLOCKS[v];

    const gfMul = (x, y) => {
      let z = 0;
      for (let i = 7; i >= 0; i--) {
        z = (z << 1) ^ ((z >>> 7) * 0x11d);
        z ^= ((y >>> i) & 1) * x;
      }
      return z;
    };
    const rsDivisor = (degree) => {
      const r = new Array(degree).fill(0);
      r[degree - 1] = 1;
      let root = 1;
      for (let i = 0; i < degree; i++) {
        for (let j = 0; j < degree; j++) {
          r[j] = gfMul(r[j], root);
          if (j + 1 < degree) r[j] ^= r[j + 1];
        }
        root = gfMul(root, 0x02);
      }
      return r;
    };
    const rsRemainder = (data, divisor) => {
      const r = divisor.map(() => 0);
      for (const b of data) {
        const factor = b ^ r.shift();
        r.push(0);
        divisor.forEach((c, i) => { r[i] ^= gfMul(c, factor); });
      }
      return r;
    };
    const alignmentPositions = (v, size) => {
      if (v === 1) return [];
      const n = Math.floor(v / 7) + 2;
      const step = Math.ceil((v * 4 + 4) / (n * 2 - 2)) * 2;
      const result = [6];
      for (let pos = size - 7; result.length < n; pos -= step) result.splice(1, 0, pos);
      return result;
    };

    function encode(text) {
      const bytes = Array.from(new TextEncoder().encode(text));

      // 1. Choix de la plus petite version qui contient le texte
      let v = 1;
      while (v <= 20 && 4 + (v < 10 ? 8 : 16) + bytes.length * 8 > dataCodewords(v) * 8) v++;
      if (v > 20) throw new Error('Adresse trop longue pour le QR code.');

      // 2. Flux de bits : mode octet + longueur + données + bourrage
      const bits = [];
      const push = (val, len) => { for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1); };
      push(0b0100, 4);
      push(bytes.length, v < 10 ? 8 : 16);
      bytes.forEach((b) => push(b, 8));
      const capacity = dataCodewords(v) * 8;
      push(0, Math.min(4, capacity - bits.length));
      push(0, (8 - (bits.length % 8)) % 8);
      for (let pad = 0xec; bits.length < capacity; pad ^= 0xec ^ 0x11) push(pad, 8);
      const data = [];
      for (let i = 0; i < bits.length; i += 8) {
        let b = 0;
        for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
        data.push(b);
      }

      // 3. Découpage en blocs + correction d'erreur Reed-Solomon + entrelacement
      const numBlocks = NUM_BLOCKS[v];
      const eccLen = ECC_PER_BLOCK[v];
      const rawCodewords = Math.floor(rawModules(v) / 8);
      const numShort = numBlocks - (rawCodewords % numBlocks);
      const shortLen = Math.floor(rawCodewords / numBlocks);
      const divisor = rsDivisor(eccLen);
      const blocks = [];
      for (let i = 0, k = 0; i < numBlocks; i++) {
        const dat = data.slice(k, k + shortLen - eccLen + (i < numShort ? 0 : 1));
        k += dat.length;
        const ecc = rsRemainder(dat, divisor);
        if (i < numShort) dat.push(0);
        blocks.push(dat.concat(ecc));
      }
      const codewords = [];
      for (let i = 0; i < blocks[0].length; i++) {
        blocks.forEach((block, j) => {
          if (i !== shortLen - eccLen || j >= numShort) codewords.push(block[i]);
        });
      }

      // 4. Matrice : motifs fixes puis données
      const size = v * 4 + 17;
      const mod = Array.from({ length: size }, () => new Array(size).fill(false));
      const fn = Array.from({ length: size }, () => new Array(size).fill(false));
      const set = (x, y, dark) => { mod[y][x] = dark; fn[y][x] = true; };

      for (let i = 0; i < size; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
      [[3, 3], [size - 4, 3], [3, size - 4]].forEach(([cx, cy]) => {
        for (let dy = -4; dy <= 4; dy++) {
          for (let dx = -4; dx <= 4; dx++) {
            const d = Math.max(Math.abs(dx), Math.abs(dy));
            const x = cx + dx, y = cy + dy;
            if (x >= 0 && x < size && y >= 0 && y < size) set(x, y, d !== 2 && d !== 4);
          }
        }
      });
      const al = alignmentPositions(v, size);
      for (let i = 0; i < al.length; i++) {
        for (let j = 0; j < al.length; j++) {
          if ((i === 0 && j === 0) || (i === 0 && j === al.length - 1) || (i === al.length - 1 && j === 0)) continue;
          for (let dy = -2; dy <= 2; dy++) {
            for (let dx = -2; dx <= 2; dx++) set(al[i] + dx, al[j] + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
          }
        }
      }

      const drawFormat = (mask) => {
        const d = (0b00 << 3) | mask; // 00 = niveau M
        let r = d;
        for (let i = 0; i < 10; i++) r = (r << 1) ^ ((r >>> 9) * 0x537);
        const b = ((d << 10) | r) ^ 0x5412;
        const bit = (i) => ((b >>> i) & 1) === 1;
        for (let i = 0; i <= 5; i++) set(8, i, bit(i));
        set(8, 7, bit(6));
        set(8, 8, bit(7));
        set(7, 8, bit(8));
        for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
        for (let i = 0; i < 8; i++) set(size - 1 - i, 8, bit(i));
        for (let i = 8; i < 15; i++) set(8, size - 15 + i, bit(i));
        set(8, size - 8, true);
      };
      drawFormat(0); // réserve les zones de format

      if (v >= 7) {
        let r = v;
        for (let i = 0; i < 12; i++) r = (r << 1) ^ ((r >>> 11) * 0x1f25);
        const b = (v << 12) | r;
        for (let i = 0; i < 18; i++) {
          const dark = ((b >>> i) & 1) === 1;
          const a = size - 11 + (i % 3), c = Math.floor(i / 3);
          set(a, c, dark);
          set(c, a, dark);
        }
      }

      let bitIndex = 0;
      for (let right = size - 1; right >= 1; right -= 2) {
        if (right === 6) right = 5;
        for (let vert = 0; vert < size; vert++) {
          for (let j = 0; j < 2; j++) {
            const x = right - j;
            const upward = ((right + 1) & 2) === 0;
            const y = upward ? size - 1 - vert : vert;
            if (!fn[y][x] && bitIndex < codewords.length * 8) {
              mod[y][x] = ((codewords[bitIndex >>> 3] >>> (7 - (bitIndex & 7))) & 1) === 1;
              bitIndex++;
            }
          }
        }
      }

      // 5. Choix du masque le plus lisible
      const applyMask = (m) => {
        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) if (!fn[y][x] && MASKS[m](x, y)) mod[y][x] = !mod[y][x];
        }
      };
      const penalty = () => {
        let score = 0, dark = 0;
        for (let pass = 0; pass < 2; pass++) {
          for (let a = 0; a < size; a++) {
            let run = 1;
            for (let b = 1; b <= size; b++) {
              const cur = b < size ? (pass ? mod[b][a] : mod[a][b]) : null;
              const prev = pass ? mod[b - 1][a] : mod[a][b - 1];
              if (cur === prev) run++;
              else { if (run >= 5) score += run - 2; run = 1; }
            }
          }
        }
        for (let y = 0; y < size; y++) {
          for (let x = 0; x < size; x++) {
            if (mod[y][x]) dark++;
            if (x < size - 1 && y < size - 1) {
              const c = mod[y][x];
              if (c === mod[y][x + 1] && c === mod[y + 1][x] && c === mod[y + 1][x + 1]) score += 3;
            }
          }
        }
        const total = size * size;
        score += (Math.ceil(Math.abs(dark * 20 - total * 10) / total) - 1) * 10;
        return score;
      };
      let best = 0, bestScore = Infinity;
      for (let m = 0; m < 8; m++) {
        applyMask(m);
        drawFormat(m);
        const s = penalty();
        if (s < bestScore) { best = m; bestScore = s; }
        applyMask(m); // annule
      }
      applyMask(best);
      drawFormat(best);

      return { size, isDark: (x, y) => mod[y][x] };
    }

    return { encode };
  })(); // fin QR

  /* ========================================================================
     MIX DJ VIDÉO — tes prods enchaînées comme un DJ, leur clip en fond d'écran
     ------------------------------------------------------------------------
     - le SON (Web Audio) est le "maître" : la vidéo de chaque prod suit le son ;
     - chaque prod garde son tempo ; si deux prods ont des tempos proches (± 3 %),
       la suivante est calée sur la précédente et on fait un vrai mix long ;
     - les transitions tombent sur les mesures et le style dépend des prods :
         tempos proches + tonalités compatibles -> long mix avec "bass swap" ;
         tempos proches                         -> balayage de filtre ;
         tempos éloignés                        -> sortie en écho, "tape stop"
                                                   ou filtre + drop sur le "1" ;
     - la vidéo change en même temps que le son (fondu pendant les mix longs,
       coupe nette + éclair sur les drops).
     Les extraits se préparent avec tools/prepare-music.py (voir README).
     ======================================================================== */
  const AUDIO = { bass: 0, level: 0 }; // énergie de la musique, lue par les effets visuels

  // Roue de Camelot (tonalités mineures) : voisins = enchaînement harmonieux
  const CAMELOT = {
    'Am': 8, 'Em': 9, 'Bm': 10, 'F#m': 11, 'Gbm': 11, 'C#m': 12, 'Dbm': 12, 'G#m': 1, 'Abm': 1,
    'D#m': 2, 'Ebm': 2, 'A#m': 3, 'Bbm': 3, 'Fm': 4, 'Cm': 5, 'Gm': 6, 'Dm': 7,
    // majeures (B majeur = 1B, relatif de G#m)
    'C': 8, 'G': 9, 'D': 10, 'A': 11, 'E': 12, 'B': 1, 'F#': 2, 'Gb': 2, 'Db': 3, 'C#': 3, 'Ab': 4, 'Eb': 5, 'Bb': 6, 'F': 7,
  };
  function keysMatch(a, b) {
    const x = CAMELOT[a], y = CAMELOT[b];
    if (!x || !y) return null; // inconnu
    const d = Math.abs(x - y);
    return d === 0 || d === 1 || d === 11;
  }

  function initMix(music) {
    const player = $('player');
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const tracks = (music && music.enabled !== false && Array.isArray(music.tracks) ? music.tracks : [])
      .filter((tk) => tk && safeMediaPath(tk.file) && Number(tk.bpm) > 0 && Number(tk.bars) >= 4)
      .map((tk) => ({
        title: str(tk.title) || 'Beat',
        file: safeMediaPath(tk.file),
        video: safeMediaPath(tk.video),
        poster: safeAssetPath(tk.poster),
        bpm: Number(tk.bpm),
        key: str(tk.key),
        bars: Number(tk.bars),
        exact: tk.exact !== false, // false = grille estimée (pas de WAV) -> pas de mix long calé
      }));
    if (!CONFIG.music || !AudioCtx || !tracks.length) return null;

    const X = Math.max(4, Math.min(16, Number(music.transitionBars) || 8)); // durée d'un mix long (mesures)
    const artist = str(music.artist);
    const visuals = CONFIG.musicVisuals && !reducedMotion;
    // Vidéos : coupées si "réduire les animations" ou "économiseur de données" -> image fixe à la place
    const saveData = !!(navigator.connection && navigator.connection.saveData);
    const useVideo = CONFIG.musicVideo !== false && !reducedMotion && !saveData;

    let ctx = null, out = null, analyser = null, echoIn = null, echoDelay = null;
    let decks = [];          // platines en cours (2 max pendant une transition)
    let events = [];         // actions visuelles programmées { at, fn } (temps audio)
    let current = 0;         // index de la prod affichée
    let planned = null;      // prochaine transition en préparation
    let state = 'idle';      // idle | loading | playing | paused
    let skipWanted = false;  // clic sur "suivante" pendant une transition -> fait juste après
    let frame = 0;
    const cache = new Map();
    const screen = document.querySelector('.bg__videos');

    player.hidden = false;
    root.classList.add('has-player');

    /* ---------- Chaîne audio ---------- */
    function setupAudio() {
      // iPhone : joue même si le bouton "silencieux" est activé
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch { /* ignore */ }
      ctx = new AudioCtx({ latencyHint: 'playback' });
      const comp = ctx.createDynamicsCompressor(); // limiteur doux : pas de saturation pendant les mix
      comp.threshold.value = -6;
      comp.knee.value = 6;
      comp.ratio.value = 8;
      comp.attack.value = 0.003;
      comp.release.value = 0.2;
      out = ctx.createGain();
      out.gain.value = 0.9;
      analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      analyser.smoothingTimeConstant = 0.6;
      out.connect(comp).connect(analyser).connect(ctx.destination);

      // Bus d'écho (delay d'un temps + réinjection filtrée) pour les sorties en écho
      echoIn = ctx.createGain();
      echoDelay = ctx.createDelay(2);
      echoDelay.delayTime.value = 0.43;
      const fb = ctx.createGain();
      fb.gain.value = 0.55;
      const tone = ctx.createBiquadFilter();
      tone.type = 'highpass';
      tone.frequency.value = 350;
      echoIn.connect(echoDelay).connect(tone).connect(fb).connect(echoDelay);
      tone.connect(out);
    }

    function load(i) {
      if (!cache.has(i)) {
        const job = fetch(tracks[i].file)
          .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.arrayBuffer(); })
          .then((buf) => new Promise((res, rej) => ctx.decodeAudioData(buf, res, rej)));
        job.catch(() => cache.delete(i));
        cache.set(i, job);
      }
      // on ne garde en mémoire que la prod en cours et les deux suivantes
      for (const k of cache.keys()) {
        const ahead = (k - current + tracks.length) % tracks.length;
        if (ahead > 2) cache.delete(k);
      }
      return cache.get(i);
    }

    /* ---------- Écran vidéo ---------- */
    function makeScreen(tk) {
      let node;
      if (useVideo && tk.video) {
        node = document.createElement('video');
        node.muted = true;            // le son vient du mix, pas de la vidéo
        node.defaultMuted = true;
        node.playsInline = true;
        node.setAttribute('playsinline', '');
        node.setAttribute('muted', '');
        node.loop = true;
        node.preload = 'auto';
        node.disablePictureInPicture = true;
        if (tk.poster) node.poster = tk.poster;
        node.src = tk.video;
      } else if (tk.poster) {
        node = document.createElement('img');
        node.alt = '';
        node.decoding = 'async';
        node.src = tk.poster;
      } else {
        return null;
      }
      node.className = 'bg__video';
      node.setAttribute('aria-hidden', 'true');
      screen.append(node);
      return node;
    }
    function showScreen(d, seconds) {
      if (!d.screen) return;
      d.screen.style.transitionDuration = `${Math.max(0, seconds).toFixed(2)}s`;
      d.screen.classList.add('is-on');
      root.classList.add('is-mixing');
    }
    function hideScreen(d, seconds) {
      if (!d.screen) return;
      d.screen.style.transitionDuration = `${Math.max(0, seconds).toFixed(2)}s`;
      d.screen.classList.remove('is-on');
    }
    function dropScreen(d) {
      if (!d.screen) return;
      const node = d.screen;
      d.screen = null;
      if (node.tagName === 'VIDEO') { node.pause(); node.removeAttribute('src'); node.load(); }
      node.remove();
    }

    /** Position (s) dans l'extrait qu'on ENTEND en ce moment pour la platine d. */
    function heardPos(d, now) {
      const lat = ctx.outputLatency || ctx.baseLatency || 0;
      const t = Math.max(0, now - lat - d.start) * d.rate;
      return t % d.dur;
    }

    /** La vidéo suit le son : petites corrections de vitesse, ou saut si l'écart est grand. */
    function syncVideo(d, now) {
      const v = d.screen;
      if (!v || v.tagName !== 'VIDEO') return;
      if (now < d.start || d.frozen) { if (!v.paused && d.frozen) v.pause(); return; }
      if (state !== 'playing') { if (!v.paused) v.pause(); return; }
      if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
      if (v.readyState < 2) return;
      const want = heardPos(d, now);
      let diff = v.currentTime - want;
      if (diff > d.dur / 2) diff -= d.dur;      // boucle : on prend l'écart le plus court
      if (diff < -d.dur / 2) diff += d.dur;
      if (Math.abs(diff) > 0.25) {
        v.currentTime = want;
        v.playbackRate = d.rate;
      } else {
        v.playbackRate = Math.max(0.5, Math.min(2, d.rate * (1 - Math.max(-0.08, Math.min(0.08, diff * 0.6)))));
      }
    }

    /** Une "platine" : son (source -> EQ basses -> passe-haut -> passe-bas -> volume + envoi écho) + vidéo. */
    function deck(i, buffer, when, rate) {
      const tk = tracks[i];
      const dur = (tk.bars * 240) / tk.bpm;       // durée de l'extrait à vitesse normale
      // Certains navigateurs ne retirent pas le silence d'encodage MP3 (1105 échantillons)
      const pad = buffer.duration - dur > 0.015 ? 1105 / 44100 : 0;
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.playbackRate.value = rate;
      src.loop = true;                             // l'extrait boucle proprement (nombre entier de mesures)
      src.loopStart = pad;
      src.loopEnd = pad + dur;
      const low = ctx.createBiquadFilter();
      low.type = 'lowshelf';
      low.frequency.value = 180;
      low.gain.value = 0;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 10;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 22000;
      const gain = ctx.createGain();
      gain.gain.value = 0;
      const send = ctx.createGain();
      send.gain.value = 0;
      src.connect(low).connect(hp).connect(lp).connect(gain).connect(out);
      lp.connect(send).connect(echoIn);
      src.start(when, pad);
      const bar = 240 / (tk.bpm * rate);             // durée réelle d'une mesure
      const d = { i, src, low, hp, lp, gain, send, rate, dur, bar, start: when, len: tk.bars * bar, screen: makeScreen(tk) };
      decks.push(d);
      src.onended = () => {
        decks = decks.filter((x) => x !== d);
        dropScreen(d);
      };
      return d;
    }
    const bpmOf = (d) => tracks[d.i].bpm * d.rate;

    /** Moment "naturel" de la prochaine transition pour la platine d. */
    function naturalTime(d, style) {
      const offset = style === 'blend' ? d.len - X * d.bar : d.len; // un mix long commence X mesures avant la fin
      let at = d.start + offset;
      const minAt = ctx.currentTime + 0.4;
      // si on l'a ratée (chargement lent), on prend la phrase de 8 mesures suivante (l'extrait boucle)
      while (at < minAt) at += 8 * d.bar;
      return at;
    }

    /** Choisit la transition selon le tempo et la tonalité des deux prods. */
    function chooseStyle(A, i) {
      // mix calé seulement si les deux grilles sont sûres et les tempos proches
      const close = tracks[A.i].exact && tracks[i].exact && Math.abs(bpmOf(A) / tracks[i].bpm - 1) <= 0.03;
      const keys = keysMatch(tracks[A.i].key, tracks[i].key);
      const r = Math.random();
      if (close && keys !== false) return r < 0.75 ? 'blend' : 'filter';
      if (close) return r < 0.5 ? 'filter' : 'echo';
      return r < 0.4 ? 'echo' : r < 0.7 ? 'stop' : 'sweep';
    }

    /** Programme la transition de la platine A vers la prod i (B) au temps T. */
    function transition(A, i, buffer, T, style) {
      const matched = style === 'blend' || style === 'filter';
      const B = deck(i, buffer, T, matched ? bpmOf(A) / tracks[i].bpm : 1); // calage du tempo si mix
      const g = B.gain.gain;
      const at = (time, fn) => events.push({ at: time, fn });
      const BAR = A.bar, BEAT = A.bar / 4;

      if (style === 'blend') {
        // B monte sans basses, "bass swap" au milieu, A part dans un passe-haut
        const mid = T + (X / 2) * BAR;
        const end = T + X * BAR;
        g.setValueAtTime(0, T);
        g.linearRampToValueAtTime(1, mid);
        B.low.gain.setValueAtTime(-30, T);
        B.low.gain.setTargetAtTime(0, mid, 0.02);
        A.low.gain.setTargetAtTime(-30, mid, 0.02);
        A.hp.frequency.setValueAtTime(10, mid);
        A.hp.frequency.exponentialRampToValueAtTime(900, end);
        A.gain.gain.setValueAtTime(1, end - 2 * BAR);
        A.gain.gain.linearRampToValueAtTime(0, end);
        A.src.stop(end + 0.1);
        // vidéo : fondu enchaîné, la nouvelle prod prend l'écran au "bass swap"
        at(T, () => showScreen(B, mid - T));
        at(mid, () => { hideScreen(A, BAR); current = i; showTitle(); });
      } else if (style === 'filter') {
        // A s'efface dans un passe-haut pendant que B s'ouvre depuis un passe-bas
        const Y = Math.max(2, X / 2);
        const end = T + Y * BAR;
        A.hp.frequency.setValueAtTime(10, T);
        A.hp.frequency.exponentialRampToValueAtTime(3000, end);
        A.gain.gain.setValueAtTime(1, end - BAR);
        A.gain.gain.linearRampToValueAtTime(0, end);
        A.src.stop(end + 0.1);
        B.lp.frequency.setValueAtTime(300, T);
        B.lp.frequency.exponentialRampToValueAtTime(22000, end);
        g.setValueAtTime(0, T);
        g.linearRampToValueAtTime(1, T + BAR);
        at(T, () => showScreen(B, (Y / 2) * BAR));
        at(T + (Y / 2) * BAR, () => { hideScreen(A, BAR); current = i; showTitle(); });
      } else {
        if (style === 'echo') {
          // Écho : le dernier temps de A part en écho, coupure nette, B tombe pile sur le "1"
          echoDelay.delayTime.setValueAtTime(Math.min(1.9, BEAT), T - BEAT - 0.05);
          A.send.gain.setValueAtTime(1, T - BEAT);
          A.send.gain.setValueAtTime(0, T);
        } else if (style === 'stop') {
          // "Tape stop" : A ralentit jusqu'à l'arrêt sur le dernier temps, puis drop de B
          A.src.playbackRate.setValueAtTime(A.rate, T - BEAT * 2);
          A.src.playbackRate.exponentialRampToValueAtTime(0.08, T);
          A.lp.frequency.setValueAtTime(22000, T - BEAT * 2);
          A.lp.frequency.exponentialRampToValueAtTime(400, T);
          at(T - BEAT * 2, () => { A.frozen = true; if (A.screen && A.screen.tagName === 'VIDEO') A.screen.playbackRate = 0.25; });
        } else {
          // Balayage : A part dans un passe-haut sur 2 mesures, B tombe sur le "1"
          A.hp.frequency.setValueAtTime(10, T - 2 * BAR);
          A.hp.frequency.exponentialRampToValueAtTime(2500, T);
          A.send.gain.setValueAtTime(0.6, T - BEAT);
          A.send.gain.setValueAtTime(0, T);
          echoDelay.delayTime.setValueAtTime(Math.min(1.9, BEAT / 2), T - BEAT - 0.05);
        }
        A.gain.gain.setValueAtTime(1, T - 0.01);
        A.gain.gain.linearRampToValueAtTime(0, T);
        A.src.stop(T + 0.05);
        g.setValueAtTime(1, T);
        // vidéo : coupe nette pile sur le drop
        at(T, () => { showScreen(B, 0.05); current = i; showTitle(); });
        at(T + 0.3, () => hideScreen(A, 0.2));
      }
      return B;
    }

    /** Prépare la transition suivante depuis la platine "maître" (la dernière lancée). */
    async function planNext(forceNow) {
      const A = decks[decks.length - 1];
      if (!A) return;
      const i = (A.i + 1) % tracks.length;
      const token = {};
      planned = token;
      let buffer;
      try {
        buffer = await load(i);
      } catch (err) {
        console.warn('[mix] prod illisible :', tracks[i].file, err);
        if (planned === token) planned = null;
        return;
      }
      if (planned !== token || state === 'idle') return;
      let style = chooseStyle(A, i);
      let T;
      if (forceNow) {
        // bouton "suivante" : écho sur la prochaine mesure
        style = 'echo';
        T = A.start + Math.ceil((ctx.currentTime + 0.5 - A.start) / A.bar) * A.bar;
      } else {
        T = naturalTime(A, style);
      }
      transition(A, i, buffer, T, style);
      planned = null;
      load((i + 1) % tracks.length).catch(() => {}); // pré-chargement du son
    }

    /** Boucle de contrôle : programme les transitions à l'avance. */
    function tick() {
      if (state !== 'playing' || !ctx) return;
      const now = ctx.currentTime;
      const A = decks[decks.length - 1];
      if (skipWanted && decks.length === 1 && A && A.start <= now) {
        skipWanted = false;
        planNext(true);
        return;
      }
      if (A && !planned && decks.length === 1) {
        const lead = naturalTime(A, 'blend') - now;
        if (lead < 14) planNext(false); // ~14 s d'avance : le temps de charger le son et la vidéo
      }
    }
    setInterval(tick, 250);

    /** Boucle d'image : actions visuelles programmées + synchro des vidéos sur le son. */
    function runEvents(now) {
      if (!events.length) return;
      const due = events.filter((e) => e.at <= now + 0.02);
      if (!due.length) return;
      events = events.filter((e) => e.at > now + 0.02);
      due.sort((a, b) => a.at - b.at).forEach((e) => e.fn());
    }

    /* ---------- Visuels qui réagissent à la musique ---------- */
    const pulse = document.querySelector('.bg__pulse');
    const flash = document.querySelector('.bg__flash');
    const avatarBox = document.querySelector('.avatar');
    const spectrum = $('spectrum');
    const sctx = visuals && spectrum.getContext ? spectrum.getContext('2d') : null;
    let bins = null, avgBass = 0, lastSync = 0;
    if (!visuals) spectrum.remove();

    function resizeSpectrum() {
      if (!sctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      spectrum.width = Math.round(window.innerWidth * dpr);
      spectrum.height = Math.round(spectrum.clientHeight * dpr);
    }
    window.addEventListener('resize', resizeSpectrum, { passive: true });

    function draw(ts) {
      frame = 0;
      if (!analyser) return;
      const active = state === 'playing';
      if (active) {
        const now = ctx.currentTime;
        runEvents(now);
        if (!ts || ts - lastSync > 120) { // ~8 fois par seconde suffit
          lastSync = ts || 0;
          decks.forEach((d) => syncVideo(d, now));
        }
      }
      bins = bins || new Uint8Array(analyser.frequencyBinCount);
      analyser.getByteFrequencyData(bins);
      let bass = 0;
      for (let b = 1; b < 7; b++) bass += bins[b];
      bass /= 6 * 255;
      let level = 0;
      for (let b = 0; b < 160; b++) level += bins[b];
      level /= 160 * 255;
      AUDIO.bass = active ? Math.max(bass, AUDIO.bass * 0.86) : AUDIO.bass * 0.9;
      AUDIO.level = active ? Math.max(level, AUDIO.level * 0.9) : AUDIO.level * 0.9;
      avgBass = avgBass * 0.95 + bass * 0.05;
      const kick = Math.max(0, Math.min(1, (bass - avgBass) * 4));

      if (visuals) {
        const b = AUDIO.bass;
        pulse.style.transform = `scale(${(1 + b * b * 0.05).toFixed(4)})`;
        flash.style.opacity = (active ? kick * 0.6 : 0).toFixed(3);
        avatarBox.style.transform = `scale(${(1 + b * b * 0.09).toFixed(4)})`;
        if (sctx) drawSpectrum();
      }
      if (active || AUDIO.bass > 0.01) frame = requestAnimationFrame(draw);
    }

    function drawSpectrum() {
      const w = spectrum.width, h = spectrum.height;
      sctx.clearRect(0, 0, w, h);
      const n = 40;                      // barres de chaque côté (miroir depuis le centre)
      const gap = w / (n * 2);
      const styles = getComputedStyle(root);
      const grad = sctx.createLinearGradient(0, h, 0, 0);
      grad.addColorStop(0, styles.getPropertyValue('--accent').trim());
      grad.addColorStop(1, styles.getPropertyValue('--accent2').trim());
      sctx.fillStyle = grad;
      for (let k = 0; k < n; k++) {
        // répartition logarithmique : plus de détail dans les basses
        const bin = Math.floor(Math.pow(k / n, 1.7) * 180) + 1;
        const v = bins[bin] / 255;
        const bh = Math.max(2, v * v * h);
        const bw = gap * 0.55;
        sctx.globalAlpha = 0.25 + v * 0.6;
        sctx.fillRect(w / 2 + k * gap, h - bh, bw, bh);
        sctx.fillRect(w / 2 - (k + 1) * gap + (gap - bw), h - bh, bw, bh);
      }
      sctx.globalAlpha = 1;
    }

    /* ---------- Interface du lecteur ---------- */
    const playBtn = $('player-play');
    const nextBtn = $('player-next');

    function showTitle() {
      const tk = tracks[current];
      $('player-title').textContent = state === 'idle' ? t('listen') : state === 'loading' ? t('loading') : tk.title;
      $('player-label').textContent = artist && state !== 'idle' ? `${t('mixLabel')} · ${artist}` : t('mixLabel');
    }
    function setState(next) {
      state = next;
      player.dataset.state = next;
      playBtn.setAttribute('aria-label', next === 'playing' ? t('pause') : next === 'paused' ? t('resume') : t('listen'));
      playBtn.setAttribute('aria-pressed', String(next === 'playing'));
      nextBtn.hidden = next === 'idle' || next === 'loading';
      nextBtn.setAttribute('aria-label', t('next'));
      showTitle();
    }

    async function start() {
      setState('loading');
      try {
        if (!ctx) setupAudio();
        await ctx.resume();
        const buffer = await load(0);
        resizeSpectrum();
        const d = deck(0, buffer, ctx.currentTime + 0.15, 1);
        d.gain.gain.setValueAtTime(0, d.start);
        d.gain.gain.linearRampToValueAtTime(1, d.start + d.bar); // entrée en douceur
        events.push({ at: d.start, fn: () => showScreen(d, d.bar) });
        current = 0;
        setState('playing');
        if (!frame) frame = requestAnimationFrame(draw);
        load(1).catch(() => {});
      } catch (err) {
        console.warn('[mix]', err);
        setState('idle');
        toast(t('mixError'));
      }
    }

    playBtn.addEventListener('click', async () => {
      if (state === 'idle') return start();
      if (state === 'playing') {
        await ctx.suspend();
        setState('paused');
        decks.forEach((d) => d.screen && d.screen.tagName === 'VIDEO' && d.screen.pause());
      } else if (state === 'paused') {
        await ctx.resume();
        setState('playing');
        if (!frame) frame = requestAnimationFrame(draw);
      }
      return undefined;
    });
    nextBtn.addEventListener('click', () => {
      if (state !== 'playing') return;
      // pendant une transition : on enchaîne dès qu'elle est finie
      if (decks.length !== 1 || decks[0].start > ctx.currentTime) skipWanted = true;
      else planNext(true);
    });

    setState('idle');
    return { refresh: () => setState(state) };
  }

  /* ========================================================================
     LANGUE : choix, mémorisation et sélecteur
     ======================================================================== */

  /** Langue de départ : ?lang=xx dans l'URL > choix mémorisé > langue du navigateur > défaut. */
  function detectLanguage() {
    const ok = (code) => code && LANG.available.includes(code);
    let fromUrl = null;
    try { fromUrl = new URLSearchParams(location.search).get('lang'); } catch { /* ignore */ }
    if (ok(fromUrl)) return fromUrl;
    const saved = storageGet(LANG_KEY);
    if (ok(saved)) return saved;
    for (const l of navigator.languages || [navigator.language]) {
      const code = String(l || '').toLowerCase().split('-')[0];
      if (ok(code)) return code;
    }
    return LANG.default;
  }

  /** Textes fixes de index.html marqués data-i18n / data-i18n-aria / data-i18n-alt. */
  function applyUiStrings() {
    root.lang = LANG.current === 'zh' ? 'zh-Hans' : LANG.current;
    document.querySelectorAll('[data-i18n]').forEach((n) => { n.textContent = t(n.dataset.i18n); });
    document.querySelectorAll('[data-i18n-aria]').forEach((n) => n.setAttribute('aria-label', t(n.dataset.i18nAria)));
    document.querySelectorAll('[data-i18n-alt]').forEach((n) => { n.alt = t(n.dataset.i18nAlt); });
    applyTheme(root.dataset.theme);
    $('lang-code').textContent = LANG.current.toUpperCase();
    $('lang-menu').querySelectorAll('button').forEach((b) => {
      if (b.dataset.lang === LANG.current) b.setAttribute('aria-current', 'true');
      else b.removeAttribute('aria-current');
    });
  }

  function initLanguageMenu(onChange) {
    const btn = $('btn-lang');
    const menu = $('lang-menu');
    // Un seul choix possible -> pas de sélecteur
    if (LANG.available.length < 2) {
      btn.parentElement.hidden = true;
      return;
    }
    const items = LANG.available.map((code) => {
      const li = el('li');
      const b = el('button', 'lang__option', I18N[code].name);
      b.type = 'button';
      b.lang = code === 'zh' ? 'zh-Hans' : code;
      b.dataset.lang = code;
      if (code === LANG.current) b.setAttribute('aria-current', 'true');
      li.append(b);
      return li;
    });
    menu.replaceChildren(...items);

    const open = (state) => {
      menu.hidden = !state;
      btn.setAttribute('aria-expanded', String(state));
      if (state) (menu.querySelector('[aria-current]') || menu.querySelector('button')).focus();
    };
    btn.addEventListener('click', () => open(menu.hidden));
    menu.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-lang]');
      if (!b) return;
      open(false);
      btn.focus();
      if (b.dataset.lang !== LANG.current) onChange(b.dataset.lang);
    });
    // Échap ou clic ailleurs -> fermeture ; flèches haut/bas pour naviguer
    document.addEventListener('keydown', (e) => {
      if (menu.hidden) return;
      if (e.key === 'Escape') { open(false); btn.focus(); }
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const list = [...menu.querySelectorAll('button')];
        const i = list.indexOf(document.activeElement);
        list[(i + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length].focus();
      }
    });
    document.addEventListener('click', (e) => {
      if (!menu.hidden && !e.target.closest('.lang')) open(false);
    });
  }

  /* ========================================================================
     DÉMARRAGE
     ======================================================================== */
  async function init() {
    $('year').textContent = String(new Date().getFullYear());
    initTheme();
    if (!CONFIG.cascade) root.classList.add('no-cascade');
    if (!CONFIG.highlightAnimation) root.classList.add('no-highlight-anim');
    LANG.current = detectLanguage();
    applyUiStrings();

    let data = null;
    let mix = null;
    try {
      const loaded = await loadData();
      data = validate(loaded.data);

      // Langues proposées : "languages" et "defaultLanguage" de links.json (facultatifs)
      if (Array.isArray(data.languages)) {
        const list = data.languages.filter((c) => typeof c === 'string' && I18N[c]);
        if (list.length) LANG.available = list;
      }
      if (typeof data.defaultLanguage === 'string' && LANG.available.includes(data.defaultLanguage)) {
        LANG.default = data.defaultLanguage;
      } else if (!LANG.available.includes(LANG.default)) {
        LANG.default = LANG.available[0];
      }
      LANG.current = detectLanguage();
      applyUiStrings();

      applyAccent(data.theme);
      renderProfileMedia(data.profile);
      renderProfileText(data.profile, true);
      const nbLinks = renderLinks(data.links);
      const nbSocials = renderSocials(data.socials);
      mix = initMix(data.music);
      if (loaded.offline) showOfflineNote();
      if (!nbLinks && !nbSocials) {
        showError(new DataError('Aucun lien à afficher.', 'Tous les liens sont masqués ("enabled": false) ou leurs URL sont invalides.'));
      }
    } catch (err) {
      console.error(err);
      showError(err instanceof DataError ? err : new DataError('Une erreur inattendue est survenue.', String(err && err.message)));
      watchBanner($('banner'));
    }

    initLanguageMenu((code) => {
      LANG.current = code;
      storageSet(LANG_KEY, code);
      applyUiStrings();
      if (mix) mix.refresh();
      if (data) {
        renderProfileText(data.profile, false);
        renderLinks(data.links);
        renderSocials(data.socials);
      }
    });

    root.classList.add('is-ready');
    initCardEffects();
    initBackgroundMotion();
    initCursorGlow();
    initParticles(); // après applyAccent pour récupérer les bonnes couleurs
    initShare();
    initQr();
    initTracking();
  }

  init();
})();
