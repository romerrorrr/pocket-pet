import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import vm from "node:vm";
import { PECES, elegirPez, pezPorId, esPezRegistrable, PROB_MITICO, ORDEN_LUGARES } from "../js/pesca.js";

const retired = ["buey_dorado", "hombre_caiman"];
const root = new URL("../", import.meta.url);
const read = f => readFileSync(new URL(f, root));
const sw = read("sw.js").toString();
const main = read("js/main.js").toString();
for (const id of retired) {
    assert.equal(pezPorId(id), null);
    assert.ok(esPezRegistrable(id), "Old catches must survive loading a saved game");
    assert.ok(!PECES.some(p => p.id === id), "Retired fish cannot appear in the catalogue");
    for (const asset of [`pesca/mitico_${id}.webp`, `pesca/pez_${id}.png`]) {
        assert.ok(!sw.includes(asset), "Retired art must not be precached");
        assert.ok(!existsSync(new URL(`assets/${asset}`, root)), "Retired art must be absent");
    }
}
assert.equal(esPezRegistrable("unknown-fish"), false);
assert.deepEqual(PECES.filter(p => p.mitico && !p.celestial).map(p => p.id), ["dragon_jade", "mohan", "qilin_lunar", "fenix_tinta", "madre_rio", "colibri_tormenta", "conejo_jade", "tejedora", "bixi"]);
for (const [lugar, ids] of Object.entries({lago: ["qilin_lunar","fenix_tinta"], rio: ["madre_rio","colibri_tormenta"], matcha: ["tejedora","bixi"]})) {
    for (const [i,id] of ids.entries()) {
        const rolls = [0, (i+1.5)/3];
        const p = elegirPez({lugar, momento:"dia", cana:"bambu"}, () => rolls.shift() ?? .99);
        assert.equal(p.id,id);
        assert.equal(p.monedas,1000);
        assert.equal(p.rareza,5);
        for (const asset of [`assets/pesca/pez_${id}.png`, `assets/pesca/mitico_${id}.webp`]) {
            const data = read(asset);
            if (asset.endsWith(".png")) assert.deepEqual([data.readUInt32BE(16),data.readUInt32BE(20)],[96,96]);
            else assert.ok(data.includes("ANIM") && data.includes("ANMF"));
            const hash = createHash("sha256").update(data).digest("hex").slice(0,12);
            assert.ok(sw.includes(`"./${asset}": "${hash}"`));
            assert.ok(sw.slice(sw.indexOf("const ARTE =")).includes("./"+asset));
        }
    }
}
assert.deepEqual(PECES.filter(p => p.celestial && !p.eterno).map(p => p.id), ["bai_suzhen", "hilo_rojo", "mariposas"]);
assert.equal(PROB_MITICO, 1/120);
for (const [lugar, mythical, celestial, hora] of [["lago", "dragon_jade", "bai_suzhen", "noche"], ["rio", "mohan", "hilo_rojo", "noche"], ["matcha", "conejo_jade", "mariposas", "atardecer"]]) {
    assert.equal(elegirPez({ lugar, momento: "dia", cana: "bambu" }, () => 0).id, mythical);
    assert.equal(elegirPez({ lugar, momento: hora, cana: "bambu" }, () => 0).id, celestial);
}
// Run the existing save loader in isolation to check that inventory/history
// survives a load, without needing a DOM or modifying actual user data.
const start = main.indexOf("function cargarPesca(datos)");
const end = main.indexOf("function diaDePesca()", start);
assert.ok(start >= 0 && end > start);
const sandbox = { PECES, ORDEN_LUGARES, esPezRegistrable, PECES_DE_PECERA: new Set(["koi"]), Date,
    datos: { libro: { buey_dorado: 2, hombre_caiman: 1, dragon_jade: 1, koi: 3, invalid: 5 },
        grande: { buey_dorado: 300, koi: 40 }, vistos: { buey_dorado: 1, hombre_caiman: 1 }, pecera: ["koi"] } };
vm.runInNewContext("let pescaReg;\n" + main.slice(start, end) + "\ncargarPesca(datos); globalThis.result = pescaReg;", sandbox);
assert.equal(sandbox.result.libro.buey_dorado, 2);
assert.equal(sandbox.result.libro.hombre_caiman, 1);
assert.equal(sandbox.result.libro.dragon_jade, 1);
assert.equal(sandbox.result.libro.koi, 3);
assert.equal(sandbox.result.libro.invalid, undefined);
assert.equal(sandbox.result.grande.buey_dorado, 300);
assert.equal(sandbox.result.vistos.hombre_caiman, 1);
for (const file of ["js/pesca.js", "js/main.js", "css/style.css"]) {
    const expected = createHash("sha256").update(read(file)).digest("hex").slice(0, 12);
    assert.ok(sw.includes(`"./${file}": "${expected}"`));
}
console.log("PASS: retired mythics hidden, old catches retained, remaining mythics and cache valid");

