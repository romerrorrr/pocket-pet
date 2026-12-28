// Mide, en píxeles pintados, qué decoraciones se enciman entre ellas, con los dos personajes o con los objetos del cuarto.
//   node herramientas/cuartos/choques.cjs            resumen
//   node herramientas/cuartos/choques.cjs --escribir actualiza js/choquesDeco.js, los pares que se turnan en cada cuarto
//   node herramientas/cuartos/choques.cjs --json     todas las medidas en JSON
const fs = require("fs"), http = require("http"), path = require("path");
const { chromium } = require("playwright");
const RAIZ = path.join(__dirname, "../..");
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".json": "application/json" };

// Un par con menos píxeles en común apenas se roza.
const MINIMO = 6, TOLERA = 12;

const medir = async () => {
    const [ P, D, C, F ] = await Promise.all([ import("/js/pieza.js"), import("/js/decoEspacios.js"), import("/js/pieza_datos.js"), import("/js/personaje.js") ]);
    const W = 360, H = 160, guardadas = new Map(), fotos = new Map();
    const foto = src => {
        if (!fotos.has(src)) fotos.set(src, new Promise(r => { const i = new Image; i.onload = () => r(i); i.onerror = () => r(null); i.src = `/assets/${src}`; }));
        return fotos.get(src);
    };
    const lienzo = Object.assign(document.createElement("canvas"), { width: W, height: H }), x = lienzo.getContext("2d", { willReadFrequently: true });
    const pintar = fn => {
        x.clearRect(0, 0, W, H);
        fn();
        const a = x.getImageData(0, 0, W, H).data, s = [];
        for (let k = 0; k < W * H; k++) if (a[k * 4 + 3] > 100) s.push(k);
        return new Set(s);
    };
    const deDeco = async (id, m) => {
        const clave = [ id, ...m.lugar ].join();
        if (!guardadas.has(clave)) {
            const quieta = await foto(m.src), anim = m.anim && await foto(m.anim);
            guardadas.set(clave, pintar(() => {
                if (anim) for (let k = 0; k < m.cuadros; k++) { const w = anim.naturalWidth / m.cuadros; x.drawImage(anim, k * w, 0, w, anim.naturalHeight, m.lugar[0] - 1, m.lugar[1] - 1, w, anim.naturalHeight); }
                else if (quieta) x.drawImage(quieta, ...m.lugar);
            }));
        }
        return guardadas.get(clave);
    };
    const comun = (a, b) => { let n = 0; const [ p, q ] = a.size < b.size ? [ a, b ] : [ b, a ]; for (const k of p) if (q.has(k)) n++; return n; };
    const cuerpos = {};
    for (const q of [ "baozi", "mantou" ]) for (const pose of [ "sentado", "parado" ])
        cuerpos[q + pose] = await foto(F.capas("ojo_base_energia_alta.png", "boca_base_feliz.png", pose, q)[0].src);
    const res = {};
    for (const [ nombre, cuarto, repisa ] of [ ...D.CUARTOS_DECO.map(c => [ c, c, false ]), [ "recuerdos", "depto", true ] ]) {
        D.ponerRecuerdos(repisa);
        const ids = P.TODAS_LAS_DECOS(), m = Object.fromEntries(ids.map(id => [ id, P.medidasDeco(id, cuarto, repisa) ]));
        const una = m[ids[0]], lados = una.lados, bx = C.PIEZA.baozi[0], pie = C.PIEZA.baozi[1] + 21;
        const pone = (q, cx) => { for (const pose of [ "sentado", "parado" ]) x.drawImage(cuerpos[q + pose], cx - 48, pie - F.figura(pose, q).pies); };
        const personajes = {
            principal: pintar(() => { for (const q of [ "baozi", "mantou" ]) pone(q, lados ? lados[q] : bx); }),
            otro: pintar(() => { for (const q of [ "baozi", "mantou" ]) pone(q, lados ? lados[q] : bx + 58); })
        };
        const objetos = {};
        if (repisa) { const i = await foto("pieza/repisa_recuerdos.png"); objetos.recuerdos = pintar(() => x.drawImage(i, 212, 14)); }
        for (const [ o, c ] of Object.entries(una.objetos)) {
            const s = o === "cartel" && ![ "ceramica", "expreso", "observatorio" ].includes(cuarto) ? "pieza/cartel.png" : P.rutaCuarto(`${o}.png`, cuarto);
            const i = await foto(s);
            if (i) objetos[o] = pintar(() => x.drawImage(i, c[0], c[1]));
        }
        const r = res[nombre] = { deco: [], personaje: [], objeto: [] }, s = {};
        for (const id of ids) s[id] = await deDeco(id, m[id]);
        ids.forEach((a, i) => {
            for (const b of ids.slice(i + 1)) { const n = comun(s[a], s[b]); if (n) r.deco.push([ a, b, n, Math.min(s[a].size, s[b].size), D.compartenEspacio(cuarto, a, b) ]); }
            for (const [ q, p ] of Object.entries(personajes)) { const n = comun(s[a], p); if (n) r.personaje.push([ a, q, n, s[a].size, m[a].lugar ]); }
            for (const [ o, p ] of Object.entries(objetos)) { const n = comun(s[a], p); if (n) r.objeto.push([ a, o, n, s[a].size, p.size ]); }
        });
    }
    D.ponerRecuerdos(false);
    return { res, ids: P.TODAS_LAS_DECOS() };
};

