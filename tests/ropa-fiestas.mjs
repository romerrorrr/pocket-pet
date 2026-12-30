import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import * as P from "../js/personaje.js";
import {accesorioDelDia} from "../js/fiesta_co.js";

const sw=readFileSync(new URL("../sw.js",import.meta.url),"utf8");
const clothes=(who,pose)=>P.capas("ojo_base_energia_alta.png","boca_base_feliz.png",pose,who)
    .filter(layer=>layer.tipo==="accesorio").map(layer=>layer.src);
for(const [date,auto] of [["2026-12-25","gorronoel"],["2026-12-31","amarillo"],["2027-01-01","amarillo"],["2027-01-02",null]]){
    const event=accesorioDelDia(new Date(date+"T12:00:00"));
    assert.equal(event,auto);
    P.ponerAccesorioDeFiesta(event);
    for(const who of P.IDS)for(const pose of ["parado","sentado","dormido"]){
        P.vestir({});
        const empty=clothes(who,pose);
        for(const path of empty)assert.ok(sw.includes('"./assets/'+path+'":'),date+": "+who+" "+path);
        assert.equal(empty.length,auto?1:0);
        if(auto==="amarillo")assert.deepEqual(empty,[who==="baozi"?"tienda/acc_amarillo_baozi.png":"tienda/acc_amarillo.png"]);
        const outfit={cabeza:"astas",cuerpo:"sueter"};
        P.vestir({[who]:outfit});
        const layers=clothes(who,pose);
        assert.equal(layers.length,2);
        assert.match(layers[0],/acc_sueter/);
        assert.match(layers[1],/acc_astas/);
        for(const path of layers)assert.ok(sw.includes('"./assets/'+path+'":'),path);
        const other=who==="baozi"?"mantou":"baozi";
        assert.equal(clothes(other,pose).length,empty.length);
        assert.deepEqual(P.conRopa({},who,()=>clothes(who,pose)),empty);
        assert.deepEqual(P.ropaDe(who),outfit);
        assert.deepEqual(clothes(who,pose),layers);
    }
}
console.log("PASS: both wardrobes, seasonal fallback, sprite assets, three poses and saved looks");
