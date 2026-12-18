// pagina.ts — neighbourhood galaxy map page. Dark premium glass dashboard,
// violet accent (#a78bfa), concentric distance rings with plotted galaxies,
// distance slider, sort pills and galaxy cards. Complete EN/PT/ES i18n:
// visible selector, localStorage preference, English default, document
// lang follows the choice. No CDN, no external resources.

export const DICIONARIOS = {
  en: {
    title: "Local Group Atlas",
    subtitle: "Our galactic neighbourhood, ring by ring — distances, sizes, brightness and who is drifting toward us.",
    badge: "ARA 1477 · local & private",
    mapTitle: "Neighbourhood map",
    mapHint: "Concentric rings mark distance from the Milky Way. Dot size follows galaxy diameter. Tap a galaxy to inspect it.",
    youAreHere: "You are here — Milky Way",
    ringLabel: "Mly",
    sliderLabel: "Show galaxies within",
    shown: "galaxies shown",
    sortLabel: "Rank cards by",
    sortNearest: "Nearest",
    sortLargest: "Largest",
    sortBrightest: "Brightest (absolute)",
    sortApproaching: "Fastest approaching",
    statCount: "In the atlas",
    statNearest: "Nearest neighbour",
    statLargest: "Largest galaxy",
    statApproaching: "Approaching us",
    detailTitle: "Galaxy card",
    detailEmpty: "Pick a galaxy on the map or in the cards below.",
    fType: "Type",
    fDistance: "Distance",
    fApparent: "Apparent magnitude",
    fAbsolute: "Absolute magnitude",
    fDiameter: "Diameter",
    fVelocity: "Radial velocity",
    fLight: "Light travel time",
    fApproach: "Linear approach estimate",
    fSize: "Size vs Milky Way",
    motion_reference: "home reference",
    motion_approaching: "approaching",
    motion_receding: "receding",
    motion_still: "still",
    unitMly: "Mly",
    unitKly: "kly",
    unitKmS: "km/s",
    noApproach: "not approaching",
    homeNote: "Distance zero: magnitudes are not defined from inside.",
    cardsTitle: "The neighbours",
    loading: "Loading the neighbourhood…",
    error: "Could not load /api/demo — is the local server running?",
    footer: "Catalogue values are rounded approximations. Approach time is a simple linear estimate (distance ÷ radial speed), not an N-body simulation. Everything runs on 127.0.0.1 — nothing leaves this machine.",
    name_MW: "Milky Way",
    name_LMC: "Large Magellanic Cloud",
    name_SMC: "Small Magellanic Cloud",
    name_FORNAX: "Fornax Dwarf",
    name_LEO1: "Leo I",
    name_NGC6822: "Barnard's Galaxy (NGC 6822)",
    name_M31: "Andromeda (M31)",
    name_M33: "Triangulum (M33)",
    name_WLM: "Wolf-Lundmark-Melotte (WLM)",
  },
  pt: {
    title: "Atlas do Grupo Local",
    subtitle: "Nossa vizinhança galáctica, anel por anel — distâncias, tamanhos, brilho e quem está vindo na nossa direção.",
    badge: "ARA 1477 · local e privado",
    mapTitle: "Mapa da vizinhança",
    mapHint: "Os anéis concêntricos marcam a distância até a Via Láctea. O tamanho do ponto segue o diâmetro da galáxia. Toque numa galáxia para inspecionar.",
    youAreHere: "Você está aqui — Via Láctea",
    ringLabel: "Mal",
    sliderLabel: "Mostrar galáxias até",
    shown: "galáxias exibidas",
    sortLabel: "Ordenar cartões por",
    sortNearest: "Mais próximas",
    sortLargest: "Maiores",
    sortBrightest: "Mais brilhantes (absoluto)",
    sortApproaching: "Aproximação mais rápida",
    statCount: "No atlas",
    statNearest: "Vizinha mais próxima",
    statLargest: "Maior galáxia",
    statApproaching: "Vindo até nós",
    detailTitle: "Ficha da galáxia",
    detailEmpty: "Escolha uma galáxia no mapa ou nos cartões abaixo.",
    fType: "Tipo",
    fDistance: "Distância",
    fApparent: "Magnitude aparente",
    fAbsolute: "Magnitude absoluta",
    fDiameter: "Diâmetro",
    fVelocity: "Velocidade radial",
    fLight: "Tempo de viagem da luz",
    fApproach: "Estimativa linear de aproximação",
    fSize: "Tamanho vs Via Láctea",
    motion_reference: "referência (casa)",
    motion_approaching: "aproximando-se",
    motion_receding: "afastando-se",
    motion_still: "parada",
    unitMly: "Mal",
    unitKly: "mil al",
    unitKmS: "km/s",
    noApproach: "não está se aproximando",
    homeNote: "Distância zero: magnitudes não se definem de dentro.",
    cardsTitle: "As vizinhas",
    loading: "Carregando a vizinhança…",
    error: "Não foi possível carregar /api/demo — o servidor local está rodando?",
    footer: "Os valores do catálogo são aproximações arredondadas. O tempo de aproximação é uma estimativa linear simples (distância ÷ velocidade radial), não uma simulação de N corpos. Tudo roda em 127.0.0.1 — nada sai desta máquina.",
    name_MW: "Via Láctea",
    name_LMC: "Grande Nuvem de Magalhães",
    name_SMC: "Pequena Nuvem de Magalhães",
    name_FORNAX: "Anã de Fornax",
    name_LEO1: "Leo I",
    name_NGC6822: "Galáxia de Barnard (NGC 6822)",
    name_M31: "Andrômeda (M31)",
    name_M33: "Triângulo (M33)",
    name_WLM: "Wolf-Lundmark-Melotte (WLM)",
  },
  es: {
    title: "Atlas del Grupo Local",
    subtitle: "Nuestro vecindario galáctico, anillo a anillo: distancias, tamaños, brillo y quién viene hacia nosotros.",
    badge: "ARA 1477 · local y privado",
    mapTitle: "Mapa del vecindario",
    mapHint: "Los anillos concéntricos marcan la distancia desde la Vía Láctea. El tamaño del punto sigue el diámetro de la galaxia. Toca una galaxia para inspeccionarla.",
    youAreHere: "Estás aquí — Vía Láctea",
    ringLabel: "Mal",
    sliderLabel: "Mostrar galaxias hasta",
    shown: "galaxias mostradas",
    sortLabel: "Ordenar tarjetas por",
    sortNearest: "Más cercanas",
    sortLargest: "Más grandes",
    sortBrightest: "Más brillantes (absoluto)",
    sortApproaching: "Acercamiento más rápido",
    statCount: "En el atlas",
    statNearest: "Vecina más cercana",
    statLargest: "Galaxia más grande",
    statApproaching: "Viniendo hacia nosotros",
    detailTitle: "Ficha de la galaxia",
    detailEmpty: "Elige una galaxia en el mapa o en las tarjetas de abajo.",
    fType: "Tipo",
    fDistance: "Distancia",
    fApparent: "Magnitud aparente",
    fAbsolute: "Magnitud absoluta",
    fDiameter: "Diámetro",
    fVelocity: "Velocidad radial",
    fLight: "Tiempo de viaje de la luz",
    fApproach: "Estimación lineal de acercamiento",
    fSize: "Tamaño vs Vía Láctea",
    motion_reference: "referencia (casa)",
    motion_approaching: "acercándose",
    motion_receding: "alejándose",
    motion_still: "quieta",
    unitMly: "Mal",
    unitKly: "mil al",
    unitKmS: "km/s",
    noApproach: "no se está acercando",
    homeNote: "Distancia cero: las magnitudes no se definen desde dentro.",
    cardsTitle: "Las vecinas",
    loading: "Cargando el vecindario…",
    error: "No se pudo cargar /api/demo: ¿está corriendo el servidor local?",
    footer: "Los valores del catálogo son aproximaciones redondeadas. El tiempo de acercamiento es una estimación lineal simple (distancia ÷ velocidad radial), no una simulación de N cuerpos. Todo corre en 127.0.0.1: nada sale de esta máquina.",
    name_MW: "Vía Láctea",
    name_LMC: "Gran Nube de Magallanes",
    name_SMC: "Pequeña Nube de Magallanes",
    name_FORNAX: "Enana de Fornax",
    name_LEO1: "Leo I",
    name_NGC6822: "Galaxia de Barnard (NGC 6822)",
    name_M31: "Andrómeda (M31)",
    name_M33: "Triángulo (M33)",
    name_WLM: "Wolf-Lundmark-Melotte (WLM)",
  },
} as const;

