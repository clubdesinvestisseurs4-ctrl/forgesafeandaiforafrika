/* =========================================================
   TARIFS DU SITE : tous les montants affichés sont ici, et seulement ici.
   ---------------------------------------------------------
   Pour changer un prix : modifier le nombre « prix » et enregistrer.
     prix   : le montant en livres sterling (£)
              0    -> affiche « Offert » / « Free »
              null -> affiche « Sur devis » / « Custom quote »
     an     : le montant pour un an, affiché après le prix au mois (facultatif)
     unite  : "mois", "poste", "employe", "parc" (par mois et par...), ou rien pour un prix unique
     installation : le montant payé une fois au départ, affiché sous le prix (facultatif)
   Chaque montant est affiché avec « dès » / « from » devant.
   ========================================================= */
(() => {
  "use strict";

  // TVA britannique : ForgeSafe n'y est PAS enregistrée (décembre 2026), elle ne peut donc ni la
  // facturer ni l'afficher. Ne mettre « active: true » que le jour où la société a son numéro de TVA :
  // les prix ci-dessous deviennent alors hors TVA et le site affiche la TVA au taux indiqué (en %).
  const TVA = { active: false, taux: 20 };

  const TARIFS = {
    // Logiciels de gestion
    kuwepo:     { prix: 5.99, unite: "employe" },
    kuwepoPro:  { prix: null },
    kuwepoEntreprise: { prix: null },
    restaurant: { prix: 49.99, unite: "mois", an: 524.99 },
    erp:        { prix: 37.99, unite: "mois", an: 409.99 },
    surmesure:  { prix: 3299 }, // petits logiciels métier ; portails et projets complexes sur devis
    portail:    { prix: null },

    // Cybersécurité
    scan:       { prix: 0 },
    poste:      { prix: 8.99, unite: "poste" },
    boitier:    { prix: 790, unite: "parc", installation: 2400 }, // jusqu'à 20 ordinateurs ; livraison et douane en plus
    audit:      { prix: 2900 }, // diagnostic ciblé ; audits multi-systèmes sur devis
    auditComplet: { prix: null },

    // Conseil digital
    site:       { prix: 1800 }, // site vitrine compact ; périmètre défini avant démarrage
    siteSurmesure: { prix: 4500 },
    contenu:    { prix: 390, unite: "mois" },
    outils:     { prix: null },
  };

  const MOTS = {
    fr: { des: "dès", offert: "Offert", devis: "Sur devis", mois: "par mois", poste: "par poste et par mois", employe: "par employé et par mois", parc: "par mois, jusqu’à 20 ordinateurs", installation: "+ installation dès", ou: "ou", an: "par an", ht: "HT", ttc: "TTC", economisez: "Économisez", versusMois: "vs le paiement mensuel" },
    en: { des: "from", offert: "Free", devis: "Custom quote", mois: "per month", poste: "per computer, per month", employe: "per employee, per month", parc: "per month, up to 20 computers", installation: "+ setup from", ou: "or", an: "per year", ht: "+ VAT", ttc: "inc. VAT", economisez: "Save", versusMois: "vs monthly" },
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

  function afficher(lang) {
    const m = MOTS[lang] || MOTS.fr;
    document.querySelectorAll("[data-price]").forEach((el) => {
      const t = TARIFS[el.dataset.price] || { prix: null };
      if (t.prix === null || t.prix === 0) {
        el.replaceChildren(span("price-n", t.prix === 0 ? m.offert : m.devis));
        return;
      }
      const parts = [span("price-from", m.des), " ", span("price-n", montant(taxe(t.prix), lang))];
      if (TVA.active) parts.push(" ", span("price-tax", avecTVA ? m.ttc : m.ht));
      const unite = t.unite ? m[t.unite] : "";
      const an = t.an ? `${m.ou} ${montant(taxe(t.an), lang)} ${m.an}` : "";
      if (unite || an) parts.push(" ", span("price-unit", [unite, an].filter(Boolean).join(", ")));
      if (t.installation) parts.push(" ", span("price-unit", `${m.installation} ${montant(taxe(t.installation), lang)}`));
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

  window.forgesafeTarifs = { TARIFS, TVA, montant };
})();
