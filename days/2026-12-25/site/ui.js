/* 返済額の計算（トップ）と、広告リンクのクリック計測（比べるページ）。生成元: site/ui.js */
(function () {
  "use strict";
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[data-ad]") : null;
    if (!a || typeof window.gtag !== "function") return;
    window.gtag("event", "affiliate_click", { ad_name: a.getAttribute("data-ad"), ad_place: a.getAttribute("data-ad-place"), page_path: location.pathname });
  });
  var f = document.getElementById("calc");
  if (!f) return;
  var $ = function (id) { return document.getElementById(id); };
  var fmt = function (n) { return Math.round(n).toLocaleString("ja-JP"); };
  var set = function (id, v) { $(id).firstChild.nodeValue = v; };
  function draw() {
    var p = +$("c-p").value * 1e4, r = +$("c-r").value / 1200, n = +$("c-y").value * 12;
    var m = r ? p * r / (1 - Math.pow(1 + r, -n)) : p / n, total = m * n, w = p / total * 100;
    set("o-p", fmt(p / 1e4)); set("o-r", (+$("c-r").value).toFixed(1)); set("o-y", $("c-y").value); set("o-m", fmt(m));
    $("o-pp").textContent = fmt(p / 1e4); $("o-ii").textContent = fmt((total - p) / 1e4); $("o-t").textContent = fmt(total / 1e4);
    document.querySelectorAll(".bar__p,.bardim__p").forEach(function (el) { el.style.width = w + "%"; });
  }
  f.addEventListener("input", draw);
  f.addEventListener("submit", function (e) { e.preventDefault(); });
  draw();
})();
