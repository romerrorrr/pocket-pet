import assert from "node:assert/strict";
import {MASCOTAS, COSITAS} from "../js/mascotas.js";
import {avanzar, vidaInicial, perfiles, sitios, pasillo} from "../js/vidaMascotas.js";

const objetos = ["mesita","balde","radio","tele","heladera","farol"].map((id,i)=>({
    id,l:50+i*40,r:70+i*40,y:130,deco:i===5,fijo:i!==5,suelo:i===5
}));
const amigo={x:196,dir:1};
const mesa=[82,112,140,134];
assert.deepEqual(Object.keys(perfiles).sort(),Object.keys(MASCOTAS).sort());
assert.equal(new Set(Object.values(perfiles).map(a=>a[0])).size,10);
const azar=Math.random;
let seed=41;
Math.random=()=> (seed=seed*16807%2147483647)/2147483647;
try {
    for(const [id,[rasgo,articulo]] of Object.entries(perfiles)){
        const w=MASCOTAS[id].w;
        assert.ok(COSITAS.includes(articulo));
        assert.ok(COSITAS.includes(MASCOTAS[id].comidas[0]));
        const libres=sitios(w,objetos,[255,152]);
        assert.ok(libres.every(x=>x<=250-w/2-2 || x>=270+w/2+2));
        const mundo=()=>({libres,objetos,amigo,mesa});
        const p=vidaInicial(id,152);
        const vistos=new Set();
        for(let i=0;i<1800;i++){
            const x=p.x;
            avanzar(p,100,mundo,false,false,false);
            assert.ok(p.x>=47 && p.x<=313 && Math.abs(p.x-x)<12,id);
            if(p.accion) vistos.add(p.accion.tipo);
            if(p.fondo===1) vistos.add("oculta");
            if(p.brillo) vistos.add(p.accion.objeto.id);
            if(p.juguete) vistos.add(p.juguete.id);
        }
        for(const k of [rasgo,articulo,"oculta","farol","jugar","mirar"])
            assert.ok(vistos.has(k),id+" "+k);
        for(const flags of [[false,false,true],[false,true,false],[true,false,false]]){
            p.accion=null;p.ronda=["esconder"];p.espera=0;
            avanzar(p,100,mundo,false,false,false);
            assert.ok(p.accion);
            avanzar(p,100,mundo,...flags);
            assert.equal(p.accion,null);
            assert.equal(p.fondo,0);
            assert.equal(p.pose,flags[1]?"dormida":"quieta");
        }
        const lleno=sitios(w,[{l:30,r:330,suelo:true}],[]);
        assert.equal(lleno.length,1);
        for(let i=0;i<600;i++) avanzar(p,150,()=>({...mundo(),libres:lleno}),false,false,false);
        assert.ok(Number.isFinite(p.x));
    }
    const dog=vidaInicial("perro",120);
    amigo.paso={tipo:"caminar"};
    avanzar(dog,100,()=>({amigo}),false,false,false);
    assert.ok(dog.x>120);
} finally {Math.random=azar}
console.log("10 mascotas: rutinas, juguetes, escondite, decoraciones, pausas y espacio reducido OK");

amigo.paso=null;
// A clear destination on the opposite side of furniture is not a clear path.
for (const [id,{w}] of Object.entries(MASCOTAS)) {
    for (const [x,asientos] of [[142,[196,250]],[246,[168,220]],[276,[168,238]],[null,[196]]]) {
        const suelo=x ? [{l:x-2,r:x+23,suelo:true}] : [];
        const muebles=[{id:"mesita",l:82,r:140,y:130,fijo:true},...suelo];
        const zona=pasillo(w,muebles,mesa,asientos,[158,306,52]);
        const mundo=()=>({...zona,amigo,mesa,objetos:muebles});
        const p=vidaInicial(id,zona.libres[0]);
        p.espera=0;
        p.ronda=["esconder"];
        let oculta=false;
        for(let j=0;j<800;j++){
            avanzar(p,125,mundo,false,false,false);
            if(p.fondo) oculta=true;
            // Walking in front of the table is fine; resting there is not.
            if(!p.accion) assert.ok(p.x-w/2>mesa[2] || p.x+w/2<mesa[0],id);
            // Never step behind the table through a seated character.
            if(p.fondo) assert.ok(asientos.every(cx=>Math.abs(p.x-cx)>=w/2),id);
            for(const o of suelo) assert.ok(p.x+w/2<o.l || p.x-w/2>o.r,id);
            if(!p.accion) assert.ok(zona.libres.includes(p.x),id);
        }
        assert.equal(oculta,x!==142,id);
        if(x===null) assert.equal(zona.entrada,mesa[2]+Math.ceil(w/2)+2,id);
        if(zona.entrada!==null){
            const q=vidaInicial(id,zona.entrada);
            q.espera=0;
            q.ronda=["esconder"];
            for(let j=0;j<18;j++) avanzar(q,100,mundo,false,false,false);
            assert.equal(q.fondo,1);
            avanzar(q,100,mundo,false,true,false);
            assert.equal(q.x,zona.entrada);
        }
    }
}
console.log("10 especies × 4 disposiciones: recorridos, mesa, Año Viejo y descanso OK");

// Every pet reaches its favorite object in a normal room, from the fridge to the TV.
// In rooms with side seats the character sits next to the table, so pets hide from the other side.
{
    const caja={mesita:[82,140],tele:[266,326],heladera:[33,62],balde:[63,81],radio:[116,146]};
    const muebles=Object.entries(caja).map(([id,[l,r]])=>({id,l,r,y:120,fijo:true}));
    for(const [id,{w}] of Object.entries(MASCOTAS)) for(const asientos of [[196,250],[168,238],[168,220]]){
        const zona=pasillo(w,muebles,mesa,asientos,[158,306,52]);
        if(asientos[0]!==196) assert.equal(zona.entrada,mesa[0]-Math.ceil(w/2)-2,id);
        const mundo=()=>({...zona,amigo,mesa,objetos:muebles});
        const p=vidaInicial(id,zona.libres[0]), vistos=new Set();
        for(let j=0;j<16000;j++){
            avanzar(p,125,mundo,false,false,false);
            if(p.accion?.objeto) vistos.add(p.accion.objeto.id);
            if(p.brillo){
                const o=p.accion.objeto;
                assert.ok(p.dir===Math.sign((o.l+o.r)/2-p.x) && Math.abs(p.x-(p.dir>0?o.l:o.r))<=34,id+" "+o.id);
            }
        }
        assert.ok(vistos.has(perfiles[id][3]),id+" "+perfiles[id][3]);
    }
}
console.log("10 especies: objeto favorito al alcance y escondite sin atravesar personajes OK");
