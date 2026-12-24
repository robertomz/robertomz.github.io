/* Roberto Mejía — personal site: i18n, theme, loader, smooth scroll and scroll animations. */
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
    skip: "Ir al contenido", navServices: "Servicios", navWork: "Trabajo", navProcess: "Proceso", navAbout: "Sobre mí", navResume: "Currículum", navCta: "Contácteme",
    heroPill: "Disponible para proyectos y puestos remotos",
    h1a: "Su problema,", h1b: "mi misión.",
    heroIntro: "Hola, soy <strong>Roberto Mejía</strong>, Ingeniero de Software Full Stack de Honduras. Convierto el trabajo lento y manual en software que simplemente funciona, para su negocio o para su equipo.",
    ctaStart: "Empezar un proyecto", ctaHire: "Contratarme", ctaCv: "Descargar CV", findMe: "Encuéntreme en",
    npRole: "Ingeniero de Software Full Stack",
    st1: "Años construyendo software de negocio", st2: "Módulos entregados y usados a diario", st3: "Pantallas de ejemplo para probar", st4: "Idiomas: español nativo, inglés B2",
    mq1: "Sistemas de negocio", mq2: "páginas web", mq3: "Tableros", mq4: "automatizaciones", mq5: "Expedientes", mq6: "modernización",
    twLabel: "Dos formas de trabajar juntos", twT1: "Su negocio o su equipo,", twT2: "cuente conmigo.",
    wa0: "Para negocios", waT: "Tiene un proceso que se come su semana.",
    wa1: "Una llamada gratis y luego un plan escrito con precio fijo.", wa2: "Pantallas funcionando cada dos semanas, probadas con sus datos.", wa3: "El código, los datos y el servidor son suyos.",
    wb0: "Para equipos y empresas", wbT: "Necesita un ingeniero que entregue.",
    wb1: "Full stack: Python/Django, Laravel, SQL Server, MySQL y AWS.", wb2: "Casi cuatro años en sistemas de producción que se usan a diario.", wb3: "Inglés B2, horario US Central, remoto desde cualquier país.",
    prLabel: "¿Le suena?", prT1: "Si alguna vez dijo una de estas,", prT2: "le puedo ayudar.", fix: "La solución",
    q1: "“Contamos el inventario a mano y nunca cuadra.”", a1: "Existencias por bodega con cada entrada, venta y traslado registrado, para saber a dónde fue cada unidad.",
    q2: "“Los pedidos llegan por WhatsApp y algunos se pierden.”", a2: "Una página de pedidos o reservas que usan sus clientes, y que cae directo en una lista para su equipo.",
    q3: "“El reporte del mes nos toma tres días en Excel.”", a3: "Un tablero que se actualiza solo, con totales que siguen cada filtro.",
    q4: "“Los expedientes son carpetas de papel en un archivo.”", a4: "Expedientes con historial, adjuntos y alertas, que se encuentran en segundos desde cualquier dispositivo.",
    q5: "“Nuestro sistema solo corre en esa computadora vieja.”", a5: "Llevado a la web un área a la vez, sin perder datos ni detener el negocio.",
    q6: "“Escribimos los mismos datos en tres lugares distintos.”", a6: "Una automatización que los pasa por usted en segundos y deja registro de cada vez.",
    statement: "La mayoría de negocios no necesita un ERP gigante. Necesita que el proceso que se come su semana deje de vivir en un Excel, un cuaderno y un grupo de WhatsApp.",
    svLabel: "Especialidades", svT1: "Una sola persona para todo el trabajo,", svT2: "de la base de datos a la pantalla.",
    s1t: "Sistemas de negocio", s1d: "Inventario, ventas, compras, contabilidad, planilla, cuentas por cobrar y por pagar, hechos según cómo ya trabaja su equipo.", s1g: "Módulos tipo ERP",
    s2t: "Páginas que venden", s2d: "Reservas, pedidos, catálogos y formularios que atienden a sus clientes a las 11 p. m. y llegan directo a su sistema.", s2g: "Reservas · Pedidos · Catálogos",
    s3t: "Tableros y reportes", s3d: "Sus números clave en una pantalla, actualizados solos, con una nota corta de cómo se calcula cada uno.", s3g: "Datos en vivo · Exportes",
    s4t: "Expedientes", s4d: "Clínicas, oficinas y servicios: clientes o pacientes, citas, archivos y alertas en un solo lugar seguro.", s4g: "Clínicas · Oficinas · Servicios",
    s5t: "Automatizaciones", s5d: "El copiar y pegar entre hojas, correos y sistemas, hecho por el software y con registro.", s5g: "Horas de vuelta cada semana",
    s6t: "Modernización", s6d: "Programas de escritorio viejos y hojas de cálculo llevados a la nube, paso a paso, mientras el negocio sigue funcionando.", s6g: "De lo viejo a la nube",
    workLabel: "Trabajo destacado", workT1: "Una app, un sistema de reservas", workT2: "y 37 pantallas para probar.",
    a1t: "Surtila, app móvil", a1d: "Una app de pedidos al por mayor que puede usar: catálogo por unidad o caja, lotes por vencimiento, cierre de caja, ventas y roles.", apOpen: "Abrir una app completa",
    b1t: "Reservas para barberías", b1d: "Mi propio SaaS, en desarrollo. Cada barbería tiene su página y el cliente elige servicio, barbero y hora libre.",
    b2t: "Panel del dueño", b2d: "Sucursales, horarios, cobros y reportes. Hecho con Django y MySQL, con los datos de cada barbería por separado.",
    w1t: "Tablero de la clínica", w1d: "El día de un vistazo: citas, tiempo de espera y ausencias, cada uno comparado con el día anterior.",
    w2t: "Expediente clínico", w2d: "Una receta se rechaza si el paciente es alérgico al medicamento.",
    w3t: "Citas", w3d: "Una agenda que nunca permite dos citas en el mismo espacio.",
    weT1: "Ventas, inventario, contabilidad, planilla, clínicas y TI.", weT2: "Tema claro y oscuro, inglés y español.",
    openGallery: "Abrir la galería", seeCode: "Ver el código",
    apLabel: "Apps móviles", apT1: "Pida en un teléfono.", apT2: "Atienda el negocio en el otro.",
    ap1: "Agregue un plato como cliente. La app lo detiene cuando ya no hay existencias.", ap2: "Envíe el pedido y vea cómo le llega al negocio.", ap3: "Avance el pedido ahí y el cliente ve cada paso.", ap4: "Cambie a Empleado: el total de ventas desaparece.",
    apNote: "Hice esta demostración para esta página, con datos de ejemplo. En proyectos de equipo he construido pantallas reales de pedidos, rastreo y ventas con Ionic, Django y SQL Server.", apC: "Cliente", apB: "Negocio",
    smLabel: "Páginas web", smT1: "Tres páginas de muestra,", smT2: "cada una con su carácter.",
    sm1t: "Restaurante", sm1d: "El cliente arma su pedido y lo envía con el total.", sm2t: "Clínica", sm2d: "El paciente elige servicio, día y hora, y lo guarda en su calendario.", sm3t: "Taller", sm3d: "El cliente toca partes de un pickup para pedir su cotización.",
    procLabel: "Cómo funciona un proyecto", procT1: "Primero un alcance claro.", procT2: "Después algo que puede usar cada dos semanas.",
    p1t: "Conversar", p1d: "Una llamada gratis sobre el proceso que más tiempo le cuesta. Sin tecnicismos.",
    p2t: "Planear", p2d: "Un plan escrito con alcance, tiempos y precio fijo, antes de escribir código.",
    p3t: "Construir", p3d: "Pantallas funcionando cada dos semanas, probadas con sus datos reales y su equipo.",
    p4t: "Entregar", p4d: "Sus datos migrados con cuidado, respaldos listos y ayuda cuando algo necesite cambiar.",
    aboutLabel: "Sobre mí", abT1: "Aprendí el negocio", abT2: "antes de escribir el código.",
    about1: "Empecé en una oficina, haciendo reportes y dando seguimiento a solicitudes. Ahí vi cómo funcionan de verdad las finanzas, RRHH y las operaciones, y cuánto tiempo se pierde en hojas de Excel y papeles.",
    about2: "Desde hace casi cuatro años construyo los sistemas que esos equipos usan a diario: contabilidad, banca, RRHH, help desk y operaciones. Cuido los detalles que mantienen los números correctos y explico las decisiones técnicas en palabras sencillas.",
    fBased: "Desde", fHours: "Horario", fHoursV: "US Central (UTC-6)", fLang: "Idiomas", fLangV: "Español · Inglés B2", fWork: "Modalidad", fWorkV: "Remoto · Cualquier país",
    expLabel: "Currículum", expT1: "De la oficina", expT2: "a los sistemas que la mueven.",
    e1d: "Dic 2022 — Actualidad", e1t: "Ingeniero de Software Full Stack",
    e1a: "Desarrollo y mantengo aplicaciones empresariales con Django, Laravel, SQL Server, MySQL, JavaScript e Ionic.",
    e1b: "Diseño bases de datos, procedimientos almacenados y flujos confiables para finanzas, contabilidad, RRHH, help desk y operaciones.",
    e1c: "Construyo APIs seguras que conectan aplicaciones web y móviles con sistemas internos y legados.",
    e1e: "Despliego, respaldo y resuelvo incidentes en AWS (EC2, S3, Lightsail) y Ubuntu Server.",
    e2d: "Ene 2022 — Dic 2022", e2t: "Asistente de Soporte de Oficina",
    e2a: "Reportes, validación de datos, flujos de oficina y seguimiento a usuarios.",
    e2b: "Conocí de primera mano cómo funcionan finanzas, RRHH, soporte y operaciones, lo que después dio forma al software que diseño.",
    e3d: "Educación", e3t: "Ingeniería en Computación",
    e3a: "Título universitario, graduado en 2026.", e3b: "EF SET English Certificate 62/100.", e3c: "UI/UX Design Hybrid, de Figma a HTML, CSS y JavaScript (Udemy).",
    stackLabel: "Herramientas que uso",
    ctLabel: "Contacto", ct1: "Construyámoslo", ct2: "juntos.",
    ctSub: "Un proyecto para su negocio o un puesto en su equipo: escríbame y le respondo en un día hábil, en inglés o español. La primera llamada es gratis.",
    copy: "Copiar correo", fName: "Su nombre", fEmail: "Correo", fNeed: "¿Qué necesita?", fMsg: "Su mensaje",
    o1: "Un sistema para mi negocio", o2: "Una página con reservas o pedidos", o3: "Un tablero o reportes", o4: "Una automatización", o5: "Llevar un sistema viejo a la web", o6: "Un puesto remoto en mi equipo", o7: "Otra cosa",
    send: "Enviar mensaje", formNote: "Se abre su aplicación de correo con el mensaje listo para enviar.",
    footRole: "Ingeniero de Software Full Stack · Software a la medida para negocios", footLoc: "Choluteca, Honduras · UTC-6", toTop: "Volver arriba ↑",
    tCopied: "Correo copiado", tCopyFail: "No se pudo copiar; el correo está en pantalla", eReq: "Este campo es obligatorio.", eEmail: "Escriba un correo válido, como nombre@empresa.com.",
    mailSubject: "Contacto", mailHello: "Hola Roberto,"
  };
  var EN = {};
  $$("[data-i18n]").forEach(function (el) { EN[el.dataset.i18n] = el.innerHTML; });
  Object.assign(EN, { tCopied: "Email copied", tCopyFail: "Couldn't copy; the address is on screen", eReq: "This field is required.", eEmail: "Enter a valid email, like name@company.com.", mailSubject: "Contact", mailHello: "Hi Roberto," });

  /* Profile card typed in the hero, per language. */
  var CODE = {
    en: [["role", "Full Stack Engineer"], ["based", "Honduras · UTC-6"], ["stack", ["Python", "Django", "SQL", "AWS"]], ["open_to", ["projects", "remote roles"]], ["available", true]],
    es: [["rol", "Full Stack Engineer"], ["desde", "Honduras · UTC-6"], ["stack", ["Python", "Django", "SQL", "AWS"]], ["abierto_a", ["proyectos", "remoto"]], ["disponible", true]]
  };
  function codeHtml(l) {
    var rows = CODE[l].map(function (p) {
      var v = p[1], out;
      if (v === true) out = '<span class="b">true</span>';
      else if (Array.isArray(v)) out = "[" + v.map(function (x) { return '<span class="s">"' + x + '"</span>'; }).join(", ") + "]";
      else out = '<span class="s">"' + v + '"</span>';
      return '  <span class="k">"' + p[0] + '"</span>: ' + out;
    });
    return "{\n" + rows.join(",\n") + "\n}";
  }

  var lang = store("rm-lang") === "es" ? "es" : "en";
  function t(k) { return (lang === "es" ? ES : EN)[k] || EN[k] || k; }
  function applyLang() {
    doc.lang = lang;
    $$("[data-i18n]").forEach(function (el) { var v = t(el.dataset.i18n); if (v != null) el.innerHTML = v; });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    $$(".cv-link").forEach(function (a) { a.setAttribute("href", "assets/cv/Roberto-Mejia-CV-" + (lang === "es" ? "ES" : "EN") + ".pdf"); });
    splitStatement();
    if (typed) $("#codeText").innerHTML = codeHtml(lang) + '<span class="caret"></span>';
  }

  /* ---------- Theme ---------- */
  $("#themeBtn").addEventListener("click", function () {
    var next = doc.dataset.theme === "dark" ? "light" : "dark";
    doc.dataset.theme = next; store("rm-theme", next);
    $('meta[name="theme-color"]').setAttribute("content", next === "dark" ? "#111111" : "#F3F0EA");
  });

  /* ---------- Local time ---------- */
  function tick() {
    var el = $("#localTime"); if (!el) return;
    try { el.textContent = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "America/Tegucigalpa" }).format(new Date()); }
    catch (e) { el.textContent = "UTC-6"; }
  }
  tick(); setInterval(tick, 30000);
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Statement words ---------- */
  var statementTween = null;
  function buildStatement() {
    if (!hasGsap || reduce) return;
    statementTween = gsap.to("#statementText .sw", { opacity: 1, stagger: 0.08, ease: "none", scrollTrigger: { trigger: "#statementText", start: "top 80%", end: "bottom 45%", scrub: true } });
  }
  function splitStatement() {
    var el = $("#statementText"); if (!el) return;
    var txt = el.textContent.trim();
    el.setAttribute("aria-label", txt);
    el.innerHTML = txt.split(/\s+/).map(function (w) { return '<span class="sw" aria-hidden="true">' + w + "</span>"; }).join(" ");
    if (statementTween) { if (statementTween.scrollTrigger) statementTween.scrollTrigger.kill(); statementTween.kill(); statementTween = null; buildStatement(); }
  }

  /* ---------- Toast, copy, form ---------- */
  var toastTimer;
  function toast(msg) { var el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2400); }
  $("#copyEmail").addEventListener("click", function () {
    var mail = "robenriquemejia@gmail.com";
    if (navigator.clipboard) navigator.clipboard.writeText(mail).then(function () { toast(t("tCopied")); }, function () { toast(t("tCopyFail")); });
    else toast(t("tCopyFail"));
  });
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

  /* ---------- Language ---------- */
  var typed = false;
  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { lang = b.dataset.lang; store("rm-lang", lang); applyLang(); if (hasGsap) ScrollTrigger.refresh(); });
  });
  applyLang();

  /* Typing effect for the profile card. */
  function typeCode() {
    var pre = $("#codeText"), html = codeHtml(lang), i = 0, out = "";
    if (reduce || !hasGsap) { pre.innerHTML = html + '<span class="caret"></span>'; typed = true; return; }
    (function step() {
      if (i >= html.length) { typed = true; pre.innerHTML = html + '<span class="caret"></span>'; return; }
      if (html[i] === "<") { var j = html.indexOf(">", i); out += html.slice(i, j + 1); i = j + 1; }
      else { out += html[i]; i++; }
      pre.innerHTML = out + '<span class="caret"></span>';
      setTimeout(step, html[i - 1] === "\n" ? 70 : 14);
    })();
  }

  var loader = $("#loader");
  if (!hasGsap || reduce) { if (loader) loader.remove(); typeCode(); return; }

  gsap.registerPlugin(ScrollTrigger);

  /* Smooth scroll. */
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

  /* Intro. */
  gsap.set("#heroTitle .line > *", { yPercent: 110 });
  gsap.set([".hero-pill", ".hero-intro", ".hero-ctas", ".findme", ".nav", ".wa-float"], { autoAlpha: 0, y: 24 });
  gsap.set(".np-card", { clipPath: "inset(100% 0% 0% 0%)" });
  gsap.set(".code-card", { autoAlpha: 0, x: -40 });
  gsap.set(".np-ring", { autoAlpha: 0, scale: 0.6 });
  gsap.set(".stat", { autoAlpha: 0, y: 30 });

  function intro() {
    var tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.to("#heroTitle .line > *", { yPercent: 0, duration: 1.4, stagger: 0.14 })
      .to(".nav", { autoAlpha: 1, y: 0, duration: 1 }, 0.2)
      .to(".hero-pill", { autoAlpha: 1, y: 0, duration: 1 }, 0.25)
      .to([".hero-intro", ".hero-ctas", ".findme"], { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 }, 0.5)
      .to(".np-card", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "expo.inOut", clearProps: "clipPath" }, 0.1)
      .from(".np-name span", { yPercent: 100, autoAlpha: 0, duration: 1.2, stagger: 0.1 }, 0.8)
      .to(".code-card", { autoAlpha: 1, x: 0, duration: 1.1, onComplete: typeCode }, 1)
      .to(".np-ring", { autoAlpha: 1, scale: 1, duration: 1.2 }, 1.1)
      .to(".stat", { autoAlpha: 1, y: 0, duration: 1, stagger: 0.08 }, 0.9)
      .to(".wa-float", { autoAlpha: 1, y: 0, duration: 1 }, 1.3);
    $$("[data-count]").forEach(function (el) {
      el.textContent = "0";
      var o = { v: 0 };
      tl.to(o, { v: +el.dataset.count, duration: 2, ease: "power3.out", onUpdate: function () { el.textContent = Math.round(o.v); } }, 1);
    });
  }

  var counter = { v: 0 };
  gsap.timeline()
    .to(counter, { v: 100, duration: 1.5, ease: "power2.inOut", onUpdate: function () { $("#loaderCount").textContent = String(Math.round(counter.v)).padStart(2, "0"); } })
    .to("#loaderBar", { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0)
    .to(".loader-inner", { yPercent: -40, autoAlpha: 0, duration: 0.6, ease: "power3.in" })
    .to(loader, { yPercent: -100, duration: 1, ease: "expo.inOut", onComplete: function () { loader.remove(); } }, "-=0.2")
    .add(intro, "-=0.55");

  /* Progress + nav. */
  gsap.to("#progressBar", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } });
  var nav = $("#nav");
  ScrollTrigger.create({
    start: 80, end: "max",
    onUpdate: function (self) { nav.classList.toggle("is-hidden", self.direction === 1 && self.scroll() > 400); },
    onToggle: function (self) { nav.classList.toggle("is-scrolled", self.isActive); }
  });

  /* Hero parallax on scroll. */
  gsap.to(".hero-glow", { yPercent: 20, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });

  var mm = gsap.matchMedia();
  mm.add("(min-width: 761px)", function () {
    gsap.to(".np-card", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    gsap.to(".code-card", { yPercent: -40, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
    var track = $("#workTrack");
    var dist = function () { return Math.max(0, track.scrollWidth - window.innerWidth); };
    gsap.to(track, {
      x: function () { return -dist(); }, ease: "none",
      scrollTrigger: { trigger: "#workPin", start: "top top", end: function () { return "+=" + dist() * 0.55; }, scrub: 1, pin: true, invalidateOnRefresh: true, anticipatePin: 1 }
    });
  });
  mm.add("(max-width: 760px)", function () {
    $$(".work-card").forEach(function (c) { gsap.from(c, { y: 60, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: c, start: "top 88%" } }); });
  });

  /* Marquee driven by scroll velocity. */
  var mq = $("#marquee"), mqX = 0, mqDir = 1, mqBoost = 0;
  ScrollTrigger.create({ onUpdate: function (self) { mqDir = self.direction; mqBoost = Math.min(Math.abs(self.getVelocity()) / 300, 12); } });
  gsap.ticker.add(function () {
    var half = mq.scrollWidth / 2; if (!half) return;
    mqX -= (0.7 + mqBoost) * mqDir; mqBoost *= 0.92;
    if (mqX <= -half) mqX += half; if (mqX > 0) mqX -= half;
    mq.style.transform = "translate3d(" + mqX + "px,0,0)";
  });

  buildStatement();

  /* Headings. */
  $$(".sec-title, .sec-head .eyebrow, .about .eyebrow").forEach(function (el) {
    gsap.from(el, { y: 50, autoAlpha: 0, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 88%" } });
  });

  /* Cards in batches. */
  [".way", ".prob", ".xp", ".sample"].forEach(function (sel) {
    ScrollTrigger.batch(sel, { start: "top 90%", once: true, onEnter: function (els) { gsap.from(els, { y: 60, autoAlpha: 0, duration: 1.2, stagger: 0.1, ease: "expo.out" }); } });
  });

  /* App demo: the phones come in from below, one after the other. */
  gsap.from(".phone", { y: 160, rotation: function (i) { return i ? 8 : -8; }, autoAlpha: 0, duration: 1.4, stagger: 0.15, ease: "expo.out", scrollTrigger: { trigger: "#phones", start: "top 85%" } });

  /* Process line. */
  gsap.to("#steps", { "--line-p": 1, ease: "none", scrollTrigger: { trigger: "#steps", start: "top 80%", end: "bottom 60%", scrub: true } });
  gsap.from(".step", { y: 50, autoAlpha: 0, duration: 1.1, stagger: 0.14, ease: "expo.out", scrollTrigger: { trigger: "#steps", start: "top 82%" } });

  /* About, timeline, chips, contact. */
  gsap.from(".about-text > *", { y: 40, autoAlpha: 0, duration: 1.2, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: ".about-text", start: "top 85%" } });
  gsap.to("#timeline", { "--line-p": 1, ease: "none", scrollTrigger: { trigger: "#timeline", start: "top 70%", end: "bottom 70%", scrub: true } });
  $$(".tl").forEach(function (el) {
    gsap.from(el.children, { y: 50, autoAlpha: 0, duration: 1.2, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 84%" } });
    ScrollTrigger.create({ trigger: el, start: "top 70%", onEnter: function () { el.classList.add("is-on"); }, onLeaveBack: function () { el.classList.remove("is-on"); } });
  });
  gsap.from(".chips li", { y: 20, autoAlpha: 0, duration: 0.8, stagger: 0.03, ease: "expo.out", scrollTrigger: { trigger: ".chips", start: "top 90%" } });
  gsap.set("#contactTitle .line > *", { yPercent: 110 });
  gsap.to("#contactTitle .line > *", { yPercent: 0, duration: 1.4, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: "#contactTitle", start: "top 85%" } });
  gsap.from(".contact-grid > *", { y: 50, autoAlpha: 0, duration: 1.2, stagger: 0.12, ease: "expo.out", scrollTrigger: { trigger: ".contact-grid", start: "top 88%" } });
  gsap.from(".channel", { x: -40, autoAlpha: 0, duration: 1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: ".channels", start: "top 88%" } });

  /* Active nav link. */
  $$(".nav-links a").forEach(function (a) {
    var sec = $(a.getAttribute("href")); if (!sec) return;
    ScrollTrigger.create({ trigger: sec, start: "top 50%", end: "bottom 50%", onToggle: function (s) { a.classList.toggle("is-active", s.isActive); } });
  });

  /* Pointer extras. */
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
      el.addEventListener("pointermove", function (e) { var r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * 0.25); my((e.clientY - r.top - r.height / 2) * 0.35); });
      el.addEventListener("pointerleave", function () { mx(0); my(0); });
    });
    /* Expertise cards: glow follows the pointer and the card tilts slightly. */
    $$(".tilt").forEach(function (el) {
      var rx = gsap.quickTo(el, "rotationX", { duration: 0.6, ease: "power3" }), ry = gsap.quickTo(el, "rotationY", { duration: 0.6, ease: "power3" });
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.style.setProperty("--mx", px * 100 + "%"); el.style.setProperty("--my", py * 100 + "%");
        rx((0.5 - py) * 8); ry((px - 0.5) * 8);
      });
      el.addEventListener("pointerleave", function () { rx(0); ry(0); });
    });
    /* Name panel leans toward the pointer. */
    var panel = $("#namePanel"), px2 = gsap.quickTo(panel, "rotationY", { duration: 1.2, ease: "power3" }), py2 = gsap.quickTo(panel, "rotationX", { duration: 1.2, ease: "power3" });
    gsap.set(panel, { transformPerspective: 1200 });
    $(".hero").addEventListener("pointermove", function (e) { px2((e.clientX / innerWidth - 0.5) * 10); py2((0.5 - e.clientY / innerHeight) * 8); });
  }

  window.addEventListener("load", function () { ScrollTrigger.refresh(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { ScrollTrigger.refresh(); });
})();
