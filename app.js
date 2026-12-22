// Ссылки на приложения в RuStore — единственное место, где их нужно вписать, когда приложения опубликуют.
// Пустая строка — кнопка остаётся с подписью «Скоро в RuStore».
var RUSTORE = {
  free: "https://www.rustore.ru/catalog/app/app.dictum.offline",
  lite: "https://www.rustore.ru/catalog/app/app.dictum.offline.lite",
  ai: "https://www.rustore.ru/catalog/app/app.dictum.offline.ai"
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

})();
