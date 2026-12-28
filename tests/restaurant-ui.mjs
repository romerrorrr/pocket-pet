import assert from 'node:assert/strict';
import {Restaurante,abrirRestaurante,DECOR} from '../js/restaurante.js';
const reg=Restaurante.desdeObjeto({version:3,fama:280,prestigio:{nivel:2,dias:16,siguiente:17,historial:[{dia:"2026-12-26",tipo:"photo",texto:"A postcard",momento:"noche"}]},decor:DECOR.map(d=>d.id)});
let html="",nodes=new Map();
const stub=()=>({addEventListener(type,fn){this[type]=fn;},classList:{toggle(){},contains(){return false},remove(){}},click(){this.clicked=true;}});
const root={set innerHTML(s){html=s;nodes=new Map()},get innerHTML(){return html},querySelector(q){
  if(q.startsWith("#")&&!html.includes('id="'+q.slice(1)+'"'))return null;
  if(!nodes.has(q))nodes.set(q,stub());return nodes.get(q);
}};
globalThis.document={documentElement:{dataset:{momento:"noche"}}};
let saves=0;
abrirRestaurante(root,{reg,tienda:{monedas:15},arte:x=>"assets/"+x,sprite:()=>"",cambiarCara:()=>{},guardar:()=>{saves++;return true},clima:()=>"lluvia"});
assert.match(html,/fachada_hefang_noche\.png/);
assert.match(html,/rest-weather-rain/);assert.match(html,/placa_2\.png/);assert.match(html,/deco_ceramica_prestigio/);
for (const d of DECOR) {
  assert.ok(d.arte.startsWith("restaurante/"), d.id);
  if (!["coplas","aves"].includes(d.id)) assert.ok(html.includes(d.arte), d.id);
}
assert.match(html,/deco_copla\.png/);assert.match(html,/deco_urracas\.png/);assert.match(html,/deco_guacamaya\.png/);
root.querySelector("#btn-rest-album").click();
assert.match(html,/Two Michelin stars/);assert.match(html,/A postcard/);assert.match(html,/rest-page-next/);
root.querySelector("#rest-facade-switch").onclick();assert.equal(reg.prestigio.fachada,"classic");
root.querySelector("#rest-facade-switch").onclick();assert.equal(reg.prestigio.fachada,"hefang");assert.equal(saves,2);
root.querySelector("[data-juego-volver]").click({stopPropagation(){}});
assert.match(html,/Open the shop/);
console.log("PASS: actual restaurant HTML and journal interactions, prestige plaque, weather, original facade switch, history");
// The scheduled inspector is announced before the order, with no automatic progression.
reg.especial=()=>null;
assert.match(html,/A special reservation today/);
const before=reg.prestigio.dias;
root.querySelector("#btn-rest-abrir").click();
assert.match(html,/FOOD GUIDE VISIT/);
assert.match(html,/HEFANG FOOD CRITIC/);
assert.match(html,/cliente_critico\.png/);
assert.match(html,/retrato_critico\.png/);
assert.match(html,/Welcome ♥/);
assert.equal(reg.prestigio.dias,before);
root.querySelector("[data-juego-volver]").click({stopPropagation(){}});
assert.match(html,/Open the shop/);
assert.equal(reg.prestigio.dias,before);
console.log("PASS: critic arrival card, clear identity, early exit without award");
