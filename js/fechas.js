export const TIPOS_FECHA = [ "aniversario", "cumple", "boda", "otra" ];

export const NOMBRES_TIPO = {
    aniversario: "Anniversary",
    cumple: "Birthday",
    boda: "Wedding",
    otra: "Other"
};

export const MAX_FECHAS = 30;

const diasDelMes = (anio, mes) => new Date(anio, mes, 0).getDate();

export function fechaValida(f) {
    if (!f || typeof f !== "object") return null;
    const nombre = String(f.nombre || "").trim().slice(0, 28);
    const mes = Math.floor(Number(f.mes));
    const dia = Math.floor(Number(f.dia));
    const anio = f.anio == null || f.anio === "" ? null : Math.floor(Number(f.anio));
    if (!nombre || !(mes >= 1 && mes <= 12) || !(dia >= 1 && dia <= 31)) return null;
    if (anio != null && !(anio >= 1900 && anio <= 2200)) return null;
    if (dia > diasDelMes(anio ?? 2e3, mes)) return null;
    return {
        id: typeof f.id === "string" && /^fecha_[a-z0-9_]+$/.test(f.id) ? f.id : `fecha_${Date.now().toString(36)}`,
        nombre: nombre,
        mes: mes,
        dia: dia,
        anio: anio,
        tipo: TIPOS_FECHA.includes(f.tipo) ? f.tipo : "otra"
    };
}

export function fechasDeConfig(lista) {
    return (lista || []).map((f, i) => f && f.nombre && f.mes && f.dia ? {
        id: `config_${i}`,
        nombre: f.nombre,
        mes: f.mes,
        dia: f.dia,
        anio: f.anio ?? null,
        tipo: f.tipo || "aniversario",
        fija: true
    } : null).filter(Boolean);
}

const soloDia = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());

export function proximaVez(f, ahora = new Date) {
    const hoy = soloDia(ahora);
    const en = anio => new Date(anio, f.mes - 1, Math.min(f.dia, diasDelMes(anio, f.mes)));
    if (f.anio != null && en(f.anio) >= hoy) return en(f.anio);
    let d = en(hoy.getFullYear());
    if (d < hoy) d = en(hoy.getFullYear() + 1);
    return d;
}

export function diasHasta(f, ahora = new Date) {
    return Math.round((proximaVez(f, ahora) - soloDia(ahora)) / 864e5);
}

export function vecesCumplidas(f, ahora = new Date) {
    if (f.anio == null) return null;
    const proxima = proximaVez(f, ahora).getFullYear() - f.anio;
    return Math.max(0, diasHasta(f, ahora) === 0 ? proxima : proxima - 1);
}

export function ordenadas(lista, ahora = new Date) {
    return [ ...lista ].sort((a, b) => diasHasta(a, ahora) - diasHasta(b, ahora));
}

export function proxima(lista, ahora = new Date) {
    const [f] = ordenadas(lista, ahora);
    return f ? {
        nombre: f.nombre,
        dias: diasHasta(f, ahora),
        f: f
    } : null;
}

export function bodaEsHoy(lista, ahora = new Date) {
    const ref = ahora.getHours() < 4 ? new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate() - 1) : ahora;
    return lista.some(f => f.tipo === "boda" && f.anio != null && f.anio === ref.getFullYear() && f.mes === ref.getMonth() + 1 && f.dia === ref.getDate());
}
// The local calendar day, including the existing February 29 fallback.
export function cumpleHoy(lista, ahora = new Date) {
    return lista.filter(f => f.tipo === "cumple" && diasHasta(f, ahora) === 0);
}

export function postalesValidas(lista) {
    return [...new Set((Array.isArray(lista) ? lista : []).filter(d => typeof d === "string" && /^\d{4}-\d{2}-\d{2}$/.test(d)))].sort().reverse();
}

