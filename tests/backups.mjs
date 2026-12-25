import assert from "node:assert/strict";
import * as storage from "../js/storage.js";
import {PetState} from "../js/petState.js";
import {RegistroNPCs, RegistroLugares} from "../js/mundo.js";
import {Diario} from "../js/diario.js";
import {CLAVE_EXPORTADAS} from "../js/exportarFotos.js";

const KEY = "mochi_progreso_v1", PREV = "mochi_progreso_previo", DIA = "mochi_progreso_dia";
class Almacen {
    map = new Map;
    falla = null;
    get length() { return this.map.size; }
    key(i) { return [...this.map.keys()][i] ?? null; }
    getItem(k) { return this.map.get(k) ?? null; }
    setItem(k, v) {
        if (this.falla?.(k, String(v))) throw new DOMException("Full", "QuotaExceededError");
        this.map.set(k, String(v));
    }
    removeItem(k) { this.map.delete(k); }
}
globalThis.localStorage = new Almacen;
globalThis.FileReader = class {
    readAsText(b) { b.text().then(t => { this.result = t; this.onload(); }, e => { this.error = e; this.onerror(); }); }
};
const a = new PetState("Test Baozi"), npcs = new RegistroNPCs, lugares = new RegistroLugares, diario = new Diario;
assert.equal(storage.guardar(a, npcs, lugares, diario), true);
const original = localStorage.getItem(KEY);
a.nombre = "Second Baozi";
assert.equal(storage.guardar(a, npcs, lugares, diario), true);
assert.equal(localStorage.getItem(PREV), original);
const previo = localStorage.getItem(PREV);
const dia = localStorage.getItem(DIA);
localStorage.falla = k => k === PREV;
assert.equal(storage.guardar(a, npcs, lugares, diario), true);
assert.equal(localStorage.getItem(PREV), previo);
assert.equal(localStorage.getItem(DIA), dia);
localStorage.falla = null;
localStorage.setItem(CLAVE_EXPORTADAS, '["camera-local"]');
localStorage.setItem("baozi_test", "current");
const foto = {dia:"2026-12-25", dataUrl:"data:image/png;base64,eA==", t:1};
const video = {meta:{id:"v"}, pedazos:[{n:0,blob:new Blob(["clip"],{type:"video/webm"})}]};
const clip = {meta:{id:"c",dia:"2026-12-25"},blob:new Blob(["daily clip"],{type:"video/webm"})};
const blob = storage.armarBackup({fotosDia:[foto], videos:[video], clips:[clip]});
const datos = await storage.leerBackup(blob);
assert.deepEqual(datos.fotosDia,[foto]);
assert.equal(await datos.videos[0].pedazos[0].blob.text(),"clip");
assert.equal(await datos.clips[0].blob.text(),"daily clip");
assert.equal(datos.otras[CLAVE_EXPORTADAS],undefined);
await assert.rejects(storage.leerBackup(blob.slice(0,blob.size-1)));
const legacy = await storage.leerBackup(new Blob([original]));
assert.deepEqual(legacy.fotosDia,[]);
assert.deepEqual(legacy.clips,[]);
assert.equal(legacy.progreso.mascota.nombre,"Test Baozi");
const before = new Map(localStorage.map);
const restored = structuredClone(legacy.progreso);
assert.throws(()=>storage.restaurarBackup({progreso:{mascota:{}}}));
assert.deepEqual(localStorage.map,before);
localStorage.falla = (k,v) => k === KEY && v.includes("Test Baozi");
assert.throws(()=>storage.restaurarBackup({progreso:restored,otras:{"baozi_test":"changed","baozi_extra":"new"}}));
assert.deepEqual(localStorage.map,before);
localStorage.falla = null;
const loaded = storage.restaurarBackup({progreso:restored,otras:{"baozi_test":"restored",[CLAVE_EXPORTADAS]:"[]"}});
assert.equal(loaded.mascota.nombre,"Test Baozi");
assert.equal(storage.cargar().mascota.nombre,"Test Baozi");
assert.equal(localStorage.getItem("baozi_test"),"restored");
assert.equal(localStorage.getItem(CLAVE_EXPORTADAS),'["camera-local"]');
localStorage.removeItem(KEY);
assert.equal(storage.cargar().recuperadoDe,"previo");
console.log("PASS: backup round trip, old backups, media integrity, per-device export history, rollback and missing primary recovery");
