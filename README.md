# Ma page de liens

Une page perso façon Linktree : **un seul lien** à mettre dans tes bios, qui regroupe tout ce que tu fais.
Site 100 % statique (HTML + CSS + JavaScript natif), sans framework, sans dépendance externe, hébergeable gratuitement.

```
/
├── index.html        ← structure + balises de partage (aperçus Discord, WhatsApp…)
├── style.css         ← tout le design
├── script.js         ← affichage + effets (réglages dans l'objet CONFIG, tout en haut)
├── links.json        ← ⭐ LE fichier à modifier pour tes liens
├── assets/
│   ├── avatar.webp / avatar.jpg     ← ta photo (placeholder)
│   ├── banner.webp / banner.jpg     ← ta bannière de fond (placeholder)
│   ├── og-image.jpg                 ← image d'aperçu quand on partage le lien
│   ├── favicon.svg
│   ├── fonts/                       ← police Inter auto-hébergée (licence OFL)
│   └── icons/                       ← icônes SVG des plateformes
└── README.md
```

---

## 1. Modifier tes liens (`links.json`)

Tout se passe dans `links.json`. Tu n'as jamais besoin de toucher au HTML.

### Ajouter un lien
Copie un bloc existant dans `"links"` et change les valeurs :

```json
{
  "title": "Ma boutique",
  "url": "https://ma-boutique.com",
  "icon": "globe",
  "description": "Sous-titre optionnel",
  "highlight": false,
  "enabled": true
}
```

| Champ | Rôle |
|---|---|
| `title` | Texte du bouton (obligatoire) |
| `url` | Adresse complète. Seuls `https://`, `http://` et `mailto:` sont acceptés. Les autres sont ignorés par sécurité |
| `icon` | Nom d'une icône de `assets/icons/` (sans `.svg`) : `youtube`, `tiktok`, `instagram`, `github`, `x`, `twitch`, `discord`, `spotify`, `threads`, `bluesky`, `patreon`, `snapchat`, `facebook`, `kofi`, `substack`, `mail`, `link`, `globe`, `project` |
| `description` | Petite ligne sous le titre (optionnelle) |
| `highlight` | `true` = bouton mis en avant (bordure en dégradé animé + brillance) |
| `enabled` | `false` = lien **masqué** sans le supprimer |
| `section` | Titre de groupe (ex. `"SaaS"`, `"Musique"`). Les liens **qui se suivent** avec la même section sont regroupés sous ce titre. Laisse vide ou retire le champ pour ne pas avoir de titre |

Icônes supplémentaires disponibles : `beatstars`, `cart` (panier, pour un lien de paiement) et `music`.

### Masquer un lien
Passe `"enabled": false`, puis remets `true` pour le réafficher.

### Réordonner
Les liens s'affichent **dans l'ordre du fichier**. Déplace simplement les blocs.

### Réseaux sociaux (rangée d'icônes en bas)
```json
"socials": [
  { "platform": "youtube", "url": "https://www.youtube.com/@toi" },
  { "platform": "discord", "url": "https://discord.gg/xxxx" },
  { "platform": "instagram", "url": "https://www.instagram.com/autre-compte/", "label": "Instagram perso" }
]
```
`label` (optionnel) : nom lu par les lecteurs d'écran et affiché au survol. Il est utile quand tu as deux comptes sur la même plateforme.

### Profil
- `name`, `bio` : ton nom et ta phrase de présentation.
- `logo` : image (locale) affichée **à la place du nom en texte**, par ex. `"assets/logo.webp"`. Retire la ligne pour revenir au nom en texte. Le logo blanc est automatiquement passé en noir dans le thème clair.
- `verified` : `true` pour afficher le badge bleu.
- `status` : pastille avec un point qui pulse (`"En live maintenant"`, `"Nouvelle vidéo"`…). Mets `""` pour la cacher.

