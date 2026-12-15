(() => {
  "use strict";

  const STORAGE_KEY = "forgesafe-lang";
  const ANGLOPHONE_COUNTRIES = ["GB", "US", "CA", "AU", "NZ", "IE"];

  const dict = {
    fr: {
      "meta.title": "ForgeSafe | Logiciels de gestion, cybersécurité, conseil digital",
      "meta.description": "ForgeSafe construit vos logiciels de gestion et les sécurise. Pointage, restauration, comptabilité SYSCOHADA, cyberdéfense avec CyberBrain : déjà en production chez nos clients.",

      "nav.services": "Services",
      "nav.demos": "Solutions",
      "nav.about": "À propos",
      "nav.contact": "Contact",
      "nav.careers": "Carrières",
      "nav.cta": "Discutons de votre projet",
      "nav.toggle.open": "Ouvrir le menu",
      "nav.toggle.close": "Fermer le menu",

      "hero.title.l1": "On construit vos logiciels.",
      "hero.title.l2": "Et on les sécurise.",
      "hero.lead": "ForgeSafe réunit trois métiers : des logiciels de gestion sur mesure, la cybersécurité avec CyberBrain, notre centre de cyberdéfense, et le conseil digital. Nos outils tournent déjà chez nos clients, tous les jours.",
      "hero.cta.primary": "Voir nos solutions",
      "cta.book": "Réserver 15 minutes",

      "trades.aria": "Nos métiers et nos solutions",
      "trades.gestion.title": "Logiciels de gestion",
      "trades.gestion.desc": "Des applications métiers et ERP construits autour de votre activité.",
      "trades.gestion.i1": "Pointage et paie",
      "trades.gestion.i2": "Gestion de restaurant",
      "trades.gestion.i3": "Comptabilité multi-société",
      "trades.cyber.title": "Cybersécurité",
      "trades.cyber.desc": "On surveille vos systèmes, on corrige les failles et on riposte aux attaques.",
      "trades.cyber.i1": "Centre de cyberdéfense (SOC)",
      "trades.cyber.i2n": "Audit de sécurité",
      "trades.cyber.i2": "Postes, réseau et site web",
      "trades.cyber.i3n": "Scan gratuit",
      "trades.cyber.i3": "Diagnostic de votre site web",
      "trades.conseil.title": "Conseil digital",
      "trades.conseil.desc": "Une présence en ligne et des outils internes qui tiennent la route.",
      "trades.conseil.i1n": "Sites web",
      "trades.conseil.i1": "Création et refonte",
      "trades.conseil.i2n": "Contenu",
      "trades.conseil.i2": "Aide à la création",
      "trades.conseil.i3n": "Outils internes",
      "trades.conseil.i3": "Organisation et processus",

      "contact.or": "Ou écrivez-nous directement",
      "contact.book": "Réserver un appel de 15 minutes",
      "demos.card4.cta": "Découvrir CyberBrain",
      "demos.tag3": "En production",
      "demos.tag1": "Notre produit",
      "services.card3.link": "Parler de votre présence digitale",
      "services.card2.link": "Découvrir CyberBrain",
      "services.card1.link": "Voir Kuwepo, CookAfrica et l'ERP",
      "services.lead": "Nous construisons, nous sécurisons, nous accompagnons : un seul interlocuteur, du premier échange au suivi après le déploiement.",
      "proof.4": "Surveillance, détection et riposte en temps réel",
      "proof.3": "Comptabilité multi-société, consolidée automatiquement",
      "proof.2": "Salle, cuisine, bar et caisse reliés, en production chaque jour",
      "proof.1": "Pointage anti-fraude, déployé sur plusieurs sites",
      "proof.title": "Déjà livré, déjà utilisé",
      "links.cyberbrain": "https://cyberbrain.forgesafeds.org/fr",
      "demos.card4.cta2": "Scanner mon site gratuitement",
      "links.cyberbrain.scan": "https://cyberbrain.forgesafeds.org/fr#scan-gratuit",
      "tc.cat": "Mobilité",
      "tc.status": "Version bêta",
      "tc.title": "Trajets CI : se déplacer en Côte d'Ivoire, étape par étape",
      "tc.desc": "De A à B, Trajets CI combine gbaka, woro-woro, taxi, bus SOTRA et bateau-bus, avec le prix de chaque tronçon et le total. Pendant le trajet, l'appli guide à l'écran et à voix haute, et cherche un autre chemin si on s'écarte.",
      "tc.alt": "Écran de recherche de Trajets CI sur la carte d'Abidjan",
      "tc.p1": "Tous les transports",
      "tc.p1d": "Gbaka, woro-woro, taxi, bus SOTRA et bateau-bus comparés",
      "tc.p2": "Guidage à voix haute",
      "tc.p2d": "Utilisable même sans savoir lire",
      "tc.p3": "Hors ligne",
      "tc.p3d": "Les trajets déjà consultés restent disponibles",
      "tc.cta": "Découvrir Trajets CI",
      "tc.cta2": "Ouvrir l'appli",
      "scope.title": "Ce que CyberBrain surveille",
      "scope.1": "Antivirus",
      "scope.2": "Pare-feu et réglages",
      "scope.3": "Mises à jour et logiciels",
      "scope.4": "Connexions et comptes",
      "scope.5": "Trafic réseau",
      "scope.6": "Votre site exposé sur Internet",
      "report.aria": "Exemple de rapport CyberBrain : antivirus actif, pare-feu à corriger, mises à jour à planifier, un incident confirmé par un expert.",
      "report.org": "Votre entreprise",
      "report.example": "Exemple de rapport",
      "report.c1": "Antivirus en temps réel",
      "report.c2": "Pare-feu désactivé sur 2 postes",
      "report.c3": "Mises à jour Windows en retard",
      "report.c4": "Essais de mots de passe sur un serveur",
      "report.c5": "Clé USB inconnue",
      "report.ok": "Actif",
      "report.fix": "À corriger",
      "report.plan": "À planifier",
      "report.incident": "Incident",
      "report.blocked": "Bloquée",
      "report.score": "Score de sécurité",
      "report.hint": "100 = rien à corriger",
      "report.kicker": "Incident confirmé par votre expert",
      "report.story": "Essais de mots de passe répétés sur le serveur de fichiers : adresse source bloquée, gravité élevée.",
      "cb.o1": "Scan gratuit",
      "cb.o1d": "Le diagnostic de sécurité de votre site web",
      "cb.o1p": "Offert",
      "cb.o2": "Poste",
      "cb.o2d": "L'application CyberBrain sur vos ordinateurs",
      "cb.o2p": "Abonnement",
      "cb.o3": "Entreprise",
      "cb.o3d": "Le boîtier CyberBrain installé chez vous",
      "cb.o3p": "Sur devis",
      "cb.f1": "actions de correction et de riposte",
      "cb.f2": "entre deux analyses de chaque ordinateur",
      "cb.f3": "des incidents confirmés par un expert",
      "a11y.skip": "Aller au contenu",

      "services.title": "Trois métiers, une seule équipe.",
      "services.card1.title": "Logiciels de gestion",
      "services.card1.desc": "Des applications métiers et ERP pensés pour votre réalité : gestion sur place ou à distance, plusieurs sites, plusieurs utilisateurs. De la prise de commande à la compta, en passant par les stocks et les RH.",
      "services.card1.li1": "Applications métiers & ERP sur mesure",
      "services.card1.li2": "Gestion multi-sites, en ligne ou hors-ligne",
      "services.card1.li3": "Tableaux de bord & reporting en temps réel",
      "services.card2.title": "Cybersécurité et cyberdéfense",
      "services.card2.desc": "Nous protégeons vos ordinateurs, vos serveurs et votre réseau avec CyberBrain, notre centre de cyberdéfense (SOC) clé en main. Il repère les failles, les corrige et riposte aux attaques ; nos experts confirment chaque incident et vous l'expliquent en langage clair.",
      "services.card2.li1": "Surveillance en temps réel de vos postes, serveurs et réseau",
      "services.card2.li2": "Audit de sécurité et scan gratuit de votre site web",
      "services.card2.li3": "Riposte aux attaques, validée par un expert",
      "services.card3.title": "Conseil digital",
      "services.card3.desc": "Une présence digitale complète et cohérente : site web, contenu, outils internes. Nous vous aidons à structurer votre communication et vos processus pour gagner en efficacité et en crédibilité.",
      "services.card3.li1": "Création de sites web & présence digitale",
      "services.card3.li2": "Aide à la création de contenu",
      "services.card3.li3": "Mise en place de systèmes de gestion interne",

      "demos.title": "Nos solutions, en production.",
      "demos.lead": "Un aperçu concret de ce qu'on construit : nos propres produits, et les systèmes livrés à nos clients.",
      "demos.card1.title": "Kuwepo : pointage & RH anti-fraude",
      "demos.card1.desc": "Fini les feuilles de présence papier : chaque employé pointe avec son téléphone, en croisant QR du site, Wi-Fi de l'entreprise et reconnaissance faciale, impossible de pointer pour un collègue absent. La paie se calcule automatiquement en fin de mois. C'est Kuwepo, notre propre produit, déjà déployé sur plusieurs sites, pour plusieurs entreprises.",
      "demos.card1.alt": "Aperçu de la démonstration : Kuwepo, pointage et gestion RH anti-fraude",
      "demos.card2.title": "ERP comptable multi-société",
      "demos.card2.desc": "Deux entreprises, une seule comptabilité normée SYSCOHADA. Journaux, balances et états financiers se consolident automatiquement par société. Ce qui prenait des jours de rapprochement tient désormais dans un tableau de bord.",
      "demos.card2.alt": "Aperçu de la démonstration : ERP comptable multi-société",
      "demos.card3.title": "Gestion de restaurant pour CookAfrica",
      "demos.card3.desc": "Une commande prise en salle arrive instantanément en cuisine et au bar, chaque poste facture sa part, et tout se recoupe à la caisse sans ressaisie. C'est l'outil que CookAfrica utilise chaque jour en production.",
      "demos.card3.alt": "Aperçu de la démonstration : gestion de restaurant CookAfrica",
      "demos.card4.title": "CyberBrain : votre centre de cyberdéfense, clé en main",
      "demos.card4.desc": "CyberBrain surveille vos ordinateurs, serveurs et réseau en temps réel, vérifie l'antivirus et les mises à jour, applique votre politique de sécurité et riposte aux attaques. Nos experts confirment chaque incident avant de vous le présenter.",
      "demos.card4.alt": "Aperçu de la démonstration : CyberBrain, moteur d'audit de cybersécurité",
      "demos.note": "Les vidéos sont de vrais extraits, filmés chez nos clients pendant qu'ils utilisent l'appli au quotidien. Survolez une carte pour un aperçu, cliquez pour la voir en entier.",
      "demos.playAria": "Lire la démonstration vidéo",
      "demos.soonAria": "Vidéo bientôt disponible",

      "about.eyebrow": "Pourquoi ForgeSafe",
      "about.title": "Une expertise technique, pensée pour des environnements exigeants",
      "about.p": "On mélange ingénierie logicielle, sécurité et connaissance du terrain pour livrer des outils que les équipes utilisent vraiment au quotidien, pas des maquettes qui prennent la poussière. Connexion qui coupe, équipes sur plusieurs sites, besoins qui changent en cours de route : c'est notre quotidien, alors on conçoit pour ça dès le départ.",
      "about.point1.title": "Sur mesure",
      "about.point1.desc": "Chaque solution est conçue autour de vos processus réels, pas l'inverse.",
      "about.point2.title": "Sécurité intégrée",
      "about.point2.desc": "La cybersécurité n'est pas une option ajoutée après coup, mais une base du projet.",
      "about.point3.title": "Accompagnement continu",
      "about.point3.desc": "Formation, suivi et évolutions après le déploiement.",
      "about.infra.label": "Propulsé par",

      "team.cert_label": "Nos experts sont certifiés",

      "contact.eyebrow": "Parlons de votre projet",
      "contact.title": "Prêt à sécuriser et digitaliser votre activité ?",
      "contact.lead": "Décrivez-nous votre besoin en quelques lignes, on revient vers vous rapidement, généralement sous 24 à 48h.",
      "contact.label.email": "Email",
      "contact.form.name": "Nom complet",
      "contact.form.email": "Email",
      "contact.form.service": "Service souhaité",
      "contact.form.opt1": "Logiciel de gestion",
      "contact.form.opt2": "Cybersécurité (CyberBrain, audit)",
      "contact.form.opt3": "Conseil digital",
      "contact.form.opt4": "Autre / je ne sais pas encore",
      "contact.form.message": "Votre message",
      "contact.form.submit": "Envoyer la demande",
      "contact.form.errorRequired": "Merci de remplir tous les champs requis.",
      "contact.form.sending": "Envoi en cours…",
      "contact.form.success": "Merci, votre demande a bien été envoyée. Nous revenons vers vous sous 24 à 48h.",
      "contact.form.fallback": "L'envoi automatique n'a pas abouti : votre messagerie s'ouvre avec la demande pré-remplie, il vous suffit de l'envoyer.",

      "footer.rights": "Tous droits réservés.",
      "footer.registered": "Immatriculée en Angleterre et au pays de Galles, n°",
      "footer.privacy": "Politique de confidentialité",
      "footer.privacy.href": "/confidentialite",
      "footer.cookies": "Gérer les cookies",

      "cookies.dialog": "Vos choix de cookies",
      "cookies.title": "Vos choix de cookies",
      "cookies.text": "On utilise le stockage de votre navigateur pour faire fonctionner le site et retenir vos préférences. Avec votre accord, on s'en sert aussi pour choisir la langue selon votre pays. Rien de publicitaire.",
      "cookies.policy": "En savoir plus",
      "cookies.policy.href": "/confidentialite#cookies",
      "cookies.reject": "Tout refuser",
      "cookies.accept": "Tout accepter",
      "cookies.customize": "Choisir catégorie par catégorie",
      "cookies.save": "Enregistrer mes choix",
      "cookies.saved": "Vos choix sont enregistrés.",
      "cookies.necessary.title": "Nécessaires",
      "cookies.necessary.desc": "Retiennent votre langue et vos choix de cookies. Le site ne fonctionne pas correctement sans eux.",
      "cookies.always": "Toujours actifs",
      "cookies.preferences.title": "Langue automatique",
      "cookies.preferences.desc": "À votre première visite, on demande votre pays au service ipapi.co, à partir de votre adresse IP, pour afficher le site dans la bonne langue. Rien n'est conservé.",
      "cookies.analytics.title": "Mesure d'audience",
      "cookies.analytics.desc": "Nous aide à savoir quelles pages sont consultées, de façon agrégée, pour améliorer le site.",

      "careers.meta.title": "Carrières | ForgeSafe Security & Digital Solutions",
      "careers.meta.description": "Rejoignez ForgeSafe Security & Digital Solutions. Découvrez notre culture, notre façon de recruter, et envoyez-nous une candidature spontanée.",

      "careers.hero.eyebrow": "Carrières",
      "careers.hero.title": "Construisez avec nous les outils numériques de demain.",
      "careers.hero.lead": "Nous sommes une équipe restreinte, directement impliquée dans chaque projet, de la conception au déploiement chez le client. Si cette façon de travailler vous parle, nous voulons vous rencontrer, même sans poste ouvert aujourd'hui.",

      "careers.why.eyebrow": "Notre culture",
      "careers.why.title": "Pourquoi nous rejoindre",
      "careers.why.card1.title": "Un impact concret et visible",
      "careers.why.card1.desc": "Nos outils tournent en production chez nos clients dès les premières semaines. Vous voyez directement l'effet de votre travail sur le terrain, pas seulement dans un backlog.",
      "careers.why.card2.title": "Une équipe restreinte, responsabilisante",
      "careers.why.card2.desc": "Pas de hiérarchie lourde. Chacun porte ses projets de bout en bout, échange directement avec les clients, et voit ses décisions compter réellement.",
      "careers.why.card3.title": "Des sujets variés, un terrain exigeant",
      "careers.why.card3.desc": "Gestion d'activités, cybersécurité, IA, consultance : vous touchez à plusieurs disciplines, sur des infrastructures où la connectivité et le contexte imposent de vraies contraintes d'ingénierie.",

      "careers.jobs.eyebrow": "Opportunités",
      "careers.jobs.title": "Postes ouverts",
      "careers.jobs.lead": "L'état actuel, en toute transparence.",
      "careers.jobs.empty.title": "Aucun poste ouvert pour le moment",
      "careers.jobs.empty.desc": "Notre équipe est encore petite et nous recrutons rarement, mais toujours avec soin. Quand un poste s'ouvrira, il sera publié ici en premier. En attendant, une candidature spontanée reste le meilleur moyen d'entrer en contact avec nous.",
      "careers.jobs.empty.cta1": "Envoyer une candidature spontanée",
      "careers.jobs.empty.cta2": "Nous contacter",
      "careers.jobs.empty.note": "Joignez un bref message sur ce que vous aimeriez construire avec nous, et votre CV ou portfolio.",

      "careers.process.eyebrow": "À quoi s'attendre",
      "careers.process.title": "Comment se déroule un recrutement",
      "careers.process.step1.title": "Candidature spontanée",
      "careers.process.step1.desc": "Vous nous écrivez directement : qui vous êtes, ce que vous avez construit, ce qui vous intéresse chez nous.",
      "careers.process.step2.title": "Échange découverte",
      "careers.process.step2.desc": "Un appel ou une rencontre informelle pour comprendre vos attentes et vous présenter nos projets en cours.",
      "careers.process.step3.title": "Mise en situation",
      "careers.process.step3.desc": "Un cas concret, proche de nos projets réels, pas un test théorique déconnecté du terrain.",
      "careers.process.step4.title": "Décision rapide",
      "careers.process.step4.desc": "Nous revenons vers vous avec une réponse claire, dans un délai raisonnable, qu'il y ait un poste ouvert ou non."
    },

    en: {
      "meta.title": "ForgeSafe | Business software, cybersecurity, digital consulting",
      "meta.description": "ForgeSafe builds your business software and keeps it secure. Time tracking, restaurants, SYSCOHADA accounting, cyber defence with CyberBrain: already in production at our clients.",

      "nav.services": "Services",
      "nav.demos": "Solutions",
      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.careers": "Careers",
      "nav.cta": "Let's talk about your project",
      "nav.toggle.open": "Open menu",
      "nav.toggle.close": "Close menu",

      "hero.title.l1": "We build your software.",
      "hero.title.l2": "And we keep it safe.",
      "hero.lead": "ForgeSafe brings three trades together: custom business software, cybersecurity with CyberBrain, our security operations centre, and digital consulting. Our tools already run at our clients' businesses, every day.",
      "hero.cta.primary": "See our solutions",
      "cta.book": "Book a 15-minute call",

      "trades.aria": "What we do and what we've built",
      "trades.gestion.title": "Business software",
      "trades.gestion.desc": "Business apps and ERPs built around how your company actually works.",
      "trades.gestion.i1": "Time tracking and payroll",
      "trades.gestion.i2": "Restaurant management",
      "trades.gestion.i3": "Multi-company accounting",
      "trades.cyber.title": "Cybersecurity",
      "trades.cyber.desc": "We monitor your systems, fix the weak spots and respond to attacks.",
      "trades.cyber.i1": "Security operations centre (SOC)",
      "trades.cyber.i2n": "Security audit",
      "trades.cyber.i2": "Computers, network and website",
      "trades.cyber.i3n": "Free scan",
      "trades.cyber.i3": "A check of your website",
      "trades.conseil.title": "Digital consulting",
      "trades.conseil.desc": "An online presence and internal tools that hold up.",
      "trades.conseil.i1n": "Websites",
      "trades.conseil.i1": "New builds and redesigns",
      "trades.conseil.i2n": "Content",
      "trades.conseil.i2": "Creation support",
      "trades.conseil.i3n": "Internal tools",
      "trades.conseil.i3": "Organisation and processes",

      "contact.or": "Or write to us directly",
      "contact.book": "Book a 15-minute call",
      "demos.card4.cta": "Discover CyberBrain",
      "demos.tag3": "In production",
      "demos.tag1": "Our product",
      "services.card3.link": "Talk about your online presence",
      "services.card2.link": "Discover CyberBrain",
      "services.card1.link": "See Kuwepo, CookAfrica and the ERP",
      "services.lead": "We build, we secure, we support: one point of contact, from the first conversation to follow-up after go-live.",
      "proof.4": "Real-time monitoring, detection and response",
      "proof.3": "Multi-company accounting, consolidated automatically",
      "proof.2": "Floor, kitchen, bar and till connected, in production every day",
      "proof.1": "Fraud-proof time tracking, deployed across several sites",
      "proof.title": "Already delivered, already in use",
      "links.cyberbrain": "https://cyberbrain.forgesafeds.org/en",
      "demos.card4.cta2": "Scan my website for free",
      "links.cyberbrain.scan": "https://cyberbrain.forgesafeds.org/en#scan-gratuit",
      "tc.cat": "Mobility",
      "tc.status": "Beta",
      "tc.title": "Trajets CI: getting around Côte d'Ivoire, step by step",
      "tc.desc": "From A to B, Trajets CI combines gbaka minibuses, woro-woro shared taxis, taxis, SOTRA buses and water buses, with the fare for each leg and the total. During the trip, the app guides you on screen and out loud, and finds another route if you go off course.",
      "tc.alt": "Trajets CI search screen on the map of Abidjan",
      "tc.p1": "Every kind of transport",
      "tc.p1d": "Gbaka, woro-woro, taxi, SOTRA bus and water bus compared",
      "tc.p2": "Spoken guidance",
      "tc.p2d": "Usable even by people who cannot read",
      "tc.p3": "Works offline",
      "tc.p3d": "Trips you have already viewed stay available",
      "tc.cta": "Discover Trajets CI",
      "tc.cta2": "Open the app",
      "scope.title": "What CyberBrain watches",
      "scope.1": "Antivirus",
      "scope.2": "Firewall and settings",
      "scope.3": "Updates and software",
      "scope.4": "Sign-ins and accounts",
      "scope.5": "Network traffic",
      "scope.6": "What you expose online",
      "report.aria": "Example CyberBrain report: antivirus on, firewall to fix, updates to schedule, one incident confirmed by an expert.",
      "report.org": "Your company",
      "report.example": "Example report",
      "report.c1": "Real-time antivirus",
      "report.c2": "Firewall off on 2 computers",
      "report.c3": "Windows updates overdue",
      "report.c4": "Password attempts on a server",
      "report.c5": "Unknown USB drive",
      "report.ok": "On",
      "report.fix": "To fix",
      "report.plan": "To schedule",
      "report.incident": "Incident",
      "report.blocked": "Blocked",
      "report.score": "Security score",
      "report.hint": "100 = nothing to fix",
      "report.kicker": "Incident confirmed by your expert",
      "report.story": "Repeated password attempts on the file server: source address blocked, high severity.",
      "cb.o1": "Free scan",
      "cb.o1d": "A security check of your website",
      "cb.o1p": "Free",
      "cb.o2": "Workstation",
      "cb.o2d": "The CyberBrain app on your computers",
      "cb.o2p": "Subscription",
      "cb.o3": "Enterprise",
      "cb.o3d": "The CyberBrain box on your premises",
      "cb.o3p": "On quote",
      "cb.f1": "fix and response actions",
      "cb.f2": "between two analyses of each computer",
      "cb.f3": "of incidents confirmed by an expert",
      "a11y.skip": "Skip to content",

      "services.title": "Three trades, one team.",
      "services.card1.title": "Business software",
      "services.card1.desc": "Business apps and ERPs built around how you actually work: on-site or remote management, multiple sites, multiple users. From order-taking to accounting, through stock and HR.",
      "services.card1.li1": "Custom business apps & ERPs",
      "services.card1.li2": "Multi-site management, online or offline",
      "services.card1.li3": "Real-time dashboards & reporting",
      "services.card2.title": "Cybersecurity and cyber defence",
      "services.card2.desc": "We protect your computers, servers and network with CyberBrain, our turnkey security operations centre (SOC). It finds the weak spots, fixes them and responds to attacks; our experts confirm every incident and explain it to you in plain language.",
      "services.card2.li1": "Real-time monitoring of your computers, servers and network",
      "services.card2.li2": "Security audit and a free scan of your website",
      "services.card2.li3": "Response to attacks, signed off by an expert",
      "services.card3.title": "Digital consulting",
      "services.card3.desc": "A complete, consistent digital presence: website, content, internal tools. We help structure your communication and processes so you gain efficiency and credibility.",
      "services.card3.li1": "Website creation & digital presence",
      "services.card3.li2": "Content creation support",
      "services.card3.li3": "Internal management systems setup",

      "demos.title": "Our solutions, in production.",
      "demos.lead": "A real look at what we build: our own products, and the systems we've delivered for clients.",
      "demos.card1.title": "Kuwepo: anti-fraud time tracking & HR",
      "demos.card1.desc": "No more paper sign-in sheets: employees clock in with their phone, cross-checking the site's QR code, company Wi-Fi and face recognition, so nobody can clock in for an absent colleague. Payroll calculates itself at month-end. This is Kuwepo, our own product, already running across multiple sites, for multiple companies.",
      "demos.card1.alt": "Demo preview: Kuwepo, anti-fraud time tracking and HR",
      "demos.card2.title": "Multi-company accounting ERP",
      "demos.card2.desc": "Two companies, one SYSCOHADA-compliant accounting system. Journals, trial balances and financial statements consolidate automatically by company. What used to take days of reconciliation now fits in a dashboard.",
      "demos.card2.alt": "Demo preview: multi-company accounting ERP",
      "demos.card3.title": "Restaurant management for CookAfrica",
      "demos.card3.desc": "An order taken at the table lands instantly in the kitchen and at the bar, each station bills its part, and everything reconciles at the register with no re-entry. It's the tool CookAfrica runs in production every day.",
      "demos.card3.alt": "Demo preview: CookAfrica restaurant management",
      "demos.card4.title": "CyberBrain: your turnkey security operations centre",
      "demos.card4.desc": "CyberBrain monitors your computers, servers and network in real time, checks antivirus and updates, enforces your security policy and responds to attacks. Our experts confirm every incident before you see it.",
      "demos.card4.alt": "Demo preview: CyberBrain, cybersecurity audit engine",
      "demos.note": "The videos are real clips, filmed at our clients' sites while they use the app day to day. Hover a card for a preview, click to watch it in full.",
      "demos.playAria": "Play the demo video",
      "demos.soonAria": "Video coming soon",

      "about.eyebrow": "Why ForgeSafe",
      "about.title": "Technical expertise, built for demanding environments",
      "about.p": "We combine software engineering, security and on-the-ground know-how to ship tools teams actually use every day, not mockups gathering dust. Patchy connectivity, teams spread across sites, needs that shift mid-project. That's our everyday, so we design for it from day one.",
      "about.point1.title": "Tailor-made",
      "about.point1.desc": "Every solution is built around your actual processes, not the other way around.",
      "about.point2.title": "Security built in",
      "about.point2.desc": "Cybersecurity isn't a bolt-on afterthought. It's part of the foundation.",
      "about.point3.title": "Ongoing support",
      "about.point3.desc": "Training, follow-up and updates after launch.",
      "about.infra.label": "Powered by",

      "team.cert_label": "Our experts are certified in",

      "contact.eyebrow": "Let's talk about your project",
      "contact.title": "Ready to secure and digitise your business?",
      "contact.lead": "Tell us what you need in a few lines, we'll get back to you quickly, usually within 24 to 48 hours.",
      "contact.label.email": "Email",
      "contact.form.name": "Full name",
      "contact.form.email": "Email",
      "contact.form.service": "Service you need",
      "contact.form.opt1": "Business software",
      "contact.form.opt2": "Cybersecurity (CyberBrain, audit)",
      "contact.form.opt3": "Digital consulting",
      "contact.form.opt4": "Other / not sure yet",
      "contact.form.message": "Your message",
      "contact.form.submit": "Send request",
      "contact.form.errorRequired": "Please fill in all required fields.",
      "contact.form.sending": "Sending…",
      "contact.form.success": "Thanks, your request has been sent. We'll get back to you within 24 to 48 hours.",
      "contact.form.fallback": "Automatic sending didn't go through: your email app is opening with the request pre-filled, just hit send.",

      "footer.rights": "All rights reserved.",
      "footer.registered": "Registered in England and Wales, company no.",
      "footer.privacy": "Privacy Policy",
      "footer.privacy.href": "/privacy",
      "footer.cookies": "Cookie settings",

      "cookies.dialog": "Your cookie choices",
      "cookies.title": "Your cookie choices",
      "cookies.text": "We use your browser's storage to run the site and remember your preferences. With your consent, we also use it to pick the language based on your country. Nothing for advertising.",
      "cookies.policy": "Learn more",
      "cookies.policy.href": "/privacy#cookies",
      "cookies.reject": "Reject all",
      "cookies.accept": "Accept all",
      "cookies.customize": "Choose category by category",
      "cookies.save": "Save my choices",
      "cookies.saved": "Your choices have been saved.",
      "cookies.necessary.title": "Necessary",
      "cookies.necessary.desc": "Remember your language and your cookie choices. The site doesn't work properly without them.",
      "cookies.always": "Always on",
      "cookies.preferences.title": "Automatic language",
      "cookies.preferences.desc": "On your first visit, we ask ipapi.co for your country, based on your IP address, to show the site in the right language. Nothing is stored.",
      "cookies.analytics.title": "Audience measurement",
      "cookies.analytics.desc": "Helps us see which pages are viewed, in aggregate, so we can improve the site.",

      "careers.meta.title": "Careers | ForgeSafe Security & Digital Solutions",
      "careers.meta.description": "Join ForgeSafe Security & Digital Solutions. Learn about our culture, how we hire, and send us a spontaneous application.",

      "careers.hero.eyebrow": "Careers",
      "careers.hero.title": "Build tomorrow's digital tools with us.",
      "careers.hero.lead": "We're a small team, directly involved in every project, from design to deployment at the client's site. If that way of working speaks to you, we want to meet you, even without an open role today.",

      "careers.why.eyebrow": "Our culture",
      "careers.why.title": "Why join us",
      "careers.why.card1.title": "Real, visible impact",
      "careers.why.card1.desc": "Our tools run in production at client sites within weeks. You see the effect of your work directly, not just in a backlog.",
      "careers.why.card2.title": "A small, empowering team",
      "careers.why.card2.desc": "No heavy hierarchy. Everyone owns their projects end to end, talks directly with clients, and sees their decisions genuinely count.",
      "careers.why.card3.title": "Varied work, demanding terrain",
      "careers.why.card3.desc": "Business management, cybersecurity, AI, consulting: you touch several disciplines, on infrastructure where connectivity and context impose real engineering constraints.",

      "careers.jobs.eyebrow": "Opportunities",
      "careers.jobs.title": "Open positions",
      "careers.jobs.lead": "The current state, in full transparency.",
      "careers.jobs.empty.title": "No open positions right now",
      "careers.jobs.empty.desc": "Our team is still small and we hire rarely, but always carefully. When a role opens, it'll be posted here first. In the meantime, a spontaneous application is the best way to get on our radar.",
      "careers.jobs.empty.cta1": "Send a spontaneous application",
      "careers.jobs.empty.cta2": "Contact us",
      "careers.jobs.empty.note": "Include a short note on what you'd like to build with us, and your CV or portfolio.",

      "careers.process.eyebrow": "What to expect",
      "careers.process.title": "How a hire usually goes",
      "careers.process.step1.title": "Spontaneous application",
      "careers.process.step1.desc": "You write to us directly: who you are, what you've built, what interests you about us.",
      "careers.process.step2.title": "Discovery call",
      "careers.process.step2.desc": "An informal call or meeting to understand what you're looking for and walk you through our current projects.",
      "careers.process.step3.title": "Practical case",
      "careers.process.step3.desc": "A concrete case close to our real projects, not a theoretical test disconnected from the field.",
      "careers.process.step4.title": "Fast decision",
      "careers.process.step4.desc": "We get back to you with a clear answer within a reasonable timeframe, whether or not a role is open."
    }
  };

  function applyLang(lang) {
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = dict[lang] && dict[lang][key];
      if (val !== undefined) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const spec = el.getAttribute("data-i18n-attr");
      spec.split(",").forEach((pair) => {
        const idx = pair.indexOf(":");
        if (idx === -1) return;
        const attr = pair.slice(0, idx).trim();
        const key = pair.slice(idx + 1).trim();
        const val = dict[lang] && dict[lang][key];
        if (val !== undefined) el.setAttribute(attr, val);
      });
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    window.__forgesafeLang = lang;
    document.dispatchEvent(new CustomEvent("forgesafe:lang", { detail: { lang } }));
  }

  function setLang(lang, persist) {
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    }
    applyLang(lang);
  }

  window.forgesafeI18n = {
    setLang,
    // Réapplique la langue courante : utile quand du contenu traduisible est ajouté après coup
    // (bandeau cookies).
    refresh: () => applyLang(window.__forgesafeLang || "fr"),
    t: (key) => {
      const lang = window.__forgesafeLang || "fr";
      return (dict[lang] && dict[lang][key]) || (dict.fr && dict.fr[key]) || key;
    }
  };

  // Choix de cookies (écrit par js/consent.js, même clé et même durée de validité).
  const CONSENT_KEY = "forgesafe-consent";
  const CONSENT_MAX_AGE = 1000 * 60 * 60 * 24 * 182;
  function readConsent() {
    try {
      const c = JSON.parse(localStorage.getItem(CONSENT_KEY));
      if (c && c.v === 1 && Date.now() - c.t < CONSENT_MAX_AGE) return c;
    } catch (e) {}
    return null;
  }

  // Langue d'après le pays (ipapi.co, à partir de l'adresse IP) : seulement avec l'accord
  // « Langue automatique » du bandeau cookies, et jamais si le visiteur a déjà choisi sa langue.
  function detectByCountry() {
    if (typeof fetch !== "function" || typeof AbortController === "undefined") return;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2500);
    fetch("https://ipapi.co/json/", { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        clearTimeout(timeout);
        if (!data || !data.country_code) return;
        let choiceMade = null;
        try { choiceMade = localStorage.getItem(STORAGE_KEY); } catch (e) {}
        if (choiceMade) return;
        if (ANGLOPHONE_COUNTRIES.indexOf(data.country_code) !== -1) {
          setLang("en", false);
        }
      })
      .catch(() => {
        clearTimeout(timeout);
      });
  }

  // Pages écrites dans une seule langue (politique de confidentialité : /privacy en anglais,
  // /confidentialite en français) : <html data-page-lang="en" data-alt-href="/confidentialite">.
  // La langue y est imposée, et le bouton de l'autre langue ouvre la page traduite.
  const pageLang = document.documentElement.dataset.pageLang;
  const altHref = document.documentElement.dataset.altHref;

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (pageLang && btn.dataset.lang !== pageLang && altHref) {
        try { localStorage.setItem(STORAGE_KEY, btn.dataset.lang); } catch (e) {}
        window.location.href = altHref;
        return;
      }
      setLang(btn.dataset.lang, true);
    });
  });

  if (pageLang) {
    applyLang(pageLang);
    return;
  }

  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}

  if (saved === "fr" || saved === "en") {
    applyLang(saved);
  } else {
    applyLang("fr");

    const browserLang = ((navigator.language || navigator.userLanguage || "fr") + "").slice(0, 2).toLowerCase();
    if (browserLang === "en") {
      setLang("en", false);
    }

    const consent = readConsent();
    if (consent && consent.preferences) {
      detectByCountry();
    } else {
      // Accord donné plus tard, depuis le bandeau : on détecte à ce moment-là.
      document.addEventListener("forgesafe:consent", function onConsent(e) {
        if (!e.detail || !e.detail.preferences) return;
        document.removeEventListener("forgesafe:consent", onConsent);
        let choiceMade = null;
        try { choiceMade = localStorage.getItem(STORAGE_KEY); } catch (err) {}
        if (!choiceMade) detectByCountry();
      });
    }
  }
})();