export function pastel(ctx, dia, encendido) {
    const color = ["#b95655","#477e74","#94618a","#c47739"][(+dia.slice(0,4)+ +dia.slice(5,7)+ +dia.slice(-2)) % 4];
    const rect = (x,y,w,h,c) => { ctx.fillStyle = c; ctx.fillRect(x,y,w,h); };
    const tinta = "#54312b", crema = "#fff0cb";
    ctx.clearRect(0,0,40,32);
    rect(3,26,34,2,tinta); rect(6,28,28,2,tinta); rect(5,26,30,1,"#c8d9c8");
    rect(7,14,26,12,tinta); rect(9,12,22,2,tinta);
    rect(8,15,24,10,"#d59058"); rect(8,20,24,2,color); rect(8,22,24,1,crema);
    rect(8,14,24,3,crema); rect(10,13,20,1,crema);
    for (let x=9;x<32;x+=5) rect(x,17,3,x%2?2:1,crema);
    for (const x of [12,19,26]) {
        rect(x,7,3,7,tinta); rect(x+1,8,1,5,color); rect(x+1,10,1,1,crema);
        if (encendido) {
            rect(x,4,3,3,"#d26336"); rect(x+1,2,1,4,"#f4aa38"); rect(x+1,5,1,2,"#ffea87");
        }
    }
    for (const [x,y] of [[4,9],[34,5],[36,19],[2,21]]) {
        rect(x,y,3,1,color); rect(x+1,y-1,1,3,color);
    }
}

export const capasPostal = ["caras/cuerpo_sentado","caras/ojo_base_energia_alta","caras/boca_base_feliz","tienda/acc_gorrofiesta","mantou/cuerpo_sentado","mantou/cara_feliz","tienda/acc_gorrofiesta_mantou"];

