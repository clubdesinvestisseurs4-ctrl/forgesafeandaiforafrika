/* =========================================================
   TARIFS DU SITE : tous les montants affichés sont ici, et seulement ici.
   ---------------------------------------------------------
   Pour changer un prix : modifier le nombre « prix » et enregistrer.
     prix   : le montant en livres sterling (£)
              0    -> affiche « Offert » / « Free »
              null -> affiche « Sur devis » / « Custom quote »
     an     : le montant pour un an, affiché après le prix au mois (facultatif)
     unite  : "mois", "poste", "employe" (par mois et par...), ou rien pour un prix unique
     plein, seuil : prix dégressif (facultatif). En dessous de « seuil » unités on paie « plein »,
              à partir de « seuil » on paie « prix » pour toutes les unités. Le total ne dépasse jamais
              celui de « seuil » unités : 4 ou 5 postes coûtent le prix de 6.
     lancement : le prix normal après le lancement, affiché barré (facultatif) : « prix » porte alors la
              mention « Prix de lancement ». À la fin du lancement, mettre ce montant dans « prix » et l'enlever d'ici.
     tranche : prix par tranche (facultatif). Les « jusqua » premières unités sont au prix de l'offre
              « comme », les suivantes à « prix » ; « exemple » est la quantité donnée en exemple sur la carte.
     fixe : le même prix pour tous, sans « dès » devant (facultatif).
   Les autres montants sont affichés avec « dès » / « from » devant.
   Un prix de lancement ou un prix dégressif s'affiche barré puis remplacé là où l'élément porte data-detail :
     data-detail="regle"    -> les deux prix et la règle s'il y en a une (accueil, carte de l'offre)
     data-detail="quantite" -> le prix qui correspond à data-n (calculateur)
   ========================================================= */
