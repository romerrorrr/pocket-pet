// Libro de peces como coleccion: agrupa las tarjetas por rareza, con titulo y contador por seccion.
// Solo reordena las tarjetas que ya pinta render.js (no cambia datos ni guardado).
const SECCIONES = [
  ["leyendas", "Legends", b => b.classList.contains("mitico") || b.classList.contains("leyenda")],
  ["r4", "Super rare", b => b.classList.contains("epico") || !!b.querySelector(":scope > .estrellas.r4")],
  ["r3", "Rare", b => !!b.querySelector(":scope > .estrellas.r3")],
  ["r2", "Uncommon", b => !!b.querySelector(":scope > .estrellas.r2")],
  ["r1", "Common", b => !!b.querySelector(":scope > .estrellas.r1")],
  ["r0", "Odds & ends", () => true]
];
const ordenLeyenda = b => b.classList.contains("eterno") ? -1 : b.classList.contains("celestial") ? 0 : b.classList.contains("mitico") ? 1 : 2;

function organizar(lista) {
  if (lista.dataset.coleccion) return;
  lista.dataset.coleccion = "1";
  const peces = [...lista.children].filter(b => b.classList.contains("libro-pez"));
  if (!peces.length) return;
  const grupos = SECCIONES.map(() => []);
  for (const b of peces) grupos[SECCIONES.findIndex(s => s[2](b))].push(b);
  grupos[0].sort((a, b) => ordenLeyenda(a) - ordenLeyenda(b));
  const frag = document.createDocumentFragment();
  grupos.forEach((g, i) => {
    if (!g.length) return;
    const [clave, nombre] = SECCIONES[i];
    const tengo = g.filter(b => !b.classList.contains("sin")).length;
    const h = document.createElement("div");
    h.className = "libro-seccion" + (tengo === g.length ? " completa" : "");
    h.dataset.tier = clave;
    h.innerHTML = `<span class="ls-nombre">${nombre}</span><span class="ls-barra"><span style="width:${Math.round(100 * tengo / g.length)}%"></span></span><span class="ls-cuenta">${tengo}/${g.length}</span>`;
    frag.append(h, ...g);
  });
  lista.append(frag);
  lista.classList.add("en-coleccion");
}

function revisar() {
  for (const l of document.querySelectorAll(".libro-lista[data-libro-pagina]:not([data-coleccion])")) {
    try { organizar(l); } catch (e) { console.warn("libroColeccion", e); }
  }
}

new MutationObserver(recs => {
  for (const r of recs) for (const n of r.addedNodes) {
    if (n.nodeType === 1 && (n.id === "libro-hoja" || (n.querySelector && n.querySelector(".libro-lista")))) { revisar(); return; }
  }
}).observe(document.body, { childList: true, subtree: true });
revisar();
