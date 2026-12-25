export const ANCHO_FOTO = 176;

export const ALTO_FOTO = 132;

export const PALETA_LENTE = [ [ 22, 20, 22 ], [ 62, 56, 58 ], [ 110, 100, 100 ], [ 172, 160, 156 ], [ 226, 214, 204 ], [ 244, 238, 226 ] ];

const BAYER4 = [ 0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5 ].map(v => v / 16 - .5 + 1 / 32);

export function recorte43(w, h) {
    const objetivo = 4 / 3;
    if (w / h > objetivo) {
        const cw = Math.round(h * objetivo);
        return {
            sx: Math.round((w - cw) / 2),
            sy: 0,
            sw: cw,
            sh: h
        };
    }
    const ch = Math.round(w / objetivo);
    return {
        sx: 0,
        sy: Math.round((h - ch) / 2),
        sw: w,
        sh: ch
    };
}

export function medirNiveles(datos) {
    const hist = new Uint32Array(256);
    const d = datos.data;
    for (let i = 0; i < d.length; i += 4) hist[d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29 >> 8]++;
    const total = d.length / 4;
    let acum = 0;
    let lo = 0;
    let hi = 255;
    for (let v = 0; v < 256; v++) {
        acum += hist[v];
        if (acum >= total * .03) {
            lo = v;
            break;
        }
    }
    acum = 0;
    for (let v = 255; v >= 0; v--) {
        acum += hist[v];
        if (acum >= total * .03) {
            hi = v;
            break;
        }
    }
    if (hi - lo < 24) hi = Math.min(255, lo + 24);
    return {
        lo: lo,
        hi: hi
    };
}

export function tramar(datos, niveles, paleta = PALETA_LENTE) {
    const {width: w, data: d} = datos;
    const n = paleta.length - 1;
    const rango = Math.max(1, niveles.hi - niveles.lo);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
        const x = p % w;
        const y = p / w | 0;
        let l = (d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29 >> 8) - niveles.lo;
        l = l / rango;
        if (l < 0) l = 0; else if (l > 1) l = 1;
        let k = Math.floor(l * n + .5 + BAYER4[(y & 3) * 4 + (x & 3)]);
        if (k < 0) k = 0; else if (k > n) k = n;
        const c = paleta[k];
        d[i] = c[0];
        d[i + 1] = c[1];
        d[i + 2] = c[2];
        d[i + 3] = 255;
    }
    return datos;
}

const PALETA_COLOR = [ [ 22, 20, 22 ], [ 62, 56, 58 ], [ 120, 110, 108 ], [ 196, 186, 178 ], [ 244, 238, 226 ], [ 122, 48, 52 ], [ 214, 86, 94 ], [ 240, 164, 152 ], [ 196, 124, 92 ], [ 120, 76, 56 ], [ 232, 196, 110 ], [ 96, 140, 72 ], [ 52, 88, 62 ], [ 84, 132, 180 ], [ 44, 60, 108 ], [ 164, 198, 222 ] ];

export const FILTROS_PIXEL = {
    pixel: {
        paleta: PALETA_LENTE
    },
    bn: {
        paleta: [ [ 16, 16, 18 ], [ 70, 70, 74 ], [ 128, 128, 132 ], [ 188, 188, 190 ], [ 248, 248, 246 ] ]
    },
    sepia: {
        paleta: [ [ 34, 22, 16 ], [ 88, 58, 38 ], [ 146, 104, 68 ], [ 204, 166, 118 ], [ 246, 226, 188 ] ]
    },
    vintage: {
        paleta: [ [ 58, 42, 54 ], [ 118, 88, 94 ], [ 178, 142, 124 ], [ 226, 200, 166 ], [ 246, 234, 208 ] ],
        vineta: .5
    },
    color: {
        color: PALETA_COLOR
    }
};

function vinetear(datos, fuerza) {
    const {width: w, height: h, data: d} = datos;
    const cx = w / 2;
    const cy = h / 2;
    const rmax = Math.hypot(cx, cy);
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
        const v = 1 - fuerza * Math.pow(Math.hypot(p % w - cx, (p / w | 0) - cy) / rmax, 2.2);
        d[i] *= v;
        d[i + 1] *= v;
        d[i + 2] *= v;
    }
}

