import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Tienda } from "../js/tienda.js";
import { compartenEspacio, ponerRecuerdos } from "../js/decoEspacios.js";
const source=readFileSync(new URL("../js/main.js",import.meta.url),"utf8");
assert.doesNotMatch(source,/\bwindow\.(alert|confirm|prompt)\(/);
assert.match(source,/!await confirmar\(`Place/);
assert.match(source,/!await confirmar\("Restore this backup\?"/);
assert.doesNotMatch(source,/abrirMoverDecos|posicionesDeco/);
assert.doesNotMatch(readFileSync(new URL("../js/render.js",import.meta.url),"utf8"),/data-mover-decos/);
// A save from the temporary editor is readable. Fixed slots win; ownership, coins,
// and per-room stored flags are still preserved even if old custom positions exist.
ponerRecuerdos(false);
const t=Tienda.desdeObjeto({compradas:["saco","estufa","tanuki"],monedas:89,
    decosPorCuarto:{depto:{saco:true,estufa:true,tanuki:false}},
    posicionesPorCuarto:{depto:{saco:[30,133],estufa:[290,120]}}});
assert.equal(t.monedas,89);assert.ok(t.tiene("saco")&&t.tiene("estufa")&&t.tiene("tanuki"));
assert.ok(!t.estaPuesta("tanuki","depto"));
assert.ok(compartenEspacio("depto","saco","estufa"));
assert.deepEqual(t.decosVisibles(t.decoraciones()),["estufa"]);
assert.ok(t.tiene("saco")&&!t.estaPuesta("saco"));
t.alternarDeco("saco");
assert.deepEqual(t.decosVisibles(t.decoraciones()),["saco"]);
assert.ok(t.tiene("estufa")&&!t.estaPuesta("estufa"));
assert.equal(t.aObjeto().posicionesPorCuarto,undefined);
console.log("PASS: fixed room slots, legacy editor save, ownership/coins, replacement confirmation and no native dialogs.");

// Exercise the dialog module's real callbacks using a minimal DOM double.
class El {
    constructor(tag){this.tagName=tag;this.children=[];this.events={};this.dataset={};this.attributes={};this.isConnected=true;this.open=false;this.value="";}
    append(...children){this.children.push(...children);}
    setAttribute(k,v){this.attributes[k]=v;}
    addEventListener(k,fn){this.events[k]=fn;}
    dispatch(k){this.events[k]?.({preventDefault(){}});}
    focus(){document.activeElement=this;}
    closest(){return null;}
    showModal(){this.open=true;}
    close(){this.open=false;this.dispatch("close");}
    remove(){this.isConnected=false;document.body.children=document.body.children.filter(x=>x!==this);}
}
const body=new El("body"),focus=new El("button");
globalThis.document={body,activeElement:focus,createElement:t=>new El(t)};
const {confirmar,pedirNota,informar}=await import("../js/avisos.js");
const botones=()=>body.children[0].children[0].children.at(-1).children;
let pending=confirmar("Place Tanuki?","Will replace the bowl.",{aceptar:"Place"});
assert.equal(body.children[0].className,"aviso-juego");
assert.equal(body.children[0].open,true);
assert.equal(botones()[0].textContent,"Cancel");assert.equal(botones()[1].textContent,"Place");
assert.equal(await confirmar("Another?","No."),false);
botones()[0].dispatch("click");assert.equal(await pending,false);assert.equal(body.children.length,0);
pending=confirmar("Restore this backup?","Progress is replaced.",{aceptar:"Restore",peligro:true});
assert.match(botones()[1].className,/boton-peligro/);
botones()[1].dispatch("click");assert.equal(await pending,true);
pending=pedirNota("Letter","Only this text is shared.","hello");
const textarea=body.children[0].children[0].children.find(x=>x.tagName==="textarea");
assert.equal(textarea.maxLength,500);textarea.value="a little memory ♥";
textarea.dispatch("input");botones()[1].dispatch("click");assert.equal(await pending,"a little memory ♥");
pending=pedirNota("Letter","Only this text is shared.","hello");
body.children[0].dispatch("cancel");assert.equal(await pending,null);
pending=informar("Notice","Message");botones()[0].dispatch("click");assert.equal(await pending,true);
assert.equal(body.children.length,0);
console.log("PASS: dialog confirmation, cancellation, destructive button, note and close callbacks (DOM double).");
