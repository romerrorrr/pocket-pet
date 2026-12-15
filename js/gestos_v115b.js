import { arrastrar, letrero, medidor, mezcla, clamp, lerp, VERDE, VERDE_O, ROJO, MADERA, MADERA_O, METAL, OLLA } from "./gestos.js";

import { reloj, tocar, soltar } from "./gestos_v115a.js";

const LECHE = "rgb(252,250,244)";

function batirArroz(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = paso.n || 6, CX = 150, CY = 112, VMAX = 1.25 / H.rapido(.2);
    el(s, "ellipse", {
        cx: CX,
        cy: CY + 8,
        rx: 122,
        ry: 66,
        fill: "rgb(206,214,226)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "ellipse", {
        cx: CX,
        cy: CY,
        rx: 108,
        ry: 52,
        fill: "rgb(246,246,240)"
    });
    const grumos = [];
    for (let i = 0; i < N; i++) grumos.push({
        a: i * 2 * Math.PI / N,
        r: 24 + i % 3 * 14,
        hp: 1,
        e: el(s, "ellipse", {
            rx: 9,
            ry: 6,
            fill: "rgb(255,255,252)",
            stroke: TINTA,
            "stroke-width": 1.8
        })
    });
    const gotas = el(s, "g", {});
    const batidor = el(s, "g", {
        opacity: 0
    });
    for (const dx of [ -6, 0, 6 ]) el(batidor, "path", {
        d: `M0 -30 Q${dx * 2} -10 ${dx} 0 Q0 6 ${-dx} 0`,
        fill: "none",
        stroke: METAL,
        "stroke-width": 2
    });
    el(batidor, "rect", {
        x: -3,
        y: -58,
        width: 6,
        height: 30,
        rx: 2,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("Whisk away the lumps of rice flour · chase them around the bowl · not too fast or it splashes");
    let ult = null, ultT = 0, salpica = 0;
    const pos = g => [ CX + g.r * 1.7 * Math.cos(g.a), CY + g.r * .8 * Math.sin(g.a) ];
    Object.assign(H.g, {
        tipo: "batir",
        bot: () => {
            const g = grumos.find(q => q.hp > 0);
            return g ? {
                t: "frotar",
                p: pos(g),
                amp: 9,
                n: 2
            } : {
                t: "wait",
                ms: 100
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            ult = p;
            ultT = H.ahora();
            batidor.setAttribute("opacity", 1);
        },
        mover: p => {
            if (!ult) return;
            batidor.setAttribute("transform", `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);
            const d = Math.hypot(p[0] - ult[0], p[1] - ult[1]), t = H.ahora(), v = d / Math.max(1, t - ultT);
            ult = p;
            ultT = t;
            if (v > VMAX && d > 6) {
                salpica++;
                const c = el(gotas, "circle", {
                    cx: p[0] + (Math.random() - .5) * 40,
                    cy: p[1] - 30 - Math.random() * 20,
                    r: 3,
                    fill: LECHE,
                    stroke: TINTA,
                    "stroke-width": 1
                });
                setTimeout(() => c.remove(), 400);
                H.sonar("no");
                return;
            }
            for (const g of grumos) {
                if (g.hp <= 0) continue;
                const [x, y] = pos(g);
                if (Math.hypot(p[0] - x, p[1] - y) < 16) {
                    g.hp -= d / 70;
                    if (g.hp <= 0) {
                        g.e.setAttribute("opacity", 0);
                        H.sonar("tocar");
                    } else {
                        g.e.setAttribute("rx", (3 + 6 * g.hp).toFixed(1));
                        g.e.setAttribute("ry", (2 + 4 * g.hp).toFixed(1));
                    }
                }
            }
            const n = grumos.filter(g => g.hp <= 0).length;
            cuenta.textContent = `${n} / ${N}`;
            if (n >= N) H.fin(Math.max(1, 3 - salpica * .12));
        },
        arriba: () => {
            ult = null;
            batidor.setAttribute("opacity", 0);
        }
    });
    H.bucle(t => {
        for (const g of grumos) {
            g.a += .004 * H.rapido(.3);
            const [x, y] = pos(g);
            g.e.setAttribute("cx", x.toFixed(1));
            g.e.setAttribute("cy", y.toFixed(1));
        }
    });
}

function camaronesFila(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 5, X0 = 46, X1 = 214, Y = 138;
    el(s, "rect", {
        x: 34,
        y: 34,
        width: 192,
        height: 132,
        rx: 6,
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "rect", {
        x: 42,
        y: 42,
        width: 176,
        height: 116,
        fill: "rgb(246,246,240)"
    });
    el(s, "line", {
        x1: X0,
        y1: Y,
        x2: X1,
        y2: Y,
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "5 4"
    });
    el(s, "ellipse", {
        cx: 262,
        cy: 112,
        rx: 30,
        ry: 40,
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const cams = [];
    for (let i = 0; i < N; i++) {
        const x = 262, y = 86 + i * 13;
        const g = el(s, "g", {
            transform: `translate(${x} ${y})`
        });
        H.dibujarCamaron(g, -8, -6, .7, i % 2 === 1);
        cams.push({
            x: x,
            y: y,
            x0: x,
            y0: y,
            g: g,
            puesto: false
        });
    }
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("Lay the shrimp in a row on the green line, evenly spaced from end to end");
    let toma = null;
    const IDEAL = i => X0 + 14 + (X1 - X0 - 28) * i / (N - 1);
    Object.assign(H.g, {
        tipo: "camarones",
        bot: () => {
            const i = cams.findIndex(c => !c.puesto);
            return i < 0 ? {
                t: "wait",
                ms: 100
            } : {
                t: "drag",
                ps: [ [ cams[i].x, cams[i].y ], [ IDEAL(i), Y ] ],
                ms: 260,
                soltar: true
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            toma = cams.find(c => !c.puesto && Math.hypot(p[0] - c.x, p[1] - c.y) < 12) || null;
        },
        mover: p => {
            if (toma) {
                toma.x = p[0];
                toma.y = p[1];
                toma.g.setAttribute("transform", `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);
            }
        },
        arriba: () => {
            if (!toma) return;
            const c = toma;
            toma = null;
            if (c.x < X0 - 6 || c.x > X1 + 6 || Math.abs(c.y - Y) > 30) {
                c.x = c.x0;
                c.y = c.y0;
                c.g.setAttribute("transform", `translate(${c.x0} ${c.y0})`);
                H.sonar("no");
                return;
            }
            c.puesto = true;
            H.sonar("tocar");
            const puestos = cams.filter(q => q.puesto);
            cuenta.textContent = `${puestos.length} / ${N}`;
            if (puestos.length < N) return;
            const xs = puestos.map(q => q.x).sort((a, b) => a - b);
            const notas = puestos.map(q => H.notaDe(q.y - Y, H.ancho(4, .35), 16));
            xs.forEach((x, i) => notas.push(H.notaDe(x - IDEAL(i), H.ancho(10, .35), 30)));
            H.fin(H.promedio(notas));
        }
    });
}

function salsaZigzag(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    el(s, "ellipse", {
        cx: 150,
        cy: 112,
        rx: 132,
        ry: 66,
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const ROLLOS = [ 86, 112, 138 ];
    const pasadas = ROLLOS.map(() => 0);
    for (const y of ROLLOS) {
        el(s, "rect", {
            x: 54,
            y: y - 10,
            width: 192,
            height: 20,
            rx: 10,
            fill: "rgb(242,240,232)",
            stroke: TINTA,
            "stroke-width": 2
        });
        el(s, "rect", {
            x: 60,
            y: y - 8,
            width: 180,
            height: 4,
            rx: 2,
            fill: "rgb(255,255,252)"
        });
    }
    const traz = el(s, "path", {
        d: "",
        fill: "none",
        stroke: "rgb(110,60,30)",
        "stroke-width": 3,
        "stroke-linecap": "round",
        "stroke-linejoin": "round"
    });
    const botella = el(s, "g", {
        opacity: 0
    });
    el(botella, "rect", {
        x: -7,
        y: -40,
        width: 14,
        height: 28,
        rx: 3,
        fill: "rgb(110,60,30)",
        stroke: TINTA,
        "stroke-width": 2
    });
    el(botella, "path", {
        d: "M-3 -12 L0 -2 L3 -12 Z",
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const cuenta = letrero(H, s, "", 14, 24, "start");
    H.ayuda("Zigzag the sweet soy sauce across the rolls · every roll needs at least two lines · keep it off the plate");
    let pts = null, sucio = 0, ladoAnt = [];
    Object.assign(H.g, {
        tipo: "zigzag",
        bot: () => ({
            t: "camino",
            ps: [ [ 70, 74 ], [ 100, 150 ], [ 130, 74 ], [ 160, 150 ], [ 190, 74 ], [ 220, 150 ], [ 236, 74 ] ],
            ms: 1400
        })
    });
    arrastrar(s, H, {
        abajo: p => {
            pts = [ p ];
            botella.setAttribute("opacity", 1);
            ladoAnt = ROLLOS.map(y => Math.sign(p[1] - y));
        },
        mover: p => {
            if (!pts) return;
            const q = pts[pts.length - 1];
            pts.push(p);
            botella.setAttribute("transform", `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);
            traz.setAttribute("d", pts.map((z, i) => `${i ? "L" : "M"}${z[0].toFixed(1)} ${z[1].toFixed(1)}`).join(" "));
            const enRollos = p[0] > 54 && p[0] < 246 && p[1] > 70 && p[1] < 154;
            if (!enRollos) sucio += Math.hypot(p[0] - q[0], p[1] - q[1]);
            ROLLOS.forEach((y, i) => {
                const l = Math.sign(p[1] - y);
                if (l && l !== ladoAnt[i] && p[0] > 54 && p[0] < 246) {
                    pasadas[i]++;
                    ladoAnt[i] = l;
                }
            });
            cuenta.textContent = pasadas.map(n => Math.min(2, n)).join(" · ");
        },
        arriba: () => {
            if (!pts) return;
            pts = null;
            botella.setAttribute("opacity", 0);
            if (pasadas.every(n => n >= 2)) H.fin(H.notaDe(sucio, H.ancho(40, .35), 200));
        }
    });
}

function amasarQueso(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const C = 4, F = 3, X0 = 70, Y0 = 62, CW = 40, CH = 30;
    el(s, "ellipse", {
        cx: 150,
        cy: 112,
        rx: 120,
        ry: 72,
        fill: "rgb(196,150,100)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "ellipse", {
        cx: 150,
        cy: 106,
        rx: 104,
        ry: 58,
        fill: "rgb(222,186,140)"
    });
    const celdas = [];
    for (let j = 0; j < F; j++) for (let i = 0; i < C; i++) {
        const g = el(s, "g", {});
        const fondo = el(g, "rect", {
            x: X0 + i * CW,
            y: Y0 + j * CH,
            width: CW + .5,
            height: CH + .5,
            fill: (i + j) % 2 ? "rgb(250,232,170)" : "rgb(252,250,236)"
        });
        const motas = [ 0, 1, 2 ].map(k => el(g, "rect", {
            x: X0 + i * CW + 6 + k * 11,
            y: Y0 + j * CH + 6 + k % 2 * 10,
            width: 7,
            height: 6,
            fill: (i + j) % 2 ? "rgb(252,250,236)" : "rgb(250,222,140)"
        }));
        celdas.push({
            i: i,
            j: j,
            m: 0,
            fondo: fondo,
            motas: motas
        });
    }
    const manos = el(s, "rect", {
        x: -14,
        y: -12,
        width: 28,
        height: 24,
        rx: 9,
        fill: "rgb(250,214,184)",
        stroke: TINTA,
        "stroke-width": 2,
        opacity: 0
    });
    H.ayuda("Squeeze and rub the cheese into the corn flour until every part looks the same · tap Done · overworked spots get greasy");
    let ult = null;
    const pinta = c => {
        const k = clamp(c.m, 0, 1);
        c.fondo.setAttribute("fill", c.m > 2.2 ? "rgb(236,206,120)" : mezcla((c.i + c.j) % 2 ? "rgb(250,232,170)" : "rgb(252,250,236)", "rgb(250,236,184)", k));
        c.motas.forEach(e => e.setAttribute("opacity", (1 - k).toFixed(2)));
    };
    Object.assign(H.g, {
        tipo: "amasar_queso",
        bot: () => {
            const c = celdas.find(q => q.m < 1.2);
            return c ? {
                t: "frotar",
                p: [ X0 + (c.i + .5) * CW, Y0 + (c.j + .5) * CH ],
                amp: 10,
                n: 2
            } : {
                t: "boton"
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            ult = p;
            manos.setAttribute("opacity", 1);
        },
        mover: p => {
            if (!ult) return;
            const d = Math.hypot(p[0] - ult[0], p[1] - ult[1]);
            ult = p;
            manos.setAttribute("transform", `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);
            const c = celdas.find(q => p[0] >= X0 + q.i * CW && p[0] < X0 + (q.i + 1) * CW && p[1] >= Y0 + q.j * CH && p[1] < Y0 + (q.j + 1) * CH);
            if (c) {
                c.m += d / 90;
                pinta(c);
            }
        },
        arriba: () => {
            ult = null;
            manos.setAttribute("opacity", 0);
        }
    });
    H.boton("Done ✓", () => H.fin(H.promedio(celdas.map(c => H.notaDe(c.m - 1.4, H.ancho(.7, .3), 1)))));
}

function hornoVentana(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const V = .16 * H.rapido(.3);
    el(s, "rect", {
        x: 40,
        y: 30,
        width: 220,
        height: 150,
        rx: 10,
        fill: "rgb(90,86,92)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "rect", {
        x: 60,
        y: 50,
        width: 180,
        height: 100,
        rx: 6,
        fill: "rgb(60,40,30)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const brillo = el(s, "rect", {
        x: 62,
        y: 52,
        width: 60,
        height: 96,
        fill: "rgb(250,140,50)",
        opacity: .35
    });
    el(s, "rect", {
        x: 70,
        y: 124,
        width: 160,
        height: 8,
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const panes = [ 0, 1, 2, 3 ].map(i => ({
        x: 92 + i * 39,
        d: 0,
        e: el(s, "ellipse", {
            cx: 92 + i * 39,
            cy: 114,
            rx: 15,
            ry: 10,
            fill: "rgb(250,236,190)",
            stroke: TINTA,
            "stroke-width": 2
        }),
        g: el(s, "path", {
            d: "",
            fill: "none",
            stroke: "rgb(170,110,50)",
            "stroke-width": 1.5
        })
    }));
    for (let i = 0; i < 3; i++) el(s, "circle", {
        cx: 230 - i * 22,
        cy: 166,
        r: 6,
        fill: "rgb(200,200,206)",
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const aviso = letrero(H, s, "← hot side", 40, 22, "start");
    H.ayuda("The left side of the oven runs hot · tap the window to turn the tray around · take them out when they're all golden and cracked on top");
    let girada = false, prev = null;
    const color = d => d <= 1 ? mezcla("rgb(250,236,190)", "rgb(226,160,70)", d) : mezcla("rgb(226,160,70)", "rgb(110,60,30)", (d - 1) / .5);
    Object.assign(H.g, {
        tipo: "horno",
        bot: () => {
            const ds = panes.map(p => p.d);
            const m = ds.reduce((a, b) => a + b) / 4;
            if (!girada && ds[0] >= .82) return {
                t: "tap",
                p: [ 150, 100 ]
            };
            if (m >= .98) return {
                t: "boton"
            };
            return {
                t: "wait",
                ms: 60
            };
        }
    });
    tocar(s, H, p => {
        if (p[1] < 50 || p[1] > 150) return;
        girada = !girada;
        panes.reverse();
        panes.forEach((q, i) => {
            q.x = 92 + i * 39;
            q.e.setAttribute("cx", q.x);
        });
        H.sonar("tocar");
        aviso.textContent = "turned!";
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        brillo.setAttribute("opacity", (.3 + .08 * Math.sin(t / 200)).toFixed(2));
        panes.forEach((q, i) => {
            q.d += dt * V * [ 1.6, 1.25, .8, .5 ][i];
            q.e.setAttribute("fill", color(q.d));
            q.e.setAttribute("ry", (10 + Math.min(1, q.d) * 3).toFixed(1));
            q.e.setAttribute("cy", (114 - Math.min(1, q.d) * 2).toFixed(1));
            q.g.setAttribute("d", q.d > .7 ? `M${q.x - 7} ${108 - Math.min(1, q.d) * 2} l4 3 l4 -3 l4 3` : "");
        });
    });
    H.boton("Take out ✓", () => H.fin(H.promedio(panes.map(q => H.notaDe(q.d - 1.05, H.ancho(.15, .3), .4)))));
}

function molinillo(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const A = .66, B = .86, DUR = 2;
    el(s, "path", {
        d: "M92 70 H208 L198 186 H102 Z",
        fill: "rgb(176,140,96)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "path", {
        d: "M208 90 q26 6 0 50",
        fill: "none",
        stroke: TINTA,
        "stroke-width": 4
    });
    const choco = el(s, "rect", {
        x: 98,
        y: 110,
        width: 104,
        height: 70,
        fill: "rgb(110,60,40)"
    });
    const espuma = el(s, "rect", {
        x: 96,
        y: 110,
        width: 108,
        height: 0,
        fill: "rgb(214,170,130)",
        stroke: TINTA,
        "stroke-width": 1.5
    });
    for (const y of [ 70 + (1 - B) * 100, 70 + (1 - A) * 100 ]) el(s, "line", {
        x1: 214,
        y1: y,
        x2: 240,
        y2: y,
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "3 3"
    });
    const palo = el(s, "g", {});
    el(palo, "rect", {
        x: -3,
        y: -100,
        width: 6,
        height: 120,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    el(palo, "rect", {
        x: -10,
        y: 8,
        width: 20,
        height: 14,
        rx: 4,
        fill: MADERA_O,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const manos = el(s, "g", {});
    const mi = el(manos, "rect", {
        x: -32,
        y: -62,
        width: 22,
        height: 28,
        rx: 8,
        fill: "rgb(250,214,184)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const md = el(manos, "rect", {
        x: 10,
        y: -62,
        width: 22,
        height: 28,
        rx: 8,
        fill: "rgb(250,214,184)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const reloj_ = el(s, "rect", {
        x: 30,
        y: 30,
        width: 0,
        height: 6,
        fill: VERDE_O
    });
    el(s, "rect", {
        x: 30,
        y: 30,
        width: 60,
        height: 6,
        fill: "none",
        stroke: TINTA,
        "stroke-width": 1.5
    });
    H.ayuda("Rub your hands back and forth fast to spin the molinillo · foam up to the green zone and keep it there · too much and it spills");
    let espumaV = 0, ult = null, dir = 0, giros = 0, prev = null, bien = 0, regado = 0;
    Object.assign(H.g, {
        tipo: "molinillo",
        bot: () => espumaV < (A + B) / 2 ? {
            t: "frotar",
            p: [ 150, 50 ],
            amp: 18,
            n: 2
        } : {
            t: "wait",
            ms: 120
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            ult = p;
        },
        mover: p => {
            if (!ult) return;
            const d = Math.sign(p[0] - ult[0]);
            if (Math.abs(p[0] - ult[0]) > 8) {
                if (d !== dir) {
                    dir = d;
                    giros++;
                }
                ult = p;
            }
        },
        arriba: () => {
            ult = null;
        }
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        espumaV = clamp(espumaV + giros * .05 - dt * .09, 0, 1.05);
        if (giros) palo.setAttribute("transform", `translate(150 140) rotate(${(Math.sin(t / 30) * 8).toFixed(1)})`); else palo.setAttribute("transform", "translate(150 140)");
        mi.setAttribute("x", (-32 + (dir > 0 ? 4 : -4)).toFixed(0));
        md.setAttribute("x", (10 - (dir > 0 ? 4 : -4)).toFixed(0));
        manos.setAttribute("transform", "translate(150 140)");
        giros = 0;
        espuma.setAttribute("height", (espumaV * 40).toFixed(1));
        espuma.setAttribute("y", (110 - espumaV * 40).toFixed(1));
        if (espumaV >= A && espumaV <= B) bien += dt; else if (espumaV > 1) regado += dt;
        reloj_.setAttribute("width", (60 * clamp(bien / DUR, 0, 1)).toFixed(1));
        if (bien >= DUR) H.fin(Math.max(1, 3 - regado * 1.5));
    });
}

function laminaFina(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const CX = 150, CY = 104, OBJ = 70;
    el(s, "rect", {
        x: 20,
        y: 20,
        width: 260,
        height: 170,
        rx: 6,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 3
    });
    for (let i = 0; i < 6; i++) el(s, "line", {
        x1: 30,
        y1: 40 + i * 26,
        x2: 270,
        y2: 40 + i * 26,
        stroke: MADERA_O,
        "stroke-width": 2
    });
    el(s, "rect", {
        x: CX - OBJ,
        y: CY - OBJ,
        width: 2 * OBJ,
        height: 2 * OBJ,
        fill: "none",
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "5 4",
        transform: `scale(1 .58) translate(0 ${CY * .72})`
    });
    const hoja = el(s, "rect", {
        fill: "rgb(250,244,228)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const palo = el(s, "rect", {
        width: 12,
        height: 0,
        rx: 6,
        fill: MADERA_O,
        stroke: TINTA,
        "stroke-width": 2,
        opacity: 0
    });
    H.ayuda("Roll the dough thin: strokes left-right make it wider, up-down make it taller · fill the green square, so thin you can see the board");
    let w = 30, h = 30, ini = null;
    const pintar = () => {
        const hy = h * .58;
        hoja.setAttribute("x", (CX - w).toFixed(1));
        hoja.setAttribute("y", (CY - hy).toFixed(1));
        hoja.setAttribute("width", (2 * w).toFixed(1));
        hoja.setAttribute("height", (2 * hy).toFixed(1));
        hoja.setAttribute("opacity", clamp(1.25 - w * h / (OBJ * OBJ) * .55, .62, 1).toFixed(2));
    };
    pintar();
    Object.assign(H.g, {
        tipo: "lamina",
        bot: () => {
            const L = f => Math.max(32, Math.min(90, (OBJ - f) / 9 * 90));
            return w < OBJ - 1 && w <= h ? {
                t: "drag",
                ps: [ [ CX - L(w) / 2, CY ], [ CX + L(w) / 2, CY ] ],
                ms: 200,
                soltar: true
            } : h < OBJ - 1 ? {
                t: "drag",
                ps: [ [ CX, CY - L(h) * .58 / 2 ], [ CX, CY + L(h) * .58 / 2 ] ],
                ms: 200,
                soltar: true
            } : {
                t: "boton"
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            ini = p;
            palo.setAttribute("opacity", 1);
        },
        mover: p => {
            if (!ini) return;
            const dx = Math.abs(p[0] - ini[0]), dy = Math.abs(p[1] - ini[1]);
            if (dx > dy) {
                palo.setAttribute("x", (p[0] - 6).toFixed(1));
                palo.setAttribute("y", (CY - 50).toFixed(1));
                palo.setAttribute("width", 12);
                palo.setAttribute("height", 100);
            } else {
                palo.setAttribute("x", (CX - 60).toFixed(1));
                palo.setAttribute("y", (p[1] - 6).toFixed(1));
                palo.setAttribute("width", 120);
                palo.setAttribute("height", 12);
            }
        },
        arriba: p => {
            if (!ini) return;
            const dx = Math.abs(p[0] - ini[0]), dy = Math.abs(p[1] - ini[1]) / .58;
            ini = null;
            palo.setAttribute("opacity", 0);
            const L = Math.max(dx, dy);
            if (L < 30) return;
            const k = Math.min(1, L / 90) * 9;
            if (dx > dy) w += k; else h += k;
            H.sonar("tocar");
            pintar();
        }
    });
    H.boton("Done ✓", () => H.fin((H.notaDe(w - OBJ, H.ancho(5, .35), 18) + H.notaDe(h - OBJ, H.ancho(5, .35), 18)) / 2));
}

function puntitoRelleno(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 4, A = .3, B = .55;
    el(s, "ellipse", {
        cx: 46,
        cy: 140,
        rx: 32,
        ry: 20,
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(s, "ellipse", {
        cx: 46,
        cy: 136,
        rx: 24,
        ry: 11,
        fill: "rgb(214,150,110)"
    });
    const cuadros = [ 0, 1, 2, 3 ].map(i => {
        const x = 118 + i * 46, y = 104;
        el(s, "rect", {
            x: x - 20,
            y: y - 20,
            width: 40,
            height: 40,
            fill: "rgb(252,248,236)",
            stroke: TINTA,
            "stroke-width": 2
        });
        el(s, "circle", {
            cx: x,
            cy: y,
            r: 2,
            fill: "rgba(120,190,110,0.8)"
        });
        return {
            x: x,
            y: y,
            hecho: false
        };
    });
    const med = medidor(H, s, {
        x: 20,
        y: 70,
        w: 52,
        h: 8,
        a: A,
        b: B,
        rojo: .25
    });
    const palillo = el(s, "g", {});
    el(palillo, "line", {
        x1: 0,
        y1: 0,
        x2: 16,
        y2: -40,
        stroke: MADERA_O,
        "stroke-width": 3
    });
    const bolita = el(palillo, "circle", {
        cx: 0,
        cy: 0,
        r: 0,
        fill: "rgb(214,150,110)",
        stroke: TINTA,
        "stroke-width": 1.2
    });
    const cuenta = letrero(H, s, `0 / ${N}`, 290, 24, "end");
    H.ayuda("Hold the chopstick in the filling to pick up a tiny bit (green), then drag it to the center of a wrapper · wontons take very little!");
    let carga = 0, cargando = false, prev = null, pos = [ 46, 136 ];
    const notas = [];
    palillo.setAttribute("transform", `translate(${pos[0]} ${pos[1]})`);
    Object.assign(H.g, {
        tipo: "puntito",
        bot: () => {
            const c = cuadros.find(q => !q.hecho);
            if (!c) return {
                t: "wait",
                ms: 100
            };
            return {
                t: "carga",
                p: [ 46, 136 ],
                ms: (A + B) / 2 / .55 * 1e3,
                a: [ c.x, c.y ]
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            pos = p;
            cargando = Math.hypot(p[0] - 46, p[1] - 136) < 30;
            if (cargando) carga = 0;
        },
        mover: p => {
            pos = p;
            if (Math.hypot(p[0] - 46, p[1] - 136) > 30) cargando = false;
        },
        arriba: p => {
            cargando = false;
            const c = cuadros.find(q => !q.hecho && Math.abs(p[0] - q.x) < 22 && Math.abs(p[1] - q.y) < 22);
            if (!c || carga <= .02) return;
            c.hecho = true;
            const n = Math.min(H.notaDe(carga - (A + B) / 2, (B - A) / 2, .3), H.notaDe(Math.hypot(p[0] - c.x, p[1] - c.y), H.ancho(4, .35), 14));
            notas.push(n);
            el(s, "circle", {
                cx: p[0],
                cy: p[1],
                r: (3 + carga * 9).toFixed(1),
                fill: "rgb(214,150,110)",
                stroke: TINTA,
                "stroke-width": 1.2
            });
            carga = 0;
            H.sonar(n >= 2.5 ? "tocar" : "no");
            cuenta.textContent = `${notas.length} / ${N}`;
            if (notas.length >= N) H.fin(H.promedio(notas));
        }
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        if (cargando) carga = Math.min(1, carga + dt * .55);
        med.poner(carga);
        palillo.setAttribute("transform", `translate(${pos[0].toFixed(1)} ${pos[1].toFixed(1)})`);
        bolita.setAttribute("r", (carga > .01 ? 2 + carga * 7 : 0).toFixed(1));
    });
}

function flotan(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 6, VENT = 1.8 / H.rapido(.3);
    el(s, "rect", {
        x: 40,
        y: 60,
        width: 220,
        height: 120,
        rx: 8,
        fill: OLLA,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "rect", {
        x: 48,
        y: 70,
        width: 204,
        height: 104,
        fill: "rgb(214,226,232)"
    });
    const burb = el(s, "g", {});
    const ws = [];
    for (let i = 0; i < N; i++) {
        const x = 70 + i * 32;
        const g = el(s, "g", {});
        el(g, "path", {
            d: "M-12 0 Q0 -14 12 0 Q0 8 -12 0 Z",
            fill: LECHE,
            stroke: TINTA,
            "stroke-width": 2
        });
        el(g, "path", {
            d: "M-12 0 q-6 -5 -2 -10 M12 0 q6 -5 2 -10",
            fill: "none",
            stroke: TINTA,
            "stroke-width": 1.8
        });
        const anillo = el(g, "circle", {
            cx: 0,
            cy: -2,
            r: 16,
            fill: "none",
            stroke: VERDE_O,
            "stroke-width": 2,
            "stroke-dasharray": "100",
            opacity: 0
        });
        ws.push({
            x: x,
            g: g,
            anillo: anillo,
            t: 1.2 + i * .9 + i * 37 % 10 / 10,
            est: "abajo",
            f: 0
        });
    }
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("The wontons rise when they're cooked · tap each one while it floats to scoop it out · if you wait too long it bursts");
    let t0 = null;
    const notas = [];
    Object.assign(H.g, {
        tipo: "flotan",
        bot: () => {
            const w = ws.find(q => q.est === "flota" && q.f > .3);
            return w ? {
                t: "tap",
                p: [ w.x, 78 ]
            } : {
                t: "wait",
                ms: 40
            };
        }
    });
    tocar(s, H, p => {
        const w = ws.find(q => q.est === "flota" && Math.abs(p[0] - q.x) < 18 && p[1] < 110);
        if (!w) return;
        w.est = "fuera";
        notas.push(H.notaDe(w.f - .35, .3, .6));
        w.g.setAttribute("opacity", 0);
        H.sonar("tocar");
        cuenta.textContent = `${notas.length} / ${N}`;
        if (notas.length >= N) H.fin(H.promedio(notas));
    });
    H.bucle(t => {
        if (t0 === null) t0 = t;
        const s_ = (t - t0) / 1e3;
        for (const w of ws) {
            if (w.est === "fuera" || w.est === "roto") continue;
            if (w.est === "abajo" && s_ >= w.t) w.est = "sube";
            let y = 162;
            if (w.est === "sube") {
                const k = clamp((s_ - w.t) / .5, 0, 1);
                y = lerp(162, 80, k);
                if (k >= 1) {
                    w.est = "flota";
                    w.t2 = s_;
                }
            }
            if (w.est === "flota") {
                y = 80 + Math.sin(t / 150 + w.x) * 2;
                w.f = (s_ - w.t2) / VENT;
                w.anillo.setAttribute("opacity", 1);
                w.anillo.setAttribute("stroke-dasharray", `${(100 * (1 - w.f)).toFixed(1)} 200`);
                if (w.f >= 1) {
                    w.est = "roto";
                    notas.push(1);
                    w.g.setAttribute("opacity", .35);
                    H.sonar("no");
                    cuenta.textContent = `${notas.length} / ${N}`;
                    if (notas.length >= N) H.fin(H.promedio(notas));
                }
            }
            w.g.setAttribute("transform", `translate(${w.x} ${y.toFixed(1)})`);
        }
        if (Math.random() < .3) {
            const c = el(burb, "circle", {
                cx: 60 + Math.random() * 180,
                cy: 74,
                r: 2.5,
                fill: "none",
                stroke: "rgb(250,252,255)",
                "stroke-width": 1.2
            });
            setTimeout(() => c.remove(), 200);
        }
    });
}

function fondoTazon(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const ORDEN = [ "alga", "camaron", "cebollin", "aceite" ];
    const NOM = {
        alga: "seaweed",
        camaron: "tiny shrimp",
        cebollin: "scallion",
        aceite: "sesame oil"
    };
    const COL = {
        alga: "rgb(60,40,70)",
        camaron: "rgb(246,160,130)",
        cebollin: "rgb(110,180,90)",
        aceite: "rgb(214,150,50)"
    };
    const MEZ = [ 3, 0, 2, 1 ];
    el(s, "path", {
        d: "M100 120 Q150 196 200 120 Z",
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const dentro = el(s, "ellipse", {
        cx: 150,
        cy: 120,
        rx: 50,
        ry: 10,
        fill: "rgb(236,232,222)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const tarjeta = el(s, "g", {});
    el(tarjeta, "rect", {
        x: 214,
        y: 30,
        width: 76,
        height: 96,
        rx: 4,
        fill: "rgb(252,248,236)",
        stroke: TINTA,
        "stroke-width": 2
    });
    ORDEN.forEach((k, i) => {
        el(tarjeta, "rect", {
            x: 222,
            y: 42 + i * 20,
            width: 10,
            height: 10,
            fill: COL[k],
            stroke: TINTA,
            "stroke-width": 1
        });
        el(tarjeta, "text", {
            x: 236,
            y: 51 + i * 20,
            class: "cocina-cuenta",
            style: "font-size:7px"
        }).textContent = `${i + 1}`;
    });
    const frascos = MEZ.map((o, i) => {
        const k = ORDEN[o], x = 34 + i * 44, y = 166;
        el(s, "rect", {
            x: x - 16,
            y: y - 22,
            width: 32,
            height: 34,
            rx: 6,
            fill: "rgba(230,240,246,0.9)",
            stroke: TINTA,
            "stroke-width": 2
        });
        el(s, "rect", {
            x: x - 12,
            y: y - 8,
            width: 24,
            height: 16,
            fill: COL[k]
        });
        return {
            k: k,
            x: x,
            y: y
        };
    });
    const caidos = el(s, "g", {});
    const cuenta = letrero(H, s, "0 / 4", 14, 24, "start");
    H.ayuda("Build the bowl base in the order on the card (1 → 4): tap each jar once");
    let n = 0, errores = 0;
    Object.assign(H.g, {
        tipo: "fondo",
        bot: () => {
            const f = frascos.find(q => q.k === ORDEN[n]);
            return f ? {
                t: "tap",
                p: [ f.x, f.y ]
            } : {
                t: "wait",
                ms: 100
            };
        }
    });
    tocar(s, H, p => {
        const f = frascos.find(q => Math.abs(p[0] - q.x) < 18 && Math.abs(p[1] - q.y + 5) < 22);
        if (!f || n >= 4) return;
        if (f.k !== ORDEN[n]) {
            errores++;
            H.sonar("no");
            f.e && 0;
            return;
        }
        n++;
        for (let k = 0; k < 6; k++) el(caidos, f.k === "aceite" ? "circle" : "rect", f.k === "aceite" ? {
            cx: 132 + k * 7,
            cy: 118 + k % 2 * 3,
            r: 2,
            fill: COL[f.k]
        } : {
            x: 128 + k * 8,
            y: 115 + k % 2 * 4,
            width: 5,
            height: 3,
            fill: COL[f.k]
        });
        H.sonar("tocar");
        cuenta.textContent = `${n} / 4`;
        if (n >= 4) H.fin(Math.max(1, 3 - errores * .5));
    });
}

function panCalado(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 5, CX = 110, CY = 92, R = 50;
    el(s, "path", {
        d: "M196 150 Q240 200 284 150 Z",
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(s, "ellipse", {
        cx: 240,
        cy: 150,
        rx: 44,
        ry: 9,
        fill: "rgb(236,232,222)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const pan = el(s, "circle", {
        cx: CX,
        cy: CY,
        r: R,
        fill: "rgb(226,176,100)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "circle", {
        cx: CX - 10,
        cy: CY - 12,
        r: R * .55,
        fill: "rgb(240,200,130)"
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: R * .5,
        fill: "none",
        stroke: "rgba(120,190,110,0.7)",
        "stroke-width": 7,
        opacity: .35
    });
    const enPlato = el(s, "g", {});
    const pedazo = el(s, "circle", {
        cx: 0,
        cy: 0,
        r: 0,
        fill: "rgb(240,210,150)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("Pinch the bread and pull a piece off, then drop it in the bowl · grab half-way in (the green ring) for bite-size pieces");
    let toma = null, r = R;
    const notas = [];
    Object.assign(H.g, {
        tipo: "calado",
        bot: () => ({
            t: "drag",
            ps: [ [ CX + r * .5, CY ], [ 240, 140 ] ],
            ms: 300,
            soltar: true
        })
    });
    arrastrar(s, H, {
        abajo: p => {
            const d = Math.hypot(p[0] - CX, p[1] - CY);
            if (d < r) toma = {
                d: d,
                rel: d / r
            };
        },
        mover: p => {
            if (!toma) return;
            const tam = 6 + (1 - toma.rel) * 18;
            pedazo.setAttribute("cx", p[0].toFixed(1));
            pedazo.setAttribute("cy", p[1].toFixed(1));
            pedazo.setAttribute("r", tam.toFixed(1));
        },
        arriba: p => {
            if (!toma) return;
            const tm = toma;
            toma = null;
            pedazo.setAttribute("r", 0);
            if (Math.hypot(p[0] - 240, p[1] - 148) > 42) {
                H.sonar("no");
                return;
            }
            notas.push(H.notaDe(tm.rel - .5, H.ancho(.15, .3), .4));
            r = Math.max(22, r - 5);
            pan.setAttribute("r", r);
            el(enPlato, "circle", {
                cx: 220 + notas.length * 8,
                cy: 147 - notas.length % 2 * 3,
                r: (4 + (1 - tm.rel) * 6).toFixed(1),
                fill: "rgb(240,210,150)",
                stroke: TINTA,
                "stroke-width": 1.5
            });
            H.sonar("tocar");
            cuenta.textContent = `${notas.length} / ${N}`;
            if (notas.length >= N) H.fin(H.promedio(notas));
        }
    });
}

function huevoLeche(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 2, SUP = 104;
    el(s, "rect", {
        x: 50,
        y: SUP - 6,
        width: 200,
        height: 80,
        rx: 8,
        fill: OLLA,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "ellipse", {
        cx: 150,
        cy: SUP,
        rx: 96,
        ry: 12,
        fill: LECHE,
        stroke: TINTA,
        "stroke-width": 2
    });
    const burb = el(s, "g", {});
    el(s, "line", {
        x1: 50,
        y1: SUP - 22,
        x2: 250,
        y2: SUP - 22,
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "4 4"
    });
    letrero(H, s, "low", 254, SUP - 18, "start");
    const huevos = el(s, "g", {});
    const huevo = el(s, "ellipse", {
        cx: 150,
        cy: 40,
        rx: 11,
        ry: 14,
        fill: "rgb(250,240,222)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("Drag the egg down close to the milk (below the green line) and let go to crack it in · keep the two eggs apart");
    let pos = [ 150, 40 ], toma = false;
    const puestos = [], notas = [];
    Object.assign(H.g, {
        tipo: "huevo_leche",
        bot: () => ({
            t: "drag",
            ps: [ pos, [ puestos.length ? 196 : 104, SUP - 30 ], [ puestos.length ? 196 : 104, SUP - 12 ] ],
            ms: 320,
            soltar: true
        })
    });
    arrastrar(s, H, {
        abajo: p => {
            if (Math.hypot(p[0] - pos[0], p[1] - pos[1]) < 24) toma = true;
        },
        mover: p => {
            if (!toma) return;
            pos = [ clamp(p[0], 60, 240), Math.min(p[1], SUP - 8) ];
            huevo.setAttribute("cx", pos[0].toFixed(1));
            huevo.setAttribute("cy", pos[1].toFixed(1));
        },
        arriba: () => {
            if (!toma) return;
            toma = false;
            const alto = SUP - pos[1];
            if (alto > 70) {
                H.sonar("no");
                return;
            }
            const roto = alto > 22;
            const junto = puestos.some(q => Math.abs(q - pos[0]) < 34);
            let n = roto ? H.notaDe(alto - 22, .1, 30) : 3;
            if (junto) n = Math.min(n, 1.8);
            notas.push(n);
            puestos.push(pos[0]);
            el(huevos, "ellipse", {
                cx: pos[0],
                cy: SUP,
                rx: roto ? 20 : 15,
                ry: 5,
                fill: "rgb(255,255,252)",
                stroke: "rgb(214,210,200)",
                "stroke-width": 1
            });
            el(huevos, roto ? "path" : "circle", roto ? {
                d: `M${pos[0] - 8} ${SUP} q8 -3 16 0`,
                fill: "none",
                stroke: "rgb(250,190,40)",
                "stroke-width": 3
            } : {
                cx: pos[0],
                cy: SUP - 1,
                r: 4.5,
                fill: "rgb(250,190,40)"
            });
            H.sonar(roto ? "no" : "tocar");
            cuenta.textContent = `${notas.length} / ${N}`;
            pos = [ 150, 40 ];
            huevo.setAttribute("cx", 150);
            huevo.setAttribute("cy", 40);
            if (notas.length >= N) {
                huevo.setAttribute("opacity", 0);
                H.fin(H.promedio(notas));
            }
        }
    });
    H.bucle(() => {
        if (Math.random() < .2) {
            const c = el(burb, "circle", {
                cx: 70 + Math.random() * 160,
                cy: SUP,
                r: 2,
                fill: "none",
                stroke: TINTA,
                "stroke-width": .8
            });
            setTimeout(() => c.remove(), 220);
        }
    });
}

function tijera(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 7, OBJ = 9, TOL = H.ancho(2.5, .35), V = 22 * H.rapido(.3);
    el(s, "path", {
        d: "M70 150 Q150 200 230 150 Z",
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "ellipse", {
        cx: 150,
        cy: 150,
        rx: 80,
        ry: 14,
        fill: LECHE,
        stroke: TINTA,
        "stroke-width": 2
    });
    const tallo = el(s, "g", {});
    const verde = el(tallo, "rect", {
        x: 0,
        y: -5,
        width: 140,
        height: 10,
        rx: 4,
        fill: "rgb(110,180,90)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const tij = el(s, "g", {
        transform: "translate(150 104)"
    });
    const h1 = el(tij, "path", {
        d: "M0 0 L-6 -34 L2 -34 Z",
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const h2 = el(tij, "path", {
        d: "M0 0 L6 -34 L-2 -34 Z",
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    el(tij, "circle", {
        cx: -8,
        cy: 10,
        r: 7,
        fill: "none",
        stroke: ROJO,
        "stroke-width": 3
    });
    el(tij, "circle", {
        cx: 8,
        cy: 10,
        r: 7,
        fill: "none",
        stroke: ROJO,
        "stroke-width": 3
    });
    const trozos = el(s, "g", {});
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("The scallion slides under the scissors · tap to snip little rings, all the same size");
    let x = 150, ultCorte = null, prev = null;
    const notas = [];
    Object.assign(H.g, {
        tipo: "tijera",
        bot: () => ultCorte !== null && x - ultCorte < OBJ - .5 ? {
            t: "wait",
            ms: 8
        } : {
            t: "tap",
            p: [ 150, 104 ]
        }
    });
    tocar(s, H, () => {
        if (notas.length >= N) return;
        h1.setAttribute("transform", "rotate(8)");
        h2.setAttribute("transform", "rotate(-8)");
        setTimeout(() => {
            h1.setAttribute("transform", "");
            h2.setAttribute("transform", "");
        }, 90);
        if (ultCorte !== null) {
            const L = x - ultCorte;
            notas.push(H.notaDe(L - OBJ, TOL, 10));
            el(trozos, "rect", {
                x: 100 + notas.length * 12,
                y: 145 + notas.length % 2 * 4,
                width: Math.max(2, L * .8).toFixed(1),
                height: 6,
                rx: 2,
                fill: "rgb(110,180,90)",
                stroke: TINTA,
                "stroke-width": 1
            });
            cuenta.textContent = `${notas.length} / ${N}`;
        }
        ultCorte = x;
        H.sonar("tocar");
        if (notas.length >= N) H.fin(H.promedio(notas));
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        x += V * dt;
        tallo.setAttribute("transform", `translate(${(x - 140).toFixed(1)} 104)`);
        verde.setAttribute("width", clamp(150 - (x - 140), 0, 140).toFixed(1));
        if (x > 270) {
            x = 150;
            ultCorte = null;
        }
    });
}

function cucharon(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const VMAX = .28 / H.rapido(.25);
    el(s, "rect", {
        x: 20,
        y: 96,
        width: 110,
        height: 84,
        rx: 8,
        fill: OLLA,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "ellipse", {
        cx: 75,
        cy: 98,
        rx: 52,
        ry: 10,
        fill: LECHE,
        stroke: TINTA,
        "stroke-width": 2
    });
    el(s, "path", {
        d: "M180 140 Q232 196 284 140 Z",
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "ellipse", {
        cx: 232,
        cy: 140,
        rx: 52,
        ry: 10,
        fill: "rgb(240,210,150)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const reg = el(s, "g", {});
    const cuch = el(s, "g", {});
    el(cuch, "rect", {
        x: -3,
        y: -50,
        width: 6,
        height: 44,
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 1.5,
        transform: "rotate(-25)"
    });
    el(cuch, "path", {
        d: "M-16 -4 Q0 16 16 -4 Z",
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 2
    });
    const dentro = el(cuch, "ellipse", {
        cx: 0,
        cy: -3,
        rx: 13,
        ry: 3,
        fill: LECHE
    });
    const yema = el(cuch, "circle", {
        cx: 0,
        cy: -4,
        r: 4,
        fill: "rgb(250,190,40)"
    });
    const cuenta = letrero(H, s, "0 / 2", 14, 24, "start");
    H.ayuda("Scoop milk and egg from the pot and carry them slowly to the bowl · too fast and it spills");
    let lleno = false, ult = null, ultT = 0, rego = 0, viajes = 0, pos = [ 75, 70 ], hist = [], llenoT = 0;
    const notas = [];
    cuch.setAttribute("transform", `translate(${pos[0]} ${pos[1]})`);
    dentro.setAttribute("opacity", 0);
    yema.setAttribute("opacity", 0);
    Object.assign(H.g, {
        tipo: "cucharon",
        bot: () => lleno ? {
            t: "drag",
            ps: [ pos, [ 150, 80 ], [ 232, 128 ] ],
            ms: 2600,
            soltar: true
        } : {
            t: "drag",
            ps: [ pos, [ 75, 108 ] ],
            ms: 200,
            soltar: true
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            ult = p;
            ultT = H.ahora();
            hist = [ [ ultT, p ] ];
        },
        mover: p => {
            if (!ult) return;
            const t = H.ahora();
            hist.push([ t, p ]);
            while (hist.length > 2 && t - hist[1][0] > 160) hist.shift();
            const [t1, q] = hist[0];
            const v = t - t1 > 40 ? Math.hypot(p[0] - q[0], p[1] - q[1]) / (t - t1) : 0;
            ult = p;
            ultT = t;
            pos = p;
            cuch.setAttribute("transform", `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${lleno ? clamp((v - VMAX) * 60, 0, 30).toFixed(1) : 0})`);
            if (!lleno && Math.abs(p[0] - 75) < 50 && p[1] > 98) {
                lleno = true;
                rego = 0;
                llenoT = t;
                dentro.setAttribute("opacity", 1);
                yema.setAttribute("opacity", 1);
                H.sonar("tocar");
            }
            if (lleno && v > VMAX && t - llenoT > 250 && p[1] < 98) {
                rego++;
                if (Math.random() < .6) {
                    const c = el(reg, "circle", {
                        cx: p[0] + 6,
                        cy: p[1] + 6,
                        r: 2.5,
                        fill: LECHE,
                        stroke: TINTA,
                        "stroke-width": .8
                    });
                }
            }
        },
        arriba: p => {
            ult = null;
            if (!lleno) return;
            if (Math.abs(p[0] - 232) > 46 || p[1] > 150) return;
            lleno = false;
            dentro.setAttribute("opacity", 0);
            yema.setAttribute("opacity", 0);
            notas.push(H.notaDe(rego, H.ancho(3, .35), 14));
            viajes++;
            el(s, "circle", {
                cx: 214 + viajes * 14,
                cy: 139,
                r: 5,
                fill: "rgb(250,190,40)",
                stroke: "rgb(255,255,252)",
                "stroke-width": 3
            });
            H.sonar(rego < 4 ? "hallazgo" : "no");
            cuenta.textContent = `${viajes} / 2`;
            if (viajes >= 2) H.fin(H.promedio(notas));
        }
    });
}

export const GESTOS_V115B = {
    batir: {
        nombre: "WHISK",
        texto: () => "Whisk the lumps out of the rice batter",
        crear: batirArroz
    },
    camarones: {
        nombre: "LINE UP",
        texto: () => "Lay the shrimp in a neat row",
        crear: camaronesFila
    },
    zigzag: {
        nombre: "DRIZZLE",
        texto: () => "Zigzag the sweet soy sauce on top",
        crear: salsaZigzag
    },
    amasar_queso: {
        nombre: "MIX BY HAND",
        texto: () => "Work the cheese into the corn flour",
        crear: amasarQueso
    },
    horno: {
        nombre: "OVEN",
        texto: () => "Watch the oven, turn the tray, take them out golden",
        crear: hornoVentana
    },
    molinillo: {
        nombre: "MOLINILLO",
        texto: () => "Froth the hot chocolate with the molinillo",
        crear: molinillo
    },
    lamina: {
        nombre: "THIN SHEET",
        texto: () => "Roll the dough paper-thin and square",
        crear: laminaFina
    },
    puntito: {
        nombre: "DAB",
        texto: () => "A tiny dab of filling on each wrapper",
        crear: puntitoRelleno
    },
    flotan: {
        nombre: "FISH OUT",
        texto: () => "Scoop them out when they float",
        crear: flotan
    },
    fondo: {
        nombre: "BOWL BASE",
        texto: () => "Seaweed, shrimp, scallion, sesame oil",
        crear: fondoTazon
    },
    calado: {
        nombre: "TEAR",
        texto: () => "Tear the bread into the bowl",
        crear: panCalado
    },
    huevo_leche: {
        nombre: "CRACK IN",
        texto: () => "Crack the eggs into the simmering milk",
        crear: huevoLeche
    },
    tijera: {
        nombre: "SNIP",
        texto: () => "Snip the scallions with scissors",
        crear: tijera
    },
    cucharon: {
        nombre: "LADLE",
        texto: () => "Ladle it gently into the bowl",
        crear: cucharon
    }
};