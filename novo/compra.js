/* Compra: repassa as marcações do anúncio para a Wiapy e avisa o pixel no clique. */
(function () {
  var UTM_KEYS = ["utm_source","utm_campaign","utm_medium","utm_content","utm_term",
                  "utm_id","src","sck","xcod","fbclid","gclid","ttclid"];
  function repassar(a) {
    try {
      var q = new URLSearchParams(location.search), u = new URL(a.getAttribute("href"), location.href);
      UTM_KEYS.forEach(function (k) { var v = q.get(k); if (v) u.searchParams.set(k, v); });
      a.setAttribute("href", u.toString());
    } catch (e) {}
  }
  var bts = document.querySelectorAll("[data-checkout]");
  document.querySelectorAll("[data-checkout],[data-interno]").forEach(repassar);
  function mostrar(v) { bts.forEach(function (b) { b.hidden = b.dataset.plan !== v; }); }
  document.querySelectorAll("#planos input").forEach(function (i) {
    i.addEventListener("change", function () { mostrar(i.value); });
    if (i.checked) mostrar(i.value);
  });
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("[data-checkout]") : null;
    if (!a) return;
    repassar(a);
    var ess = a.dataset.plan === "essencial";
    if (typeof fbq === "function") fbq("track", "InitiateCheckout", { content_name: ess ? "Tarô por Dentro — essencial" : "Tarô por Dentro — acesso completo", value: ess ? 19.90 : 29.90, currency: "BRL" });
  }, true);
})();
