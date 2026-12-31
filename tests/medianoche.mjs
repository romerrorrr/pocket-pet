import assert from "node:assert/strict";
import {fechaFiesta, recuerdos} from "../js/medianoche.js";
import * as F from "../js/fiesta_co.js";
import * as dates from "../js/fiestas.js";

const local = s=>new Date(s);
for(const [time,eve,live,jan] of [
    ["2026-12-31T23:54:59",false,false,false],
    ["2026-12-31T23:55:00",true,false,false],
    ["2026-12-31T23:59:49",true,false,false],
    ["2026-12-31T23:59:50",true,true,false],
    ["2026-12-31T23:59:59",true,true,false],
    ["2027-01-01T00:00:00",false,false,true],
    ["2027-01-01T00:15:00",false,false,true],
    ["2027-01-01T23:59:59",false,false,true],
    ["2027-01-02T00:00:00",false,false,false]
]){
    const d=local(time), a=fechaFiesta(d);
    assert.deepEqual([a.eve,a.live,a.jan],[eve,live,jan],time);
    assert.equal(dates.esCincoPaLasDoce(d),eve);
    if(eve||jan)assert.equal(a.zero,local("2027-01-01T00:00").getTime());
}
const previous={uvas:{2026:{comidas:7,t:10}},maleta:{2026:9},viejo:{2026:{atras:[],deseos:["a wish"]}}};
F.desdeObjeto(previous);
assert.deepEqual(F.postales(),{});
F.postales()[2027]={wish:"private",sent:true};
const save=F.aObjeto();
F.desdeObjeto(save);
assert.deepEqual(F.aObjeto(),save);
assert(F.jugoUvas(2026));
assert(!F.jugoUvas(2027));
assert(F.estadoParaPieza(local("2027-01-01T23:59")).maleta);
assert(!F.estadoParaPieza(local("2027-01-02T00:00")).maleta);
const r=recuerdos(2027,[{fecha:"2026-12-31",pasos:700,hitos:["One memory"]},{fecha:"2027-01-01",pasos:4}],
    {"2026-12-01":{t:0},"2026-12-30":{t:5},"2027-01-01":{t:12}},
    [{dia:"2026-12-30"},{dia:"2027-01-01"}],71);
assert.deepEqual(r,{days:1,steps:700,photos:1,answers:1,fish:71,highlights:[["12-31","One memory"]]});
console.log("PASS: civil clock, late entry, year boundaries, archive, journal stats, suitcase and old saves");
