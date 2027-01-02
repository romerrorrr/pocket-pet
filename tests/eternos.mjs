// Los peces eternos: más raros y mejores que los celestiales en todo, con sus archivos, su caña y su guardado.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { CANAS, PECES, PROB_CELESTIAL, PROB_ETERNO, elegirPez, notaDe, pistaDe } from "../js/pesca.js";
import { ETERNOS } from "../js/pescaEterna.js";
import { CUADROS_ETERNOS } from "../js/cuadrosEternos.js";
import { REVELA, ROMPE } from "../js/introEterna.js";
import { _duracionesDeVoces } from "../js/musica.js";
import { htmlLibroPeces, htmlDetallePez } from "../js/render.js";
import { porId } from "../js/tienda.js";
import { catalogo } from "../js/nuestroCuarto.js";

const leer = f => readFileSync(new URL(`../${f}`, import.meta.url));
const sw = leer("sw.js").toString(), eternos = PECES.filter(p => p.eterno), celestiales = PECES.filter(p => p.celestial && !p.eterno);
const enElCache = f => {
    assert.ok(sw.includes(`"./${f}": "${createHash("sha256").update(leer(f)).digest("hex").slice(0, 12)}"`), `${f} con su hash`);
    assert.ok(sw.slice(sw.indexOf("const ARTE =")).includes(`"./${f}"`), `${f} se instala`);
};
assert.deepEqual(eternos.map(p => [ p.id, p.lugar ]), [ [ "kunpeng", "lago" ], [ "yinyang", "lago" ], [ "fuzhu", "matcha" ], [ "zhulong", "matcha" ], [ "yuma", "rio" ] ]);
assert.deepEqual(Object.keys(ETERNOS).sort(), eternos.map(p => p.id).sort());
// Los Amantes Mariposa son un celestial, pero se hornean igual.
assert.deepEqual(Object.keys(CUADROS_ETERNOS).sort(), [ ...eternos.map(p => p.id), "mariposas" ].sort());
assert.ok(PROB_ETERNO < PROB_CELESTIAL / 2);
// dos eternos no comparten lugar y hora: si no, uno le taparía el turno al otro
const turnos = eternos.flatMap(p => p.cuando.hora.map(h => `${p.lugar} ${h}`));
assert.equal(new Set(turnos).size, turnos.length);
for (const p of eternos) {
    for (const c of celestiales) {
        assert.ok(p.puntos > c.puntos && p.monedas > c.monedas && p.fuerza > c.fuerza);
        assert.ok(PROB_ETERNO < (c.prob || PROB_CELESTIAL));
    }
    for (const momento of p.cuando.hora) {
        const ctx = { lugar: p.lugar, momento, cana: "bambu" };
        assert.equal(elegirPez(ctx, () => .9999).id, p.id);
        assert.notEqual(elegirPez(ctx, () => .99).id, p.id);
        // se puede volver a pescar, a su hora, nunca dos grandes en la misma salida
        assert.equal(elegirPez({ ...ctx, yaCelestial: id => id === p.id }, () => .9999).id, p.id);
        assert.notEqual(elegirPez({ ...ctx, yaCelestial: id => id === p.id }, () => .999).id, p.id);
        assert.notEqual(elegirPez({ ...ctx, momento: "dia" }, () => .9999).id, p.id);
        assert.notEqual(elegirPez({ ...ctx, miticoEnPartida: true }, () => .9999).id, p.id);
        // la caña eterna: la mitad más que la de jade, ni más ni menos, y sin tocar lo demás
        const jade = PROB_ETERNO * 1.4 * 1.15, sale = (cana, r) => elegirPez({ ...ctx, cana }, () => r).id === p.id;
        assert.ok(sale("cana_jade", 1 - jade * .99) && !sale("cana_jade", 1 - jade * 1.01));
        assert.ok(sale("cana_eterna", 1 - jade * 1.49) && !sale("cana_eterna", 1 - jade * 1.51));
    }
    assert.equal(notaDe(p.id), ETERNOS[p.id].leyenda);
    for (const f of [ `pez_${p.id}`, `celestial_${p.id}`, "eterno_sellado" ]) enElCache(`assets/pesca/${f}.png`);
    // cada cuadro de la secuencia cabe entero en su hoja
    const c = CUADROS_ETERNOS[p.id];
    assert.equal(c.r.length, c.salto + c.ciclo);
    for (let i = 0; i < c.hojas; i++) enElCache(`assets/pesca/epico_${p.id}_${i}.png`);
    assert.ok(!existsSync(new URL(`../assets/pesca/epico_${p.id}_${c.hojas}.png`, import.meta.url)));
    const lado = Array.from({ length: c.hojas }, (_, i) => leer(`assets/pesca/epico_${p.id}_${i}.png`)).map(b => [ b.readUInt32BE(16), b.readUInt32BE(20) ]);
    for (const [ h, x, y, w, al, ox, oy ] of c.r) assert.ok(x + w <= lado[h][0] && y + al <= lado[h][1] && ox + w <= c.w && oy + al <= c.h);
    // su rollo para Our Room: ya montado en seda, con todos los cuadros del mismo tamaño que el quieto
    const r = catalogo({ peces: [ p ] }).find(x => x.id === `p:${p.id}`), alto = f => [ leer(`assets/${f}`).readUInt32BE(16), leer(`assets/${f}`).readUInt32BE(20) ];
    for (const f of [ r.src, r.anim.src ]) enElCache(`assets/${f}`);
    assert.ok(!r.placa);
    assert.deepEqual(alto(r.anim.src), [ alto(r.src)[0] * r.anim.n, alto(r.src)[1] ]);
    const v = _duracionesDeVoces()[ETERNOS[p.id].musica];
    assert.equal(new Set(v).size, 1, `voces parejas: ${v}`);
    const q = { ...p, n: 0, pista: pistaDe(p) };
    assert.match(htmlLibroPeces([ q ]), /eterno_sellado/);
    assert.ok(!htmlDetallePez(q).includes(p.nombre), "el nombre se guarda hasta pescarlo");
    assert.match(htmlDetallePez({ ...q, n: 1 }), /Eternal/);
}
// la música vuelve a empezar justo en la revelación: paso 36, de un cuarto de segundo
assert.deepEqual([ ROMPE * 4, REVELA * 4 ], [ 24, 36 ]);
const cana = porId("cana_eterna");
assert.deepEqual([ cana.tipo, cana.precio ], [ "cana", 3000 ]);
for (const k of [ "linea", "carrete", "suerte", "suerteEspecial" ]) assert.equal(CANAS.cana_eterna[k], CANAS.cana_jade[k]);
enElCache("assets/tienda/cana_eterna.png");
console.log("PASS: los cinco eternos y su caña");
