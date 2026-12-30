import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {DatabaseSync} from "node:sqlite";
import {relay,digest} from "../supabase/functions/together/relay.js";
import {Link} from "../js/togetherLink.js";
import {steps,challenge} from "../js/together.js";
import {worth,wants,wishes,drawing,pack,unpack,fill,blank,tree,trip,LEGS,TRIP,clock,canOpen,monthTogether,DW,DH} from "../js/togetherLogic.js";
import {PreguntasPareja,preguntaCompartida} from "../js/preguntas.js";

const db=new DatabaseSync(":memory:");
const sqlite=file=>readFileSync(new URL("../supabase/migrations/"+file,import.meta.url),"utf8").split("-- Only the project owner")[0]
    .replace(/^(create schema|revoke|alter table).*$/gm,"").replace(/references pocket_pair\./g,"references ")
    .replace("gate_check on pocket_pair.post","pocket_pair.gate_check on post");
// The second file is complete on its own: it is the only one a new installation needs.
db.exec("pragma foreign_keys=ON;attach database ':memory:' as pocket_pair;"+sqlite("202701010001_together_gifts.sql"));
{
    const old=new DatabaseSync(":memory:");
    old.exec("attach database ':memory:' as pocket_pair;"+sqlite("202612300001_together.sql"));
    old.exec("alter table pocket_pair.post add column made bigint not null default 0;"+sqlite("202701010001_together_gifts.sql")+sqlite("202701010001_together_gifts.sql"));
}
const query=async(q,...params)=>db.prepare(q).all(...params);
const code=crypto.randomUUID(),hash=await digest(code);
let now=Date.now(),lost=false;
async function send(body){
    const res=await relay(query,body,hash,now);
    if(lost){lost=false;throw Error("network")}
    return res;
}
function phone(){
    let data,book,mail=new Map();
    return new Link({load:async()=>structuredClone([data,[...mail.values()],book]),save:async(prev,next,items,photos,ledger)=>{
        assert.equal(prev?.rev,data?.rev);
        if(ledger)book=structuredClone(ledger);
        data=structuredClone(next);
        if(!data||data.removing)mail.clear();
        for(const x of items)mail.set(x.seq,x);
    }},send).init();
}
const a=await phone(),b=await phone(),c=await phone();
await assert.rejects(c.create("wrong"),/denied/);assert.ok(!c.state);
await c.create(code);
now+=601000;
await assert.rejects(b.join(c.invitation),/expired/);
await assert.rejects(c.sync(),/expired/);
await a.create(code);const invite=a.invitation;
await b.join(invite);
await assert.rejects(a.approve(b.state.pin==="111111"?"222222":"111111"),/pin/);
await assert.rejects(a.enqueue({type:"message"}),/unlinked/);
await a.approve(b.state.pin);await b.sync();
assert.ok(a.linked&&b.linked);
assert.deepEqual(a.state.prefs,{});
await assert.rejects(c.join(invite),/denied/);
await assert.rejects(send({op:"sync",pair:a.state.pair,secret:"0".repeat(64),cursor:0,posts:[]}),/denied/);
const day="2026-12-30",q=preguntaCompartida(a.state.pair,day);
const old=new PreguntasPareja(12);
old.responder(day,{nota:"my private answer"});
const snapshot=JSON.stringify(old.aObjeto());
old.deLaNoche(day,q);assert.equal(JSON.stringify(old.aObjeto()),snapshot);
assert.equal(new PreguntasPareja(9123).deLaNoche(day,q).id,new PreguntasPareja(102).deLaNoche(day,preguntaCompartida(b.state.pair,day)).id);
await a.enqueue({type:"answer",day,q,text:"secret reply"});
await a.enqueue({type:"capsule",day,text:"wait a bit"},now+10000);
await a.enqueue({type:"gift",day,item:"arepa"});
await assert.rejects(a.enqueue({type:"gift",day,item:"arepa"}),/daily/);
lost=true;
await assert.rejects(a.sync(),/network/);
assert.equal(a.state.queue.length,3);
await a.init();await a.sync();
assert.equal(a.mail.length,2);
assert.equal((await query("select * from pocket_pair.post")).length,3);
assert.ok(!JSON.stringify(await query("select * from pocket_pair.post")).includes("secret reply"));
await b.sync();assert.deepEqual(b.mail.map(x=>x.data.type),["gift"]);
await b.enqueue({type:"answer",day,q,text:"hello"});
await b.sync();assert.equal(b.mail[0].data.text,"secret reply");
now+=11000;await b.sync();assert.equal(b.mail[1].data.type,"capsule");
await b.enqueue({type:"photo",day,src:"a".repeat(150000)});
await b.sync();await a.sync();assert.equal(a.mail.at(-1).data.src.length,150000);
const [row]=await query("select * from pocket_pair.post where seq=1");
await assert.rejects(a.read([{...row,sender:"b"}]),/integrity/);
const records=[3,7,4].map((n,i)=>({mine:i<2,data:{type:"steps",day,n}}));
assert.deepEqual(steps(records),[7,4]);
assert.deepEqual(challenge(["tejo","rana","rana","bar"].map((game,i)=>({mine:true,data:{type:"round",day:["2026-12-28","2026-12-29",day,day][i],game}})),day).counts,[3,0]);
await a.leave();assert.ok(!a.state.key);assert.equal(a.mail.length,0);
await a.sync();await b.sync();assert.ok(!b.state&&!a.state);
assert.equal((await query("select * from pocket_pair.post")).length,0);

