// Los peces eternos, por encima de los celestiales: su cielo al picar y su cinemática.
// Todo se pinta en un lienzo chico que se agranda parejo, con la misma trama que el resto del juego.
import * as Musica from "./musica.js";
import { CUADROS_ETERNOS } from "./cuadrosEternos.js";
import { ESTRELLAS, TAU, TONOS_GALAXIA, anillo, azar, ballena, carpa, degradado, elipse, estrella, florLoto, galaxia, gotasArriba, guardados, hojaLoto, lienzo, lim, meteoros, mitades, nube, numeros, pilar, porPunto, quieto, rayo, rgba, suave } from "./trazosEternos.js";
import { OJO, REVELA, ROMPE, TRAGA, pintarIntro } from "./introEterna.js";

export const ETERNOS = {
    jaguar_del_sol: {
        signo: "ORO",
        aviso: "GOLD IS RISING FROM THE RIVER",
        lugar: "RÍO MAGDALENA",
        leyenda: "They sailed for a city of gold. At sunset it stood up, stretched, and walked across the water.",
        verso: [ "They followed the gold upstream…", "…until it left paw prints." ],
        escapo: "The last two emeralds blinked and slid beneath the water…",
        musica: "eterno_jaguar_del_sol",
        luz: [ 255, 201, 80 ], luz2: [ 88, 251, 184 ], oro: [ 255, 230, 129 ],
        cielo: [ "#150e29", "#371636", "#732437", "#bd452a", "#eb7932", "#ffcd67" ],
        agua: [ "#a8472a", "#632039", "#35152f", "#161026", "#080b20" ],
        sombra: "#09071a",
        iris: [ "#053034", "#00674e", "#00ab79", "#30e79d", "#77ffc5", "#efffe7" ]
    },
    kunpeng: {
        signo: "鲲鹏",
        aviso: "THE STARS ARE SWIMMING",
        lugar: "WEST LAKE",
        leyenda: "In the north there was a fish so vast it dreamed of the sky. Tonight it remembered how to fly.",
        verso: [ "In the north there was a fish…", "…a thousand miles long." ],
        escapo: "The stars went back to their places…",
        musica: "eterno_kunpeng",
        luz: [ 151, 214, 246 ], luz2: [ 192, 132, 240 ], oro: [ 255, 221, 116 ],
        cielo: [ "#05051a", "#0c0d2b", "#131745", "#1c2468", "#2c1a6c", "#452897", "#6a3cc0" ],
        agua: [ "#27378c", "#1c2468", "#131745", "#0c0d2b", "#05051a" ],
        sombra: "#070718",
        iris: [ "#5a2a12", "#8f4c16", "#c8801f", "#f0b53a", "#ffdd74", "#fff6c8" ]
    },
    yuma: {
        signo: "YUMA",
        aviso: "THE RIVER IS WAKING UP",
        lugar: "RÍO MAGDALENA",
        leyenda: "Snow at its crown, the sea at its tail. Every town on the river has been riding on its back.",
        verso: [ "They thought it was a river…", "…it was only asleep." ],
        escapo: "The river lay back down, and the towns never noticed…",
        musica: "eterno_yuma",
        luz: [ 140, 240, 216 ], luz2: [ 120, 200, 255 ], oro: [ 255, 226, 120 ],
        cielo: [ "#040a18", "#07142a", "#0b2340", "#123a58", "#1c5870", "#2f7c84" ],
        agua: [ "#1c5870", "#123a58", "#0b2340", "#07142a", "#040a18" ],
        sombra: "#030a14",
        iris: [ "#4c1c08", "#8f4c16", "#d88420", "#f8bc40", "#ffe488", "#fffbe0" ]
    },
    yinyang: {
        signo: "阴阳",
        aviso: "DAY AND NIGHT ARE DANCING",
        lugar: "WEST LAKE",
        leyenda: "One carries the night, the other carries the day. They have been chasing each other since the very first evening.",
        verso: [ "One of them swims with the night…", "…the other one brings the day." ],
        escapo: "Day went one way, and night went the other…",
        musica: "eterno_yinyang",
        luz: [ 184, 212, 255 ], luz2: [ 255, 196, 110 ], oro: [ 255, 226, 140 ],
        cielo: [ "#05061a", "#0a0d2c", "#141a48", "#202a68", "#303e88" ],
        agua: [ "#303e88", "#202a68", "#141a48", "#0a0d2c", "#05061a" ],
        sombra: "#070918",
        iris: [ "#5a2a12", "#a05a18", "#d88c24", "#f8c04c", "#ffe48c", "#fffbe0" ],
        iris2: [ "#0c1030", "#243068", "#4868ac", "#84a8e0", "#c4dcff", "#ffffff" ]
    }
};

// Las secuencias en 3D (herramientas/guardian): segundos desde que se rompe el agua.
// golpes: cuando las alas empujan el aire; cortes: cambio de toma; titulo: cuando ya está quieto para leer.
const SECUENCIA = {
    jaguar_del_sol: { golpes: [ 3.08, 5.5, 7.15 ], cada: 0, cortes: [], titulo: 8 },
    kunpeng: { golpes: [ 3.25, 4.25, 5.35, 6.9 ], cada: 2, desde: 8.4, cortes: [], titulo: 6.7 },
    yuma: { golpes: [ .45, 1.5, 2.85, 6.95 ], cada: 0, cortes: [ 3, 6.2 ], titulo: 7.5 },
    yinyang: { golpes: [ .12, 1.3, 2.55, 4.3, 7.95 ], cada: 0, cortes: [ 4.85 ], titulo: 7.7 }
};

const empuje = (Q, s) => {
    let u = 9;
    for (const g of Q.golpes) if (s >= g) u = Math.min(u, s - g);
    if (Q.cada && s > Q.desde) u = Math.min(u, (s - Q.desde) % Q.cada);
    return u;
};

// El signo, recortado a píxeles enteros.
function signo(texto, alto) {
    const clave = `signo${texto}${alto}`;
    if (guardados.has(clave)) return guardados.get(clave);
    const c = lienzo(Math.ceil(alto * 1.15 * texto.length) + 6, Math.ceil(alto * 1.3)), g = c.getContext("2d");
    g.font = /^[A-Z]/.test(texto) ? `${Math.round(alto * .8)}px "Press Start 2P", monospace` : `900 ${alto}px "Songti SC", "STSong", "Noto Serif SC", "Noto Serif CJK SC", serif`;
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = "#fff";
    g.fillText(texto, c.width / 2, c.height / 2);
    const d = g.getImageData(0, 0, c.width, c.height);
    for (let i = 3; i < d.data.length; i += 4) d.data[i] = d.data[i] > 110 ? 255 : 0;
    g.putImageData(d, 0, 0);
    guardados.set(clave, c);
    return c;
}

function tenido(img, color, clave) {
    if (guardados.has(clave)) return guardados.get(clave);
    const c = lienzo(img.naturalWidth || img.width, img.naturalHeight || img.height), g = c.getContext("2d");
    g.drawImage(img, 0, 0);
    g.globalCompositeOperation = "source-in";
    g.fillStyle = color;
    g.fillRect(0, 0, c.width, c.height);
    guardados.set(clave, c);
    return c;
}

function conBorde(m, img, color, x, y) {
    const s = tenido(img, color, `${img.src}${color}`);
    for (const [a, b] of [ [ -1, 0 ], [ 1, 0 ], [ 0, -1 ], [ 0, 1 ] ]) m.drawImage(s, x + a, y + b);
}

// El salto durante la pelea: se ve la forma, todavía no quién es.
export function saltoEterno(m, id, img, x, y, t) {
    const E = ETERNOS[id], w = img.naturalWidth, h = img.naturalHeight;
    const px = Math.round(x - w / 2), py = Math.round(y - h / 2);
    conBorde(m, img, Math.floor(t * 10) % 2 ? rgba(E.oro, 1) : rgba(E.luz, 1), px, py);
    m.drawImage(tenido(img, E.sombra, `${img.src}sombra`), px, py);
}

