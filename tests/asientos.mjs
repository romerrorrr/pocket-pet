// Baozi, Mantou, sus cojines y la valija nunca tapan la mesa, la tele ni la canasta, en ningún cuarto.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";

globalThis.localStorage ??= { getItem: () => null, setItem() {}, removeItem() {} };
const { CUARTOS, asiento, lugarValija, rutaCuarto } = await import("../js/pieza.js");
const { PIEZA } = await import("../js/pieza_datos.js");
const { CUARTOS_DECO } = await import("../js/decoEspacios.js");
const { capasBase, figura, IDS } = await import("../js/personaje.js");

const CANALES = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 };
const ruta = n => new URL(`../assets/${n}`, import.meta.url), leidas = new Map();
// Píxeles pintados de un PNG de 8 bits sin entrelazar: [ x, y ].
function pintados(nombre) {
    if (leidas.has(nombre)) return leidas.get(nombre);
    const b = readFileSync(ruta(nombre)), datos = [];
    let w, h, tipo, trns = null;
    for (let p = 8; p < b.length;) {
        const n = b.readUInt32BE(p), id = b.toString("latin1", p + 4, p + 8), d = b.subarray(p + 8, p + 8 + n);
        if (id === "IHDR") { w = d.readUInt32BE(0); h = d.readUInt32BE(4); tipo = d[9]; assert.ok(d[8] === 8 && !d[12], `${nombre}: PNG no previsto`); }
        if (id === "tRNS") trns = d;
        if (id === "IDAT") datos.push(d);
        p += n + 12;
    }
    const c = CANALES[tipo], fila = w * c, z = inflateSync(Buffer.concat(datos)), a = new Uint8Array(fila * h), res = [];
    for (let y = 0; y < h; y++) {
        const f = z[y * (fila + 1)];
        for (let i = 0; i < fila; i++) {
            const izq = i >= c ? a[y * fila + i - c] : 0, arr = y ? a[(y - 1) * fila + i] : 0, dia = y && i >= c ? a[(y - 1) * fila + i - c] : 0;
            const pa = Math.abs(arr - dia), pb = Math.abs(izq - dia), pc = Math.abs(izq + arr - 2 * dia);
            const mas = [ 0, izq, arr, izq + arr >> 1, pa <= pb && pa <= pc ? izq : pb <= pc ? arr : dia ][f];
            a[y * fila + i] = z[y * (fila + 1) + 1 + i] + mas;
        }
        for (let x = 0; x < w; x++) {
            const k = y * fila + x * c;
            const alfa = c === 4 ? a[k + 3] : c === 2 ? a[k + 1] : tipo === 3 ? trns?.[a[k]] ?? 255 : 255;
            if (alfa > 100) res.push([ x, y ]);
        }
    }
    leidas.set(nombre, res);
    return res;
}
const puesto = (n, x, y) => new Set(pintados(n).map(([ i, j ]) => (y + j) * 1000 + x + i));
const comun = (a, b) => { let n = 0; for (const k of a) if (b.has(k)) n++; return n; };

const PIE = PIEZA.baozi[1] + 21;
for (const cuarto of CUARTOS_DECO) {
    const C = CUARTOS[cuarto], cajas = { ...PIEZA.objetos, ...C.objetos };
    const muebles = [ "mesita", "tele", "balde" ].map(o => [ o, puesto(rutaCuarto(`${o}.png`, cuarto), cajas[o][0], cajas[o][1]) ]);
    const valija = puesto("tienda/valija.png", lugarValija(cuarto), 114);
    for (const [ o, m ] of muebles) assert.equal(comun(valija, m), 0, `${cuarto}: la valija tapa ${o}`);
    for (const juntos of [ false, true ]) for (const quien of IDS) {
        const x = asiento(cuarto, quien, juntos), donde = `${cuarto}: ${quien}${juntos ? " con compañía" : ""}`;
        for (const pose of [ "sentado", "parado", "dormido" ]) {
            const cuerpo = puesto(capasBase("", "", pose, quien)[0].src, x - 48, PIE - figura(pose, quien).pies);
            for (const [ o, m ] of muebles) assert.equal(comun(cuerpo, m), 0, `${donde} (${pose}) tapa ${o}`);
            if (juntos) assert.ok(comun(cuerpo, valija) === 0, `${donde} (${pose}) tapa la valija`);
        }
        // El cojín mide 54 px como mucho; el que se copia para Mantou, 42, y cabe entero antes de la tele.
        const copiado = juntos && quien === "mantou" && !C.lados, medio = copiado ? 21 : 27;
        assert.ok(x - medio > cajas.mesita[2], `${donde}: el cojín tapa la mesa`);
        assert.ok(x + medio - 1 < cajas.tele[0], `${donde}: el cojín tapa la tele`);
    }
    const [ b, m ] = IDS.map(q => asiento(cuarto, q, true));
    assert.ok(m - b >= (C.lados ? 52 : 48), `${cuarto}: los cojines se enciman`);
    assert.ok(!C.cojin || C.lados, `${cuarto}: el cojín suelto necesita sus dos lados`);
    if (C.cojin) assert.ok(existsSync(ruta(rutaCuarto("cojin.png", cuarto))), `${cuarto}: falta cojin.png`);
}
console.log(`PASS: ${CUARTOS_DECO.length} cuartos con la mesa, la tele y la canasta a la vista`);