// Coins and presents: one result for each, whatever the network does.
const WEEK=7*86400000;
await a.create(code);await b.join(a.invitation);await a.approve(b.state.pin);await b.sync();
const pay=(from,coins,data={},opens=0)=>from.enqueue({type:"envelope",day,n:coins,at:now,...data},opens,{coins:-coins});
const take=(x,phone,n)=>phone.settle([{id:x,sender:phone.state.role==="a"?"b":"a"}],(state,id)=>state==="opened"?{["r"+id]:{coins:n}}:null);
const one=await pay(a,52);
assert.equal(a.book["s"+one].coins,-52);
await a.sync();await b.sync();
assert.equal(a.state.v,2);
lost=true;await assert.rejects(take(one,b,52),/network/);assert.ok(!b.book["r"+one]);
assert.deepEqual(await take(one,b,52),{[one]:"opened"});
assert.deepEqual(await take(one,b,52),{[one]:"opened"});
assert.equal(Object.keys(b.book).length,1);
assert.deepEqual(await a.settle([{id:one,sender:"a"}],()=>null),{[one]:"opened"});
// Not before seven days, and then only once.
const two=await pay(a,88);await a.sync();await b.sync();
assert.deepEqual(await a.settle([{id:two,sender:"a"}],()=>null),{[two]:"wait"});
await a.comeBack(now+WEEK-1);assert.ok(!a.book["b"+two]);
now+=WEEK+60000;
await a.comeBack(now);
assert.equal(a.book["b"+two].coins,88);assert.equal(a.book["b"+one].coins,0);
assert.deepEqual(await take(two,b,88),{[two]:"returned"});assert.ok(!b.book["r"+two]);
const before=JSON.stringify(a.book);await a.comeBack(now);await a.init();assert.equal(JSON.stringify(a.book),before);
// A scheduled present stays closed until its day and gets its seven days after it.
const three=await pay(a,99,{},now+20*86400000);await a.sync();await b.sync();
assert.ok(!b.mail.some(x=>x.id===three));assert.ok(a.waiting.some(x=>x.id===three));
assert.deepEqual(await take(three,b,99),{[three]:"wait"});
now+=21*86400000;await b.sync();assert.ok(b.mail.some(x=>x.id===three));
await a.comeBack(now);assert.ok(!a.book["b"+three]);
assert.deepEqual(worth(b.mail.find(x=>x.id===three),b,now),{opened:false,returned:false,days:6});
await assert.rejects(send({op:"sync",pair:a.state.pair,secret:a.state.secret,cursor:0,posts:[],claims:[{id:three,sender:"x"}]}),/denied/);
// Ending the pair returns what nobody opened, to the one who paid.
const four=await pay(b,20);await b.sync();await a.sync();await take(four,a,20);
await a.enqueue({type:"opened",day,ref:four});await a.sync();await b.sync();assert.ok(b.opened(four));
await a.leave();assert.equal(a.book["b"+three].coins,99);await a.sync();await b.sync();
assert.ok(!b.book["b"+four]);assert.equal((await query("select * from pocket_pair.settle")).length,0);
assert.deepEqual((await b.init()).book,b.book);

// Pages
const mail=(mine,data,id="x")=>({mine,id,data:{day,...data}});
assert.deepEqual(wants([mail(true,{type:"want",id:"luna",on:true}),mail(true,{type:"want",id:"te",on:true}),mail(true,{type:"want",id:"luna",on:false})],true),["te"]);
assert.equal(wishes([mail(true,{type:"wish",text:"See snow"},"w1"),mail(false,{type:"wishdone",ref:"w1"})])[0].done,day);
const px=unpack(blank());px[5]="e0445a";
const art=pack(px);assert.deepEqual(drawing(art),art);assert.deepEqual(unpack(art),px);
for(const bad of [{...art,p:art.p+"0"},{...art,c:["red"]},{...art,p:"z".repeat(DW*DH)},{c:[],p:""},null])assert.equal(drawing(bad),null);
assert.equal(new Set(fill(px,0,"3f4fa8")).size,2);assert.equal(px[0],"fff6e2");
const water=[[true,1],[false,1],[true,2],[false,3],[true,3]].map(([m,d])=>({mine:m,data:{type:"water",day:"2027-01-0"+d}}));
assert.deepEqual(tree(water,"2027-01-02"),{both:2,stage:1,next:3,me:true,you:false});
assert.equal(LEGS.length,TRIP.length);assert.equal(trip(0).at,0);assert.equal(trip(1e12).next,null);
assert.equal(trip(100000).next.id,"suzhou");
assert.equal(clock({tz:"America/Bogota"},new Date("2027-01-01T03:00:00Z")).time,"22:00");
assert.equal(clock({tz:"Nowhere/Else"}),null);
assert.ok(canOpen("sleep",{hour:23})&&!canOpen("sleep",{hour:12})&&!canOpen("rain",{hour:1,rain:false})&&canOpen("miss",{}));
assert.equal(monthTogether([mail(true,{type:"steps",n:4})],"2026-12"),null);
assert.equal(monthTogether([mail(false,{type:"letter",text:"hi"})],"2026-12").note,"hi");
console.log("PASS: envelopes and presents settle once, return after seven days, and survive retries and unlinking; Together pages");
console.log("PASS: Together pairing, privacy, old answers, offline deduplication, photos, gifts, capsule, goals and unlink");
