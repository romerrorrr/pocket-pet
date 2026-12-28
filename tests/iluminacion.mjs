// Las fuentes comparten las coordenadas y el color de su arte real, incluido el catálogo futuro.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {CUARTOS,rutaCuarto} from "../js/pieza.js";
import {REGALOS} from "../js/amigos.js";
import {CATALOGO} from "../js/tienda.js";
import {catalogo,focosDe} from "../js/nuestroCuarto.js";
import {ANIM_SEMANALES,DONDE_SEMANALES} from "../js/semanal.js";
import {LUZ_CUARTOS,LUCES_DECORACION,LUCES_FIJAS,colorDeFoco,pulsoDeLuz} from "../js/iluminacion.js";

function tam(src) {
    const b=readFileSync(new URL("../assets/"+src,import.meta.url));
    assert.equal(b.toString("ascii",1,4),"PNG",src);
    return [b.readUInt32BE(16),b.readUInt32BE(20)];
}
function rgb(c) {
    assert.equal(c.length,3);
    assert.ok(c.every(n=>Number.isInteger(n)&&n>=0&&n<=255));
}
function revisar(id,l,w,h) {
    assert.ok(l.focos.length,id);
    for(const [x,y,r,c,f] of l.focos){
        assert.ok(x>=0&&x<w&&y>=0&&y<h,id+" foco fuera");
        assert.ok(r>0&&f>0&&f<=1,id);
        rgb(c);
    }
    for(const [x,y,X,Y] of l.emite)assert.ok(x>=0&&y>=0&&X<w&&Y<h&&X>=x&&Y>=y,id+" emisión fuera");
}
assert.deepEqual(Object.keys(LUZ_CUARTOS).sort(),Object.keys(CUARTOS).sort());
const cat=catalogo({cuartos:Object.keys(CUARTOS),decos:[...CATALOGO,...Object.values(REGALOS)].filter(c=>c.tipo==="decoracion")});
for(const [id,[[x,y,c],mesa]] of Object.entries(LUZ_CUARTOS)){
    const [w,h]=tam(rutaCuarto("farol.png",id));
    assert.deepEqual(tam(rutaCuarto("farol_apagado.png",id)),[w,h]);
    assert.ok(x>=0&&x<w&&y>=0&&y<h,id);rgb(c);
    const farol=focosDe(cat.find(c=>c.id===id+":farol"));
    if(farol){assert.deepEqual(farol.focos[0].slice(0,2),[x,y]);assert.deepEqual(farol.focos[0][3],c);}
    if(mesa)rgb(mesa);else assert.equal(focosDe(cat.find(c=>c.id==="x:"+id+"_ventana")),null,id);
}
for(const [id,l] of Object.entries(LUCES_DECORACION)){
    const c=cat.find(c=>c.id==="d:"+id);
    assert.ok(c,id);assert.equal(c.pestana,"Lights");assert.strictEqual(focosDe(c),l);
    const [w,h]=tam(c.src);revisar(id,l,w,h);
    if(DONDE_SEMANALES[id]==="techo")assert.equal(c.donde,"techo");
    if(c.anim){
        const [aw,ah]=tam(c.anim.src);assert.equal(aw/c.anim.n,w+2,id);assert.equal(ah,h+2,id);
        for(let t=0;t<8000;t+=111) {
            const k=c.anim.cuadro(t);
            assert.ok(k>=0&&k<c.anim.n,id);
            l.focos.forEach(([, , ,color],i)=>rgb(colorDeFoco(color,l.variacion,k,i)));
        }
    }
}
for(const [id,fuentes] of Object.entries(LUCES_FIJAS))for(const f of fuentes){
    revisar(id,f,360,160);
    if(f.mueble){
        const c=cat.find(c=>c.id==="x:"+id+"_"+f.mueble);
        assert.ok(c,id);const [w,h]=tam(c.src);const l=focosDe(c);
        assert.ok(l,id);
        for(const [x,y] of l.focos)assert.ok(x>=0&&x<w&&y>=0&&y<h,c.id);
    }
}
assert.equal(new Set(LUCES_DECORACION.luces.focos.map(f=>f[3].join())).size,4);
assert.equal(new Set(Array.from({length:4},(_,k)=>colorDeFoco([0,0,0],"hielo",k,1).join())).size,4);
assert.notEqual(pulsoDeLuz("fuego",0),pulsoDeLuz("fuego",1));
console.log(`PASS: ${Object.keys(LUZ_CUARTOS).length} cuartos, ${Object.keys(LUCES_DECORACION).length} decoraciones luminosas y ${Object.keys(LUCES_FIJAS).length} cuartos con emisores fijos adicionales`);
