const DB_NOMBRE = "baozi_foto_dia";

const TIENDA = "dias";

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
    
// Los respaldos completan los días que faltan sin reemplazar recuerdos locales.
export async function fotosParaBackup() {
    const db = await abrirDB();
    if (!db) throw new Error("couldn't read daily photos");
    const guardadas = await new Promise((resolve, reject) => {
        const tx = db.transaction(TIENDA, "readonly");
        const r = tx.objectStore(TIENDA).getAll();
        r.onsuccess = () => resolve(r.result || []);
        r.onerror = () => reject(r.error);
        tx.onabort = () => reject(tx.error);
    });
    const unidas = new Map(guardadas.filter(valida).map(f => [f.dia, f]));
    for (const f of fotos.values()) unidas.set(f.dia, f);
    return [...unidas.values()];
}

export async function importarFotos(lista) {
    if (!Array.isArray(lista) || !lista.length) return 0;
    await precargar();
    const nuevas = new Map;
    for (const f of lista) {
        if (!valida(f) || fotos.has(f.dia) || nuevas.has(f.dia)) continue;
        nuevas.set(f.dia, {
            dia: f.dia,
            dataUrl: f.dataUrl,
            t: Number.isFinite(f.t) ? f.t : 0
        });
    }
    if (!nuevas.size) return 0;
    const db = await abrirDB();
    if (!db) throw new Error("that backup couldn't restore its daily photos on this device.");
    await new Promise((resolve, reject) => {
        const tx = db.transaction(TIENDA, "readwrite");
        tx.oncomplete = () => resolve();
        tx.onabort = () => reject(tx.error || new Error("that backup couldn't restore its daily photos."));
        const tienda = tx.objectStore(TIENDA);
        for (const f of nuevas.values()) tienda.add(f);
    });
    for (const f of nuevas.values()) fotos.set(f.dia, f);
    return nuevas.size;
}
