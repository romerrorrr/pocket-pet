// The real room renderer, with a local draft. Nothing reaches the save until Done.
import { arte } from "./arte.js";
import { crearPieza, ponerCuarto } from "./pieza.js";
import { tamDeco, cajaDeco, posicionEfectiva, candidatosDeco, ajusteDeco, sinChoques } from "./decoEspacios.js";

export function abrirMoverDecos({cuarto,catalogo,posiciones,estado,alGuardar}) {
    if(document.querySelector(".md-editor"))return;
    const inicial=estado();
    const items=catalogo.filter(d=>tamDeco(d.id)),ids=items.map(d=>d.id);
    if(!items.length)return;
    const copiar=mapa=>Object.fromEntries(Object.entries(mapa).map(([id,p])=>[id,[...p]]));
    let mapa=copiar(posiciones),puestas=inicial.decoraciones.filter(id=>ids.includes(id)),id=null;
    let candidatos=[],marcas=[],arrastre=null,preview=null,undo=[];
    const root=document.createElement("section");
    root.className="md-editor";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-label","Arrange room");
    root.innerHTML='<header class="md-bar"><button data-md="cancel">Cancel</button><strong>Arrange room</strong><button data-md="done">Done ✓</button></header><div class="md-escena"></div><div class="md-ayuda" aria-live="polite">Choose a decoration, then tap or drag it to a green spot.</div><div class="md-bar md-controls"><button data-md="undo" disabled>Undo</button><button data-md="store" disabled>Put away</button><button data-md="reset">Reset positions</button></div><div class="md-items" aria-label="Your decorations"></div>';
    document.body.appendChild(root);
    const escena=root.querySelector(".md-escena"),lista=root.querySelector(".md-items"),ayuda=root.querySelector(".md-ayuda");
    const btn=n=>root.querySelector('[data-md="'+n+'"]');
    const aviso=t=>{ayuda.textContent=t;};
    const recordar=()=>undo.push({mapa:copiar(mapa),puestas:[...puestas]});
    function actualizar(){
        candidatos=id?candidatosDeco(cuarto,id,puestas,mapa):[];
        marcas=candidatos.filter((_,i)=>i%Math.max(1,Math.ceil(candidatos.length/180))===0);
        btn("undo").disabled=!undo.length;btn("store").disabled=!puestas.includes(id);
        const x=lista.scrollLeft;lista.replaceChildren();
        for(const d of items){
            const b=document.createElement("button");b.className="md-item"+(d.id===id?" selected":"");
            b.setAttribute("aria-pressed",String(d.id===id));
            const im=document.createElement("img");im.src=arte(d.arte);im.alt="";
            const n=document.createElement("span");n.textContent=d.nombre;
            const st=document.createElement("small");st.textContent=puestas.includes(d.id)?"In room":"Stored";
            b.append(im,n,st);b.addEventListener("click",()=>elegir(d.id));lista.append(b);
        }
        lista.scrollLeft=x;
    }
    function elegir(q){
        id=q;preview=null;actualizar();
        aviso(candidatos.length?"Tap a green surface or drag the decoration.":"No space for this item. Try putting something away.");
    }
    ponerCuarto(cuarto);
    const vista=crearPieza(escena,{estado:()=>{
        const e=estado(),pos=preview&&id?{...mapa,[id]:preview}:mapa;
        return {...e,cuarto,quieto:true,avisos:[],npc:null,globo:"",globoCompanero:"",deseo:null,
            decoraciones:preview&&id?[...new Set([...puestas,id])]:puestas,posicionesDeco:pos,
            editarDeco:id?{id,lugar:preview||(puestas.includes(id)?posicionEfectiva(cuarto,id,mapa):null),validas:marcas}:null};
    },alTocar:()=>{},edicion:true});
    // No functional button under the editor can be activated, even with a keyboard.
    escena.querySelector(".pieza-toques")?.setAttribute("inert","");
    escena.addEventListener("pointerdown",e=>{
        if(arrastre||e.button!==0)return;
        const [x,y]=vista.aMundo(e);
        const hit=[...puestas].reverse().find(q=>{const b=cajaDeco(q,posicionEfectiva(cuarto,q,mapa));return b&&x>=b[0]&&x<b[2]&&y>=b[1]&&y<b[3];});
        if(hit)elegir(hit);
        if(!id)return;
        const [w,h]=tamDeco(id),p=hit?posicionEfectiva(cuarto,id,mapa):[x-w/2,y-h/2];
        arrastre={pointer:e.pointerId,x,y,dx:x-p[0],dy:y-p[1],hit,movio:false};
        escena.setPointerCapture(e.pointerId);
        if(!hit)preview=ajusteDeco(candidatos,p[0],p[1]);
        e.preventDefault();
    });
    escena.addEventListener("pointermove",e=>{
        if(arrastre?.pointer!==e.pointerId)return;
        const [x,y]=vista.aMundo(e);
        if(Math.hypot(x-arrastre.x,y-arrastre.y)>2)arrastre.movio=true;
        if(arrastre.movio||!arrastre.hit)preview=ajusteDeco(candidatos,x-arrastre.dx,y-arrastre.dy);
    });
    function terminar(e,cancel=false){
        if(arrastre?.pointer!==e.pointerId)return;
        if(!cancel&&(arrastre.movio||!arrastre.hit)){
            if(preview){recordar();mapa[id]=[...preview];if(!puestas.includes(id))puestas.push(id);aviso("Placed!");}
            else aviso("Choose a green spot. Nothing was moved.");
        }
        arrastre=null;preview=null;actualizar();
    }
    escena.addEventListener("pointerup",e=>terminar(e));
    escena.addEventListener("pointercancel",e=>terminar(e,true));
    escena.addEventListener("lostpointercapture",e=>terminar(e,true));
    btn("undo").onclick=()=>{const anterior=undo.pop();if(anterior){({mapa,puestas}=anterior);actualizar();aviso("Last change undone.");}};
    btn("store").onclick=()=>{if(!puestas.includes(id))return;recordar();puestas=puestas.filter(q=>q!==id);actualizar();aviso("Stored safely.");};
    btn("reset").onclick=()=>{
        if(!confirm("Restore original positions? Items that share a spot will go into storage."))return;
        recordar();mapa={};puestas=sinChoques(cuarto,puestas);actualizar();aviso("Original positions restored.");
    };
    function cerrar(){vista.destruir();document.removeEventListener("keydown",tecla);root.remove();}
    function cancelar(){if(!undo.length||confirm("Discard the changes to this room?"))cerrar();}
    function tecla(e){if(e.key==="Escape")cancelar();}
    document.addEventListener("keydown",tecla);
    btn("cancel").onclick=cancelar;
    btn("done").onclick=()=>{if(alGuardar(ids,puestas,mapa))cerrar();else aviso("Could not save. Check the layout and try again.");};
    actualizar();
    btn("cancel").focus();
}
