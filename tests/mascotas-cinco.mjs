import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {MASCOTAS,ANCLAS,COSITAS,PRECIO_PIEL,cuadroDe} from "../js/mascotas.js";
import {Tienda,CATALOGO} from "../js/tienda.js";
const ids=["alien","nutria","conejo","buho","armadillo","tortuguita"];
const date=new Date(2026,11,31,12).getTime(), t=new Tienda(date);
t.monedas=10000;
const sw=readFileSync(new URL("../sw.js",import.meta.url),"utf8");
for(const id of ids){
 const d=MASCOTAS[id], entry=CATALOGO.find(x=>x.id===id);
 assert.equal(entry.precio,300); assert.equal(entry.tipo,"mascota");
 assert.equal(t.comprar(id,date),"ok");
 assert.equal(t.ponerMascota(id),true);
 assert.equal(d.pieles.length,6);assert.equal(new Set(d.pieles.map(x=>x.id)).size,6);
 assert.equal(ANCLAS[id].length,10);
 for(const a of ANCLAS[id]){assert.equal(a.length,4);assert.ok(Math.abs(a[0])<=d.w/2 && a[1]<=26 && Math.abs(a[2])<=d.w/2 && a[3]<=26);}
 for(const item of [...d.comidas,d.bola,d.vara])assert.ok(COSITAS.includes(item));
 for(const {id:p} of d.pieles){
  const file="assets/mascotas/p_"+id+"_"+p+".png", bytes=readFileSync(new URL("../"+file,import.meta.url));
  assert.equal(bytes.readUInt32BE(16),d.w*10);assert.equal(bytes.readUInt32BE(20),26);
  assert.ok(sw.includes('"./'+file+'": "'+createHash("sha256").update(bytes).digest("hex").slice(0,12)+'"'));
  assert.ok(sw.includes('"./'+file+'"'));
 }
 const m=t.mascotitas, skin=d.pieles[1].id, gift=d.pieles[5].id;
 assert.equal(m.tienePiel(id,gift),false);assert.equal(t.comprarPiel(id,gift),false);
 const before=t.monedas; assert.equal(t.comprarPiel(id,skin),true);assert.equal(t.monedas,before-PRECIO_PIEL);
 for(const care of ["mimo","comida","bano","juego"])assert.ok(m.cuidar(id,care,date).pts>0);
 m.ficha(id).pts=140;assert.ok(m.tienePiel(id,gift));assert.ok(m.ponerPiel(id,gift));
 for(let k=0;k<600;k+=150)assert.ok(cuadroDe(id,"camina",k)>=6&&cuadroDe(id,"camina",k)<=9);
 assert.ok(t.mascotas().includes(id));
}
const restored=Tienda.desdeObjeto(JSON.parse(JSON.stringify(t.aObjeto())),date);
for(const id of ids){assert.ok(restored.tiene(id));assert.equal(restored.mascotitas.piel(id),MASCOTAS[id].pieles[5].id);}
console.log("PASS pet lineup: catalog, purchases, skins, gift, anchors, care, animation frames, saves and asset hashes");
