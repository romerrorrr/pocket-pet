import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { CUARTOS_DECO, posicionDeco } from "../js/decoEspacios.js";
import { renderHeladera } from "../js/render.js";

// La nevera muestra pocos platos a la vez y ninguno pasa del borde del fondo (dibujo de 200 de ancho).
for (const total of [ 0, 1, 4, 5, 9, 40 ]) {
    const caja = { innerHTML: "", querySelector: () => ({}), querySelectorAll: () => [] };
    renderHeladera(caja, Array.from({ length: total }, (_, i) => ({ id: `c${i}`, arte: "x.png", nombre: `Food ${i}`, n: 2 })));
    const platos = [ ...caja.innerHTML.matchAll(/data-estante="(\d+)" (hidden)?\s*style="left:([\d.]+)%/g) ];
    assert.equal(platos.length, total);
    assert.equal(platos.filter(p => !p[2]).length, Math.min(4, total));
    assert.ok(platos.every(p => +p[3] * 2 >= 50 && +p[3] * 2 <= 150), "un plato se sale del fondo");
    assert.equal(caja.innerHTML.includes("data-pasa"), total > 4);
}

// Lo que va sobre la mesa baja se apoya en la tabla de la mesa de cada cuarto.
const alto = f => readFileSync(f).readUInt32BE(20);
const raiz = new URL("../assets/", import.meta.url);
for (const cuarto of CUARTOS_DECO) for (const id of [ "te", "cuadro", "locomotora" ]) {
    const f = [ `tienda/deco_${id}.png`, `amigos/deco_${id}.png`, `amigos/deco_${id}_baozi.png` ].map(a => new URL(a, raiz)).find(existsSync);
    assert.ok(f, id);
    const base = posicionDeco(cuarto, id)[1] + alto(f), mesa = { ceramica: 122, expreso: 116, observatorio: 117 }[cuarto] || 119;
    assert.ok(Math.abs(base - mesa) <= 1, `${cuarto} ${id}: base ${base}, mesa ${mesa}`);
}
console.log("Nevera por estantes y objetos apoyados en la mesa de los 36 cuartos OK");