// Yuma: tormenta del Catatumbo sobre el río, y el agua corriendo cada vez más rápido.
function cieloTormenta(m, E, t, k, W, H, HOR, pelea, calma) {
    const cada = pelea ? 1.1 : 1.7, u = t % cada, n = Math.floor(t / cada), d = calma || u > .3 ? 0 : u > .09 && u < .14 ? .2 : 1 - u / .3, claro = d > .45;
    m.globalAlpha = k;
    if (claro) m.drawImage(degradado(W + 8, HOR + 6, [ "#1c2c5c", "#30508c", "#4c80b8", "#78b4d8", "#a8dcec", "#d8f8f4" ]), -4, 0);
    for (let i = 0; i < 8; i++) nube(m, (azar(i + 3) * (W + 120) + t * (7 + i % 3 * 6)) % (W + 120) - 60, 14 + 24 * azar(i + 20), 20 + 20 * azar(i + 8), claro ? [ "#3c5c98", "#6c9ccc", "#c0e8f4" ] : [ "#06101f", "#0a1b33", "#102a48" ], i * 9);
    if (d) for (let i = 0; i < (pelea ? 2 : 1); i++) rayo(m, W * (.35 + .6 * azar(n * 3 + i)), 0, HOR, n * 50 + i * 7 + Math.floor(u * 9), d * k);
    for (let x = -4; x < W + 4; x++) {
        const h = 7 + 5 * Math.sin(x * .021 + 1) + 3 * Math.sin(x * .057) + 2 * Math.sin(x * .19);
        m.fillStyle = claro ? "#183458" : "#050f1c";
        m.fillRect(x, HOR + 5 - Math.round(h), 1, Math.round(h));
    }
    for (let i = 0; i < 30; i++) {
        const yy = HOR + 9 + azar(i) * (H - HOR - 12), L = 14 + azar(i + 3) * 46, xx = (azar(i + 7) * (W + 120) + t * (24 + azar(i) * 60)) % (W + 120) - 60;
        m.fillStyle = rgba(i % 3 ? E.luz : [ 255, 255, 255 ], .55);
        for (let j = 0; j < L; j++) m.fillRect(Math.round(xx + j), Math.round(yy + Math.sin((xx + j) * .07 + i) * 2), 1, 1);
    }
    m.globalAlpha = 1;
}

// Yin y Yang: el cielo se parte en noche y día, y gira más rápido mientras más cerca están.
function cieloPartido(m, t, k, captura, W, H, HOR, calma) {
    const clave = `partido${W}x${H}`, paso = Math.floor(t * 12);
    let c = guardados.get(clave);
    if (!c) guardados.set(clave, c = lienzo(W + 8, H));
    const g = -Math.PI / 2 + (calma ? .5 : t * .35 + captura * captura * 3), cx = 214, cy = HOR + 5, noche = mitades(230, g);
    if (c.paso !== paso) {
        c.paso = paso;
        const N = numeros([ "#05061a", "#0a0d2c", "#141a48", "#202a68", "#303e88" ]), D = numeros([ "#e88c58", "#f4a868", "#fcc480", "#ffdc9c", "#ffecbc" ]);
        porPunto(c.getContext("2d"), W + 8, H, (x, y, b) => {
            const agua = y > cy, dy = agua ? (y - cy) * 1.7 : y - cy, dx = x - 4 - cx + (agua ? Math.sin(y * .9 + t * 5) * 3 : 0), q = agua ? .9 - (y - cy) / (H - cy) * .8 : y / cy;
            return (noche(dx, dy) ? N : D)[Math.min(4, Math.floor(q * 4 + b))];
        });
    }
    m.globalAlpha = k;
    m.drawImage(c, -4, 0);
    for (let i = 0; i < 110; i++) {
        const x = Math.round(azar(i) * W), y = Math.round(azar(i + 200) * HOR);
        if (!noche(x - cx, y - cy) || Math.sin(t * 3 + i) < -.6) continue;
        m.fillStyle = i % 3 ? "#b8d4ff" : "#ffffff";
        m.fillRect(x, y, 1, 1);
    }
    m.save();
    m.beginPath();
    m.rect(-4, 0, W + 8, cy);
    m.clip();
    for (const z of [ 1, -1 ]) for (const [ r, color ] of z > 0 ? [ [ 15, "#202a68" ], [ 12, "#4860a8" ], [ 9, "#f4f8ff" ] ] : [ [ 15, "#ffecbc" ], [ 12, "#ffffff" ], [ 9, "#0a0d2c" ] ]) {
        m.fillStyle = color;
        elipse(m, cx + Math.cos(g) * 92 * z, cy + Math.sin(g) * 46 * z, r, r);
    }
    m.restore();
    m.globalAlpha = 1;
}

// Lo que da vueltas debajo del corcho: no cabe en la pantalla.
function sombraEterna(m, id, E, t, x, y, fuerza, W, H, HOR) {
    const sale = suave((t - .25) / 1.2), cy = Math.min(H - 30, Math.max(HOR + 34, y + 12));
    if (sale < .05) return;
    m.save();
    m.beginPath();
    m.rect(-4, HOR + 6, W + 8, H);
    m.clip();
    m.globalAlpha = .9 * fuerza + .1;
    if (id === "kunpeng") {
        const an = t * .55, dir = Math.sin(an) > 0 ? 1 : -1, L = 250 * sale * Math.max(.35, Math.min(1, Math.abs(Math.sin(an)) * 2.4)), cx = Math.min(W - 70, x) - Math.cos(an) * 60;
        ballena(m, W, H, cx + dir * L * .45, cy - 4, L, t * 1.6, { dir, plano: .42, cae: 0, sombra: E.sombra, borde: rgba(E.luz, 1) });
        const ox = cx + dir * L * .32;
        m.fillStyle = rgba(E.luz2, .9);
        elipse(m, ox, cy - 4, 5, 3);
        m.fillStyle = "#ffdd74";
        elipse(m, ox, cy - 4, 3, 2);
    } else if (id === "yuma") {
        // una serpiente que le da la vuelta entera al corcho
        const n = 150, P = Array.from({
            length: n
        }, (_, i) => {
            const u = i / n, a = t * .9 - u * 5.4 * sale, r = 1 + .1 * Math.sin(u * 15 - t * 4);
            return [ x + Math.cos(a) * 92 * r, cy + Math.sin(a) * 25 * r, (u < .07 ? 5 + u * 60 : 10 * (1 - u) + 1) * sale ];
        });
        m.fillStyle = rgba(E.luz, .9);
        for (const [ a, b, r ] of P) elipse(m, a, b, r + 1.4, r * .55 + 1.4);
        m.fillStyle = E.sombra;
        for (const [ a, b, r ] of P) elipse(m, a, b, r, r * .55);
        m.fillStyle = rgba(E.luz, 1);
        for (let i = 12; i < n - 8; i += 6) m.fillRect(Math.round(P[i][0]), Math.round(P[i][1]), 2, 1);
        m.fillStyle = "#ffd860";
        elipse(m, P[3][0], P[3][1] - 1, 2, 1);
    } else for (const [ z, color ] of [ [ 0, "#070918" ], [ Math.PI, "#fff2d0" ] ]) {
        const a = t * .9 + z, s = Math.sin(a);
        m.fillStyle = color;
        carpa(m, x + Math.cos(a) * 62, cy + s * 19, 104 * sale * Math.max(.3, Math.min(1, Math.abs(s) * 1.9)), 10 * sale, s > 0 ? -1 : 1, t);
    }
    m.restore();
}

