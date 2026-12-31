/* Baralhos físicos à venda, compra pelo WhatsApp. Para mudar preço ou tirar um baralho vendido, edite a lista. */
(function () {
var WHATSAPP = "5551991126991";
var BARALHOS = [
  { nome: "Tarô das Bruxas", texto: "Ellen Dugan", foto: "taro-das-bruxas", preco: "R$ 130,00" },
  { nome: "Mystic Faerie Tarot", texto: "Linda Ravenscroft", foto: "mystic-faerie", preco: "R$ 230,00" },
  { nome: "Deviant Moon Tarot", texto: "Borderless Edition · Patrick Valenza", foto: "deviant-moon", preco: "R$ 180,00" },
  { nome: "Crystal Visions Tarot", texto: "Jennifer Galasso", foto: "crystal-visions", preco: "R$ 235,00" },
  { nome: "The Hobbit Tarot", texto: "Peter Pracownik e Terry Donaldson", foto: "hobbit", preco: "R$ 1.100,00" },
  { nome: "The Lord of the Rings Tarot", texto: "Tarot Deck & Card Game · U.S. Games Systems", foto: "lord-of-the-rings", preco: "R$ 1.100,00" },
  { nome: "El Tarot de los Cuentos de Hadas", texto: "Lisa Hunt", foto: "cuentos-de-hadas", preco: "R$ 680,00" },
  { nome: "Eight Coins’ Tattoo Tarot", texto: "Lana Zellner", foto: "tattoo", preco: "R$ 340,00" },
  { nome: "Renaissance Tarot", texto: "Brian Williams", foto: "renaissance", preco: "R$ 230,00" },
  { nome: "The Hermetic Tarot", texto: "Godfrey Dowson", foto: "hermetic", preco: "R$ 250,00" },
  { nome: "The Vampires Tarot of the Eternal Night", texto: "78 arcanos", foto: "vampires", preco: "R$ 450,00" },
  { nome: "China Tarot", texto: "Der Jen · Lacrado", foto: "china", preco: "R$ 190,00" },
  { nome: "Native American Tarot", texto: "Laura Tuan e Sergio Tisselli", foto: "native-american", preco: "R$ 150,00" },
  { nome: "The Lover’s Path Tarot", texto: "Kris Waldherr", foto: "lovers-path", preco: "R$ 150,00" },
  { nome: "Medieval Tarot", texto: "Guido Zibordi Marchesi", foto: "medieval", preco: "R$ 150,00" },
  { nome: "The Tarot of Fire", texto: "78 arcanos", foto: "fire", preco: "R$ 284,00" },
  { nome: "Lo Scarabeo Tarot", texto: "Lo Scarabeo", foto: "lo-scarabeo", preco: "R$ 200,00" },
  { nome: "Spirit of the Wheel", texto: "Baralho de meditação · Linda Ewashina", foto: "spirit-wheel", preco: "R$ 283,00" }
];
  var box = document.getElementById("decks"), zoom = document.getElementById("zoom");
  function el(t, x, c) { var e = document.createElement(t); if (x) e.textContent = x; if (c) e.className = c; return e; }
  BARALHOS.forEach(function (b) {
    var li = el("li"), f = el("button", "", "caixa"), i = el("img"), a = el("a", "Quero este", "bt");
    f.type = "button"; f.setAttribute("aria-label", "Ampliar foto: " + b.nome);
    i.src = "assets/baralhos/p/" + b.foto + ".jpg"; i.alt = "Caixa do baralho " + b.nome; i.loading = "lazy"; f.append(i);
    f.onclick = function () { var g = zoom.querySelector("img"); g.src = "assets/baralhos/" + b.foto + ".jpg"; g.alt = i.alt; zoom.querySelector("p").textContent = b.nome; zoom.showModal(); };
    a.dataset.wa = "Oi! Vi o baralho " + b.nome + " na página do Tarô por Dentro e quero comprar."; a.setAttribute("aria-label", "Quero este: " + b.nome);
    li.append(f, el("h3", b.nome), el("p", b.texto), el("b", b.preco || "Consulte o valor"), a); box.append(li);
  });
  zoom.onclick = function () { zoom.close(); };
  document.querySelectorAll("[data-passo]").forEach(function (s) { s.onclick = function () { box.scrollBy({ left: s.dataset.passo * box.clientWidth * .8, behavior: "smooth" }); }; });
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    var link = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(a.dataset.wa);
    a.href = link; a.target = "_blank"; a.rel = "noopener";
    /* a UTMify altera o link; aqui a mensagem volta ao texto original */
    a.addEventListener("click", function () { a.href = link; if (typeof fbq === "function") fbq("track", "Contact"); });
  });
})();
