import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { MASCOTAS, CELDA_GESTO } from "../js/mascotas.js";
import { GESTOS, efectosGesto } from "../js/gestosMascota.js";
import { avanzar, vidaInicial } from "../js/vidaMascotas.js";

const raiz = new URL("../", import.meta.url), sw = readFileSync(new URL("sw.js", raiz), "utf8");
const medidas = f => { const b = readFileSync(new URL(f, raiz)); return [ b.readUInt32BE(16), b.readUInt32BE(20) ]; };
assert.deepEqual(Object.keys(GESTOS).sort(), Object.keys(MASCOTAS).sort());
for (const [ id, { w, pieles } ] of Object.entries(MASCOTAS)) {
    const G = GESTOS[id], propios = new Set, normales = new Set;
    let antes = G.en(0);
    for (let t = 0; t <= G.dur + 1e-9; t += 1 / 60) {
        const g = G.en(t);
        assert.ok(g.n != null || g.b != null, `${id}: sin cuadro en ${t}`);
        if (g.n != null) propios.add(g.n); else normales.add(g.b);
        assert.ok(g.alt >= 0 && g.alt < 40, `${id}: altura ${g.alt}`);
        assert.ok(g.dx >= -.01 && g.dx <= G.alcance + 1.01, `${id}: se corre ${g.dx}`);
        // Sin saltos bruscos de un cuadro a otro.
        assert.ok(Math.abs(g.alt - antes.alt) < 4 && Math.abs(g.dx - antes.dx) < 4, `${id}: salto en ${t.toFixed(2)}`);
        antes = g;
        const color = [], ctx = { set fillStyle(c) { color.push(c); }, fillRect(...n) { assert.ok(n.every(Number.isInteger), `${id}: píxel partido`); } };
        for (const capa of [ 0, 1 ]) efectosGesto(id, ctx, { x: 100, piso: 148, k: 1, t, alt: g.alt, lado: 1, dir: g.dir || 1, capa });
        assert.ok(color.every(c => /^#[0-9a-f]{6}$/.test(c)));
    }
    assert.ok(G.en(G.dur).alt < 1, `${id}: termina en el aire`);
    assert.ok(propios.size >= 3, `${id}: solo ${propios.size} cuadros propios`);
    for (const { id: piel } of pieles) {
        const f = `assets/mascotas/t_${id}_${piel}.png`;
        assert.ok(existsSync(new URL(f, raiz)), f);
        const [ ancho, alto ] = medidas(f);
        assert.equal(alto, 44);
        assert.ok(ancho / CELDA_GESTO > Math.max(...propios), `${f}: faltan cuadros`);
        assert.ok(sw.includes(`"./${f}": "`), `${f} no está en sw.js`);
        assert.ok(medidas(`assets/mascotas/p_${id}_${piel}.png`)[0] / w > Math.max(6, ...normales));
    }
    // En un cuarto apretado el gesto se acorta y nunca se sale del sitio libre.
    const libres = [ 150, 151, 152, 153, 154, 155, 156 ];
    const mundo = { libres, min: 47, max: 313, objetos: [], mesa: [ 82, 112, 140, 134 ], amigo: { x: 196, dir: 1 } };
    const p = vidaInicial(id, 153);
    p.ronda = [ "gesto" ];
    p.espera = 0;
    let vio = false;
    for (let i = 0; i < 400 && !(vio && !p.gesto); i++) {
        avanzar(p, 33, () => mundo, false, false, false);
        if (p.gesto) { vio = true; assert.ok(p.x >= 149 && p.x <= 157.1, `${id}: x ${p.x}`); }
    }
    assert.ok(vio && !p.gesto, id);
}
console.log("Gestos de todas las mascotas: cuadros, recorrido, partículas y espacio reducido OK");