// A little lakeside theatre. All coordinates are native pixels.
export function nocheCumple(g, dia, paso, t, capas) {
    g.imageSmoothingEnabled = false;
    const rect = (x,y,w,h,c) => {g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
    const ink="#302437", gold="#edb95a", white="#fff0c1", rose="#cb625c";
    const seed=Number(dia.replaceAll("-",""));
    const color=["#668e83","#ae5b66","#7675a4","#bd7046"][seed%4];
    const star=(x,y,c)=>{rect(x-1,y,3,1,c);rect(x,y-2,1,5,c)};
    const heart=(x,y,c)=>["0110110","1111111","1111111","0111110","0011100","0001000"].forEach((r,j)=>[...r].forEach((v,i)=>{if(v==="1")rect(x+i,y+j,1,1,c)}));
    const oval=(x,y,w,h,c)=>{for(let j=-h;j<=h;j++){const k=Math.round(w*Math.sqrt(1-j*j/(h*h)));rect(x-k,y+j,2*k+1,1,c)}};
    ["#24243f","#343050","#514062","#78506a","#a86770","#de9073"].forEach((c,i)=>rect(0,i*12,320,12,c));
    for(let i=0;i<93;i++){
        const x=(i*97+seed)%319,y=(i*i*13+i*7)%60;
        if ((i+t)%23===0) star(x,y,white); else rect(x,y,1,1,i%3?gold:"#b39eab");
    }
    oval(248,40,12,12,"#e8b371");oval(248,39,11,11,white);oval(244,36,2,1,"#f7d99a");
    for(let i=0;i<160;i++){
        const h=Math.round(9+6*Math.sin(i/9)+3*Math.sin(i/4)+i%3);
        rect(i*2,74-h,2,h,"#503f59");
    }
    rect(0,72,320,40,"#393959");
    for(let i=0;i<76;i++)rect((i*43+t%6)%320,74+i%25,3+i%7,1,i%4?"#535275":"#99718a");
    for(let i=0;i<11;i++)rect(248-(i*7%11)+Math.sin(t+i)*3,73+i*2,4+i%8,1,i%2?gold:"#db8a67");
    for(let i=0;i<23;i++){
        const x=i*15,h=4+(i*31%9);
        rect(x,73-h,14,h,ink);rect(x-1,72-h,16,2,"#282236");
        for(let j=0;j<3;j++)if((i+j)%3)rect(x+2+j*4,75-h,2,2,j%2?gold:"#d58254");
    }
    for(let x=0;x<320;x++){
        const y=Math.round(4+12*Math.abs(Math.sin(x*Math.PI/160)));
        rect(x,y,1,2,ink);
        if(x%16===8) {
            rect(x,y+2,1,3,ink);oval(x,y+6,3,4,"#b95742");oval(x,y+5,2,3,gold);
            rect(x-1,y+4,2,3,white);rect(x-1,y+9,3,1,ink);
        }
    }
    for(const x of [0,306]){rect(x,0,14,126,ink);rect(x+2,0,8,126,"#714147");rect(x+3,0,2,126,"#a15b4b")}
    rect(0,94,320,5,ink);rect(0,94,320,1,"#bd7554");
    for(let i=0;i<20;i++)rect(i*17,98,4,18,ink);
    rect(0,111,320,49,"#794749");
    for(let j=0;j<6;j++){rect(0,111+j*9,320,1,ink);rect(0,112+j*9,320,1,"#a76350");rect(j*61%270,112+j*9,1,8,ink)}
    for(const x of [89,231]){oval(x,124,32,5,ink);oval(x,122,31,5,color);oval(x,120,28,3,"#d99668")}
    capas.forEach((im,i)=>{if(im?.naturalWidth||im?.width)g.drawImage(im,(i<4?89:231)-48,(i<4?52:49)-(paso===2?Math.round(2*Math.abs(Math.sin(t))):0))});
    oval(160,142,45,5,ink);
    rect(124,119,72,22,ink);rect(126,121,68,18,color);
    rect(121,117,78,6,ink);rect(122,117,76,4,"#e7a46d");
    for(let x=128;x<194;x+=8){rect(x,124,4,2,white);rect(x+1,126,2,2,gold)}
    heart(157,131,white);
    if(paso===0){
        oval(160,116,29,4,white);
        for(const [x,y,w] of [[137,101,46],[143,90,34]]){
            rect(x,y,w,15,ink);rect(x+1,y+1,w-2,13,"#db9660");rect(x+1,y+9,w-2,2,rose);
            rect(x+1,y+1,w-2,5,white);
            for(let k=x+2;k<x+w-3;k+=6)rect(k,y+5,3,3,white);
        }
        for(const x of [149,160,171]){
            rect(x-1,80,3,11,rose);rect(x,80,1,10,white);
            oval(x,76,3,4,"#d87541");oval(x,76,2,3,gold);rect(x,75,1,4,white);rect(x+(t+x)%2,71,1,3,gold);
        }
    } else if(paso===1){
        rect(139,91,42,26,ink);rect(141,93,38,22,rose);rect(137,86,46,10,ink);rect(139,88,42,6,"#e88a68");
        rect(157,87,6,28,gold);rect(158,87,2,28,white);
        for(const d of [-1,1]){oval(160+7*d,83,7,4,gold);oval(160+7*d,83,4,2,ink)}
        star(160,83,white);
    } else {
        oval(160,91,21,21,ink);oval(160,91,20,20,"#91bbb6");oval(160,91,18,18,"#364261");
        oval(160,104,12,3,"#d5e5d2");rect(154,91,12,12,"#eab46b");
        for(let i=0;i<8;i++)rect(159-i,84+i,i*2+2,1,rose);
        rect(158,96,4,7,ink);rect(155,94,2,3,white);rect(163,94,2,3,white);
        for(let i=0;i<13;i++)rect(149+i*7%24,80+(t+i*9)%20,1,1,white);
        rect(147,81,2,6,white);rect(149,79,3,2,white);
        rect(143,109,34,9,ink);rect(145,110,30,6,color);rect(146,111,28,1,gold);
        heart(157,110,white);
        for(let i=0;i<28;i++)rect(20+i*73%280,24+(i*43+t*2)%112,2,3,[gold,rose,white,"#91bbb6"][i%4]);
    }
    g.textAlign="center";g.fillStyle=white;g.font='8px "Press Start 2P"';
    g.fillText(["Happy birthday!","A little something...","Our little world"][paso],160,39);
    g.font='12px "Pixelify Sans"';g.fillText(paso===2?dia:"Baozi & Mantou",160,54);
}

export function montarPostal(canvas,dia,paso,archivo=false) {
    canvas.width=320;
    canvas.height=160;
    canvas.style.cssText="display:block;width:100%;max-width:320px;height:auto;image-rendering:pixelated;margin:4px auto";
    const g=canvas.getContext("2d");
    const quieto=archivo || globalThis.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    let t=0, timer;
    const pintar=()=>nocheCumple(g,dia,paso,t,capas);
    const capas=capasPostal.map(n=>{
        const im=new Image();
        im.onload=pintar;
        im.src="assets/"+n+".png";
        return im;
    });
    globalThis.document?.fonts?.ready.then(pintar);
    function animar(){
        if (!canvas.isConnected || document.hidden || t>=64) return;
        t++;
        pintar();
        timer=setTimeout(animar,125);
    }
    function mostrar(n){
        clearTimeout(timer);
        paso=n;
        t=0;
        pintar();
        if(!quieto) timer=setTimeout(animar,125);
    }
    mostrar(paso);
    return mostrar;
}
