import { costa } from "./costa.js";
const VELO = {
    nublado: "rgba(150,156,170,0.38)",
    niebla: "rgba(200,204,212,0.55)",
    llovizna: "rgba(110,120,140,0.42)",
    lluvia: "rgba(80,90,112,0.5)",
    tormenta: "rgba(50,56,78,0.6)",
    nieve: "rgba(200,206,220,0.4)",
    ventisca: "rgba(88,96,120,0.55)"
};

const VELO_NOCHE = {
    nublado: "rgba(48,54,82,0.5)",
    niebla: "rgba(96,104,130,0.5)",
    llovizna: "rgba(40,48,76,0.5)",
    lluvia: "rgba(30,36,60,0.55)",
    tormenta: "rgba(18,22,42,0.6)",
    nieve: "rgba(84,94,130,0.4)",
    ventisca: "rgba(40,48,76,0.55)"
};

const azar = n => {
    const s = Math.sin(n * 12.9898) * 43758.5453;
    return s - Math.floor(s);
};

export function climaDe(cuarto, tipo) {
    if (cuarto === "submarino") return "despejado";
    if (cuarto !== "cabana") return tipo;
    return tipo === "lluvia" || tipo === "llovizna" ? "nieve" : tipo === "tormenta" ? "ventisca" : tipo;
}

