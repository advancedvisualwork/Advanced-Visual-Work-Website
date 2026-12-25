(function () {
  var EMAIL = "advancedvisualwork@gmail.com";
  var SUBJECT = "Orçamento de site";
  var BODY = "Olá, AVW! Tenho um negócio no segmento ____ e gostaria de um orçamento. Se possível, podemos marcar uma reunião.\n\nMeu nome: ____\nTelefone: ____";
  var q = encodeURIComponent;
  var mailto = "mailto:" + EMAIL + "?subject=" + q(SUBJECT) + "&body=" + q(BODY);
  var gmail = "https://mail.google.com/mail/?view=cm&fs=1&to=" + EMAIL + "&su=" + q(SUBJECT) + "&body=" + q(BODY);
  var isMobile = /Android|iPhone|iPad/i.test(navigator.userAgent);

  // CTA de e-mail: mailto no celular, compose do Gmail no desktop
  document.querySelectorAll("[data-mail-cta]").forEach(function (a) {
    a.href = mailto;
    a.addEventListener("click", function (e) {
      if (isMobile) return;
      e.preventDefault();
      window.open(gmail, "_blank", "noopener");
    });
  });

  // Copiar e-mail
  document.querySelectorAll("[data-copy]").forEach(function (b) {
    var original = b.textContent;
    function swap(text) { b.textContent = text; b.classList.remove("swap"); void b.offsetWidth; b.classList.add("swap"); }
    b.addEventListener("click", function () {
      (navigator.clipboard ? navigator.clipboard.writeText(EMAIL) : Promise.reject())
        .then(function () { swap("E-mail copiado"); setTimeout(function () { swap(original); }, 2000); })
        .catch(function () { window.prompt("Copie o e-mail:", EMAIL); });
    });
  });

  // Menu mobile
  var btn = document.getElementById("menuBtn"), menu = document.getElementById("menu");
  function setMenu(open) { menu.hidden = !open; btn.setAttribute("aria-expanded", open); btn.textContent = open ? "Fechar" : "Menu"; }
  btn.addEventListener("click", function () { setMenu(menu.hidden); });
  menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !menu.hidden) {
      setMenu(false);
      btn.focus();
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Prévias dos projetos: escala o iframe (1280px de largura) para caber no card
  var bodies = document.querySelectorAll(".frame__body");
  function fit(body) {
    var f = body.querySelector("iframe");
    if (!f || !body.clientWidth) return;
    var s = body.clientWidth / 1280;
    f.style.setProperty("--s", s);
    f.style.height = Math.ceil(body.clientHeight / s) + "px";
  }
  bodies.forEach(function (body) {
    var media = body.querySelector("iframe, img");
    if (!media) return;
    function markLoaded() { body.classList.add("loaded"); }
    if (media.tagName === "IMG" && media.complete) markLoaded();
    else media.addEventListener("load", markLoaded);
    fit(body);
  });
  if ("ResizeObserver" in window) {
    var ro = new ResizeObserver(function (entries) { entries.forEach(function (e) { fit(e.target); }); });
    bodies.forEach(function (b) { ro.observe(b); });
  } else {
    window.addEventListener("resize", function () { bodies.forEach(fit); });
  }

  // Menu: destaca o link da seção visível
  var links = document.querySelectorAll(".nav a");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.setAttribute("aria-current", a.getAttribute("href") === "#" + e.target.id ? "true" : "false"); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section[id]").forEach(function (s) { spy.observe(s); });
  }

  // Revelação ao rolar: grupos [data-stagger] entram em cascata (80ms entre itens)
  document.querySelectorAll("[data-stagger]").forEach(function (g) {
    Array.prototype.forEach.call(g.children, function (c, i) {
      c.setAttribute("data-reveal", "");
      c.style.setProperty("--rd", (i * 0.08) + "s");
    });
  });
  var items = document.querySelectorAll("[data-reveal]");
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    items.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.15 });
    items.forEach(function (el) { io.observe(el); });
  }
})();
