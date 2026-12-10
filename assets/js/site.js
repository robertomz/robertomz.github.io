/* Roberto Mejía — landing behaviour: i18n, theme, loader, smooth scroll and scroll animations. */
(function () {
  "use strict";
  var doc = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var hasGsap = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------- i18n: English lives in the HTML; Spanish here (addresses the reader as "usted"). ---------- */
  var ES = {
    skip: "Ir al contenido", navProblems: "Problemas", navServices: "Servicios", navWork: "Trabajo", navProcess: "Proceso", navAbout: "Sobre mí", navCta: "Hablemos",
    heroLabel: "Tomando proyectos nuevos — desde Honduras para cualquier lugar",
    hi: "Hola, soy",
    heroRole: "Convierto las partes lentas y manuales de su negocio en software que simplemente funciona.",
    heroSub: "Inventario que cuadra, pedidos que no se pierden, reportes que se arman solos y expedientes en vez de carpetas de papel. Sistemas web, páginas y automatizaciones, desde la base de datos hasta la última pantalla.",
    ctaProblem: "Cuénteme su problema", ctaWork: "Ver mi trabajo", ctaCv: "Descargar mi CV",
    metaBased: "Desde", metaHours: "Horario", metaHoursV: "El mismo que US Central", metaLang: "Idiomas", metaLangV: "Español · Inglés C1", metaReply: "Respuesta", metaReplyV: "En un día hábil",
    mq1: "Sistemas de negocio", mq2: "Páginas web", mq3: "Tableros", mq4: "Automatizaciones", mq5: "Expedientes", mq6: "Modernización",
    prLabel: "(01) — ¿Le suena?", prT1: "Si alguna vez dijo una de estas,", prT2: "le puedo ayudar.",
    fix: "La solución",
    q1: "“Contamos el inventario a mano y nunca cuadra.”", a1: "Existencias por bodega con cada entrada, venta y traslado registrado, para saber a dónde fue cada unidad.",
    q2: "“Los pedidos llegan por WhatsApp y algunos se pierden.”", a2: "Una página de pedidos o reservas que usan sus clientes, y que cae directo en una lista para su equipo.",
    q3: "“El reporte del mes nos toma tres días en Excel.”", a3: "Un tablero que se actualiza solo, con totales que siguen cada filtro.",
    q4: "“Los expedientes son carpetas de papel en un archivo.”", a4: "Expedientes con historial, adjuntos y alertas, que se encuentran en segundos desde cualquier dispositivo.",
    q5: "“Nuestro sistema solo corre en esa computadora vieja.”", a5: "Llevado a la web un área a la vez, sin perder datos ni detener el negocio.",
    q6: "“Escribimos los mismos datos en tres lugares distintos.”", a6: "Una automatización que los pasa por usted en segundos y deja registro de cada vez.",
    statement: "La mayoría de negocios no necesita un ERP gigante. Necesita que el proceso que se come su semana deje de vivir en un Excel, un cuaderno y un grupo de WhatsApp.",
    svLabel: "(02) — Lo que construyo", svT1: "Una sola persona para todo el trabajo,", svT2: "de la base de datos a la pantalla.",
    s1t: "Sistemas de negocio", s1d: "Inventario, ventas, compras, contabilidad, planilla, cuentas por cobrar y por pagar, hechos según cómo ya trabaja su equipo.",
    s2t: "Páginas que venden", s2d: "Reservas, pedidos, catálogos y formularios que atienden a sus clientes a las 11 p. m. y llegan directo a su sistema.",
    s3t: "Tableros y reportes", s3d: "Sus números clave en una pantalla, actualizados solos, con una nota corta de cómo se calcula cada uno.",
    s4t: "Expedientes", s4d: "Clínicas, oficinas y servicios: clientes o pacientes, citas, archivos y alertas en un solo lugar seguro.",
    s5t: "Automatizaciones", s5d: "El copiar y pegar entre hojas, correos y sistemas, hecho por el software y con registro.",
    s6t: "Modernización", s6d: "Programas de escritorio viejos y hojas de cálculo llevados a la nube, paso a paso, mientras el negocio sigue funcionando.",
    workLabel: "(03) — Trabajo", workT1: "Business UI Gallery.", workT2: "Treinta y siete pantallas para probar.",
    w1t: "Tablero de la clínica", w1d: "El día de un vistazo: citas, tiempo de espera y ausencias, cada uno comparado con el día anterior.",
    w2t: "Expediente clínico", w2d: "Una receta se rechaza si el paciente es alérgico al medicamento.",
    w3t: "Citas", w3d: "Una agenda que nunca permite dos citas en el mismo espacio.",
    weT1: "Ventas, inventario, contabilidad, planilla, clínicas y TI.", weT2: "Tema claro y oscuro, inglés y español.",
    openGallery: "Abrir la galería", seeCode: "Ver el código",
    procLabel: "(04) — Cómo trabajaríamos", procT1: "Primero un alcance claro.", procT2: "Después algo que puede usar cada dos semanas.",
    p1t: "Conversar", p1d: "Una llamada gratis sobre el proceso que más tiempo le cuesta. Sin tecnicismos.",
    p2t: "Planear", p2d: "Un plan escrito con alcance, tiempos y precio fijo, antes de escribir código.",
    p3t: "Construir", p3d: "Pantallas funcionando cada dos semanas, probadas con sus datos reales y su equipo.",
    p4t: "Entregar y acompañar", p4d: "Sus datos migrados con cuidado, respaldos listos y ayuda cuando algo necesite cambiar.",
    aboutLabel: "(05) — Sobre mí", abT1: "Aprendí el negocio", abT2: "antes de escribir el código.",
    about1: "Empecé en una oficina, haciendo reportes y dando seguimiento a solicitudes. Ahí vi cómo funcionan de verdad las finanzas, RRHH y las operaciones, y cuánto tiempo se pierde en hojas de Excel y papeles.",
    about2: "Desde hace casi cuatro años construyo los sistemas que esos equipos usan a diario: contabilidad, banca, RRHH, help desk y operaciones. Cuido los detalles que mantienen los números correctos y explico las decisiones técnicas en palabras sencillas.",
    n1: "años construyendo software de negocio", n2: "módulos entregados en una plataforma que se usa a diario", n3: "pantallas de ejemplo que puede abrir y probar", n4: "días entre entregas que puede probar",
    expLabel: "(06) — Experiencia", expT1: "De la oficina", expT2: "a los sistemas que la mueven.",
    e1d: "Dic 2022 — Actualidad", e1t: "Ingeniero de Software Full Stack", e1o: "Desarrollo interno · Honduras",
    e1a: "Desarrollo y mantengo aplicaciones empresariales con Django, Laravel, SQL Server, MySQL, JavaScript e Ionic.",
    e1b: "Diseño bases de datos, procedimientos almacenados y flujos confiables para finanzas, contabilidad, RRHH, help desk y operaciones.",
    e1c: "Construyo APIs seguras que conectan aplicaciones web y móviles con sistemas internos y legados.",
    e1e: "Despliego, respaldo y resuelvo incidentes en AWS (EC2, S3, Lightsail) y Ubuntu Server.",
    e2d: "Ene 2022 — Dic 2022", e2t: "Asistente de Soporte de Oficina", e2o: "Administración · Honduras",
    e2a: "Reportes, validación de datos, flujos de oficina y seguimiento a usuarios.",
    e2b: "Conocí de primera mano cómo funcionan finanzas, RRHH, soporte y operaciones, lo que después dio forma al software que diseño.",
    e3d: "Educación", e3t: "Ingeniería en Computación",
    e3a: "Clases completadas; título en proceso.", e3b: "EF SET English Certificate 62/100, C1 Advanced.",
    e3c: "UI/UX Design Hybrid, de Figma a HTML, CSS y JavaScript (Udemy).",
    stackLabel: "Herramientas que uso", hiring: "¿Arma un equipo remoto? También estoy abierto a puestos de tiempo completo.",
    ctLabel: "(07) — Contacto", ct1: "¿Qué le está", ct2: "frenando?",
    ctSub: "Cuénteme qué proceso le quita más tiempo a su equipo. La primera llamada es gratis y respondo en un día hábil, en inglés o español.",
    copy: "Copiar correo", fName: "Su nombre", fEmail: "Correo", fNeed: "¿Qué necesita?", fMsg: "Cuénteme del proceso",
    o1: "Un sistema para mi negocio", o2: "Una página con reservas o pedidos", o3: "Un tablero o reportes", o4: "Una automatización", o5: "Llevar un sistema viejo a la web", o6: "Un puesto remoto en mi equipo", o7: "Otra cosa",
    send: "Enviar mensaje", formNote: "Se abre su aplicación de correo con el mensaje listo para enviar.",
    footRole: "Software a la medida para negocios · Full Stack Engineer", footLoc: "Choluteca, Honduras · UTC-6", toTop: "Volver arriba ↑",
    tCopied: "Correo copiado", tCopyFail: "No se pudo copiar; el correo está en pantalla", eReq: "Este campo es obligatorio.", eEmail: "Escriba un correo válido, como nombre@empresa.com.",
    mailSubject: "Proyecto", mailHello: "Hola Roberto,"
  };
  var EN = {};
  $$("[data-i18n]").forEach(function (el) { EN[el.dataset.i18n] = el.innerHTML; });
  Object.assign(EN, { tCopied: "Email copied", tCopyFail: "Couldn't copy; the address is on screen", eReq: "This field is required.", eEmail: "Enter a valid email, like name@company.com.", mailSubject: "Project", mailHello: "Hi Roberto," });
  var lang = store("rm-lang") === "es" ? "es" : "en";
  function t(k) { return (lang === "es" ? ES : EN)[k] || EN[k] || k; }
  function applyLang() {
    doc.lang = lang;
    $$("[data-i18n]").forEach(function (el) { var v = t(el.dataset.i18n); if (v != null) el.innerHTML = v; });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    $$(".cv-link").forEach(function (a) {
      a.setAttribute("href", "assets/cv/Roberto-Mejia-CV-" + (lang === "es" ? "ES" : "EN") + ".pdf");
    });
    splitStatement();
    document.dispatchEvent(new Event("langchange"));
  }

  /* ---------- Theme ---------- */
  $("#themeBtn").addEventListener("click", function () {
    var next = doc.dataset.theme === "dark" ? "light" : "dark";
    doc.dataset.theme = next; store("rm-theme", next);
    $('meta[name="theme-color"]').setAttribute("content", next === "dark" ? "#0B0A0F" : "#F4EFE6");
  });

  /* ---------- Local time in Honduras ---------- */
  function tick() {
    var el = $("#localTime"); if (!el) return;
    try { el.textContent = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Tegucigalpa" }).format(new Date()); }
    catch (e) { el.textContent = "UTC-6"; }
  }
  tick(); setInterval(tick, 30000);
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Statement: one span per word (scrubbed on scroll) ---------- */
  function splitStatement() {
    var el = $("#statementText"); if (!el) return;
    var words = el.textContent.trim().split(/\s+/);
    el.setAttribute("aria-label", el.textContent.trim());
    el.innerHTML = words.map(function (w) { return '<span class="sw" aria-hidden="true">' + w + "</span>"; }).join(" ");
    if (statementTween) { statementTween.scrollTrigger && statementTween.scrollTrigger.kill(); statementTween.kill(); statementTween = null; buildStatement(); }
  }
  var statementTween = null;
  function buildStatement() {
    if (!hasGsap || reduce) return;
    statementTween = gsap.to("#statementText .sw", { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: "#statementText", start: "top 78%", end: "bottom 42%", scrub: true } });
  }

  /* ---------- Toast ---------- */
  var toastTimer;
  function toast(msg) { var el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2400); }

  /* ---------- Copy email ---------- */
  $("#copyEmail").addEventListener("click", function () {
    var mail = "robenriquemejia@gmail.com";
    if (navigator.clipboard) navigator.clipboard.writeText(mail).then(function () { toast(t("tCopied")); }, function () { toast(t("tCopyFail")); });
    else toast(t("tCopyFail"));
  });

  /* ---------- Contact form → mailto, validated before opening ---------- */
  $("#contactForm").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var ok = true;
    function check(id, test, msgKey) {
      var input = $("#" + id), err = $("#" + id + "Err"), good = test(input.value.trim());
      input.closest(".field").classList.toggle("has-err", !good);
      input.setAttribute("aria-invalid", String(!good));
      if (err) err.textContent = good ? "" : t(msgKey);
      if (!good && ok) { input.focus(); ok = false; }
    }
    check("fName", function (v) { return v.length > 1; }, "eReq");
    check("fEmail", function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }, "eEmail");
    check("fMsg", function (v) { return v.length > 4; }, "eReq");
    if (!ok) return;
    var need = $("#fNeed"), needTxt = need.options[need.selectedIndex].text;
    var body = t("mailHello") + "\n\n" + $("#fMsg").value.trim() + "\n\n— " + $("#fName").value.trim() + " (" + $("#fEmail").value.trim() + ")";
    location.href = "mailto:robenriquemejia@gmail.com?subject=" + encodeURIComponent(t("mailSubject") + ": " + needTxt) + "&body=" + encodeURIComponent(body);
  });

  /* ---------- Language buttons ---------- */
  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { lang = b.dataset.lang; store("rm-lang", lang); applyLang(); if (hasGsap) ScrollTrigger.refresh(); });
  });
  applyLang();

  /* ---------- Without GSAP or with reduced motion: static, readable page ---------- */
  var loader = $("#loader");
  if (!hasGsap || reduce) { if (loader) loader.remove(); return; }

  gsap.registerPlugin(ScrollTrigger);

  /* Smooth scroll (Lenis), driven by GSAP's ticker so ScrollTrigger stays in sync. */
  var lenis = null;
  if (typeof window.Lenis !== "undefined") {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(function (a) {
      a.addEventListener("click", function (e) {
        var id = a.getAttribute("href"); if (id.length < 2) return;
        var target = $(id); if (!target) return;
        e.preventDefault(); lenis.scrollTo(target, { offset: id === "#top" ? 0 : -20 });
        if (id === "#main") target.focus({ preventScroll: true });
      });
    });
  }

  /* Hide intro elements until the loader leaves. */
  gsap.set("#heroTitle .line > *", { yPercent: 110 });
  gsap.set([".hero-label", ".hero-role", ".hero-sub", ".hero-ctas", ".hero-meta", ".nav", ".wa-float"], { autoAlpha: 0, y: 24 });
  gsap.set("#portrait", { clipPath: "inset(100% 0% 0% 0%)" });
  gsap.set(".portrait-ring", { autoAlpha: 0, scale: 0.6 });

  function intro() {
    var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.to("#heroTitle .line > *", { yPercent: 0, duration: 1.4, stagger: 0.12 })
      .to(".nav", { autoAlpha: 1, y: 0, duration: 1 }, 0.2)
      .to(".hero-label", { autoAlpha: 1, y: 0, duration: 1 }, 0.3)
      .to([".hero-role", ".hero-sub", ".hero-ctas", ".hero-meta"], { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.55)
      .to("#portrait", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut", clearProps: "clipPath" }, 0.1)
      .from(".portrait-mono", { scale: 1.3, autoAlpha: 0, duration: 1.6 }, 0.6)
      .to(".portrait-ring", { autoAlpha: 1, scale: 1, duration: 1.2 }, 1)
      .to(".wa-float", { autoAlpha: 1, y: 0, duration: 1 }, 1.2);
  }

  /* Loader: counts to 100, then the curtain lifts. */
  var counter = { v: 0 };
  gsap.timeline()
    .to(counter, { v: 100, duration: 1.6, ease: "power2.inOut", onUpdate: function () { $("#loaderCount").textContent = String(Math.round(counter.v)).padStart(2, "0"); } })
    .to("#loaderBar", { scaleX: 1, duration: 1.6, ease: "power2.inOut" }, 0)
    .to(".loader-inner", { yPercent: -40, autoAlpha: 0, duration: 0.6, ease: "power3.in" })
    .to(loader, { yPercent: -100, duration: 1, ease: "expo.inOut", onComplete: function () { loader.remove(); } }, "-=0.2")
    .add(intro, "-=0.55");

  /* Progress bar + nav that hides on the way down and returns on the way up. */
  gsap.to("#progressBar", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  var nav = $("#nav");
  ScrollTrigger.create({
    start: 80, end: "max",
    onUpdate: function (self) { nav.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > 400); },
    onToggle: function (self) { nav.classList.toggle("is-scrolled", self.isActive); }
  });

  /* Aurora follows the scroll a little. */
  gsap.to(".hero .aurora", { yPercent: 25, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero-copy", { yPercent: -10, autoAlpha: 0.25, ease: "none", scrollTrigger: { trigger: ".hero", start: "40% top", end: "bottom top", scrub: true } });

  var mm = gsap.matchMedia();

  /* Desktop: the screenshot grows to full screen (pinned); the work row scrolls sideways (pinned). */
  mm.add("(min-width: 761px)", function () {
    gsap.to(".portrait", { yPercent: 14, rotate: 3, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    var track = $("#workTrack");
    var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
    gsap.to(track, {
      x: function () { return -dist(); }, ease: "none",
      scrollTrigger: { trigger: "#workPin", start: "top top", end: function () { return "+=" + dist(); }, scrub: 1, pin: true, invalidateOnRefresh: true, anticipatePin: 1 }
    });
  });
  mm.add("(max-width: 760px)", function () {
    $$(".work-card").forEach(function (c) { gsap.from(c, { y: 60, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 88%" } }); });
  });

  /* Marquee: constant drift, sped up and reversed by scroll velocity. */
  var mq = $("#marquee"), mqX = 0, mqDir = 1, mqBoost = 0;
  ScrollTrigger.create({ onUpdate: function (self) { mqDir = self.direction; mqBoost = Math.min(Math.abs(self.getVelocity()) / 300, 12); } });
  gsap.ticker.add(function () {
    var half = mq.scrollWidth / 2; if (!half) return;
    mqX -= (0.6 + mqBoost) * mqDir; mqBoost *= 0.92;
    if (mqX <= -half) mqX += half; if (mqX > 0) mqX -= half;
    mq.style.transform = "translate3d(" + mqX + "px,0,0)";
  });

  /* Statement words light up as you read. */
  buildStatement();

  /* Section titles: rise from a mask. */
  $$(".sec-title, .sec-head .label").forEach(function (el) {
    gsap.from(el, { y: 50, autoAlpha: 0, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 86%" } });
  });

  /* Service rows and packages: staggered entrance. */
  [".svc", ".pk"].forEach(function (sel) {
    ScrollTrigger.batch(sel, { start: "top 90%", onEnter: function (els) { gsap.from(els, { y: 40, autoAlpha: 0, duration: 1.1, stagger: 0.08, ease: "expo.out" }); }, once: true });
  });

  /* Counters. */
  $$("[data-count]").forEach(function (el) {
    var end = +el.dataset.count, o = { v: 0 };
    gsap.to(o, { v: end, duration: 2, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%", once: true }, onUpdate: function () { el.textContent = Math.round(o.v); } });
  });

  /* Process: the line draws and each numeral lands in turn. */
  gsap.to("#timeline", { "--line-p": 1, ease: "none", scrollTrigger: { trigger: "#timeline", start: "top 70%", end: "bottom 70%", scrub: true } });
  $$(".tl").forEach(function (el) {
    gsap.from(el.children, { y: 50, autoAlpha: 0, duration: 1.2, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 82%" } });
    ScrollTrigger.create({ trigger: el, start: "top 70%", onEnter: function () { el.classList.add("is-on"); }, onLeaveBack: function () { el.classList.remove("is-on"); } });
  });
  gsap.to("#steps", { "--line-p": 1, ease: "none", scrollTrigger: { trigger: "#steps", start: "top 80%", end: "bottom 60%", scrub: true } });
  gsap.from(".step", { y: 50, autoAlpha: 0, duration: 1.1, stagger: 0.14, ease: "expo.out", scrollTrigger: { trigger: "#steps", start: "top 80%" } });
  ScrollTrigger.batch(".prob", { start: "top 88%", once: true, onEnter: function (els) { gsap.from(els, { y: 60, autoAlpha: 0, rotate: 1.5, duration: 1.2, stagger: 0.1, ease: "expo.out" }); } });
  gsap.from(".chips li", { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.03, ease: "expo.out", scrollTrigger: { trigger: ".chips", start: "top 88%" } });
  gsap.from(".about-grid p", { y: 40, autoAlpha: 0, duration: 1.2, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: ".about-grid", start: "top 85%" } });
  gsap.from(".channel", { x: -40, autoAlpha: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: ".channels", start: "top 85%" } });

  /* Contact title. */
  gsap.set("#contactTitle .line > *", { yPercent: 110 });
  gsap.to("#contactTitle .line > *", { yPercent: 0, duration: 1.4, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: "#contactTitle", start: "top 82%" } });
  gsap.from(".contact-grid > *", { y: 50, autoAlpha: 0, duration: 1.2, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: ".contact-grid", start: "top 85%" } });

  /* Active nav link. */
  $$(".nav-links a").forEach(function (a) {
    var sec = $(a.getAttribute("href")); if (!sec) return;
    ScrollTrigger.create({ trigger: sec, start: "top 50%", end: "bottom 50%", onToggle: function (s) { a.classList.toggle("is-active", s.isActive); } });
  });

  /* Pointer-only extras: custom cursor and magnetic buttons. */
  if (finePointer) {
    var cur = $("#cursor"), label = $("#cursorLabel");
    var cx = gsap.quickTo(cur, "x", { duration: 0.35, ease: "power3" }), cy = gsap.quickTo(cur, "y", { duration: 0.35, ease: "power3" });
    window.addEventListener("pointermove", function (e) { cur.classList.add("is-on"); cx(e.clientX); cy(e.clientY); }, { passive: true });
    document.addEventListener("pointerleave", function () { cur.classList.remove("is-on"); });
    $$("[data-cursor]").forEach(function (el) {
      el.addEventListener("pointerenter", function () { label.textContent = el.dataset.cursor; cur.classList.add("is-big"); });
      el.addEventListener("pointerleave", function () { cur.classList.remove("is-big"); });
    });
    $$(".magnetic").forEach(function (el) {
      var mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" }), my = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      el.addEventListener("pointermove", function (e) { var r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * 0.3); my((e.clientY - r.top - r.height / 2) * 0.4); });
      el.addEventListener("pointerleave", function () { mx(0); my(0); });
    });
    /* Hero aurora leans toward the pointer. */
    var ax = gsap.quickTo(".hero .aurora", "x", { duration: 2, ease: "power2" }), ay = gsap.quickTo(".hero .aurora", "y", { duration: 2, ease: "power2" });
    $(".hero").addEventListener("pointermove", function (e) { ax((e.clientX / innerWidth - 0.5) * 60); ay((e.clientY / innerHeight - 0.5) * 40); });
  }

  /* Language change re-measures pinned sections; images and fonts too. */
  document.addEventListener("langchange", function () { ScrollTrigger.refresh(); });
  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
})();