// El cielo y el agua mientras pica y pelea. W, H y HOR son los del lienzo de pesca.
function ciudad(m, W, H, hor, t, alza, eclipse = 0) {
    const cx = Math.floor(W / 2), cy = Math.round(hor * .7), R = Math.round(hor * .46);
    m.save();
    m.beginPath();
    m.rect(0,0,W,hor);
    m.clip();
    for (let j = 0; j < 48; j++) {
        const a = j * TAU / 48 + t * .035;
        m.fillStyle = "#ffcd6780";
        for (let r = R + 4; r < R * (j % 3 ? 1.14 : 1.4); r++)
            m.fillRect(Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a)), 2, 2);
    }
    m.fillStyle = "#ffc34f";
    elipse(m, cx, cy, R, R);
    m.fillStyle = "#ffef9f";
    elipse(m, cx, cy, R - 4, R - 4);
    if (eclipse > 0) {
        const r = R - 6;
        m.fillStyle = "#170f26";
        elipse(m,cx,cy, r*eclipse,r*eclipse);
        m.fillStyle = "#ffc567";
        anillo(m,cx,cy,R+6,R+6);
        for (let i=0;i<16;i++) {
            const a = i*TAU/16+t*.08;
            const x = cx+Math.cos(a)*(R+6), y = cy+Math.sin(a)*(R+6);
            estrella(m,x,y,i%2 ? 2 : 4,"#ffea94");
        }
    }
    for (let z = 0; z < 3; z++) {
        for (let x = 0; x < W; x++) {
            const u = x / W;
            const y = Math.floor(hor * (1 - (.34 - .1*z) * (Math.abs(u-.5)+.35+.23*Math.sin(15*u+z)+.1*Math.cos(46*u+z)+.03*Math.sin(x))));
            m.fillStyle = [ "#b24832", "#7d2c32", "#44162d" ][z];
            m.fillRect(x, y, 1, hor-y);
        }
    }
    if (alza > 0) for (let j = -14; j <= 14; j++) {
        const x = cx + j * 31;
        const alto = Math.round((10 + azar(j+20)*24 + (j%5 ? 0 : 44)) * alza * Math.min(1,Math.abs(j)/4));
        if (alto < 3) continue;
        for (let h = 0; h < alto; h+=4) {
            const a = Math.ceil(4 + (alto-h)*.21);
            m.fillStyle = "#793124";
            m.fillRect(x-a,hor-h-4,a*2,4);
            m.fillStyle = "#e38726";
            m.fillRect(x-a,hor-h-4,a,4);
            m.fillStyle = "#ffda63";
            m.fillRect(x-a,hor-h-4,a*2,1);
            m.fillStyle = "#4e182b";
            m.fillRect(x-2,hor-h-3,4,3);
        }
        if (alto > 14) {
            m.fillStyle = "#ffe883";
            m.fillRect(x-5,hor-alto-7,11,6);
            m.fillRect(x,hor-alto-14,1,9);
            m.fillStyle = "#8a3025";
            m.fillRect(x-2,hor-alto-6,5,5);
        }
    }
    m.restore();
    for (let j=0; j<170; j++) {
        const v=azar(j+55), x=Math.round(cx+(azar(j)-.5)*W), y=hor+Math.round(v*(H-hor));
        m.fillStyle=rgba([255,196,67],Math.abs(x-cx)<R*(1-v*.6) ? .6 : .21);
        m.fillRect(x+Math.round(Math.sin(t*3+j)*5),y,2+j%10,1);
    }
}

export function cieloEterno(m, id, { paso, t, pelea = false, captura = 0, x = 240, y = 110, W = 360, H = 160, HOR = 70 }) {
    const E = ETERNOS[id], k = suave(t / 1.1), fuerza = pelea ? 1 : .75, calma = quieto();
    m.save();
    // un temblor corto al picar
    if (t < .9 && !calma) m.translate(Math.round(Math.sin(t * 90) * 3 * (1 - t / .9)), Math.round(Math.cos(t * 75) * 2 * (1 - t / .9)));
    m.globalAlpha = k;
    m.drawImage(degradado(W + 8, HOR + 6, E.cielo), -4, 0);
    m.globalAlpha = k * .9;
    m.drawImage(degradado(W + 8, H - HOR - 6, E.agua), -4, HOR + 6);
    m.globalAlpha = 1;
    if (id === "kunpeng") {
        galaxia(m, 214, 34, 176, t * 1.6, k, HOR + 5);
        meteoros(m, W, HOR, t, pelea ? 8 : 5, E.luz, k, 1.2);
        // el reflejo de la galaxia en el lago
        for (let i = 0; i < 130; i++) {
            const e = ESTRELLAS[i * 4], an = e.a + t * .15, px = 214 + Math.cos(an) * e.r * 176, py = HOR + 10 + Math.abs(Math.sin(an)) * e.r * 78 + Math.sin(t * 3 + i) * 1.5;
            m.globalAlpha = k * .5;
            m.fillStyle = TONOS_GALAXIA[e.c];
            m.fillRect(Math.round(px), Math.round(py), 2 + i % 3, 1);
        }
        m.globalAlpha = 1;
        constelacion(m, W, HOR, lim(captura * 1.25), k, t);
    } else if (id === "jaguar_del_sol") {
        ciudad(m,W,H,HOR+6,calma ? 0 : t,0);
        if (pelea && paso?.naturalWidth && !calma) {
            const u = (t % 4) / 4, px = Math.round((W+96)*u)-96;
            const f = Math.floor(t*12)%12;
            m.drawImage(tenido(paso,E.sombra,"jaguar-paso"), f*96,0,96,60,px,HOR-38,96,60);
            for(let i=0;i<6;i++) {
                const a=(t*2+i/6)%1;
                m.fillStyle=rgba(E.oro,1-a);
                anillo(m,px+60-a*50,HOR+13,2+22*a,1+4*a);
            }
        }
    } else if (id === "yuma") cieloTormenta(m, E, t, k, W, H, HOR, pelea, calma); else cieloPartido(m, t, k, captura, W, H, HOR, calma);
    gotasArriba(m, W, H, t, pelea ? 110 : 60, E.luz, k * .8);
    // horizonte encendido
    m.fillStyle = rgba(E.luz, k * (.6 + .3 * Math.sin(t * 4)));
    m.fillRect(-4, HOR + 5, W + 8, 1);
    m.fillStyle = rgba(E.luz2, k * .35);
    m.fillRect(-4, HOR + 3, W + 8, 2);
    if (id !== "jaguar_del_sol") sombraEterna(m, id, E, t, x, y, fuerza, W, H, HOR);
    else if (!pelea) for (const d of [-1,1]) {
        m.fillStyle = E.sombra;
        elipse(m, x+d*17, y+8, 11, 6);
        m.fillStyle = "#64ffc2";
        elipse(m, x+d*17, y+8, 7, 3);
        m.fillStyle = E.sombra;
        elipse(m, x+d*17, y+8, 2, 3);
    }
    // ondas desde el corcho
    for (let i = 0; i < 5; i++) {
        const q = (t * .55 + i / 5) % 1;
        m.fillStyle = rgba(i % 2 ? E.oro : E.luz, .85 * (1 - q));
        anillo(m, x, y + 3, 6 + q * 130, (6 + q * 130) * .2);
    }
    if (t < 2.3) {
        const b = t < .16 ? t / .16 : 1 - suave((t - 1.1) / 1.2);
        if (b > 0) pilar(m, x, Math.round(y + 2), y + 4, 4 + 11 * b, t, E, b);
        for (let i = 0; i < 44; i++) {
            const a = -Math.PI * (.12 + .76 * azar(i)), v = 60 + azar(i + 4) * 130, px = x + Math.cos(a) * v * t, py = y + Math.sin(a) * v * t + 95 * t * t;
            if (py > y + 4) continue;
            m.fillStyle = i % 3 ? "#ffffff" : rgba(E.luz, 1);
            m.fillRect(Math.round(px), Math.round(py), 1 + i % 2, 1 + i % 2);
        }
    }
    m.restore();
    if (t < .22) {
        m.fillStyle = `rgba(255,255,255,${1 - t / .22})`;
        m.fillRect(0, 0, W, H);
    }
}

