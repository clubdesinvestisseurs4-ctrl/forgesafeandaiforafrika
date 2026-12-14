(() => {
  "use strict";

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const animate = hasGSAP && !prefersReducedMotion;
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  const t = (key, fallback) => (window.forgesafeI18n ? window.forgesafeI18n.t(key) : fallback);
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ---------- En-tête : bordure, masquage au défilement, barre de progression ---------- */
  const header = document.getElementById("header");
  const progressBar = document.getElementById("progressBar");
  const mainNav = document.getElementById("main-nav");
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle("scrolled", y > 12);
      const navOpen = mainNav && mainNav.classList.contains("open");
      if (!navOpen && y > 320 && y > lastY + 4) header.classList.add("is-hidden");
      else if (y < lastY - 4 || y <= 320) header.classList.remove("is-hidden");
    }
    if (progressBar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    }
    lastY = y;
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  // Le focus clavier fait toujours réapparaître l'en-tête.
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

  /* ---------- Séquence d'ouverture ---------- */
  // Les deux lignes du titre montent depuis leur cache, les étincelles du logo jaillissent
  // au bout de la 1re ligne, puis les trois métiers et leurs solutions arrivent.
  const heroTitle = document.querySelector(".hero-title");
  const heroDone = () => root.classList.add("hero-done");

  const splitWords = (el, wordClass) => {
    const words = el.textContent.trim().split(/\s+/);
    el.textContent = "";
    words.forEach((w, i) => {
      const span = document.createElement("span");
      span.className = wordClass;
      span.textContent = w;
      el.appendChild(span);
      if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
    });
    return Array.from(el.querySelectorAll("." + wordClass));
  };

  let sparks = null;
  const placeSparks = () => {
    if (!sparks || !heroTitle) return;
    const firstLine = heroTitle.querySelector(".hero-line");
    if (!firstLine) return;
    const range = document.createRange();
    range.selectNodeContents(firstLine);
    const rects = range.getClientRects();
    if (!rects.length) return;
    const last = rects[rects.length - 1];
    const box = heroTitle.getBoundingClientRect();
    const fs = parseFloat(getComputedStyle(heroTitle).fontSize) || 60;
    // Le coin bas-gauche des étincelles touche le point final, comme le marteau sur l'enclume.
    sparks.style.left = `${last.right - box.left + fs * 0.02}px`;
    sparks.style.top = `${last.top - box.top + last.height * 0.6 - fs * 0.72}px`;
  };

  if (heroTitle) {
    sparks = document.createElement("span");
    sparks.className = "sparks";
    sparks.setAttribute("aria-hidden", "true");
    sparks.innerHTML =
      '<svg viewBox="0 0 40 40" width="100%" height="100%">' +
      '<path d="M9 35 L32 30 L33 36 Z" fill="currentColor"/>' +
      '<path d="M9 29 L27 10 L32 15 Z" fill="currentColor"/>' +
      '<path d="M5 28 L7 3 L13 4 Z" fill="currentColor"/>' +
      "</svg>";
    heroTitle.appendChild(sparks);
    // Position recalculée quand la largeur ou la langue change la longueur de la 1re ligne.
    window.addEventListener("resize", placeSparks);
    document.addEventListener("forgesafe:lang", () => requestAnimationFrame(placeSparks));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeSparks);
  }

  const runHero = () => {
    if (!heroTitle) { heroDone(); return; }
    placeSparks();
    if (!animate) { heroDone(); return; }

    const intro = document.querySelector(".hero-intro");
    const trades = gsap.utils.toArray(".trade");
    const lines = Array.from(heroTitle.querySelectorAll(".hero-line-i"));

    const tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: () => { heroDone(); placeSparks(); } });
    tl.set([...lines, intro, ...trades], { opacity: 1 });
    tl.fromTo(lines, { yPercent: 105 }, { yPercent: 0, duration: 1.1, stagger: 0.14, clearProps: "transform" });

    if (sparks) {
      const strokes = sparks.querySelectorAll("path");
      tl.fromTo(strokes, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, stagger: 0.06, ease: "back.out(3)" }, 0.55);
    }

    if (intro) tl.fromTo(intro.children, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, clearProps: "transform" }, "-=0.6");
    if (trades.length) {
      tl.fromTo(trades, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, clearProps: "transform" }, "-=0.6");
      tl.fromTo(".trade-item", { x: -12, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, stagger: 0.035, clearProps: "transform" }, "-=0.6");
    }
  };

  // On attend la police : les étincelles se placent sur la largeur réelle de la 1re ligne.
  if (heroTitle && animate && document.fonts && document.fonts.ready) {
    let started = false;
    const start = () => { if (!started) { started = true; runHero(); } };
    document.fonts.ready.then(start);
    setTimeout(start, 1200);
  } else {
    runHero();
  }

  /* ---------- Titres de section : les mots montent un par un ---------- */
  if (animate) {
    document.querySelectorAll(".section-title").forEach((title) => {
      if (title.closest(".hero")) return;
      const words = splitWords(title, "sw");
      const inners = words.map((w) => {
        const inner = document.createElement("span");
        inner.className = "sw-i";
        inner.textContent = w.textContent;
        w.textContent = "";
        w.appendChild(inner);
        return inner;
      });
      gsap.fromTo(inners, { yPercent: 115 }, {
        yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.05,
        scrollTrigger: { trigger: title, start: "top 88%", once: true },
      });
    });
  }

  /* ---------- Apparition des blocs .reveal ---------- */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));
  if (animate) {
    gsap.set(revealEls, { opacity: 0, y: 28 });
    ScrollTrigger.batch(revealEls, {
      start: "top 90%",
      once: true,
      onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: "power3.out", overwrite: true }),
    });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ---------- Services : panneaux qui s'empilent ---------- */
  const panels = animate ? gsap.utils.toArray(".panel") : [];
  if (panels.length) {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 901px) and (min-height: 641px)", () => {
      panels.forEach((panel, i) => {
        const next = panels[i + 1];
        if (!next) return;
        gsap.fromTo(panel, { scale: 1, "--shade": 0 }, {
          scale: 0.92, "--shade": 0.35, ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom", end: "top 30%", scrub: true },
        });
      });
    });
    panels.forEach((panel) => {
      const items = panel.querySelectorAll(".panel-text > .tile, .panel-title, .panel-desc, .panel-list li, .panel-link");
      gsap.fromTo(items, { y: 30, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.06, ease: "power3.out",
        scrollTrigger: { trigger: panel, start: "top 75%", once: true },
      });
      const img = panel.querySelector(".panel-visual img");
      if (img) {
        gsap.fromTo(img, { scale: 1.18 }, { scale: 1, ease: "none", scrollTrigger: { trigger: panel, start: "top bottom", end: "top 20%", scrub: true } });
      }
      const bars = panel.querySelectorAll(".illu-bar, .illu-block");
      if (bars.length) {
        gsap.fromTo(bars, { scaleX: 0, transformOrigin: "0% 50%" }, {
          scaleX: 1, duration: 0.9, stagger: 0.08, ease: "expo.out",
          scrollTrigger: { trigger: panel, start: "top 65%", once: true },
        });
      }
      const cells = panel.querySelectorAll(".scope-cell");
      if (cells.length) {
        gsap.fromTo(cells, { y: 24, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.07, ease: "power3.out",
          scrollTrigger: { trigger: panel, start: "top 65%", once: true },
        });
      }
    });
  }

  /* ---------- CyberBrain : le rapport d'exemple se remplit comme une analyse ---------- */
  const report = document.querySelector(".report");
  if (report && animate) {
    const rows = report.querySelectorAll(".checks li");
    const chips = report.querySelectorAll(".chip");
    const arc = report.querySelector(".score-arc");
    const tl = gsap.timeline({ scrollTrigger: { trigger: report, start: "top 75%", once: true } });
    tl.fromTo(rows, { x: -12, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: "power3.out" })
      .fromTo(chips, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, stagger: 0.12, ease: "back.out(2.5)" }, 0.25);
    if (arc) {
      const full = parseFloat(arc.getAttribute("stroke-dasharray")) || 213.6;
      const target = parseFloat(arc.getAttribute("stroke-dashoffset")) || 0;
      tl.fromTo(arc, { attr: { "stroke-dashoffset": full } }, { attr: { "stroke-dashoffset": target }, duration: 1.2, ease: "power2.out" }, 0.6);
    }
    tl.fromTo(report.querySelectorAll(".report-score-row, .report-incident"), { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: "power3.out" }, 0.9);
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

  /* ---------- Solutions : cartes en cascade, images en parallaxe ---------- */
  if (animate) {
    const solutions = gsap.utils.toArray(".solution");
    if (solutions.length) {
      gsap.set(solutions, { opacity: 0, y: 48 });
      ScrollTrigger.batch(solutions, {
        start: "top 88%",
        once: true,
        onEnter: (batch) => gsap.to(batch, { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "expo.out", overwrite: true }),
      });
    }
    gsap.utils.toArray(".solution .demo-poster").forEach((img) => {
      gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }

  /* ---------- Compteurs ---------- */
  const counters = document.querySelectorAll(".stat-num[data-count]");
  const animateCounter = (el) => {
    const target = parseInt(el.dataset.count, 10) || 0;
    const duration = 1400;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = String(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animateCounter(entry.target); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => { el.textContent = "0"; counterObserver.observe(el); });
  }

  /* ---------- Vidéos de démonstration : aperçu au survol, lecture au clic ---------- */
  document.querySelectorAll(".demo-media").forEach((media) => {
    const playBtn = media.querySelector(".play-btn");
    const videoSrc = media.dataset.videoSrc;
    if (!playBtn) return;

    if (!videoSrc) {
      playBtn.addEventListener("click", () => {
        playBtn.disabled = true;
        playBtn.setAttribute("aria-label", t("demos.soonAria", "Vidéo bientôt disponible"));
      });
      return;
    }

    let previewVideo = null;
    if (isFinePointer && !prefersReducedMotion) {
      media.addEventListener("mouseenter", () => {
        if (!previewVideo) {
          previewVideo = document.createElement("video");
          previewVideo.src = videoSrc;
          previewVideo.muted = true;
          previewVideo.loop = true;
          previewVideo.playsInline = true;
          previewVideo.preload = "metadata";
          previewVideo.classList.add("demo-preview");
          media.insertBefore(previewVideo, playBtn);
        }
        media.classList.add("is-previewing");
        previewVideo.currentTime = 0;
        previewVideo.play().catch(() => {});
      });
      media.addEventListener("mouseleave", () => {
        media.classList.remove("is-previewing");
        if (previewVideo) previewVideo.pause();
      });
    }

    playBtn.addEventListener("click", () => {
      if (previewVideo) previewVideo.remove();
      media.classList.remove("is-previewing");
      const video = document.createElement("video");
      video.src = videoSrc;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      const poster = media.querySelector(".demo-poster");
      if (poster) poster.remove();
      playBtn.remove();
      media.appendChild(video);
      video.focus();
    });
  });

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
      const subject = `Demande de contact — ${data.service}`;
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

  /* ---------- Boutons magnétiques ---------- */
  if (isFinePointer && !prefersReducedMotion) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      const inner = btn.querySelector("span");
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${relX * 0.16}px, ${relY * 0.3}px)`;
        if (inner) inner.style.transform = `translate(${relX * 0.08}px, ${relY * 0.14}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
        if (inner) inner.style.transform = "";
      });
    });
  }

  // Les polices et images changent les hauteurs : on recalcule les déclencheurs une fois tout chargé.
  if (hasGSAP) window.addEventListener("load", () => ScrollTrigger.refresh());
})();
