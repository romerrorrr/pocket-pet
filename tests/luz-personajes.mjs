import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {luzDePersonaje,tenirPersonaje} from "../js/iluminacion.js";

// Dos personajes (y sus prendas) en la misma posición reciben el mismo tinte;
// un farol cercano aclara el material sin convertir toda la figura en luz blanca.
const W=64,H=32,mapa=new Uint8ClampedArray(W*H*4);
for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    mapa.set(x<32?[80,90,140,255]:[245,200,145,255],(y*W+x)*4);
}
const oscuro=luzDePersonaje(mapa,W,H,12,16),calido=luzDePersonaje(mapa,W,H,52,16);
assert.deepEqual(oscuro,luzDePersonaje(mapa,W,H,12,16));
assert.ok(calido[0]>oscuro[0]&&calido[0]>calido[2]);
assert.ok(oscuro[2]>oscuro[0]);
assert.ok(luzDePersonaje(mapa,W,H,12,16,true)[0]<oscuro[0]);
assert.ok(luzDePersonaje(mapa,W,H,-2,-2).every(Number.isFinite));
assert.deepEqual(luzDePersonaje(null,W,H,12,16),[255,255,255]);
// El tinte preserva la silueta compuesta: se enmascara con la figura completa,
// no con el cuerpo solo, por lo que también cubre prendas que sobresalen.
const acciones=[];
const contexto=nombre=>({
    canvas:{width:96,height:96,nombre},
    set globalCompositeOperation(v){acciones.push([nombre,v]);},
    set fillStyle(v){acciones.push([nombre,v]);},
    clearRect(){},fillRect(){},drawImage(c){acciones.push([nombre,"draw",c.nombre]);}
});
tenirPersonaje(contexto("figura"),contexto("tinte"),calido);
assert.deepEqual(acciones.filter(a=>a[1]==="draw"),[["tinte","draw","figura"],["figura","draw","tinte"]]);
assert.ok(acciones.some(a=>a[0]==="tinte"&&a[1]==="destination-in"));
assert.ok(acciones.some(a=>a[0]==="figura"&&a[1]==="multiply"));
const pieza=readFileSync(new URL("../js/pieza.js",import.meta.url),"utf8");
assert.match(pieza,/tenirPersonaje\(compX, compTinX, luzActor\(/);
assert.match(pieza,/tenirPersonaje\(act, tin, luzActor\(/);
// Respirar o saltar mueve la figura, pero no la muestra de luz: si no, el color parpadea sobre el mapa tramado.
assert.match(pieza,/luzActor\(x, PIE - ALTURA_LUZ\)/);
assert.match(pieza,/luzActor\(x0 \+ 48, PIE - ALTURA_LUZ\)/);
assert.doesNotMatch(pieza,/luzActor\([^;]*(respira|y0|salto)/);
assert.doesNotMatch(pieza,/esMantou\(\)\s*\?\s*LUZ_CLARO/);
// La sombra de apoyo sale de la figura compuesta de cada uno, y la chimenea no se borra detrás de nadie.
assert.match(pieza,/sombraApoyo\(compC, x, fig\.pies/);
assert.match(pieza,/sombraApoyo\(actC, x0 \+ 48, fig\.pies/);
assert.doesNotMatch(pieza,/sombraPiso\((actor\.x|COMP_X)/);
const llamas=pieza.slice(pieza.indexOf("function llamas("),pieza.indexOf("function dibujarLlamas("));
assert.equal(llamas.match(/clearRect/g).length,1);
const our=readFileSync(new URL("../js/nuestroCuarto.js",import.meta.url),"utf8");
assert.doesNotMatch(our,/c\.a\.quien\s*!==\s*"baozi"/);
console.log("PASS: shared character lighting, local light, sleep, full outfit and no unlit redraw");