(() => {
  "use strict";

  // TVA britannique : ForgeSafe n'y est PAS enregistrée (décembre 2026), elle ne peut donc ni la
  // facturer ni l'afficher. Ne mettre « active: true » que le jour où la société a son numéro de TVA :
  // les prix ci-dessous deviennent alors hors TVA et le site affiche la TVA au taux indiqué (en %).
  const TVA = { active: false, taux: 20 };

  const TARIFS = {
    // Logiciels de gestion
    kuwepo:     { prix: 2, unite: "employe", fixe: true },
    kuwepoPro:  { prix: 0.95, unite: "employe", tranche: { jusqua: 20, comme: "kuwepo", exemple: 100 } },
    kuwepoEntreprise: { prix: null },
    restaurant: { prix: 49.99, unite: "mois", an: 524.99 },
    erp:        { prix: 37.99, unite: "mois", an: 409.99 },
    surmesure:  { prix: 3299 }, // petits logiciels métier ; portails et projets complexes sur devis
    portail:    { prix: null },

    // Cybersécurité
    scan:       { prix: 0 },
    poste:      { prix: 8.99, unite: "poste", plein: 16.99, seuil: 6 },
    boitier:    { prix: null },
    audit:      { prix: 2900 }, // diagnostic ciblé ; audits multi-systèmes sur devis
    auditComplet: { prix: null },

    // Conseil digital
    site:       { prix: 1800 }, // site vitrine compact ; périmètre défini avant démarrage
    siteSurmesure: { prix: 4500 },
    contenu:    { prix: 390, unite: "mois" },
    outils:     { prix: null },
  };

  const MOTS = {
    fr: { des: "dès", offert: "Offert", devis: "Sur devis", mois: "par mois", poste: "par poste et par mois", employe: "par employé et par mois", ou: "ou", an: "par an", ht: "HT", ttc: "TTC", economisez: "Économisez", versusMois: "vs le paiement mensuel", lancement: "Prix de lancement",
          postes: "postes", employes: "employés", des_n: (n, u) => `dès ${n} ${u}`, regle: (n, u, prix) => `De 1 à ${n} ${u} : ${prix} par ${u === "postes" ? "poste" : "employé"}`,
          plafond: (a, b, u, prix) => `${a} ou ${b} ${u} : ${prix} en tout`, memePrix: (a, b, u, s) => `par mois pour ${a} ou ${b} ${u}, le même prix que ${s}`,
          rang: (n) => `dès le ${n}e`, premiers: (n, prix) => `Les ${n} premiers : ${prix} par employé`, exemple: (n, u, prix) => `${n} ${u} : ${prix} par mois` },
    en: { des: "from", offert: "Free", devis: "Custom quote", mois: "per month", poste: "per computer, per month", employe: "per employee, per month", ou: "or", an: "per year", ht: "+ VAT", ttc: "inc. VAT", economisez: "Save", versusMois: "vs monthly", lancement: "Launch price",
          postes: "computers", employes: "employees", des_n: (n, u) => `from ${n} ${u}`, regle: (n, u, prix) => `1 to ${n} ${u}: ${prix} each`,
          plafond: (a, b, u, prix) => `${a} or ${b} ${u}: ${prix} in all`, memePrix: (a, b, u, s) => `per month for ${a} or ${b} ${u}, the same price as ${s}`,
          rang: (n) => `from the ${n}${n % 10 === 1 && n % 100 !== 11 ? "st" : n % 10 === 2 && n % 100 !== 12 ? "nd" : n % 10 === 3 && n % 100 !== 13 ? "rd" : "th"}`, premiers: (n, prix) => `First ${n}: ${prix} per employee`, exemple: (n, u, prix) => `${n} ${u}: ${prix} per month` },
  };

  // Les centimes ne s'affichent que s'il y en a : 49.99 -> 49,99 £, mais 700 -> 700 £
  const montant = (n, lang, pence) => {
    const decimales = { minimumFractionDigits: pence || n % 1 ? 2 : 0, maximumFractionDigits: 2 };
    return lang === "en"
      ? "£" + n.toLocaleString("en-GB", decimales)
      : n.toLocaleString("fr-FR", decimales).replace(/\s/g, "\u00a0") + "\u00a0£";
  };

  const span = (cls, text) => {
    const el = document.createElement("span");
    el.className = cls;
    el.textContent = text;
    return el;
  };

  // Prix avec TVA, arrondi au penny
  let avecTVA = false;
  const taxe = (n) => (avecTVA ? Math.round(n * (100 + TVA.taux)) / 100 : n);

  // Prix dégressif : le total de « seuil » unités est un plafond, atteint à partir de « premierPlafonne »
  const plafond = (t) => (t.seuil * Math.round(t.prix * 100)) / 100;
  const premierPlafonne = (t) => Math.floor(plafond(t) / t.plein) + 1;

  // Le total en pence pour une quantité donnée, tranches et plafond compris
  function total(t, n) {
    const pence = (x) => Math.round(x * 100);
    if (t.seuil && n < t.seuil) return Math.min(n * pence(t.plein), pence(plafond(t)));
    if (!t.tranche) return n * pence(t.prix);
    const debut = Math.min(n, t.tranche.jusqua);
    return debut * pence(TARIFS[t.tranche.comme].prix) + (n - debut) * pence(t.prix);
  }

  // Prix par tranche : le prix des unités suivantes, puis celui des premières et un exemple sur la carte
  function parTranche(el, t, m, lang) {
    const { jusqua, comme, exemple } = t.tranche;
    const parts = [span("price-n", montant(taxe(t.prix), lang))];
    if (TVA.active) parts.push(" ", span("price-tax", avecTVA ? m.ttc : m.ht));
    parts.push(" ", span("price-unit", `${m[t.unite]}, ${m.rang(jusqua + 1)}`), " ", span("price-regle", m.premiers(jusqua, montant(taxe(TARIFS[comme].prix), lang))));
    if (el.dataset.detail) parts.push(" ", span("price-regle", m.exemple(exemple, m.employes, montant(taxe(total(t, exemple) / 100), lang))));
    el.replaceChildren(...parts);
  }

  // Prix de lancement ou prix dégressif : le premier montant se barre, le nouveau prend sa place (voir .prix-barre dans style.css)
  function degressif(el, t, m, lang) {
    const noms = t.unite === "employe" ? m.employes : m.postes;
    const normal = t.seuil ? t.plein : t.lancement;
    const plein = montant(taxe(normal), lang), reduit = montant(taxe(t.prix), lang);
    const tva = TVA.active ? [" ", span("price-tax", avecTVA ? m.ttc : m.ht)] : [];
    const quantite = el.dataset.detail === "quantite";
    if (quantite && Number(el.dataset.n || 1) < t.seuil) {
      el.classList.remove("prix-barre");
      if (Number(el.dataset.n || 1) >= premierPlafonne(t)) {
        el.replaceChildren(span("price-n", montant(taxe(plafond(t)), lang)), ...tva, " ", span("price-unit", m.memePrix(premierPlafonne(t), t.seuil - 1, noms, t.seuil)));
        return;
      }
      el.replaceChildren(span("price-n", plein), ...tva, " ", span("price-unit", `${m[t.unite]}, ${reduit} ${m.des_n(t.seuil, noms)}`));
      return;
    }
    // Barré à l'écran seulement : la règle, elle, est lue par les lecteurs d'écran
    const avant = span("price-avant", plein);
    avant.setAttribute("aria-hidden", "true");
    const parts = [avant, " ", span("price-n", reduit), ...tva, " "];
    if (quantite) parts.push(span("price-unit", m[t.unite]));
    else {
      const remise = span("price-remise", `\u2212${Math.round((1 - t.prix / normal) * 100)}${lang === "en" ? "" : "\u00a0"}%`);
      parts.push(remise, " ", span("price-unit", t.seuil ? `${m[t.unite]}, ${m.des_n(t.seuil, noms)}` : m[t.unite]));
      parts.push(" ", span("price-regle", t.seuil ? m.regle(premierPlafonne(t) - 1, noms, plein) : m.lancement));
      if (t.seuil) parts.push(" ", span("price-regle", m.plafond(premierPlafonne(t), t.seuil - 1, noms, montant(taxe(plafond(t)), lang))));
    }
    el.classList.add("prix-barre");
    el.replaceChildren(...parts);
  }

  function afficher(lang) {
    const m = MOTS[lang] || MOTS.fr;
    document.querySelectorAll("[data-price]").forEach((el) => {
      const t = TARIFS[el.dataset.price] || { prix: null };
      if (t.tranche) { parTranche(el, t, m, lang); return; }
      if ((t.seuil || t.lancement) && el.dataset.detail) { degressif(el, t, m, lang); return; }
      if (t.prix === null || t.prix === 0) {
        el.replaceChildren(span("price-n", t.prix === 0 ? m.offert : m.devis));
        return;
      }
      const parts = [...(t.fixe ? [] : [span("price-from", m.des), " "]), span("price-n", montant(taxe(t.prix), lang))];
      if (TVA.active) parts.push(" ", span("price-tax", avecTVA ? m.ttc : m.ht));
      const unite = t.unite ? m[t.unite] : "";
      const an = t.an ? `${m.ou} ${montant(taxe(t.an), lang)} ${m.an}` : "";
      if (unite || an) parts.push(" ", span("price-unit", [unite, an].filter(Boolean).join(", ")));
      if (t.an && t.unite === "mois") {
        const economie = Math.round((t.prix * 12 - t.an) * 100) / 100;
        if (economie > 0) {
          const pourcentage = new Intl.NumberFormat(lang === "en" ? "en-GB" : "fr-FR", { maximumFractionDigits: 1 }).format((economie / (t.prix * 12)) * 100);
          const texte = `${m.economisez} ${montant(taxe(economie), lang, true)} / ${m.an} (${pourcentage} %) ${m.versusMois}`;
          parts.push(" ", span("price-savings", texte));
        }
      }
      el.replaceChildren(...parts);
    });
  }

  document.addEventListener("forgesafe:lang", (e) => afficher(e.detail.lang));
  afficher(document.documentElement.lang);

  // Bouton « sans TVA / avec TVA » de la section Tarifs : il change tous les prix de la page
  document.querySelectorAll('input[name="tva"]').forEach((r) => {
    r.addEventListener("change", () => {
      avecTVA = r.value === "ttc" && r.checked;
      afficher(document.documentElement.lang);
    });
    r.closest(".seg").hidden = !TVA.active;
  });
  document.querySelectorAll(".sans-tva").forEach((el) => { el.hidden = TVA.active; });

  // Le calculateur : change le prix affiché quand la quantité passe le seuil
  function quantite(el, n) {
    const t = TARIFS[el.dataset.price], lang = document.documentElement.lang;
    if (!t || !t.seuil) return;
    const palier = (x) => (Number(x || 1) >= t.seuil ? 2 : Number(x || 1) >= premierPlafonne(t) ? 1 : 0);
    const change = palier(el.dataset.n) !== palier(n);
    el.dataset.n = n;
    if (!change) return;
    el.classList.remove("joue");
    degressif(el, t, MOTS[lang] || MOTS.fr, lang);
    if (palier(n) === 2) { void el.offsetWidth; el.classList.add("joue"); }
  }

  // Le prix se barre une seule fois, quand le visiteur l'a sous les yeux. Sur l'accueil, les moments
  // sont superposés : on attend en plus que celui du prix soit le moment affiché (.actif).
  document.querySelectorAll('[data-detail="regle"]').forEach((el) => {
    if (!("IntersectionObserver" in window)) { el.classList.add("joue"); return; }
    const moment = el.closest(".moment-texte");
    let vu = false;
    const essayer = () => {
      if (!vu || (moment && moment.closest(".est-scene") && !moment.classList.contains("actif"))) return;
      el.classList.add("joue");
      vue.disconnect(); if (classes) classes.disconnect();
    };
    const vue = new IntersectionObserver((e) => { vu = e[e.length - 1].isIntersecting; essayer(); }, { threshold: 0.9, rootMargin: "0px 0px -8% 0px" });
    const classes = moment ? new MutationObserver(essayer) : null;
    if (classes) classes.observe(moment, { attributes: true, attributeFilter: ["class"] });
    vue.observe(el);
  });

  window.forgesafeTarifs = { TARIFS, TVA, montant, total, quantite };
})();