function tramarColor(datos, niveles, paleta) {
    const {width: w, data: d} = datos;
    const rango = Math.max(1, niveles.hi - niveles.lo);
    const k = 255 / rango;
    const n = paleta.length;
    for (let i = 0, p = 0; i < d.length; i += 4, p++) {
        const b = BAYER4[((p / w | 0) & 3) * 4 + (p % w & 3)] * 70;
        const r = (d[i] - niveles.lo) * k + b;
        const g = (d[i + 1] - niveles.lo) * k + b;
        const bl = (d[i + 2] - niveles.lo) * k + b;
        let mejor = 0;
        let dist = Infinity;
        for (let j = 0; j < n; j++) {
            const c = paleta[j];
            const dr = r - c[0];
            const dg = g - c[1];
            const db = bl - c[2];
            const e = dr * dr * .3 + dg * dg * .59 + db * db * .11;
            if (e < dist) {
                dist = e;
                mejor = j;
            }
        }
        const c = paleta[mejor];
        d[i] = c[0];
        d[i + 1] = c[1];
        d[i + 2] = c[2];
        d[i + 3] = 255;
    }
    return datos;
}

export function aplicarFiltro(datos, niveles, filtro = "pixel") {
    const f = FILTROS_PIXEL[filtro] || FILTROS_PIXEL.pixel;
    if (f.vineta) vinetear(datos, f.vineta);
    if (f.color) return tramarColor(datos, niveles, f.color);
    return tramar(datos, niveles, f.paleta);
}

export function fotoTramada(fuente, fw, fh, {espejo: espejo = false, filtro: filtro = "pixel"} = {}) {
    const lienzo = document.createElement("canvas");
    lienzo.width = ANCHO_FOTO;
    lienzo.height = ALTO_FOTO;
    const ctx = lienzo.getContext("2d", {
        willReadFrequently: true
    });
    const r = recorte43(fw, fh);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    if (espejo) {
        ctx.translate(ANCHO_FOTO, 0);
        ctx.scale(-1, 1);
    }
    ctx.drawImage(fuente, r.sx, r.sy, r.sw, r.sh, 0, 0, ANCHO_FOTO, ALTO_FOTO);
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    const datos = ctx.getImageData(0, 0, ANCHO_FOTO, ALTO_FOTO);
    aplicarFiltro(datos, medirNiveles(datos), filtro);
    ctx.putImageData(datos, 0, 0);
    return lienzo;
}

const DB_NOMBRE = "mochi_fotos";

const DB_VERSION = 1;

const TIENDA = "fotos";

let dbPromesa = null;

let fotos = [];

let precargadas = false;

function abrirDB() {
    if (dbPromesa) return dbPromesa;
    if (!("indexedDB" in window)) {
        dbPromesa = Promise.resolve(null);
        return dbPromesa;
    }
    dbPromesa = new Promise(resolve => {
        try {
            const peticion = indexedDB.open(DB_NOMBRE, DB_VERSION);
            peticion.onupgradeneeded = () => {
                if (!peticion.result.objectStoreNames.contains(TIENDA)) {
                    peticion.result.createObjectStore(TIENDA, {
                        keyPath: "clave"
                    });
                }
            };
            peticion.onsuccess = () => resolve(peticion.result);
            peticion.onerror = () => resolve(null);
            peticion.onblocked = () => resolve(null);
        } catch (e) {
            resolve(null);
        }
    });
    return dbPromesa;
}

const ES_DIA = /^\d{4}-\d{2}-\d{2}$/;

function normalizar(fila) {
    return {
        clave: fila.clave,
        dia: fila.dia || (ES_DIA.test(fila.clave) ? fila.clave : ""),
        lugar: fila.lugar || null,
        tipo: fila.tipo || "diario",
        dataUrl: fila.dataUrl,
        t: fila.t || fila.guardadoEn || 0,
        filtro: fila.filtro || "pixel",
        stickers: Array.isArray(fila.stickers) ? fila.stickers.slice(0, 8) : []
    };
}

export async function precargarFotos() {
    const db = await abrirDB();
    if (!db) {
        precargadas = true;
        return;
    }
    await new Promise(resolve => {
        try {
            const tx = db.transaction(TIENDA, "readonly");
            const peticion = tx.objectStore(TIENDA).getAll();
            peticion.onsuccess = () => {
                const leidas = (peticion.result || []).filter(f => f && f.dataUrl).map(normalizar);
                const yaEstan = new Set(leidas.map(f => f.clave));
                fotos = [ ...leidas, ...fotos.filter(f => !yaEstan.has(f.clave)) ].sort((a, b) => a.t - b.t);
                resolve();
            };
            peticion.onerror = () => resolve();
        } catch (e) {
            resolve();
        }
    });
    precargadas = true;
}

export async function fotosParaBackup() {
    const db = await abrirDB();
    if (!db) throw new Error("couldn't read camera photos");
    const guardadas = await new Promise((resolve, reject) => {
        const tx = db.transaction(TIENDA, "readonly");
        const r = tx.objectStore(TIENDA).getAll();
        r.onsuccess = () => resolve(r.result || []);
        r.onerror = () => reject(r.error);
        tx.onabort = () => reject(tx.error);
    });
    const unidas = new Map(guardadas.filter(f => f && f.dataUrl).map(f => [f.clave, normalizar(f)]));
    for (const f of fotos) unidas.set(f.clave, f);
    return [...unidas.values()].sort((a,b) => a.t-b.t);
}

