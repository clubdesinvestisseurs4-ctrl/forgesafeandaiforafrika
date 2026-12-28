(() => {
  "use strict";

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const animate = hasGSAP && !prefersReducedMotion;
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  const t = (key, fallback) => (window.forgesafeI18n ? window.forgesafeI18n.t(key) : fallback);

  /* ---------- Barre du haut : elle se cache en descendant, revient en remontant ---------- */
  const header = document.getElementById("header");
  const mainNav = document.getElementById("main-nav");
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    if (header) {
      const navOpen = mainNav && mainNav.classList.contains("open");
      header.classList.toggle("is-plein", y > 40);
      if (!navOpen && y > 160 && y > lastY + 4) header.classList.add("is-hidden");
      else if (y < lastY - 4 || y <= 160) header.classList.remove("is-hidden");
    }
    lastY = y;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  // Le focus clavier fait toujours réapparaître la barre.
  if (header) header.addEventListener("focusin", () => header.classList.remove("is-hidden"));

  /* ---------- Menu mobile ---------- */
  const navToggle = document.getElementById("navToggle");
  if (navToggle && mainNav) {
    const setOpen = (isOpen) => {
      mainNav.classList.toggle("open", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      navToggle.setAttribute("aria-label", isOpen ? t("nav.toggle.close", "Fermer le menu") : t("nav.toggle.open", "Ouvrir le menu"));
    };
    navToggle.addEventListener("click", () => setOpen(!mainNav.classList.contains("open")));
    mainNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mainNav.classList.contains("open")) { setOpen(false); navToggle.focus(); } });
  }

  /* ---------- Lien actif dans le menu selon la section visible ---------- */
  const navLinks = Array.from(document.querySelectorAll(".main-nav a[data-nav]"));
  const navTargets = navLinks
    .map((a) => { const id = (a.getAttribute("href") || "").split("#")[1]; return id ? document.getElementById(id) : null; })
    .filter(Boolean);
  if (navTargets.length && "IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navTargets.forEach((el) => spy.observe(el));
  }

  /* ---------- Vidéos de démonstration, dans une fenêtre ---------- */
  const player = document.getElementById("player");
  if (player && typeof player.showModal === "function") {
    const video = player.querySelector("video");
    document.querySelectorAll("[data-video]").forEach((btn) => {
      btn.addEventListener("click", () => {
        video.poster = btn.dataset.poster || "";
        video.src = btn.dataset.video;
        player.showModal();
        video.play().catch(() => {});
      });
    });
    player.querySelector(".player-close").addEventListener("click", () => player.close());
    player.addEventListener("click", (e) => { if (e.target === player) player.close(); });
    player.addEventListener("close", () => { video.pause(); video.removeAttribute("src"); video.load(); });
  }

  /* ---------- Pages secondaires : apparition des blocs .reveal ---------- */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (animate && revealEls.length) {
    gsap.set(revealEls, { opacity: 0, y: 24 });
    ScrollTrigger.batch(revealEls, {
      start: "top 92%",
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", overwrite: true }),
    });
  }

  /* ---------- Page contact : le formulaire est préparé quand on vient d'un prix (?offre=) ou du
     calculateur (?devis=, détail gardé le temps de la visite) ---------- */
  const service = document.getElementById("service");
  const message = document.getElementById("message");
  if (service && message) {
    const demande = new URLSearchParams(window.location.search);
    const voulu = demande.get("service");
    if (Array.from(service.options).some((o) => o.value === voulu)) service.value = voulu;
    const offre = /^pricing(\.[a-z]+){1,2}$/.test(demande.get("offre") || "") ? demande.get("offre") : "";
    let devis = "";
    if (demande.has("devis")) { try { devis = sessionStorage.getItem("forgesafe-devis") || ""; } catch (e) {} }
    const preparer = () => {
      const nom = offre ? t(offre, offre) : "";
      const texte = devis || (nom && nom !== offre ? t("contact.about", "").replace("{offre}", nom) : "");
      // On ne touche jamais à un message déjà écrit par le visiteur.
      if (!texte || (message.value.trim() && message.dataset.auto !== message.value)) return;
      message.value = texte;
      message.dataset.auto = texte;
    };
    preparer();
    document.addEventListener("forgesafe:lang", preparer);
  }

  /* ---------- Pages légales : sommaire construit à partir des titres ---------- */
  const toc = document.querySelector(".legal-toc");
  const doc = document.querySelector(".legal-doc");
  if (toc && doc) {
    const list = toc.querySelector("ol");
    const heads = Array.from(doc.querySelectorAll("h3"));
    heads.forEach((h, i) => {
      if (!h.id) h.id = `section-${i + 1}`;
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = `#${h.id}`;
      a.textContent = h.textContent.replace(/^\d+\.\s*/, "");
      li.appendChild(a);
      list.appendChild(li);
    });
    toc.classList.add("is-ready");
    if ("IntersectionObserver" in window) {
      const links = Array.from(list.querySelectorAll("a"));
      const tocSpy = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === `#${entry.target.id}`));
        });
      }, { rootMargin: "-20% 0px -70% 0px" });
      heads.forEach((h) => tocSpy.observe(h));
    }
  }
  /* ---------- Formulaire de contact ---------- */
  // Envoyé via l'API CyberBrain (Render), qui relaie vers enquiries@ par Resend. Si l'API ne
  // répond pas, on bascule sur un mailto pré-rempli pour ne jamais perdre une demande.
  const CONTACT_API_URL = "https://cyberbrain-api.onrender.com/public/contact";
  const CONTACT_EMAIL = "enquiries@forgesafeds.org";
  // L'offre gratuite Render met l'API en veille : le premier appel peut prendre ~1 min.
  const CONTACT_TIMEOUT_MS = 70000;
  const contactForm = document.getElementById("contactForm");
  const formNote = document.getElementById("formNote");
  if (contactForm && formNote) {
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const field = (id) => contactForm.elements.namedItem(id);

    const openMailto = (data) => {
      const subject = `Demande de contact : ${data.service}`;
      const body = `${data.message}\n\n${data.name}\n${data.email}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!contactForm.checkValidity()) {
        formNote.textContent = t("contact.form.errorRequired", "Merci de remplir tous les champs requis.");
        const firstInvalid = contactForm.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }
      const serviceSelect = field("service");
      const data = {
        name: field("name").value.trim(),
        email: field("email").value.trim(),
        service: serviceSelect.options[serviceSelect.selectedIndex].text,
        message: field("message").value.trim(),
        website: field("website").value,
        // Indique à l'API que la demande vient du site ForgeSafe (et non de la page
        // CyberBrain) : l'e-mail reçu est alors signé ForgeSafe et marqué « Site ForgeSafe ».
        source: "forgesafe",
      };

      submitBtn.disabled = true;
      formNote.textContent = t("contact.form.sending", "Envoi en cours…");
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), CONTACT_TIMEOUT_MS);
      try {
        const res = await fetch(CONTACT_API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
          signal: controller.signal,
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        formNote.textContent = t("contact.form.success", "Merci, votre demande a bien été envoyée. Nous revenons vers vous sous 24 à 48h.");
        contactForm.reset();
      } catch (err) {
        formNote.textContent = t("contact.form.fallback", "L'envoi automatique n'a pas abouti : votre messagerie s'ouvre avec la demande pré-remplie, il vous suffit de l'envoyer.");
        openMailto(data);
      } finally {
        clearTimeout(timer);
        submitBtn.disabled = false;
      }
    });
  }

  /* ---------- Année du pied de page ---------- */
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Les polices et images changent les hauteurs : on recalcule les déclencheurs une fois tout chargé.
  if (hasGSAP) window.addEventListener("load", () => ScrollTrigger.refresh());
})();
