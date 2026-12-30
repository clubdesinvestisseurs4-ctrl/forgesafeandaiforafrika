/* =========================================================
   CALCULATEUR DE TOTAL (pricing.html, section #estimation)
   Les prix et la TVA viennent de js/tarifs.js, les textes de js/i18n.js.
   Tous les calculs se font en pence, pour éviter les erreurs d'arrondi.
   ========================================================= */
(() => {
  "use strict";

  const calc = document.getElementById("estimation");
  const T = window.forgesafeTarifs;
  if (!calc || !T) return;

  const t = (key) => (window.forgesafeI18n ? window.forgesafeI18n.t(key) : key);
  const lang = () => document.documentElement.lang;
  const picks = Array.from(calc.querySelectorAll(".pick"));
  const out = calc.querySelector(".calc-out");
  const vide = calc.querySelector(".calc-empty");
  const note = calc.querySelector(".calc-note");
  const envoyer = calc.querySelector(".calc-send");

  const horsRU = () => calc.querySelector('input[name="calc-pays"]:checked').value === "hors";
  const argent = (pence) => T.montant(pence / 100, lang(), true);

  // Une quantité ramenée entre le minimum et le maximum de son champ
  const borner = (qte, v) => { const min = Number(qte.min) || 1; return Math.min(Number(qte.max) || 9999, Math.max(min, parseInt(v, 10) || min)); };

  // Une ligne choisie : ce qu'elle coûte et à quel rythme (mois, an ou une fois)
  function lire(pick) {
    if (!pick.querySelector('input[type="checkbox"]').checked) return null;
    const tarif = T.TARIFS[pick.dataset.offer];
    const qte = pick.querySelector(".qty input");
    const annuel = pick.querySelector('.seg input[value="an"]');
    const n = qte ? borner(qte, qte.value) : 1;
    const parAn = !!(annuel && annuel.checked);
    return {
      nom: t(pick.dataset.nom),
      service: pick.dataset.service,
      compte: n <= Number(pick.dataset.compteMax || Infinity) ? pick.dataset.compte || "" : "",
      detail: qte ? `${n} ${t(n > 1 ? qte.dataset.mots : qte.dataset.mot)}` : annuel ? t(parAn ? "calc.yearly" : "calc.monthly").toLowerCase() : "",
      rythme: parAn ? "an" : tarif.unite ? "mois" : "fois",
      pence: parAn ? Math.round(tarif.an * 100) * n : T.total(tarif, n),
    };
  }

  function calculer() {
    const choix = picks.map(lire).filter(Boolean);
    const taux = T.TVA.active && !horsRU() ? T.TVA.taux : 0;
    return {
      choix,
      taux,
      totaux: ["mois", "an", "fois"].map((rythme) => {
        const ht = choix.filter((c) => c.rythme === rythme).reduce((s, c) => s + c.pence, 0);
        const tva = Math.round((ht * taux) / 100);
        return { rythme, ht, tva, ttc: ht + tva };
      }).filter((x) => x.ht > 0),
    };
  }

  const el = (tag, cls, ...contenu) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    e.append(...contenu);
    return e;
  };

  function afficher() {
    const { choix, taux, totaux } = calculer();
    // Prix dégressif : la ligne montre le prix qui vaut pour la quantité choisie
    picks.forEach((p) => {
      const prix = p.querySelector('[data-detail="quantite"]');
      if (prix) T.quantite(prix, Math.max(1, parseInt(p.querySelector(".qty input").value, 10) || 1));
    });
    out.replaceChildren(...totaux.map((x) => {
      const bloc = el("div", "calc-total",
        el("p", "calc-label", t("calc.per." + x.rythme) + (taux ? ", " + t("calc.msg.ttc") : "")),
        el("p", "calc-sum-n", argent(x.ttc)));
      if (T.TVA.active) {
        const tvaLabel = horsRU() ? t("calc.vat.none") : `${t("calc.vat")} ${T.TVA.taux}%`.replace("%", lang() === "fr" ? " %" : "%");
        bloc.append(el("dl", "calc-lines",
          el("div", "", el("dt", "", t("calc.subtotal")), el("dd", "", argent(x.ht))),
          el("div", "", el("dt", "", tvaLabel), el("dd", "", argent(x.tva)))));
      }
      return bloc;
    }));
    vide.hidden = choix.length > 0;
    envoyer.hidden = choix.length === 0;
    // Une seule offre choisie, et elle s'achète en ligne (data-compte) : on va droit à la création de compte
    const compte = choix.length === 1 ? choix[0].compte : "";
    if (choix[0]) envoyer.href = compte || `contact.html?service=${choix[0].service}&devis=1`;
    envoyer.target = compte ? "_blank" : "";
    envoyer.rel = compte ? "noopener" : "";
    envoyer.firstElementChild.dataset.i18n = compte ? "links.compte" : "calc.send";
    envoyer.firstElementChild.textContent = t(envoyer.firstElementChild.dataset.i18n);
    note.textContent = t(!T.TVA.active ? "calc.note.sanstva" : horsRU() ? "calc.note.hors" : "calc.note");
    picks.forEach((p) => p.classList.toggle("is-on", p.querySelector('input[type="checkbox"]').checked));
  }

  // Quantités : les boutons et la saisie cochent la ligne toute seule
  picks.forEach((pick) => {
    const coche = pick.querySelector('input[type="checkbox"]');
    const qte = pick.querySelector(".qty input");
    // Deux formules d'un même produit (data-groupe) ne s'additionnent pas : cocher l'une décoche l'autre
    const cocher = () => {
      coche.checked = true;
      if (pick.dataset.groupe) picks.forEach((p) => { if (p !== pick && p.dataset.groupe === pick.dataset.groupe) p.querySelector('input[type="checkbox"]').checked = false; });
      afficher();
    };
    if (qte) {
      pick.querySelectorAll(".qty button").forEach((b) => b.addEventListener("click", () => {
        qte.value = borner(qte, borner(qte, qte.value) + Number(b.dataset.step));
        cocher();
      }));
      qte.addEventListener("input", cocher);
      qte.addEventListener("blur", () => { qte.value = borner(qte, qte.value); afficher(); });
    }
    pick.querySelectorAll(".seg input").forEach((r) => r.addEventListener("change", cocher));
    coche.addEventListener("change", () => (coche.checked ? cocher() : afficher()));
  });
  calc.querySelectorAll('input[name="calc-pays"]').forEach((r) => r.addEventListener("change", afficher));

  // « Demander ce devis » : le détail est gardé le temps de la visite, la page contact le recopie
  envoyer.addEventListener("click", () => {
    const { choix, totaux } = calculer();
    const liste = choix.map((c) => (c.detail ? `${c.nom} (${c.detail})` : c.nom)).join(", ");
    const sommes = totaux.map((x) => `${argent(x.ttc)} ${t("calc.msg." + x.rythme)}`).join(" + ");
    const taxe = T.TVA.active ? " " + t(horsRU() ? "calc.msg.hors" : "calc.msg.ttc") : "";
    try { sessionStorage.setItem("forgesafe-devis", t("calc.msg").replace("{liste}", liste).replace("{sommes}", sommes + taxe)); } catch (err) {}
  });

  calc.querySelector(".calc-where").hidden = !T.TVA.active;
  document.addEventListener("forgesafe:lang", afficher);
  afficher();
})();