(async () => {
    const s = http.createServer((q, r) => {
        const u = decodeURIComponent(q.url.split("?")[0]);
        if (u === "/vacia") { r.writeHead(200, { "content-type": "text/html" }); return r.end("<!doctype html>"); }
        const f = path.join(RAIZ, u);
        if (!f.startsWith(RAIZ) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end(); }
        r.writeHead(200, { "content-type": TIPOS[path.extname(f)] || "application/octet-stream" });
        fs.createReadStream(f).pipe(r);
    });
    await new Promise(r => s.listen(0, r));
    const b = await chromium.launch(), p = await b.newPage();
    let res, ids;
    try { await p.goto(`http://localhost:${s.address().port}/vacia`); ({ res, ids } = await p.evaluate(medir)); } finally { await b.close(); s.close(); }
    if (process.argv.includes("--json")) return console.log(JSON.stringify(res));

    const { sitio } = await import(path.join(RAIZ, "js/decoEspacios.js"));
    const pares = r => r.deco.filter(([ a, b, n ]) => n >= MINIMO && !(sitio(a) && sitio(a) === sitio(b))).map(([ a, b ]) => `${a}|${b}`);
    const cuartos = Object.keys(res).filter(c => c !== "recuerdos"), P = Object.fromEntries(Object.keys(res).map(c => [ c, pares(res[c]) ]));
    // Lo que pasa en casi todos los cuartos se escribe una sola vez.
    const todos = P.depto.filter(p => cuartos.filter(c => P[c].includes(p)).length > cuartos.length * .75);
    const agrupar = l => { const o = {}; for (const p of l) { const [ a, b ] = p.split("|"); (o[a] ??= []).push(b); } return o; };
    const datos = { todos: agrupar(todos) };
    for (const c of cuartos) { const l = P[c].filter(p => !todos.includes(p)); if (l.length) datos[c] = agrupar(l); }
    datos.recuerdos = agrupar(P.recuerdos.filter(p => !P.depto.includes(p)));
    if (process.argv.includes("--escribir")) {
        const grupo = o => `{\n${Object.entries(o).map(([ a, l ]) => `        ${a}: ${JSON.stringify(l)}`).join(",\n")}\n    }`;
        fs.writeFileSync(path.join(RAIZ, "js/choquesDeco.js"), `// Lo escribe herramientas/cuartos/choques.cjs --escribir: decoraciones que se enciman, medidas en píxeles pintados.\n// "todos" vale en cualquier cuarto (pasa en casi todos); "recuerdos", cuando está la repisa de recuerdos.\nexport const CHOQUES = {\n${Object.entries(datos).map(([ c, o ]) => `    ${c}: ${grupo(o)}`).join(",\n")}\n};\n\n// Las que ya se midieron.\nexport const MEDIDAS = ${JSON.stringify(ids)};\n`);
    }
    // Nada puede quedar detrás de los personajes ni tapar la pantalla o el reloj.
    let malas = 0;
    for (const c in res) for (const [ a, q, n ] of [ ...res[c].personaje, ...res[c].objeto.filter(o => [ "reloj", "calendario", "camara", "recuerdos", "radio" ].includes(o[1])) ]) if (n > TOLERA) { malas++; console.log(`${c}: ${a} choca con ${q} (${n} px)`); }
    console.log(malas ? `MAL: ${malas} choques` : `BIEN: ${ids.length} decoraciones en ${cuartos.length} cuartos; ${todos.length} pares medidos se turnan en casi todos`);
    process.exitCode = malas ? 1 : 0;
})();
