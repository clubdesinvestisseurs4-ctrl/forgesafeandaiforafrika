/* =========================================================
   Bandeau de consentement aux cookies
   ---------------------------------------------------------
   - Catégories : nécessaires (toujours actifs), langue automatique (ipapi.co),
     mesure d'audience (affichée seulement si la page contient un script
     <script type="text/plain" data-consent="analytics">).
   - Refuser est aussi simple qu'accepter ; rien de facultatif ne tourne sans accord.
   - Le choix est gardé 6 mois dans localStorage (clé forgesafe-consent), puis redemandé.
   - Le lien « Gérer les cookies » (attribut data-cc-open) rouvre le panneau à tout moment.

   Pour brancher un outil de mesure d'audience plus tard, ajouter dans la page :
     <script type="text/plain" data-consent="analytics" data-src="https://…/script.js"></script>
   (ou du code en ligne dans la balise). Il ne s'exécutera qu'après accord.
   ========================================================= */
(() => {
  "use strict";

  const KEY = "forgesafe-consent";
  const VERSION = 1;
  const MAX_AGE = 1000 * 60 * 60 * 24 * 182; // ~6 mois
  const ANALYTICS_COOKIES = /^(_ga|_gid|_gat|_pk_|_hj|_clck|_clsk)/;

  const t = (key) => (window.forgesafeI18n ? window.forgesafeI18n.t(key) : key);
  const hasAnalytics = () => !!document.querySelector('script[type="text/plain"][data-consent="analytics"]');

  function read() {
    try {
      const c = JSON.parse(localStorage.getItem(KEY));
      if (c && c.v === VERSION && typeof c.t === "number" && Date.now() - c.t < MAX_AGE) return c;
    } catch (e) {}
    return null;
  }

  let state = read();

  /* ---------- Activation des scripts soumis à consentement ---------- */
  function activateScripts(consent) {
    document.querySelectorAll('script[type="text/plain"][data-consent]').forEach((placeholder) => {
      const cat = placeholder.dataset.consent;
      if (!consent[cat] || placeholder.dataset.activated) return;
      const s = document.createElement("script");
      Array.from(placeholder.attributes).forEach((a) => {
        if (a.name === "type" || a.name === "data-consent" || a.name === "data-src") return;
        s.setAttribute(a.name, a.value);
      });
      if (placeholder.dataset.src) s.src = placeholder.dataset.src;
      else s.text = placeholder.text;
      placeholder.dataset.activated = "1";
      placeholder.after(s);
    });
  }

  function clearAnalyticsCookies() {
    const host = location.hostname;
    const domains = ["", host, "." + host, "." + host.split(".").slice(-2).join(".")];
    document.cookie.split(";").forEach((pair) => {
      const name = pair.split("=")[0].trim();
      if (!ANALYTICS_COOKIES.test(name)) return;
      domains.forEach((d) => {
        document.cookie = `${name}=; Max-Age=0; path=/${d ? "; domain=" + d : ""}`;
      });
    });
  }

  function save(choice) {
    const previous = state;
    state = { v: VERSION, t: Date.now(), preferences: !!choice.preferences, analytics: !!choice.analytics };
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    activateScripts(state);
    document.dispatchEvent(new CustomEvent("forgesafe:consent", { detail: state }));
    // Retrait de l'accord : on efface les cookies de mesure déjà posés, puis on recharge
    // pour arrêter les scripts déjà lancés.
    if (previous && previous.analytics && !state.analytics) {
      clearAnalyticsCookies();
      location.reload();
    }
  }

  /* ---------- Interface ---------- */
  let box = null;
  let prefs = null;
  let lastFocus = null;

  function category(name, withSwitch) {
    const id = `cc-${name}`;
    const row = document.createElement(withSwitch ? "label" : "div");
    row.className = "cc-cat";
    if (withSwitch) row.htmlFor = id;
    row.innerHTML =
      `<span><strong data-i18n="cookies.${name}.title"></strong><span class="cc-cat-desc" data-i18n="cookies.${name}.desc"></span></span>` +
      (withSwitch
        ? `<input type="checkbox" class="cc-switch" id="${id}" name="${name}" role="switch">`
        : `<span class="cc-always" data-i18n="cookies.always"></span>`);
    return row;
  }

  function build() {
    box = document.createElement("section");
    box.className = "cc";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "false");
    box.setAttribute("aria-labelledby", "cc-title");
    box.setAttribute("aria-describedby", "cc-text");
    box.innerHTML =
      '<h2 class="cc-title" id="cc-title" data-i18n="cookies.title"></h2>' +
      '<p class="cc-text" id="cc-text"><span data-i18n="cookies.text"></span> ' +
      '<a href="/confidentialite#cookies" data-i18n="cookies.policy" data-i18n-attr="href:cookies.policy.href"></a></p>' +
      '<div class="cc-actions cc-main-actions">' +
      '<button type="button" class="btn btn-ink btn-sm" data-cc="reject" data-i18n="cookies.reject"></button>' +
      '<button type="button" class="btn btn-ink btn-sm" data-cc="accept" data-i18n="cookies.accept"></button>' +
      '<button type="button" class="cc-more" data-cc="customize" aria-expanded="false" aria-controls="cc-prefs" data-i18n="cookies.customize"></button>' +
      "</div>";

    prefs = document.createElement("form");
    prefs.className = "cc-prefs";
    prefs.id = "cc-prefs";
    prefs.hidden = true;
    prefs.appendChild(category("necessary", false));
    prefs.appendChild(category("preferences", true));
    if (hasAnalytics()) prefs.appendChild(category("analytics", true));
    const actions = document.createElement("div");
    actions.className = "cc-actions cc-save";
    // « Tout refuser » et « Tout accepter » restent au-dessus : ici, seulement l'enregistrement du choix.
    actions.innerHTML = '<button type="submit" class="btn btn-ink btn-sm" data-i18n="cookies.save"></button>';
    prefs.appendChild(actions);
    box.appendChild(prefs);

    // En tête du document : un utilisateur au clavier le rencontre tout de suite.
    document.body.insertBefore(box, document.body.firstChild);
    if (window.forgesafeI18n) window.forgesafeI18n.refresh();

    box.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cc]");
      if (!btn) return;
      const action = btn.dataset.cc;
      if (action === "accept") { save({ preferences: true, analytics: true }); close(); }
      else if (action === "reject") { save({ preferences: false, analytics: false }); close(); }
      else if (action === "customize") {
        const show = prefs.hidden;
        prefs.hidden = !show;
        btn.setAttribute("aria-expanded", String(show));
        if (show) { syncSwitches(); const first = prefs.querySelector(".cc-switch"); if (first) first.focus(); }
      }
    });

    prefs.addEventListener("submit", (e) => {
      e.preventDefault();
      save({
        preferences: !!(prefs.elements.namedItem("preferences") || {}).checked,
        analytics: !!(prefs.elements.namedItem("analytics") || {}).checked,
      });
      close();
    });

    box.addEventListener("keydown", (e) => {
      // Échap ferme le panneau rouvert ; au premier passage, un choix reste nécessaire.
      if (e.key === "Escape" && state) close();
    });
  }

  function syncSwitches() {
    ["preferences", "analytics"].forEach((name) => {
      const input = prefs.elements.namedItem(name);
      if (input) input.checked = !!(state && state[name]);
    });
  }

  function open(withPrefs) {
    if (!box) build();
    lastFocus = document.activeElement;
    prefs.hidden = !withPrefs;
    box.querySelector('[data-cc="customize"]').setAttribute("aria-expanded", String(!!withPrefs));
    syncSwitches();
    box.hidden = false;
    requestAnimationFrame(() => box.classList.add("is-open"));
    if (withPrefs) {
      const first = prefs.querySelector(".cc-switch");
      if (first) first.focus();
    }
  }

  function close() {
    if (!box) return;
    box.classList.remove("is-open");
    if (lastFocus && typeof lastFocus.focus === "function" && document.contains(lastFocus) && lastFocus !== document.body) {
      lastFocus.focus();
    }
    lastFocus = null;
  }

  window.forgesafeConsent = {
    get: () => state,
    has: (cat) => cat === "necessary" || !!(state && state[cat]),
    open: () => open(true),
  };

  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-cc-open]");
    if (!opener) return;
    e.preventDefault();
    open(true);
  });

  if (state) {
    activateScripts(state);
  } else {
    // Un court délai laisse la page s'afficher avant le bandeau.
    setTimeout(() => open(false), 900);
  }
})();
