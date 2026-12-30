import assert from "node:assert/strict";
// Teléfono sin espacio: el progreso nuevo tiene que quedar a salvo en la copia de seguridad.
const datos = new Map;
let lleno = false;
globalThis.localStorage = {
    get length() { return datos.size; },
    key: i => [ ...datos.keys() ][i] ?? null,
    getItem: k => datos.has(k) ? datos.get(k) : null,
    setItem: (k, v) => { if (lleno) throw new Error("QuotaExceededError"); datos.set(k, String(v)); },
    removeItem: k => datos.delete(k)
};
const storage = await import("../js/storage.js");
const cosa = {aObjeto: () => ({})}, mascota = n => ({aObjeto: () => ({nombre: n})});
const copia = async () => JSON.parse((await storage.armarBackup().text()).slice(26)).progreso.mascota.nombre;
const error = console.error, aviso = console.warn;
console.error = console.warn = () => {};
assert.equal(storage.guardar(mascota("antes"), cosa, cosa), true);
assert.equal(storage.progresoSinGuardar(), false);
lleno = true;
assert.equal(storage.guardar(mascota("nuevo"), cosa, cosa), false);
assert.equal(storage.progresoSinGuardar(), true);
assert.equal(await copia(), "nuevo");
lleno = false;
assert.equal(storage.guardar(mascota("final"), cosa, cosa), true);
assert.equal(storage.progresoSinGuardar(), false);
assert.equal(await copia(), "final");
console.error = error;
console.warn = aviso;

// Mapa: ningún lugar queda encima de otro, ni siquiera con las mismas coordenadas.
const { separarPuntos } = await import("../js/visorMapa.js");
const juntos = [ [100, 60], [100, 60], [103, 61], [104, 58], [200, 90], [2, 2] ].map(([x, y]) => ({x, y}));
const r = separarPuntos(juntos, 22, {w: 415, h: 195, borde: 9});
for (let i = 0; i < r.length; i++) for (let j = i + 1; j < r.length; j++) assert.ok(Math.hypot(r[i].x - r[j].x, r[i].y - r[j].y) > 21.5);
assert.deepEqual(r[4], {x: 200, y: 90}, "un lugar que está solo no se mueve");
assert.ok(r[5].x >= 9 && r[5].y >= 9);
console.log("PASS: aviso sin espacio con copia al día y lugares del mapa separados.");
