// Small DOM pieces shared by every Together page.
export const ART = "assets/ui/together/";
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
export const nice = day => MONTHS[Number(day.slice(5,7))-1]+" "+Number(day.slice(8));
export const monthName = month => MONTHS[Number(month.slice(5,7))-1]+" "+month.slice(0,4);
export function el(root,tag,text,cls){
    const node=document.createElement(tag);
    if(text!=null)node.textContent=String(text);
    if(cls)node.className=cls;
    root.append(node);
    return node;
}
export function field(root,placeholder,multi=false,max=0){
    const n=el(root,multi?"textarea":"input");
    n.placeholder=placeholder;n.setAttribute("aria-label",placeholder);
    n.autocomplete="off";n.spellcheck=false;n.autocapitalize="off";
    n.maxLength=max||(multi?1200:200);
    return n;
}
export function art(root,name,cls){
    const im=el(root,"img",null,cls);
    im.src=ART+name+".png";im.alt="";im.draggable=false;
    return im;
}
// One choice of several, as real radio buttons for screen readers.
export function choices(root,cls,list,value,make,change){
    const box=el(root,"div",null,cls);box.setAttribute("role","radiogroup");
    const all=list.map(([id,label])=>{
        const b=el(box,"button");b.type="button";b.setAttribute("role","radio");b.setAttribute("aria-label",label);b.dataset.id=id;
        make(b,id,label);
        b.onclick=()=>{set(id);change(id)};
        return b;
    });
    const set=id=>{for(const b of all)b.setAttribute("aria-checked",b.dataset.id===String(id))};
    set(value);
    return {box,set};
}
// A veil over the whole app for the special moments. It looks like Together wherever it opens.
export function veil(label,close){
    const root=document.createElement("div");
    root.className="tg tg-veil";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");root.setAttribute("aria-label",label);
    const before=document.activeElement;
    const end=()=>{if(!root.isConnected)return;root.remove();removeEventListener("keydown",key);before?.isConnected&&before.focus?.({preventScroll:true});close?.()};
    const key=e=>{if(e.key==="Escape"&&!root.classList.contains("busy"))end()};
    addEventListener("keydown",key);
    document.body.append(root);
    return {root,end};
}
