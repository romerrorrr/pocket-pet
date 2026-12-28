// In-game confirmations and notes; real app fonts and paper, never browser popups.
// Native <dialog> only provides modality/focus; its appearance is entirely CSS.
let activo=null;

function dialogo({titulo,texto,aceptar="OK",cancelar=null,escribir=null,peligro=false,imagen=null}){
    if(activo)return Promise.resolve(escribir!==null?null:false);
    const previo=document.activeElement;
    const dialog=document.createElement("dialog");
    dialog.className="aviso-juego";
    dialog.setAttribute("aria-labelledby","aviso-juego-titulo");
    dialog.setAttribute("aria-describedby","aviso-juego-texto");
    const papel=document.createElement("div");papel.className="aviso-juego-papel papel";
    const tituloEl=document.createElement("h2");tituloEl.id="aviso-juego-titulo";tituloEl.textContent=titulo;
    const textoEl=document.createElement("p");textoEl.id="aviso-juego-texto";textoEl.textContent=texto;
    if(imagen){
        const img=document.createElement("img");img.src=imagen;img.alt="";img.className="aviso-juego-sprite";papel.append(img);
    }
    papel.append(tituloEl,textoEl);
    let campo=null,cuenta=null;
    if(escribir!==null){
        campo=document.createElement("textarea");campo.className="aviso-juego-nota";campo.dataset.sinNombre="";
        campo.maxLength=500;campo.rows=3;campo.value=String(escribir).slice(0,500);
        campo.setAttribute("aria-label","Your note");campo.setAttribute("aria-describedby","aviso-juego-cuenta");
        cuenta=document.createElement("small");cuenta.id="aviso-juego-cuenta";
        const contar=()=>{cuenta.textContent=campo.value.length+" / 500";};
        campo.addEventListener("input",contar);contar();papel.append(campo,cuenta);
    }
    const botones=document.createElement("div");botones.className="aviso-juego-botones";
    const boton=(label,clase)=>{
        const b=document.createElement("button");b.type="button";b.className="boton"+(clase?" "+clase:"");b.textContent=label;botones.append(b);return b;
    };
    const no=cancelar?boton(cancelar,"boton-fantasma"):null;
    const si=boton(aceptar,peligro?"boton-peligro":"");
    papel.append(botones);dialog.append(papel);document.body.append(dialog);
    activo=dialog;
    const valorCancelar=campo?null:false;
    return new Promise(resolve=>{
        let cerrado=false;
        function terminar(valor){
            if(cerrado)return;
            cerrado=true;activo=null;
            if(dialog.open)dialog.close();
            dialog.remove();
            if(previo?.isConnected&&!previo.closest?.("[inert]"))previo.focus?.({preventScroll:true});
            resolve(valor);
        }
        no?.addEventListener("click",()=>terminar(valorCancelar));
        si.addEventListener("click",()=>terminar(campo?campo.value.trim():true));
        dialog.addEventListener("cancel",e=>{e.preventDefault();terminar(valorCancelar);});
        dialog.addEventListener("close",()=>terminar(valorCancelar));
        // If explicitly unsupported, cancel rather than allow an unintended destructive action.
        try{
            dialog.showModal();
            (campo||no||si).focus({preventScroll:true});
        }catch{terminar(valorCancelar);}
    });
}
export const confirmar=(titulo,texto,opts={})=>dialogo({titulo,texto,aceptar:"Continue",cancelar:"Cancel",...opts});
export const informar=(titulo,texto,opts={})=>dialogo({titulo,texto,...opts});
export const pedirNota=(titulo,texto,valor,opts={})=>dialogo({titulo,texto,escribir:valor,cancelar:"Cancel",aceptar:"Share",...opts});