export function fotosCargadas() {
    return precargadas;
}

export function todasLasFotos() {
    return fotos.slice();
}

export function fotosDelDia(dia) {
    return fotos.filter(f => f.dia === dia).reverse();
}

export function fotoDeLugar(idLugar) {
    for (let i = fotos.length - 1; i >= 0; i--) if (fotos[i].lugar === idLugar) return fotos[i].dataUrl;
    return null;
}

export function cantidadDeFotos() {
    return fotos.length;
}

export async function guardarFoto({dataUrl: dataUrl, dia: dia, lugar: lugar = null, tipo: tipo = "diario", filtro: filtro = "pixel", stickers: stickers = []}) {
    const t = Date.now();
    const foto = {
        clave: `foto_${t}_${Math.random().toString(36).slice(2, 7)}`,
        dia: dia,
        lugar: lugar,
        tipo: tipo,
        dataUrl: dataUrl,
        t: t,
        filtro: filtro,
        stickers: Array.isArray(stickers) ? stickers.slice(0, 8) : []
    };
    fotos.push(foto);
    const db = await Promise.race([ abrirDB(), new Promise(r => setTimeout(() => r(null), 1500)) ]);
    if (db) {
        await new Promise(resolve => {
            setTimeout(resolve, 1500);
            try {
                const tx = db.transaction(TIENDA, "readwrite");
                tx.objectStore(TIENDA).put(foto);
                tx.oncomplete = () => resolve();
                tx.onerror = () => resolve();
                tx.onabort = () => resolve();
            } catch (e) {
                resolve();
            }
        });
    }
    return foto;
}

export async function borrarFoto(clave) {
    const antes = fotos.length;
    fotos = fotos.filter(f => f.clave !== clave);
    if (fotos.length === antes) return false;
    const db = await Promise.race([ abrirDB(), new Promise(r => setTimeout(() => r(null), 1500)) ]);
    if (db) {
        await new Promise(resolve => {
            setTimeout(resolve, 1500);
            try {
                const tx = db.transaction(TIENDA, "readwrite");
                tx.objectStore(TIENDA).delete(clave);
                tx.oncomplete = () => resolve();
                tx.onerror = () => resolve();
                tx.onabort = () => resolve();
            } catch (e) {
                resolve();
            }
        });
    }
    return true;
}

export async function importarFotos(lista) {
    if (!Array.isArray(lista) || !lista.length) return 0;
    await precargarFotos();
    const yaEstan = new Set(fotos.map(f => f.clave));
    const nuevas = [];
    for (const f of lista) {
        if (!f || typeof f.clave !== "string" || typeof f.dataUrl !== "string" || !f.dataUrl.startsWith("data:image/") || yaEstan.has(f.clave)) continue;
        yaEstan.add(f.clave);
        nuevas.push({...normalizar(f), stickers: Array.isArray(f.stickers) ? f.stickers.slice(0, 8) : []});
    }
    if (!nuevas.length) return 0;
    const db = await abrirDB();
    if (!db) throw new Error("that backup couldn't restore its camera photos on this device.");
    await new Promise((resolve, reject) => {
        const tx = db.transaction(TIENDA, "readwrite");
        tx.oncomplete = () => resolve();
        tx.onabort = () => reject(tx.error || new Error("that backup couldn't restore its camera photos."));
        const tienda = tx.objectStore(TIENDA);
        for (const f of nuevas) tienda.add(f);
    });
    fotos = [...fotos, ...nuevas].sort((a, b) => a.t - b.t);
    return nuevas.length;
}

export function abrirCaptura({frontal: frontal = false, galeria: galeria = false} = {}) {
    return new Promise(resolve => {
        const input = document.createElement("input");
        input.type = "file";
        input.accept = "image/*";
        if (!galeria) input.setAttribute("capture", frontal ? "user" : "environment");
        input.style.position = "fixed";
        input.style.left = "-9999px";
        input.style.top = "-9999px";
        let resuelto = false;
        const terminar = archivo => {
            if (resuelto) return;
            resuelto = true;
            resolve(archivo);
            input.remove();
        };
        input.addEventListener("change", () => {
            terminar(input.files && input.files[0] ? input.files[0] : null);
        });
        window.addEventListener("focus", () => setTimeout(() => terminar(input.files && input.files[0] ? input.files[0] : null), 4e3), {
            once: true
        });
        document.body.appendChild(input);
        input.click();
    });
}

export function cargarImagen(file) {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const img = new Image;
        img.onload = () => {
            URL.revokeObjectURL(url);
            resolve(img);
        };
        img.onerror = e => {
            URL.revokeObjectURL(url);
            reject(e);
        };
        img.src = url;
    });
}