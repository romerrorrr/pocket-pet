import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { CANAS, PECES, PROB_CELESTIAL, PROB_ETERNO, elegirPez, premioCapturaEspecial, premiosEspeciales, pezPorId, esBasura } from "../js/pesca.js";
import { Tienda } from "../js/tienda.js";
// Exact threshold, all rods and both weather cases. Uncaught odds are unchanged,
// caught odds are 1/3 or 1/4, and previously saved pity cannot force a repeat.
for (const p of PECES.filter(p=>p.celestial)) {
    for (const cana of Object.keys(CANAS)) for (const lluvia of [false,true]) for (const momento of p.cuando.hora) {
        const c=CANAS[cana], base=(p.eterno?PROB_ETERNO*(c.suerteEterna??1):p.prob||PROB_CELESTIAL)*(1+Math.max(0,c.suerte-1)*.5)*(c.suerteEspecial??1)*(lluvia?2:1);
        const ctx={lugar:p.lugar,momento,cana,lluvia};
        const roll=(fraction)=>p.eterno?1-fraction:fraction;
        const draw=(r,more={})=>elegirPez({...ctx,...more},()=>r).id;
        assert.equal(draw(roll(base*.99)),p.id);
        assert.notEqual(draw(roll(base*1.01)),p.id);
        const reduced=base/(p.eterno?4:3), history={yaCelestial:id=>id===p.id};
        assert.equal(draw(roll(reduced*.99),history),p.id);
        assert.notEqual(draw(roll(reduced*1.01),history),p.id);
        assert.notEqual(draw(.5,{...history,espera:{[p.id]:9999}}),p.id);
        assert.notEqual(draw(roll(reduced*.99),{...history,miticoEnPartida:true,sinMitico:true}),p.id);
        assert.notEqual(draw(roll(reduced*.99),{...history,momento:"dia"}),p.id);
    }
}
for (const p of PECES.filter(p=>p.mitico)){
    const first=p.eterno?2000:p.celestial?1000:500, again=p.eterno?500:p.celestial?250:100;
    assert.equal(premioCapturaEspecial(p),first);
    assert.equal(premioCapturaEspecial(p,true),again);
    assert.deepEqual(premiosEspeciales([p.id,p.id],{}),[first,again]);
    const history={[p.id]:8};
    assert.deepEqual(premiosEspeciales([p.id,p.id],history),[again,again]);
    assert.deepEqual(history,{[p.id]:8});
}
assert.deepEqual(premiosEspeciales(["carpa","missing","kunpeng","bai_suzhen","dragon_jade"],{kunpeng:1}),[500,1000,500]);
// Execute the real end-of-round settlement in isolation with a real Tienda.
// Existing old catches do not get a first reward, and no balance is removed.
const main=readFileSync(new URL("../js/main.js",import.meta.url),"utf8");
const fn=main.slice(main.indexOf("function terminarPesca("),main.indexOf("function finDePartida("));
const shop=new Tienda(), inicial=shop.monedas, reg={libro:{kunpeng:1},grande:{},pecera:[]};
const sandbox={pesca:null,pescaReg:reg,tienda:shop,amigos:{decoraciones:()=>[]},pezPorId,esBasura,premiosEspeciales,PECES_DE_PECERA:new Set(),mascota:{resultadoMinijuego(){}},diario:{anotarJuego(){},anotarHito(){}},ORDEN_LUGARES:[],cobrarRetos:()=>0,eventoDeseo(){},guardarTodo(){},setTimeout(){},vibrar(){},Sonido:{sonar(){}},controller:{},finDePartida(){}};
vm.runInNewContext(fn+'\nterminarPesca({peces:["kunpeng","bai_suzhen"],capturas:[],puntos:0});',sandbox);
assert.equal(shop.monedas-inicial,1500);
assert.deepEqual(reg.libro,{kunpeng:2,bai_suzhen:1});
vm.runInNewContext(fn+'\nterminarPesca({peces:["kunpeng","bai_suzhen"],capturas:[],puntos:0});',sandbox);
assert.equal(shop.monedas-inicial,2250);
assert.deepEqual(reg.libro,{kunpeng:3,bai_suzhen:2});
console.log("PASS: all repeat thresholds, pity gates, rewards, and actual settlement with existing history");
