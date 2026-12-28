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
      "hero.cta.prices": "Voir les tarifs",

      "trades.gestion.title": "Logiciels de gestion",
      "trades.cyber.title": "Cybersécurité",

      "demos.card4.cta": "Découvrir CyberBrain",
      "demos.card4.cta2": "Scanner mon site gratuitement",

      "soft.kuwepo.video": "Voir la vidéo, 1 min",
      "soft.kuwepo.ask": "Parler de Kuwepo",
      "soft.cook.video": "Voir la vidéo, 2 min",
      "soft.cook.ask": "Parler de CookAfrica",
      "soft.erp.video": "Voir la vidéo, 1 min",
      "soft.erp.ask": "Parler de l’ERP",

      "player.aria": "Vidéo de démonstration",
      "player.close": "Fermer la vidéo",

      "tc.alt": "Trajets CI : les moyens de transport comparés entre Angré et Gare Sud, avec leur prix",
      "tc.cta": "Découvrir Trajets CI",
      "tc.cta2": "Ouvrir l’appli",

      "pricing.title": "Nos services et leurs prix.",
      "pricing.lead": "Ces prix sont des points de départ. Le montant exact est fixé avec vous, avant de commencer.",
      "pricing.kuwepo": "Kuwepo Essentiel",
      "pricing.kuwepo.d": "Jusqu’à 20 employés, 1 établissement ; pointage QR, Wi-Fi et reconnaissance faciale, paie calculée en fin de mois. Mise en place chiffrée séparément.",
      "pricing.kuwepo.pro": "Kuwepo Pro",
      "pricing.kuwepo.pro.d": "Tout Essentiel, jusqu’à 100 employés et 3 établissements ; tableaux de bord par site et équipe, formation et assistance prioritaire sous 24 h. Mise en place chiffrée séparément.",
      "pricing.kuwepo.enterprise": "Kuwepo Entreprise",
      "pricing.kuwepo.enterprise.d": "Plus de 100 employés, établissements illimités ; règles de paie adaptées, intégration comptable/ERP, formation sur site et interlocuteur dédié. Mise en place chiffrée séparément.",
      "pricing.resto": "Gestion de restaurant",
      "pricing.resto.d": "Salle, cuisine, bar et caisse reliés",
      "pricing.erp": "ERP comptable",
      "pricing.erp.d": "Comptabilité SYSCOHADA d’une ou plusieurs sociétés",
      "pricing.custom": "Petit logiciel métier",
      "pricing.custom.d": "Une première version, avec un périmètre défini avant le démarrage",
      "pricing.portal": "Portail ou projet complexe",
      "pricing.portal.d": "Cadrage, sécurité et fonctionnalités chiffrés selon votre besoin",
      "pricing.scan": "Scan de votre site",
      "pricing.scan.d": "Le diagnostic de sécurité de votre site web",
      "pricing.poste": "CyberBrain Poste",
      "pricing.poste.d": "Jusqu’à 3 ordinateurs par organisation ; vérifications toutes les 6 h, corrections en un clic et assistant IA. Sans boîtier ni expert référent.",
      "pricing.box": "CyberBrain Entreprise",
      "pricing.box.d": "Boîtier sur site pour protéger votre parc et votre réseau, avec politique de sécurité, riposte et expert référent",
      "pricing.audit": "Diagnostic de sécurité ciblé",
      "pricing.audit.d": "Un périmètre défini ensemble, avec constats et priorités d’action",
      "pricing.audit.full": "Audit multi-systèmes",
      "pricing.audit.full.d": "Réseau, postes et applications : périmètre chiffré après échange",
      "pricing.site": "Site vitrine essentiel",
      "pricing.site.d": "Un site compact ; pages et contenus définis avant démarrage",
      "pricing.site.custom": "Site web sur mesure",
      "pricing.site.custom.d": "Pour un site plus riche, avec fonctionnalités et périmètre cadrés",
      "pricing.content": "Contenu et réseaux",
      "pricing.content.d": "Forfait mensuel ; volume et plateformes convenus avant démarrage",
      "pricing.tools": "Outils internes",
      "pricing.tools.d": "Organisation de vos processus et mise en place des outils",
      "pricing.vat": "Affichage des prix",
      "pricing.ht": "Hors TVA",
      "pricing.ttc": "TVA comprise",
      "pricing.calc": "Calculer mon total",
      "pricing.sanstva": "Aucune TVA ne s’ajoute à ces prix.",
      "packages.kuwepo.aria": "Forfaits Kuwepo",
      "packages.cyber.aria": "Offres CyberBrain",
      "packages.business.aria": "Offres logiciels de gestion",
      "packages.recommended": "Recommandé",
      "packages.for.smallteams": "Pour petites équipes",
      "packages.syscohada": "SYSCOHADA révisé",
      "packages.restaurant.f1": "Salle, cuisine, bar et caisse réunis dans un même flux",
      "packages.restaurant.f2": "Un abonnement mensuel ou annuel, au choix",
      "packages.restaurant.f3": "Démonstration et cadrage de votre établissement avant démarrage",
      "packages.restaurant.note": "Le matériel et la mise en place sont chiffrés selon votre établissement.",
      "packages.restaurant.cta": "Demander une démonstration",
      "packages.erp.f1": "Plan comptable personnalisable et journaux comptables",
      "packages.erp.f2": "Saisie des écritures avec contrôle débit-crédit",
      "packages.erp.f3": "Grand livre, balance, bilan et compte de résultat",
      "packages.erp.f4": "Gestion multi-société",
      "packages.erp.note": "Facturation, trésorerie, immobilisations et paie ne sont pas incluses dans la version actuelle.",
      "packages.erp.cta": "Parler de l’ERP comptable",
      "packages.kuwepo.essential.summary": "Jusqu’à 20 employés · 1 établissement",
      "packages.kuwepo.essential.f1": "Pointage par QR code, Wi-Fi et reconnaissance faciale",
      "packages.kuwepo.essential.f2": "Suivi des présences, retards et absences",
      "packages.kuwepo.essential.f3": "Calcul automatique de la paie en fin de mois",
      "packages.kuwepo.essential.f4": "Export Excel · assistance par e-mail et WhatsApp",
      "packages.kuwepo.pro.summary": "Jusqu’à 100 employés · 3 établissements",
      "packages.kuwepo.pro.f1": "Tout Essentiel",
      "packages.kuwepo.pro.f2": "Tableaux de bord par établissement et par équipe",
      "packages.kuwepo.pro.f3": "Accès dédié pour les responsables de site",
      "packages.kuwepo.pro.f4": "Formation des responsables · assistance prioritaire sous 24 h",
      "packages.kuwepo.enterprise.summary": "Plus de 100 employés · établissements illimités",
      "packages.kuwepo.enterprise.f1": "Tout Pro",
      "packages.kuwepo.enterprise.f2": "Règles de paie adaptées à votre convention",
      "packages.kuwepo.enterprise.f3": "Connexion à votre comptabilité ou ERP SYSCOHADA",
      "packages.kuwepo.enterprise.f4": "Formation sur site · interlocuteur dédié",
      "packages.kuwepo.setup": "Mise en place chiffrée séparément",
      "packages.choose.essential": "Choisir Essentiel",
      "packages.contact.pro": "Parler de Kuwepo Pro",
      "packages.contact.enterprise": "Contacter notre équipe",
      "packages.cyber.scan.title": "Scan gratuit",
      "packages.cyber.scan.summary": "Diagnostic de sécurité de votre site, sans installation.",
      "packages.cyber.scan.f1": "Vérification HTTPS, e-mail, cookies et ports exposés",
      "packages.cyber.scan.f2": "Score de risque et principaux problèmes",
      "packages.cyber.scan.f3": "Rapport par e-mail avec des conseils clairs",
      "packages.cyber.scan.cta": "Scanner mon site",
      "packages.cyber.poste.summary": "Application CyberBrain pour vos ordinateurs Windows · jusqu’à 3 postes par organisation.",
      "packages.cyber.poste.f1": "Vérifications de sécurité toutes les 6 heures",
      "packages.cyber.poste.f2": "Antivirus, pare-feu, mises à jour et logiciels vulnérables",
      "packages.cyber.poste.f3": "Corrections en un clic et assistant IA",
      "packages.cyber.poste.f4": "Sans boîtier sur site ni expert référent",
      "packages.cyber.poste.cta": "Choisir l’offre Poste",
      "packages.cyber.enterprise.summary": "Boîtier sur site et cyberdéfense de votre réseau par notre équipe.",
      "packages.cyber.enterprise.f1": "Ordinateurs, serveurs et trafic réseau surveillés en temps réel",
      "packages.cyber.enterprise.f2": "Politique de sécurité et riposte aux incidents",
      "packages.cyber.enterprise.f3": "Corrections sensibles validées par un expert",
      "packages.cyber.enterprise.f4": "Installation et suivi par un expert référent",
      "packages.cyber.enterprise.note": "Livraison, douane et parcs de plus de 20 ordinateurs : sur devis.",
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

      // Accueil : la journée, les écrans redessinés et la suite de la page,

      // Accueil : la journée, les écrans redessinés et la suite de la page
      "hero.lead": "Logiciels de gestion, cybersécurité et conseil digital, avec une seule équipe. Voici une journée de travail avec nos outils.",
      "trades.aria": "Nos métiers et leur premier prix",
      "trades.conseil.title": "Sites web et contenu",
      "jour.kuwepo.titre": "L’équipe pointe.",
      "jour.kuwepo.texte": "Chacun scanne le QR code de l’entrée avec son téléphone. Kuwepo vérifie aussi le Wi⁠-⁠Fi de l’entreprise et le visage : personne ne pointe pour un collègue absent. En fin de mois, il calcule la paie.",
      "jour.kuwepo.alt": "Sur un téléphone, Kuwepo vérifie le QR code, le Wi-Fi et le visage, puis enregistre l’arrivée à 07:58.",
      "jour.cook.titre": "La table 5 commande.",
      "jour.cook.texte": "La commande prise en salle s’affiche aussitôt en cuisine et au bar. Chacun prépare sa part, et la caisse a déjà le total. Personne ne ressaisit rien.",
      "jour.cook.alt": "La commande de la table 5 part de la salle, arrive en cuisine, puis son total s’affiche à la caisse.",
      "jour.erp.titre": "Les comptes tombent juste.",
      "jour.erp.texte": "Journaux, balance et états financiers aux normes SYSCOHADA, société par société, puis consolidés automatiquement. Le rapprochement qui prenait des jours tient sur un écran.",
      "jour.erp.nom": "ERP SYSCOHADA",
      "jour.erp.alt": "La balance générale dans l’ERP : le total des débits est égal au total des crédits.",
      "jour.cyber.titre": "Quelqu’un essaie d’entrer.",
      "jour.cyber.texte": "Des mots de passe sont essayés en série sur le serveur de fichiers. CyberBrain suit les ordinateurs, les serveurs et le réseau en temps réel : il repère l’attaque et bloque l’adresse.",
      "jour.cyber.alt": "CyberBrain relève des essais de mots de passe à 02:14, bloque l’adresse, puis l’expert explique l’incident le matin.",
      "jour.expert.titre": "Vous savez ce qui s’est passé.",
      "jour.expert.texte": "Un expert vérifie chaque incident, puis vous l’explique en langage clair : ce qui a été tenté, ce qui a été bloqué, ce qu’il reste à faire.",
      "jour.expert.cta": "Parler à un expert",
      "jour.note": "Écrans redessinés pour cette page, avec des données d’exemple.",
      "ui.k.affiche": "Scannez pour pointer",
      "ui.k.titre": "Pointer",
      "ui.k.v1": "QR code de l’entrée",
      "ui.k.v2": "Wi-Fi de l’entreprise",
      "ui.k.v3": "Visage reconnu",
      "ui.k.arrivee": "Arrivée",
      "ui.k.ok": "Arrivée enregistrée à 07:58",
      "ui.k.depart": "Départ",
      "ui.k.aide": "Vous devez être connecté au Wi⁠-⁠Fi de l’entreprise pour que le pointage soit accepté.",
      "ui.c.commande": "Nouvelle commande",
      "ui.c.table": "Table 5",
      "ui.c.total": "Total commande",
      "ui.c.envoyer": "Envoyer en cuisine",
      "ui.c.envoyee": "Commande envoyée",
      "ui.c.cuisine": "Écran cuisine",
      "ui.c.attente": "En attente",
      "ui.c.caisse": "Caisse",
      "ui.c.reste": "Reste à payer",
      "ui.e.m1": "Tableau de bord",
      "ui.e.m2": "Journaux",
      "ui.e.m3": "Grand livre",
      "ui.e.m4": "Balance",
      "ui.e.m5": "Bilan",
      "ui.e.m6": "Trésorerie",
      "ui.e.m7": "Tiers",
      "ui.e.titre": "Balance générale",
      "ui.e.annee": "Exercice 2026",
      "ui.e.c1": "Compte",
      "ui.e.c2": "Libellé",
      "ui.e.c3": "Débit",
      "ui.e.c4": "Crédit",
      "ui.e.l1": "Capital social",
      "ui.e.l2": "Matériel et outillage",
      "ui.e.l3": "Marchandises",
      "ui.e.l4": "Fournisseurs",
      "ui.e.l5": "Banques",
      "ui.e.l6": "Caisse",
      "ui.e.l7": "Achats de marchandises",
      "ui.e.l8": "Salaires du personnel",
      "ui.e.l9": "Ventes de marchandises",
      "ui.e.total": "Totaux",
      "ui.b.org": "Votre entreprise",
      "ui.b.calme": "Rien à signaler",
      "ui.b.alerte": "Attaque sur le serveur de fichiers",
      "ui.b.bloque": "Attaque bloquée",
      "ui.b.confirme": "Confirmé par un expert",
      "ui.b.s1": "Antivirus",
      "ui.b.s2": "Pare-feu",
      "ui.b.s3": "Mises à jour",
      "ui.b.s4": "Trafic réseau",
      "ui.b.actif": "Actif",
      "ui.b.ajour": "À jour",
      "ui.b.normal": "Normal",
      "ui.b.j1": "Mot de passe refusé, compte admin",
      "ui.b.j2": "Mot de passe refusé, compte compta",
      "ui.b.j4": "Adresse source bloquée au pare-feu",
      "ui.b.expert": "Votre expert",
      "ui.b.message": "Cette nuit, quelqu’un a essayé des mots de passe en série sur votre serveur de fichiers. L’adresse est bloquée et aucun compte n’a été ouvert. À faire cette semaine : activer la double vérification pour les administrateurs.",
      "conseil.title": "On fait aussi votre site et votre contenu.",
      "conseil.desc": "Un site clair et rapide, et de l’aide pour produire vos publications sur TikTok, Facebook, Instagram et WhatsApp. On fixe ensemble ce qui sera livré avant de commencer.",
      "tc.title": "Notre propre appli : Trajets CI.",
      "tc.desc": "Gbaka, woro-woro, taxi, bus SOTRA ou bateau-bus : l’appli compare les façons d’aller de A à B en Côte d’Ivoire, avec le prix de chaque étape, puis guide le trajet à l’écran et à voix haute. Elle est en version bêta.",
      "about.title": "Pensé pour ce qui arrive vraiment.",
      "about.q1": "La connexion coupe.",
      "about.r1": "Trajets CI garde les trajets déjà consultés, même hors ligne.",
      "about.q2": "L’équipe est sur plusieurs sites.",
      "about.r2": "Kuwepo suit chaque établissement, avec son propre QR code à l’entrée.",
      "about.q3": "Le groupe a plusieurs sociétés.",
      "about.r3": "L’ERP tient les comptes de chacune, puis les consolide.",
      "about.q4": "Tout le monde ne lit pas.",
      "about.r4": "Trajets CI guide à voix haute, étape par étape.",
      "about.preuve1": "Nos experts sont certifiés CompTIA, Microsoft et Google.",
      "about.preuve2": "Nos applications tournent sur Google Cloud, AWS, Microsoft et Oracle.",
      "fin.heure": "Il est {heure} à Londres.",
      "services.card3.alt": "Le site de CyberBrain, conçu par ForgeSafe",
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
      "hero.cta.prices": "See our prices",

      "trades.gestion.title": "Business software",
      "trades.cyber.title": "Cybersecurity",

      "demos.card4.cta": "Discover CyberBrain",
      "demos.card4.cta2": "Scan my website for free",

      "soft.kuwepo.video": "Watch the video, 1 min",
      "soft.kuwepo.ask": "Ask about Kuwepo",
      "soft.cook.video": "Watch the video, 2 min",
      "soft.cook.ask": "Ask about CookAfrica",
      "soft.erp.video": "Watch the video, 1 min",
      "soft.erp.ask": "Ask about the ERP",

      "player.aria": "Demo video",
      "player.close": "Close the video",

      "tc.alt": "Trajets CI: transport options compared between Angré and Gare Sud, with their fares",
      "tc.cta": "Discover Trajets CI",
      "tc.cta2": "Open the app",

      "pricing.title": "Our services, with prices.",
      "pricing.lead": "These are starting prices. We agree the exact amount with you before any work begins.",
      "pricing.kuwepo": "Kuwepo Essential",
      "pricing.kuwepo.d": "Up to 20 employees at one location; QR, Wi-Fi and face attendance, with payroll calculated at month-end. Setup quoted separately.",
      "pricing.kuwepo.pro": "Kuwepo Pro",
      "pricing.kuwepo.pro.d": "Everything in Essential, for up to 100 employees across 3 locations; location and team dashboards, training and priority support within 24 hours. Setup quoted separately.",
      "pricing.kuwepo.enterprise": "Kuwepo Enterprise",
      "pricing.kuwepo.enterprise.d": "Over 100 employees across unlimited locations; tailored payroll rules, accounting/ERP integration, on-site training and a dedicated contact. Setup quoted separately.",
      "pricing.resto": "Restaurant management",
      "pricing.resto.d": "Floor, kitchen, bar and till connected",
      "pricing.erp": "Accounting ERP",
      "pricing.erp.d": "SYSCOHADA accounting for one or several companies",
      "pricing.custom": "Small business software",
      "pricing.custom.d": "A first version, with the scope agreed before work begins",
      "pricing.portal": "Portal or complex project",
      "pricing.portal.d": "Scoping, security and features priced to fit your needs",
      "pricing.scan": "Website scan",
      "pricing.scan.d": "A security check of your website",
      "pricing.poste": "CyberBrain Workstation",
      "pricing.poste.d": "Up to 3 computers per organisation; checks every 6 hours, one-click fixes and an AI assistant. No on-site box or dedicated security expert.",
      "pricing.box": "CyberBrain Enterprise",
      "pricing.box.d": "An on-site box protecting your fleet and network, with security policies, response and a dedicated security expert",
      "pricing.audit": "Focused security assessment",
      "pricing.audit.d": "An agreed scope, with findings and priority actions",
      "pricing.audit.full": "Multi-system security audit",
      "pricing.audit.full.d": "Network, computers and applications: scoped and priced after a discussion",
      "pricing.site": "Essential brochure website",
      "pricing.site.d": "A compact website, with pages and content agreed in advance",
      "pricing.site.custom": "Custom website",
      "pricing.site.custom.d": "For a larger site, with features and scope agreed up front",
      "pricing.content": "Content and social media",
      "pricing.content.d": "Monthly support; content volume and platforms agreed in advance",
      "pricing.tools": "Internal tools",
      "pricing.tools.d": "Organising your processes and setting up the tools",
      "pricing.vat": "Price display",
      "pricing.ht": "Excl. VAT",
      "pricing.ttc": "Incl. VAT",
      "pricing.calc": "Work out my total",
      "pricing.sanstva": "No VAT is added to these prices.",
      "packages.kuwepo.aria": "Kuwepo plans",
      "packages.cyber.aria": "CyberBrain plans",
      "packages.business.aria": "Business software plans",
      "packages.recommended": "Recommended",
      "packages.for.smallteams": "For small teams",
      "packages.syscohada": "Revised SYSCOHADA",
      "packages.restaurant.f1": "Dining room, kitchen, bar and till connected in one workflow",
      "packages.restaurant.f2": "Choose a monthly or yearly subscription",
      "packages.restaurant.f3": "Product demonstration and setup scope agreed for your venue",
      "packages.restaurant.note": "Hardware and setup are quoted for your venue.",
      "packages.restaurant.cta": "Request a demonstration",
      "packages.erp.f1": "Customisable chart of accounts and accounting journals",
      "packages.erp.f2": "Post entries with debit and credit balance checks",
      "packages.erp.f3": "General ledger, trial balance, balance sheet and income statement",
      "packages.erp.f4": "Multi-company accounting",
      "packages.erp.note": "Invoicing, treasury, fixed assets and payroll are not included in the current version.",
      "packages.erp.cta": "Ask about the Accounting ERP",
      "packages.kuwepo.essential.summary": "Up to 20 employees · 1 location",
      "packages.kuwepo.essential.f1": "Clock in with QR code, Wi-Fi and face recognition",
      "packages.kuwepo.essential.f2": "Track attendance, lateness and absences",
      "packages.kuwepo.essential.f3": "Payroll calculated automatically at month-end",
      "packages.kuwepo.essential.f4": "Excel export · email and WhatsApp support",
      "packages.kuwepo.pro.summary": "Up to 100 employees · 3 locations",
      "packages.kuwepo.pro.f1": "Everything in Essential",
      "packages.kuwepo.pro.f2": "Dashboards by location and team",
      "packages.kuwepo.pro.f3": "Dedicated access for site managers",
      "packages.kuwepo.pro.f4": "Manager training · priority support within 24 hours",
      "packages.kuwepo.enterprise.summary": "Over 100 employees · unlimited locations",
      "packages.kuwepo.enterprise.f1": "Everything in Pro",
      "packages.kuwepo.enterprise.f2": "Payroll rules tailored to your agreement",
      "packages.kuwepo.enterprise.f3": "Connect your accounting system or SYSCOHADA ERP",
      "packages.kuwepo.enterprise.f4": "On-site training · dedicated contact",
      "packages.kuwepo.setup": "Setup quoted separately",
      "packages.choose.essential": "Choose Essential",
      "packages.contact.pro": "Talk about Kuwepo Pro",
      "packages.contact.enterprise": "Contact our team",
      "packages.cyber.scan.title": "Free scan",
      "packages.cyber.scan.summary": "A security check of your website. Nothing to install.",
      "packages.cyber.scan.f1": "Checks HTTPS, email, cookies and exposed ports",
      "packages.cyber.scan.f2": "Risk score and main issues",
      "packages.cyber.scan.f3": "Email report with clear advice",
      "packages.cyber.scan.cta": "Scan my website",
      "packages.cyber.poste.summary": "CyberBrain app for your Windows computers · up to 3 devices per organisation.",
      "packages.cyber.poste.f1": "Security checks every 6 hours",
      "packages.cyber.poste.f2": "Antivirus, firewall, updates and vulnerable software",
      "packages.cyber.poste.f3": "One-click fixes and AI assistant",
      "packages.cyber.poste.f4": "No on-site box or dedicated security expert",
      "packages.cyber.poste.cta": "Choose Workstation",
      "packages.cyber.enterprise.summary": "On-site box and network defence from our team.",
      "packages.cyber.enterprise.f1": "Real-time monitoring of computers, servers and network traffic",
      "packages.cyber.enterprise.f2": "Security policy and incident response",
      "packages.cyber.enterprise.f3": "Sensitive fixes approved by an expert",
      "packages.cyber.enterprise.f4": "Installation and ongoing support from a dedicated expert",
      "packages.cyber.enterprise.note": "Delivery, customs and fleets of more than 20 computers are quoted separately.",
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

      // Accueil : la journée, les écrans redessinés et la suite de la page,

      // Accueil : la journée, les écrans redessinés et la suite de la page
      "hero.lead": "Business software, cybersecurity and digital consulting from one team. Here is a working day with our tools.",
      "trades.aria": "What we do, with starting prices",
      "trades.conseil.title": "Websites and content",
      "jour.kuwepo.titre": "The team clocks in.",
      "jour.kuwepo.texte": "Everyone scans the QR code at the door with their phone. Kuwepo also checks the company Wi⁠-⁠Fi and the face, so nobody clocks in for an absent colleague. At month-end, it works out the pay.",
      "jour.kuwepo.alt": "On a phone, Kuwepo checks the QR code, the Wi-Fi and the face, then records the arrival at 07:58.",
      "jour.cook.titre": "Table 5 orders.",
      "jour.cook.texte": "The order taken at the table appears in the kitchen and at the bar straight away. Each station prepares its part, and the till already has the total. Nobody types anything twice.",
      "jour.cook.alt": "The order from table 5 leaves the dining room, reaches the kitchen, then its total appears at the till.",
      "jour.erp.titre": "The books balance.",
      "jour.erp.texte": "Journals, trial balance and financial statements to SYSCOHADA, the accounting standard shared by 17 African countries. Company by company, then consolidated automatically. Days of reconciliation fit on one screen.",
      "jour.erp.nom": "SYSCOHADA ERP",
      "jour.erp.alt": "The trial balance in the ERP: total debits equal total credits.",
      "jour.cyber.titre": "Someone tries to get in.",
      "jour.cyber.texte": "Passwords are being tried one after another on the file server. CyberBrain follows computers, servers and the network in real time: it spots the attack and blocks the address.",
      "jour.cyber.alt": "CyberBrain logs password attempts at 02:14, blocks the address, then the expert explains the incident in the morning.",
      "jour.expert.titre": "You know what happened.",
      "jour.expert.texte": "An expert checks every incident, then explains it to you in plain language: what was tried, what was blocked, and what is left to do.",
      "jour.expert.cta": "Talk to an expert",
      "jour.note": "Screens redrawn for this page, with example data.",
      "ui.k.affiche": "Scan to clock in",
      "ui.k.titre": "Clock in",
      "ui.k.v1": "QR code at the door",
      "ui.k.v2": "Company Wi-Fi",
      "ui.k.v3": "Face recognised",
      "ui.k.arrivee": "Arrive",
      "ui.k.ok": "Arrival recorded at 07:58",
      "ui.k.depart": "Leave",
      "ui.k.aide": "You need to be on the company Wi⁠-⁠Fi for your entry to be accepted.",
      "ui.c.commande": "New order",
      "ui.c.table": "Table 5",
      "ui.c.total": "Order total",
      "ui.c.envoyer": "Send to kitchen",
      "ui.c.envoyee": "Order sent",
      "ui.c.cuisine": "Kitchen screen",
      "ui.c.attente": "Waiting",
      "ui.c.caisse": "Till",
      "ui.c.reste": "Left to pay",
      "ui.e.m1": "Dashboard",
      "ui.e.m2": "Journals",
      "ui.e.m3": "General ledger",
      "ui.e.m4": "Trial balance",
      "ui.e.m5": "Balance sheet",
      "ui.e.m6": "Cash flow",
      "ui.e.m7": "Third parties",
      "ui.e.titre": "Trial balance",
      "ui.e.annee": "Year 2026",
      "ui.e.c1": "Account",
      "ui.e.c2": "Name",
      "ui.e.c3": "Debit",
      "ui.e.c4": "Credit",
      "ui.e.l1": "Share capital",
      "ui.e.l2": "Tools and equipment",
      "ui.e.l3": "Goods in stock",
      "ui.e.l4": "Suppliers",
      "ui.e.l5": "Banks",
      "ui.e.l6": "Cash",
      "ui.e.l7": "Goods purchased",
      "ui.e.l8": "Staff wages",
      "ui.e.l9": "Goods sold",
      "ui.e.total": "Totals",
      "ui.b.org": "Your company",
      "ui.b.calme": "All clear",
      "ui.b.alerte": "Attack on the file server",
      "ui.b.bloque": "Attack blocked",
      "ui.b.confirme": "Confirmed by an expert",
      "ui.b.s1": "Antivirus",
      "ui.b.s2": "Firewall",
      "ui.b.s3": "Updates",
      "ui.b.s4": "Network traffic",
      "ui.b.actif": "On",
      "ui.b.ajour": "Up to date",
      "ui.b.normal": "Normal",
      "ui.b.j1": "Password refused, admin account",
      "ui.b.j2": "Password refused, accounts team",
      "ui.b.j4": "Source address blocked at the firewall",
      "ui.b.expert": "Your expert",
      "ui.b.message": "Last night, someone tried a series of passwords on your file server. The address is blocked and no account was opened. To do this week: turn on two-step sign-in for administrators.",
      "conseil.title": "We also build your website and help with your content.",
      "conseil.desc": "A clear, fast website, and help producing your posts for TikTok, Facebook, Instagram and WhatsApp. We agree together what will be delivered before we start.",
      "tc.title": "Our own app: Trajets CI.",
      "tc.desc": "Minibus, shared taxi, taxi, city bus or water bus: the app compares the ways to get from A to B in Côte d’Ivoire, with the fare for each leg, then guides the trip on screen and out loud. It is in beta.",
      "about.title": "Designed for what really happens.",
      "about.q1": "The connection drops.",
      "about.r1": "Trajets CI keeps the trips you have already viewed, even offline.",
      "about.q2": "The team works across several sites.",
      "about.r2": "Kuwepo tracks each site, with its own QR code at the door.",
      "about.q3": "The group has several companies.",
      "about.r3": "The ERP keeps the books of each one, then consolidates them.",
      "about.q4": "Not everyone can read.",
      "about.r4": "Trajets CI gives directions out loud, step by step.",
      "about.preuve1": "Our experts hold CompTIA, Microsoft and Google certifications.",
      "about.preuve2": "Our applications run on Google Cloud, AWS, Microsoft and Oracle.",
      "fin.heure": "It is {heure} in London.",
      "services.card3.alt": "The CyberBrain website, built by ForgeSafe",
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
