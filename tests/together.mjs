import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {DatabaseSync} from "node:sqlite";
import {relay,digest} from "../supabase/functions/together/relay.js";
import {Link} from "../js/togetherLink.js";
import {steps,challenge} from "../js/together.js";
import {PreguntasPareja,preguntaCompartida} from "../js/preguntas.js";

const db=new DatabaseSync(":memory:");
const migration=readFileSync(new URL("../supabase/migrations/202612300001_together.sql",import.meta.url),"utf8");
db.exec("pragma foreign_keys=ON;attach database ':memory:' as pocket_pair;"+migration.split("-- Only the project owner")[0]
    .replace(/^(create schema|revoke|alter table).*$/gm,"").replace("references pocket_pair.link","references link")
    .replace("gate_check on pocket_pair.post","pocket_pair.gate_check on post"));
const query=async(q,...params)=>db.prepare(q).all(...params);
const code=crypto.randomUUID(),hash=await digest(code);
let now=Date.now(),lost=false;
async function send(body){
    const res=await relay(query,body,hash,now);
    if(lost){lost=false;throw Error("network")}
    return res;
}
function phone(){
    let data,mail=new Map();
    return new Link({load:async()=>structuredClone([data,[...mail.values()]]),save:async(prev,next,items)=>{
        assert.equal(prev?.rev,data?.rev);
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
console.log("PASS: Together pairing, privacy, old answers, offline deduplication, photos, gifts, capsule, goals and unlink");
