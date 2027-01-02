import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { PECES, PECES_HD, LUGARES_PESCA, ORDEN_LUGARES, fondoPesca, elegirPez, pezDelDia, encargosDelDia, pezPorId, pistaDe, notaDe } from "../js/pesca.js";
import { ojosDeZhulong } from "../js/eternosMatcha.js";
import { PECES_MATCHA, NOTAS_MATCHA } from "../js/pecesMatcha.js";

const root = new URL("../", import.meta.url);
const sw = readFileSync(new URL("sw.js", root)).toString();
assert.deepEqual(ORDEN_LUGARES, ["lago", "matcha", "rio"]);

// Ningún id ni nombre se repite, ni con los peces retirados.
const ids = PECES.map(p => p.id);
assert.equal(new Set(ids).size, ids.length);
const nombres = PECES.filter(p => p.rareza).map(p => p.nombre);
assert.deepEqual(nombres.filter((n, i) => nombres.indexOf(n) !== i), []);
for (const id of Object.keys(NOTAS_MATCHA)) assert.ok(pezPorId(id), id);

// Tantos peces como en los otros lugares, rareza por rareza, y con la misma suerte.
const de = (lugar, r) => PECES.filter(p => p.lugar === lugar && !p.mitico && p.rareza === r);
const suma = l => l.reduce((n, p) => n + p.peso, 0);
const fijos = { 0: 6, 1: 56, 2: 46, 3: 31, 4: 20, 5: 9 };
for (let r = 0; r <= 5; r++) {
    assert.equal(de("matcha", r).length, fijos[r]);
    const otros = [suma(de("lago", r)), suma(de("rio", r))];
    const s = suma(de("matcha", r));
    assert.ok(s >= Math.min(...otros) * .95 && s <= Math.max(...otros) * 1.05, `rareza ${r}: ${s} contra ${otros}`);
}

// Cada pez y cada fondo tiene su dibujo, y se descarga con la app.
for (const p of PECES_MATCHA) {
    assert.ok(existsSync(new URL(`assets/pesca/pez_${p.id}.png`, root)), p.id);
    assert.ok(sw.includes(`"./assets/pesca/pez_${p.id}.png": "`), p.id);
    assert.ok(PECES_HD.has(p.id));
    assert.ok(pistaDe(p).startsWith("Matcha Lake"));
    assert.equal(notaDe(p.id), NOTAS_MATCHA[p.id] || "");
}
for (const l of ORDEN_LUGARES) for (const m of ["amanecer", "dia", "atardecer", "noche"]) {
    assert.ok(existsSync(new URL(`assets/${fondoPesca(l, m)}`, root)));
    assert.ok(sw.includes(`"./assets/${fondoPesca(l, m)}": "`));
}
assert.equal(LUGARES_PESCA.matcha.nombre, "Matcha Lake");

// Solo pican los de aquí, a cualquier hora y en cualquier estación; los especiales también son de aquí.
const vistos = new Set();
for (const momento of ["amanecer", "dia", "atardecer", "noche"]) for (const estacion of ["invierno", "primavera", "verano", "otono"]) for (const lluvia of [false, true]) {
    assert.equal(elegirPez({ lugar: "matcha", momento, estacion, lluvia, cana: "bambu", espera: {} }, () => 0).lugar, "matcha");
    for (let i = 0; i < 4000; i++) {
        const p = elegirPez({ lugar: "matcha", momento, estacion, lluvia, cana: "cana_eterna", sinMitico: true, espera: {} }, () => (i + .5) / 4000);
        assert.equal(p.lugar, "matcha");
        vistos.add(p.id);
    }
}
assert.equal(vistos.size, PECES_MATCHA.length);

for (let d = 1; d < 29; d++) {
    const fecha = `2027-02-${String(d).padStart(2, "0")}`;
    assert.equal(pezPorId(pezDelDia(fecha, "matcha")).lugar, "matcha");
    assert.equal(pezPorId(encargosDelDia(fecha, "matcha")[0].pez).lugar, "matcha");
}
// Sus especiales: tres míticos, un celestial y dos eternos, y los ojos de Zhulong cierran igual en el dibujo y en el cielo.
const especiales = PECES.filter(p => p.lugar === "matcha" && p.mitico);
assert.deepEqual([ especiales.filter(p => !p.celestial).length, especiales.filter(p => p.celestial && !p.eterno).length, especiales.filter(p => p.eterno).length ], [3, 1, 2]);
assert.deepEqual([3.5, 4.5, 5.6, 6.1, 7, 9, 12, 13.5, 18].map(s => Math.round(ojosDeZhulong(s))), [0, 1, 0, 1, 1, 1, 0, 1, 0]);
console.log("PASS: Matcha Lake, 162 fish and 6 finds, same odds as the other places");
