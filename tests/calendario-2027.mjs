// El calendario de 2027: tres de cada cosa por semana, con sus archivos, y nada sale antes de tiempo.
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { Tienda, CATALOGO } from "../js/tienda.js";
import { PECES, soltarPeces } from "../js/pesca.js";
import { compartenEspacio } from "../js/decoEspacios.js";
import { SEMANAS_2027, PECES_2027, CATALOGO_2027, DECOS_2027, ANIM_2027, ZONA_2027, TRAS_EL_PIE_2027 } from "../js/calendario2027.js";

const hay = f => assert.ok(existsSync(new URL(`../assets/${f}`, import.meta.url)), f);
const lunes = f => new Date(`${f}T00:00:00`).getTime();
const cuartos = CATALOGO_2027.filter(c => c.tipo === "cuarto");

assert.equal(SEMANAS_2027.length, 52);
// Siete sets chinos salieron juntos el día que se publicaron; los demás, uno por lunes y sin saltarse ninguno.
const YA = "2026-12-28", DE_SETS = 52 * 3, fechas = [ ...new Set(SEMANAS_2027.map(s => s.fecha)) ].sort();
assert.equal(SEMANAS_2027.filter(s => s.fecha === YA).length, 7);
assert.deepEqual(cuartos.filter(c => c.fecha === YA).map(c => c.id), [ "suzhou", "xian", "zhuhai", "shanghai" ]);
assert.equal(fechas.length, 46);
for (let i = 1; i < fechas.length; i++) assert.equal(Math.round((lunes(fechas[i]) - lunes(fechas[i - 1])) / 864e5), 7, fechas[i]);
for (const fecha of fechas) {
    const n = fecha === YA ? 21 : 3;
    assert.equal(new Date(lunes(fecha)).getDay(), 1, `${fecha} no es lunes`);
    const de = tipo => CATALOGO_2027.filter(c => c.fecha === fecha && c.tipo === tipo).length;
    assert.deepEqual([ de("accesorio"), de("decoracion"), PECES_2027.slice(0, DE_SETS).filter(p => p.fecha === fecha).length ], [ n, n, n ], fecha);
    // Una hora antes no se ve nada; ese día sale todo como novedad de la semana.
    const t = new Tienda(lunes("2026-12-01")), antes = t.disponibles(lunes(fecha) - 36e5), nuevas = t.deEstaSemana(lunes(fecha) + 36e5);
    for (const c of CATALOGO_2027.filter(c => c.fecha === fecha)) {
        assert.ok(!antes.some(a => a.id === c.id), `${c.id} sale antes`);
        assert.ok(nuevas.some(a => a.id === c.id), `${c.id} no sale el ${fecha}`);
    }
}
const porMes = {};
for (const c of cuartos) (porMes[c.fecha.slice(0, 7)] ??= []).push(c.id);
assert.equal(cuartos.length, 24);
for (const m of [ "01", "02", "03", "04", "05", "06", "07", "08", "09", "10" ]) assert.ok(porMes[`2027-${m}`]?.length >= 1, m);

const ids = CATALOGO.map(c => c.id), peces = [ ...PECES, ...PECES_2027.filter(p => !PECES.includes(p)) ];
assert.equal(new Set(ids).size, ids.length, "ids repetidos en la tienda");
assert.equal(new Set(peces.map(p => p.id)).size, peces.length, "ids repetidos en los peces");
for (const p of PECES_2027) assert.ok(!peces.some(q => q !== p && q.nombre === p.nombre), `nombre repetido: ${p.nombre}`);
for (const id of [ ...CATALOGO_2027.map(c => c.id), ...PECES_2027.map(p => p.id) ]) assert.match(id, /^[a-z_]{1,24}$/);

for (const c of CATALOGO_2027) hay(c.arte);
for (const p of PECES_2027) { hay(`pesca/pez_${p.id}.png`); assert.ok(p.rareza >= 1 && p.rareza <= 5 && !p.mitico); }
for (const id of Object.keys(ANIM_2027)) hay(`tienda/anim_${id}.png`);
for (const [id, zona] of Object.entries(ZONA_2027)) {
    hay(`tienda/acc_${id}_mantou.png`);
    if (zona === "cuerpo") { hay(`tienda/acc_${id}_sentado.png`); hay(`tienda/acc_${id}_mantou_sentado.png`); }
}
for (const id of TRAS_EL_PIE_2027) hay(`tienda/acc_${id}_sentado.png`);

// Dos decoraciones del mismo espacio se turnan; de distinto espacio conviven.
assert.ok(compartenEspacio("te", "muneco_nieve", "buzon_rojo") && compartenEspacio("te", "buzon_rojo", "muneco_nieve"));
assert.ok(compartenEspacio("te", "carrito_flores", "muneco_nieve"));
assert.ok(!compartenEspacio("te", "muneco_nieve", "trineo"));
for (const [id, [x, y]] of Object.entries(DECOS_2027)) assert.ok(x >= 30 && y >= 0 && x < 330, id);

// Los sets chinos pican en West Lake, nunca en el Magdalena.
const CHINOS = [ "Lunar New Year", "Paper lanterns", "Longjing harvest", "Wuzhen canals", "Dragon boats", "Qixi", "Qipao atelier", "Suzhou gardens", "Mid-Autumn moon", "Xi'an and the clay army", "A night in Tang Chang'an", "Luoyang peonies", "Liuyang fireworks", "Urumqi bazaar", "Snow on the Tianshan", "Chaoshan kungfu tea", "Zhuhai seaside", "Shanghai jazz", "Chengdu teahouse", "Harbin ice festival" ];
SEMANAS_2027.forEach(({ tema }, i) => {
    if (CHINOS.includes(tema)) for (const p of PECES_2027.slice(i * 3, i * 3 + 3)) assert.equal(p.lugar, "lago", `${p.nombre} (${tema})`);
});
// Al final van los colombianos que ocupan el lugar que dejaron en el Magdalena: la misma cantidad, con las mismas rarezas.
const extras = PECES_2027.slice(DE_SETS);
assert.equal(extras.length, 21);
assert.ok(extras.every(p => p.lugar === "rio" && fechas.includes(p.fecha)));
assert.deepEqual([ 1, 2, 3, 4, 5 ].map(r => extras.filter(p => p.rareza === r).length), [ 4, 4, 5, 4, 4 ]);
assert.ok(CHINOS.every(t => SEMANAS_2027.some(s => s.tema === t)));

// Los peces entran en su semana y cada rareza conserva su probabilidad.
const suma = () => PECES.filter(p => !p.mitico).reduce((s, p) => (s[p.lugar + p.rareza] = (s[p.lugar + p.rareza] || 0) + p.peso, s), {});
assert.equal(PECES_2027.filter(p => p.fecha === YA && PECES.includes(p)).length, 32);
const total = PECES.length, antes = suma(), afuera = PECES_2027.filter(p => !PECES.includes(p)).length;
if (Date.now() < lunes("2027-01-04")) assert.equal(afuera, 145);
assert.equal(soltarPeces(0), 0);
soltarPeces(lunes("2027-12-01"));
assert.equal(PECES.length, total + afuera);
const despues = suma();
for (const k in antes) assert.ok(Math.abs(antes[k] - despues[k]) < 1e-6, k);
console.log(`PASS: 52 sets, ${CATALOGO_2027.length} cosas de tienda, ${PECES_2027.length} peces y ${cuartos.length} cuartos`);
