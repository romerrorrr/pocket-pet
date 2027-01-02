// Las estaciones de la radio: todas las notas existen y las voces de cada canción duran lo mismo.
import assert from "node:assert/strict";
globalThis.localStorage = { getItem: () => null, setItem: () => {}, removeItem: () => {} };
const { _duracionesDeVoces, estacionesParaJugar, melodiaDe } = await import("../js/musica.js");
const { notasDelJuego } = await import("../js/ritmo.js");

const voces = _duracionesDeVoces(), lista = estacionesParaJugar();
assert.equal(lista.length, 15);
for (const { id, nombre } of lista) {
    assert.deepEqual(voces[id].notasInvalidas, [], nombre);
    assert.equal(new Set(voces[id]).size, 1, `${nombre}: ${[ ...voces[id] ]}`);
    const m = melodiaDe(id);
    assert.ok(notasDelJuego(m.melodia, m.paso, .4).length > 25, `${nombre} en Radio Beats`);
}
for (const id of [ "eterno_kunpeng", "eterno_yuma", "eterno_yinyang", "eterno_fuzhu", "eterno_zhulong" ]) {
    assert.deepEqual(voces[id].notasInvalidas, []);
    assert.equal(new Set(voces[id]).size, 1, `${id}: ${[ ...voces[id] ]}`);
}
console.log("PASS: 15 estaciones con voces parejas, también en Radio Beats");
