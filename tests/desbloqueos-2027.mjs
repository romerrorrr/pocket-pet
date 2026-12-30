import assert from "node:assert/strict";
import { PECES, soltarPeces, esPezRegistrable, pecesConHistorial, pezPorId } from "../js/pesca.js";
import { PECES_2027, CATALOGO_2027 } from "../js/calendario2027.js";
import { estilosDisponibles, ESTILOS, NuestroCuarto, catalogo } from "../js/nuestroCuarto.js";
import { Tienda } from "../js/tienda.js";

const tiempo = f => new Date(f + "T00:00:00").getTime();
const hoy = tiempo("2026-12-28"), fin = tiempo("2027-12-01");
const ids = a => a.map(([id]) => id);
const fechaPez = PECES_2027.find(p => p.fecha === "2027-01-04");
const futuro = PECES_2027.find(p => p.fecha === "2027-10-11");
const sumas = () => PECES.filter(p => !p.mitico).reduce((s, p) => (s[p.lugar + p.rareza] = (s[p.lugar + p.rareza] || 0) + p.peso, s), {});
const mismasSumas = (a, b) => {
    for (const k in a) assert.ok(Math.abs(a[k] - b[k]) < 1e-6, k);
};

soltarPeces(hoy);
const inicial = PECES.map(p => p.id), pesos = sumas();
assert.ok(!PECES.includes(futuro));
assert.ok(!PECES.includes(fechaPez));
assert.ok(esPezRegistrable(futuro.id), "a save from debug mode must retain its catch");
assert.equal(pezPorId(futuro.id), futuro);
assert.equal(pecesConHistorial({ [futuro.id]: 2 }).filter(p => p.id === futuro.id).length, 1);
assert.ok(!pecesConHistorial({}).includes(futuro));
for (let i = 0; i < 3; i++) {
    soltarPeces(hoy, true);
    assert.ok(PECES.includes(futuro));
    mismasSumas(pesos, sumas());
    soltarPeces(hoy, false);
    assert.deepEqual(PECES.map(p => p.id), inicial);
    mismasSumas(pesos, sumas());
}
soltarPeces(tiempo("2027-01-04") - 1);
assert.ok(!PECES.includes(fechaPez));
soltarPeces(tiempo("2027-01-04"));
assert.ok(PECES.includes(fechaPez));
assert.equal(pecesConHistorial({ [fechaPez.id]: 1 }).filter(p => p.id === fechaPez.id).length, 1);
soltarPeces(fin);
assert.equal(PECES_2027.filter(p => PECES.includes(p)).length, 156);
mismasSumas(pesos, sumas());

const room = new NuestroCuarto;
assert.ok(ids(estilosDisponibles([], room, false, hoy)).includes("depto"));
assert.ok(ids(estilosDisponibles([], room, false, hoy)).includes("zhuhai"));
assert.ok(!ids(estilosDisponibles([], room, false, hoy)).includes("harbin"));
for (const c of CATALOGO_2027.filter(c => c.tipo === "cuarto")) {
    assert.ok(!ids(estilosDisponibles([], room, false, tiempo(c.fecha) - 1)).includes(c.id), c.id);
    assert.ok(ids(estilosDisponibles([], room, false, tiempo(c.fecha))).includes(c.id), c.id);
}
assert.equal(estilosDisponibles([], room, true, hoy).length, ESTILOS.length);
assert.ok(ids(estilosDisponibles(["harbin"], room, false, hoy)).includes("harbin"));
room.estilo.pared = "harbin";
room.guardados[0] = {piezas: [], estilo: {pared: "costura", piso: "depto", zocalo: "depto"}};
const restored = NuestroCuarto.desdeObjeto(room.aObjeto());
assert.equal(restored.estilo.pared, "harbin");
const seleccion = ids(estilosDisponibles([], restored, false, hoy));
assert.ok(seleccion.includes("harbin") && seleccion.includes("costura"));
assert.ok(!seleccion.includes("chengdu"));
const t = new Tienda(hoy);
assert.ok(!t.disponibles(hoy).some(c => c.id === "harbin"));
assert.ok(!catalogo({cuartos: t.cuartos()}).some(c => c.id.startsWith("x:harbin_")));
assert.ok(catalogo({cuartos: ["harbin"], todos: true}).todos);
console.log("PASS: date boundaries, three debug cycles, true catch history, existing and saved room styles, shop gates, rarity weights");
