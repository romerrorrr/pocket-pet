import { arrastrar, letrero, medidor, mezcla, clamp, lerp, VERDE, VERDE_O, ROJO, MADERA, MADERA_O, METAL, OLLA } from "./gestos.js";

import { reloj, tocar, soltar } from "./gestos_v115a.js";

const ACEITE = "rgb(236,196,90)", SARTEN = "rgb(70,66,72)", ROJO_FRIJOL = "rgb(150,60,60)";

function escaldarMasa(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 3, CX = 130, CY = 112, VUELTAS = 3 * 2 * Math.PI;
    el(s, "ellipse", {
        cx: CX,
        cy: CY + 6,
        rx: 100,
        ry: 60,
        fill: "rgb(206,214,226)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "ellipse", {
        cx: CX,
        cy: CY,
        rx: 86,
        ry: 46,
        fill: "rgb(252,252,248)"
    });
    const copos = el(s, "g", {});
    const charco = el(s, "ellipse", {
        cx: CX,
        cy: CY,
        rx: 0,
        ry: 0,
        fill: "rgb(214,232,246)"
    });
    const tetera = el(s, "g", {
        transform: "translate(262 48)"
    });
    el(tetera, "ellipse", {
        cx: 0,
        cy: 0,
        rx: 24,
        ry: 18,
        fill: "rgb(200,60,50)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(tetera, "path", {
        d: "M-22 -4 L-38 -14",
        stroke: TINTA,
        "stroke-width": 4
    });
    for (let k = 0; k < 3; k++) el(tetera, "path", {
        d: `M${-6 + k * 6} -22 q3 -6 0 -12`,
        fill: "none",
        stroke: "rgb(250,250,252)",
        "stroke-width": 2
    });
    letrero(H, s, "tap the kettle →", 232, 26, "end");
    const palillos = el(s, "g", {
        opacity: 0
    });
    el(palillos, "line", {
        x1: -4,
        y1: 0,
        x2: 8,
        y2: -50,
        stroke: MADERA_O,
        "stroke-width": 3
    });
    el(palillos, "line", {
        x1: 4,
        y1: 0,
        x2: 16,
        y2: -48,
        stroke: MADERA_O,
        "stroke-width": 3
    });
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("Tap the kettle for a splash of hot water, then stir in circles with the chopsticks until it turns into flakes · then the next splash");
    let chorros = 0, mezclado = 1, ult = null, grumos = 0, giro = 0;
    const pinta = () => {
        charco.setAttribute("rx", ((1 - mezclado) * 34).toFixed(1));
        charco.setAttribute("ry", ((1 - mezclado) * 16).toFixed(1));
        cuenta.textContent = `${chorros} / ${N}`;
    };
    Object.assign(H.g, {
        tipo: "escaldar",
        bot: () => mezclado < 1 ? {
            t: "girar",
            c: [ CX, CY ],
            r: 34,
            w: 9,
            hasta: "mezclado"
        } : chorros < N ? {
            t: "tap",
            p: [ 262, 48 ]
        } : {
            t: "wait",
            ms: 100
        }
    });
    H.g.mezclado = () => mezclado;
    arrastrar(s, H, {
        abajo: p => {
            if (p[0] > 232 && p[1] < 80) {
                if (chorros >= N) return;
                if (mezclado < 1) {
                    grumos++;
                    H.sonar("no");
                }
                chorros++;
                mezclado = 0;
                giro = 0;
                H.sonar("tocar");
                pinta();
                return;
            }
            ult = Math.atan2(p[1] - CY, p[0] - CX);
            palillos.setAttribute("opacity", 1);
        },
        mover: p => {
            if (ult === null) return;
            palillos.setAttribute("transform", `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);
            let a = Math.atan2(p[1] - CY, p[0] - CX), d = a - ult;
            while (d > Math.PI) d -= 2 * Math.PI;
            while (d < -Math.PI) d += 2 * Math.PI;
            ult = a;
            if (mezclado >= 1) return;
            giro += Math.abs(d);
            mezclado = Math.min(1, giro / VUELTAS);
            if (Math.random() < .3) el(copos, "rect", {
                x: (CX + (Math.random() - .5) * 120).toFixed(1),
                y: (CY + (Math.random() - .5) * 50).toFixed(1),
                width: 6,
                height: 4,
                rx: 2,
                fill: "rgb(255,255,253)",
                stroke: "rgb(210,210,206)",
                "stroke-width": 1
            });
            pinta();
            if (mezclado >= 1 && chorros >= N) {
                el(s, "circle", {
                    cx: CX,
                    cy: CY - 4,
                    r: 26,
                    fill: "rgb(255,255,253)",
                    stroke: TINTA,
                    "stroke-width": 2.5
                });
                H.fin(Math.max(1, 3 - grumos * .7));
            }
        },
        arriba: () => {
            ult = null;
            palillos.setAttribute("opacity", 0);
        }
    });
}

function bocaTigre(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const CX = 150, CY = 110, VMAX = 7 * H.rapido(.25);
    el(s, "path", {
        d: "M70 170 Q60 110 110 92 L190 92 Q240 110 230 170 Z",
        fill: "rgb(250,214,184)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: 46,
        fill: "rgb(255,255,253)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const boca = el(s, "circle", {
        cx: CX,
        cy: CY,
        r: 30,
        fill: "rgb(236,232,222)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const frijol = el(s, "circle", {
        cx: 252,
        cy: 54,
        r: 14,
        fill: ROJO_FRIJOL,
        stroke: TINTA,
        "stroke-width": 2
    });
    const pliegues = el(s, "g", {});
    const rotos = el(s, "g", {});
    H.ayuda("Drop the red bean ball into the dough cup, then drag in circles around the edge to close it like a tiger's mouth · gently!");
    let fase = 0, pos = [ 252, 54 ], toma = false, ult = null, cierre = 0, roturas = 0, nPos = 3, prev = null, giroAc = 0, v = 0;
    Object.assign(H.g, {
        tipo: "boca_tigre",
        bot: () => fase === 0 ? {
            t: "drag",
            ps: [ [ 252, 54 ], [ CX, CY ] ],
            ms: 300,
            soltar: true
        } : {
            t: "girar",
            c: [ CX, CY ],
            r: 42,
            w: VMAX * .55
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            if (fase === 0) toma = Math.hypot(p[0] - pos[0], p[1] - pos[1]) < 22; else ult = Math.atan2(p[1] - CY, p[0] - CX);
        },
        mover: p => {
            if (fase === 0) {
                if (toma) {
                    pos = p;
                    frijol.setAttribute("cx", p[0].toFixed(1));
                    frijol.setAttribute("cy", p[1].toFixed(1));
                }
                return;
            }
            if (ult === null) return;
            let a = Math.atan2(p[1] - CY, p[0] - CX), d = a - ult;
            while (d > Math.PI) d -= 2 * Math.PI;
            while (d < -Math.PI) d += 2 * Math.PI;
            ult = a;
            giroAc += Math.abs(d);
        },
        arriba: p => {
            if (fase === 0 && toma) {
                toma = false;
                const d = Math.hypot(p[0] - CX, p[1] - CY);
                if (d > 26) {
                    H.sonar("no");
                    return;
                }
                nPos = H.notaDe(d, H.ancho(5, .35), 20);
                frijol.setAttribute("cx", CX);
                frijol.setAttribute("cy", CY);
                frijol.setAttribute("r", 18);
                fase = 1;
                H.sonar("tocar");
                return;
            }
            ult = null;
        }
    });
    let gAnt = 0;
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        if (fase !== 1 || !dt) return;
        const dg = giroAc - gAnt;
        gAnt = giroAc;
        v = lerp(v, dg / dt, .25);
        if (v > VMAX) {
            roturas += dt;
            if (Math.random() < .2) el(rotos, "path", {
                d: `M${CX + 40 * Math.cos(t)} ${CY + 40 * Math.sin(t)} l4 4`,
                stroke: TINTA,
                "stroke-width": 2
            });
        }
        cierre = Math.min(1, cierre + dg / (4 * Math.PI));
        boca.setAttribute("r", (30 * (1 - cierre)).toFixed(1));
        frijol.setAttribute("r", (18 * (1 - cierre)).toFixed(1));
        if (Math.random() < dg) el(pliegues, "line", {
            x1: CX,
            y1: CY,
            x2: CX + 40 * Math.cos(t / 100),
            y2: CY + 40 * Math.sin(t / 100),
            stroke: "rgb(226,222,214)",
            "stroke-width": 1.5
        });
        if (cierre >= 1) {
            fase = 2;
            H.fin(Math.max(1, (nPos + 3) / 2 - roturas * 2));
        }
    });
}

function rebozarSesamo(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 42, VMAX = .5 / H.rapido(.2);
    el(s, "rect", {
        x: 30,
        y: 40,
        width: 240,
        height: 140,
        rx: 8,
        fill: "rgb(196,150,100)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const semillas = [];
    for (let i = 0; i < N; i++) {
        const x = 46 + i * 53 % 208, y = 54 + i * 37 % 112;
        semillas.push({
            x: x,
            y: y,
            e: el(s, "rect", {
                x: x,
                y: y,
                width: 4,
                height: 2.5,
                fill: "rgb(252,244,222)"
            }),
            ok: false
        });
    }
    const bola = el(s, "g", {});
    el(bola, "circle", {
        cx: 0,
        cy: 0,
        r: 18,
        fill: "rgb(255,255,253)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const enBola = el(bola, "g", {});
    const cuenta = letrero(H, s, `0%`, 14, 24, "start");
    H.ayuda("Roll the ball around the tray to pick up the sesame seeds · gently, too fast and they bounce off");
    let pos = [ 150, 110 ], toma = false, ult = null, ultT = 0, n = 0, rebotes = 0;
    bola.setAttribute("transform", `translate(${pos[0]} ${pos[1]})`);
    Object.assign(H.g, {
        tipo: "rebozar",
        bot: () => {
            const q = semillas.filter(x => !x.ok).sort((a, b) => Math.hypot(a.x - pos[0], a.y - pos[1]) - Math.hypot(b.x - pos[0], b.y - pos[1]))[0];
            return q ? {
                t: "drag",
                ps: [ pos, [ q.x + 2, q.y + 1 ] ],
                ms: Math.max(150, Math.hypot(q.x - pos[0], q.y - pos[1]) / (VMAX * .5)),
                soltar: true
            } : {
                t: "wait",
                ms: 100
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            if (Math.hypot(p[0] - pos[0], p[1] - pos[1]) < 26) {
                toma = true;
                ult = p;
                ultT = H.ahora();
            }
        },
        mover: p => {
            if (!toma) return;
            const t = H.ahora(), v = Math.hypot(p[0] - ult[0], p[1] - ult[1]) / Math.max(8, t - ultT);
            ult = p;
            ultT = t;
            pos = [ clamp(p[0], 48, 252), clamp(p[1], 58, 162) ];
            bola.setAttribute("transform", `translate(${pos[0].toFixed(1)} ${pos[1].toFixed(1)}) rotate(${((pos[0] + pos[1]) * 3).toFixed(0)})`);
            for (const q of semillas) {
                if (q.ok || Math.hypot(q.x - pos[0], q.y - pos[1]) > 18) continue;
                if (v > VMAX) {
                    rebotes++;
                    continue;
                }
                q.ok = true;
                n++;
                q.e.setAttribute("opacity", 0);
                const a = n * 2.4, r = 4 + n * 7 % 13;
                el(enBola, "rect", {
                    x: (r * Math.cos(a)).toFixed(1),
                    y: (r * Math.sin(a)).toFixed(1),
                    width: 3.5,
                    height: 2,
                    fill: "rgb(240,226,190)"
                });
            }
            cuenta.textContent = `${Math.round(100 * n / N)}%`;
            if (n >= N) {
                toma = false;
                H.fin(Math.max(1, 3 - rebotes * .03));
            }
        },
        arriba: () => {
            toma = false;
        }
    });
}

function escurrir(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const ESPERA = 1.4 / H.rapido(.3);
    el(s, "path", {
        d: "M20 120 Q90 196 160 120 Z",
        fill: SARTEN,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "path", {
        d: "M30 128 Q90 186 150 128 Z",
        fill: ACEITE
    });
    el(s, "ellipse", {
        cx: 232,
        cy: 156,
        rx: 52,
        ry: 14,
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(s, "rect", {
        x: 200,
        y: 146,
        width: 64,
        height: 10,
        fill: "rgb(252,252,250)",
        stroke: "rgb(200,200,196)",
        "stroke-width": 1
    });
    const esp = el(s, "g", {});
    el(esp, "ellipse", {
        cx: 0,
        cy: 0,
        rx: 30,
        ry: 8,
        fill: "none",
        stroke: METAL,
        "stroke-width": 3
    });
    el(esp, "rect", {
        x: 28,
        y: -4,
        width: 50,
        height: 5,
        rx: 2,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 1.5,
        transform: "rotate(-20)"
    });
    for (const dx of [ -14, 0, 14 ]) el(esp, "circle", {
        cx: dx,
        cy: -8,
        r: 9,
        fill: "rgb(226,160,60)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const gotas = el(s, "g", {});
    const manchas = el(s, "g", {});
    const med = medidor(H, s, {
        x: 30,
        y: 30,
        w: 100,
        h: 8,
        a: 0,
        b: .15
    });
    letrero(H, s, "dripping", 136, 38, "start");
    H.ayuda("Lift them out and hold the spoon still over the pot until the dripping stops, then move them onto the paper towel");
    let pos = [ 90, 140 ], toma = false, quieto = 0, prev = null, ultP = null, manchado = 0;
    esp.setAttribute("transform", `translate(${pos[0]} ${pos[1]})`);
    Object.assign(H.g, {
        tipo: "escurrir",
        bot: () => ({
            t: "carga",
            p: [ 90, 140 ],
            ms: 0,
            a: [ 90, 92 ],
            luego: {
                ms: ESPERA * 1e3 + 300,
                a: [ 232, 140 ]
            }
        })
    });
    arrastrar(s, H, {
        abajo: p => {
            if (Math.hypot(p[0] - pos[0], p[1] - pos[1]) < 40) {
                toma = true;
                ultP = p;
            }
        },
        mover: p => {
            if (!toma) return;
            pos = p;
            esp.setAttribute("transform", `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);
        },
        arriba: p => {
            if (!toma) return;
            toma = false;
            if (Math.hypot(p[0] - 232, p[1] - 146) < 50) H.fin(Math.max(1, H.notaDe(Math.max(0, 1 - quieto / ESPERA), .1, .8) - manchado * .4));
        }
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        if (!toma) return;
        const mov = ultP ? Math.hypot(pos[0] - ultP[0], pos[1] - ultP[1]) : 0;
        ultP = pos;
        const sobreOlla = pos[0] > 30 && pos[0] < 150 && pos[1] < 120;
        if (sobreOlla && mov < 1.5) quieto = Math.min(ESPERA, quieto + dt);
        const goteo = 1 - quieto / ESPERA;
        med.poner(goteo);
        if (goteo > .05 && Math.random() < goteo * .5) {
            const g = el(gotas, "circle", {
                cx: pos[0] + (Math.random() - .5) * 30,
                cy: pos[1] + 10,
                r: 2,
                fill: ACEITE,
                stroke: TINTA,
                "stroke-width": .6
            });
            setTimeout(() => g.remove(), 250);
            if (!sobreOlla && pos[0] > 150) {
                manchado += .05;
                el(manchas, "circle", {
                    cx: pos[0],
                    cy: Math.min(186, pos[1] + 30),
                    r: 3,
                    fill: ACEITE,
                    opacity: .8
                });
            }
        }
    });
}

