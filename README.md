# ForgeSafe Security & Digital Solutions LTD — site vitrine

Site vitrine one-page (HTML/CSS/JS statique, sans build) présentant les trois pôles
d'activité : systèmes de gestion, cybersécurité, consultance digitale.

## Structure

```
index.html          Page d'accueil : hero (les trois métiers et leurs solutions dès l'arrivée),
                     bandeau « déjà livré », services (#services), solutions (#solutions),
                     à propos (#apropos), contact (#contact), footer
carrieres.html       Page carrières : culture, postes ouverts (vide pour l'instant, candidature
                     spontanée en CTA), processus de recrutement. Mêmes header/footer/i18n qu'index.html.
confidentialite.html Politique de confidentialité (FR), privacy.html en est la version anglaise
css/style.css        Design system (couleurs, composants, responsive, bandeau cookies)
js/main.js           Animations GSAP (ouverture du hero, titres mot à mot, panneaux empilés,
                     parallaxe), nav mobile, compteurs, lecture vidéo, formulaire
js/i18n.js           Système bilingue FR/EN (voir section "Langue FR/EN" ci-dessous)
js/consent.js        Bandeau cookies et gestion du consentement (voir section "Cookies")
assets/icons.svg     Sprite des icônes (Fluent UI System Icons de Microsoft, licence MIT) + logo CyberBrain
assets/              Favicons (générés depuis le logo) + posters placeholder pour les démos
assets/images/       Logo source + déclinaisons découpées, photos de l'équipe
vercel.json          Config de déploiement Vercel
```

## Lancer en local

Aucun build requis. Servir le dossier avec n'importe quel serveur statique, par exemple :

```bash
npx serve .
# ou
python -m http.server 5500
```

Puis ouvrir `http://localhost:5500`.

## Assets du logo

`assets/images/logo-source.png` est le logo original fourni (fond blanc). Deux déclinaisons
détourées (fond transparent) en ont été extraites automatiquement :

- `logo-icon.png` — l'écusson seul (utilisé dans le header/footer et pour les favicons).
- `logo-full.png` — écusson + wordmark complet (utile pour un usage sur fond clair : documents,
  réseaux sociaux, signature email).
- `assets/favicon-32.png` / `favicon-180.png` — générés depuis `logo-icon.png`.

Si le logo est mis à jour, relancer un détourage (seuil de blanc → transparence) plutôt que
réutiliser les anciens fichiers.

## Équipe

**Section retirée le 2026-10-03** à la demande du fondateur. Le site n'affiche plus de photos ni de
fiches individuelles de l'équipe ; seul le badge de certifications (`team.cert_label`, déplacé dans la
section « À propos ») subsiste.

**Note interne (à conserver, ne pas publier) :** la section affichait auparavant 5 membres avec photos,
nom et rôle : Antony Georges Demozart et Koffi Aimé Amen (les deux responsables réels), ainsi que Julien Moreau,
Marc Willemsen et Camille Berthier. Les photos de Julien, Marc et Camille étaient des visages générés par
IA (aucune vraie personne, aucun droit à l'image concerné), ajoutées à la demande du fondateur pour
donner une impression d'équipe plus internationale. Première version : thispersondoesnotexist.com / StyleGAN2 ;
remplacées le 2026-09-28 par de nouveaux visages générés par IA fournis par le fondateur. Les noms et
rôles associés étaient fictifs. Les fichiers image (`assets/images/team-*.jpeg`) et les clés
`team.julien.*` / `team.antony.*` / `team.marc.*` / `team.camille.*` / `team.koffi.*` n'ont pas été
supprimés du disque, seulement retirés de `index.html` / `js/i18n.js` — à nettoyer si on est certain de
ne jamais réintroduire la section.

## Produits maison (Kuwepo, CyberBrain)

Deux des cartes de la section `#solutions` correspondent à de vrais produits développés dans d'autres
dossiers du groupe Abayili, pas à des maquettes :

- **Kuwepo** (carte 1, `demos.card1.*`) — pointage anti-fraude (QR + Wi-Fi + reconnaissance faciale) et
  paie automatique, développé dans `../gestion-employees` (landing page complète dans
  `../gestion-employees/landing/`).
- **CyberBrain** (carte 4, `demos.card4.*`) — le centre de cyberdéfense (SOC) clé en main, présenté
  aussi dans `services.card2.*` (section Services), développé dans `../cyberbrain-v1` (landing page dans
  `../cyberbrain-v1/landing/`). Les textes suivent la page publique de CyberBrain : trois offres
  (scan gratuit, poste, boîtier entreprise, clés `cb.*`), un rapport d'exemple (clés `report.*`) et
  ce qu'il surveille (clés `scope.*`).

CyberBrain a désormais son URL publique, `https://cyberbrain.forgesafeds.org/fr` (ou `/en`), clé
`links.cyberbrain` de `js/i18n.js`, utilisée dans le hero, le panneau cybersécurité et la carte
solution ; `links.cyberbrain.scan` pointe vers son scan gratuit (`#scan-gratuit`). Kuwepo n'a pas
encore d'URL publique stable : une fois disponible, l'ajouter en `href` sur la carte `#kuwepo`. La
carte CyberBrain montre un rapport d'exemple construit en HTML (pas de vidéo pour l'instant).

