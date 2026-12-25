import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as ExportarFotos from "../js/exportarFotos.js";

class Element {
    value=""; textContent=""; disabled=false; hidden=false; isConnected=true; listeners={};
    addEventListener(event,fn){this.listeners[event]=fn;}
    async click(){if(!this.disabled)await this.listeners.click?.();}
    async change(v){this.value=v;await this.listeners.change?.();}
}
const elements=Object.fromEntries(["mensaje-backup","btn-exportar-backup","btn-guardar-fotos","modo-exportar-fotos","fecha-exportar-fotos","fecha-exportar-fotos-label","estado-exportar-fotos","num-exportar-fotos","num-pendientes-fotos","input-importar-backup"].map(id=>[id,new Element]));
const $=id=>elements[id];
$("modo-exportar-fotos").value="pendientes";
globalThis.localStorage={data:new Map,getItem(k){return this.data.get(k)??null;},setItem(k,v){this.data.set(k,v);}};
const fotos=[{clave:"a",dia:"2026-12-22",dataUrl:"a"},{clave:"b",dia:"2026-12-25",dataUrl:"b"}];
const Camara={todasLasFotos:()=>fotos,fotosCargadas:()=>true};
let result="cancelado";
const Galeria={prepararExportacion:async fs=>({archivos:fs,claves:fs.map(f=>f.clave),zip:null}),guardarVarios:async()=>result};
const src=readFileSync(new URL("../js/main.js",import.meta.url),"utf8");
const wire=src.slice(src.indexOf("function wireBackup()"),src.indexOf("function mensajeErrorBackup("));
new Function("document","Camara","ExportarFotos","Galeria","Sonido","fotosListasPromesa",wire+"\nwireBackup();")({getElementById:$},Camara,ExportarFotos,Galeria,{sonar(){}},Promise.resolve());
assert.equal($("num-pendientes-fotos").textContent,2);
await $("modo-exportar-fotos").change("fecha");
assert.equal($("btn-guardar-fotos").disabled,true);
await $("fecha-exportar-fotos").change("2026-12-25");
assert.equal($("btn-guardar-fotos").textContent,"Prepare 1 photo");
await $("btn-guardar-fotos").click();
assert.match($("btn-guardar-fotos").textContent,/Export 1 photo/);
await $("btn-guardar-fotos").click();
assert.equal($("num-pendientes-fotos").textContent,2);
result="descargado";
await $("btn-guardar-fotos").click();
assert.equal($("num-pendientes-fotos").textContent,1);
await $("modo-exportar-fotos").change("pendientes");
assert.match($("btn-guardar-fotos").textContent,/Prepare 1 photo/);
await $("modo-exportar-fotos").change("todas");
assert.match($("btn-guardar-fotos").textContent,/Prepare 2 photos/);
console.log("PASS: actual settings event handlers – date, prepare, cancel, retry, export count and all");