function azucarRoca(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const A = 9, B = 15;
    el(s, "rect", {
        x: 30,
        y: 60,
        width: 240,
        height: 120,
        rx: 6,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "rect", {
        x: 236,
        y: 22,
        width: 40,
        height: 28,
        rx: 4,
        fill: "rgb(252,250,240)",
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "3 3"
    });
    el(s, "rect", {
        x: 256 - (A + B) / 4,
        y: 36 - (A + B) / 6,
        width: (A + B) / 2,
        height: (A + B) / 3,
        fill: "rgb(250,246,230)",
        stroke: TINTA,
        "stroke-width": 1.5
    });
    letrero(H, s, "this size", 230, 40, "end");
    const g = el(s, "g", {});
    let trozos = [ {
        x: 150,
        y: 118,
        r: 40
    } ];
    const pintar = () => {
        g.innerHTML = "";
        for (const q of trozos) el(g, "polygon", {
            points: [ 0, 1, 2, 3, 4, 5 ].map(i => {
                const a = i * Math.PI / 3 + q.x;
                return `${(q.x + q.r * Math.cos(a)).toFixed(1)},${(q.y + q.r * .75 * Math.sin(a)).toFixed(1)}`;
            }).join(" "),
            fill: q.r < A / 2 ? "rgb(255,255,255)" : q.r <= B / 2 ? "rgb(250,246,230)" : "rgb(244,238,214)",
            stroke: TINTA,
            "stroke-width": q.r < A / 2 ? 1 : 2
        });
    };
    pintar();
    const mazo = el(s, "g", {
        opacity: 0
    });
    el(mazo, "rect", {
        x: -14,
        y: -26,
        width: 28,
        height: 16,
        rx: 3,
        fill: MADERA_O,
        stroke: TINTA,
        "stroke-width": 2
    });
    const cuenta = letrero(H, s, "", 14, 24, "start");
    H.ayuda("Tap a chunk to crack it in two · aim for pieces the size of the green box · tiny bits turn to powder");
    Object.assign(H.g, {
        tipo: "azucar",
        bot: () => {
            const q = trozos.find(x => x.r * 2 > B);
            return q ? {
                t: "tap",
                p: [ q.x, q.y ]
            } : {
                t: "boton"
            };
        }
    });
    tocar(s, H, p => {
        const q = trozos.slice().sort((a, b) => Math.hypot(a.x - p[0], a.y - p[1]) - Math.hypot(b.x - p[0], b.y - p[1]))[0];
        if (!q || Math.hypot(q.x - p[0], q.y - p[1]) > q.r + 6) return;
        mazo.setAttribute("opacity", 1);
        mazo.setAttribute("transform", `translate(${q.x} ${q.y})`);
        setTimeout(() => mazo.setAttribute("opacity", 0), 120);
        H.sonar("tocar");
        trozos = trozos.filter(x => x !== q);
        const r2 = q.r / Math.SQRT2;
        trozos.push({
            x: clamp(q.x - r2 * .9, 40, 260),
            y: clamp(q.y - 6, 70, 170),
            r: r2
        }, {
            x: clamp(q.x + r2 * .9, 40, 260),
            y: clamp(q.y + 8, 70, 170),
            r: r2
        });
        pintar();
        const bien = trozos.filter(x => x.r * 2 >= A && x.r * 2 <= B).length;
        cuenta.textContent = `${bien} good pieces`;
    });
    H.boton("Done ✓", () => {
        const masa = trozos.reduce((a, x) => a + x.r * x.r, 0);
        const bien = trozos.filter(x => x.r * 2 >= A && x.r * 2 <= B).reduce((a, x) => a + x.r * x.r, 0);
        H.fin(H.notaDe(1 - bien / masa, .15, .5));
    });
}

function colar(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const CAP = .9 * H.rapido(.2) ** -1;
    el(s, "path", {
        d: "M170 120 H270 L260 186 H180 Z",
        fill: "rgba(220,236,246,0.85)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const jarra = el(s, "rect", {
        x: 182,
        y: 184,
        width: 76,
        height: 0,
        fill: "rgb(140,40,50)"
    });
    const colador = el(s, "g", {});
    el(colador, "path", {
        d: "M186 112 Q220 150 254 112 Z",
        fill: "rgb(220,224,232)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const enColador = el(colador, "ellipse", {
        cx: 220,
        cy: 114,
        rx: 0,
        ry: 4,
        fill: "rgb(140,40,50)"
    });
    el(colador, "rect", {
        x: 254,
        y: 108,
        width: 26,
        height: 5,
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const olla = el(s, "g", {});
    el(olla, "rect", {
        x: -50,
        y: -30,
        width: 100,
        height: 60,
        rx: 8,
        fill: OLLA,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(olla, "rect", {
        x: -66,
        y: -24,
        width: 18,
        height: 8,
        rx: 3,
        fill: "rgb(60,56,60)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const nivel = el(olla, "rect", {
        x: -46,
        y: -24,
        width: 92,
        height: 50,
        fill: "rgb(140,40,50)"
    });
    const chorro = el(s, "path", {
        d: "",
        fill: "none",
        stroke: "rgb(140,40,50)",
        "stroke-width": 4
    });
    const reg = el(s, "g", {});
    H.ayuda("Drag down to tilt the pot and pour through the strainer · the strainer is slow: if it fills up it overflows");
    let ang = 0, olla_ = 1, col = 0, jar = 0, prev = null, desborde = 0, ap = false;
    Object.assign(H.g, {
        tipo: "colar",
        bot: () => ({
            t: "drag",
            ps: [ [ 150, 60 ], [ 150, 60 + (col < .5 ? 58 : 40) / 1.2 ] ],
            ms: 700
        })
    });
    H.g.col = () => col;
    let y0 = null;
    arrastrar(s, H, {
        abajo: p => {
            y0 = p[1];
            ap = true;
        },
        mover: p => {
            if (y0 !== null) ang = clamp((p[1] - y0) * 1.2, 0, 80);
        },
        arriba: () => {
            y0 = null;
            ap = false;
            ang = 0;
        }
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        const flujo = ang > 25 && olla_ > 0 ? (ang - 25) / 55 * 1.1 * dt : 0;
        olla_ = Math.max(0, olla_ - flujo * .5);
        col += flujo;
        const sale = Math.min(col, CAP * dt * .5);
        col -= sale;
        jar += sale * .5;
        if (col > 1) {
            desborde += col - 1;
            col = 1;
            if (Math.random() < .5) el(reg, "circle", {
                cx: 186 + Math.random() * 10,
                cy: 120 + Math.random() * 60,
                r: 2.5,
                fill: "rgb(140,40,50)"
            });
        }
        olla.setAttribute("transform", `translate(110 76) rotate(${ang.toFixed(1)} 50 -30)`);
        nivel.setAttribute("height", (50 * olla_).toFixed(1));
        nivel.setAttribute("y", (26 - 50 * olla_).toFixed(1));
        enColador.setAttribute("rx", (col * 30).toFixed(1));
        chorro.setAttribute("d", flujo > 0 ? "M168 60 Q190 70 208 112" : "");
        const h = Math.min(60, jar * 60);
        jarra.setAttribute("y", (184 - h).toFixed(1));
        jarra.setAttribute("height", h.toFixed(1));
        H.g.olla = olla_;
        if (olla_ <= 0 && col < .02) {
            olla_ = -1;
            H.fin(H.notaDe(desborde, H.ancho(.08, .35), .6));
        }
    });
}

function hieloJarra(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const LINEA = .82;
    el(s, "path", {
        d: "M100 50 H200 L192 186 H108 Z",
        fill: "rgba(220,236,246,0.85)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const liq = el(s, "rect", {
        x: 106,
        y: 186,
        width: 88,
        height: 0,
        fill: "rgb(140,40,50)"
    });
    const cubos = el(s, "g", {});
    const yL = 186 - 136 * LINEA;
    el(s, "line", {
        x1: 96,
        y1: yL,
        x2: 204,
        y2: yL,
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "4 3"
    });
    el(s, "rect", {
        x: 222,
        y: 120,
        width: 56,
        height: 50,
        rx: 6,
        fill: "rgb(214,236,250)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    for (let k = 0; k < 6; k++) el(s, "rect", {
        x: 228 + k % 3 * 16,
        y: 128 + Math.floor(k / 3) * 18,
        width: 12,
        height: 12,
        rx: 2,
        fill: "rgb(240,250,255)",
        stroke: TINTA,
        "stroke-width": 1.2
    });
    letrero(H, s, "tap: ice", 250, 186);
    H.ayuda("Tap the ice bucket to drop cubes in one by one · each cube raises the drink · stop right at the green line");
    let nivel = .58, n = 0;
    const pinta = () => {
        const h = 136 * Math.min(1.02, nivel);
        liq.setAttribute("y", (186 - h).toFixed(1));
        liq.setAttribute("height", h.toFixed(1));
    };
    pinta();
    Object.assign(H.g, {
        tipo: "hielo",
        bot: () => nivel < LINEA - .02 ? {
            t: "tap",
            p: [ 250, 145 ]
        } : {
            t: "boton"
        }
    });
    tocar(s, H, p => {
        if (p[0] < 216 || p[1] < 110) return;
        n++;
        nivel += .035 + n * 7 % 5 * .004;
        el(cubos, "rect", {
            x: 112 + n * 23 % 70,
            y: Math.max(56, 186 - 136 * nivel + 4 + n % 3 * 10),
            width: 14,
            height: 14,
            rx: 2,
            fill: "rgb(214,236,250)",
            stroke: TINTA,
            "stroke-width": 1.2,
            opacity: .9
        });
        H.sonar(nivel > 1 ? "no" : "tocar");
        pinta();
    });
    H.boton("Done ✓", () => H.fin(nivel > 1 ? 1 : H.notaDe(nivel - LINEA, H.ancho(.05, .3), .15)));
}

function remojarHoja(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const A = .72, B = .92, V = .32 * H.rapido(.3);
    el(s, "rect", {
        x: 60,
        y: 96,
        width: 180,
        height: 84,
        rx: 8,
        fill: OLLA,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "rect", {
        x: 66,
        y: 104,
        width: 168,
        height: 70,
        fill: "rgb(196,220,236)"
    });
    for (let k = 0; k < 4; k++) el(s, "path", {
        d: `M${90 + k * 36} 96 q4 -10 0 -18`,
        fill: "none",
        stroke: "rgb(250,250,252)",
        "stroke-width": 2
    });
    const hoja = el(s, "g", {});
    const lamina = el(hoja, "ellipse", {
        cx: 0,
        cy: 0,
        rx: 56,
        ry: 22,
        fill: "rgb(150,140,90)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const venas = [ 0, 1, 2, 3, 4 ].map(i => el(hoja, "line", {
        x1: 0,
        y1: 0,
        x2: 50 * Math.cos(i * 1.26),
        y2: 20 * Math.sin(i * 1.26),
        stroke: "rgb(110,110,70)",
        "stroke-width": 1.5
    }));
    const med = medidor(H, s, {
        x: 252,
        y: 40,
        w: 12,
        h: 120,
        a: A,
        b: B,
        vertical: true,
        rojo: .08
    });
    H.ayuda("Drag the dry leaf down into the hot water and hold it there · lift it out when it's soft and bright green");
    let pos = [ 150, 50 ], toma = false, k = 0, prev = null, dentro = false;
    hoja.setAttribute("transform", `translate(${pos[0]} ${pos[1]})`);
    Object.assign(H.g, {
        tipo: "remojar_hoja",
        bot: () => ({
            t: "carga",
            p: [ 150, 50 ],
            ms: 0,
            a: [ 150, 136 ],
            luego: {
                ms: (A + B) / 2 / V * 1e3,
                a: [ 150, 40 ]
            }
        })
    });
    arrastrar(s, H, {
        abajo: p => {
            if (Math.hypot(p[0] - pos[0], p[1] - pos[1]) < 50) toma = true;
        },
        mover: p => {
            if (!toma) return;
            pos = [ clamp(p[0], 100, 200), clamp(p[1], 30, 140) ];
            hoja.setAttribute("transform", `translate(${pos[0].toFixed(1)} ${pos[1].toFixed(1)})`);
        },
        arriba: () => {
            if (!toma) return;
            toma = false;
            if (k > .2 && pos[1] < 100) H.fin(H.notaDe(k - (A + B) / 2, (B - A) / 2, .25));
        }
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        dentro = pos[1] > 108;
        if (dentro) k = Math.min(1.1, k + V * dt);
        med.poner(k);
        lamina.setAttribute("fill", k <= 1 ? mezcla("rgb(150,140,90)", "rgb(100,170,80)", k) : mezcla("rgb(100,170,80)", "rgb(90,110,70)", (k - 1) * 8));
        lamina.setAttribute("ry", (22 + (dentro ? 0 : 0) - k * 4).toFixed(1));
        venas.forEach(v => v.setAttribute("stroke", k > .7 ? "rgb(160,210,130)" : "rgb(110,110,70)"));
    });
}

function capas(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const ORDEN = [ "arroz", "pollo", "hongo", "lapcheong", "arroz" ];
    const COL = {
        arroz: "rgb(250,246,230)",
        pollo: "rgb(236,196,150)",
        hongo: "rgb(110,80,60)",
        lapcheong: "rgb(196,70,60)"
    };
    const NOM = {
        arroz: "rice",
        pollo: "chicken",
        hongo: "mushroom",
        lapcheong: "sausage"
    };
    const OBJ = 14, TOL = H.ancho(3.5, .35), V = 22;
    el(s, "path", {
        d: "M40 60 L54 176 H160 L174 60 Z",
        fill: "rgb(196,220,170)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const pila = el(s, "g", {});
    const bins = [ "arroz", "pollo", "hongo", "lapcheong" ].map((k, i) => {
        const x = 262, y = 44 + i * 38;
        el(s, "rect", {
            x: x - 26,
            y: y - 14,
            width: 52,
            height: 30,
            rx: 5,
            fill: "rgb(246,244,238)",
            stroke: TINTA,
            "stroke-width": 2
        });
        el(s, "rect", {
            x: x - 20,
            y: y - 8,
            width: 40,
            height: 14,
            rx: 3,
            fill: COL[k]
        });
        el(s, "text", {
            x: x - 30,
            y: y + 4,
            "text-anchor": "end",
            class: "cocina-cuenta",
            style: "font-size:7px"
        }).textContent = NOM[k];
        return {
            k: k,
            x: x,
            y: y
        };
    });
    const tarjeta = letrero(H, s, "", 14, 24, "start");
    H.ayuda("Build the layers in order: rice, chicken, mushroom, sausage, rice · hold an ingredient to spoon it in (each layer as thick as one finger)");
    let capa = 0, ap = null, grosor = 0, prev = null, y = 172, errores = 0;
    const notas = [];
    const act = () => {
        tarjeta.textContent = capa < ORDEN.length ? `next: ${NOM[ORDEN[capa]]}` : "";
    };
    act();
    let actual = null;
    Object.assign(H.g, {
        tipo: "capas",
        bot: () => {
            const b = bins.find(q => q.k === ORDEN[capa]);
            return b ? {
                t: "hold",
                p: [ b.x, b.y ],
                ms: OBJ / V * 1e3
            } : {
                t: "wait",
                ms: 100
            };
        }
    });
    tocar(s, H, p => {
        const b = bins.find(q => Math.abs(p[0] - q.x) < 28 && Math.abs(p[1] - q.y) < 16);
        if (!b || capa >= ORDEN.length) return;
        if (b.k !== ORDEN[capa]) {
            errores++;
            H.sonar("no");
            return;
        }
        ap = b;
        grosor = 0;
        actual = el(pila, "rect", {
            x: 56,
            y: y,
            width: 102,
            height: 0,
            fill: COL[b.k],
            stroke: TINTA,
            "stroke-width": 1.5
        });
    });
    soltar(s, () => {
        if (!ap) return;
        ap = null;
        notas.push(H.notaDe(grosor - OBJ, TOL, 12));
        y -= grosor;
        capa++;
        H.sonar("tocar");
        act();
        if (capa >= ORDEN.length) H.fin(Math.max(1, H.promedio(notas) - errores * .3));
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        if (!ap) return;
        grosor += V * dt;
        actual.setAttribute("y", (y - grosor).toFixed(1));
        actual.setAttribute("height", grosor.toFixed(1));
    });
}

function abrirHoja(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const CX = 150, CY = 104, L = 46;
    el(s, "ellipse", {
        cx: CX,
        cy: CY + 50,
        rx: 110,
        ry: 18,
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "rect", {
        x: CX - 58,
        y: CY - 50,
        width: 116,
        height: 100,
        rx: 20,
        fill: "rgb(84,130,64)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "line", {
        x1: CX - 58,
        y1: CY,
        x2: CX + 58,
        y2: CY,
        stroke: "rgb(220,200,150)",
        "stroke-width": 4
    });
    el(s, "line", {
        x1: CX,
        y1: CY - 50,
        x2: CX,
        y2: CY + 50,
        stroke: "rgb(220,200,150)",
        "stroke-width": 4
    });
    const DIAG = [ [ [ CX - L, CY - L ], [ CX + L, CY + L ] ], [ [ CX + L, CY - L ], [ CX - L, CY + L ] ] ];
    const guias = DIAG.map(([a, b]) => el(s, "line", {
        x1: a[0],
        y1: a[1],
        x2: b[0],
        y2: b[1],
        stroke: "rgb(180,230,160)",
        "stroke-width": 2,
        "stroke-dasharray": "5 4"
    }));
    const cortesG = el(s, "g", {});
    const dentro = el(s, "g", {
        opacity: 0
    });
    el(dentro, "rect", {
        x: CX - 40,
        y: CY - 36,
        width: 80,
        height: 72,
        rx: 14,
        fill: "rgb(248,242,222)",
        stroke: TINTA,
        "stroke-width": 2
    });
    for (const [dx, dy, c] of [ [ -14, -6, "rgb(170,100,60)" ], [ 10, 8, "rgb(196,70,60)" ], [ 14, -14, "rgb(110,80,60)" ], [ -6, 14, "rgb(236,196,150)" ] ]) el(dentro, "rect", {
        x: CX + dx,
        y: CY + dy,
        width: 7,
        height: 5,
        fill: c
    });
    const vapor = el(s, "g", {});
    const solapas = [ [ -1, -1 ], [ 1, -1 ], [ 1, 1 ], [ -1, 1 ] ].map(([sx, sy]) => ({
        sx: sx,
        sy: sy,
        e: el(s, "polygon", {
            points: "",
            fill: "rgb(100,150,76)",
            stroke: TINTA,
            "stroke-width": 2,
            opacity: 0
        }),
        abierta: false
    }));
    const cuenta = letrero(H, s, "", 14, 24, "start");
    H.ayuda("Snip a cross along the two dashed lines, then pull each corner open");
    let fase = 0, ini = null;
    const notas = [];
    Object.assign(H.g, {
        tipo: "abrir_hoja",
        bot: () => fase < 2 ? {
            t: "camino",
            ps: [ DIAG[fase][0], [ (DIAG[fase][0][0] + DIAG[fase][1][0]) / 2, (DIAG[fase][0][1] + DIAG[fase][1][1]) / 2 ], DIAG[fase][1] ]
        } : (() => {
            const q = solapas.find(x => !x.abierta);
            return q ? {
                t: "drag",
                ps: [ [ CX + q.sx * 18, CY + q.sy * 18 ], [ CX + q.sx * 60, CY + q.sy * 50 ] ],
                ms: 220,
                soltar: true
            } : {
                t: "wait",
                ms: 100
            };
        })()
    });
    arrastrar(s, H, {
        abajo: p => {
            ini = p;
        },
        arriba: p => {
            if (!ini) return;
            const a = ini;
            ini = null;
            if (fase < 2) {
                const [d0, d1] = DIAG[fase];
                const L2 = Math.hypot(p[0] - a[0], p[1] - a[1]);
                if (L2 < 50) return;
                const dist = q => Math.abs((d1[1] - d0[1]) * q[0] - (d1[0] - d0[0]) * q[1] + d1[0] * d0[1] - d1[1] * d0[0]) / Math.hypot(d1[1] - d0[1], d1[0] - d0[0]);
                const e = (dist(a) + dist(p)) / 2;
                notas.push(H.notaDe(e, H.ancho(5, .35), 18));
                el(cortesG, "line", {
                    x1: a[0],
                    y1: a[1],
                    x2: p[0],
                    y2: p[1],
                    stroke: TINTA,
                    "stroke-width": 2.5
                });
                guias[fase].setAttribute("opacity", 0);
                fase++;
                H.sonar("tocar");
                if (fase === 2) {
                    cuenta.textContent = "pull the corners";
                    dentro.setAttribute("opacity", 1);
                }
                return;
            }
            const q = solapas.find(x => !x.abierta && Math.sign(a[0] - CX) === x.sx && Math.sign(a[1] - CY) === x.sy);
            if (!q || Math.hypot(p[0] - CX, p[1] - CY) < Math.hypot(a[0] - CX, a[1] - CY) + 20) return;
            q.abierta = true;
            q.e.setAttribute("opacity", 1);
            q.e.setAttribute("points", `${CX + q.sx * 40},${CY} ${CX},${CY + q.sy * 36} ${CX + q.sx * 74},${CY + q.sy * 62}`);
            for (let k = 0; k < 2; k++) {
                const c = el(vapor, "circle", {
                    cx: CX + q.sx * 10,
                    cy: CY - 40 - k * 10,
                    r: 5,
                    fill: "rgb(250,250,252)",
                    opacity: .8
                });
                setTimeout(() => c.remove(), 600);
            }
            H.sonar("tocar");
            if (solapas.every(x => x.abierta)) H.fin(H.promedio(notas));
        }
    });
}

function molerSoya(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const CX = 140, CY = 100, OBJ = 1, VA = 2.2, VB = 6;
    el(s, "ellipse", {
        cx: CX,
        cy: CY + 26,
        rx: 96,
        ry: 34,
        fill: "rgb(160,156,150)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const leche = el(s, "path", {
        d: "",
        fill: "none",
        stroke: "rgb(250,248,236)",
        "stroke-width": 6
    });
    el(s, "path", {
        d: "M228 130 L262 150 L262 186 L230 186 Z",
        fill: "rgb(196,150,100)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const balde = el(s, "rect", {
        x: 232,
        y: 186,
        width: 28,
        height: 0,
        fill: "rgb(250,248,236)"
    });
    const piedra = el(s, "g", {});
    el(piedra, "ellipse", {
        cx: 0,
        cy: 0,
        rx: 70,
        ry: 26,
        fill: "rgb(186,182,176)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const hueco = el(piedra, "ellipse", {
        cx: -24,
        cy: -4,
        rx: 10,
        ry: 5,
        fill: "rgb(80,76,72)",
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const granos = el(piedra, "ellipse", {
        cx: -24,
        cy: -5,
        rx: 8,
        ry: 3.5,
        fill: "rgb(236,210,120)"
    });
    const asa = el(piedra, "rect", {
        x: 56,
        y: -30,
        width: 8,
        height: 30,
        rx: 3,
        fill: MADERA_O,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    el(s, "ellipse", {
        cx: 40,
        cy: 172,
        rx: 30,
        ry: 12,
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 2
    });
    el(s, "ellipse", {
        cx: 40,
        cy: 168,
        rx: 22,
        ry: 6,
        fill: "rgb(236,210,120)"
    });
    letrero(H, s, "tap: beans", 76, 176, "start");
    const med = medidor(H, s, {
        x: 70,
        y: 22,
        w: 140,
        h: 8,
        a: VA / 8,
        b: VB / 8
    });
    H.ayuda("Turn the stone in steady circles · when the hole runs out of soybeans, tap the bowl to add more (grinding empty squeaks)");
    let ult = null, ang = 0, giro = 0, carga = 1, hecho = 0, vacio = 0, prev = null, v = 0;
    Object.assign(H.g, {
        tipo: "molino",
        bot: () => carga < .25 ? {
            t: "tap",
            p: [ 40, 168 ]
        } : {
            t: "girar",
            c: [ CX, CY ],
            r: 64,
            ry: .37,
            w: (VA + VB) / 2,
            hasta: "carga"
        }
    });
    H.g.carga = () => carga;
    arrastrar(s, H, {
        abajo: p => {
            if (Math.hypot(p[0] - 40, p[1] - 168) < 28) {
                carga = 1;
                H.sonar("tocar");
                return;
            }
            ult = Math.atan2((p[1] - CY) / .37, p[0] - CX);
        },
        mover: p => {
            if (ult === null) return;
            let a = Math.atan2((p[1] - CY) / .37, p[0] - CX), d = a - ult;
            while (d > Math.PI) d -= 2 * Math.PI;
            while (d < -Math.PI) d += 2 * Math.PI;
            ult = a;
            giro += Math.abs(d);
            ang += d;
        },
        arriba: () => {
            ult = null;
        }
    });
    let gAnt = 0, bien = 0, total = 0;
    const histM = [];
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        if (!dt) return;
        const dg = giro - gAnt;
        gAnt = giro;
        histM.push([ t, giro ]);
        while (histM.length > 2 && t - histM[0][0] > 350) histM.shift();
        v = (giro - histM[0][1]) / Math.max(.05, (t - histM[0][0]) / 1e3);
        med.poner(v / 8);
        piedra.setAttribute("transform", `translate(${CX} ${CY})`);
        asa.setAttribute("x", (60 * Math.cos(ang) - 4).toFixed(1));
        asa.setAttribute("y", (22 * Math.sin(ang) - 30).toFixed(1));
        hueco.setAttribute("cx", (-24 * Math.cos(ang)).toFixed(1));
        granos.setAttribute("cx", (-24 * Math.cos(ang)).toFixed(1));
        granos.setAttribute("rx", (8 * carga).toFixed(1));
        if (dg > 0) {
            if (carga > 0) {
                carga = Math.max(0, carga - dg / 9);
                hecho += dg / 60;
                total += dg;
                if (v >= VA && v <= VB) bien += dg;
                leche.setAttribute("d", "M206 128 Q222 132 238 150");
            } else {
                vacio += dg;
                leche.setAttribute("d", "");
                if (Math.random() < .1) H.sonar("no");
            }
        } else leche.setAttribute("d", "");
        const h = Math.min(54, hecho * 54);
        balde.setAttribute("y", (186 - h).toFixed(1));
        balde.setAttribute("height", h.toFixed(1));
        if (hecho >= OBJ) {
            hecho = -99;
            H.fin(Math.max(1, H.notaDe(1 - bien / Math.max(1, total), .15, .5) - vacio * .08));
        }
    });
}

function prensarBolsa(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const A = .5, B = .82, V = .9 * H.rapido(.3);
    el(s, "path", {
        d: "M70 110 H230 L214 186 H86 Z",
        fill: "rgb(196,150,100)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const balde = el(s, "rect", {
        x: 92,
        y: 182,
        width: 116,
        height: 0,
        fill: "rgb(250,248,236)"
    });
    el(s, "line", {
        x1: 86,
        y1: 140,
        x2: 214,
        y2: 140,
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "4 3"
    });
    const bolsa = el(s, "ellipse", {
        cx: 150,
        cy: 96,
        rx: 50,
        ry: 30,
        fill: "rgb(246,240,226)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const pala = el(s, "g", {});
    el(pala, "rect", {
        x: -40,
        y: -6,
        width: 80,
        height: 10,
        rx: 4,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 2
    });
    el(pala, "rect", {
        x: -5,
        y: -46,
        width: 10,
        height: 40,
        rx: 3,
        fill: MADERA_O,
        stroke: TINTA,
        "stroke-width": 2
    });
    const gotas = el(s, "g", {});
    const med = medidor(H, s, {
        x: 252,
        y: 40,
        w: 12,
        h: 120,
        a: A,
        b: B,
        vertical: true,
        rojo: .12
    });
    H.ayuda("Hold to press the cloth bag with the paddle · keep the pressure in the green so the soy milk flows · let go to ease off · fill to the line");
    let pres = 0, ap = false, prev = null, sale = 0, rotura = 0;
    Object.assign(H.g, {
        tipo: "prensar",
        bot: () => pres < (A + B) / 2 - .05 ? {
            t: "hold",
            p: [ 150, 90 ],
            ms: 120
        } : {
            t: "wait",
            ms: 60
        }
    });
    tocar(s, H, () => {
        ap = true;
    });
    soltar(s, () => {
        ap = false;
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        pres = clamp(pres + (ap ? V : -.45) * dt, 0, 1);
        med.poner(pres);
        pala.setAttribute("transform", `translate(150 ${(66 + pres * 26).toFixed(1)})`);
        bolsa.setAttribute("ry", (30 - pres * 12).toFixed(1));
        bolsa.setAttribute("rx", (50 + pres * 10).toFixed(1));
        if (pres >= A && pres <= B) {
            sale += dt * .22;
            if (Math.random() < .5) {
                const g = el(gotas, "rect", {
                    x: 120 + Math.random() * 60,
                    y: 118,
                    width: 2,
                    height: 6,
                    fill: "rgb(250,248,236)"
                });
                setTimeout(() => g.remove(), 200);
            }
        } else if (pres > B) {
            rotura += dt;
            bolsa.setAttribute("stroke-dasharray", "6 3");
        }
        const h = Math.min(60, sale * 42 / .9 * .9 * 1 * 1 * 1.4);
        balde.setAttribute("y", (182 - h).toFixed(1));
        balde.setAttribute("height", h.toFixed(1));
        if (h >= 42) {
            sale = -99;
            H.fin(Math.max(1, 3 - rotura * 1.6));
        }
    });
}

function cuajar(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const ALTO = 70, V = .32 * H.rapido(.2);
    el(s, "path", {
        d: "M80 120 Q150 196 220 120 Z",
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const tofu = el(s, "ellipse", {
        cx: 150,
        cy: 124,
        rx: 66,
        ry: 0,
        fill: "rgb(252,250,240)"
    });
    el(s, "line", {
        x1: 40,
        y1: ALTO,
        x2: 260,
        y2: ALTO,
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "5 4"
    });
    letrero(H, s, "pour from above the line", 44, ALTO - 6, "start");
    const jarra = el(s, "g", {});
    el(jarra, "path", {
        d: "M-16 -22 H16 L12 12 H-12 Z",
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const chorro = el(s, "line", {
        x1: 0,
        y1: 0,
        x2: 150,
        y2: 124,
        stroke: "rgb(252,250,240)",
        "stroke-width": 5,
        "stroke-linecap": "round",
        opacity: 0
    });
    const med = medidor(H, s, {
        x: 252,
        y: 90,
        w: 12,
        h: 90,
        a: .95,
        b: 1,
        vertical: true
    });
    const aviso = letrero(H, s, "", 150, 186);
    H.ayuda("Hold the jug high (above the line) and pour it all in one go · don't stop halfway · then don't touch while it sets");
    let ap = false, pos = [ 150, 40 ], lleno = 0, pausas = 0, bajo = 0, prev = null, fase = 0, reposo = 0, tocado = 0;
    Object.assign(H.g, {
        tipo: "cuajar",
        bot: () => fase === 0 ? {
            t: "hold",
            p: [ 150, 40 ],
            ms: 1 / V * 1e3 + 200
        } : {
            t: "wait",
            ms: 200
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            if (fase === 1) {
                tocado++;
                aviso.textContent = "shh… it's setting";
                H.sonar("no");
                return;
            }
            ap = true;
            pos = p;
        },
        mover: p => {
            pos = p;
        },
        arriba: () => {
            if (fase === 0 && ap && lleno > .05 && lleno < .98) pausas++;
            ap = false;
        }
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        jarra.setAttribute("transform", `translate(${pos[0].toFixed(1)} ${Math.min(pos[1], 110).toFixed(1)}) rotate(${ap ? 60 : 0})`);
        if (fase === 0) {
            chorro.setAttribute("opacity", ap ? 1 : 0);
            if (ap) {
                chorro.setAttribute("x1", (pos[0] + 12).toFixed(1));
                chorro.setAttribute("y1", (Math.min(pos[1], 110) + 6).toFixed(1));
                lleno = Math.min(1, lleno + V * dt);
                if (pos[1] > ALTO) bajo += dt;
                if (lleno >= 1) {
                    fase = 1;
                    ap = false;
                    chorro.setAttribute("opacity", 0);
                    aviso.textContent = "setting…";
                }
            }
            med.poner(lleno);
            tofu.setAttribute("ry", (lleno * 14).toFixed(1));
        } else {
            reposo += dt;
            tofu.setAttribute("fill", mezcla("rgb(252,250,240)", "rgb(255,255,250)", reposo / 2));
            if (reposo >= 2) {
                fase = 2;
                H.fin(Math.max(1, 3 - pausas * .8 - bajo * 1.2 - tocado * .6));
            }
        }
    });
}

function rebanarFino(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 5, OBJ = 5, TOL = H.ancho(1.6, .35), V = 9 * H.rapido(.3), XK = 190;
    el(s, "rect", {
        x: 30,
        y: 70,
        width: 240,
        height: 90,
        rx: 6,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 3
    });
    const carne = el(s, "g", {});
    const bloque = el(carne, "rect", {
        x: -120,
        y: 86,
        width: 120,
        height: 50,
        rx: 4,
        fill: "rgb(236,150,140)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(carne, "path", {
        d: "M-110 96 q30 10 60 0 t60 0",
        fill: "none",
        stroke: "rgb(250,226,220)",
        "stroke-width": 3
    });
    el(s, "line", {
        x1: XK + OBJ,
        y1: 74,
        x2: XK + OBJ,
        y2: 150,
        stroke: VERDE_O,
        "stroke-width": 1.5,
        "stroke-dasharray": "3 3"
    });
    const cuch = el(s, "g", {});
    el(cuch, "rect", {
        x: XK - 2,
        y: 40,
        width: 4,
        height: 50,
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    el(cuch, "rect", {
        x: XK - 6,
        y: 24,
        width: 12,
        height: 18,
        rx: 3,
        fill: MADERA_O,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const lams = el(s, "g", {});
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("The pork slides toward the knife · swipe down (or tap) when just a thin slice sticks out past the blade, up to the green line");
    let borde = XK - 30, prev = null, ini = null;
    const notas = [];
    Object.assign(H.g, {
        tipo: "rebanar",
        bot: () => borde - XK >= OBJ - .3 ? {
            t: "tap",
            p: [ XK, 110 ]
        } : {
            t: "wait",
            ms: 8
        }
    });
    const cortar = () => {
        const g = borde - XK;
        if (g < 1) return H.sonar("no");
        notas.push(H.notaDe(g - OBJ, TOL, 8));
        cuch.setAttribute("transform", "translate(0 46)");
        setTimeout(() => cuch.setAttribute("transform", ""), 120);
        el(lams, "rect", {
            x: 210 + notas.length * 9,
            y: 160 - g * 2,
            width: Math.max(2, g * .9).toFixed(1),
            height: 40,
            rx: 1,
            fill: "rgb(236,150,140)",
            stroke: TINTA,
            "stroke-width": 1.2,
            transform: `rotate(-12 ${210 + notas.length * 9} 140)`
        });
        borde = XK;
        H.sonar("tocar");
        cuenta.textContent = `${notas.length} / ${N}`;
        if (notas.length >= N) H.fin(H.promedio(notas));
    };
    tocar(s, H, cortar);
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        borde += V * dt;
        carne.setAttribute("transform", `translate(${borde.toFixed(1)} 0)`);
        if (borde - XK > 18) {
            notas.push(1);
            borde = XK;
            cuenta.textContent = `${notas.length} / ${N}`;
            H.sonar("no");
            if (notas.length >= N) H.fin(H.promedio(notas));
        }
    });
}

function pelarBambu(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 4, CX = 150, BASE = 172, TOP = 40;
    el(s, "path", {
        d: `M${CX - 30} ${BASE} Q${CX - 26} 90 ${CX} ${TOP + 20} Q${CX + 26} 90 ${CX + 30} ${BASE} Z`,
        fill: "rgb(250,240,190)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const capasB = [];
    for (let i = N - 1; i >= 0; i--) {
        const w = 34 + i * 8, lado = i % 2 ? 1 : -1;
        const e = el(s, "path", {
            d: `M${CX - w} ${BASE} Q${CX - w + 4} 80 ${CX + lado * 6} ${TOP - i * 4} Q${CX + w - 4} 80 ${CX + w} ${BASE} Z`,
            fill: mezcla("rgb(150,110,60)", "rgb(190,160,90)", i / N),
            stroke: TINTA,
            "stroke-width": 2.5
        });
        const tab = el(s, "circle", {
            cx: CX + lado * (w - 8),
            cy: BASE - 6,
            r: 6,
            fill: "none",
            stroke: VERDE_O,
            "stroke-width": 2,
            "stroke-dasharray": "3 2"
        });
        capasB.unshift({
            e: e,
            tab: tab,
            lado: lado,
            w: w,
            hecha: false
        });
    }
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("Peel the sheaths one by one: grab each at its base (green circle) and pull up toward the tip");
    let toma = null, ini = null;
    const notas = [];
    Object.assign(H.g, {
        tipo: "bambu",
        bot: () => {
            const c = capasB.find(q => !q.hecha);
            return c ? {
                t: "drag",
                ps: [ [ CX + c.lado * (c.w - 8), BASE - 6 ], [ CX + c.lado * 30, 110 ], [ CX + c.lado * 10, 30 ] ],
                ms: 300,
                soltar: true
            } : {
                t: "wait",
                ms: 100
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            const c = capasB.find(q => !q.hecha);
            if (c && Math.hypot(p[0] - (CX + c.lado * (c.w - 8)), p[1] - (BASE - 6)) < 18) {
                toma = c;
                ini = p;
            }
        },
        mover: p => {
            if (toma) toma.e.setAttribute("transform", `translate(${((p[0] - ini[0]) * .3).toFixed(1)} ${Math.min(0, p[1] - ini[1]).toFixed(1)})`);
        },
        arriba: p => {
            if (!toma) return;
            const c = toma;
            toma = null;
            const sube = ini[1] - p[1];
            if (sube < 70) {
                c.e.setAttribute("transform", "");
                H.sonar("no");
                return;
            }
            c.hecha = true;
            notas.push(H.notaDe(Math.abs(p[0] - CX) / 2, H.ancho(14, .35), 40));
            c.e.setAttribute("opacity", 0);
            c.tab.setAttribute("opacity", 0);
            H.sonar("tocar");
            cuenta.textContent = `${notas.length} / ${N}`;
            if (notas.length >= N) H.fin(H.promedio(notas));
        }
    });
}

function xuecai(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const SA = .35, SB = .55, VEXP = .6 * H.rapido(.2);
    el(s, "ellipse", {
        cx: 120,
        cy: 160,
        rx: 84,
        ry: 22,
        fill: "rgb(206,214,226)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const verde = el(s, "ellipse", {
        cx: 150,
        cy: 112,
        rx: 40,
        ry: 26,
        fill: "rgb(110,140,60)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    for (let k = 0; k < 5; k++) el(s, "path", {
        d: `M${120 + k * 14} 100 q4 10 0 22`,
        fill: "none",
        stroke: "rgb(150,180,90)",
        "stroke-width": 2
    });
    const mano = el(s, "rect", {
        x: 104,
        y: 80,
        width: 92,
        height: 18,
        rx: 8,
        fill: "rgb(250,214,184)",
        stroke: TINTA,
        "stroke-width": 2,
        opacity: 0
    });
    const grifo = el(s, "g", {
        transform: "translate(250 40)"
    });
    el(grifo, "rect", {
        x: -20,
        y: -8,
        width: 40,
        height: 14,
        rx: 4,
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 2
    });
    el(grifo, "rect", {
        x: 10,
        y: 6,
        width: 8,
        height: 14,
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 2
    });
    letrero(H, s, "tap: rinse", 250, 80);
    const gotas = el(s, "g", {});
    const salM = medidor(H, s, {
        x: 212,
        y: 96,
        w: 12,
        h: 80,
        a: SA,
        b: SB,
        vertical: true
    });
    letrero(H, s, "salt", 218, 192);
    const aguaM = medidor(H, s, {
        x: 262,
        y: 96,
        w: 12,
        h: 80,
        a: 0,
        b: .2,
        vertical: true,
        rojo: .5
    });
    letrero(H, s, "wet", 268, 192);
    H.ayuda("Rinse the pickled greens (tap the tap) to take out some salt, then hold to squeeze the water out · salt in the green, water down low");
    let sal = .95, agua = 0, ap = false, prev = null;
    Object.assign(H.g, {
        tipo: "xuecai",
        bot: () => sal > (SA + SB) / 2 + .03 ? {
            t: "tap",
            p: [ 250, 40 ]
        } : agua > .08 ? {
            t: "hold",
            p: [ 150, 112 ],
            ms: agua / VEXP * 1e3
        } : {
            t: "boton"
        }
    });
    tocar(s, H, p => {
        if (p[0] > 224 && p[1] < 70) {
            sal = Math.max(0, sal - .14);
            agua = Math.min(1, agua + .35);
            H.sonar("tocar");
            for (let k = 0; k < 6; k++) {
                const g = el(gotas, "rect", {
                    x: 262,
                    y: 64 + k * 8,
                    width: 3,
                    height: 6,
                    fill: "rgb(150,200,240)"
                });
                setTimeout(() => g.remove(), 260);
            }
            return;
        }
        if (Math.abs(p[0] - 150) < 50 && Math.abs(p[1] - 112) < 34) ap = true;
    });
    soltar(s, () => {
        ap = false;
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        if (ap && agua > 0) {
            agua = Math.max(0, agua - VEXP * dt);
            if (Math.random() < .4) {
                const g = el(gotas, "rect", {
                    x: 130 + Math.random() * 40,
                    y: 140,
                    width: 2.5,
                    height: 6,
                    fill: "rgb(150,200,240)"
                });
                setTimeout(() => g.remove(), 200);
            }
        }
        mano.setAttribute("opacity", ap ? 1 : 0);
        verde.setAttribute("ry", (ap ? 20 : 26) + agua * 4);
        verde.setAttribute("fill", mezcla("rgb(110,140,60)", "rgb(140,180,90)", 1 - sal));
        salM.poner(sal);
        aguaM.poner(agua);
    });
    H.boton("Done ✓", () => H.fin((H.notaDe(sal - (SA + SB) / 2, (SB - SA) / 2, .3) + H.notaDe(agua, H.ancho(.15, .3), .5)) / 2));
}

function frijoles(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const CX = 150, CY = 108, R = 80, N = 10, VIDA = 2.4 / H.rapido(.35);
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: R + 6,
        fill: OLLA,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: R - 2,
        fill: "rgb(120,60,46)"
    });
    for (let i = 0; i < 40; i++) el(s, "ellipse", {
        cx: CX + Math.cos(i * 2.4) * (i * 1.9),
        cy: CY + Math.sin(i * 2.4) * (i * 1.9),
        rx: 4,
        ry: 2.5,
        fill: "rgb(160,90,66)",
        transform: `rotate(${i * 37} ${CX + Math.cos(i * 2.4) * (i * 1.9)} ${CY + Math.sin(i * 2.4) * (i * 1.9)})`
    });
    const puntos = el(s, "g", {});
    const cuchara = el(s, "ellipse", {
        cx: 0,
        cy: 0,
        rx: 14,
        ry: 9,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 2,
        opacity: 0
    });
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("The beans start sticking where the bottom gets too hot (red glow) · stir over each spot before it burns");
    let pos = null, hechos = 0, quemados = 0, prev = null, sig = .6, t0 = null, salieron = 0;
    const activos = [];
    Object.assign(H.g, {
        tipo: "frijoles",
        bot: () => {
            const a = activos[0];
            return a ? {
                t: "frotar",
                p: [ a.x, a.y ],
                amp: 8,
                n: 2
            } : {
                t: "wait",
                ms: 40
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            pos = p;
            cuchara.setAttribute("opacity", 1);
        },
        mover: p => {
            pos = p;
            cuchara.setAttribute("cx", p[0].toFixed(1));
            cuchara.setAttribute("cy", p[1].toFixed(1));
        },
        arriba: () => {
            pos = null;
            cuchara.setAttribute("opacity", 0);
        }
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        if (t0 === null) t0 = t;
        sig -= dt;
        if (sig <= 0 && salieron < N) {
            salieron++;
            sig = .75 / H.rapido(.3);
            const a = salieron * 2.39, r = 20 + salieron * 23 % 50;
            const x = CX + r * Math.cos(a), y = CY + r * Math.sin(a);
            activos.push({
                x: x,
                y: y,
                v: 0,
                rev: 0,
                e: el(puntos, "circle", {
                    cx: x,
                    cy: y,
                    r: 12,
                    fill: "rgb(230,90,60)",
                    opacity: .2
                })
            });
        }
        for (const a of activos.slice()) {
            a.v += dt / VIDA;
            if (pos && Math.hypot(pos[0] - a.x, pos[1] - a.y) < 16) a.rev += dt;
            a.e.setAttribute("opacity", (.2 + .7 * a.v).toFixed(2));
            if (a.rev >= .25) {
                activos.splice(activos.indexOf(a), 1);
                a.e.remove();
                hechos++;
                H.sonar("tocar");
            } else if (a.v >= 1) {
                activos.splice(activos.indexOf(a), 1);
                a.e.setAttribute("fill", "rgb(40,24,20)");
                a.e.setAttribute("opacity", .9);
                quemados++;
                H.sonar("no");
            }
        }
        cuenta.textContent = `${hechos} / ${N}`;
        if (salieron >= N && !activos.length) {
            salieron = 99;
            H.fin(Math.max(1, 3 - quemados * .5));
        }
    });
}

function tajadas(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 4, ANG = -55 * Math.PI / 180, X0 = 70, X1 = 240, Y = 104;
    el(s, "rect", {
        x: 30,
        y: 60,
        width: 240,
        height: 90,
        rx: 6,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "path", {
        d: `M${X0 - 14} ${Y + 6} Q${(X0 + X1) / 2} ${Y - 34} ${X1 + 14} ${Y + 6} Q${(X0 + X1) / 2} ${Y + 6} ${X0 - 14} ${Y + 6} Z`,
        fill: "rgb(240,190,90)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(s, "path", {
        d: `M${X0 - 6} ${Y} Q${(X0 + X1) / 2} ${Y - 24} ${X1 + 6} ${Y}`,
        fill: "none",
        stroke: "rgb(60,40,30)",
        "stroke-width": 2,
        "stroke-dasharray": "2 8"
    });
    const guias = [];
    for (let i = 1; i <= N; i++) {
        const cx = X0 + (X1 - X0) * i / (N + 1);
        guias.push({
            cx: cx,
            e: el(s, "line", {
                x1: cx - 22 * Math.cos(ANG),
                y1: Y - 10 - 22 * Math.sin(ANG),
                x2: cx + 22 * Math.cos(ANG),
                y2: Y - 10 + 22 * Math.sin(ANG),
                stroke: VERDE_O,
                "stroke-width": 2,
                "stroke-dasharray": "3 3"
            }),
            hecho: false
        });
    }
    const cortesG = el(s, "g", {});
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("Cut long diagonal slices: swipe along each dashed line, at the same angle");
    let ini = null;
    const notas = [];
    Object.assign(H.g, {
        tipo: "tajadas",
        bot: () => {
            const g = guias.find(q => !q.hecho);
            return g ? {
                t: "camino",
                ps: [ [ g.cx - 26 * Math.cos(ANG), Y - 10 - 26 * Math.sin(ANG) ], [ g.cx, Y - 10 ], [ g.cx + 26 * Math.cos(ANG), Y - 10 + 26 * Math.sin(ANG) ] ]
            } : {
                t: "wait",
                ms: 100
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            ini = p;
        },
        arriba: p => {
            if (!ini) return;
            const a = ini;
            ini = null;
            const L = Math.hypot(p[0] - a[0], p[1] - a[1]);
            if (L < 30) return;
            const cx = (p[0] + a[0]) / 2;
            const g = guias.filter(q => !q.hecho).sort((u, v) => Math.abs(u.cx - cx) - Math.abs(v.cx - cx))[0];
            if (!g || Math.abs(g.cx - cx) > 20) return H.sonar("no");
            let an = Math.atan2(p[1] - a[1], p[0] - a[0]);
            let dA = Math.abs(an - ANG);
            dA = Math.min(dA, Math.abs(dA - Math.PI), Math.abs(dA + Math.PI));
            notas.push((H.notaDe(dA * 57.3, H.ancho(8, .35), 30) + H.notaDe(g.cx - cx, H.ancho(6, .35), 20)) / 2);
            g.hecho = true;
            g.e.setAttribute("opacity", 0);
            el(cortesG, "line", {
                x1: a[0],
                y1: a[1],
                x2: p[0],
                y2: p[1],
                stroke: TINTA,
                "stroke-width": 2.5
            });
            H.sonar("tocar");
            cuenta.textContent = `${notas.length} / ${N}`;
            if (notas.length >= N) H.fin(H.promedio(notas));
        }
    });
}

function huevoFrito(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const CX = 150, CY = 106;
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: 86,
        fill: SARTEN,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: 78,
        fill: ACEITE,
        opacity: .5
    });
    const borde = el(s, "circle", {
        cx: CX,
        cy: CY,
        r: 58,
        fill: "rgb(250,240,220)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const zonas = [ [ -30, -22 ], [ 28, -24 ], [ 32, 22 ], [ -28, 26 ] ].map(([dx, dy]) => ({
        x: CX + dx,
        y: CY + dy,
        v: 0,
        e: el(s, "circle", {
            cx: CX + dx,
            cy: CY + dy,
            r: 20,
            fill: "rgb(220,226,214)",
            opacity: .85
        })
    }));
    const yema = el(s, "circle", {
        cx: CX,
        cy: CY,
        r: 16,
        fill: "rgb(250,180,30)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const velo = el(s, "circle", {
        cx: CX,
        cy: CY,
        r: 16,
        fill: "rgb(255,250,236)",
        opacity: 0
    });
    const cuchara = el(s, "ellipse", {
        cx: 0,
        cy: 0,
        rx: 10,
        ry: 6,
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 1.5,
        opacity: 0
    });
    H.ayuda("Spoon hot oil over the raw (grey) parts of the white until they set · not on the yolk! · take it out before the edges burn");
    let pos = null, prev = null, t0 = null, nublada = 0, tiempo = 0;
    Object.assign(H.g, {
        tipo: "huevo_frito",
        bot: () => {
            const z = zonas.find(q => q.v < 1);
            return z ? {
                t: "hold",
                p: [ z.x + (z.x - CX) * .15, z.y + (z.y - CY) * .15 ],
                ms: (1 - z.v) / 1.6 * 1e3 + 60
            } : {
                t: "boton"
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            pos = p;
            cuchara.setAttribute("opacity", 1);
        },
        mover: p => {
            pos = p;
        },
        arriba: () => {
            pos = null;
            cuchara.setAttribute("opacity", 0);
        }
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        tiempo += dt;
        const quema = clamp((tiempo - 6 / H.rapido(.3)) / 4, 0, 1);
        borde.setAttribute("stroke", quema > 0 ? mezcla("rgb(210,150,60)", "rgb(60,34,20)", quema) : TINTA);
        borde.setAttribute("stroke-width", (2 + quema * 6).toFixed(1));
        if (!pos) return;
        cuchara.setAttribute("cx", pos[0].toFixed(1));
        cuchara.setAttribute("cy", pos[1].toFixed(1));
        if (Math.hypot(pos[0] - CX, pos[1] - CY) < 18) {
            nublada += dt;
            velo.setAttribute("opacity", Math.min(.8, nublada * 1.5).toFixed(2));
            return;
        }
        for (const z of zonas) if (Math.hypot(pos[0] - z.x, pos[1] - z.y) < 22) {
            z.v = Math.min(1, z.v + dt * 1.6);
            z.e.setAttribute("opacity", (.85 * (1 - z.v)).toFixed(2));
        }
    });
    H.boton("Take it out ✓", () => {
        const crudo = zonas.reduce((a, z) => a + (1 - z.v), 0) / 4;
        const quema = clamp((tiempo - 6 / H.rapido(.3)) / 4, 0, 1);
        H.fin(Math.max(1, H.notaDe(crudo, .06, .5) - nublada * 1.2 - quema * 1.5));
    });
}

export const GESTOS_V115C = {
    escaldar_masa: {
        nombre: "HOT WATER",
        texto: () => "Hot water in splashes, stir into flakes",
        crear: escaldarMasa
    },
    boca_tigre: {
        nombre: "TIGER'S MOUTH",
        texto: () => "Bean inside, close the dough around it",
        crear: bocaTigre
    },
    rebozar: {
        nombre: "SESAME COAT",
        texto: () => "Roll it through the sesame seeds",
        crear: rebozarSesamo
    },
    escurrir_aceite: {
        nombre: "DRIP DRY",
        texto: () => "Hold still until the oil stops dripping",
        crear: escurrir
    },
    azucar: {
        nombre: "ROCK SUGAR",
        texto: () => "Crack the rock sugar into small chunks",
        crear: azucarRoca
    },
    colar: {
        nombre: "STRAIN",
        texto: () => "Tilt the pot and strain it, slowly",
        crear: colar
    },
    hielo: {
        nombre: "ICE",
        texto: () => "Ice cubes, right up to the line",
        crear: hieloJarra
    },
    remojar_hoja: {
        nombre: "SOFTEN",
        texto: () => "Soak the dry lotus leaf until soft",
        crear: remojarHoja
    },
    capas: {
        nombre: "LAYERS",
        texto: () => "Rice, chicken, mushroom, sausage, rice",
        crear: capas
    },
    abrir_hoja: {
        nombre: "UNWRAP",
        texto: () => "Snip a cross and open the leaf",
        crear: abrirHoja
    },
    molino: {
        nombre: "STONE MILL",
        texto: () => "Grind the soybeans in the stone mill",
        crear: molerSoya
    },
    prensar_bolsa: {
        nombre: "PRESS BAG",
        texto: () => "Press the soy milk out of the cloth bag",
        crear: prensarBolsa
    },
    cuajar: {
        nombre: "SET",
        texto: () => "Pour from high in one go, then let it set",
        crear: cuajar
    },
    rebanar: {
        nombre: "THIN SLICES",
        texto: () => "Slice the pork paper-thin",
        crear: rebanarFino
    },
    bambu: {
        nombre: "BAMBOO",
        texto: () => "Peel the bamboo shoot",
        crear: pelarBambu
    },
    xuecai: {
        nombre: "PICKLES",
        texto: () => "Rinse and squeeze the pickled greens",
        crear: xuecai
    },
    frijoles: {
        nombre: "BEANS",
        texto: () => "Stir the beans before they stick",
        crear: frijoles
    },
    tajadas: {
        nombre: "PLANTAIN",
        texto: () => "Long diagonal plantain slices",
        crear: tajadas
    },
    huevo_frito: {
        nombre: "FRIED EGG",
        texto: () => "Baste the egg, keep the yolk runny",
        crear: huevoFrito
    }
};