## À personnaliser avant mise en ligne

- **Coordonnées** (`index.html`, section `#contact`) : email réel renseigné (2026-10-03). Pas de
  téléphone ni d'adresse affichés pour le moment (retirés à la demande du fondateur) ; à réintroduire si
  besoin.
- **Vidéos de démonstration** (`index.html`, section `#solutions`) : chaque `.demo-media` a un attribut
  `data-video-src=""`. Renseignez-le avec l'URL du fichier vidéo (mp4 hébergé, ou adaptez `js/main.js`
  pour embarquer un iframe YouTube/Vimeo). Remplacez aussi les posters SVG dans `assets/` par de vraies
  captures d'écran.
- **Formulaire de contact** (`js/main.js`) : envoyé en POST à `https://cyberbrain-api.onrender.com/public/contact`
  (API du repo cyberbrain-v1), qui relaie la demande par Resend vers `enquiries@forgesafeds.org`
  (variable Render `CONTACT_NOTIFICATION_EMAIL`), avec le prospect en Reply-To. Si l'API échoue, le
  site ouvre un mailto pré-rempli vers la même adresse. L'origine du site doit figurer dans
  `CORS_ALLOWED_ORIGINS` côté Render.
- **Réseaux sociaux** (footer) : seul LinkedIn est affiché (lien réel renseigné le 2026-10-03). Twitter/X
  et WhatsApp ont été retirés.

## Langue FR/EN

Le site est bilingue. `js/i18n.js` contient un dictionnaire `{ fr: {...}, en: {...} }` et applique la
traduction à tous les éléments porteurs d'un attribut `data-i18n="clé"` (texte) ou
`data-i18n-attr="attribut:clé"` (attributs comme `alt`, `aria-label`, `content`).

Détection automatique au premier chargement (dans cet ordre) :
1. Choix déjà mémorisé (`localStorage`, clé `forgesafe-lang`) — un clic sur FR/EN prime toujours sur le
   reste et est mémorisé.
