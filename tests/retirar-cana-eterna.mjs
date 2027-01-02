import assert from "node:assert/strict";
import { CANAS, ORDEN_CANAS, elegirPez, PROB_ETERNO } from "../js/pesca.js";
import { Tienda, porId } from "../js/tienda.js";
const now=new Date(2027,0,2,23).getTime();
assert.equal(porId("cana_eterna"),null);
assert.equal(ORDEN_CANAS.at(-1),"cana_jade");
assert.equal(CANAS.cana_eterna,undefined);
for(const [compradas,coins] of [[["cana_eterna"],1300],[["cana_jade","cana_eterna"],3100],[["cana_oro"],100],[[],100]]){
    const original={monedas:100,ganadas:6000,compradas,meta:"cana_eterna",todoDesbloqueado:true};
    const store=Tienda.desdeObjeto(original,now);
    assert.equal(store.monedas,coins);
    assert.equal(store.ganadas,6000);
    assert.ok(!store.tiene("cana_eterna"));
    assert.ok(!store.disponibles(now).some(c=>c.id==="cana_eterna"));
    assert.equal(store.comprar("cana_eterna",now),"no-esta");
    if(compradas.includes("cana_eterna")) assert.ok(store.tiene("cana_jade"));
    const loaded=Tienda.desdeObjeto(JSON.parse(JSON.stringify(store.aObjeto())),now);
    assert.equal(loaded.monedas,coins);
    assert.equal(loaded.ganadas,6000);
    assert.ok(!loaded.tiene("cana_eterna"));
}
const ctx={lugar:"lago",momento:"noche",cana:"cana_jade"};
const p=PROB_ETERNO*1.61;
assert.equal(elegirPez(ctx,()=>1-p*.99).id,"kunpeng");
assert.notEqual(elegirPez(ctx,()=>1-p*1.01).id,"kunpeng");
assert.notEqual(elegirPez({...ctx,cana:"cana_eterna"},()=>1-p*1.01).id,"kunpeng");
console.log("PASS: retired rod not sold or equipped, saved purchases migrated once, Jade odds");
