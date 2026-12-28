/* =========================================================
   Accueil : la journée.
   Sur grand écran, la scène est fixe : le défilement fait avancer l'heure, la lumière de la
   fenêtre tourne sur le mur et chaque écran arrive à son moment. Sur téléphone, ou quand les
   animations sont réduites, les moments se suivent et la lumière est dessinée une seule fois.
   ========================================================= */
(() => {
  "use strict";
  const journee = document.getElementById("journee");
  const scene = document.getElementById("scene");
  if (!journee || !scene) return;

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const borne = (v, a, b) => Math.min(b, Math.max(a, v));
  const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  const grand = window.matchMedia("(min-width: 961px) and (min-height: 600px)");
  const header = document.getElementById("header");
  const horloge = document.getElementById("horloge");
  const chiffres = $$("span", horloge);
  const ouverture = document.getElementById("ouverture");
  const moments = $$(".moment", scene);
  const murs = moments.map((m) => $(".mur", m));
  const textes = moments.map((m) => $(".moment-texte", m));
  const heures = moments.map((m) => Number(m.dataset.heure));

  /* ---------- Les montants des écrans, écrits comme dans la langue de la page ---------- */
  const comptes = $$("[data-compte]");
  const nombre = (n) => new Intl.NumberFormat(document.documentElement.lang === "en" ? "en-GB" : "fr-FR").format(Math.round(n)).replace(/\u202f/g, "\u00a0");
  const ecrireNombres = () => $$("[data-n]", scene).forEach((el) => { el.textContent = nombre(Number(el.dataset.n)); });
  // Les deux totaux de la balance montent ensemble et s'arrêtent sur le même montant.
  let compteur = null;
  const compter = () => {
    if (!hasGSAP || reduit) return;
    if (compteur) compteur.kill();
    const v = { n: 0.62 };
    compteur = gsap.to(v, { n: 1, duration: 1, ease: "power3.out", onUpdate: () => comptes.forEach((el) => { el.textContent = nombre(Number(el.dataset.n) * v.n); }) });
  };

  /* ---------- La lumière : où tombe la fenêtre sur le mur, heure par heure ----------
     heure, mur à l'ombre, mur au soleil, force, centre x et y, demi-largeur et demi-hauteur,
     inclinaison, flou des bords, décalage des ombres x et y. */
  const JOUR = [
    [5.4,   [205, 214, 226], [255, 250, 240], 0,    1.05, 0.10, 0.62, 0.34, -1.15, 0.10, -46, 26],
    [7.2,   [231, 237, 244], [255, 255, 255], 1,    0.70, 0.36, 0.66, 0.46, -0.86, 0.055, -40, 30],
    [7.967, [232, 238, 244], [255, 255, 255], 1,    0.66, 0.44, 0.66, 0.50, -0.66, 0.05, -34, 32],
    [12.667,[233, 238, 243], [255, 255, 255], 1,    0.60, 0.62, 0.60, 0.40, -0.10, 0.04, -5, 34],
    [18.5,  [222, 224, 230], [255, 246, 231], 1,    0.56, 0.48, 0.74, 0.50, 0.72, 0.065, 42, 26],
    [19.8,  [142, 153, 174], [255, 226, 190], 0.25, 0.42, 0.34, 0.86, 0.42, 1.15, 0.11, 56, 18],
    [20.6,  [40, 55, 86],    [60, 78, 116],   0,    0.40, 0.30, 0.70, 0.42, 1.2,  0.12, 40, 18],
    [21.5,  [9, 21, 43],     [24, 42, 76],    0,    0.30, 0.44, 0.58, 0.48, -0.40, 0.09, -20, 26],
    [26.2,  [8, 19, 39],     [23, 41, 75],    0.8,  0.34, 0.46, 0.58, 0.50, -0.30, 0.085, -20, 26],
    [28.6,  [16, 30, 56],    [30, 49, 84],    0,    0.40, 0.46, 0.58, 0.50, -0.20, 0.09, -20, 26],
    [29.4,  [116, 131, 156], [255, 236, 212], 0,    0.95, 0.10, 0.62, 0.34, -1.15, 0.10, -46, 26],
    [31.2,  [224, 231, 239], [255, 252, 245], 0.9,  0.76, 0.34, 0.66, 0.46, -0.90, 0.06, -42, 28],
    [32.084,[233, 238, 244], [255, 255, 255], 1,    0.64, 0.44, 0.66, 0.50, -0.64, 0.05, -34, 32],
  ];
  const mel = (a, b, t) => (Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * t) : a + (b - a) * t);
  const lumiereA = (h) => {
    const n = borne(JOUR.findIndex((k) => k[0] >= h), 1, JOUR.length - 1) || JOUR.length - 1;
    const a = JOUR[n - 1], b = JOUR[n], t = borne((h - a[0]) / (b[0] - a[0]), 0, 1);
    return a.map((v, i) => mel(v, b[i], t));
  };

  const N = 7; // écrans au plus qui font une ombre
  const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const FRAG = `precision highp float;
uniform vec2 R;uniform float E,F,I,S,P,T,L;uniform vec3 A,B;uniform vec4 W;uniform vec2 D;uniform vec4 K[${N}];uniform float Z[${N}];uniform vec4 G;
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float e(float x){return .5+.5*sign(x)*(1.-exp(-1.27*x*x-.4*abs(x)));}
float boite(vec2 p,vec4 k,float s){return clamp(e((p.x-k.x)/s)-e((p.x-k.z)/s),0.,1.)*clamp(e((p.y-k.y)/s)-e((p.y-k.w)/s),0.,1.);}
void main(){
  vec2 p=vec2(gl_FragCoord.x,R.y*E-gl_FragCoord.y)/E;
  vec2 q=(p-W.xy*R)/F;q.x-=S*q.y;vec2 u=q/W.zw;
  float s=P*(1.+.5*length(q));
  // la fenêtre : deux vantaux, trois rangées de carreaux
  float v=smoothstep(1.+s,1.-s,abs(u.x))*smoothstep(1.+s,1.-s,abs(u.y));
  v*=smoothstep(.022-s*.55,.022+s*.9,abs(u.x))*.92+.08;
  float r=abs(abs(u.y)-.36);v*=smoothstep(.016-s*.55,.016+s*.9,r)*.9+.1;
  // un feuillage dehors, à peine visible, qui bouge doucement
  vec2 f=q*3.1+vec2(T*.05,sin(T*.21)*.12);
  float g=n(f+n(f*1.9+T*.07)*1.4)*.62+n(f*2.7-T*.05)*.38;
  v*=mix(1.,smoothstep(.2,.62,g),.34);
  float o=0.,c=0.;
  for(int i=0;i<${N};i++){if(Z[i]<=0.)continue;float d=Z[i]/22.;
    o=max(o,boite(p-D*d,K[i],5.+9.*d));c=max(c,boite(p-vec2(0.,10.*d),K[i],14.+16.*d)*.2);}
  vec3 m=A*(1.-c)*(1.-.035*smoothstep(.1,1.1,length(p/R-vec2(.6,.4))));
  vec3 x=mix(m,B,clamp(I*v*(1.-o*.94),0.,1.));
  // la nuit, l'écran éclaire le mur
  x+=L*vec3(.10,.17,.30)*boite(p,G,150.)*(1.-.4*boite(p,G,8.));
  x+=(h(gl_FragCoord.xy+fract(T))-.5)*.012;
  gl_FragColor=vec4(x,1.);}`;

  const creerLumiere = (toile) => {
    const gl = toile.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
    if (!gl) return null;
    const prog = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
      const sh = gl.createShader(type); gl.shaderSource(sh, src); gl.compileShader(sh); gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
    const u = {}; for (const x of ["R", "E", "F", "I", "S", "P", "T", "L", "A", "B", "W", "D", "K", "Z", "G"]) u[x] = gl.getUniformLocation(prog, x);
    // La lumière est floue : la moitié des pixels suffit.
    return (w, h, heure, ombres, lueur, temps, souris) => {
      const e = 0.5, tw = Math.round(w * e), th = Math.round(h * e);
      if (toile.width !== tw || toile.height !== th) { toile.width = tw; toile.height = th; }
      gl.viewport(0, 0, tw, th);
      const [, mur, soleil, force, cx, cy, lw, lh, incl, flou, dx, dy] = lumiereA(heure);
      const k = new Float32Array(N * 4), z = new Float32Array(N);
      ombres.slice(0, N).forEach((o, i) => { k.set(o.r, i * 4); z[i] = o.z; });
      gl.uniform2f(u.R, w, h); gl.uniform1f(u.E, e); gl.uniform1f(u.F, Math.max(h, w * 0.62)); gl.uniform1f(u.T, temps);
      gl.uniform3fv(u.A, mur.map((c) => c / 255)); gl.uniform3fv(u.B, soleil.map((c) => c / 255));
      gl.uniform1f(u.I, force); gl.uniform4f(u.W, cx + souris.x * 0.012, cy + souris.y * 0.012, lw, lh); gl.uniform1f(u.S, incl); gl.uniform1f(u.P, flou);
      gl.uniform2f(u.D, dx + souris.x * 14, dy + souris.y * 10);
      gl.uniform4fv(u.K, k); gl.uniform1fv(u.Z, z);
      gl.uniform4fv(u.G, lueur ? lueur.r : [0, 0, 0, 0]); gl.uniform1f(u.L, lueur ? lueur.f : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      return toile;
    };
  };

  /* Les écrans visibles, avec leur distance au mur : ce sont eux qui font les ombres. */
  const ombresDans = (zone, cadre) => $$("[data-ombre]", zone).map((el) => {
    const b = el.getBoundingClientRect();
    if (!b.width || b.right < cadre.left - 80 || b.left > cadre.right + 80 || b.top > cadre.bottom + 80) return null;
    return { el, r: [b.left - cadre.left, b.top - cadre.top, b.right - cadre.left, b.bottom - cadre.top], z: Number(el.dataset.ombre) * (b.width / el.offsetWidth) };
  }).filter(Boolean);

  const estNuit = (h) => h > 19.55 && h < 29.5;
  const souris = { x: 0, y: 0, vx: 0, vy: 0 };

  /* ---------- La scène fixe ---------- */
  const PAS = 0.56;                                   // hauteur d'écran parcourue par unité de temps
  const REPERES = [1.55, 3.15, 4.75, 6.5, 7.85];      // le milieu de chaque moment
  const FIN = 8.3;
  let ligne = null, actif = -1, demonter = null;

  const monterScene = () => {
    const toile = document.getElementById("lumiere");
    const peindre = creerLumiere(toile);
    journee.classList.add("est-scene");
    // Sans carte graphique : un simple dégradé suit l'heure, et les écrans ont une ombre ordinaire.
    journee.classList.toggle("sans-lumiere", !peindre);
    const teinter = () => {
      const [, mur, soleil, force] = lumiereA(etat.h), rgb = (c) => `rgb(${c.map(Math.round).join()})`;
      scene.style.background = `linear-gradient(118deg, ${rgb(mur)} 18%, ${rgb(mel(mur, soleil, force))} 52%, ${rgb(mur)} 96%)`;
    };
    const etat = { h: 7.2 };
    let W = 0, H = 0, visible = true, entree = 0, sale = true;

    const afficherHeure = () => {
      const h = ((etat.h % 24) + 24) % 24, min = Math.floor(h * 60 + 0.02);
      const t = String(Math.floor(min / 60)).padStart(2, "0") + String(min % 60).padStart(2, "0");
      chiffres.forEach((c, i) => { if (c.textContent !== t[i]) c.textContent = t[i]; });
    };

    const etats = (t) => {
      const mis = (m, c, v) => { if (m.classList.contains(c) !== v) { m.classList.toggle(c, v); return v; } return false; };
      mis(murs[0], "on", t > 1.16);
      mis(murs[1], "on", t > 2.78);
      if (mis(murs[2], "on", t > 4.36)) compter();
      mis(murs[3], "on", t > 6.02);
      mis(murs[3], "matin", t > 7.42);
      const nuit = estNuit(etat.h);
      scene.classList.toggle("nuit", nuit);
      if (header) header.classList.toggle("sur-nuit", nuit && journee.getBoundingClientRect().bottom > 60);
      scene.classList.toggle("fin-de-nuit", t > 7.3);
      const n = t < 0.8 ? -1 : REPERES.reduce((m, r, i) => (Math.abs(r - t) < Math.abs(REPERES[m] - t) ? i : m), 0);
      if (n !== actif) { actif = n; textes.forEach((x, i) => x.classList.toggle("actif", i === n)); }
      ouverture.style.pointerEvents = t < 0.7 ? "" : "none";
    };

    const construire = () => {
      if (ligne) { ligne.scrollTrigger.kill(); ligne.kill(); }
      gsap.set([...murs, ...textes, ouverture, horloge], { clearProps: "transform,opacity" });
      W = scene.clientWidth; H = scene.clientHeight;
      journee.style.setProperty("--k", borne(Math.min(W / 1440, H / 860), 0.64, 1.14).toFixed(3));
      journee.style.height = `${H + FIN * PAS * H}px`;
      const taille = murs.map((m) => ({ w: m.offsetWidth, h: m.offsetHeight }));
      const pose = (i, cx, cy, s = 1) => ({ x: cx * W - taille[i].w / 2, y: cy * H - taille[i].h / 2, scale: s });
      // Où se tient chaque écran à son moment : à droite du texte, centré dans la place libre.
      const bord = Math.max(40, (W - 1280) / 2), gauche = bord + Math.min(W * 0.33, 460) + 40;
      const place = (i) => (gauche + W - bord * 0.55) / 2 / W;
      const scenes = [0, 1, 2, 3].map((i) => pose(i, place(i), 0.525));
      // À l'ouverture, les quatre écrans sont accrochés côte à côte, dans l'ordre de la journée.
      const bas = $(".ouverture-bas").getBoundingClientRect().bottom - ouverture.getBoundingClientRect().top;
      const haut = Math.max(bas + 44, H * 0.56), s0 = 0.62;
      let x = bord;
      const depart = [0, 0.05, 0.015, 0.07].map((d, i) => {
        const p = pose(i, (x + (taille[i].w * s0) / 2) / W, (haut + d * H + (taille[i].h * s0) / 2) / H, s0);
        // Au départ, seule la commande de la table 5 se voit : la cuisine et la caisse sont rangées derrière.
        x += (i === 1 ? $(".c-commande", murs[1]).offsetWidth : taille[i].w) * s0 + W * 0.022;
        return p;
      });

      // La journée est en haut de la page : ses bornes sont des nombres, justes même si l'on reconstruit la scène en cours de route.
      ligne = gsap.timeline({ defaults: { ease: "power2.inOut" }, scrollTrigger: { start: 0, end: FIN * PAS * H, scrub: 0.5 }, onUpdate: () => { sale = true; } });
      depart.forEach((d, i) => gsap.set(murs[i], d));
      const sortir = (i, a) => ligne.to(textes[i], { y: -36, opacity: 0, duration: 0.22, ease: "power2.in" }, a);
      const entrer = (i, a) => ligne.fromTo(textes[i], { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.34, ease: "power3.out" }, a);
      const heure = (i, a, d) => ligne.to(etat, { h: heures[i], duration: d, ease: "power1.inOut" }, a);

      // L'ouverture laisse la place à 07:58
      ligne.to(ouverture, { y: -H * 0.95, duration: 0.85, ease: "power1.in" }, 0.12)
        .fromTo(murs[0], depart[0], { ...scenes[0], duration: 0.95 }, 0.2)
        .fromTo(murs[1], depart[1], { ...pose(1, place(1) + 0.1, 1.5, 0.94), duration: 0.8 }, 0.2)
        .fromTo(murs[2], depart[2], { ...pose(2, place(2) + 0.24, 1.5, 0.94), duration: 0.72 }, 0.2)
        .fromTo(murs[3], depart[3], { ...pose(3, 1.4, 1.5, 0.94), duration: 0.72 }, 0.2)
        .fromTo([horloge, ".scene-note"], { opacity: 0 }, { opacity: 1, duration: 0.25, ease: "none" }, 0.78);
      heure(0, 0.2, 0.85); entrer(0, 0.86);
      // 12:40, puis 18:30 : l'écran suivant pousse le précédent
      [[1, 2.05], [2, 3.65]].forEach(([i, a]) => {
        sortir(i - 1, a - 0.08); heure(i, a, 0.72);
        ligne.to(murs[i - 1], { ...pose(i - 1, place(i - 1), -0.55, 0.96), duration: 0.74 }, a)
          .fromTo(murs[i], pose(i, place(i), 1.55, 0.96), { ...scenes[i], duration: 0.74, immediateRender: false }, a + 0.06);
        entrer(i, a + 0.46);
      });
      // La nuit tombe, puis le matin revient sur le même écran
      sortir(2, 5.17); heure(3, 5.2, 0.9);
      ligne.to(murs[2], { ...pose(2, place(2), -0.55, 0.96), duration: 0.74 }, 5.22)
        .fromTo(murs[3], pose(3, place(3), 1.55, 0.96), { ...scenes[3], duration: 0.76, immediateRender: false }, 5.34);
      entrer(3, 5.82);
      sortir(3, 7.0); heure(4, 7.02, 0.62); entrer(4, 7.42);
      ligne.to(".scene-note", { opacity: 0, duration: 0.15, ease: "none" }, 7.15).to({}, { duration: 0.01 }, FIN - 0.01);
      sale = true;
    };

    const image = (ms) => {
      if (!visible) return;
      const t = ligne ? ligne.time() : 0;
      souris.vx += (souris.x - souris.vx) * 0.06; souris.vy += (souris.y - souris.vy) * 0.06;
      if (sale) { afficherHeure(); etats(t); if (!peindre) teinter(); }
      // Sans défilement, seul le feuillage bouge : une image sur deux suffit.
      if (peindre && (sale || (Math.round(ms * 60) % 2 === 0))) {
        const cadre = scene.getBoundingClientRect();
        const ombres = ombresDans(scene, cadre);
        const ecran = ombres.find((o) => "lueur" in o.el.dataset);
        const f = borne(Math.min((etat.h - 19.8) / 2, (29.2 - etat.h) / 1.6), 0, 1);
        peindre(W, H, etat.h - entree, ombres, ecran && f > 0 ? { r: ecran.r, f } : null, ms, { x: souris.vx, y: souris.vy });
      }
      sale = false;
    };

    const bouger = (ev) => { souris.x = (ev.clientX / W) * 2 - 1; souris.y = (ev.clientY / H) * 2 - 1; };
    const vue = new IntersectionObserver((e) => { visible = e[0].isIntersecting; if (!visible && header) header.classList.remove("sur-nuit"); sale = true; });
    const refaire = () => { ecrireNombres(); construire(); ScrollTrigger.refresh(); };
    let attente = 0;
    const redim = () => { clearTimeout(attente); attente = setTimeout(() => { if (scene.clientWidth !== W || scene.clientHeight !== H) refaire(); }, 120); };
    // Au clavier, un lien d'un moment caché amène ce moment à l'écran.
    const focus = (ev) => {
      const i = textes.findIndex((x) => x.contains(ev.target));
      if (i >= 0 && i !== actif) allerA(i); else if (ouverture.contains(ev.target) && actif >= 0) window.scrollTo({ top: 0 });
    };

    ecrireNombres(); construire();
    vue.observe(scene);
    gsap.ticker.add(image);
    window.addEventListener("pointermove", bouger, { passive: true });
    window.addEventListener("resize", redim);
    scene.addEventListener("focusin", focus);
    document.addEventListener("forgesafe:lang", refaire);

    // À l'arrivée, une seule fois : le jour se lève, le titre sort, les écrans montent.
    const titreCache = Number(getComputedStyle($(".ouverture-titre")).opacity) < 0.05;
    journee.classList.add("pret");
    if (window.scrollY < 40) {
      const lever = { v: 1.7 };
      // Sur une connexion lente, le titre est déjà affiché : on ne le recache pas.
      if (titreCache) {
        gsap.fromTo(".ligne", { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(-10% -5% -25% 0)", duration: 1, stagger: 0.13, ease: "power3.out", clearProps: "clipPath" });
        gsap.fromTo(".ligne > span", { yPercent: 70 }, { yPercent: 0, duration: 1, stagger: 0.13, ease: "expo.out", clearProps: "transform" });
        gsap.fromTo(".ouverture-bas", { opacity: 0 }, { opacity: 1, duration: 0.7, delay: 0.55, ease: "none" });
      }
      gsap.to(lever, { v: 0, duration: 2, ease: "power2.out", onUpdate: () => { entree = lever.v; sale = true; } });
      murs.forEach((m, i) => gsap.fromTo(m, { "--dy": `${260 + i * 40}px` }, { "--dy": "0px", duration: 1.25, delay: 0.2 + i * 0.09, ease: "expo.out", onUpdate: () => { sale = true; } }));
    }

    demonter = () => {
      if (ligne) { ligne.scrollTrigger.kill(); ligne.kill(); ligne = null; }
      vue.disconnect(); gsap.ticker.remove(image);
      window.removeEventListener("pointermove", bouger); window.removeEventListener("resize", redim);
      scene.removeEventListener("focusin", focus); document.removeEventListener("forgesafe:lang", refaire);
      gsap.set([...murs, ...textes, ouverture, horloge, ".scene-note"], { clearProps: "all" });
      journee.classList.remove("est-scene", "sans-lumiere"); scene.style.background = ""; journee.style.height = ""; journee.style.removeProperty("--k");
      scene.classList.remove("nuit", "fin-de-nuit"); actif = -1;
      if (header) header.classList.remove("sur-nuit");
    };
  };

  const allerA = (i, doux = true) => {
    const haut = journee.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: haut + REPERES[i] * PAS * scene.clientHeight, behavior: doux && !reduit ? "smooth" : "instant" });
  };

  /* ---------- Les moments à la suite ---------- */
  const monterSuite = () => {
    const peintre = creerLumiere(document.createElement("canvas"));
    journee.classList.toggle("sans-lumiere", !peintre);
    const zones = [ouverture, ...moments];
    let largeur = 0;
    ecrireNombres();
    const dessiner = () => {
      if (!peintre) return;
      zones.forEach((z, i) => {
        let c = $(".lumiere-fixe", z);
        if (!c) { c = document.createElement("canvas"); c.className = "lumiere-fixe"; c.setAttribute("aria-hidden", "true"); z.prepend(c); }
        const b = z.getBoundingClientRect(), w = Math.round(b.width), h = Math.round(b.height);
        const heure = i ? heures[i - 1] : 7.2, ombres = ombresDans(z, b), ecran = ombres.find((o) => "lueur" in o.el.dataset);
        const source = peintre(w, h, heure, ombres, ecran && estNuit(heure) ? { r: ecran.r, f: 1 } : null, 3, { x: 0, y: 0 });
        c.width = source.width; c.height = source.height;
        c.getContext("2d").drawImage(source, 0, 0);
      });
    };
    const refaire = () => { ecrireNombres(); dessiner(); };
    const redim = () => { if (window.innerWidth !== largeur) { largeur = window.innerWidth; dessiner(); } };
    largeur = window.innerWidth;
    let fin = 0;
    const voir = new IntersectionObserver((e) => e.forEach((x) => {
      if (!x.isIntersecting) return;
      voir.unobserve(x.target); x.target.classList.add("on");
      if (x.target === murs[2]) compter();
      // Les écrans ont bougé : leurs ombres aussi.
      clearTimeout(fin); fin = setTimeout(dessiner, 1700);
    }), { threshold: 0.35 });
    murs.forEach((m) => (reduit ? m.classList.add("on") : voir.observe(m)));
    dessiner();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(dessiner);
    window.addEventListener("load", dessiner);
    window.addEventListener("resize", redim);
    document.addEventListener("forgesafe:lang", refaire);
    journee.classList.add("pret");
    demonter = () => {
      voir.disconnect(); clearTimeout(fin); window.removeEventListener("resize", redim); window.removeEventListener("load", dessiner);
      document.removeEventListener("forgesafe:lang", refaire); $$(".lumiere-fixe").forEach((c) => c.remove());
    };
  };

  const monter = () => {
    if (demonter) { demonter(); demonter = null; }
    murs.forEach((m) => m.classList.remove("on", "matin"));
    if (hasGSAP && !reduit && grand.matches) monterScene(); else monterSuite();
    if (hasGSAP) ScrollTrigger.refresh();
  };

  /* ---------- Les liens vers un moment (menu, métiers, autres pages) ---------- */
  const CIBLES = { solutions: 0, gestion: 0, kuwepo: 0, cookafrica: 1, erp: 2, cybersecurite: 3, cyberbrain: 3, expert: 4 };
  const suivre = (hash, doux) => {
    const i = CIBLES[hash.slice(1)];
    if (i === undefined) {
      const el = hash.length > 1 && document.getElementById(hash.slice(1));
      if (!el || el === document.getElementById("top")) return false;
      el.scrollIntoView({ behavior: doux && !reduit ? "smooth" : "instant" });
      return true;
    }
    if (journee.classList.contains("est-scene")) allerA(i, doux);
    else moments[i].scrollIntoView({ behavior: doux && !reduit ? "smooth" : "instant" });
    return true;
  };
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a && !e.ctrlKey && !e.metaKey && !e.shiftKey && suivre(a.getAttribute("href"), true)) { e.preventDefault(); history.replaceState(null, "", a.getAttribute("href")); }
  });
  window.addEventListener("hashchange", () => suivre(location.hash, false));
  // Un lien direct (#erp) ne doit pas faire défiler l'intérieur de la scène, pour les navigateurs sans « overflow: clip ».
  const cadre = document.getElementById("scene");
  cadre.addEventListener("scroll", () => { if (cadre.scrollTop) cadre.scrollTop = 0; });

  // Le défilement doux est fait ici : en CSS, il gênerait les mesures de la scène.
  document.documentElement.style.scrollBehavior = "auto";
  const demarrer = () => { monter(); if (location.hash) requestAnimationFrame(() => suivre(location.hash, false)); grand.addEventListener("change", monter); };
  // On attend la police : les mesures de la scène en dépendent.
  let lance = false;
  const partir = () => { if (!lance) { lance = true; demarrer(); } };
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("500 60px 'Mona Sans'"), document.fonts.ready]).then(partir, partir);
  setTimeout(partir, 1500);

  /* ---------- La dernière heure de la page est la vraie ---------- */
  const finHeure = document.getElementById("finHeure");
  if (finHeure && window.forgesafeI18n) {
    const dire = () => {
      try {
        const h = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", hour: "2-digit", minute: "2-digit" }).format(new Date());
        finHeure.textContent = window.forgesafeI18n.t("fin.heure").replace("{heure}", h);
        finHeure.hidden = false;
      } catch (e) {}
    };
    dire(); setInterval(dire, 20000);
    document.addEventListener("forgesafe:lang", dire);
  }
})();