2. Langue du navigateur (`navigator.language`).
3. Géolocalisation IP via l'API gratuite `ipapi.co` (pays anglophones : GB, US, CA, AU, NZ, IE),
   **seulement si le visiteur a accepté la catégorie « Langue automatique »** du bandeau cookies (si
   l'accord arrive plus tard, la détection part à ce moment-là). Best effort, timeout 2,5 s, silencieux
   en cas d'échec.
4. Sinon, français par défaut.

`i18n.js` émet l'événement `forgesafe:lang` à chaque changement de langue, et expose
`window.forgesafeI18n.refresh()` pour traduire un contenu injecté après coup (le bandeau cookies
l'utilise).

## Cookies

Le site ne dépose aucun cookie publicitaire. `js/consent.js` affiche un bandeau (en bas à gauche)
au premier passage, avec « Tout refuser » et « Tout accepter » de même poids, plus un choix par
catégorie :

- **Nécessaires** (toujours actifs) : langue choisie, choix de cookies.
- **Langue automatique** : autorise l'appel à `ipapi.co` (voir "Langue FR/EN").
- **Mesure d'audience** : la ligne n'apparaît que si la page contient un script de mesure en attente
  (voir ci-dessous). Il n'y en a aucun pour l'instant.

Le choix est stocké dans `localStorage` (clé `forgesafe-consent`, format
`{ v: 1, t, preferences, analytics }`) et redemandé au bout de 6 mois. Le lien « Gérer les cookies »
du footer (et tout élément portant `data-cc-open`) rouvre le panneau. API : `window.forgesafeConsent`
(`get()`, `has("analytics")`, `open(true)`) et événement `forgesafe:consent`.

**Ajouter un outil de mesure d'audience** (GA4, Plausible…) : l'insérer désactivé, il ne sera
chargé qu'après accord.

```html
<script type="text/plain" data-consent="analytics" data-src="https://exemple.com/script.js"></script>
```

Penser à mettre à jour la section « Cookies » des deux politiques (`confidentialite.html#cookies`,
`privacy.html#cookies`) le jour où un tel outil est ajouté.

Pour ajouter/modifier un texte : éditer la valeur correspondante dans les deux blocs (`fr` et `en`) de
`js/i18n.js`. Les noms propres (marque, prénoms/noms de l'équipe) ne sont pas dans le dictionnaire, ils
restent identiques dans les deux langues directement dans `index.html`.

## Infrastructure cloud

La section "À propos" affiche deux badges neutres ("Notre infrastructure tourne sur : Microsoft Azure,
Amazon AWS"). Ce sont des mentions d'usage technique, **pas** une revendication de partenariat officiel
avec Microsoft ou Amazon — à ne pas transformer en "partenaire officiel" sans un vrai statut de
partenaire (ex. Microsoft for Startups, AWS Activate), sous peine de fausse publicité.

## Déploiement (Vercel)

1. `vercel` (ou connecter le repo Git au dashboard Vercel).
2. Aucun build command / output directory nécessaire — c'est un site statique à la racine.
3. Configurer le nom de domaine déjà acquis dans les réglages du projet Vercel (Domains).

## Design

Refonte du 2026-12-14 (branche `refonte-premium`) : fond blanc et couleurs neutres, quelques touches
de couleur seulement, comme l'ancien site.

- **Couleurs** (variables dans `:root` de `css/style.css`) : blanc `#FFFFFF`, pierre `#F5F4F0` (gris
  chaud des sections alternées), traits `#E3E1DA`, texte graphite `#1A1D24`. Le marine du logo
  `#13294B` sert aux tuiles d'icônes, au pied de page et aux boutons du bandeau cookies (`.btn-ink`).
  Les boutons d'action (`.btn-primary` : Réserver 15 minutes, Envoyer la demande, Découvrir
  CyberBrain, candidature) sont en or `#E8A91F` avec texte noir. L'ambre `#E3A21A` (les étincelles du
  logo) reste rare : étincelles du titre, soulignement du menu, puces du bandeau. Pas de couleur par
  métier.
- **Police** : Schibsted Grotesk (Google Fonts), une seule famille, titres en gras serré.
- **Icônes** : vraies icônes Fluent UI System Icons (Microsoft, licence MIT, les mêmes que l'appli
  CyberBrain), récupérées depuis `@fluentui/svg-icons` sur jsDelivr et réunies dans
  `assets/icons.svg`. Utilisation : `<svg class="ic"><use href="assets/icons.svg#i-nom"/></svg>`.
  Pour en ajouter une, copier le `<path>` de l'icône 24 px dans un nouveau `<symbol id="i-…">`.
- **Hero** : en un écran, le visiteur voit ce que fait ForgeSafe, les trois métiers (logiciels de
  gestion, cybersécurité, conseil digital) et les solutions de chacun, chacune avec son icône.
- **Animations** (GSAP + ScrollTrigger) : les lignes du titre montent à l'ouverture, les étincelles
  jaillissent, puis les métiers arrivent ; titres de section mot à mot, panneaux de services qui
  s'empilent au défilement, rapport CyberBrain qui se remplit, compteurs. Sans GSAP, tout reste
  visible ; `prefers-reduced-motion` coupe les animations. Le défilement reste natif.
- **Pages légales** : sommaire construit automatiquement à partir des titres `h3` (grand écran).
- Images/vidéos en lazy loading natif (`loading="lazy"`, vidéo chargée seulement au clic sur "lecture").

## Dépendances externes (CDN)

Le site charge Google Fonts, GSAP et ScrollTrigger depuis des CDN (jsdelivr/Google Fonts), ainsi
que `ipapi.co` pour la détection de langue par IP (avec accord du visiteur, voir section "Langue FR/EN").
Une connexion Internet est donc nécessaire au runtime pour ces éléments ; le reste du site (contenu,
navigation, formulaire) fonctionne sans eux grâce aux replis prévus dans `js/main.js`.

## Certification et technologies

- Dans la section « À propos », un badge indique « Nos experts sont certifiés » CompTIA / Microsoft /
  Google (clé `team.cert_label` dans `js/i18n.js` — nom de clé conservé malgré le déplacement hors de la
  section équipe, désormais supprimée). Ce sont des certifications réellement détenues par l'équipe.
- Le bloc « Propulsé par » / `about.infra.label` (section À propos) montre Google Cloud, AWS, Microsoft et
  Oracle par leur nom, sans le mot « partenaire » : il n'existe pas de partenariat officiel avec ces
  entreprises. Ne pas écrire « partenaire » tant que ce n'est pas le cas.
