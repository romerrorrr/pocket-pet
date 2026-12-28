// The Christmas switch in Settings wins over the calendar, on any date.
import assert from "node:assert/strict";
const guardado = new Map();
globalThis.localStorage = { getItem: k => guardado.get(k) ?? null, setItem: (k, v) => guardado.set(k, String(v)), removeItem: k => guardado.delete(k) };
const F = await import("../js/fiestas.js");
const { estacionesDeTemporada, ponerEstacionDeTemporada } = await import("../js/musica.js");
const { temporadaRestaurante } = await import("../js/restaurante.js");

const nochebuena = new Date(2026, 11, 24, 20), hoy = new Date(2026, 11, 28, 20), julio = new Date(2027, 6, 10, 20), finDeAnio = new Date(2026, 11, 31, 23);
const radios = f => estacionesDeTemporada(f).map(e => e.id);

// Untouched: the calendar decides, as before.
assert.equal(F.esTemporadaNavidad(hoy), true);
assert.equal(F.esTemporadaNavidad(julio), false);
assert.equal(F.diaDeNovena(nochebuena), 9);
assert.ok(F.esNevadaNavidena(nochebuena) && F.esNocheDeSanta(nochebuena) && F.esDiaDeGorro(nochebuena));

F.ponerNavidad(false);
for (const f of [ nochebuena, hoy ]) {
    const e = F.estadoFiestas(f);
    assert.ok(!e.navidad && !e.nevada && !e.alumbrados && !e.santa);
    assert.equal(F.diaDeNovena(f), null);
    assert.equal(F.nocheDeNovena(f), null);
    assert.equal(F.esDiaDeGorro(f), false);
    assert.ok(!radios(f).includes("radio_paz") && !radios(f).includes("radio_aguinaldo"));
}
assert.notEqual(temporadaRestaurante(nochebuena).nombre, "Christmas table");
// New Year's is not Christmas: it stays.
assert.equal(F.esNocheDeFuegos(finDeAnio), true);
assert.ok(radios(finDeAnio).includes("radio_porro"));

F.ponerNavidad(true);
assert.ok(F.estadoFiestas(julio).navidad && F.estadoFiestas(julio).alumbrados);
assert.ok(radios(julio).includes("radio_paz"));
assert.equal(ponerEstacionDeTemporada(julio), null);
assert.equal(temporadaRestaurante(nochebuena).nombre, "Christmas table");
console.log("PASS: Christmas can be turned on and off on any date");
