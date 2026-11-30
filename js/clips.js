const DB_NOMBRE = "baozi_clips";

const DB_VERSION = 1;

const CLIPS = "clips";

const TIPOS = [ "video/mp4", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm" ];

let db = null;

let lista = [];

let cargados = false;

function abrirDB() {
    if (db) return Promise.resolve(db);
    return new Promise((resolve => {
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
    }));
}

function pedir(modo, fn) {
    return abrirDB().then((d => new Promise((resolve => {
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
    }))));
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
    const todos = await pedir("readonly", (s => s.getAll()));
    lista = Array.isArray(todos) ? todos.map(sinVideo).sort(((a, b) => a.t - b.t)) : [];
    cargados = true;
    return lista.length;
}

export const listos = () => cargados;

export function delDia(dia) {
    return lista.filter((c => c.dia === dia));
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
    const ok = await pedir("readwrite", (s => s.put(reg)));
    if (!ok) return null;
    lista.push(sinVideo(reg));
    return id;
}

export async function video(id) {
    const r = await pedir("readonly", (s => s.get(id)));
    return r && r.blob ? r.blob : null;
}

export async function borrar(id) {
    const ok = await pedir("readwrite", (s => s.delete(id)));
    if (ok) lista = lista.filter((c => c.id !== id));
    return !!ok;
}
