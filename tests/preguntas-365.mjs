import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { PREGUNTAS as pareja, PreguntasPareja, preguntaPorId, HORA_PREGUNTA } from "../js/preguntas.js";
import { PREGUNTAS as diario, Diario, preguntaDelDia } from "../js/diario.js";
const hash=x=>createHash("sha256").update(JSON.stringify(x)).digest("hex");
// Fingerprints of the exact original lists before expansion: old IDs and text are untouchable.
assert.equal(hash(pareja.slice(0,100)),"8c41ed57587ee58d419096684f6c40a32cb7d929b82b609bc827fb2a9235f793");
assert.equal(hash(diario.slice(0,28)),"715f73a196c3d3a58a247e4679407d43825745bd70be85b0afb80d6de132d182");
assert.equal(HORA_PREGUNTA,22);
assert.equal(pareja.length,365);assert.equal(diario.length,365);
assert.equal(new Set(pareja.map(q=>q.id)).size,365);
assert.equal(new Set(pareja.map(q=>q.texto)).size,365);
assert.equal(new Set(diario).size,365);
assert.equal(pareja.filter(q=>q.tipo==="quien").length,105);
assert.equal(pareja.filter(q=>q.tipo==="abierta").length,260);
const fecha=i=>new Date(Date.UTC(2026,11,28+i)).toISOString().slice(0,10);
let p=new PreguntasPareja(867);
const usadas=[];
for(let i=0;i<730;i++){
    const dia=fecha(i),q=p.deLaNoche(dia);
    assert.equal(p.deLaNoche(dia).id,q.id);
    p.responder(dia,{respuesta:q.tipo==="quien"?"ambos":null,nota:"A memory"});
    usadas.push(q.id);
    if(i%31===0)p=PreguntasPareja.desdeObjeto(JSON.parse(JSON.stringify(p.aObjeto())));
    assert.equal(p.respondida(dia).nota,"A memory");
}
assert.equal(new Set(usadas.slice(0,365)).size,365);
assert.equal(new Set(usadas.slice(365)).size,365);
assert.notEqual(usadas[364],usadas[365]);
// Realistic older save: all old questions used; their answers and indexes survive.
const anterior={semilla:42,ronda:0,usadas:pareja.slice(0,100).map(q=>q.id),porDia:{"2026-09-01":{id:"q1",respuesta:"ambos",nota:"Our old memory",t:123}}};
const migrado=PreguntasPareja.desdeObjeto(anterior);
assert.equal(migrado.respondida("2026-09-01").nota,"Our old memory");
assert.equal(migrado.respondida("2026-09-01").pregunta.texto,preguntaPorId("q1").texto);
for(let i=0;i<265;i++)assert.ok(Number(migrado.deLaNoche(fecha(i)).id.slice(1))>100);
assert.equal(migrado.usadas.length,365);
for(let offset of [-400,0,60,365,730]){
    const ciclo=Array.from({length:365},(_,i)=>preguntaDelDia(fecha(i+offset)));
    assert.equal(new Set(ciclo).size,365);
}
assert.ok(!diario.slice(0,28).includes(preguntaDelDia(fecha(0))));
const d=Diario.desdeObjeto({entradas:[{fecha:"2026-12-20",texto:"A memory",pregunta:diario[0],animo:"bien"}]});
assert.equal(d.entrada("2026-12-20").pregunta,diario[0]);
d.escribirDia("2026-12-20",{texto:"Edited"});
assert.equal(d.entrada("2026-12-20").pregunta,diario[0]);
const f=new Date(2026,11,20,20);
d.escribirHoy({texto:"Edited again",pregunta:preguntaDelDia("2026-12-20")},f);
assert.equal(d.entrada("2026-12-20").pregunta,diario[0]);
d.escribirHoy({texto:"A new day"},new Date(2026,11,28,22));
assert.equal(d.entrada("2026-12-28").pregunta,preguntaDelDia("2026-12-28"));
assert.equal(Diario.desdeObjeto(d.aObjeto()).entrada("2026-12-20").pregunta,diario[0]);
console.log("PASS: 730 unique prompts, old IDs/text, saved answers, two full couple cycles, calendar leap/DST-safe cycle, old journal edits.");
