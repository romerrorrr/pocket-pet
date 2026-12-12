const DB_NOMBRE = "baozi_foto_dia";

const TIENDA = "dias";

const CADA_MS = 90 * 6e4;

let dbPromesa = null;

const fotos = new Map;

function abrirDB() {
    if (dbPromesa) return dbPromesa;
    if (!("indexedDB" in window)) return dbPromesa = Promise.resolve(null);
    dbPromesa = new Promise(resolve => {
        try {
            const p = indexedDB.open(DB_NOMBRE, 1);
            p.onupgradeneeded = () => {
                if (!p.result.objectStoreNames.contains(TIENDA)) p.result.createObjectStore(TIENDA, {
                    keyPath: "dia"
                });
            };
            p.onsuccess = () => resolve(p.result);
            p.onerror = () => resolve(null);
            p.onblocked = () => resolve(null);
        } catch (e) {
            resolve(null);
        }
    });
    return dbPromesa;
}

const valida = f => f && typeof f.dia === "string" && /^\d{4}-\d{2}-\d{2}$/.test(f.dia) && typeof f.dataUrl === "string" && f.dataUrl.startsWith("data:image/");

export async function precargar() {
    const db = await abrirDB();
    if (!db) return;
    await new Promise(resolve => {
        try {
            const r = db.transaction(TIENDA, "readonly").objectStore(TIENDA).getAll();
            r.onsuccess = () => {
                for (const f of r.result || []) if (valida(f) && !fotos.has(f.dia)) fotos.set(f.dia, {
                    dia: f.dia,
                    dataUrl: f.dataUrl,
                    t: f.t || 0
                });
                resolve();
            };
            r.onerror = () => resolve();
        } catch (e) {
            resolve();
        }
    });
}

export const de = dia => fotos.get(dia) || null;

export const todas = () => [ ...fotos.values() ];

export function toca(dia, ahora = Date.now()) {
    const f = fotos.get(dia);
    return !f || ahora - f.t >= CADA_MS;
}

async function escribir(f) {
    const db = await Promise.race([ abrirDB(), new Promise(r => setTimeout(() => r(null), 1500)) ]);
    if (!db) return;
    await new Promise(resolve => {
        setTimeout(resolve, 1500);
        try {
            const tx = db.transaction(TIENDA, "readwrite");
            tx.objectStore(TIENDA).put(f);
            tx.oncomplete = () => resolve();
            tx.onerror = () => resolve();
            tx.onabort = () => resolve();
        } catch (e) {
            resolve();
        }
    });
}

export async function guardar(dia, dataUrl, t = Date.now()) {
    const f = {
        dia: dia,
        dataUrl: dataUrl,
        t: t
    };
    if (!valida(f)) return null;
    fotos.set(dia, f);
    await escribir(f);
    return f;
}

export async function importar(lista) {
    let n = 0;
    for (const f of Array.isArray(lista) ? lista : []) {
        if (!valida(f) || fotos.has(f.dia)) continue;
        const g = {
            dia: f.dia,
            dataUrl: f.dataUrl,
            t: f.t || 0
        };
        fotos.set(f.dia, g);
        await escribir(g);
        n++;
    }
    return n;
}