(() => {
  "use strict";

  const STORAGE_KEY = "forgesafe-lang";
  const ANGLOPHONE_COUNTRIES = ["GB", "US", "CA", "AU", "NZ", "IE"];

  const dict = {
    fr: {
      "meta.title": "ForgeSafe | Logiciels de gestion, cybersécurité, conseil digital",
      "meta.description": "ForgeSafe construit vos logiciels de gestion et les sécurise. Pointage, restauration, comptabilité SYSCOHADA, cyberdéfense avec CyberBrain, sites web : nos services et leurs prix.",

      "a11y.skip": "Aller au contenu",

      "nav.demos": "Solutions",
      "nav.about": "À propos",
      "nav.contact": "Contact",
      "nav.careers": "Carrières",
      "nav.toggle.open": "Ouvrir le menu",
      "nav.toggle.close": "Fermer le menu",
      "nav.pricing": "Tarifs",

      "cta.book": "Réserver 15 minutes",

      "links.cyberbrain": "https://cyberbrain.forgesafeds.org/fr",
      "links.cyberbrain.scan": "https://cyberbrain.forgesafeds.org/fr#scan-gratuit",

      "hero.title.l1": "On construit vos logiciels.",
      "hero.title.l2": "Et on les sécurise.",
      "hero.lead": "Logiciels de gestion, cybersécurité et conseil digital : une seule équipe, et des outils que nos clients utilisent déjà tous les jours.",
      "hero.cta.prices": "Voir les tarifs",

      "trades.aria": "Nos métiers et nos solutions",
      "trades.gestion.title": "Logiciels de gestion",
      "trades.cyber.title": "Cybersécurité",
      "trades.conseil.title": "Conseil digital",
      "trades.gestion.list": "Kuwepo, CookAfrica, ERP SYSCOHADA",
      "trades.cyber.list": "CyberBrain, audit, scan de votre site",
      "trades.conseil.list": "Sites web, contenu, outils internes",

      "say.aria": "Ce que font nos logiciels",
      "say.0": "Nos logiciels",
      "say.1": "prennent les commandes au restaurant,",
      "say.2": "font pointer les équipes,",
      "say.3": "tiennent la comptabilité et",
      "say.4": "surveillent les ordinateurs de l’entreprise.",

      "demos.card4.cta": "Découvrir CyberBrain",
      "demos.card4.cta2": "Scanner mon site gratuitement",
      "demos.title": "Nos solutions, en production.",
      "demos.lead": "Nos propres produits et les systèmes livrés à nos clients. Les écrans et les vidéos viennent des vraies applications.",

      "soft.kuwepo.kind": "Pointage et RH, notre produit",
      "soft.kuwepo.desc": "Chaque employé pointe avec son téléphone. Kuwepo croise le QR code du site, le Wi-Fi de l’entreprise et la reconnaissance faciale : impossible de pointer pour un collègue absent. La paie se calcule en fin de mois.",
      "soft.kuwepo.video": "Voir la vidéo, 1 min",
      "soft.kuwepo.ask": "Parler de Kuwepo",
      "soft.kuwepo.alt": "Écran de connexion de Kuwepo sur téléphone",
      "soft.cook.kind": "Gestion de restaurant, utilisée chaque jour",
      "soft.cook.desc": "La commande prise en salle arrive aussitôt en cuisine et au bar. Chaque poste traite sa part, et tout se retrouve à la caisse sans rien ressaisir.",
      "soft.cook.video": "Voir la vidéo, 2 min",
      "soft.cook.ask": "Parler de CookAfrica",
      "soft.cook.alt": "Une commande de la table 5 : saisie en salle, puis affichée en cuisine et à la caisse",
      "soft.erp.kind": "Comptabilité de plusieurs sociétés",
      "soft.erp.desc": "Journaux, balances et états financiers, par société et consolidés automatiquement, aux normes SYSCOHADA. Ce qui demandait des jours de rapprochement tient dans un tableau de bord.",
      "soft.erp.video": "Voir la vidéo, 1 min",
      "soft.erp.ask": "Parler de l’ERP",
      "soft.erp.alt": "Balance générale dans l’ERP comptable",

      "player.aria": "Vidéo de démonstration",
      "player.close": "Fermer la vidéo",

      "night.title.l1": "CyberBrain surveille.",
      "night.title.l2": "Nos experts confirment.",
      "night.lead": "Notre centre de cyberdéfense suit vos ordinateurs, vos serveurs et votre réseau en temps réel, et riposte aux attaques. Un expert vérifie chaque incident, puis vous l’explique en langage clair.",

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
      "report.c5": "Clé USB inconnue",
      "report.ok": "Actif",
      "report.fix": "À corriger",
      "report.plan": "À planifier",
      "report.blocked": "Bloquée",
      "report.kicker": "Incident confirmé par votre expert",
      "report.story": "Essais de mots de passe répétés sur le serveur de fichiers : adresse source bloquée, gravité élevée.",

      "cb.f1": "actions de correction et de riposte",
      "cb.f2": "entre deux analyses de chaque ordinateur",
      "cb.f3": "des incidents confirmés par un expert",

      "conseil.title": "Votre site, vos réseaux, vos outils.",
      "conseil.desc": "Nous créons votre site, nous aidons à produire votre contenu et nous mettons en place les outils internes dont votre équipe a besoin.",

      "services.card3.link": "Parler de votre présence digitale",
      "conseil.url": "trajetsci.forgesafeds.org",
      "services.card3.alt": "Le site de Trajets CI, conçu par ForgeSafe",

      "tc.desc": "De A à B, Trajets CI combine gbaka, woro-woro, taxi, bus SOTRA et bateau-bus, avec le prix de chaque tronçon. Pendant le trajet, l’appli guide à l’écran et à voix haute.",
      "tc.alt": "Trajets CI : les moyens de transport comparés entre Angré et Gare Sud, avec leur prix",
      "tc.p1": "Tous les transports comparés",
      "tc.p2": "Guidage à voix haute, même sans savoir lire",
      "tc.p3": "Trajets déjà consultés disponibles hors ligne",
      "tc.cta": "Découvrir Trajets CI",
      "tc.cta2": "Ouvrir l’appli",
      "tc.kind": "Se déplacer en Côte d’Ivoire, notre produit en version bêta",

      "pricing.title": "Nos services et leurs prix.",
      "pricing.lead": "Ces prix sont des points de départ. Le montant exact est fixé avec vous, avant de commencer.",
      "pricing.kuwepo": "Kuwepo",
      "pricing.kuwepo.d": "Pointage anti-fraude et paie calculée en fin de mois",
      "pricing.resto": "Gestion de restaurant",
      "pricing.resto.d": "Salle, cuisine, bar et caisse reliés",
      "pricing.erp": "ERP comptable",
      "pricing.erp.d": "Comptabilité SYSCOHADA d’une ou plusieurs sociétés",
      "pricing.custom": "Logiciel sur mesure",
      "pricing.custom.d": "Une application construite autour de votre activité",
      "pricing.scan": "Scan de votre site",
      "pricing.scan.d": "Le diagnostic de sécurité de votre site web",
      "pricing.poste": "CyberBrain Poste",
      "pricing.poste.d": "L’application CyberBrain sur vos ordinateurs",
      "pricing.box": "CyberBrain Entreprise",
      "pricing.box.d": "Le boîtier CyberBrain installé chez vous",
      "pricing.audit": "Audit de sécurité",
      "pricing.audit.d": "Vos postes, votre réseau et votre site web",
      "pricing.site": "Site web",
      "pricing.site.d": "Création ou refonte de votre site",
      "pricing.content": "Contenu et réseaux",
      "pricing.content.d": "Aide à la création pour TikTok, Facebook, Instagram et WhatsApp",
      "pricing.tools": "Outils internes",
      "pricing.tools.d": "Organisation de vos processus et mise en place des outils",
      "pricing.vat": "Affichage des prix",
      "pricing.ht": "Hors TVA",
      "pricing.ttc": "TVA comprise",
      "pricing.calc": "Calculer mon total",
      "pricing.sanstva": "Aucune TVA ne s’ajoute à ces prix.",
      "calc.title": "Calculez votre total.",
      "calc.lead": "Cochez ce qu’il vous faut, le total se met à jour tout seul.",
      "calc.less": "Moins",
      "calc.more": "Plus",
      "calc.employee": "employé",
      "calc.employees": "employés",
      "calc.employees.n": "Nombre d’employés",
      "calc.computer": "ordinateur",
      "calc.computers": "ordinateurs",
      "calc.computers.n": "Nombre d’ordinateurs",
      "calc.billing": "Paiement",
      "calc.monthly": "Au mois",
      "calc.yearly": "À l’année",
      "calc.where": "Votre entreprise est",
      "calc.uk": "Au Royaume-Uni",
      "calc.abroad": "Ailleurs",
      "calc.per.mois": "Chaque mois",
      "calc.per.an": "Chaque année",
      "calc.per.fois": "Une seule fois",
      "calc.subtotal": "Sous-total hors TVA",
      "calc.vat": "TVA",
      "calc.vat.none": "TVA britannique",
      "calc.empty": "Cochez au moins un service pour voir votre total.",
      "calc.send": "Demander ce devis",
      "calc.note": "Estimation à partir de nos prix de départ. Le montant exact est fixé avec vous.",
      "calc.note.sanstva": "Aucune TVA à ajouter : ForgeSafe n’est pas enregistrée à la TVA. Estimation à partir de nos prix de départ, le montant exact est fixé avec vous.",
      "calc.note.hors": "La TVA britannique n’est en principe pas facturée aux entreprises hors du Royaume-Uni. Les taxes de votre pays peuvent s’appliquer.",
      "calc.msg": "Bonjour, je souhaite un devis pour : {liste}. Estimation du site : {sommes}.",
      "calc.msg.mois": "par mois",
      "calc.msg.an": "par an",
      "calc.msg.fois": "une seule fois",
      "calc.msg.ttc": "TVA comprise",
      "calc.msg.hors": "sans TVA britannique",

      "about.title": "Conçu pour le terrain : la connexion qui coupe, les équipes sur plusieurs sites, les besoins qui changent.",
      "about.point1.title": "Sur mesure",
      "about.point1.desc": "Chaque solution est conçue autour de vos processus réels.",
      "about.point2.title": "Sécurité intégrée",
      "about.point2.desc": "La cybersécurité fait partie du projet dès le premier jour.",
      "about.point3.title": "Accompagnement continu",
      "about.point3.desc": "Formation, suivi et évolutions après le déploiement.",
      "about.infra.label": "Propulsé par",

      "team.cert_label": "Nos experts sont certifiés",

      "contact.write": "Nous écrire",
      "contact.meta.title": "Contact | ForgeSafe",
      "contact.meta.description": "Écrivez à ForgeSafe ou réservez un appel de 15 minutes. Siège social : 128 City Road, Londres.",
      "plan.title": "Siège social",
      "plan.country": "Royaume-Uni",
      "plan.open": "Ouvrir dans Google Maps",
      "plan.alt": "Plan du quartier : 128 City Road, près d’Old Street, à Londres",
      "pricing.meta.title": "Tarifs | ForgeSafe",
      "pricing.meta.description": "Les prix de ForgeSafe : logiciels de gestion, cybersécurité, site web et contenu. Cochez ce qu’il vous faut et calculez votre total.",
      "contact.or": "Ou écrivez-nous directement",
      "contact.title": "Dites-nous ce qu’il vous faut.",
      "contact.lead": "Quelques lignes suffisent. Nous répondons généralement sous 24 à 48 h.",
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
      "contact.form.fallback": "L’envoi automatique n’a pas abouti : votre messagerie s’ouvre avec la demande pré-remplie, il vous suffit de l’envoyer.",
      "contact.about": "Bonjour, je suis intéressé(e) par : {offre}.",

      "footer.registered": "Immatriculée en Angleterre et au pays de Galles, n°",
      "footer.privacy": "Politique de confidentialité",
      "footer.privacy.href": "/confidentialite",
      "footer.cookies": "Gérer les cookies",

      "cookies.dialog": "Vos choix de cookies",
      "cookies.title": "Vos choix de cookies",
      "cookies.text": "On utilise le stockage de votre navigateur pour faire fonctionner le site et retenir vos préférences. Avec votre accord, on s’en sert aussi pour choisir la langue selon votre pays. Rien de publicitaire.",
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
      "cookies.preferences.desc": "À votre première visite, on demande votre pays au service ipapi.co, à partir de votre adresse IP, pour afficher le site dans la bonne langue. Rien n’est conservé.",
      "cookies.analytics.title": "Mesure d’audience",
      "cookies.analytics.desc": "Nous aide à savoir quelles pages sont consultées, de façon agrégée, pour améliorer le site.",

      "careers.meta.title": "Carrières | ForgeSafe Security & Digital Solutions",
      "careers.meta.description": "Rejoignez ForgeSafe Security & Digital Solutions. Découvrez notre culture, notre façon de recruter, et envoyez-nous une candidature spontanée.",
      "careers.hero.eyebrow": "Carrières",
      "careers.hero.title": "Construisez avec nous les outils numériques de demain.",
      "careers.hero.lead": "Nous sommes une équipe restreinte, directement impliquée dans chaque projet, de la conception au déploiement chez le client. Si cette façon de travailler vous parle, nous voulons vous rencontrer, même sans poste ouvert aujourd’hui.",
      "careers.why.title": "Pourquoi nous rejoindre",
      "careers.why.card1.title": "Un impact concret et visible",
      "careers.why.card1.desc": "Nos outils tournent en production chez nos clients dès les premières semaines. Vous voyez directement l’effet de votre travail sur le terrain, pas seulement dans un backlog.",
      "careers.why.card2.title": "Une équipe restreinte, responsabilisante",
      "careers.why.card2.desc": "Pas de hiérarchie lourde. Chacun porte ses projets de bout en bout, échange directement avec les clients, et voit ses décisions compter réellement.",
      "careers.why.card3.title": "Des sujets variés, un terrain exigeant",
      "careers.why.card3.desc": "Gestion d’activités, cybersécurité, conseil digital : vous touchez à plusieurs disciplines, sur des infrastructures où la connectivité et le contexte imposent de vraies contraintes d’ingénierie.",
      "careers.jobs.title": "Postes ouverts",
      "careers.jobs.lead": "L’état actuel, en toute transparence.",
      "careers.jobs.empty.title": "Aucun poste ouvert pour le moment",
      "careers.jobs.empty.desc": "Notre équipe est encore petite et nous recrutons rarement, mais toujours avec soin. Quand un poste s’ouvrira, il sera publié ici en premier. En attendant, une candidature spontanée reste le meilleur moyen d’entrer en contact avec nous.",
      "careers.jobs.empty.cta1": "Envoyer une candidature spontanée",
      "careers.jobs.empty.cta2": "Nous contacter",
      "careers.jobs.empty.note": "Joignez un bref message sur ce que vous aimeriez construire avec nous, et votre CV ou portfolio.",
      "careers.process.title": "Comment se déroule un recrutement",
      "careers.process.step1.title": "Candidature spontanée",
      "careers.process.step1.desc": "Vous nous écrivez directement : qui vous êtes, ce que vous avez construit, ce qui vous intéresse chez nous.",
      "careers.process.step2.title": "Échange découverte",
      "careers.process.step2.desc": "Un appel ou une rencontre informelle pour comprendre vos attentes et vous présenter nos projets en cours.",
      "careers.process.step3.title": "Mise en situation",
      "careers.process.step3.desc": "Un cas concret, proche de nos projets réels, pas un test théorique déconnecté du terrain.",
      "careers.process.step4.title": "Décision rapide",
      "careers.process.step4.desc": "Nous revenons vers vous avec une réponse claire, dans un délai raisonnable, qu’il y ait un poste ouvert ou non.",
    },

    en: {
      "meta.title": "ForgeSafe | Business software, cybersecurity, digital consulting",
      "meta.description": "ForgeSafe builds your business software and keeps it secure. Time tracking, restaurants, SYSCOHADA accounting, cyber defence with CyberBrain, websites: our services and their prices.",

      "a11y.skip": "Skip to content",

      "nav.demos": "Solutions",
      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.careers": "Careers",
      "nav.toggle.open": "Open menu",
      "nav.toggle.close": "Close menu",
      "nav.pricing": "Pricing",

      "cta.book": "Book a 15-minute call",

      "links.cyberbrain": "https://cyberbrain.forgesafeds.org/en",
      "links.cyberbrain.scan": "https://cyberbrain.forgesafeds.org/en#scan-gratuit",

      "hero.title.l1": "We build your software.",
      "hero.title.l2": "And we keep it safe.",
      "hero.lead": "Business software, cybersecurity and digital consulting: one team, and tools our clients already use every day.",
      "hero.cta.prices": "See our prices",

      "trades.aria": "What we do and what we’ve built",
      "trades.gestion.title": "Business software",
      "trades.cyber.title": "Cybersecurity",
      "trades.conseil.title": "Digital consulting",
      "trades.gestion.list": "Kuwepo, CookAfrica, SYSCOHADA ERP",
      "trades.cyber.list": "CyberBrain, audits, website scan",
      "trades.conseil.list": "Websites, content, internal tools",

      "say.aria": "What our software does",
      "say.0": "Our software",
      "say.1": "takes the orders in restaurants,",
      "say.2": "clocks teams in,",
      "say.3": "keeps the books and",
      "say.4": "watches over company computers.",

      "demos.card4.cta": "Discover CyberBrain",
      "demos.card4.cta2": "Scan my website for free",
      "demos.title": "Our solutions, in production.",
      "demos.lead": "Our own products and the systems we have delivered to clients.",

      "soft.kuwepo.kind": "Time tracking and HR, our own product",
      "soft.kuwepo.desc": "Employees clock in with their phone. Kuwepo cross-checks the site’s QR code, the company Wi-Fi and face recognition, so nobody can clock in for an absent colleague. Payroll is worked out at month-end.",
      "soft.kuwepo.video": "Watch the video, 1 min",
      "soft.kuwepo.ask": "Ask about Kuwepo",
      "soft.kuwepo.alt": "Kuwepo sign-in screen on a phone",
      "soft.cook.kind": "Restaurant management, used every day",
      "soft.cook.desc": "An order taken at the table lands in the kitchen and at the bar straight away. Each station handles its part, and everything meets at the till with nothing to retype.",
      "soft.cook.video": "Watch the video, 2 min",
      "soft.cook.ask": "Ask about CookAfrica",
      "soft.cook.alt": "An order from table 5: entered on the floor, then shown in the kitchen and at the till",
      "soft.erp.kind": "Accounting for several companies",
      "soft.erp.desc": "Journals, trial balances and financial statements, per company and consolidated automatically, to SYSCOHADA standards. Days of reconciliation now fit in one dashboard.",
      "soft.erp.video": "Watch the video, 1 min",
      "soft.erp.ask": "Ask about the ERP",
      "soft.erp.alt": "Trial balance in the accounting ERP",

      "player.aria": "Demo video",
      "player.close": "Close the video",

      "night.title.l1": "CyberBrain watches.",
      "night.title.l2": "Our experts confirm.",
      "night.lead": "Our security operations centre follows your computers, servers and network in real time, and responds to attacks. An expert checks every incident, then explains it to you in plain language.",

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
      "report.c5": "Unknown USB drive",
      "report.ok": "On",
      "report.fix": "To fix",
      "report.plan": "To schedule",
      "report.blocked": "Blocked",
      "report.kicker": "Incident confirmed by your expert",
      "report.story": "Repeated password attempts on the file server: source address blocked, high severity.",

      "cb.f1": "fix and response actions",
      "cb.f2": "between two analyses of each computer",
      "cb.f3": "of incidents confirmed by an expert",

      "conseil.title": "Your website, your channels, your tools.",
      "conseil.desc": "We build your website, help you produce your content and set up the internal tools your team needs.",

      "services.card3.link": "Talk about your online presence",
      "conseil.url": "cyberbrain.forgesafeds.org",
      "services.card3.alt": "The CyberBrain website, built by ForgeSafe",

      "tc.desc": "From A to B, Trajets CI combines gbaka minibuses, woro-woro shared taxis, taxis, SOTRA buses and water buses, with the fare for each leg. During the trip, the app guides you on screen and out loud.",
      "tc.alt": "Trajets CI: transport options compared between Angré and Gare Sud, with their fares",
      "tc.p1": "Every kind of transport compared",
      "tc.p2": "Spoken guidance, even for people who cannot read",
      "tc.p3": "Trips already viewed stay available offline",
      "tc.cta": "Discover Trajets CI",
      "tc.cta2": "Open the app",
      "tc.kind": "Getting around Côte d’Ivoire, our own product, in beta",

      "pricing.title": "Our services, with prices.",
      "pricing.lead": "These are starting prices. We agree the exact amount with you before any work begins.",
      "pricing.kuwepo": "Kuwepo",
      "pricing.kuwepo.d": "Fraud-proof time tracking, with payroll worked out at month-end",
      "pricing.resto": "Restaurant management",
      "pricing.resto.d": "Floor, kitchen, bar and till connected",
      "pricing.erp": "Accounting ERP",
      "pricing.erp.d": "SYSCOHADA accounting for one or several companies",
      "pricing.custom": "Custom software",
      "pricing.custom.d": "An app built around the way you work",
      "pricing.scan": "Website scan",
      "pricing.scan.d": "A security check of your website",
      "pricing.poste": "CyberBrain Workstation",
      "pricing.poste.d": "The CyberBrain app on your computers",
      "pricing.box": "CyberBrain Enterprise",
      "pricing.box.d": "The CyberBrain box on your premises",
      "pricing.audit": "Security audit",
      "pricing.audit.d": "Your computers, your network and your website",
      "pricing.site": "Website",
      "pricing.site.d": "A new website or a redesign",
      "pricing.content": "Content and social media",
      "pricing.content.d": "Creation support for TikTok, Facebook, Instagram and WhatsApp",
      "pricing.tools": "Internal tools",
      "pricing.tools.d": "Organising your processes and setting up the tools",
      "pricing.vat": "Price display",
      "pricing.ht": "Excl. VAT",
      "pricing.ttc": "Incl. VAT",
      "pricing.calc": "Work out my total",
      "pricing.sanstva": "No VAT is added to these prices.",
      "calc.title": "Work out your total.",
      "calc.lead": "Tick what you need and the total updates as you go.",
      "calc.less": "Fewer",
      "calc.more": "More",
      "calc.employee": "employee",
      "calc.employees": "employees",
      "calc.employees.n": "Number of employees",
      "calc.computer": "computer",
      "calc.computers": "computers",
      "calc.computers.n": "Number of computers",
      "calc.billing": "Billing",
      "calc.monthly": "Monthly",
      "calc.yearly": "Yearly",
      "calc.where": "Your business is",
      "calc.uk": "In the UK",
      "calc.abroad": "Outside the UK",
      "calc.per.mois": "Each month",
      "calc.per.an": "Each year",
      "calc.per.fois": "One-off",
      "calc.subtotal": "Subtotal excl. VAT",
      "calc.vat": "VAT",
      "calc.vat.none": "UK VAT",
      "calc.empty": "Tick at least one service to see your total.",
      "calc.send": "Request this quote",
      "calc.note": "An estimate based on our starting prices. We agree the exact amount with you.",
      "calc.note.sanstva": "No VAT to add: ForgeSafe isn’t VAT registered. This is an estimate based on our starting prices, and we agree the exact amount with you.",
      "calc.note.hors": "UK VAT isn’t normally charged to businesses outside the UK. Taxes in your own country may apply.",
      "calc.msg": "Hello, I would like a quote for: {liste}. Website estimate: {sommes}.",
      "calc.msg.mois": "per month",
      "calc.msg.an": "per year",
      "calc.msg.fois": "one-off",
      "calc.msg.ttc": "including VAT",
      "calc.msg.hors": "with no UK VAT",

      "about.title": "Built for real conditions: patchy connections, teams across several sites, needs that keep changing.",
      "about.point1.title": "Tailor-made",
      "about.point1.desc": "Every solution is built around the way you actually work.",
      "about.point2.title": "Security built in",
      "about.point2.desc": "Cybersecurity is part of the project from day one.",
      "about.point3.title": "Ongoing support",
      "about.point3.desc": "Training, follow-up and updates after launch.",
      "about.infra.label": "Powered by",

      "team.cert_label": "Our experts are certified in",

      "contact.write": "Write to us",
      "contact.meta.title": "Contact | ForgeSafe",
      "contact.meta.description": "Write to ForgeSafe or book a 15-minute call. Registered office: 128 City Road, London.",
      "plan.title": "Registered office",
      "plan.country": "United Kingdom",
      "plan.open": "Open in Google Maps",
      "plan.alt": "Street map: 128 City Road, near Old Street, London",
      "pricing.meta.title": "Pricing | ForgeSafe",
      "pricing.meta.description": "ForgeSafe prices: business software, cybersecurity, websites and content. Tick what you need and work out your total.",
      "contact.or": "Or write to us directly",
      "contact.title": "Tell us what you need.",
      "contact.lead": "A few lines are enough. We usually reply within 24 to 48 hours.",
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
      "contact.form.success": "Thanks, your request has been sent. We’ll get back to you within 24 to 48 hours.",
      "contact.form.fallback": "Automatic sending didn’t go through: your email app is opening with the request pre-filled, just hit send.",
      "contact.about": "Hello, I am interested in: {offre}.",

      "footer.registered": "Registered in England and Wales, company no.",
      "footer.privacy": "Privacy Policy",
      "footer.privacy.href": "/privacy",
      "footer.cookies": "Cookie settings",

      "cookies.dialog": "Your cookie choices",
      "cookies.title": "Your cookie choices",
      "cookies.text": "We use your browser’s storage to run the site and remember your preferences. With your consent, we also use it to pick the language based on your country. Nothing for advertising.",
      "cookies.policy": "Learn more",
      "cookies.policy.href": "/privacy#cookies",
      "cookies.reject": "Reject all",
      "cookies.accept": "Accept all",
      "cookies.customize": "Choose category by category",
      "cookies.save": "Save my choices",
      "cookies.saved": "Your choices have been saved.",
      "cookies.necessary.title": "Necessary",
      "cookies.necessary.desc": "Remember your language and your cookie choices. The site doesn’t work properly without them.",
      "cookies.always": "Always on",
      "cookies.preferences.title": "Automatic language",
      "cookies.preferences.desc": "On your first visit, we ask ipapi.co for your country, based on your IP address, to show the site in the right language. Nothing is stored.",
      "cookies.analytics.title": "Audience measurement",
      "cookies.analytics.desc": "Helps us see which pages are viewed, in aggregate, so we can improve the site.",

      "careers.meta.title": "Careers | ForgeSafe Security & Digital Solutions",
      "careers.meta.description": "Join ForgeSafe Security & Digital Solutions. Learn about our culture, how we hire, and send us a spontaneous application.",
      "careers.hero.eyebrow": "Careers",
      "careers.hero.title": "Build tomorrow’s digital tools with us.",
      "careers.hero.lead": "We’re a small team, directly involved in every project, from design to deployment at the client’s site. If that way of working speaks to you, we want to meet you, even without an open role today.",
      "careers.why.title": "Why join us",
      "careers.why.card1.title": "Real, visible impact",
      "careers.why.card1.desc": "Our tools run in production at client sites within weeks. You see the effect of your work directly, not just in a backlog.",
      "careers.why.card2.title": "A small, empowering team",
      "careers.why.card2.desc": "No heavy hierarchy. Everyone owns their projects end to end, talks directly with clients, and sees their decisions genuinely count.",
      "careers.why.card3.title": "Varied work, demanding terrain",
      "careers.why.card3.desc": "Business management, cybersecurity, digital consulting: you touch several disciplines, on infrastructure where connectivity and context impose real engineering constraints.",
      "careers.jobs.title": "Open positions",
      "careers.jobs.lead": "The current state, in full transparency.",
      "careers.jobs.empty.title": "No open positions right now",
      "careers.jobs.empty.desc": "Our team is still small and we hire rarely, but always carefully. When a role opens, it’ll be posted here first. In the meantime, a spontaneous application is the best way to get on our radar.",
      "careers.jobs.empty.cta1": "Send a spontaneous application",
      "careers.jobs.empty.cta2": "Contact us",
      "careers.jobs.empty.note": "Include a short note on what you’d like to build with us, and your CV or portfolio.",
      "careers.process.title": "How a hire usually goes",
      "careers.process.step1.title": "Spontaneous application",
      "careers.process.step1.desc": "You write to us directly: who you are, what you’ve built, what interests you about us.",
      "careers.process.step2.title": "Discovery call",
      "careers.process.step2.desc": "An informal call or meeting to understand what you’re looking for and walk you through our current projects.",
      "careers.process.step3.title": "Practical case",
      "careers.process.step3.desc": "A concrete case close to our real projects, not a theoretical test disconnected from the field.",
      "careers.process.step4.title": "Fast decision",
      "careers.process.step4.desc": "We get back to you with a clear answer within a reasonable timeframe, whether or not a role is open.",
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

    // Images qui contiennent du texte : une version par langue (data-src-en).
    document.querySelectorAll("img[data-src-en]").forEach((img) => {
      if (!img.dataset.srcFr) img.dataset.srcFr = img.getAttribute("src");
      const src = lang === "en" ? img.dataset.srcEn : img.dataset.srcFr;
      if (img.getAttribute("src") !== src) img.setAttribute("src", src);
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
