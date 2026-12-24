/* Two linked phones: the customer orders on one, the business handles it on the other. Sample data only. */
(function () {
  "use strict";
  var cu = document.getElementById("phoneCustomer"), st = document.getElementById("phoneStore");
  if (!cu || !st) return;
  var T = {
    en: { left: "left", out: "Sold out", max: "No more left", send: "Send order", pick: "Choose something to start", yours: "Your order", again: "Order again", orders: "Orders", owner: "Owner", staff: "Staff", sales: "Sales today", hidden: "Sales are hidden for staff", isNew: "New order", stock: "Stock", stage: ["Received", "Cooking", "Ready", "Delivered"], act: ["Start cooking", "Mark as ready", "Mark as delivered"], add: "Add ", less: "Remove ", p: ["Grilled fish", "Roast beef", "Plantain chips", "Fresh juice"] },
    es: { left: "quedan", out: "Agotado", max: "No hay más", send: "Enviar pedido", pick: "Elija algo para empezar", yours: "Su pedido", again: "Pedir de nuevo", orders: "Pedidos", owner: "Dueño", staff: "Empleado", sales: "Ventas de hoy", hidden: "El empleado no ve las ventas", isNew: "Pedido nuevo", stock: "Existencias", stage: ["Recibido", "En cocina", "Listo", "Entregado"], act: ["Empezar a cocinar", "Marcar listo", "Marcar entregado"], add: "Agregar ", less: "Quitar ", p: ["Pescado entero", "Carne asada", "Tajadas", "Fresco natural"] }
  };
  var IMG = ["r-pescado", "r-carne", "r-tajadas", "r-fresco"], PRICE = [220, 190, 60, 35];
  var stock = [3, 5, 8, 12], cart = [0, 0, 0, 0], mine = null, role = "owner", next = 1042, fresh = 0;
  var orders = [{ id: 1041, q: [0, 2, 1, 2], s: 1 }, { id: 1040, q: [1, 0, 1, 1], s: 3 }];
  var t = function () { return T[document.documentElement.lang === "es" ? "es" : "en"]; };
  var money = function (n) { return "L " + n.toLocaleString("en-US"); };
  var total = function (q) { return q.reduce(function (s, n, i) { return s + n * PRICE[i]; }, 0); };
  var lines = function (q) { return q.map(function (n, i) { return n ? n + " × " + t().p[i] : ""; }).filter(Boolean).join(", "); };
  var pic = function (i) { return '<img src="muestras/fotos/' + IMG[i] + '.webp" alt="" width="58" height="58" loading="lazy">'; };

  function customer() {
    var x = t(), h = '<div class="ph-top"><b>Brasas del Golfo</b></div>';
    if (mine) {
      h += '<div class="ph-body"><p class="ph-big">' + x.yours + " #" + mine.id + '</p><p class="ph-sub">' + lines(mine.q) + '</p><ol class="ph-track">' +
        x.stage.map(function (s, i) { return '<li class="' + (i <= mine.s ? "on" : "") + (i === mine.s ? " now" : "") + '">' + s + "</li>"; }).join("") +
        '</ol></div><button type="button" class="ph-go" data-k="again"' + (mine.s < 3 ? " hidden" : "") + ">" + x.again + "</button>";
    } else {
      var sum = total(cart);
      h += '<div class="ph-body"><ul class="ph-list">' + x.p.map(function (n, i) {
        var top = cart[i] >= stock[i];
        return "<li>" + pic(i) + "<span><b>" + n + "</b>" + money(PRICE[i]) + '<small class="' + (top ? "warn" : "") + '">' + (!stock[i] ? x.out : top ? x.max : stock[i] + " " + x.left) + '</small></span><span class="ph-step">' +
          (cart[i] ? '<button type="button" data-k="m' + i + '" aria-label="' + x.less + n + '">−</button><output>' + cart[i] + "</output>" : "") +
          '<button type="button" class="' + (sum || i ? "" : "hint") + '" data-k="a' + i + '" aria-label="' + x.add + n + '"' + (top ? " disabled" : "") + ">+</button></span></li>";
      }).join("") + '</ul></div><button type="button" class="ph-go" data-k="send"' + (sum ? "" : " disabled") + ">" + (sum ? x.send + " · " + money(sum) : x.pick) + "</button>";
    }
    return h;
  }
  function store() {
    var x = t(), sales = orders.reduce(function (s, o) { return s + total(o.q); }, 0);
    return '<div class="ph-top"><b>' + x.orders + '</b><span class="ph-role">' + ["owner", "staff"].map(function (r) { return '<button type="button" data-k="' + r + '" aria-pressed="' + (role === r) + '">' + x[r] + "</button>"; }).join("") + '</span></div><div class="ph-body">' +
      (role === "owner" ? '<div class="ph-kpi">' + x.sales + "<b>" + money(sales) + "</b></div>" : '<div class="ph-kpi off">' + x.hidden + "</div>") +
      '<ul class="ph-orders">' + orders.slice(0, 3).map(function (o) {
        return '<li class="' + (o.id === fresh ? "fresh" : "") + '"><div><b>#' + o.id + '</b><i class="s' + o.s + '">' + (o.s === 0 ? x.isNew : x.stage[o.s]) + "</i></div><p>" + lines(o.q) + "</p>" +
          (o.s < 3 ? '<button type="button" class="' + (o.s === 0 ? "hint" : "") + '" data-k="o' + o.id + '">' + x.act[o.s] + "</button>" : "") + "</li>";
      }).join("") + '</ul><div class="ph-stock"><b>' + x.stock + "</b>" + x.p.map(function (n, i) { return '<span class="' + (stock[i] < 3 ? "low" : "") + '">' + n + " <b>" + stock[i] + "</b></span>"; }).join("") + "</div></div>";
  }
  function put(el, html) {
    var a = document.activeElement, k = el.contains(a) ? a.dataset.k : null, body = el.querySelector(".ph-body"), y = body ? body.scrollTop : 0;
    el.innerHTML = html;
    if (el.querySelector(".ph-body")) el.querySelector(".ph-body").scrollTop = y;
    if (k) { var b = el.querySelector('[data-k="' + k + '"]:not([disabled]):not([hidden])') || el.querySelector("button:not([disabled]):not([hidden])"); if (b) b.focus({ preventScroll: true }); }
  }
  function draw() { put(cu, customer()); put(st, store()); }
  function buzz(el) { var p = el.closest(".phone"); p.classList.remove("buzz"); void p.offsetWidth; p.classList.add("buzz"); }
  function say(m) { document.getElementById("appLive").textContent = m; }

  function press(e) {
    var b = e.target.closest("[data-k]"); if (!b || b.disabled) return;
    var k = b.dataset.k, i = +k.slice(1), dot = document.getElementById("tabDot");
    if (/^a\d/.test(k)) cart[i]++;
    else if (/^m\d/.test(k)) cart[i]--;
    else if (k === "send") {
      mine = { id: next++, q: cart.slice(), s: 0 };
      cart.forEach(function (n, j) { stock[j] -= n; }); cart = [0, 0, 0, 0];
      orders.unshift(mine); fresh = mine.id; dot.hidden = false; buzz(st); say(t().isNew + " #" + mine.id);
    } else if (k === "again") { mine = null; if (stock.some(function (n) { return n < 1; })) stock = [3, 5, 8, 12]; }
    else if (k === "owner" || k === "staff") role = k;
    else if (/^o\d/.test(k)) { var o = orders.filter(function (z) { return z.id === i; })[0]; o.s++; fresh = 0; if (o === mine) { buzz(cu); say("#" + o.id + " " + t().stage[o.s]); } }
    draw(); if (k !== "send") fresh = 0;
  }
  cu.addEventListener("click", press); st.addEventListener("click", press);

  /* On small screens one phone shows at a time. */
  var tabs = Array.prototype.slice.call(document.querySelectorAll("#appTabs button"));
  tabs.forEach(function (b, n) {
    b.addEventListener("click", function () {
      tabs.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      document.getElementById("phones").classList.toggle("show-store", n === 1);
      if (n === 1) document.getElementById("tabDot").hidden = true;
    });
  });
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  draw();
})();
