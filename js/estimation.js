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

  // Une ligne choisie : ce qu'elle coûte et à quel rythme (mois, an ou une fois)
  function lire(pick) {
    if (!pick.querySelector('input[type="checkbox"]').checked) return null;
    const tarif = T.TARIFS[pick.dataset.offer];
    const qte = pick.querySelector(".qty input");
    const annuel = pick.querySelector('.seg input[value="an"]');
    const max = qte ? Number(qte.max) || 9999 : 9999;
    const n = qte ? Math.min(max, Math.max(1, parseInt(qte.value, 10) || 1)) : 1;
    const parAn = !!(annuel && annuel.checked);
    return {
      nom: t(pick.dataset.nom),
      service: pick.dataset.service,
      detail: qte ? `${n} ${t(n > 1 ? qte.dataset.mots : qte.dataset.mot)}` : annuel ? t(parAn ? "calc.yearly" : "calc.monthly").toLowerCase() : "",
      rythme: parAn ? "an" : tarif.unite ? "mois" : "fois",
      pence: Math.round((parAn ? tarif.an : tarif.prix) * 100) * n,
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
    if (choix[0]) envoyer.href = `contact.html?service=${choix[0].service}&devis=1`;
    note.textContent = t(!T.TVA.active ? "calc.note.sanstva" : horsRU() ? "calc.note.hors" : "calc.note");
    picks.forEach((p) => p.classList.toggle("is-on", p.querySelector('input[type="checkbox"]').checked));
  }

  // Quantités : les boutons et la saisie cochent la ligne toute seule
  picks.forEach((pick) => {
    const coche = pick.querySelector('input[type="checkbox"]');
    const qte = pick.querySelector(".qty input");
    if (qte) {
      pick.querySelectorAll(".qty button").forEach((b) => b.addEventListener("click", () => {
        const max = Number(qte.max) || 9999;
        qte.value = Math.min(max, Math.max(1, (parseInt(qte.value, 10) || 1) + Number(b.dataset.step)));
        coche.checked = true;
        afficher();
      }));
      qte.addEventListener("input", () => { coche.checked = true; afficher(); });
      qte.addEventListener("blur", () => { const max = Number(qte.max) || 9999; qte.value = Math.min(max, Math.max(1, parseInt(qte.value, 10) || 1)); afficher(); });
    }
    pick.querySelectorAll(".seg input").forEach((r) => r.addEventListener("change", () => { coche.checked = true; afficher(); }));
    coche.addEventListener("change", afficher);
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