// El aviso va encima de todo lo demás y dura lo que tarda en entenderse.
export function avisoEterno(m, id, t, W = 360) {
    const E = ETERNOS[id];
    if (t > 3) return;
    const a = suave((t - .12) / .2) * (1 - suave((t - 2.3) / .6));
    const franja = Math.round(13 * suave(t / .3) * (1 - suave((t - 2.5) / .5)));
    m.fillStyle = "#000";
    m.fillRect(0, 0, W, franja);
    m.fillRect(0, 160 - franja, W, franja);
    if (a <= .02) return;
    const s = signo(E.signo, 40), sx = Math.round(228 - s.width / 2), sy = Math.round(34 - s.height / 2) + Math.round(8 * (1 - suave((t - .12) / .25)));
    m.globalAlpha = a;
    const oscuro = tenido(s, E.sombra, `${E.signo}40o`), oro = tenido(s, rgba(E.oro, 1), `${E.signo}40c`);
    for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) m.drawImage(oscuro, sx + i, sy + j);
    m.drawImage(oro, sx, sy);
    m.globalAlpha = 1;
}

const FIGURA = {
    p: [ [ .10, .52 ], [ .17, .40 ], [ .27, .34 ], [ .40, .36 ], [ .52, .46 ], [ .64, .58 ], [ .74, .55 ], [ .84, .32 ], [ .86, .80 ], [ .30, .60 ], [ .46, .64 ], [ .20, .10 ], [ .08, .06 ], [ .42, .10 ], [ .58, .04 ], [ .72, .12 ] ],
    l: [ [ 0, 1 ], [ 1, 2 ], [ 2, 3 ], [ 3, 4 ], [ 4, 5 ], [ 5, 6 ], [ 6, 7 ], [ 6, 8 ], [ 0, 9 ], [ 9, 10 ], [ 10, 5 ], [ 2, 11 ], [ 11, 12 ], [ 12, 1 ], [ 3, 13 ], [ 13, 14 ], [ 14, 15 ], [ 15, 4 ] ]
};

// Mientras lo traes, las estrellas se van uniendo hasta dibujarlo.
function constelacion(m, w, h, k, a, t) {
    const P = FIGURA.p.map(([ x, y ]) => [ w * (.36 + x * .6), h * (.06 + y * .84) ]), hasta = k * FIGURA.l.length;
    FIGURA.l.forEach(([ i, j ], n) => {
        const q = lim(hasta - n);
        if (!q) return;
        const L = Math.hypot(P[j][0] - P[i][0], P[j][1] - P[i][1]);
        m.fillStyle = rgba([ 255, 236, 170 ], a * .85);
        for (let z = 0; z < L * q; z += 1) if (z % 3 < 2) m.fillRect(Math.round(P[i][0] + (P[j][0] - P[i][0]) * z / L), Math.round(P[i][1] + (P[j][1] - P[i][1]) * z / L), 1, 1);
    });
    P.forEach(([ x, y ], i) => estrella(m, x, y, Math.sin(t * 3 + i) > .3 ? 2 : 1, rgba([ 255, 246, 200 ], a)));
}

