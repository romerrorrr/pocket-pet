import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
globalThis.localStorage={getItem:()=> "0"};
const {PECES, reproducirCaptura, pistaDe, notaDe}=await import("../js/pesca.js");
const {htmlDetallePez}=await import("../js/render.js");
// Use the actual shared cinematic code with a lightweight canvas/DOM and virtual clock.
// It executes all frames (including the three real celestial prologues and five eternals).
let now=0, frames=[], timers=new Map(), next=0, draws=0;
globalThis.performance={now:()=>now};
globalThis.requestAnimationFrame=f=>{frames.push(f);return ++next};
globalThis.setTimeout=(cb,ms)=>{let id=++next;timers.set(id,{cb,at:now+Math.max(0,ms||0)});return id};
globalThis.clearTimeout=id=>timers.delete(id);
globalThis.window={devicePixelRatio:1};
globalThis.matchMedia=()=>({matches:false});
const pixels=(w,h)=>({width:w,height:h,data:new Uint8ClampedArray(Math.max(0,w*h*4)).fill(200)});
const gradient={addColorStop(){}};
function canvasContext(canvas){
    return new Proxy({canvas,createImageData:pixels,getImageData:(_x,_y,w,h)=>pixels(w,h),createRadialGradient:()=>gradient,createLinearGradient:()=>gradient,measureText:()=>({width:10})},{
        get(target,k){if(!(k in target))target[k]=()=>{draws++};return target[k]}
    });
}
class Element{
    constructor(tag="div"){this.tagName=tag;this.children=[];this.nodes=new Map();this.events=new Map();this.style={};this.clientWidth=740;this.clientHeight=340;this.width=740;this.height=340;this.isConnected=true;this.classList={add(){},remove(){},toggle(){},contains(){return false}}}
    appendChild(el){el.parentElement=this;el.isConnected=true;this.children.push(el);return el}
    after(el){this.parentElement?.appendChild(el)}
    querySelector(sel){if(!this.nodes.has(sel)){const el=new Element(sel.includes("canvas")||/lienzo|prologo|amantes|particulas|fx|hilo/.test(sel)?"canvas":"div");el.parentElement=this;this.nodes.set(sel,el)}return this.nodes.get(sel)}
    querySelectorAll(){return []}
    getContext(){return this.ctx??=canvasContext(this)}
    addEventListener(k,f){this.events.set(k,f)}
    removeEventListener(k){this.events.delete(k)}
    remove(){this.isConnected=false;this.parentElement?.children.splice(this.parentElement.children.indexOf(this),1)}
    getBoundingClientRect(){return {width:this.clientWidth,height:this.clientHeight,left:0,top:0}}
}
globalThis.document={createElement:tag=>new Element(tag)};
globalThis.Image=class extends Element {constructor(){super("img");this.complete=true;this.naturalWidth=128;this.naturalHeight=128;this.width=128;this.height=128}};
const advance=(ms)=>{
    now+=ms;
    for(const [key,q] of [...timers]) if(q.at<=now){timers.delete(key);q.cb()}
    const queue=frames;frames=[];for(const f of queue)f(now);
};
const specials=PECES.filter(p=>p.mitico);
assert.equal(specials.length,16);
for(const p of specials){
    now=0;frames=[];timers.clear();draws=0;
    const area=new Element(), libro={[p.id]:2}, before=JSON.stringify(libro), sounds=[];
    let closed=0;
    assert.equal(reproducirCaptura(area,p.id,{libro:{},arte:x=>x}),null);
    assert.equal(reproducirCaptura(area,"carpa",{libro:{carpa:1},arte:x=>x}),null);
    const scene=reproducirCaptura(area,p.id,{libro,arte:x=>x,sonar:s=>sounds.push(s),alCerrar:()=>closed++});
    assert.ok(scene);
    assert.match(scene.innerHTML,/MEMORY/);
    assert.match(scene.innerHTML,/From your collection/);
    assert.doesNotMatch(scene.innerHTML,/\+\d+ coins|a scroll for Our Room|Red Thread Charm for your room/);
    const card={...p,pista:pistaDe(p),nota:notaDe(p.id),n:2};
    assert.match(htmlDetallePez(card),/data-replay-catch/);
    assert.doesNotMatch(htmlDetallePez({...card,n:0}),/data-replay-catch/);
    // Advance through every phase, with elapsed frames small enough for particle effects.
    for(let i=0;i<50;i++)advance(500);
    if(p.celestial)assert.ok(draws>0,p.id+" renders frames");
    // A normal tap after playback closes and cannot fire twice.
    scene.events.get("pointerdown")({preventDefault(){},stopPropagation(){}});
    advance(800);
    assert.equal(closed,1,p.id);
    assert.equal(scene.isConnected,false,p.id);
    assert.equal(JSON.stringify(libro),before);
    assert.ok(!sounds.includes("moneda"));
    const again=reproducirCaptura(area,p.id,{libro,arte:x=>x,alCerrar:()=>closed++});
    advance(500);again.cancelar();advance(800);
    assert.equal(closed,2);
    assert.equal(again.isConnected,false);
    assert.equal(JSON.stringify(libro),before);
}
const common=PECES.find(p=>p.id==="carpa");
assert.doesNotMatch(htmlDetallePez({...common,pista:pistaDe(common),n:4}),/data-replay-catch/);
const main=readFileSync(new URL("../js/main.js",import.meta.url),"utf8");
const handler=main.slice(main.indexOf("const repetir = detalle.querySelector"),main.indexOf("document.getElementById(\"btn-libro-cerrar\")"));
assert.match(handler,/reproducirCaptura\(sala, p.id/);
assert.doesNotMatch(handler,/terminarPesca|tienda\.ganar|guardarTodo|pescaReg\.libro\[.*\]\s*=/);
console.log("PASS: all 16 captured specials replay original shared cinematics, locked cards hidden, replay/cancel no rewards");