export function ponerClimaAfuera(despuesDe, {tipo: tipo, momento: momento = "dia", mascara: mascara, w: w, h: h, clase: clase = "", ambiente: ambiente = false}) {
    const tren = ambiente === "expreso";
    const nubes = ambiente === "observatorio" && !VELO[tipo];
    const otono = ambiente === "libreria" && !VELO[tipo];
    const claroCeramica = ambiente === true && !VELO[tipo];
    if (!despuesDe || (!VELO[tipo] && !claroCeramica && !nubes && !otono && !tren)) return null;
    const lienzo = document.createElement("canvas");
    lienzo.width = w;
    lienzo.height = h;
    lienzo.className = `clima-afuera ${clase}`;
    lienzo.setAttribute("aria-hidden", "true");
    despuesDe.after(lienzo);
    const g = lienzo.getContext("2d"), noche = momento === "noche";
    const vidrio = new Image;
    vidrio.src = mascara;
    const conRayos = tipo === "tormenta" || tipo === "ventisca";
    const gotas = {
        llovizna: 40,
        lluvia: 90,
        tormenta: 130
    }[tipo] || 0, copos = tipo === "nieve" ? 80 : tipo === "ventisca" ? 130 : 0;
    const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rayo = performance.now() + 2500, ultimo = 0;
    const pintar = t => {
        if (!lienzo.isConnected) return;
        if (!quieto) requestAnimationFrame(pintar);
        if (t - ultimo < 80 || !vidrio.complete || !vidrio.naturalWidth) return;
        ultimo = t;
        g.globalCompositeOperation = "source-over";
        g.clearRect(0, 0, w, h);
        if(tren){
            // A tamaño real: el cielo y la orilla se alargan para llenar el resto del vidrio.
            costa(g,0,12,260,61,momento,quieto?9200:t);
            g.drawImage(lienzo,1,12,1,1,0,0,260,12);
            g.drawImage(lienzo,0,72,260,1,0,73,260,h-73);
            if(!VELO[tipo]){g.globalCompositeOperation="destination-in";g.drawImage(vidrio,0,0);return}
        }
        if (nubes) {
            const [sombra, luz] = { dia: ["rgba(180,203,230,.8)", "rgba(255,255,255,.9)"], amanecer: ["rgba(207,166,192,.8)", "rgba(255,241,226,.85)"], atardecer: ["rgba(179,108,139,.8)", "rgba(255,217,168,.8)"], noche: ["rgba(76,89,150,.75)", "rgba(169,182,230,.7)"] }[momento];
            for (let i = 0; i < 6; i++) {
                const x = Math.round((t / 1000 * (1.6 + i % 3 * .7) + i * 53) % 310 - 40), y = 48 + i * 7 % 19;
                g.fillStyle = sombra; g.fillRect(x + 3, y + 2, 32, 1);
                g.fillStyle = luz; g.fillRect(x, y + 1, 35, 1); g.fillRect(x + 6, y, 20, 1); g.fillRect(x + 11, y - 1, 9, 1);
            }
            const f = t / 1000 % 16;
            if (noche && f < 1) {
                const n = Math.floor(t / 16000), x = 60 + n * 47 % 90 + f * 46, y = 16 + n * 5 % 9 + f * 17;
                for (let k = 0; k < 8; k++) { g.fillStyle = k ? `rgba(200,214,255,${.8 - k * .1})` : "#fff"; g.fillRect(Math.round(x - k * 2), Math.round(y - k * .8), k < 3 ? 2 : 1, 1); }
            }
            g.globalCompositeOperation = "destination-in"; g.drawImage(vidrio, 0, 0); return;
        }
        if (otono) {
            const hojas = { dia: ["#f2c55b", "#dc9a3a"], amanecer: ["#eeb068", "#cf8648"], atardecer: ["#ffcf7c", "#d06f32"], noche: ["#c69654", "#9a6b45"] }[momento], s = t / 1000;
            for (let i = 0; i < 16; i++) {
                const y = 10 + (s * (3.4 + azar(i + 5) * 3) + azar(i + 9) * 72) % 72, x = ((azar(i + 17) * 250 - s * (1 + azar(i) * 1.6) + Math.sin(s * 1.3 + i) * 3) % 250 + 250) % 250;
                const giro = Math.floor(s * 3 + i) % 2;
                g.fillStyle = hojas[i % 2]; g.fillRect(Math.round(x), Math.round(y), giro ? 2 : 1, giro ? 1 : 2);
            }
            g.globalCompositeOperation = "destination-in"; g.drawImage(vidrio, 0, 0); return;
        }
        if(claroCeramica){
            g.fillStyle=noche?"rgba(118,140,184,.65)":"rgba(235,239,220,.72)";
            for(let i=0;i<8;i++){const f=(t/2300+i*.22)%1;if(f<.15||f>.85)continue;g.fillRect(Math.round(46+i*23+Math.sin(t/1100+i)*4), 61+i%3*3,3+Math.round(Math.sin(f*Math.PI)*3),1);}
            g.fillStyle=noche?"rgba(132,98,134,.85)":"rgba(230,177,180,.95)";
            for(let i=0;i<3;i++){const f=(t/100+i*15)%43;g.fillRect(Math.round(214-i*8-f*.55+Math.sin(f/5)*2),Math.round(24+f),2,1);}
            g.globalCompositeOperation="destination-in";g.drawImage(vidrio,0,0);return;
        }
        g.fillStyle = (noche ? VELO_NOCHE : VELO)[tipo];
        g.fillRect(0, 0, w, h);
        g.fillStyle = noche ? "rgb(34,38,62)" : conRayos ? "rgb(92,98,118)" : gotas ? "rgb(132,142,162)" : "rgb(176,184,200)";
        for (let y = 0; y < 54; y += 2) {
            g.globalAlpha = Math.min(.88, (54 - y) / 26) * (tipo === "nublado" || copos && tipo === "nieve" ? .85 : 1);
            g.fillRect(0, y, w, 2);
        }
        g.globalAlpha = 1;
        if (tipo !== "niebla") {
            for (let k = 0; k < 9; k++) {
                const cw = 34 + Math.floor(azar(k) * 34), cy = 9 + Math.floor(azar(k + 40) * 16), cx = Math.round((azar(k + 9) * (w + 90) + t / 700 * (1 + azar(k))) % (w + 90)) - 70;
                g.fillStyle = noche ? "rgba(58,64,92,0.75)" : conRayos ? "rgba(62,68,88,0.75)" : "rgba(196,202,214,0.72)";
                g.fillRect(cx + 6, cy - 4, cw - 18, 2);
                g.fillRect(cx + 2, cy - 2, cw - 6, 2);
                g.fillRect(cx, cy, cw, 4);
                g.fillStyle = noche ? "rgba(38,42,68,0.75)" : conRayos ? "rgba(44,48,66,0.75)" : "rgba(160,168,186,0.72)";
                g.fillRect(cx + 2, cy + 4, cw - 5, 2);
            }
        } else {
            g.fillStyle = noche ? "rgba(130,138,164,0.22)" : "rgba(236,238,244,0.3)";
            for (let k = 0; k < 16; k++) {
                const cw = 90 + Math.floor(azar(k) * 90), cy = 30 + Math.floor(azar(k + 30) * 50), cx = Math.round((azar(k + 60) * (w + 200) + t / 900 * (.5 + azar(k))) % (w + 200)) - 190;
                g.fillRect(cx + 14, cy - 3, cw - 28, 2);
                g.fillRect(cx + 5, cy - 1, cw - 10, 2);
                g.fillRect(cx, cy + 1, cw, 4);
                g.fillRect(cx + 8, cy + 5, cw - 16, 2);
            }
        }
        if (gotas) {
            g.fillStyle = noche ? "rgba(150,168,214,0.7)" : "rgba(214,226,246,0.85)";
            const alto = tipo === "llovizna" ? 2 : 4;
            for (let i = 0; i < gotas; i++) {
                const y = (azar(i) * h + t / 1e3 * 120 * (.7 + azar(i + 200) * .6)) % (h + 8) - 5;
                const x = ((azar(i + 77) * w - y * .25) % w + w) % w;
                g.fillRect(Math.round(x), Math.round(y), 1, alto);
            }
        }
        if (copos) {
            const fuerte = tipo === "ventisca";
            g.fillStyle = noche ? "rgb(206,214,240)" : "rgb(250,252,255)";
            for (let i = 0; i < copos; i++) {
                const y = (azar(i) * h + t / 1e3 * (fuerte ? 34 : 12) * (.6 + azar(i + 200) * .8)) % h;
                const x = ((azar(i + 77) * w - (fuerte ? y * .7 : 0) + Math.sin(t / 800 + i) * 3) % w + w) % w;
                g.fillRect(Math.round(x), Math.round(y), i % 4 ? 1 : 2, i % 4 ? 1 : 2);
            }
        }
        if (conRayos && !quieto && t > rayo) {
            if (t < rayo + 160) {
                g.fillStyle = "rgba(236,242,255,0.55)";
                g.fillRect(0, 0, w, h);
                g.fillStyle = "#fff";
                let x = 60 + Math.floor(azar(Math.floor(rayo)) * (w - 120));
                for (let y = 8; y < 56; y += 3) {
                    x += azar(y + x) > .5 ? 2 : -2;
                    g.fillRect(x, y, 2, 4);
                }
            } else rayo = t + 5e3 + Math.random() * 7e3;
        }
        g.globalCompositeOperation = "destination-in";
        g.drawImage(vidrio, 0, 0);
    };
    if (quieto) vidrio.onload = () => pintar(performance.now() + 100); else requestAnimationFrame(pintar);
    return lienzo;
}