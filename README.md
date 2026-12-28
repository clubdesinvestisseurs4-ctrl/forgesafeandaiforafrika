# ForgeSafe Security & Digital Solutions LTD — site vitrine

Site vitrine (HTML/CSS/JS statique, sans build) présentant les trois
métiers : logiciels de gestion, cybersécurité, conseil digital.

## Structure

```
index.html          Page d'accueil : une journée avec nos outils (#journee : ouverture avec les trois métiers
                     et leur premier prix, puis #kuwepo, #cookafrica, #erp, #cyberbrain, #expert),
                     Trajets CI (#trajets-ci), sites web et contenu (#conseil), à propos (#apropos),
                     invitation à écrire, footer. #solutions, #gestion et #cybersecurite mènent au bon
                     moment ; les anciens liens #tarifs et #contact renvoient vers les deux pages ci-dessous.
pricing.html         Page tarifs : la grille des prix et le calculateur (#estimation)
contact.html         Page contact : formulaire, appel de 15 minutes, siège social et plan
carrieres.html       Page carrières : culture, postes ouverts (vide pour l'instant, candidature
                     spontanée en CTA), processus de recrutement. Mêmes header/footer/i18n qu'index.html.
confidentialite.html Politique de confidentialité (FR), privacy.html en est la version anglaise
css/style.css        Styles communs à toutes les pages (couleurs, composants, responsive, bandeau cookies)
css/accueil.css      Styles de l'accueil : la scène, les écrans redessinés, les sections qui suivent
js/tarifs.js         TOUS LES PRIX du site, au même endroit (voir section "Tarifs")
js/estimation.js     Calculateur de total (voir section "Tarifs")
js/main.js           Barre du haut, nav mobile, fenêtre vidéo, formulaire
js/journee.js        La journée de l'accueil : heure, lumière, mouvements (voir section "La journée")
js/i18n.js           Système bilingue FR/EN (voir section "Langue FR/EN" ci-dessous)
js/consent.js        Bandeau cookies et gestion du consentement (voir section "Cookies")
assets/icons.svg     Le bouton lecture des vidéos, seule icône du site
assets/screens/      Captures des vrais logiciels, tirées des vidéos de démonstration
assets/              Favicons (générés depuis le logo)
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

## Tarifs

Tous les montants sont dans `js/tarifs.js`, et seulement là : changer un nombre met à jour l'accueil
et la page `pricing.html`, en français et en anglais. `0` affiche « Offert », `null` affiche
« Sur devis », `an` ajoute le prix à l'année, `installation` le montant payé une fois au départ. Les prix sont des points de départ (« dès »), en livres sterling.

Tarifs publics : Kuwepo Essentiel 5,99 £ par employé et par mois (jusqu’à 20 employés, 1 établissement ; Pro et Entreprise sur devis), gestion de restaurant
49,99 £ par mois ou 524,99 £ par an, ERP 37,99 £ par mois ou 409,99 £ par an, petit logiciel métier 3 299 £,
CyberBrain Poste 8,99 £ par ordinateur et par mois, diagnostic de sécurité ciblé 2 900 £, site vitrine essentiel
1 800 £, site web sur mesure dès 4 500 £, contenu 390 £ par mois. Portails, audits multi-systèmes et projets
complexes sont chiffrés sur devis après cadrage. Les forfaits précisent leur périmètre et leurs livrables avant
le début de chaque mission. La nouvelle offre de site sur mesure dès 4 500 £ est une proposition locale
à valider avant publication.
CyberBrain Entreprise (boîtier) : installation dès 2 400 £ puis dès 790 £ par mois jusqu’à 20 ordinateurs, prix fixés
le 2026-12-28 ; livraison, douane et parcs plus grands sur devis. Le scan gratuit reprend la page de CyberBrain.

**TVA : aucune.** ForgeSafe n'est pas enregistrée à la TVA britannique (confirmé par le fondateur le
2026-12-16). Elle n'a donc le droit ni de la facturer ni de l'afficher : le site montre un total unique et
précise qu'aucune TVA ne s'ajoute. Le jour où la société a son numéro de TVA (obligatoire au-delà de 90 000 £
de chiffre d'affaires taxable), passer `TVA.active` à `true` dans `js/tarifs.js` : les prix deviennent hors
TVA, avec le bouton « Hors TVA / TVA comprise », et le calculateur détaille la TVA.

**Calculateur** (`#estimation`, `js/estimation.js`) : le visiteur coche des services, règle les quantités et
voit le total, par mois, par an et en une fois. Le bouton « Demander ce devis » recopie le détail dans le
formulaire.

Un clic sur une ligne de prix amène au formulaire avec le bon service choisi et un message commencé ;
un message déjà écrit par le visiteur n'est jamais remplacé.

## La journée (accueil)

La page d'accueil suit une journée de travail : 07:58 Kuwepo, 12:40 CookAfrica, 18:30 ERP, 02:14 CyberBrain,
08:05 l'expert. Sur grand écran, la scène reste fixe et le défilement fait avancer l'heure ; sur téléphone, ou si
le visiteur a réduit les animations, les moments se lisent l'un après l'autre.

- **La lumière** est calculée en direct (WebGL, `js/journee.js`) : la fenêtre, le feuillage et l'ombre de chaque
  écran. Le tableau `JOUR` donne la couleur et l'angle à chaque heure. Sans carte graphique, un dégradé suit l'heure.
- **Les écrans** sont du HTML traduit (clés `ui.*`), redessinés d'après les vrais logiciels, avec des données
  d'exemple ; la page le dit. Kuwepo, CookAfrica et l'ERP n'existent qu'en français : la version anglaise de leurs
  écrans est une traduction.
