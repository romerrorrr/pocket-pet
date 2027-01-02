import assert from "node:assert/strict";
import {PECES,elegirPez,limiteDeEspera,ventanaPicada,DIFICULTADES_PESCA,pezPorId,tocarSalto} from "../js/pesca.js";
for(const p of PECES.filter(p=>p.celestial)){
    const ctx={lugar:p.lugar,momento:p.cuando.hora[0],espera:{},yaCelestial:id=>id!==p.id};
    const draw=(change={})=>elegirPez({...ctx,...change},()=>.45);
    draw({momento:"dia"});
    draw({miticoEnPartida:true,sinMitico:true});
    assert.deepEqual(ctx.espera,{});
    for(let i=1;i<limiteDeEspera(p);i++)assert.notEqual(draw().id,p.id);
    ctx.espera=JSON.parse(JSON.stringify(ctx.espera));
    assert.equal(draw().id,p.id);
    for(let i=1;i<10;i++)assert.notEqual(draw().id,p.id);
    assert.equal(draw().id,p.id);
    for(let i=0;i<200;i++)assert.notEqual(draw({yaCelestial:()=>true}).id,p.id);
}
const ctx={momento:"noche",lugar:"lago",espera:{kunpeng:179,bai_suzhen:109}};
assert.equal(elegirPez(ctx,()=>.5).id,"bai_suzhen");
assert.equal(elegirPez(ctx,()=>.5).id,"kunpeng");
const k=pezPorId("kunpeng");
assert.equal(ventanaPicada(k,DIFICULTADES_PESCA.normal),4500);
assert.equal(ventanaPicada(pezPorId("carpa"),DIFICULTADES_PESCA.normal),900);
const jump=pez=>tocarSalto({salto:{t0:0,dur:1},t:1.39,dist:1,tension:0},pez).bien;
assert(jump(k));assert(!jump(pezPorId("carpa")));
console.log("PASS: eligible pity counters, tied rolls, retry, timing, first-discovery protection; recaptures have no pity");
