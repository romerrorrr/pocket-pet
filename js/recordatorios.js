// Local opt-in reminders. No network, always at most 2 per local calendar day.
// A suspended/closed PWA cannot promise delivery: these run only while alive.
const KEY = "baozi.recordatorios.v1";
export const VENTANAS = Object.freeze([{id:"manana",desde:9,hasta:11},{id:"noche",desde:19,hasta:21}]);
const fecha = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
export function leerRecordatorios() {
    try {
        const p = JSON.parse(localStorage.getItem(KEY)||"{}");
        return {activo:p.activo===true, dia:typeof p.dia==="string"?p.dia:"", enviados:Array.isArray(p.enviados)?p.enviados.filter(x=>VENTANAS.some(v=>v.id===x)):[]};
    } catch {return {activo:false,dia:"",enviados:[]};}
}
function guardar(p) {try {localStorage.setItem(KEY,JSON.stringify(p));return true;}catch{return false;}}
export function decidirRecordatorio(p,d,s) {
    if (!p.activo || s.enPrimerPlano || s.dormido || s.eventoDelicado) return null;
    const v = VENTANAS.find(v=>d.getHours()>=v.desde && d.getHours()<v.hasta);
    if (!v || (p.dia===fecha(d)&&p.enviados.includes(v.id))) return null;
    let mensaje="";
    const nombre=s.nombre || "Baozi";
    if (s.enferma) mensaje=`A little check-in might help ${nombre} feel better.`;
    else if (s.hambre<=30 || s.sed<=30) mensaje=`${nombre} could use a little food or water.`;
    else if (s.cosecha) mensaje="Something is ready to harvest on your balcony.";
    else if (s.visita) mensaje="A friend is visiting your window!";
    else if (v.id==="noche" && s.diarioPendiente) mensaje="A small moment to remember today?";
    if (!mensaje) return null;
    return {ventana:v.id,dia:fecha(d),mensaje};
}
export function estadoRecordatorios() {
    const soportado = typeof Notification!=="undefined" && !!navigator.serviceWorker;
    return {activo:!!(soportado && Notification.permission==="granted" && leerRecordatorios().activo),soportado,denegado:!!(soportado && Notification.permission==="denied")};
}
export async function alternarRecordatorios() {
    const p=leerRecordatorios();
    if (p.activo) {guardar({...p,activo:false});return false;}
    if (!estadoRecordatorios().soportado || Notification.permission==="denied") return false;
    try {
        const permiso=Notification.permission==="granted"?"granted":await Notification.requestPermission();
        return permiso==="granted" && guardar({...p,activo:true});
    } catch {return false;}
}
let ocupado=false;
export async function talVezRecordar(d,s) {
    if (ocupado || !estadoRecordatorios().activo) return false;
    const p=leerRecordatorios(), r=decidirRecordatorio(p,d,s);
    if (!r) return false;
    ocupado=true;
    try {
        const reg=await navigator.serviceWorker.getRegistration();
        if (!reg || !estadoRecordatorios().activo || !document.hidden) return false;
        // Recheck after await; local storage is shared between tabs.
        const actual=leerRecordatorios();
        if (!decidirRecordatorio(actual,d,s)) return false;
        if (!guardar({...actual,dia:r.dia,enviados:[...(actual.dia===r.dia?actual.enviados:[]),r.ventana]})) return false;
        await reg.showNotification("Baozi ♥",{body:r.mensaje,tag:`baozi-${r.dia}-${r.ventana}`,icon:"./icons/mochi-192.png",renotify:false});
        return true;
    } catch {return false;} finally {ocupado=false;}
}
