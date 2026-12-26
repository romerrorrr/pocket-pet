// Abre la app con un cuarto puesto y captura todas las pantallas que cambian con él.
//   node herramientas/cuartos/capturas.cjs <id> [carpeta]     (carpeta: /tmp/cuarto-<id>)
// Necesita Playwright con Chromium. Luego: python3 herramientas/cuartos/hojas.py <id> [carpeta]
const fs = require("fs"), http = require("http"), path = require("path");
const { chromium } = require("playwright");

const RAIZ = path.resolve(__dirname, "../.."), id = process.argv[2];
if (!id) { console.error("Uso: node capturas.cjs <id> [carpeta]"); process.exit(2); }
const SALIDA = process.argv[3] || `/tmp/cuarto-${id}`;
const REFERENCIA = [ "cabana", "te", "cartagena" ].filter(c => c !== id);
const estado = JSON.parse(fs.readFileSync(path.join(__dirname, "estado-prueba.json"), "utf8"));
const TIPOS = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".webp": "image/webp", ".json": "application/json", ".webmanifest": "application/manifest+json", ".woff2": "font/woff2", ".mp3": "audio/mpeg" };
fs.mkdirSync(SALIDA, { recursive: true });
let fallas = 0;

const servidor = http.createServer((q, r) => {
    const f = path.join(RAIZ, decodeURIComponent(q.url.split("?")[0]));
    if (!f.startsWith(RAIZ + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { "content-type": TIPOS[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(r);
});

async function abrir(b, { hora, cuarto = id, quien = "baozi", decos = [] }) {
    const puerto = servidor.address().port;
    const c = await b.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 2, serviceWorkers: "block", isMobile: true, hasTouch: true, timezoneId: "Asia/Shanghai" });
    const p = await c.newPage(), falla = t => { fallas++; console.log("FALLA", t); };
    p.on("pageerror", e => falla(e.message));
    p.on("response", r => r.status() >= 400 && falla(`${r.status()} ${r.url()}`));
    await p.route(u => u.hostname !== "localhost", r => r.abort());
    await p.addInitScript(l => { for (const k in l) localStorage.setItem(k, l[k]); }, { ...estado, baozi_personaje: quien });
    await p.clock.install({ time: new Date(`2027-01-20T${String(hora).padStart(2, "0")}:10:00+08:00`) });
    await p.goto(`http://localhost:${puerto}/index.html`);
    await p.waitForFunction(() => window.__mochi && __mochi.tienda && __mochi.tienda() && __mochi.mascota());
    await p.waitForTimeout(1500);
    await p.addStyleTag({ content: ".globo-baozi { display: none !important }" });
    await p.evaluate(({ cuarto, decos, quien }) => {
        const M = __mochi, t = M.tienda(), m = M.mascota();
        for (const k in m.stats || {}) m.stats[k] = k === "aburrimiento" ? 0 : 100;
        t.monedas = 2400;
        t.todoDesbloqueado = true;
        for (const d of [ cuarto, ...decos ]) t.compradas.add(d);
        for (const d of decos) t.guardarDeco(d, true, cuarto);
        t.ponerCuarto(cuarto);
        document.documentElement.dataset.cuarto = cuarto;
        M.sinVisita();
        M.personaje(quien);
    }, { cuarto, decos, quien });
    // El aviso de pasos puede tardar unos segundos en salir.
    for (let i = 0; i < (hora >= 17 ? 9 : 3); i++) {
        const no = p.getByText("Not now", { exact: true });
        if (await no.isVisible().catch(() => false)) await no.click();
        await p.waitForTimeout(500);
    }
    return p;
}

const tocar = (p, s) => p.evaluate(s => document.querySelector(s).click(), s);
const tomas = {
    amanecer: b => abrir(b, { hora: 6, quien: "mantou" }),
    dia: b => abrir(b, { hora: 14 }),
    atardecer: b => abrir(b, { hora: 18 }),
    noche: b => abrir(b, { hora: 22, quien: "mantou" }),
    decoraciones: b => abrir(b, { hora: 14, quien: "mantou", decos: [ "kumquat", "estufa", "poster", "telescopio", "luces" ] }),
    balcon_dia: async b => { const p = await abrir(b, { hora: 14 }); await tocar(p, "#obj-ventana"); return p; },
    balcon_noche: async b => { const p = await abrir(b, { hora: 22 }); await tocar(p, "#obj-ventana"); return p; },
    visita_dia: async b => { const p = await abrir(b, { hora: 14 }); await p.evaluate(() => __mochi.visita("usagi")); await p.waitForTimeout(1500); await tocar(p, "#obj-ventana"); return p; },
    visita_noche: async b => { const p = await abrir(b, { hora: 22 }); await p.evaluate(() => __mochi.visita("usagi")); await p.waitForTimeout(1500); await tocar(p, "#obj-ventana"); return p; },
    nevera: async b => { const p = await abrir(b, { hora: 14 }); await tocar(p, "#obj-heladera"); return p; },
    juegos: async b => { const p = await abrir(b, { hora: 14 }); await tocar(p, "#obj-tele"); return p; },
    tienda: async b => { const p = await abrir(b, { hora: 14, cuarto: "depto" }); await p.evaluate(q => __mochi.previa(q), id); return p; },
    our_room: async b => {
        const p = await abrir(b, { hora: 14 });
        await p.evaluate(async q => {
            const { catalogo } = await import("/js/nuestroCuarto.js");
            const textura = (k, alto) => `<div style="height:${alto}px;background:url(/assets/cuarto2/${k}_${q}.png);zoom:2;image-rendering:pixelated"></div>`;
            document.body.innerHTML = `<div style="background:#889;height:100vh;overflow:hidden">${textura("pared", 40)}${textura("zocalo", 26)}${textura("piso", 28)}${catalogo({ cuartos: [ q ] }).filter(x => x.id.includes(q)).map(x => `<img src="/assets/${x.src}" style="zoom:1.5;image-rendering:pixelated;margin:3px">`).join("")}</div>`;
        }, id);
        return p;
    },
    ...Object.fromEntries(REFERENCIA.map(c => [ `ref_${c}`, b => abrir(b, { hora: 14, cuarto: c }) ]))
};

servidor.listen(0, async () => {
    const b = await chromium.launch(), cola = Object.entries(tomas);
    const trabajar = async () => {
        for (let t; (t = cola.shift());) {
            try {
                const p = await t[1](b);
                await p.waitForTimeout(2200);
                await p.screenshot({ path: path.join(SALIDA, `${t[0]}.png`) });
                await p.context().close();
            } catch (e) { fallas++; console.log("FALLA", t[0], e.message.split("\n")[0]); }
        }
    };
    await Promise.all([ 1, 2, 3, 4 ].map(trabajar));
    await b.close();
    servidor.close();
    console.log(`${Object.keys(tomas).length} capturas en ${SALIDA}, ${fallas} fallas`);
    process.exit(fallas ? 1 : 0);
});
