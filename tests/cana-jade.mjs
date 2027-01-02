import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { CANAS, ORDEN_CANAS, elegirPez, probMitico, PROB_CELESTIAL, pezPorId } from "../js/pesca.js";
import { Tienda, porId } from "../js/tienda.js";

const now = new Date(2026, 11, 29, 23).getTime();
const store = new Tienda(now);
store.monedas = 3000;
assert.equal(porId("cana_jade").precio, 1800);
assert.equal(porId("cana_jade").tipo, "cana");
assert.equal(store.comprar("cana_oro", now), "ok");
const active = s => ORDEN_CANAS.filter(id => id === "bambu" || s.tiene(id)).at(-1);
assert.equal(active(store), "cana_oro");
assert.equal(store.comprar("cana_jade", now), "ok");
assert.equal(store.monedas, 0);
assert.equal(store.comprar("cana_jade", now), "ya-lo-tiene");
assert.equal(active(Tienda.desdeObjeto(store.aObjeto(), now)), "cana_jade");
const gold = CANAS.cana_oro, jade = CANAS.cana_jade;
for (const k of ["linea", "carrete", "suerte"]) assert.equal(jade[k], gold[k]);
assert.equal(probMitico(gold), (1 / 120) * 1.4);
assert.equal(probMitico(jade), (1 / 120) * (1.4 * 1.15));
const draw = (ctx, cana, ...rolls) => elegirPez({ ...ctx, cana }, () => rolls.shift() ?? .99);
for (const [lugar, id] of [["lago", "bai_suzhen"], ["rio", "hilo_rojo"]]) {
    const ctx = { lugar, momento: "dia", estacion: "invierno" };
    const mythRoll = probMitico(gold) * 1.075;
    assert.ok(!draw(ctx, "cana_oro", mythRoll, .5).mitico);
    assert.ok(draw(ctx, "cana_jade", mythRoll, .5).mitico);
    const celestial = pezPorId(id);
    for (const lluvia of [false, true]) {
        const c = { ...ctx, momento: "noche", lluvia };
        const goldRoll = (celestial.prob || PROB_CELESTIAL) * (lluvia ? 2 : 1) * 1.4;
        const inBonus = goldRoll * 1.075;
        assert.notEqual(draw(c, "cana_oro", inBonus, .5).id, id);
        assert.equal(draw(c, "cana_jade", inBonus, .5).id, id);
        assert.ok(!draw(c, "cana_jade", goldRoll * 1.16, .5).mitico);
        assert.equal(draw({ ...c, yaCelestial: p => p === id }, "cana_jade", 0).id, id);
        assert.notEqual(draw({ ...c, yaCelestial: p => p === id }, "cana_jade", goldRoll * .5, .5).id, id);
        assert.ok(!draw({ ...c, miticoEnPartida: true, sinMitico: true }, "cana_jade", 0).mitico);
    }
    for (const momento of ["amanecer", "dia", "atardecer", "noche"]) {
        const normal = { ...ctx, momento, yaCelestial: () => true, sinMitico: true };
        for (let i = 0; i < 1000; i++) {
            const roll = i / 1000;
            assert.equal(draw(normal, "cana_oro", roll).id, draw(normal, "cana_jade", roll).id);
        }
    }
}
const png = readFileSync(new URL("../assets/tienda/cana_jade.png", import.meta.url));
assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [32, 16]);
const sw = readFileSync(new URL("../sw.js", import.meta.url), "utf8");
assert.ok(sw.includes(`"./assets/tienda/cana_jade.png": "${createHash("sha256").update(png).digest("hex").slice(0,12)}"`));
assert.ok(sw.slice(sw.indexOf("const ARTE =")).includes("./assets/tienda/cana_jade.png"));
console.log("PASS: Jade purchase, save, auto-equip, +15% special bites only, gates and precache");