- **Changer un texte** : clés `jour.*` dans `js/i18n.js`. Changer une heure : `data-heure` et `.moment-heure`
  dans `index.html` (après minuit, on ajoute 24 : 02:14 s'écrit 26.234).
- **L'image du site CyberBrain** (`assets/images/site-cyberbrain-fr.webp` et `-en.webp`) est une capture du
  2026-12-28 : à refaire quand ce site change.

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
fiches individuelles de l'équipe ; seule la phrase sur les certifications (`about.preuve1`, section
« À propos ») subsiste.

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

## Produits maison (Kuwepo, CyberBrain, Trajets CI)

De vrais produits développés dans d'autres dossiers du groupe Abayili, pas des maquettes :

- **Kuwepo** (`#kuwepo`, clés `jour.kuwepo.*`) — pointage anti-fraude (QR + Wi-Fi + reconnaissance faciale) et
  paie automatique, développé dans `../gestion-employees`. Pas encore d'URL publique stable.
- **CyberBrain** (`#cybersecurite`, clés `jour.cyber.*`, `ui.b.*`) — le centre de cyberdéfense
  (SOC) clé en main, développé dans `../cyberbrain-v1`. Les textes suivent sa page publique,
  `https://cyberbrain.forgesafeds.org/fr` (ou `/en`), clés `links.cyberbrain` et
  `links.cyberbrain.scan`. L'incident affiché est un exemple construit en HTML, et annoncé comme tel.
- **Trajets CI** (`#trajets-ci`, clés `tc.*`) — l'application de trajets en Côte d'Ivoire, en version bêta.

## À personnaliser avant mise en ligne

- **Coordonnées** (`contact.html`) : email réel renseigné (2026-10-03), pas de téléphone. L'adresse du siège
  n'est plus dans le footer (demande du fondateur, 2026-12-16) ; elle est sur la page contact et dans la
  politique de confidentialité, car une société britannique doit l'afficher sur son site.
- **Plan du siège** (`assets/images/plan-londres.webp`) : image servie par le site, centrée sur l'adresse, donc
  sans cookie ni appel à Google. Données OpenStreetMap : garder la mention « © OpenStreetMap ». Si l'adresse
  change, refaire l'image et le lien Google Maps.
- **Vidéos de démonstration** (`index.html`, section `#journee`) : chaque bouton porte `data-video` (le
  fichier mp4) et `data-poster`. La vidéo n'est chargée qu'au clic, dans la fenêtre `#player`.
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

Le site ne dépose aucun cookie publicitaire. `js/consent.js` affiche un bandeau (en bas à droite)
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

Reprise complète du 2026-12-16 : page blanche, grands titres à empattements, vrais écrans des logiciels
mis en perspective.

- **Couleurs** (variables dans `:root` de `css/style.css`) : fond blanc partout, texte presque noir, marine du
  logo. Une seule section sombre, CyberBrain, plus le pied de page. Boutons d'action dorés à texte noir. Pas
  de couleur par métier.
- **Polices** (Google Fonts) : Newsreader pour les titres, les noms et les prix ; Schibsted Grotesk pour le
  texte et les boutons.
- **Écrans** (`assets/screens/`) : images tirées des vidéos de démonstration et de Trajets CI, à refaire si les
  logiciels changent. Pas de faux écran, pas d'illustration vide.
- **Images et langue** : un visiteur anglais ne voit aucune capture en français. Kuwepo, CookAfrica et l'ERP
  n'ont pas de version anglaise : leurs écrans et leurs vidéos sont cachés en anglais (classes `only-fr` et
  `only-en`, règles `html[lang="en"]` dans `css/style.css`), avec un bouton vers le formulaire à la place de la
  vidéo. Les autres images ont un attribut `data-src-en` : Trajets CI pris en anglais (`assets/screens/en/`), et
  le site de CyberBrain au lieu de celui de Trajets CI, qui n'existe qu'en français. Toute nouvelle image qui
  contient du texte doit suivre la même règle.
- **Aperçu du lien** (balises `og:` de `index.html` et `carrieres.html`) : WhatsApp, LinkedIn et les autres
  n'affichent qu'un seul aperçu, quelle que soit la langue. Il est en anglais, avec `assets/images/share-en.png`
  (1200 x 630, titre du site et les trois métiers, aucune capture). Si l'image change, lui donner un nouveau nom : ces
  services gardent l'ancienne en mémoire.
- **Conseil digital** : le vrai site de Trajets CI (`assets/images/site-trajets-ci.webp`) et les logos TikTok,
  Facebook, Instagram et WhatsApp (`assets/reseaux/`, marques de leurs propriétaires, affichées seulement
  pour dire où l'on publie).
- **Pas d'icônes décoratives** : la hiérarchie passe par la typographie, les filets et les vraies captures. Il ne
  reste que ce qui sert à agir (lecture des vidéos, flèches des lignes de prix, cases à cocher) et les logos des
  réseaux. Ne pas remettre de pictogrammes devant les titres ou les listes.
- **Vidéos de démonstration** : aucune donnée personnelle (nom, téléphone, code, saisie d'un code PIN). Regarder
  la vidéo en entier avant de la publier, et couper le passage si besoin.
- **Animations** (GSAP + ScrollTrigger) : le titre puis les trois métiers du hero se mettent en place, la
  phrase se remplit au défilement, l'écran des logiciels change avec le texte (grand écran), le rapport
  CyberBrain se remplit. Sans GSAP ou sans JavaScript tout reste visible (sauf les prix, écrits par
  `js/tarifs.js`) ; `prefers-reduced-motion` coupe les animations. Le défilement reste natif.
- **Pages légales** : sommaire construit automatiquement à partir des titres `h3` (grand écran).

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
