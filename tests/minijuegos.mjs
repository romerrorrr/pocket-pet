import assert from "node:assert/strict";
import { CuadernoJuegos, semana, total } from "../js/minijuegos.js";
import { Festival, leerRecordFaroles } from "../js/faroles.js";
import { RETOS } from "../js/retos.js";
import { Tienda } from "../js/tienda.js";
import { pezPorId, fishingEvent } from "../js/pesca.js";
import { Escuela } from "../js/bar.js";
import { RIVALES } from "../js/tejo.js";

const old = {baozi_record_faroles_normal:"70000"};
globalThis.localStorage={getItem:k=>old[k]};
assert.equal(leerRecordFaroles(),0);
assert.equal(old.baozi_record_faroles_normal,"70000");
const check=(id,r)=>RETOS.find(x=>x.id===id).cumple(r);
assert.ok(check("f_treinta",{faroles:5,mejorFila:31}));
assert.ok(!check("p_cinco",{pecesLimpios:4,peces:Array(6)}));
const shop=new Tienda();
const pay=puntos=>shop.ganarPorJuego("snack",{puntos}).monedas;
assert.equal(pay(0),0);
assert.equal(pay(30),3);
assert.equal(pay(110),8);
assert.equal(pay(200),4);
for(let i=0;i<5;i++)assert.equal(pay(160),10);
assert.equal(pay(160),0);
assert.equal(shop.monedas,65);
shop.hoy.por.jugo_torre=1;
assert.notEqual(shop.ganarPorJuego("torre",{puntos:40}).como,"primera");
const day="2026-12-30";
assert.equal(semana("2027-01-03"),"2026-12-28");
const book=new CuadernoJuegos();
const win=(rival,local=false,date=day)=>book.play("tejo",{gano:true,completo:true,rival,local},date);
win("mimi");win("mimi");win("chef");win("usagi",true);
assert.equal(book.best.tejo.cup,0);
win("usagi");win("critico");
assert.equal(book.best.tejo.cup,1);
win("chef",false,"2027-01-04");
assert.deepEqual(book.wins,["chef"]);
book.sync([pezPorId("hilo_rojo")],new Escuela(),{},49);
assert.equal(book.best.pesca.sky,1);
for(let i=0;i<101;i++)book.play("pesca",{pecesLimpios:1,capturas:[{id:"hilo_rojo",cm:55}],moment:"dia"},day,pezPorId);
for(let market=0;market<4;market++)book.play("snack",{market,pedidos:1},day);
const saved=new CuadernoJuegos(JSON.parse(JSON.stringify(book)));
assert.equal(saved.cards.length,100);
assert.equal(saved.best.snack.markets,4);
assert.equal(saved.earned,book.earned);
assert.equal(total,57);
for(const tab of ["games","cup","album"])assert.ok(!saved.html(tab,s=>s,pezPorId,{},RIVALES,day).includes("undefined"));
// Every page of the section: valid markup, drawings that exist and one stamp per goal.
const {existsSync,readFileSync}=await import("node:fs");
const hoja=readFileSync(new URL("../assets/juegos/sellos.png",import.meta.url));
assert.deepEqual([hoja.readUInt32BE(16),hoja.readUInt32BE(20)],[310,217]);
let metas=0;
for(const tab of ["games","cup","album","pesca","torre","snack","faroles","tejo","rana","bar"]){
    const html=saved.html(tab,s=>"assets/"+s,pezPorId,{},RIVALES,day);
    assert.ok(!/undefined|NaN|--i:-1|--f:-1/.test(html),tab);
    assert.ok(html.includes('id="btn-col-volver"'));
    metas+=html.split('class="mj-meta').length-1;
    for(const [,f] of html.matchAll(/(?:src|srcset)="([^" ]+)/g)) assert.ok(existsSync(new URL("../"+f,import.meta.url)),f);
}
assert.equal(metas,total);
assert.ok(new CuadernoJuegos().html("album",s=>s,pezPorId,{},RIVALES,day).includes("mj-vacio"));
const events=new Set(Array.from({length:100},(_,i)=>fishingEvent(String(i),"rio","noche",false)));
assert.equal(events.size,3);
console.log("PASS: fair payouts, legacy lantern scores, goals, cup, catch album and save roundtrip");

const festival=new Festival(), line=[], head={x:15,y:99};
for(let i=1;i<=15;i++){
    festival.catchLight({},100*i);
    assert.equal(festival.combo,2**Math.floor(i/3));
}
festival.tick(4700);
assert.equal(festival.combo,1);
function collect(f,t){
    const bundle=festival.catchLight(f,t);
    festival.append(line,bundle,head);
    return bundle.gain;
}
collect({oro:true},5000);
assert.equal(festival.points,3);
const cut=festival.cut(line,0);
assert.equal(festival.points,0);
for(const light of cut) collect({...light,vuelto:true},5000);
assert.equal(festival.points,9);
assert.equal(festival.fevers,1);
assert.equal(festival.ends.fever,12000);
const red=collect({power:"double"},5100);
assert.equal(red,2*2*2);
assert.equal(festival.ends.double,10100);
const [loose]=festival.cut(line,9);
assert.equal(collect(loose,5200),red);
for(const power of ["magnet","ice"]){
    collect({power},5500);
    assert.equal(festival.ends[power],10500);
}
festival.cut(line,0);
collect({oro:true},13000);
for(let i=0;i<10;i++){
    const dropped=festival.cut(line,0);
    assert.equal(festival.points,0);
    for(const f of dropped)collect({...f,vuelto:true},15000+i*2000);
    assert.equal(festival.points,3**(i+2));
    assert.equal(festival.lights,festival.points);
    assert.ok(line.length<=36);
}
const peak=festival.points;
const last=festival.cut(line,5);
assert.equal(festival.points,peak-last.reduce((n,f)=>n+f.value,0));
assert.equal(festival.peak,peak);
assert.ok(festival.points<peak);
assert.equal(festival.combo,32);
const payLights=(faroles,puntos)=>new Tienda().ganarPorJuego("faroles",{faroles,puntos}).monedas;
assert.equal(payLights(10,festival.points),5);
assert.equal(payLights(1000,festival.points),15);
assert.equal(payLights(0,festival.points),0);
console.log("PASS: Festival combo, golden rescues, timed bonuses, bounded tail and separate payouts");
