// Los dos peces eternos: más raros y mejores que los celestiales en todo, con sus archivos y su guardado.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { PECES, PROB_CELESTIAL, PROB_ETERNO, elegirPez, notaDe, pistaDe } from "../js/pesca.js";
import { ETERNOS } from "../js/pescaEterna.js";
import { htmlLibroPeces, htmlDetallePez } from "../js/render.js";

const leer = f => readFileSync(new URL(`../${f}`, import.meta.url));
const sw = leer("sw.js").toString(), eternos = PECES.filter(p => p.eterno), celestiales = PECES.filter(p => p.celestial && !p.eterno);
assert.deepEqual(eternos.map(p => [ p.id, p.lugar ]), [ [ "kunpeng", "lago" ], [ "sua", "rio" ] ]);
assert.ok(PROB_ETERNO < PROB_CELESTIAL / 2);
for (const p of eternos) {
    for (const c of celestiales) {
        assert.ok(p.puntos > c.puntos && p.monedas > c.monedas && p.fuerza > c.fuerza);
        assert.ok(PROB_ETERNO < (c.prob || PROB_CELESTIAL));
    }
    const momento = p.cuando.hora[0], ctx = { lugar: p.lugar, momento, cana: "bambu" };
    assert.equal(elegirPez(ctx, () => .9999).id, p.id);
    assert.notEqual(elegirPez(ctx, () => .99).id, p.id);
    // una sola vez en la vida, a su hora, y nunca dos grandes en la misma salida
    assert.notEqual(elegirPez({ ...ctx, yaCelestial: id => id === p.id }, () => .9999).id, p.id);
    assert.notEqual(elegirPez({ ...ctx, momento: "dia" }, () => .9999).id, p.id);
    assert.notEqual(elegirPez({ ...ctx, miticoEnPartida: true }, () => .9999).id, p.id);
    assert.equal(notaDe(p.id), ETERNOS[p.id].leyenda);
    for (const f of [ `pez_${p.id}.png`, `celestial_${p.id}.png`, `eterno_${p.id}.png`, "eterno_sellado.png" ]) {
        const datos = leer(`assets/pesca/${f}`);
        assert.ok(sw.includes(`"./assets/pesca/${f}": "${createHash("sha256").update(datos).digest("hex").slice(0, 12)}"`), f);
    }
    // la hoja trae 28 cuadros enteros: 7 por 4
    const hoja = leer(`assets/pesca/eterno_${p.id}.png`);
    assert.deepEqual([ hoja.readUInt32BE(16) % 7, hoja.readUInt32BE(20) % 4 ], [ 0, 0 ]);
    const q = { ...p, n: 0, pista: pistaDe(p) };
    assert.match(htmlLibroPeces([ q ]), /eterno_sellado/);
    assert.ok(!htmlDetallePez(q).includes(p.nombre), "el nombre se guarda hasta pescarlo");
    assert.match(htmlDetallePez({ ...q, n: 1 }), /Eternal/);
}
console.log("PASS: los dos eternos");
