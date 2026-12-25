const DB_NOMBRE = "baozi_clips";

const DB_VERSION = 1;

const CLIPS = "clips";

const TIPOS = [ "video/mp4", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm" ];

let db = null;

let lista = [];

let cargados = false;

function abrirDB() {
    if (db) return Promise.resolve(db);
    return new Promise(resolve => {
        try {
            const pedido = indexedDB.open(DB_NOMBRE, DB_VERSION);
            pedido.onupgradeneeded = () => {
                const d = pedido.result;
                if (!d.objectStoreNames.contains(CLIPS)) d.createObjectStore(CLIPS, {
                    keyPath: "id"
                });
            };
            pedido.onsuccess = () => {
                db = pedido.result;
                resolve(db);
            };
            pedido.onerror = () => resolve(null);
            pedido.onblocked = () => resolve(null);
        } catch (e) {
            resolve(null);
        }
    });
}

function pedir(modo, fn) {
    return abrirDB().then(d => new Promise(resolve => {
        if (!d) return resolve(null);
        try {
            const t = d.transaction(CLIPS, modo);
            const r = fn(t.objectStore(CLIPS));
            t.oncomplete = () => resolve(r && r.result !== undefined ? r.result : true);
            t.onerror = () => resolve(null);
            t.onabort = () => resolve(null);
        } catch (e) {
            resolve(null);
        }
    }));
}

const sinVideo = ({id: id, dia: dia, t: t, dur: dur, mime: mime}) => ({
    id: id,
    dia: dia,
    t: t,
    dur: dur,
    mime: mime
});

export function sePuedeGrabar() {
    try {
        return !!(window.isSecureContext && window.MediaRecorder && HTMLCanvasElement.prototype.captureStream && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    } catch (e) {
        return false;
    }
}

export function tipoParaGrabar() {
    for (const t of TIPOS) {
        try {
            if (MediaRecorder.isTypeSupported(t)) return t;
        } catch (e) {}
    }
    return "";
}

export async function precargar() {
    const todos = await pedir("readonly", s => s.getAll());
    lista = Array.isArray(todos) ? todos.map(sinVideo).sort((a, b) => a.t - b.t) : [];
    cargados = true;
    return lista.length;
}

export function delDia(dia) {
    return lista.filter(c => c.dia === dia);
}

export async function guardar({blob: blob, dia: dia, dur: dur = 0, mime: mime = "", filtro: filtro = "", stickers: stickers = []}) {
    if (!blob || !blob.size) return null;
    const id = `clip_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
    const reg = {
        id: id,
        dia: dia,
        t: Date.now(),
        dur: Math.round(dur),
        mime: mime || blob.type,
        filtro: filtro,
        stickers: [ ...stickers ],
        blob: blob
    };
    const ok = await pedir("readwrite", s => s.put(reg));
    if (!ok) return null;
    lista.push(sinVideo(reg));
    return id;
}

export async function video(id) {
    const r = await pedir("readonly", s => s.get(id));
    return r && r.blob ? r.blob : null;
}

export async function borrar(id) {
    const ok = await pedir("readwrite", s => s.delete(id));
    if (ok) lista = lista.filter(c => c.id !== id);
    return !!ok;
}
// Los clips son recuerdos originales, no caché regenerable.
export async function clipsParaBackup() {
    const todos = await pedir("readonly", s => s.getAll());
    if (!Array.isArray(todos)) throw new Error("couldn't read clips");
    return todos.filter(c => c && c.blob instanceof Blob && c.blob.size).map(({blob, ...meta}) => ({meta, blob}));
}

export async function importarClips(clips) {
    if (!Array.isArray(clips) || !clips.length) return 0;
    const existentes = await pedir("readonly", s => s.getAll());
    if (!Array.isArray(existentes)) throw new Error("that backup couldn't restore its clips on this device.");
    const ids = new Set(existentes.map(c => c.id));
    const nuevos = [];
    for (const c of clips) {
        if (!c?.meta || typeof c.meta.id !== "string" || typeof c.meta.dia !== "string" || !(c.blob instanceof Blob) || !c.blob.size || ids.has(c.meta.id)) continue;
        ids.add(c.meta.id);
        nuevos.push({...c.meta, blob: c.blob});
    }
    if (!nuevos.length) return 0;
    const ok = await pedir("readwrite", s => { for (const c of nuevos) s.add(c); });
    if (!ok) throw new Error("that backup couldn't restore its clips.");
    lista = [...existentes, ...nuevos].map(sinVideo).sort((a,b) => a.t-b.t);
    return nuevos.length;
}
