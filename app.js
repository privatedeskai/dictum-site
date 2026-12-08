// Ссылки на приложения в RuStore — единственное место, где их нужно вписать, когда приложения опубликуют.
// Пустая строка — кнопка остаётся с подписью «Скоро в RuStore».
var RUSTORE = {
  free: "",
  lite: "",
  ai: ""
};

document.documentElement.classList.remove("no-js");

(function () {
  // Кнопки RuStore
  document.querySelectorAll("[data-store]").forEach(function (el) {
    var url = RUSTORE[el.getAttribute("data-store")];
    if (!url) return;
    var a = document.createElement("a");
    a.className = el.className;
    a.href = url;
    a.rel = "noopener";
    a.innerHTML = el.innerHTML;
    var small = a.querySelector("small");
    if (small) small.textContent = "Открыть в RuStore";
    el.replaceWith(a);
  });

  // Меню на телефоне
  var btn = document.querySelector(".menu-btn");
  var nav = document.querySelector(".nav");
  if (btn && nav) {
    btn.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Тур по экранам: метки ставятся по координатам из data-x/data-y (в процентах от снимка)
  document.querySelectorAll(".pin").forEach(function (x) {
    x.style.left = x.getAttribute("data-x") + "%";
    x.style.top = x.getAttribute("data-y") + "%";
  });

  // Вкладки экранов
  var tabs = document.querySelectorAll(".tabs [role=tab]");
  if (!tabs.length) return;
  function show(id, focus) {
    tabs.forEach(function (t) {
      var on = t.getAttribute("aria-controls") === id;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      if (on && focus) t.focus();
    });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () {
      show(t.getAttribute("aria-controls"));
      history.replaceState(null, "", "#" + t.getAttribute("aria-controls"));
    });
    t.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      var n = tabs[(i + d + tabs.length) % tabs.length];
      show(n.getAttribute("aria-controls"), true);
    });
  });
  var start = location.hash.slice(1);
  show(document.getElementById(start) && document.getElementById(start).classList.contains("panel") ? start : tabs[0].getAttribute("aria-controls"));

  document.querySelectorAll(".panel").forEach(function (p) {
    var pins = p.querySelectorAll(".pin");
    var items = p.querySelectorAll(".steps li");
    function mark(k) {
      pins.forEach(function (x, j) { x.classList.toggle("on", j === k); });
      items.forEach(function (x, j) { x.classList.toggle("on", j === k); });
    }
    pins.forEach(function (x, j) {
      x.addEventListener("click", function () { mark(j); items[j] && items[j].scrollIntoView({ block: "nearest", behavior: "smooth" }); });
      x.addEventListener("mouseenter", function () { mark(j); });
    });
    items.forEach(function (x, j) { x.addEventListener("mouseenter", function () { mark(j); }); });
  });
})();
