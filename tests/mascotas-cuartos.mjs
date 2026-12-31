// Cada cuarto tiene algo suyo con lo que juegan las mascotas, y cada mascota hace su rutina propia en todos.
import assert from "node:assert/strict";
import { CUARTOS_DECO } from "../js/decoEspacios.js";
import { HALLAZGOS, dibujarHallazgo, dibujarEfecto } from "../js/hallazgosMascota.js";
import { MASCOTAS } from "../js/mascotas.js";
import { avanzar, pasillo, perfiles, vidaInicial } from "../js/vidaMascotas.js";

globalThis.localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };
const { CUARTOS, asiento } = await import("../js/pieza.js");
const { PIEZA } = await import("../js/pieza_datos.js");

assert.deepEqual(Object.keys(HALLAZGOS).sort(), [ ...CUARTOS_DECO ].sort(), "each room needs its own find");
assert.equal(new Set(Object.values(HALLAZGOS).map(h => h.que)).size, CUARTOS_DECO.length, "two rooms share a find");
const pintados = [];
const ctx = { fillRect: (...a) => pintados.push(a) };
for (const [ id, h ] of Object.entries(HALLAZGOS)) {
    assert.ok([ "cae", "rueda", "flota", "camina" ].includes(h.como), id);
    for (const dib of [ h.dib, h.b ].filter(Boolean)) {
        assert.ok(dib.length <= 10 && dib[0].length <= 11, id + " size");
        for (const f of dib) {
            assert.equal(f.length, dib[0].length, id + " row width");
            for (const c of f) assert.ok(c === "." || /^#[0-9a-f]{6}$/.test(h.col[c]), id + " colour " + c);
        }
    }
    pintados.length = 0;
    dibujarHallazgo(ctx, id, { x: 100.4, h: 3.2 }, 147, [ 200, 180, 160 ]);
    assert.ok(pintados.length && pintados.every(a => a.every(Number.isInteger)), id + " whole pixels");
}

const perfilesPropios = Object.values(perfiles).map(p => p[4]);
assert.equal(new Set(perfilesPropios).size, Object.keys(MASCOTAS).length, "one distinct routine per pet");

const rutinas = {};
let sinSitio = 0, total = 0;
for (const cuarto of CUARTOS_DECO) for (const quien of [ "baozi", "mantou" ]) for (const juntos of [ false, true ]) {
    const otro = quien === "baozi" ? "mantou" : "baozi";
    const cajas = { ...PIEZA.objetos, ...CUARTOS[cuarto].objetos }, mesa = cajas.mesita;
    const objetos = [ "mesita", "tele", "heladera", "balde", "radio" ].map(id => ({ id, l: cajas[id][0], r: cajas[id][2], y: cajas[id][3] - 4, fijo: true }));
    const personas = [ asiento(cuarto, quien, juntos), ...juntos ? [ asiento(cuarto, otro, true) ] : [] ];
    for (const id of Object.keys(perfiles)) {
        const zona = pasillo(MASCOTAS[id].w, objetos, mesa, personas, [ 158, 306, 52 ]);
        const mundo = () => ({ ...zona, objetos, mesa, amigo: { x: personas[0], dir: 1 }, personas, calor: 150, percha: { x: 296, h: 76 }, como: HALLAZGOS[cuarto].como });
        for (const tipo of [ perfiles[id][4], perfiles[id][0], "hallazgo" ]) {
            const p = vidaInicial(id, zona.libres[0]);
            p.espera = 0;
            p.ronda = [ tipo ];
            let antes = p.x, hechos = null, efectos = 0, cosa = 0, propio = 0, pasos = 0, posado = false, senal = 0;
            for (; pasos < 400; pasos++) {
                avanzar(p, 50, mundo, false, false, false);
                hechos ??= p.accion.tipo;
                const nombre = `${cuarto} ${id} ${tipo}`;
                assert.ok(Math.abs(p.x - antes) < 7, nombre + " teleports");
                assert.ok(p.x >= 45 && p.x <= 315, nombre + " leaves the room");
                assert.ok(p.altura >= -20 && p.altura < 90, nombre + " height");
                antes = p.x;
                if (p.propio) {
                    propio++;
                    assert.ok(Number.isInteger(p.propio.n) && p.propio.n >= 0 && Number.isInteger(p.propio.rot), nombre + " frame");
                }
                for (const f of p.efectos || []) {
                    efectos++;
                    pintados.length = 0;
                    dibujarEfecto(ctx, f, 147);
                    assert.ok(pintados.length && pintados.every(a => a.every(Number.isInteger)), nombre + " effect " + f.t);
                }
                if (p.hallazgo) cosa++, assert.ok(p.hallazgo.h >= 0 && p.hallazgo.x > 20 && p.hallazgo.x < 340, nombre + " find");
                posado ||= p.posado;
                senal = Math.max(senal, p.senal);
                if (!p.accion) break;
            }
            assert.ok(pasos < 400, `${cuarto} ${id} ${tipo} never ends`);
            assert.ok(zona.libres.includes(p.x), `${cuarto} ${id} ${tipo} rests in a free spot`);
            total++;
            if (hechos !== tipo) { sinSitio++; assert.equal(hechos, "hallazgo"); (rutinas[id] ||= new Set).add(cuarto); }
            if (hechos === "hallazgo") assert.ok(cosa > 20, `${cuarto} ${id} find is visible`);
            if (hechos === "posarse") assert.ok(posado);
            if (hechos === "senal") assert.ok(senal > 3);
            if (hechos === "calentar" || hechos === "lavar") assert.ok(efectos > 30);
        }
    }
}
console.log(`${total} rutinas en ${CUARTOS_DECO.length} cuartos; sin sitio ${sinSitio}:`, Object.fromEntries(Object.entries(rutinas).map(([ k, v ]) => [ k, v.size ])));
for (const id of Object.keys(perfiles)) assert.ok(!rutinas[id], `${id} can't do its own routine in: ${[ ...rutinas[id] || [] ]}`);
console.log("36 hallazgos propios y rutinas distintas: dibujo, recorrido y descanso OK");
