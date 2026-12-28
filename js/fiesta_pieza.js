import { img, listo } from "./fiesta_escena.js";

const TINTA = "rgb(30,24,22)";

const COLORES_ALUMBRADO = [ "255,82,82", "255,214,90", "90,220,140", "110,170,255", "255,140,210", "255,255,236" ];

const DIG = {
    0: [ "111", "101", "101", "101", "111" ],
    1: [ "010", "110", "010", "010", "111" ],
    2: [ "111", "001", "111", "100", "111" ],
    3: [ "111", "001", "111", "001", "111" ],
    4: [ "101", "101", "111", "001", "001" ],
    5: [ "111", "100", "111", "001", "111" ],
    6: [ "111", "100", "111", "101", "111" ],
    7: [ "111", "001", "010", "010", "010" ],
    8: [ "111", "101", "111", "101", "111" ],
    9: [ "111", "101", "111", "001", "111" ]
};

export const PESEBRE = [ 94, 135, 138, 150 ];

export const REGALOS = [ 31, 130, 79, 146 ];

export function crearFiestaPieza({m: m, px: px, resplandor: resplandor, vidrio: vidrio, anioViejo: anioViejo = [ 142, 117 ]}) {
    const lugarAnioViejo=()=>typeof anioViejo==="function"?anioViejo():anioViejo;
    const [vx0, vy0, vx1, vy1] = vidrio;
    const rect = (x, y, w, h, c) => {
        m.fillStyle = c;
        m.fillRect(Math.round(x), Math.round(y), w, h);
    };
    function alumbrados(ahora) {
        m.save();
        m.beginPath();
        m.rect(vx0, vy0, vx1 - vx0 + 1, vy1 - vy0 + 1);
        m.clip();
        const tiras = [ [ vy0 + 40, 5, 0 ], [ vy0 + 48, 4, 2 ], [ vy0 + 55, 3, 4 ] ];
        const ancho = vx1 - vx0;
        tiras.forEach(([y, cae, des], j) => {
            const tramos = 3;
            for (let t = 0; t < tramos; t++) {
                const xa = vx0 + t * ancho / tramos;
                const xb = xa + ancho / tramos;
                let k = 0;
                for (let x = xa + 1; x < xb; x += 3, k++) {
                    const u = (x - xa) / (xb - xa);
                    const yy = y + cae * Math.sin(Math.PI * u);
                    const col = COLORES_ALUMBRADO[(k + des + t) % COLORES_ALUMBRADO.length];
                    const on = (Math.floor(ahora / 380) + k + j) % 4 !== 0;
                    if (!on) continue;
                    resplandor(Math.round(x), Math.round(yy), col, .18, 2);
                    px(x, yy, `rgb(${col})`);
                }
            }
        });
        const sx = vx1 - 15;
        const sy = vy0 + 30;
        const brillo = Math.floor(ahora / 900) % 2 === 0;
        for (let a = 0; a < 10; a++) {
            const r = a % 2 ? 2 : 5;
            const ang = -Math.PI / 2 + a * Math.PI / 5;
            const x = sx + Math.round(Math.cos(ang) * r);
            const y = sy + Math.round(Math.sin(ang) * r);
            px(x, y, brillo ? "rgb(255,236,150)" : "rgb(255,206,110)");
        }
        resplandor(sx, sy, "255,220,130", brillo ? .22 : .14, 6);
        m.restore();
    }
    const santa = {
        prox: 0,
        t0: 0,
        dur: 9e3,
        activo: false,
        regalito: null,
        vueltas: 0
    };
    const TRINEO = [ img("fiesta/trineo_0.png"), img("fiesta/trineo_1.png") ];
    function dibujarTrineo(x, y, ahora) {
        const i = TRINEO[Math.floor(ahora / 180) % 2];
        if (listo(i)) m.drawImage(i, x, y - 8);
        resplandor(x + 64, y + 6, "255,220,140", .3, 4);
    }
    function trineo(e, ahora) {
        if (!santa.prox) santa.prox = ahora + 6e3;
        if (!santa.activo && ahora >= santa.prox) {
            santa.activo = true;
            santa.t0 = ahora;
        }
        let pos = null;
        if (santa.activo) {
            const t = (ahora - santa.t0) / santa.dur;
            if (t >= 1) {
                santa.activo = false;
                santa.vueltas += 1;
                santa.prox = ahora + 7e4 + Math.random() * 9e4;
            } else {
                const x = vx1 + 4 - t * (vx1 - vx0 + 78);
                const y = vy0 + 9 + Math.round(3 * Math.sin(t * Math.PI * 2) - 2 * t);
                pos = [ x, y ];
                m.save();
                m.beginPath();
                m.rect(vx0, vy0, vx1 - vx0 + 1, vy1 - vy0 + 1);
                m.clip();
                for (let k = 1; k < 7; k++) {
                    if ((Math.floor(ahora / 90) + k) % 3) continue;
                    px(x + 70 + k * 3, y + 6 + k % 2, `rgba(255,236,170,${(1 - k / 7).toFixed(2)})`);
                }
                dibujarTrineo(Math.round(x), Math.round(y), ahora);
                m.restore();
            }
        }
        santa.pos = pos;
        const r = santa.regalito;
        if (r) {
            const t = (ahora - r.t0) / 1400;
            if (t > 1) santa.regalito = null; else {
                const y = r.y + t * t * 50;
                const x = r.x + t * 6;
                m.save();
                m.beginPath();
                m.rect(vx0, vy0, vx1 - vx0 + 1, vy1 - vy0 + 1);
                m.clip();
                rect(x, y, 4, 4, "rgb(60,150,96)");
                rect(x + 1, y, 1, 4, "rgb(240,200,90)");
                rect(x, y + 1, 4, 1, "rgb(240,200,90)");
                m.restore();
            }
        }
    }
    function figura(mapa, x, y, colores) {
        mapa.forEach((fila, j) => {
            for (let i = 0; i < fila.length; i++) {
                const c = colores[fila[i]];
                if (c) px(x + i, y + j, c);
            }
        });
    }
    const PERSONA = [ ".h.", "hfh", "ccc", "ccc", "c.c" ];
    function pesebre(p, ahora, noche) {
        const [x0, , x1] = PESEBRE;
        for (let x = x0; x <= x1; x++) {
            const alto = 2 + Math.round(1.5 * Math.sin((x - x0) / 5) + (x % 3 === 0 ? 1 : 0));
            for (let y = 150 - alto; y <= 150; y++) px(x, y, y === 150 - alto ? "rgb(104,150,72)" : (x + y) % 3 ? "rgb(70,112,56)" : "rgb(58,94,48)");
        }
        for (const [mx, alto, ancho] of [ [ 97, 9, 9 ], [ 133, 7, 8 ] ]) {
            for (let j = 0; j < alto; j++) {
                const w = Math.round(ancho * (j + 1) / alto / 2);
                for (let i = -w; i <= w; i++) px(mx + i, 147 - alto + j, (i + j) % 4 === 0 ? "rgb(150,134,118)" : i < 0 ? "rgb(176,162,146)" : "rgb(132,118,104)");
            }
        }
        rect(100, 148, 9, 2, "rgb(150,190,214)");
        px(101, 148, "rgb(220,240,250)");
        px(104, 147, "rgb(250,250,250)");
        px(105, 147, "rgb(250,250,250)");
        px(106, 146, "rgb(250,250,250)");
        px(107, 146, "rgb(250,170,60)");
        const cx = 116;
        for (let j = 0; j < 6; j++) {
            const w = j + 3;
            for (let i = -w; i <= w; i++) px(cx + i, 132 + j, j === 5 ? "rgb(150,112,56)" : (i + j) % 3 === 0 ? "rgb(176,136,70)" : "rgb(212,172,96)");
        }
        rect(cx - 7, 138, 1, 10, "rgb(110,74,48)");
        rect(cx + 7, 138, 1, 10, "rgb(110,74,48)");
        rect(cx - 6, 138, 13, 10, noche ? "rgb(60,44,36)" : "rgb(84,62,48)");
        const brilla = Math.floor(ahora / 700) % 2 === 0;
        px(cx, 128, "rgb(255,226,110)");
        px(cx - 1, 129, "rgb(255,226,110)");
        px(cx, 129, brilla ? "rgb(255,255,230)" : "rgb(255,236,150)");
        px(cx + 1, 129, "rgb(255,226,110)");
        px(cx, 130, "rgb(255,226,110)");
        px(cx, 131, "rgb(230,190,90)");
        rect(cx - 2, 145, 5, 2, "rgb(132,92,58)");
        px(cx - 2, 144, "rgb(230,196,110)");
        px(cx + 2, 144, "rgb(230,196,110)");
        px(cx, 144, "rgb(230,196,110)");
        const cols = (ropa, piel = "rgb(232,190,150)", pelo = "rgb(70,46,34)") => ({
            h: pelo,
            f: piel,
            c: ropa
        });
        if (p >= 2) figura([ "11..", "1111", "1111", "1..1" ], cx + 2, 141, {
            1: "rgb(150,112,84)"
        });
        if (p >= 3) figura([ ".11", "111", "111", "1.1" ], cx - 5, 142, {
            1: "rgb(120,120,128)"
        });
        if (p >= 4) {
            figura(PERSONA, x0 + 9, 140, cols("rgb(120,92,60)"));
            px(x0 + 12, 139, "rgb(150,110,70)");
            px(x0 + 12, 140, "rgb(150,110,70)");
            px(x0 + 12, 141, "rgb(150,110,70)");
        }
        if (p >= 5) {
            figura([ "111", "111", "1.1" ], x0 + 13, 145, {
                1: "rgb(246,246,240)"
            });
            figura([ "111", "111", "1.1" ], x0 + 18, 146, {
                1: "rgb(236,236,230)"
            });
            px(x0 + 13, 145, "rgb(60,56,56)");
            px(x0 + 18, 146, "rgb(60,56,56)");
        }
        if (p >= 6) figura(PERSONA, cx - 5, 141, cols("rgb(150,104,60)"));
        if (p >= 7) figura(PERSONA, cx + 3, 141, cols("rgb(90,130,200)", undefined, "rgb(90,130,200)"));
        if (p >= 9) {
            figura(PERSONA, x1 - 12, 141, cols("rgb(170,50,60)"));
            figura(PERSONA, x1 - 8, 142, cols("rgb(60,110,70)", "rgb(140,96,70)"));
            figura(PERSONA, x1 - 4, 141, cols("rgb(130,70,170)"));
            px(x1 - 11, 140, "rgb(240,200,80)");
            px(x1 - 7, 141, "rgb(240,200,80)");
            px(x1 - 3, 140, "rgb(240,200,80)");
        }
        if (p >= 8) {
            px(cx - 4, 131, "rgb(250,250,250)");
            px(cx - 3, 130, "rgb(250,250,250)");
            px(cx - 3, 131, "rgb(240,214,180)");
            px(cx - 2, 131, "rgb(250,250,250)");
            px(cx - 3, 129, "rgb(255,220,90)");
        }
        if (p >= 10) {
            px(cx - 1, 144, "rgb(250,246,236)");
            px(cx, 144, "rgb(250,246,236)");
            px(cx + 1, 144, "rgb(240,200,170)");
        }
    }
    function luzDelPesebre(p, ahora) {
        const cx = 116;
        resplandor(cx, 129, "255,226,120", Math.floor(ahora / 700) % 2 === 0 ? .4 : .3, 5);
        resplandor(cx, 143, "255,190,110", .22, 6);
        if (p >= 10) resplandor(cx, 144, "255,240,200", .3, 3);
    }
    function regalosAbiertos() {
        const abierta = (x, y, w, h, col, sombra, cinta) => {
            rect(x, y + 2, w, h - 2, col);
            rect(x + w - 2, y + 2, 2, h - 2, sombra);
            rect(x + 1, y + 3, w - 2, 1, "rgb(60,40,30)");
            rect(x + w + 1, y + h - 2, w - 1, 2, col);
            rect(x + w + 1, y + h - 2, w - 1, 1, cinta);
            px(x + 2, y + 1, "rgb(250,240,220)");
            px(x + 4, y, "rgb(250,240,220)");
        };
        abierta(35, 136, 9, 8, "rgb(78,118,210)", "rgb(56,88,170)", "rgb(250,250,246)");
        abierta(60, 136, 9, 8, "rgb(206,58,62)", "rgb(160,40,46)", "rgb(240,200,90)");
    }
    function cartelAnio(anio) {
        const [x,y]=lugarAnioViejo();
        const [ax, ay] = [ x + 3, y + 24 ];
        const s = String(anio);
        rect(ax - 1, ay - 1, 18, 7, TINTA);
        rect(ax, ay, 16, 5, "rgb(246,238,222)");
        [ ...s ].forEach((d, i) => {
            const g = DIG[d];
            if (!g) return;
            g.forEach((fila, j) => {
                for (let k = 0; k < 3; k++) if (fila[k] === "1") px(ax + i * 4 + k, ay + j, "rgb(170,40,40)");
            });
        });
    }
    function maletita(ahora) {
        const x = 80;
        const y = 136 + (Math.floor(ahora / 500) % 6 === 0 ? -1 : 0);
        rect(x, y + 2, 14, 10, "rgb(170,92,60)");
        rect(x, y + 2, 14, 1, "rgb(206,126,86)");
        rect(x + 12, y + 2, 2, 10, "rgb(132,68,44)");
        rect(x + 4, y, 6, 1, "rgb(60,40,30)");
        rect(x + 4, y, 1, 2, "rgb(60,40,30)");
        rect(x + 9, y, 1, 2, "rgb(60,40,30)");
        rect(x + 2, y + 6, 10, 1, "rgb(230,190,90)");
        px(x + 6, y + 6, "rgb(250,230,150)");
        rect(x + 1, y + 12, 2, 1, TINTA);
        rect(x + 11, y + 12, 2, 1, TINTA);
    }
    return {
        ventana(e, ahora, clave) {
            const f = e.fiestas || {};
            if (f.alumbrados && clave !== "dia" && clave !== "siesta") alumbrados(ahora);
            if (f.santa && clave !== "dia") trineo(e, ahora); else santa.pos = null;
        },
        muebles(e, ahora, clave) {
            const fc = e.fiestaCo || {};
            if (fc.regalosAbiertos && (e.fiestas || {}).navidad) regalosAbiertos();
            if (fc.pesebre) pesebre(fc.pesebre, ahora, clave === "noche" || clave === "dormido");
            if (fc.anioViejo) cartelAnio(fc.anioViejo);
            if (fc.maleta) maletita(ahora);
        },
        luces(e, ahora, clave) {
            const fc = e.fiestaCo || {};
            if (fc.pesebre && clave !== "dia") luzDelPesebre(fc.pesebre, ahora);
        },
        cajas(e) {
            const fc = e.fiestaCo || {};
            const c = {};
            if (fc.pesebre) c.pesebre = PESEBRE;
            if (fc.regalosParaAbrir) c.regalos = REGALOS;
            if (fc.anioViejo) { const [x,y]=lugarAnioViejo(); c.anioviejo = [ x - 2, y - 2, x + 23, y + 33 ]; }
            if (fc.maleta) c.maleta = [ 79, 131, 94, 150 ];
            if (santa.pos) c.santa = [ Math.round(santa.pos[0]) - 2, Math.round(santa.pos[1]) - 10, Math.round(santa.pos[0]) + 70, Math.round(santa.pos[1]) + 18 ];
            return c;
        },
        atrapar(ahora) {
            if (!santa.pos) return false;
            santa.regalito = {
                t0: ahora,
                x: santa.pos[0] + 56,
                y: santa.pos[1] + 6
            };
            return true;
        },
        santaVolando: () => !!santa.pos,
        forzarSanta(ahora = 1) {
            santa.prox = ahora;
        }
    };
}