### ⚠️ Pièges classiques du JSON
- **Pas de virgule** après le dernier élément d'une liste ou d'un bloc.
- Des guillemets **droits** `"` uniquement (pas `“ ”`, qu'ajoutent parfois Word ou les notes du téléphone).
- En cas d'erreur, la page affiche un message explicatif. Tu peux aussi coller ton fichier sur [jsonlint.com](https://jsonlint.com) pour trouver la ligne fautive.

---

## Langues (FR, EN, ES, 中文, DE, PT)

Un bouton 🌐 en haut à droite permet de changer de langue. La page choisit d'abord la langue du navigateur du visiteur (sinon le français), et le choix est mémorisé.
Pour partager un lien directement dans une langue, ajoute `?lang=` : `https://ton-site/?lang=en`, `?lang=es`, `?lang=zh`, `?lang=de`, `?lang=pt`.

### Traduire un texte de `links.json`
N'importe quel texte (`bio`, `status`, `section`, `title`, `description`, `label`) peut être :
- **une simple phrase** : `"description": "Mon code"`, identique dans toutes les langues ;
- **un objet par langue** :
  ```json
  "description": { "fr": "Mon code", "en": "My code", "es": "Mi código", "zh": "我的代码" }
  ```
  Si une langue manque, la page affiche la version de `defaultLanguage` (le français).

### Choisir les langues proposées
En haut de `links.json` :
```json
"languages": ["fr", "en", "es", "zh", "de", "pt"],
"defaultLanguage": "fr",
```
Retire un code pour ne plus proposer cette langue. Avec une seule langue, le bouton 🌐 disparaît.

### Ajouter une nouvelle langue (ex. italien)
1. Dans `script.js`, objet `I18N` : copie le bloc `en`, renomme-le `it` et traduis les textes de l'interface (boutons, messages).
2. Dans `links.json` : ajoute `"it"` à `"languages"` et des entrées `"it": "…"` dans tes textes.

> Les messages d'erreur de `links.json` restent en français : ils ne s'adressent qu'à toi.
> Les balises d'aperçu (Discord, WhatsApp…) de `index.html` restent en français, car les robots ne lancent pas le JavaScript.

## Mix DJ vidéo de tes prods 🎧🎬

Un lecteur flottant en bas de la page enchaîne tes prods comme un DJ, **et le clip de la prod qui joue passe en fond d'écran**.

- **Le son est le « maître »** : la vidéo suit la musique en continu (corrections de vitesse invisibles), elle reste donc synchronisée même après une pause.
- **Les vidéos changent en même temps que le son** :
  - pendant un mix long, fondu enchaîné, et le nouveau clip prend l'écran au moment du *bass swap* ;
  - sur un drop, coupe nette pile sur le « 1 », avec l'éclair coloré.
- **Les transitions dépendent du tempo et de la tonalité** des deux prods :
  - **tempos proches (± 3 %)** : la prod suivante est calée sur le tempo de la précédente. Si les tonalités sont compatibles (roue de Camelot), long mix de 8 mesures avec *bass swap* ; sinon, balayage de filtre ;
  - **tempos éloignés** (ex. 140 → 152 BPM) : **sortie en écho**, **« tape stop »** (la prod ralentit jusqu'à l'arrêt) ou **filtre**, puis la suivante tombe sur le « 1 ».
- ⏭ passe à la prod suivante avec une sortie en écho sur la mesure suivante.
- **Le fond réagit aussi au son** : pulsation sur les basses, éclair sur les kicks, spectre audio, particules.
- **Le son ne démarre jamais tout seul**, c'est une règle des navigateurs : il faut appuyer sur ▶.
- **Données mobiles** : chaque prod (son et clip) se télécharge seulement quand elle va passer, environ 14 secondes avant. Rien n'est chargé tant qu'on n'appuie pas sur ▶.
- **« Réduire les animations » ou « économiseur de données » activé** : la musique joue, mais on voit une image fixe de chaque clip au lieu de la vidéo.

### Changer les prods du mix
1. Mets tes clips (MP4, MOV…) dans un dossier, et si possible les **WAV originaux** dans un autre.
2. Ouvre `tools/music-sources.json` :
   - `videoDir` : dossier des clips ;
   - `audioDir` : dossier des WAV ;
   - une ligne par prod, **dans l'ordre du mix**, avec `title`, `video` (nom du clip), `audio` (nom du WAV, facultatif), `bpm` et `key` (ex. `"C#m"`, facultatif).
   - Avec le WAV, le son est de meilleure qualité, et l'outil retrouve tout seul où le beat commence dans le clip.
   - Sans le WAV, le son est pris dans le clip et le tempo est détecté automatiquement ; vérifie qu'il est juste.
   - Range les prods par tempo proche et tonalités voisines : ça donne plus de mix longs.
3. Lance, depuis le dossier du site : `pip install numpy`, puis `python tools/prepare-music.py` (il faut aussi ffmpeg).
   Pour chaque prod, l'outil prend les 32 mesures les plus énergiques, égalise le volume (-14 LUFS) et exporte trois fichiers dans `assets/music/` : le son (MP3), le clip muet (MP4 480p) et une image d'aperçu. Il met aussi à jour la partie `"music"` de `links.json`.
4. Réglages de poids dans `music-sources.json` : `videoHeight` (480 par défaut) et `videoQuality`. Le chiffre de `videoQuality` est l'inverse de la qualité : plus il est haut, plus le fichier est léger et moins l'image est nette (28 = très net, 34 = léger).

### Réglages dans `links.json` → `"music"`
| Champ | Rôle |
|---|---|
| `enabled` | `false` pour cacher le lecteur |
| `transitionBars` | durée des mix longs, en mesures (8 par défaut) |
| `artist` | nom affiché à côté de « Mix DJ » |
| `tracks` | rempli automatiquement par l'outil (`title`, `file`, `video`, `poster`, `bpm`, `key`, `bars`) |

Dans `script.js` :
- `CONFIG.music: false` coupe tout le lecteur ;
- `CONFIG.musicVideo: false` remplace les clips par des images fixes ;
- `CONFIG.musicVisuals: false` coupe la pulsation et le spectre.

> 🔒 `tools/music-sources.json` contient les chemins de tes fichiers sur ton PC (avec ton nom d'utilisateur Windows). Le dossier `tools/` n'est pas nécessaire en ligne : ne l'envoie pas sur GitHub.
>
> 📦 Les clips pèsent quelques dizaines de Mo au total. C'est accepté par GitHub Pages, Netlify et Cloudflare Pages (25 Mo maximum par fichier sur Cloudflare).

## 2. Changer l'apparence

### Couleurs
Dans `links.json` :
```json
"theme": { "accent": "#7c5cff", "accent2": "#ff5ca8" }
```
Ces deux couleurs pilotent tout : dégradés, lueurs, bordures, anneau de l'avatar, particules. Format `#rrggbb` obligatoire.
Les couleurs de fond et de texte des thèmes sombre et clair sont dans `style.css`, blocs `[data-theme="dark"]` et `[data-theme="light"]`.

### Photo de profil et bannière
**Le plus simple (et le plus rapide à charger)** : remplace les fichiers en gardant les mêmes noms :
- `assets/avatar.webp` (peut être **animé**, comme ton logo 3D), `assets/avatar-static.webp` (version fixe, montrée si le visiteur a désactivé les animations) **et** `assets/avatar.jpg` (carré, 240 à 400 px) ;
- `assets/banner.webp` **et** `assets/banner.jpg` (paysage, ~1600×900 px).

Pour créer le `.webp`, utilise [squoosh.app](https://squoosh.app) (qualité 70-75). Une bannière doit peser moins de **200 Ko**.

Tu peux aussi pointer vers un autre fichier via `profile.avatar` / `profile.banner` dans `links.json` (ex. `"assets/ma-photo.jpg"`). Seules les images **locales** sont acceptées : un lien vers un autre site serait bloqué par la sécurité de la page.

> Si la bannière ne charge pas, un dégradé animé aux couleurs d'accent prend le relais : le fond n'est jamais vide.

### Police
1. Dépose tes fichiers `.woff2` dans `assets/fonts/` (ex. Poppins, téléchargeable sur [fontsource.org](https://fontsource.org) ou [google-webfonts-helper](https://gwfh.mranftl.com/fonts)).
2. Dans `style.css`, modifie les 3 blocs `@font-face` (nom + chemins) et la variable `--font`.
3. Dans `index.html`, mets à jour la ligne `<link rel="preload" … inter-400.woff2>`.

### Thème
Sombre par défaut. Le bouton soleil/lune bascule en clair, et le choix est mémorisé sur l'appareil du visiteur.

---

## 3. Activer / désactiver les effets

Tout en haut de `script.js`, l'objet `CONFIG` :

```js
const CONFIG = {
  particles: true,          // petites formes flottantes
  particlesCount: 26,       // nombre sur ordi
  particlesCountMobile: 12, // nombre sur téléphone
  cursorGlow: true,         // halo qui suit la souris (ordi)
  parallax: true,           // bannière qui défile plus lentement
  tilt: true,               // bannière qui bouge selon l'inclinaison (Android)
  bannerBlur: true,         // flou progressif de la bannière
  cardGlow: true,           // lueur qui suit la souris sur les cartes
  ripple: true,             // onde au clic
  vibrate: true,            // petite vibration au tap
  typewriter: true,         // bio "machine à écrire"
  cascade: true,            // apparition des cartes une par une
  highlightAnimation: true, // animation des liens mis en avant
  autoDisableIfSlow: true,  // coupe les particules si l'appareil rame
  siteUrl: '',              // URL publique (QR code + partage)
  analytics: { enabled: false },
};
```

Mets `false` pour couper un effet. Garde-fous automatiques :
- **`prefers-reduced-motion`** (réglage « réduire les animations » du téléphone/ordi) : **tous** les effets sont coupés.
- Sur mobile : pas de halo de curseur, moins de particules. Les particules s'arrêtent d'elles-mêmes si l'appareil n'arrive pas à suivre, et se mettent en pause quand l'onglet est caché.
- Sur **iPhone**, l'inclinaison est volontairement désactivée : iOS exige une autorisation explicite, ce qui gâcherait l'expérience.

---

## 4. Tester en local

### Méthode recommandée : petit serveur local
Dans le dossier du projet :
```bash
python -m http.server 8000
```
puis ouvre **http://localhost:8000** dans ton navigateur. (Sans Python : `npx serve` si tu as Node.js.)

### Et si j'ouvre `index.html` en double-cliquant ?
Les navigateurs (Chrome, Edge…) **bloquent** la lecture de `links.json` quand la page est ouverte comme un fichier (`file://`). **Mon choix** : les deux.
- La page reste fonctionnelle grâce à une **copie de secours** des données (`FALLBACK_DATA` dans `script.js`), et un bandeau « Aperçu local » te rappelle de lancer le serveur.
- Pour voir **tes vraies modifications** de `links.json`, utilise le serveur local ci-dessus. Une fois en ligne, ce problème n'existe plus : c'est toujours `links.json` qui est lu.

Tu n'as pas besoin de tenir la copie de secours à jour : elle ne sert qu'à l'aperçu par double-clic.
En mode `file://`, quelques erreurs « CORS » dans la console (police, `links.json`) sont normales. Elles disparaissent avec le serveur local et en ligne.

---

## 5. Mettre en ligne gratuitement

### Option A : GitHub Pages (recommandé)
1. Crée un compte sur [github.com](https://github.com).
2. Crée un dépôt nommé **`ton-pseudo.github.io`** (remplace par ton pseudo GitHub exact). Ton site sera à l'adresse `https://ton-pseudo.github.io`.
3. Sur la page du dépôt : **Add file → Upload files**, glisse **tout le contenu** du dossier (pas le dossier lui-même), puis **Commit changes**.
4. Va dans **Settings → Pages** : « Source » = *Deploy from a branch*, branche `main`, dossier `/ (root)`, puis **Save**.
5. Attends 1 à 2 minutes : c'est en ligne !

Pour mettre à jour un lien plus tard : ouvre `links.json` sur GitHub, clique sur le crayon ✏️, modifie, puis **Commit changes**. C'est en ligne une minute après.

### Option B : Netlify
1. Va sur [app.netlify.com/drop](https://app.netlify.com/drop).
2. Glisse le dossier du projet dans la page. Le site est en ligne immédiatement (crée un compte pour le garder).
3. Pour mettre à jour : *Deploys* → glisse à nouveau le dossier.

### Option C : Cloudflare Pages
1. [dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages → Upload assets**.
2. Donne un nom au projet, glisse le dossier, puis **Deploy**. Adresse : `https://nom-du-projet.pages.dev`.

### ✅ Après la mise en ligne : à faire une fois
Les robots qui génèrent les aperçus (Discord, WhatsApp, X…) **ne lancent pas le JavaScript**. Les balises de partage sont donc écrites en dur dans `index.html` et doivent être mises à jour **à la main** :
- dans `index.html`, remplace toutes les occurrences de `https://ton-pseudo.github.io/` par ta vraie adresse (balises `canonical`, `og:url`, `og:image`, `twitter:image`). `og:image` doit être une **URL complète** ;
- remplace `MON NOM / PSEUDO` et la description dans `<title>`, `description`, `og:*` et `twitter:*` ;
- remplace `assets/og-image.jpg` par ta propre image (1200×630 px, moins de 300 Ko).

Tester l'aperçu : [opengraph.xyz](https://www.opengraph.xyz) ou le [Post Inspector de LinkedIn](https://www.linkedin.com/post-inspector/). Discord et WhatsApp gardent l'aperçu en cache quelques heures.

---

## 6. Brancher un nom de domaine (plus tard)

1. Achète un domaine (OVH, Gandi, Cloudflare Registrar, Namecheap… ~10 €/an).
2. **GitHub Pages** : *Settings → Pages → Custom domain*, tape `mondomaine.fr`, puis **Save**. Chez ton registrar, dans la zone DNS :
   - 4 enregistrements **A** pour `@` : `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` ;
   - 1 enregistrement **CNAME** pour `www` → `ton-pseudo.github.io`.

   Coche ensuite **Enforce HTTPS** (peut prendre jusqu'à 24 h).
3. **Netlify / Cloudflare Pages** : *Domain settings → Add custom domain* et suis les instructions affichées (Cloudflare le fait automatiquement si le domaine est chez eux).
4. Mets à jour les URL de `index.html` (voir « À faire une fois » ci-dessus) et, si tu veux, `CONFIG.siteUrl` dans `script.js`.

---

## 7. Bonus

- **Partager** (icône flèche en haut) : ouvre la feuille de partage native sur mobile. Sur ordi, copie le lien avec une confirmation « Lien copié ! ».
- **QR code** (icône QR) : généré **localement** en JavaScript (aucun service externe), avec un bouton pour le télécharger en PNG. Il utilise l'adresse actuelle de la page, ou `CONFIG.siteUrl` si tu l'as remplie.

### Statistiques de clics (désactivées par défaut)
Rien n'est activé : aucun tracker, aucun script tiers. L'emplacement est prêt dans `script.js` (fonction `trackClick`). Pour brancher un outil respectueux de la vie privée :

**Plausible** (payant, ou auto-hébergé)
1. Ajoute ton site sur plausible.io.
2. Dans `index.html`, avant `</head>` : `<script defer data-domain="mondomaine.fr" src="https://plausible.io/js/script.js"></script>`
3. Dans la balise `Content-Security-Policy` de `index.html`, ajoute `https://plausible.io` à `script-src` **et** à `connect-src`.
4. Dans `script.js` : `analytics: { enabled: true }`, et décommente la ligne Plausible de `trackClick`.

**Umami** (gratuit en auto-hébergé, ou Umami Cloud)
1. Récupère ton script de suivi dans Umami, du type `<script defer src="https://cloud.umami.is/script.js" data-website-id="…"></script>`, et colle-le avant `</head>`.
2. Ajoute `https://cloud.umami.is` (ou ton domaine Umami) à `script-src` et `connect-src` dans la CSP. Si la console (F12) signale un envoi bloqué par la « Content Security Policy », ajoute à `connect-src` le domaine qu'elle indique.
3. `analytics: { enabled: true }` et décommente la ligne Umami de `trackClick`.

---

## Sécurité, accessibilité, performance : ce qui est déjà en place

- **Sécurité** : aucun `innerHTML` avec les données, uniquement `textContent`/`createElement`. URL filtrées (`https`, `http`, `mailto` uniquement, donc `javascript:` refusé). Liens externes en `target="_blank" rel="noopener noreferrer"`. **Content-Security-Policy** stricte (aucun script inline, aucun domaine tiers). Aucun tracker.
- **Accessibilité** : HTML sémantique (`main`, `nav`, `ul`, vrais liens), lien d'évitement « Aller directement aux liens », focus clavier très visible, `aria-label` sur les icônes sociales, `alt` sur l'avatar, bio complète lue par les lecteurs d'écran (l'effet machine à écrire est décoratif), mention « nouvel onglet ». Les animations sont coupées si le visiteur le demande.
- **Performance** : environ 340 Ko au total au chargement (polices, bannière et avatar animé compris ; la musique n'est chargée que si on lance le mix). Images en WebP avec repli JPG, bannière préchargée en priorité, dimensions fixées (pas de saut de mise en page). Les animations ne touchent que `transform` et `opacity`. Aucune bibliothèque.