export function cinematicaEterna(area, pez, { arte, sonar = () => {}, vibrar = () => {}, reloj, alCerrar }) {
    const E = ETERNOS[pez.id], kun = pez.id === "kunpeng", yuma = pez.id === "yuma", dual = pez.id === "yinyang", calma = quieto();
    const div = document.createElement("div");
    div.className = `pesca-eterna pe-${pez.id}`;
    div.innerHTML = `<canvas class="pe-lienzo" aria-label="${pez.nombre}"></canvas>
      <p class="pe-verso" aria-live="polite"></p>
      <div class="pe-titulo"><small>ETERNAL CATCH</small><b>${pez.nombre}</b><span>${E.leyenda}</span><em>+${pez.monedas} coins · a scroll for Our Room</em><i>tap to continue</i></div>`;
    area.appendChild(div);
    const cv = div.querySelector("canvas"), m = cv.getContext("2d"), verso = div.querySelector(".pe-verso");
    const sec = CUADROS_ETERNOS[pez.id], Q = SECUENCIA[pez.id], hojas = Array.from({
        length: sec.hojas
    }, (_, i) => {
        const h = new Image;
        h.src = arte(`pesca/epico_${pez.id}_${i}.png`);
        return h;
    });
    const SALE = ROMPE + Q.titulo, CIERRA = SALE + 1.6;
    const calco = lienzo(1, 1), cm = calco.getContext("2d");
    let W = 0, H = 0, t0 = reloj(), vivo = true, puesto = "", tocado = false;
    const sonidos = [ [ .1, "grieta" ], [ OJO + .1, "encuentro" ], [ TRAGA, "grieta" ], [ ROMPE, "no" ], [ ROMPE + .15, "hallazgo" ], [ REVELA, "descubrimiento" ], [ REVELA + 1, "hito" ], [ SALE + .8, "moneda" ], ...Q.golpes.map(g => [ ROMPE + g, "aletazo" ]) ].map(([ s, n ]) => ({ s, n }));
    Musica.tocar(E.musica);
    const medir = () => {
        const dpr = window.devicePixelRatio || 1, w = div.clientWidth, h = div.clientHeight, base = Math.max(1, Math.floor(h * dpr / 206));
        // una secuencia mide 290 de alto: la pantalla nunca puede ser más alta que su cuadro
        const k = h * dpr / base > sec.h ? base + 1 : base;
        const nw = Math.ceil(w * dpr / k), nh = Math.ceil(h * dpr / k);
        if (nw === W && nh === H) return;
        W = cv.width = nw;
        H = cv.height = nh;
        cv.style.width = `${nw * k / dpr}px`;
        cv.style.height = `${nh * k / dpr}px`;
        m.imageSmoothingEnabled = false;
    };
    const enHoja = (g, i, x, y) => {
        const [ h, sx, sy, w, al, ox, oy ] = sec.r[i];
        if (w > 1) g.drawImage(hojas[h], sx, sy, w, al, Math.round(x) + ox, Math.round(y) + oy, w, al);
    };
    // la forma de un cuadro en un solo color
    const forma = (i, x, y, color) => {
        if (calco.width !== W || calco.height !== H) {
            calco.width = W;
            calco.height = H;
        }
        cm.globalCompositeOperation = "source-over";
        cm.clearRect(0, 0, W, H);
        enHoja(cm, i, x, y);
        cm.globalCompositeOperation = "source-in";
        cm.fillStyle = color;
        cm.fillRect(0, 0, W, H);
        return calco;
    };
    const RELAMPAGOS = [ .6, 1.25, 2.05, 3.2, 4.1, TRAGA + .15, TRAGA + .6, TRAGA + 1, ROMPE + .1, ROMPE + .75, ROMPE + 1.3, ROMPE + 2, ROMPE + 2.62 ];
    // de 1 a 0 mientras dura la luz de un rayo, con su parpadeo
    const destello = e => {
        for (const r of RELAMPAGOS) if (e >= r && e < r + .34) {
            const u = (e - r) / .34;
            return u > .25 && u < .42 ? .15 : 1 - u;
        }
        return 0;
    };
    const fondoYuma = e => {
        const s = e - ROMPE, hor = Math.round(H * .66);
        if (e < REVELA) {
            // tormenta del Catatumbo, sin lluvia: nubes que se encienden por dentro
            const d = calma ? 0 : destello(e), claro = d > .45;
            m.drawImage(degradado(W, hor, claro ? [ "#1c2c5c", "#30508c", "#4c80b8", "#78b4d8", "#a8dcec", "#d8f8f4" ] : E.cielo), 0, 0);
            for (let i = 0; i < 9; i++) {
                const x = (azar(i + 3) * (W + 160) + e * (6 + i % 3 * 5)) % (W + 160) - 80, y = H * (.1 + .3 * azar(i + 20));
                nube(m, x, y + 12, 30 + 34 * azar(i + 8), claro ? [ "#3c5c98", "#6c9ccc", "#c0e8f4" ] : [ "#06101f", "#0a1b33", "#102a48" ], i * 9);
            }
            RELAMPAGOS.forEach((r, i) => {
                if (!calma && e >= r && e < r + .34) rayo(m, W * (.1 + .8 * azar(i * 7 + 1)), 0, hor, i * 50 + Math.floor((e - r) * 9), destello(e));
            });
            // los cerros de la orilla
            for (let x = 0; x < W; x++) {
                const h = 9 + 7 * Math.sin(x * .021 + 1) + 4 * Math.sin(x * .057) + 2 * Math.sin(x * .19);
                m.fillStyle = claro ? "#183458" : "#050f1c";
                m.fillRect(x, hor - Math.round(h), 1, Math.round(h));
            }
            m.drawImage(degradado(W, H - hor, claro ? [ "#a8dcec", "#4c80b8", "#30508c", "#1c2c5c" ] : E.agua), 0, hor);
        } else if (s < 6.2) {
            // volando sobre la selva: el suelo pasa por debajo, cada vez más rápido hacia el frente
            m.drawImage(degradado(W, H, [ "#ffe9a8", "#f8d080", "#b8d890", "#6cbc8c", "#34947c", "#1c6c6c", "#104c5c", "#0a3448" ]), 0, 0);
            for (let i = 0; i < 90; i++) {
                const q = (azar(i) + s * (.24 + .1 * azar(i + 5))) % 1, p = q * q, y = p * H * 1.1, x = W / 2 + (azar(i + 40) - .36 - q * .16) * W * (.7 + p * 2);
                m.fillStyle = i % 3 ? "rgba(6,48,56,.5)" : "rgba(210,250,214,.55)";
                m.fillRect(Math.round(x), Math.round(y), Math.round(3 + p * 26), Math.max(1, Math.round(p * 3)));
            }
            for (let i = 0; i < 7; i++) {
                const q = (azar(i + 60) + s * .3) % 1, p = q * q;
                nube(m, W / 2 + (azar(i + 70) - .4 - q * .3) * W * (.9 + p * 1.5), H * (.04 + p * 1.15), 8 + p * 46, [ "#8cd0c4", "#c8f0dc", "#fffbe8" ], i * 13);
            }
        } else {
            m.drawImage(degradado(W, hor + 20, [ "#0c3a5c", "#14607a", "#248c8c", "#58b494", "#a8d488", "#ffe08c", "#ffc070" ]), 0, 0);
            for (let i = 0; i < 14; i++) {
                const a = Math.PI + (i + .5) / 14 * Math.PI + Math.sin(e * .1) * .05;
                m.fillStyle = `rgba(255,240,170,${i % 2 ? .13 : .06})`;
                m.beginPath();
                m.moveTo(W * .62, hor);
                m.lineTo(W * .62 + Math.cos(a) * W, hor + Math.sin(a) * W);
                m.lineTo(W * .62 + Math.cos(a + .13) * W, hor + Math.sin(a + .13) * W);
                m.fill();
            }
            for (let i = 0; i < 6; i++) nube(m, (azar(i + 3) * (W + 160) + e * (3 + i % 3 * 2)) % (W + 160) - 80, H * (.12 + .3 * azar(i + 31)), 14 + 20 * azar(i + 8), [ "#5cb0a0", "#a8dcb4", "#fff4c8" ], i * 9);
            for (let x = 0; x < W; x++) {
                const h = 15 + 9 * Math.sin(x * .017 + 2) + 5 * Math.sin(x * .05), h2 = 7 + 5 * Math.sin(x * .031) + 2 * Math.sin(x * .2);
                m.fillStyle = "#3c8c7c";
                m.fillRect(x, hor - Math.round(h), 1, Math.round(h));
                m.fillStyle = "#14584c";
                m.fillRect(x, hor - Math.round(h2), 1, Math.round(h2));
            }
            m.drawImage(degradado(W, H - hor, [ "#ffe08c", "#a8d488", "#3ca08c", "#187078", "#0c4460" ]), 0, hor);
            // garzas que la acompañan
            for (let i = 0; i < 11; i++) {
                const x = (azar(i + 80) * W * 1.3 - e * (14 + azar(i) * 12)) % (W * 1.3), px = Math.round(x < 0 ? x + W * 1.3 : x) - 10, y = Math.round(H * (.08 + .36 * azar(i + 90)) + Math.sin(e * 1.4 + i) * 3), al = Math.sin(e * 9 + i * 2);
                m.fillStyle = "#ffffff";
                for (let j = 1; j < 5; j++) {
                    m.fillRect(px - j, y - Math.round(j * al * .8), 1, 1);
                    m.fillRect(px + j, y - Math.round(j * al * .8), 1, 1);
                }
                m.fillRect(px - 1, y, 4, 1);
            }
        }
        if (e < REVELA || s >= 6.2) {
            for (let i = 0; i < 46; i++) {
                const y = hor + 2 + azar(i) * (H - hor - 3), L = 10 + azar(i + 3) * 44, x = (azar(i + 7) * (W + 140) + e * (20 + azar(i) * 50)) % (W + 140) - 70;
                m.fillStyle = e < REVELA ? rgba(E.luz, .4) : "rgba(255,252,224,.75)";
                m.fillRect(Math.round(x), Math.round(y), Math.round(L), 1);
            }
            m.fillStyle = rgba(e < REVELA ? E.luz : [ 255, 250, 210 ], .8);
            m.fillRect(0, hor, W, 1);
        }
        return hor;
    };
    const NOCHE = numeros([ "#05061a", "#0a0d2c", "#141a48", "#202a68", "#303e88" ]), DIA = numeros([ "#e88c58", "#f4a868", "#fcc480", "#ffdc9c", "#ffecbc" ]);
    const JADE = numeros([ "#2c8c84", "#1f7878", "#17646c", "#115060", "#0c3e52", "#082c40" ]);
    // El cielo ya es el símbolo: la luna en la noche, un sol negro en el día, y gira con los peces.
    const giroCielo = s => s < 0 ? -Math.PI / 2 - TAU * 3 * lim((s + ROMPE - TRAGA) / (ROMPE - TRAGA)) ** 2 : -Math.PI / 2 - Math.PI * suave((s - .1) / 1.25) - (s > 1.5 ? (s - 1.5) ** 2 * 1.9 : 0);
    const fondoDual = e => {
        const s = e - ROMPE, hor = Math.round(H * .66), cx = W / 2;
        if (e < REVELA) {
            // antes de que salgan, la luna y el sol se buscan hasta quedar uno sobre el otro
            const g = calma ? -Math.PI / 2 : giroCielo(s), R = H * 1.08, junta = s < 0 ? suave((e - TRAGA) / .85) : 0, noche = mitades(R, g);
            porPunto(m, W, H, (x, y, b) => {
                const agua = y > hor, dy = agua ? (y - hor) * 1.5 : y - hor, dx = x - cx + (agua ? Math.sin(y * .9 + e * 5) * (2 + (y - hor) * .06) : 0);
                const t = noche(dx, dy) ? NOCHE : DIA, q = agua ? .9 - (y - hor) / (H - hor) * .9 : y / hor;
                return t[Math.min(4, Math.floor(q * 4 + b))];
            });
            for (let i = 0; i < 150; i++) {
                const x = Math.round(azar(i) * W), y = Math.round(azar(i + 200) * hor);
                if (!noche(x - cx, y - hor) || Math.sin(e * 3 + i) < -.6) continue;
                if (i % 11 === 0) estrella(m, x, y, 2, "#b8d4ff"); else {
                    m.fillStyle = i % 3 ? "#b8d4ff" : "#ffffff";
                    m.fillRect(x, y, 1, 1);
                }
            }
            for (const k of [ 1, -1 ]) {
                const lejos = H * .45 * (1 - junta), x = cx + Math.cos(g) * lejos * k, y = hor + (H * .3 - hor) * junta + Math.sin(g) * lejos * k, r = H * .1;
                if (y > hor + r) continue;
                m.save();
                m.beginPath();
                m.rect(0, 0, W, hor);
                m.clip();
                for (const [ z, c ] of k > 0 ? [ [ 1.5, "#202a68" ], [ 1.25, "#4860a8" ], [ 1, "#f4f8ff" ] ] : [ [ 1.5, "#ffecbc" ], [ 1.25, "#ffffff" ], [ 1, "#0a0d2c" ] ]) {
                    m.fillStyle = c;
                    elipse(m, x, y, r * z, r * z);
                }
                if (k > 0) {
                    m.fillStyle = "#c4d4f0";
                    for (const [ a, b, z ] of [ [ -.35, -.2, .24 ], [ .3, .25, .3 ], [ .1, -.5, .14 ], [ -.3, .45, .13 ] ]) elipse(m, x + a * r, y + b * r, r * z, r * z);
                }
                m.restore();
            }
            // los cerros del lago y la pagoda, a contraluz
            for (let x = 0; x < W; x++) {
                const h = 13 + 9 * Math.sin(x * .019 + 2.2) + 4 * Math.sin(x * .051), h2 = 5 + 4 * Math.sin(x * .034 + 1) + 1.5 * Math.sin(x * .21);
                m.fillStyle = "#6c4c80";
                m.fillRect(x, hor - Math.round(h), 1, Math.round(h));
                m.fillStyle = "#3c2c5c";
                m.fillRect(x, hor - Math.round(h2), 1, Math.round(h2));
            }
            const px = Math.round(W * .84);
            m.fillStyle = "#3c2c5c";
            for (let i = 0; i < 5; i++) {
                const a = 9 - i, y = hor - 12 - i * 7;
                m.fillRect(px - a + 3, y, a * 2 - 6, 7);
                m.fillRect(px - a, y, a * 2, 1);
                m.fillRect(px - a + 1, y - 1, a * 2 - 2, 1);
                m.fillRect(px - a - 1, y + 1, 2, 1);
                m.fillRect(px + a - 1, y + 1, 2, 1);
            }
            m.fillRect(px - 2, hor - 46, 4, 6);
            m.fillRect(px, hor - 52, 1, 8);
            for (let i = 0; i < 46; i++) {
                const y = hor + 2 + azar(i) * (H - hor - 3), L = 10 + azar(i + 3) * 40, x = (azar(i + 7) * (W + 140) + e * (16 + azar(i) * 40)) % (W + 140) - 70;
                m.fillStyle = i % 2 ? rgba(E.luz, .5) : "rgba(255,244,210,.6)";
                m.fillRect(Math.round(x), Math.round(y), Math.round(L), 1);
            }
        } else if (s < 4.85) {
            // remolino de noche y día: la cámara va por el centro
            const u = s - 3, cy = H / 2, esc = Math.hypot(W, H) / 2, gira = calma ? 0 : u * 3.4;
            const N = numeros([ "#0a0d2c", "#141a48", "#202a68", "#303e88", "#4860a8" ]), D = numeros([ "#c86c4c", "#e88c58", "#f4a868", "#fcc480", "#ffe8b4" ]);
            porPunto(m, W, H, (x, y, b) => {
                const dx = x - cx, dy = y - cy, r = Math.sqrt(dx * dx + dy * dy) / esc, l = Math.log(r + .035), an = Math.atan2(dy, dx), v = Math.sin(an + l * 2.3 - gira);
                const franja = Math.sin(l * 9 - u * 16 + an * 3) * .09, q = 1 - r * .95 + franja + Math.max(0, .16 - Math.abs(v)) * 1.3;
                return (v > 0 ? N : D)[Math.max(0, Math.min(4, Math.floor(q * 4 + b)))];
            });
            for (let i = 0; i < 110; i++) {
                const a = azar(i) * TAU, q = (azar(i + 40) + u * (.7 + azar(i + 9) * .7)) % 1, r = q * q * esc * 1.1, L = 2 + q * 26;
                m.fillStyle = i % 3 ? "#ffffff" : rgba(E.oro, 1);
                for (let j = 0; j < L; j += 1) m.fillRect(Math.round(cx + Math.cos(a) * (r + j)), Math.round(cy + Math.sin(a) * (r + j)), q > .7 ? 2 : 1, 1);
            }
        } else {
            // desde arriba: el agua jade del lago, con lotos en la orilla
            const k = suave((s - 4.85) / 2.6), ox = W / 2 + 68 * suave((s - 6.3) / 1.5), oy = H / 2 - 2, pl = .46 + .54 * k, clave = `jade${W}x${H}`;
            if (!guardados.has(clave)) {
                const c = lienzo(W, H);
                porPunto(c.getContext("2d"), W, H, (x, y, b) => JADE[Math.min(5, Math.floor(Math.hypot(x - W / 2 - 50, (y - H / 2) * 1.15) / W * 7.6 + b))]);
                guardados.set(clave, c);
            }
            m.drawImage(guardados.get(clave), 0, 0);
            // reflejos que se mecen
            for (let i = 0; i < 90; i++) {
                const x = azar(i) * W + Math.sin(e * .9 + i) * 5, y = azar(i + 100) * H, L = (4 + azar(i + 50) * 12) * (.5 + .5 * Math.sin(e * 1.6 + i * 2));
                if (L < 2) continue;
                m.fillStyle = i % 4 ? "#3ca494" : "#9ce0c4";
                for (let j = 0; j < L; j++) m.fillRect(Math.round(x + j), Math.round(y + Math.sin(j * .5 + i) * 1.4), 1, 1);
            }
            // ondas que nacen del símbolo
            for (let i = 0; i < 4; i++) {
                const q = ((s - 4.85) / 6 + i / 4) % 1, R = 70 + q * W * .62;
                m.fillStyle = i % 2 ? rgba([ 255, 232, 170 ], .8 * (1 - q)) : rgba([ 190, 244, 226 ], .8 * (1 - q));
                anillo(m, ox, oy, R, R * pl);
                anillo(m, ox, oy, R + 1, (R + 1) * pl);
            }
            const entra = (1 - k) * 60;
            [ [ -.01, .03, 30, .6 ], [ .13, -.05, 19, 2.6 ], [ .0, .97, 34, 4.6 ], [ .155, 1.05, 20, 1.2 ], [ .98, .04, 27, 3.4 ], [ 1.01, .93, 33, 5.2 ], [ .88, 1.08, 17, .2 ], [ 1.03, .34, 15, 2 ], [ -.03, .30, 13, 3.9 ] ].forEach(([ x, y, r, a ], i) => {
                const px = Math.round(x * W + (x - .5) * entra * 2 + Math.sin(e * .7 + i) * 1.6), py = Math.round(y * H + (y - .5) * entra * 2 + Math.cos(e * .6 + i * 2) * 1.6), h = hojaLoto(r, a);
                m.fillStyle = "rgba(4,28,42,.55)";
                elipse(m, px + 3, py + 4, r, r);
                m.drawImage(h, px - (h.width >> 1), py - (h.height >> 1));
                if (i % 2 === 0 && i < 6) {
                    const f = florLoto(i ? 13 : 11), fx = px + (x < .5 ? 1 : -1) * Math.round(r * .55), fy = py + (y < .5 ? 1 : -1) * Math.round(r * .4);
                    m.drawImage(f, fx - (f.width >> 1), fy - (f.height >> 1));
                }
            });
        }
        return hor;
    };
    const petalos = (e, a) => {
        for (let i = 0; i < 34; i++) {
            const q = (azar(i) + e * (.05 + azar(i + 2) * .06)) % 1, x = Math.round((azar(i + 30) * 1.2 - q * .25 + Math.sin(e * 1.3 + i) * .02) * W), y = Math.round((q * 1.1 - .05) * H), g = Math.floor(e * 4 + i) % 4;
            m.fillStyle = rgba(i % 3 ? [ 255, 192, 208 ] : [ 255, 244, 232 ], a);
            m.fillRect(x, y, g === 1 ? 1 : 3, g === 3 ? 1 : 2);
            m.fillRect(x + (g === 2 ? 1 : 0), y + 2, 2, 1);
        }
    };
    const salpica = (x, y, u, n, sem) => {
        if (u < 0 || u > 1) return;
        for (let i = 0; i < n; i++) {
            const a = -Math.PI * (.14 + .72 * azar(i + sem)), v = 50 + azar(i + sem + 4) * 150, px = x + (azar(i + sem + 8) - .5) * 40 + Math.cos(a) * v * u * .8, py = y + Math.sin(a) * v * u + 190 * u * u;
            if (py > y + 3) continue;
            m.fillStyle = i % 3 ? "#ffffff" : rgba(i % 2 ? E.luz : E.oro, 1);
            m.fillRect(Math.round(px), Math.round(py), 1 + i % 3, 1 + i % 2);
        }
        m.fillStyle = `rgba(255,255,255,${1 - u})`;
        for (let z = 0; z < 2; z++) anillo(m, x, y + 2, 14 + u * 90 + z * 4, (14 + u * 90) * .16);
    };
    // El animal entero, cuadro por cuadro: primero su sombra, después él, con el aire que empuja.
    const actuar = (e, hor) => {
        const s = e - ROMPE, r = e - REVELA, n = Math.floor(s * sec.fps), x = (W - sec.w) / 2 + (pez.id === "jaguar_del_sol" ? suave((s - 5.6) / 2.4) * Math.min(W * .235, Math.max(0,W / 2 - 110)) : 0), y = (H - sec.h) / 2;
        const i = calma && r > 0 ? sec.salto + Math.floor(s * 4) % sec.ciclo : n < sec.salto ? n : sec.salto + (n - sec.salto) % sec.ciclo;
        m.save();
        // mientras sale, el agua le tapa lo que falta
        const filo = pez.id === "jaguar_del_sol" ? Math.round(H/2 + 16 + 68*suave(s/2) + H*suave((s-3)/.4)) : yuma || dual ? H : s < 1.3 ? hor + 12 : hor + 12 + (H - hor) * suave((s - 1.3) / .8);
        if (filo < H) {
            m.beginPath();
            m.rect(-20, -20, W + 40, filo + 20);
            m.clip();
        }
        const vela = yuma && !calma && destello(e) > .3;
        if (r < 0 && !vela) {
            const borde = Math.floor(e * 12) % 2 ? E.oro : E.luz, f = forma(i, x, y, rgba(borde, 1));
            for (const [ a, b ] of [ [ -2, 0 ], [ 2, 0 ], [ 0, -2 ], [ 0, 2 ], [ -1, -1 ], [ 1, 1 ], [ 1, -1 ], [ -1, 1 ] ]) m.drawImage(f, a, b);
            if (dual) enHoja(m, i, x, y); else m.drawImage(forma(i, x, y, E.sombra), 0, 0);
        } else {
            if (r >= 0 && r < .45) {
                const f = forma(i, x, y, "#ffffff");
                for (const [ a, b ] of [ [ -2, 0 ], [ 2, 0 ], [ 0, -2 ], [ 0, 2 ] ]) m.drawImage(f, a, b);
            }
            enHoja(m, i, x, y);
        }
        m.restore();
        if (filo < H && pez.id !== "jaguar_del_sol") for (let j = 0; j < 70; j++) {
            const q = (azar(j) + s * 1.8) % 1, px = W / 2 + (azar(j + 50) - .5) * 120 * (.5 + q), py = filo + 3 - Math.sin(q * Math.PI) * 34 * azar(j + 9);
            m.fillStyle = j % 3 ? "#ffffff" : rgba(E.luz, 1);
            m.fillRect(Math.round(px), Math.round(py), 1 + j % 3, 1 + j % 2);
        }
        const u = empuje(Q, s);
        if (u < .8 && r > 0 && !calma) viento(u / .8, hor, e);
    };
    // Cada aletazo: un anillo de aire, rachas que salen del centro y plumas sueltas
    const viento = (u, hor, e) => {
        const cx = W / 2 + (dual && e > ROMPE + 6 ? 68 : 0), cy = H * .5, a = 1 - u;
        for (let i = 0; i < 44; i++) {
            const g = azar(i) * TAU, d = (.2 + u * .9) * W * (.35 + .4 * azar(i + 7)), L = (6 + 22 * azar(i + 3)) * a;
            m.fillStyle = rgba(i % 4 ? [ 255, 255, 255 ] : E.oro, a * .85);
            for (let j = 0; j < L; j += 2) m.fillRect(Math.round(cx + Math.cos(g) * (d + j)), Math.round(cy + Math.sin(g) * (d + j) * .6), 2, 1);
        }
        m.fillStyle = rgba([ 255, 255, 255 ], a);
        if (!dual && pez.id !== "jaguar_del_sol") for (let z = 0; z < 2; z++) anillo(m, cx, hor + 20, 30 + u * W * .6 + z * 3, (30 + u * W * .6) * .16);
    };
    const fondo = e => {
        if (pez.id === "jaguar_del_sol") {
            const hor = Math.round(H * .72);
            m.drawImage(degradado(W,hor,E.cielo),0,0);
            m.drawImage(degradado(W,H-hor,E.agua),0,hor);
            const ancho = Math.ceil(W*.24);
            m.save();
            m.translate(Math.round(-ancho + (calma ? 0 : suave((e-ROMPE-5.6)/2.4)*W*.19)),0);
            ciudad(m,W+2*ancho,H,hor,calma ? 0 : e,suave((e-REVELA-2.35)/1.9),suave((e-ROMPE)/2.95));
            m.restore();
            return hor;
        }
        if (yuma) return fondoYuma(e);
        if (dual) return fondoDual(e);
        // Kun Peng: la galaxia entera gira detrás de él
        const hor = Math.round(H * .66), s = e - ROMPE, a = .35 + .65 * suave(e / 2), cerca = Math.exp(-((s - 4.7) ** 2) / .5), junta = s < 0 ? lim((e - TRAGA) / (ROMPE - TRAGA)) : 0;
        m.drawImage(degradado(W, hor, E.cielo), 0, 0);
        m.drawImage(degradado(W, H - hor, E.agua), 0, hor);
        galaxia(m, W / 2, H * .36, W * (s < 0 ? .62 - .34 * junta : .56 + .3 * cerca), e * 1.5 + 26 * junta * junta + (e > REVELA ? 5 * suave((e - REVELA) / 4) : 0), a, hor);
        meteoros(m, W, hor, e, s < 0 ? 4 : 10, E.luz, a);
        for (let i = 0; i < 150; i++) {
            const z = ESTRELLAS[i * 4], an = z.a + e * .15;
            m.globalAlpha = .55 * a;
            m.fillStyle = TONOS_GALAXIA[z.c];
            m.fillRect(Math.round(W / 2 + Math.cos(an) * z.r * W * .5), Math.round(hor + 3 + Math.abs(Math.sin(an)) * z.r * (H - hor) + Math.sin(e * 3 + i)), 2 + i % 3, 1);
        }
        m.globalAlpha = 1;
        m.fillStyle = rgba(E.luz, .8);
        m.fillRect(0, hor, W, 1);
        return hor;
    };
    const lunas = (cx, cy, R, e, a) => {
        // Kun Peng lleva un anillo con las fases de la luna
        m.fillStyle = rgba(E.oro, a * .8);
        anillo(m, cx, cy, R, R);
        anillo(m, cx, cy, R + 3, R + 3, 90);
        for (let i = 0; i < 12; i++) {
            const an = i / 12 * TAU + e * .12, x = cx + Math.cos(an) * (R + 1), y = cy + Math.sin(an) * (R + 1), f = i / 12 * 2 - 1;
            m.fillStyle = rgba([ 12, 13, 43 ], a);
            elipse(m, x, y, 6, 6);
            m.fillStyle = rgba([ 255, 246, 200 ], a);
            for (let j = -4; j <= 4; j++) {
                const w = Math.sqrt(16.5 - j * j), de = f < 0 ? -w : -w + 2 * w * f, ha = f < 0 ? w + 2 * w * f : w;
                if (ha - de > .6) m.fillRect(Math.round(x + de), Math.round(y + j), Math.max(1, Math.round(ha - de)), 1);
            }
        }
    };
    const pintar = e => {
        medir();
        m.setTransform(1, 0, 0, 1, 0, 0);
        m.globalAlpha = 1;
        m.fillStyle = "#000";
        m.fillRect(0, 0, W, H);
        // de cine: dos franjas negras hasta que sale del agua y las rompe
        const franja = Math.ceil(44 * H / div.clientHeight), abierta = suave((e - ROMPE) / .3);
        const franjas = () => {
            if (abierta >= 1) return;
            m.setTransform(1, 0, 0, 1, 0, 0);
            m.fillStyle = "#000";
            m.fillRect(0, 0, W, Math.round(franja * (1 - abierta)));
            m.fillRect(0, H - Math.round(franja * .6 * (1 - abierta)), W, franja);
        };
        if (e < ROMPE) {
            const u = calma ? 0 : lim((e - TRAGA) / (ROMPE - TRAGA)), tiembla = u < .84 ? u * 5 : 0;
            if (tiembla) m.translate(Math.round(Math.sin(e * 80) * tiembla), Math.round(Math.cos(e * 67) * tiembla));
            pintarIntro(m, W, H, e, pez.id, E, { fondo, destello, calma });
            franjas();
            return;
        }
        const aire = e > REVELA ? empuje(Q, e - ROMPE) : 9;
        const golpe = !calma && (aire < .35 ? (.35 - aire) * 1.4 : e < ROMPE + 1.1 ? 1 - (e - ROMPE) / 1.1 : e > REVELA && e < REVELA + .7 ? 1 - (e - REVELA) / .7 : 0);
        if (golpe) m.translate(Math.round(Math.sin(e * 80) * 6 * golpe), Math.round(Math.cos(e * 67) * 5 * golpe));
        const hor = fondo(e), lista = hojas.every(h => h.complete && h.naturalWidth > 0);
        const s = e - ROMPE, r = e - REVELA, w = 240, h = 210;
        // deja lugar al título cuando aparece
        const corre = suave((e - SALE + .5) / 1) * Math.min(W * .2, Math.max(0, W - w) / 2 + 10);
        const cx = W / 2 + corre, cy = H * .5;
        if (!dual || r < 0) gotasArriba(m, W, H, e, 120, E.luz, 1);
        if (dual && s < 1) for (const g of [ -1, 1 ]) {
            const b = s < .15 ? s / .15 : 1 - suave((s - .4) / .6);
            if (b > 0) pilar(m, W / 2 + g * 118, hor + 16, hor + 18, 6 + 26 * b, e, g < 0 ? E : { luz: E.luz2, luz2: E.oro }, b);
        }
        if (s < 2.4 && !dual && pez.id !== "jaguar_del_sol") {
            const b = s < .2 ? s / .2 : 1 - suave((s - 1.4) / 1);
            if (b > 0) pilar(m, W / 2, hor + 6, hor + 8, 10 + 46 * b, e, E, b);
            for (let i = 0; i < 130; i++) {
                const a = -Math.PI * (.08 + .84 * azar(i)), v = H * (.5 + azar(i + 4) * 1.2), x = W / 2 + Math.cos(a) * v * s * 1.2, y = hor + Math.sin(a) * v * s + H * .75 * s * s;
                if (y > hor + 8) continue;
                m.fillStyle = i % 3 ? "#ffffff" : rgba(i % 2 ? E.luz : E.oro, 1);
                m.fillRect(Math.round(x), Math.round(y), 1 + i % 3, 1 + i % 3);
            }
        }
        for (let i = 0; i < 4; i++) for (const ini of [ 0, REVELA - ROMPE ]) {
            const q = (s - ini - i * .16) / 1.5;
            if (q <= 0 || q >= 1) continue;
            m.fillStyle = rgba(i % 2 ? E.oro : [ 255, 255, 255 ], 1 - q);
            const R = 10 + q * W * .75;
            for (let z = 0; z < 2; z++) ini ? anillo(m, cx, cy, R + z, R + z) : anillo(m, W / 2, hor + 4, R + z, (R + z) * .18);
        }
        if (r > 0 && kun) lunas(W / 2 + 30, cy, Math.min(H * .47, 118), e, suave((s - 6.2) / .9));
        if (lista) {
            if (pez.id === "jaguar_del_sol") {
                const x = W/2 + suave((s-5.6)/2.4)*Math.min(W*.235,Math.max(0,W/2-110));
                const y = Math.round(H/2 + 16 + 68*suave(s/2));
                const ground = (1-suave((s-3)/.35))+suave((s-5.55)/1.45);
                if (ground>0) {
                    m.fillStyle=rgba([9,6,21],ground*.86);
                    elipse(m,x,y-1,103,11);
                    for (let j=0;j<4;j++) {
                        const u = (j/4+(calma ? 0 : s*.47))%1;
                        m.fillStyle = rgba(E.oro,(1-u)*ground);
                        anillo(m,x,y-1,64+u*84,4+u*10);
                    }
                }
                if (!calma) for (const d of [-1,1]) {
                    salpica(W/2+d*45,H/2+74,(s-3.02)/1.05,90,24+d);
                    salpica(W/2+d*79,H-6,(s-5.46)/1.25,180,72+d);
                }
            }
            actuar(e, hor);
            if (dual && r < 0) for (const [ t, x ] of [ [ .05, -118 ], [ .15, 118 ], [ 1.1, -105 ], [ 1.1, 110 ], [ 2.35, 0 ] ]) salpica(W / 2 + x, hor + 14, (s - t) / 1.1, 70, Math.round(t * 90 + x));
        }
        if (r > 0) {
            if (kun) for (let i = 0; i < 26; i++) {
                // plumas de luz que caen despacio
                const q = (azar(i) + r * (.05 + azar(i + 2) * .05)) % 1, x = Math.round((azar(i + 30) + Math.sin(r + i) * .04) * W), y = Math.round(q * H), g = Math.round(Math.sin(r * 2 + i) * 2);
                m.fillStyle = rgba(i % 3 ? E.luz : E.oro, suave(r) * (1 - q * .5));
                for (let j = -3; j <= 3; j++) m.fillRect(x + j, y + Math.round(j * g / 3), 1, Math.abs(j) < 2 ? 2 : 1);
            } else if (dual && s > 4.85) petalos(e, 1);
            for (let i = 0; i < 16; i++) {
                const z = (r * .8 + azar(i)) % 1;
                if (z < .35) estrella(m, cx + (azar(i + 11) - .5) * w * 1.15, cy + (azar(i + 21) - .5) * h * 1.05, z < .17 ? 3 : 1, rgba(E.oro, 1));
            }
        }
        m.setTransform(1, 0, 0, 1, 0, 0);
        for (const q of dual ? [ s, r, s - 4.68 ] : [ s, r ]) if (q >= 0 && q < .5) {
            m.fillStyle = `rgba(255,255,255,${(1 - q / .5) * (calma ? .35 : 1)})`;
            m.fillRect(0, 0, W, H);
        }
        franjas();
    };
    const anima = () => {
        if (!vivo) return;
        if (!div.isConnected) {
            vivo = false;
            Musica.detener(.3);
            return;
        }
        const e = (reloj() - t0) / 1e3;
        for (const q of sonidos) if (!q.ya && e >= q.s) {
            q.ya = true;
            sonar(q.n);
            if (q.s === ROMPE) vibrar([ 60, 30, 90, 30, 160 ]);
            if (q.s === REVELA) vibrar([ 40, 40, 260 ]);
        }
        const texto = e > .5 && e < OJO + .3 ? E.verso[0] : e > ROMPE + .9 && e < REVELA - .2 ? E.verso[1] : "";
        if (texto !== puesto) {
            puesto = texto;
            verso.textContent = texto;
            verso.classList.toggle("visible", !!texto);
        }
        div.classList.toggle("con-titulo", e >= SALE);
        div.classList.toggle("lista", e >= CIERRA);
        pintar(e);
        requestAnimationFrame(anima);
    };
    requestAnimationFrame(anima);
    const tocar = ev => {
        ev.preventDefault();
        ev.stopPropagation();
        const e = (reloj() - t0) / 1e3;
        if (e < 1) return;
        if (e < REVELA - .1) {
            // un toque adelanta hasta la revelación; no se la salta
            if (!tocado) t0 -= (REVELA - .05 - e) * 1e3;
            tocado = true;
            for (const q of sonidos) if (q.s < REVELA) q.ya = true;
            return;
        }
        if (e < CIERRA) return;
        div.removeEventListener("pointerdown", tocar);
        div.classList.add("saliendo");
        Musica.detener(.7);
        setTimeout(() => {
            vivo = false;
            div.remove();
        }, 700);
        alCerrar();
    };
    div.addEventListener("pointerdown", tocar);
    return div;
}