export type Lang = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1477 · Local Group Atlas</title>
<style>
  * { box-sizing: border-box; }
  body { margin:0; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; color:#ede9fe;
    background: radial-gradient(1100px 600px at 85% -10%, rgba(167,139,250,.28), transparent 60%),
                radial-gradient(800px 500px at -10% 30%, rgba(56,189,248,.14), transparent 55%),
                #0d0a1a; min-height:100vh; }
  .wrap { max-width:1180px; margin:0 auto; padding:28px 18px 40px; }
  header { display:flex; flex-wrap:wrap; gap:16px; align-items:flex-start; justify-content:space-between; }
  .badge { display:inline-block; padding:5px 12px; border-radius:999px; border:1px solid rgba(167,139,250,.55);
    color:#c4b5fd; font-size:12.5px; letter-spacing:.06em; text-transform:uppercase; background:rgba(167,139,250,.10); }
  h1 { font-size:clamp(30px,5vw,48px); margin:10px 0 6px; line-height:1.05; }
  h1 .accent { color:#a78bfa; }
  .sub { color:#b8b0d8; max-width:640px; margin:0; font-size:16px; line-height:1.5; }
  .langs { display:flex; gap:6px; padding:5px; border-radius:999px; background:rgba(255,255,255,.06);
    border:1px solid rgba(167,139,250,.35); backdrop-filter: blur(10px); }
  .langs button { border:0; cursor:pointer; padding:7px 16px; border-radius:999px; font-weight:700;
    background:transparent; color:#b8b0d8; font-size:14px; }
  .langs button.on { background:#a78bfa; color:#1e1033; }
  .glass { background:rgba(255,255,255,.055); border:1px solid rgba(167,139,250,.28); border-radius:22px;
    backdrop-filter: blur(12px); box-shadow: 0 18px 44px rgba(0,0,0,.38); }
  .controls { margin:22px 0; padding:16px 20px; display:flex; flex-wrap:wrap; gap:18px 30px; align-items:center; }
  .controls label { color:#c4b5fd; font-size:13px; text-transform:uppercase; letter-spacing:.07em; display:block; margin-bottom:7px; }
  .sliderBox { flex:1 1 280px; min-width:min(280px,100%); }
  input[type=range] { width:100%; accent-color:#a78bfa; height:28px; }
  .sliderVal { font-size:26px; font-weight:800; color:#fff; }
  .sliderVal small { font-size:13px; color:#b8b0d8; font-weight:600; }
  .pills { display:flex; flex-wrap:wrap; gap:7px; }
  .pills button { cursor:pointer; border:1px solid rgba(167,139,250,.4); background:rgba(167,139,250,.08);
    color:#ddd6fe; padding:8px 14px; border-radius:999px; font-size:13.5px; font-weight:600; }
  .pills button.on { background:#a78bfa; color:#1e1033; border-color:#a78bfa; }
  .hero { display:grid; grid-template-columns: minmax(0,1.55fr) minmax(270px,1fr); gap:18px; }
  @media (max-width:860px){ .hero{ grid-template-columns:1fr; } }
  .mapCard { padding:18px; }
  .mapCard h2, .side h2, .cardsTitle { margin:2px 0 4px; font-size:20px; }
  .hint { color:#a79fd0; font-size:13.5px; margin:0 0 8px; line-height:1.45; }
  #map { width:100%; height:auto; display:block; }
  .side { display:flex; flex-direction:column; gap:18px; }
  .stats { padding:18px; display:grid; grid-template-columns:1fr 1fr; gap:14px; }
  .stat b { display:block; font-size:27px; line-height:1.1; color:#fff; overflow-wrap:anywhere; }
  .stat span { color:#a79fd0; font-size:12px; text-transform:uppercase; letter-spacing:.06em; }
  .detail { padding:18px; flex:1; }
  .detail h3 { margin:0 0 2px; font-size:23px; }
  .detail .motion { color:#a78bfa; font-weight:700; font-size:13px; text-transform:uppercase; letter-spacing:.06em; }
  .rows { margin-top:12px; display:grid; gap:8px; }
  .row { display:flex; justify-content:space-between; gap:14px; flex-wrap:wrap; border-bottom:1px dashed rgba(167,139,250,.22); padding-bottom:7px; }
  .row span { color:#a79fd0; font-size:13.5px; } .row b { font-size:14.5px; text-align:right; }
  .cardsTitle { margin:26px 0 12px; }
  .cards { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(240px,100%),1fr)); gap:14px; }
  .card { padding:16px; cursor:pointer; text-align:left; color:inherit; font:inherit; width:100%; }
  .card:hover, .card.sel { border-color:#a78bfa; }
  .card .nm { font-weight:800; font-size:16.5px; line-height:1.25; }
  .card .tp { color:#a79fd0; font-size:12.5px; margin:3px 0 10px; }
  .card .big { font-size:30px; font-weight:800; color:#fff; }
  .card .big small { font-size:13px; color:#c4b5fd; }
  .card .meta { color:#b8b0d8; font-size:13px; margin-top:6px; line-height:1.55; }
  .dot { fill:#c4b5fd; stroke:#a78bfa; stroke-width:1.6; cursor:pointer; }
  .dot.appr { fill:#f0abfc; stroke:#e879f9; }
  .dot.sel { stroke:#fff; stroke-width:3; }
  .glabel { fill:#ddd6fe; font-size:15px; font-weight:700; pointer-events:none; }
  .ring { fill:none; stroke:rgba(167,139,250,.30); stroke-dasharray:4 6; }
  .ringLab { fill:#8f86c4; font-size:13px; }
  footer { color:#8f86c4; font-size:13px; line-height:1.6; margin-top:28px; max-width:820px; }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <span class="badge" data-i18n="badge"></span>
      <h1><span data-i18n="title"></span> <span class="accent">1477</span></h1>
      <p class="sub" data-i18n="subtitle"></p>
    </div>
    <nav class="langs" aria-label="Language">
      <button data-lang="en">EN</button><button data-lang="pt">PT</button><button data-lang="es">ES</button>
    </nav>
  </header>

  <section class="glass controls">
    <div class="sliderBox">
      <label for="maxDist" data-i18n="sliderLabel"></label>
      <input id="maxDist" type="range" min="0.2" max="3.2" step="0.1" value="3.2">
      <div class="sliderVal"><span id="maxDistVal">3.2</span> <small id="maxDistUnit"></small>
        · <span id="shownCount">–</span> <small data-i18n="shown"></small></div>
    </div>
    <div>
      <label data-i18n="sortLabel"></label>
      <div class="pills" id="sortPills">
        <button data-sort="nearest" class="on" data-i18n="sortNearest"></button>
        <button data-sort="largest" data-i18n="sortLargest"></button>
        <button data-sort="brightest" data-i18n="sortBrightest"></button>
        <button data-sort="approaching" data-i18n="sortApproaching"></button>
      </div>
    </div>
  </section>

  <div class="hero">
    <section class="glass mapCard">
      <h2 data-i18n="mapTitle"></h2>
      <p class="hint" data-i18n="mapHint"></p>
      <svg id="map" viewBox="0 0 640 640" role="img" aria-label="Local Group neighbourhood map"></svg>
    </section>
    <div class="side">
      <section class="glass stats" id="stats"></section>
      <section class="glass detail" id="detail"></section>
    </div>
  </div>

  <h2 class="cardsTitle" data-i18n="cardsTitle"></h2>
  <div class="cards" id="cards"></div>
  <p id="status" class="hint"></p>
  <footer data-i18n="footer"></footer>
</div>

<script id="i18n-data" type="application/json">${i18n}</script>
<script>
"use strict";
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1477-lang") || "en";
if (!I18N[lang]) lang = "en";
var data = null, sortMode = "nearest", selectedId = "M31";
function t(k){ return I18N[lang][k] || k; }
function gname(g){ return I18N[lang]["name_" + g.id] || g.name; }
function fmtYears(y){
  if (y === null || y === undefined) return t("noApproach");
  if (y >= 1e9) return (y/1e9).toFixed(2) + " Gyr";
  if (y >= 1e6) return (y/1e6).toFixed(2) + " Myr";
  return y.toLocaleString(lang) + " yr";
}
function visible(){
  var max = parseFloat(document.getElementById("maxDist").value);
  return data.galaxies.filter(function(g){ return g.distanceMly <= max; });
}
function sorted(list){
  var a = list.slice();
  if (sortMode === "largest") a.sort(function(x,y){ return y.diameterKly - x.diameterKly; });
  else if (sortMode === "brightest") a.sort(function(x,y){
    var xm = x.absoluteMagnitude === null ? 999 : x.absoluteMagnitude;
    var ym = y.absoluteMagnitude === null ? 999 : y.absoluteMagnitude;
    return xm - ym; });
  else if (sortMode === "approaching") a.sort(function(x,y){ return x.radialVelocityKmS - y.radialVelocityKmS; });
  else a.sort(function(x,y){ return x.distanceMly - y.distanceMly; });
  return a;
}
function renderMap(list){
  var svg = document.getElementById("map"), C = 320, scale = 292 / 3.2, html = "";
  [0.5,1,1.5,2,2.5,3].forEach(function(r){
    html += '<circle class="ring" cx="'+C+'" cy="'+C+'" r="'+(r*scale).toFixed(1)+'"/>';
    html += '<text class="ringLab" x="'+(C+6)+'" y="'+(C-r*scale-5).toFixed(1)+'">'+r.toFixed(1)+" "+t("ringLabel")+"</text>";
  });
  data.galaxies.forEach(function(g, i){
    if (list.indexOf(g) < 0) return;
    var ang = (i * 137.508 + 24) * Math.PI / 180;
    var r = g.distanceMly * scale;
    var x = C + r * Math.cos(ang), y = C + r * Math.sin(ang);
    var rad = Math.min(19, 4.5 + Math.sqrt(g.diameterKly) * 1.25);
    var cls = "dot" + (g.motion === "approaching" ? " appr" : "") + (g.id === selectedId ? " sel" : "");
    html += '<circle class="'+cls+'" data-gid="'+g.id+'" cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+rad.toFixed(1)+'"><title>'+gname(g)+"</title></circle>";
    if (g.distanceMly === 0 || g.diameterKly >= 14 || g.id === selectedId)
      html += '<text class="glabel" x="'+(x+rad+5).toFixed(1)+'" y="'+(y+5).toFixed(1)+'">'+g.id+"</text>";
  });
  html += '<text class="ringLab" x="'+(C-70)+'" y="'+(C+34)+'">'+t("youAreHere")+"</text>";
  svg.innerHTML = html;
  svg.querySelectorAll("[data-gid]").forEach(function(el){
    el.addEventListener("click", function(){ selectedId = el.getAttribute("data-gid"); render(); });
  });
}
function renderStats(list){
  var s = data.summary;
  function nm(id){ var g = data.galaxies.filter(function(x){ return x.id === id; })[0]; return g ? gname(g) : "—"; }
  document.getElementById("stats").innerHTML =
    '<div class="stat"><b>'+list.length+" / "+s.galaxyCount+'</b><span>'+t("statCount")+"</span></div>" +
    '<div class="stat"><b>'+nm(s.nearestId)+'</b><span>'+t("statNearest")+"</span></div>" +
    '<div class="stat"><b>'+nm(s.largestId)+'</b><span>'+t("statLargest")+"</span></div>" +
    '<div class="stat"><b>'+s.approachingCount+'</b><span>'+t("statApproaching")+"</span></div>";
}
function row(label, value){ return '<div class="row"><span>'+label+"</span><b>"+value+"</b></div>"; }
function renderDetail(list){
  var g = list.filter(function(x){ return x.id === selectedId; })[0] || list[0];
  var box = document.getElementById("detail");
  if (!g){ box.innerHTML = "<h2>"+t("detailTitle")+"</h2><p class='hint'>"+t("detailEmpty")+"</p>"; return; }
  selectedId = g.id;
  var abs = g.absoluteMagnitude === null ? "—" : g.absoluteMagnitude.toFixed(2);
  box.innerHTML = "<h2>"+t("detailTitle")+"</h2><h3>"+gname(g)+"</h3>" +
    '<div class="motion">'+t("motion_" + g.motion)+"</div>" +
    '<div class="rows">' +
    row(t("fType"), g.type) +
    row(t("fDistance"), g.distanceMly.toFixed(3) + " " + t("unitMly")) +
    row(t("fApparent"), g.apparentMagnitude.toFixed(2)) +
    row(t("fAbsolute"), abs) +
    row(t("fDiameter"), g.diameterKly + " " + t("unitKly")) +
    row(t("fVelocity"), g.radialVelocityKmS + " " + t("unitKmS")) +
    row(t("fLight"), fmtYears(g.lightTravelYears)) +
    row(t("fApproach"), fmtYears(g.approachYears)) +
    row(t("fSize"), g.sizeRatioVsMilkyWay.toFixed(2) + "×") +
    "</div>" + (g.distanceMly === 0 ? '<p class="hint">'+t("homeNote")+"</p>" : "");
}
function renderCards(list){
  document.getElementById("cards").innerHTML = sorted(list).map(function(g){
    var abs = g.absoluteMagnitude === null ? "—" : g.absoluteMagnitude.toFixed(2);
    return '<button class="glass card'+(g.id===selectedId?" sel":"")+'" data-gid="'+g.id+'">' +
      '<div class="nm">'+gname(g)+'</div><div class="tp">'+g.type+" · "+t("motion_"+g.motion)+"</div>" +
      '<div class="big">'+g.distanceMly.toFixed(2)+' <small>'+t("unitMly")+"</small></div>" +
      '<div class="meta">'+t("fAbsolute")+": "+abs+" · "+t("fDiameter")+": "+g.diameterKly+" "+t("unitKly")+
      "<br>"+t("fVelocity")+": "+g.radialVelocityKmS+" "+t("unitKmS")+" · "+t("fSize")+": "+g.sizeRatioVsMilkyWay.toFixed(2)+"×</div></button>";
  }).join("");
  document.querySelectorAll("#cards [data-gid]").forEach(function(el){
    el.addEventListener("click", function(){ selectedId = el.getAttribute("data-gid"); render(); });
  });
}
function render(){
  if (!data) return;
  var list = visible();
  document.getElementById("maxDistVal").textContent = parseFloat(document.getElementById("maxDist").value).toFixed(1);
  document.getElementById("maxDistUnit").textContent = t("unitMly");
  document.getElementById("shownCount").textContent = list.length;
  renderMap(list); renderStats(list); renderDetail(list); renderCards(list);
}
function applyLang(next){
  lang = I18N[next] ? next : "en";
  localStorage.setItem("ara1477-lang", lang);
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1477 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){
    b.classList.toggle("on", b.getAttribute("data-lang") === lang);
  });
  render();
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ applyLang(b.getAttribute("data-lang")); });
});
document.getElementById("maxDist").addEventListener("input", render);
document.querySelectorAll("#sortPills [data-sort]").forEach(function(b){
  b.addEventListener("click", function(){
    sortMode = b.getAttribute("data-sort");
    document.querySelectorAll("#sortPills [data-sort]").forEach(function(x){ x.classList.toggle("on", x === b); });
    render();
  });
});
applyLang(lang);
document.getElementById("status").textContent = t("loading");
fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){
  data = d; document.getElementById("status").textContent = ""; render();
}).catch(function(){ document.getElementById("status").textContent = t("error"); });
</script>
</body>
</html>
`;
}
