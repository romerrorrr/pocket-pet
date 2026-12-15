import { arrastrar, letrero, medidor, mezcla, clamp, lerp, VERDE, VERDE_O, ROJO, PAPEL, MADERA, MADERA_O, METAL, OLLA } from "./gestos.js";

export const reloj = () => {
    let prev = null;
    return t => {
        const d = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        return d;
    };
};

export const tocar = (s, H, fn) => s.addEventListener("pointerdown", e => {
    e.preventDefault();
    if (H.vivo()) fn(H.aSvg(e), e);
});

export const soltar = (s, fn) => {
    s.addEventListener("pointerup", fn);
    s.addEventListener("pointercancel", fn);
};

const MAIZ = "rgb(250,222,130)", MAIZ_O = "rgb(226,186,90)", ACEITE = "rgb(236,196,90)", SARTEN = "rgb(70,66,72)";

function mezclarMaiz(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const IDEAL = paso.agua || 5;
    el(s, "ellipse", {
        cx: 130,
        cy: 120,
        rx: 104,
        ry: 58,
        fill: "rgb(196,150,100)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "ellipse", {
        cx: 130,
        cy: 112,
        rx: 92,
        ry: 44,
        fill: "rgb(222,186,140)"
    });
    const masa = el(s, "ellipse", {
        cx: 130,
        cy: 110,
        rx: 52,
        ry: 26,
        fill: "rgb(252,240,190)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const granos = el(s, "g", {});
    for (let i = 0; i < 26; i++) el(granos, "rect", {
        x: 86 + i * 37 % 88,
        y: 94 + i * 23 % 30,
        width: 3,
        height: 2,
        fill: "rgb(236,210,120)"
    });
    const grietas = el(s, "g", {});
    const brillo = el(s, "g", {});
    const mojado = el(s, "ellipse", {
        cx: 130,
        cy: 106,
        rx: 0,
        ry: 0,
        fill: "rgb(214,200,150)"
    });
    const jarra = el(s, "g", {
        transform: "translate(262 50)"
    });
    el(jarra, "path", {
        d: "M-18 -26 H16 L12 22 H-14 Z",
        fill: "rgb(220,236,246)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(jarra, "rect", {
        x: -14,
        y: -6,
        width: 25,
        height: 26,
        fill: "rgb(150,200,240)"
    });
    el(jarra, "path", {
        d: "M16 -18 q12 4 4 22",
        fill: "none",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    letrero(H, s, "tap the jug →", 236, 26, "end");
    const chorro = el(s, "path", {
        d: "",
        fill: "none",
        stroke: "rgb(150,200,240)",
        "stroke-width": 5,
        "stroke-linecap": "round"
    });
    H.ayuda("Add water a splash at a time and knead (rub the dough) · cracks = it needs more water, shiny and sticky = too much · tap Done when it's smooth");
    let agua = 0, mezclado = 1, ult = null, dir = 0;
    const pintar = () => {
        grietas.innerHTML = "";
        brillo.innerHTML = "";
        const k = clamp(mezclado, 0, 1);
        const falta = Math.max(0, IDEAL - agua);
        const sobra = Math.max(0, agua - IDEAL);
        granos.setAttribute("opacity", (clamp(1 - agua / IDEAL, 0, 1) * .9 + .1 * (1 - k)).toFixed(2));
        masa.setAttribute("fill", mezcla("rgb(252,240,190)", sobra ? "rgb(246,218,120)" : MAIZ, clamp(agua / IDEAL, 0, 1) * k));
        mojado.setAttribute("rx", ((1 - k) * 26).toFixed(1));
        mojado.setAttribute("ry", ((1 - k) * 10).toFixed(1));
        if (k > .6) {
            for (let i = 0; i < Math.round(falta * 2.2); i++) {
                const a = i * 1.3, x = 130 + Math.cos(a) * 44, y = 110 + Math.sin(a) * 20;
                el(grietas, "path", {
                    d: `M${x.toFixed(1)} ${y.toFixed(1)} l${(-Math.cos(a) * 10).toFixed(1)} ${(-Math.sin(a) * 6).toFixed(1)} l3 -4`,
                    fill: "none",
                    stroke: "rgb(170,130,60)",
                    "stroke-width": 2
                });
            }
            for (let i = 0; i < Math.round(sobra * 3); i++) el(brillo, "ellipse", {
                cx: 110 + i * 14,
                cy: 100 + i % 2 * 8,
                rx: 5,
                ry: 2.5,
                fill: "rgb(255,250,226)"
            });
        }
    };
    pintar();
    Object.assign(H.g, {
        tipo: "mezclar_maiz",
        bot: () => mezclado < 1 ? {
            t: "frotar",
            p: [ 130, 110 ]
        } : agua < IDEAL ? {
            t: "tap",
            p: [ 262, 50 ]
        } : {
            t: "boton"
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            if (p[0] > 236 && p[1] < 96) {
                agua++;
                mezclado = 0;
                ult = null;
                H.sonar("tocar");
                chorro.setAttribute("d", "M246 56 Q200 60 150 100");
                setTimeout(() => chorro.setAttribute("d", ""), 260);
                pintar();
                return;
            }
            ult = p;
        },
        mover: p => {
            if (!ult) return;
            if (Math.abs(p[0] - 130) > 70 || Math.abs(p[1] - 110) > 40) return;
            const d = Math.sign(p[0] - ult[0]);
            if (Math.abs(p[0] - ult[0]) > 6) {
                if (d !== dir) {
                    dir = d;
                    mezclado = Math.min(1, mezclado + .17);
                    masa.setAttribute("rx", (52 + (dir > 0 ? 3 : -2)).toFixed(0));
                    pintar();
                }
                ult = p;
            }
        },
        arriba: () => {
            ult = null;
        }
    });
    H.boton("Done ✓", () => H.fin(mezclado < .8 ? 1.4 : H.notaDe(agua - IDEAL, .5, 2.5)));
}

function aplanar(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const BASE = 168, H0 = 54, OBJ = 14, TOL = H.ancho(2.2, .35);
    const V = 26 * H.rapido(.3);
    el(s, "rect", {
        x: 20,
        y: BASE,
        width: 260,
        height: 20,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "line", {
        x1: 50,
        y1: BASE - 1,
        x2: 250,
        y2: BASE - 1,
        stroke: "rgb(220,236,246)",
        "stroke-width": 3
    });
    const bola = el(s, "ellipse", {
        cx: 150,
        cy: BASE - H0 / 2,
        rx: 30,
        ry: H0 / 2,
        fill: MAIZ,
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const plastico = el(s, "rect", {
        x: 70,
        y: 0,
        width: 160,
        height: 3,
        fill: "rgb(220,236,246)"
    });
    const plato = el(s, "g", {});
    el(plato, "path", {
        d: "M70 0 H230 L218 -12 H82 Z",
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(plato, "rect", {
        x: 128,
        y: -40,
        width: 44,
        height: 28,
        rx: 10,
        fill: "rgb(250,214,184)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    for (const y of [ BASE - OBJ - TOL, BASE - OBJ + TOL ]) el(s, "line", {
        x1: 254,
        y1: y,
        x2: 284,
        y2: y,
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "3 3"
    });
    letrero(H, s, "thick", 284, BASE - OBJ - TOL - 6, "end");
    H.ayuda("Hold to press the plate down slowly · let go when the arepa is as thick as the green marks (you can press a bit more, never less)");
    let h = H0, ap = false;
    const dt = reloj();
    Object.assign(H.g, {
        tipo: "aplanar",
        bot: () => h > OBJ + .4 ? {
            t: "hold",
            p: [ 150, 90 ],
            ms: (h - OBJ) / V * 1e3 - 40
        } : {
            t: "boton"
        }
    });
    tocar(s, H, () => {
        ap = true;
    });
    soltar(s, () => {
        ap = false;
    });
    H.bucle(t => {
        const d = dt(t);
        if (ap) h = Math.max(4, h - V * d);
        const w = 30 * Math.sqrt(H0 / h) * 1.05;
        bola.setAttribute("ry", (h / 2).toFixed(1));
        bola.setAttribute("cy", (BASE - h / 2).toFixed(1));
        bola.setAttribute("rx", Math.min(110, w).toFixed(1));
        const y = BASE - h - 3;
        plato.setAttribute("transform", `translate(0 ${y.toFixed(1)})`);
        plastico.setAttribute("y", (y + 1).toFixed(1));
        if (w > 90 && Math.random() < .2) bola.setAttribute("stroke-dasharray", "6 2");
    });
    H.boton("Done ✓", () => H.fin(H.notaDe(h - OBJ, TOL, 8)));
}

function banarAceite(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = paso.n || 5, OIL = 128;
    el(s, "path", {
        d: "M24 104 Q150 214 276 104 Z",
        fill: SARTEN,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "path", {
        d: `M40 ${OIL} Q150 196 260 ${OIL} Z`,
        fill: ACEITE,
        opacity: .9
    });
    const arepa = el(s, "g", {});
    const cuerpo = el(arepa, "ellipse", {
        cx: 0,
        cy: 0,
        rx: 44,
        ry: 7,
        fill: "rgb(236,190,100)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const brillo = el(arepa, "ellipse", {
        cx: -10,
        cy: -3,
        rx: 14,
        ry: 2,
        fill: "rgb(250,220,140)"
    });
    const salpica = el(s, "g", {});
    const cuchara = el(s, "g", {});
    el(cuchara, "rect", {
        x: 10,
        y: -60,
        width: 5,
        height: 58,
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 1.5,
        transform: "rotate(20)"
    });
    const taza = el(cuchara, "path", {
        d: "M-12 -4 Q0 12 12 -4 Z",
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 2
    });
    const carga = el(cuchara, "ellipse", {
        cx: 0,
        cy: -3,
        rx: 0,
        ry: 2,
        fill: ACEITE
    });
    const chorro = el(s, "path", {
        d: "",
        fill: "none",
        stroke: ACEITE,
        "stroke-width": 4,
        "stroke-linecap": "round"
    });
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("Scoop hot oil with the spoon (dip it) and pour it over the top of the arepa · it puffs up like a pillow");
    let llena = false, ax = 150, inflado = 0, buenos = 0, malos = 0, pos = [ 230, 60 ];
    const notas = [];
    Object.assign(H.g, {
        tipo: "banar",
        bot: () => llena ? {
            t: "drag",
            ps: [ pos, [ ax, 70 ] ],
            ms: 220,
            soltar: true
        } : {
            t: "drag",
            ps: [ [ ax + 60, 70 ], [ ax + 60, OIL + 22 ] ],
            ms: 200,
            soltar: true
        }
    });
    cuchara.setAttribute("transform", `translate(${pos[0]} ${pos[1]})`);
    arrastrar(s, H, {
        abajo: p => {
            pos = p;
        },
        mover: p => {
            pos = p;
            cuchara.setAttribute("transform", `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);
            if (!llena && p[1] > OIL + 8) {
                llena = true;
                carga.setAttribute("rx", 10);
                H.sonar("tocar");
            }
        },
        arriba: p => {
            if (!llena || p[1] > OIL) return;
            llena = false;
            carga.setAttribute("rx", 0);
            chorro.setAttribute("d", `M${p[0]} ${p[1] + 4} L${p[0]} ${OIL - 8 - inflado * 14}`);
            setTimeout(() => chorro.setAttribute("d", ""), 240);
            const err = Math.abs(p[0] - ax);
            if (err < 34) {
                buenos++;
                inflado = Math.min(1, buenos / N);
                notas.push(H.notaDe(err, H.ancho(16, .35), 20));
                H.sonar("hallazgo");
            } else {
                malos++;
                notas.push(1.5);
                for (let k = 0; k < 4; k++) {
                    const c = el(salpica, "circle", {
                        cx: p[0] + (k - 1.5) * 8,
                        cy: OIL - 6 - k % 2 * 6,
                        r: 2.5,
                        fill: ACEITE,
                        stroke: TINTA,
                        "stroke-width": 1
                    });
                    setTimeout(() => c.remove(), 400);
                }
                H.sonar("no");
            }
            cuenta.textContent = `${buenos} / ${N}`;
            if (buenos >= N) H.fin(H.promedio(notas));
        }
    });
    H.bucle(t => {
        ax = 150 + 26 * Math.sin(t / 1400);
        H.g.ax = ax;
        arepa.setAttribute("transform", `translate(${ax.toFixed(1)} ${(OIL - 2 - inflado * 6).toFixed(1)})`);
        cuerpo.setAttribute("ry", (7 + inflado * 13).toFixed(1));
        cuerpo.setAttribute("cy", (-inflado * 6).toFixed(1));
        brillo.setAttribute("cy", (-3 - inflado * 14).toFixed(1));
        if (!llena && Math.random() < .2) {
            const c = el(salpica, "circle", {
                cx: ax + (Math.random() - .5) * 80,
                cy: OIL + 2,
                r: 1.5,
                fill: "rgb(255,240,190)"
            });
            setTimeout(() => c.remove(), 200);
        }
    });
}

function ranura(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const CX = 150, CY = 106, R = 76;
    const A0 = Math.PI * 1.12, A1 = Math.PI * 1.88;
    const RA = R - 18, RB = R - 6, TOL = H.ancho(1, .3);
    el(s, "circle", {
        cx: CX + 3,
        cy: CY + 4,
        r: R + 2,
        fill: "rgba(60,40,30,0.2)"
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: R,
        fill: "rgb(236,184,94)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "circle", {
        cx: CX - 10,
        cy: CY - 12,
        r: R * .6,
        fill: "rgb(246,206,122)"
    });
    for (let i = 0; i < 18; i++) el(s, "rect", {
        x: CX + Math.cos(i * 2.1) * (i * 3.4),
        y: CY + Math.sin(i * 2.1) * (i * 3),
        width: 3,
        height: 3,
        fill: "rgb(200,140,60)"
    });
    const arco = (r, a, b) => `M${CX + r * Math.cos(a)} ${CY + r * Math.sin(a)} A${r} ${r} 0 0 1 ${CX + r * Math.cos(b)} ${CY + r * Math.sin(b)}`;
    el(s, "path", {
        d: arco((RA + RB) / 2, A0, A1),
        fill: "none",
        stroke: "rgba(120,190,110,0.5)",
        "stroke-width": (RB - RA) * TOL
    });
    for (const a of [ A0, A1 ]) el(s, "line", {
        x1: CX + (R - 22) * Math.cos(a),
        y1: CY + (R - 22) * Math.sin(a),
        x2: CX + (R + 6) * Math.cos(a),
        y2: CY + (R + 6) * Math.sin(a),
        stroke: ROJO,
        "stroke-width": 3
    });
    const corte = el(s, "path", {
        d: "",
        fill: "none",
        stroke: "rgb(120,70,30)",
        "stroke-width": 3
    });
    const rotos = el(s, "g", {});
    const cuchillo = el(s, "g", {
        opacity: 0
    });
    el(cuchillo, "path", {
        d: "M0 0 L-6 -30 L4 -30 Z",
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    el(cuchillo, "rect", {
        x: -5,
        y: -48,
        width: 10,
        height: 18,
        rx: 3,
        fill: MADERA_O,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    H.ayuda("Cut a pocket along the edge, from red mark to red mark, staying in the green band · too deep and it tears");
    let pts = null, bien = 0, total = 0, prog = A0;
    const ang = p => {
        let a = Math.atan2(p[1] - CY, p[0] - CX);
        if (a < 0) a += 2 * Math.PI;
        return a;
    };
    Object.assign(H.g, {
        tipo: "ranura",
        bot: () => ({
            t: "camino",
            ps: Array.from({
                length: 30
            }, (_, i) => {
                const a = A0 - .05 + (A1 - A0 + .1) * i / 29;
                return [ CX + (RA + RB) / 2 * Math.cos(a), CY + (RA + RB) / 2 * Math.sin(a) ];
            })
        })
    });
    arrastrar(s, H, {
        abajo: p => {
            if (Math.abs(ang(p) - A0) < .25 && Math.hypot(p[0] - CX, p[1] - CY) > RA - 14) {
                pts = [ p ];
                cuchillo.setAttribute("opacity", 1);
            }
        },
        mover: p => {
            if (!pts) return;
            cuchillo.setAttribute("transform", `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);
            const a = ang(p), r = Math.hypot(p[0] - CX, p[1] - CY);
            if (a > prog && a < A1 + .2) {
                const d = (Math.min(a, A1) - prog) * r;
                total += d;
                if (r >= RA - 3 && r <= RB + 3) bien += d; else if (r < RA - 3) el(rotos, "circle", {
                    cx: p[0],
                    cy: p[1],
                    r: 3,
                    fill: "rgb(120,70,30)"
                });
                prog = Math.max(prog, Math.min(a, A1));
            }
            pts.push(p);
            corte.setAttribute("d", pts.map((z, i) => `${i ? "L" : "M"}${z[0].toFixed(1)} ${z[1].toFixed(1)}`).join(" "));
            if (prog >= A1 - .03) {
                pts = null;
                cuchillo.setAttribute("opacity", 0);
                H.fin(H.notaDe(1 - bien / Math.max(1, total), .12, .5));
            }
        },
        arriba: () => {
            if (pts) {
                pts = null;
                cuchillo.setAttribute("opacity", 0);
            }
        }
    });
}

function sellar(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const SX = 150, SY = 96;
    el(s, "path", {
        d: "M10 150 Q150 30 290 150 Z",
        fill: "rgb(236,184,94)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "path", {
        d: "M40 146 Q150 60 260 146",
        fill: "none",
        stroke: "rgb(246,206,122)",
        "stroke-width": 8
    });
    el(s, "path", {
        d: `M${SX - 34} ${SY} Q${SX} ${SY + 8} ${SX + 34} ${SY}`,
        fill: "rgb(120,70,30)",
        stroke: TINTA,
        "stroke-width": 2
    });
    el(s, "ellipse", {
        cx: SX,
        cy: SY + 2,
        rx: 10,
        ry: 3,
        fill: "rgb(250,190,40)"
    });
    el(s, "ellipse", {
        cx: 252,
        cy: 178,
        rx: 30,
        ry: 10,
        fill: "rgb(196,150,100)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const parche = el(s, "ellipse", {
        cx: 252,
        cy: 168,
        rx: 16,
        ry: 10,
        fill: MAIZ,
        stroke: TINTA,
        "stroke-width": 2
    });
    const cuenta = letrero(H, s, "", 14, 24, "start");
    H.ayuda("Drag the bit of dough over the slit, then rub left and right to smooth it shut");
    let fase = 0, pos = [ 252, 168 ], nPos = 0, alisado = 0, ult = null, dir = 0;
    Object.assign(H.g, {
        tipo: "sellar",
        bot: () => fase === 0 ? {
            t: "drag",
            ps: [ [ 252, 168 ], [ SX, SY + 2 ] ],
            ms: 300,
            soltar: true
        } : {
            t: "frotar",
            p: [ SX, SY + 2 ]
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            ult = p;
            if (fase === 0 && Math.hypot(p[0] - pos[0], p[1] - pos[1]) > 24) ult = null;
        },
        mover: p => {
            if (!ult) return;
            if (fase === 0) {
                pos = p;
                parche.setAttribute("cx", p[0].toFixed(1));
                parche.setAttribute("cy", p[1].toFixed(1));
                return;
            }
            if (Math.abs(p[0] - SX) > 50 || Math.abs(p[1] - SY) > 26) return;
            const d = Math.sign(p[0] - ult[0]);
            if (Math.abs(p[0] - ult[0]) > 6) {
                if (d !== dir) {
                    dir = d;
                    alisado++;
                    parche.setAttribute("rx", (16 + alisado * 4.5).toFixed(1));
                    parche.setAttribute("ry", Math.max(4, 10 - alisado).toFixed(1));
                    parche.setAttribute("stroke-width", Math.max(0, 2 - alisado * .4).toFixed(1));
                    parche.setAttribute("fill", mezcla(MAIZ, "rgb(236,184,94)", alisado / 5));
                    cuenta.textContent = `${alisado} / 5`;
                    H.sonar("tocar");
                    if (alisado >= 5) H.fin((nPos + 3) / 2);
                }
                ult = p;
            }
        },
        arriba: p => {
            if (fase !== 0 || !ult) return;
            ult = null;
            const d = Math.hypot(p[0] - SX, p[1] - (SY + 2));
            if (d > 30) {
                H.sonar("no");
                return;
            }
            nPos = H.notaDe(d, H.ancho(5, .35), 20);
            fase = 1;
            H.sonar("tocar");
            H.ayuda("Now rub left and right over it to smooth it shut");
        }
    });
}

function gelatinaCaldo(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const X0 = 96, X1 = 204, Y0 = 62, Y1 = 150;
    el(s, "rect", {
        x: 40,
        y: 40,
        width: 220,
        height: 140,
        rx: 8,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 3
    });
    const bloque = el(s, "g", {});
    el(bloque, "rect", {
        x: X0,
        y: Y0,
        width: X1 - X0,
        height: Y1 - Y0,
        rx: 6,
        fill: "rgb(232,176,90)",
        stroke: TINTA,
        "stroke-width": 2.5,
        opacity: .95
    });
    el(bloque, "rect", {
        x: X0 + 8,
        y: Y0 + 6,
        width: 30,
        height: 8,
        rx: 3,
        fill: "rgb(250,220,150)"
    });
    const cortesG = el(bloque, "g", {});
    const GUIAS = [ {
        v: true,
        c: X0 + (X1 - X0) / 3
    }, {
        v: true,
        c: X0 + 2 * (X1 - X0) / 3
    }, {
        v: false,
        c: Y0 + (Y1 - Y0) / 3
    }, {
        v: false,
        c: Y0 + 2 * (Y1 - Y0) / 3
    } ];
    const marcas = GUIAS.map(g => el(s, "line", g.v ? {
        x1: g.c,
        y1: Y0 - 14,
        x2: g.c,
        y2: Y1 + 14,
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "4 4"
    } : {
        x1: X0 - 14,
        y1: g.c,
        x2: X1 + 14,
        y2: g.c,
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "4 4"
    }));
    const tiembla = letrero(H, s, "", 150, 30);
    const cuenta = letrero(H, s, "0 / 4", 14, 24, "start");
    H.ayuda("Swipe along each green line to cut the soup jelly into cubes · it wobbles after every cut: wait until it's still");
    let amp = 0, ini = null;
    const notas = [];
    const dt = reloj();
    Object.assign(H.g, {
        tipo: "gelatina",
        bot: () => {
            if (amp > .08) return {
                t: "wait",
                ms: 120
            };
            const g = GUIAS.find(q => !q.hecho);
            return g.v ? {
                t: "camino",
                ps: [ [ g.c, Y0 - 10 ], [ g.c, (Y0 + Y1) / 2 ], [ g.c, Y1 + 10 ] ]
            } : {
                t: "camino",
                ps: [ [ X0 - 10, g.c ], [ (X0 + X1) / 2, g.c ], [ X1 + 10, g.c ] ]
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            ini = p;
        },
        arriba: p => {
            if (!ini) return;
            const dx = p[0] - ini[0], dy = p[1] - ini[1];
            const v = Math.abs(dy) > Math.abs(dx);
            const largo = Math.max(Math.abs(dx), Math.abs(dy));
            const c = v ? (p[0] + ini[0]) / 2 : (p[1] + ini[1]) / 2;
            ini = null;
            if (largo < 50) return;
            const g = GUIAS.filter(q => !q.hecho && q.v === v).sort((a, b) => Math.abs(a.c - c) - Math.abs(b.c - c))[0];
            if (!g || Math.abs(g.c - c) > 16) return H.sonar("no");
            g.hecho = true;
            marcas[GUIAS.indexOf(g)].setAttribute("opacity", 0);
            const torcido = amp * 22;
            notas.push(Math.max(1, H.notaDe(Math.abs(c - g.c) + torcido, H.ancho(4, .35), 14)));
            el(cortesG, "path", g.v ? {
                d: `M${c} ${Y0} q${torcido.toFixed(1)} ${(Y1 - Y0) / 2} 0 ${Y1 - Y0}`,
                fill: "none",
                stroke: TINTA,
                "stroke-width": 1.8
            } : {
                d: `M${X0} ${c} q${(X1 - X0) / 2} ${torcido.toFixed(1)} ${X1 - X0} 0`,
                fill: "none",
                stroke: TINTA,
                "stroke-width": 1.8
            });
            amp = 1;
            H.sonar(torcido > 6 ? "no" : "tocar");
            cuenta.textContent = `${notas.length} / 4`;
            if (notas.length >= 4) H.fin(H.promedio(notas));
        }
    });
    H.bucle(t => {
        amp = Math.max(0, amp - dt(t) * .75 / H.rapido(.3));
        const k = Math.sin(t / 55) * amp * 6;
        bloque.setAttribute("transform", `translate(150 150) skewX(${k.toFixed(2)}) translate(-150 -150)`);
        tiembla.textContent = amp > .08 ? "wobbling…" : "";
    });
}

function acomodar(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 6, CX = 196, CY = 104, R = 74, RB = 15;
    el(s, "rect", {
        x: 14,
        y: 30,
        width: 76,
        height: 150,
        rx: 6,
        fill: "rgb(236,226,206)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(s, "rect", {
        x: CX + R - 2,
        y: CY - 7,
        width: 30,
        height: 14,
        rx: 6,
        fill: "rgb(60,56,60)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: R + 4,
        fill: SARTEN,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: R - 4,
        fill: "rgb(150,130,80)"
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: 46,
        fill: "none",
        stroke: "rgba(120,190,110,0.5)",
        "stroke-width": 1.5,
        "stroke-dasharray": "3 5"
    });
    const panes = [];
    for (let i = 0; i < N; i++) {
        const x = 34 + i % 2 * 36, y = 52 + Math.floor(i / 2) * 50;
        const g = el(s, "g", {
            transform: `translate(${x} ${y})`
        });
        el(g, "circle", {
            cx: 0,
            cy: 0,
            r: RB,
            fill: "rgb(250,244,228)",
            stroke: TINTA,
            "stroke-width": 2
        });
        const pl = el(g, "path", {
            d: "M0 -2 q5 -1 4 4 q-3 5 -8 1 q-4 -6 3 -10 q9 -3 11 6",
            fill: "none",
            stroke: "rgb(200,186,156)",
            "stroke-width": 1.8
        });
        const liso = el(g, "ellipse", {
            cx: -4,
            cy: -5,
            rx: 5,
            ry: 3,
            fill: "rgb(255,252,244)",
            opacity: 0
        });
        panes.push({
            x: x,
            y: y,
            x0: x,
            y0: y,
            g: g,
            pl: pl,
            liso: liso,
            abajo: false,
            puesto: false
        });
    }
    const cuenta = letrero(H, s, `0 / ${N}`, 290, 24, "end");
    H.ayuda("Tap a bun to turn it pleats-down, then drag it into the pan · a ring, not touching each other");
    let toma = null, t0 = 0;
    const notas = [];
    Object.assign(H.g, {
        tipo: "acomodar",
        bot: () => {
            const p = panes.find(q => !q.puesto);
            if (!p) return {
                t: "wait",
                ms: 100
            };
            if (!p.abajo) return {
                t: "tap",
                p: [ p.x, p.y ]
            };
            const i = panes.filter(q => q.puesto).length;
            const a = i * 2 * Math.PI / N;
            return {
                t: "drag",
                ps: [ [ p.x, p.y ], [ CX + 46 * Math.cos(a), CY + 46 * Math.sin(a) ] ],
                ms: 260,
                soltar: true
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            const q = panes.find(b => !b.puesto && Math.hypot(p[0] - b.x, p[1] - b.y) < RB + 4);
            if (q) {
                toma = q;
                t0 = H.ahora();
            }
        },
        mover: p => {
            if (toma && H.ahora() - t0 > 90) {
                toma.x = p[0];
                toma.y = p[1];
                toma.g.setAttribute("transform", `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);
            }
        },
        arriba: p => {
            if (!toma) return;
            const b = toma;
            toma = null;
            const movido = Math.hypot(b.x - b.x0, b.y - b.y0) > 10;
            if (!movido) {
                b.abajo = !b.abajo;
                b.pl.setAttribute("opacity", b.abajo ? 0 : 1);
                b.liso.setAttribute("opacity", b.abajo ? 1 : 0);
                b.x = b.x0;
                b.y = b.y0;
                b.g.setAttribute("transform", `translate(${b.x0} ${b.y0})`);
                H.sonar("tocar");
                return;
            }
            const dentro = Math.hypot(b.x - CX, b.y - CY) < R - RB - 2;
            if (!dentro) {
                b.x = b.x0;
                b.y = b.y0;
                b.g.setAttribute("transform", `translate(${b.x0} ${b.y0})`);
                H.sonar("no");
                return;
            }
            const cerca = Math.min(99, ...panes.filter(q => q.puesto).map(q => Math.hypot(q.x - b.x, q.y - b.y) - 2 * RB));
            let n = H.notaDe(Math.max(0, 4 - cerca), H.ancho(2, .35), 10);
            if (!b.abajo) n = Math.min(n, 1.6);
            notas.push(n);
            b.puesto = true;
            H.sonar(n >= 2.8 ? "hallazgo" : "no");
            cuenta.textContent = `${notas.length} / ${N}`;
            if (notas.length >= N) H.fin(H.promedio(notas));
        }
    });
}

function aguaBorde(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 6, CX = 150, CY = 104, R = 76, S = 12;
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: R + 4,
        fill: SARTEN,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: R - 4,
        fill: "rgb(150,130,80)"
    });
    const sectores = Array.from({
        length: S
    }, (_, i) => {
        const a0 = i * 2 * Math.PI / S, a1 = (i + 1) * 2 * Math.PI / S, r0 = 58, r1 = R - 4;
        const d = `M${CX + r0 * Math.cos(a0)} ${CY + r0 * Math.sin(a0)} L${CX + r1 * Math.cos(a0)} ${CY + r1 * Math.sin(a0)} A${r1} ${r1} 0 0 1 ${CX + r1 * Math.cos(a1)} ${CY + r1 * Math.sin(a1)} L${CX + r0 * Math.cos(a1)} ${CY + r0 * Math.sin(a1)} A${r0} ${r0} 0 0 0 ${CX + r0 * Math.cos(a0)} ${CY + r0 * Math.sin(a0)} Z`;
        return {
            e: el(s, "path", {
                d: d,
                fill: "rgb(170,210,240)",
                opacity: 0
            }),
            v: 0
        };
    });
    const panes = [];
    for (let i = 0; i < N; i++) {
        const a = i * 2 * Math.PI / N + .3, x = CX + 36 * Math.cos(a), y = CY + 36 * Math.sin(a);
        el(s, "circle", {
            cx: x,
            cy: y,
            r: 17,
            fill: "rgb(214,150,70)"
        });
        const c = el(s, "circle", {
            cx: x,
            cy: y,
            r: 14,
            fill: "rgb(250,244,228)",
            stroke: TINTA,
            "stroke-width": 2
        });
        panes.push({
            x: x,
            y: y,
            c: c,
            mojado: 0
        });
    }
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: 66,
        fill: "none",
        stroke: "rgba(120,190,110,0.6)",
        "stroke-width": 1.5,
        "stroke-dasharray": "3 5"
    });
    const jarra = el(s, "g", {
        opacity: 0
    });
    el(jarra, "path", {
        d: "M-10 -34 H14 L10 -8 H-6 Z",
        fill: "rgb(220,236,246)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const chorro = el(jarra, "line", {
        x1: -8,
        y1: -12,
        x2: 0,
        y2: 0,
        stroke: "rgb(150,200,240)",
        "stroke-width": 4,
        "stroke-linecap": "round"
    });
    const tapa = el(s, "g", {
        opacity: 0
    });
    el(tapa, "ellipse", {
        cx: CX,
        cy: CY,
        rx: R + 6,
        ry: R + 6,
        fill: "rgba(220,236,246,0.85)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(tapa, "rect", {
        x: CX - 12,
        y: CY - 6,
        width: 24,
        height: 12,
        rx: 5,
        fill: MADERA_O,
        stroke: TINTA,
        "stroke-width": 2
    });
    H.ayuda("Hold and pour the water all the way around the edge of the pan · not on the buns!");
    let ap = null, mojados = 0, fuera = 0;
    const dt = reloj();
    Object.assign(H.g, {
        tipo: "agua_borde",
        bot: () => ({
            t: "camino",
            ps: Array.from({
                length: 50
            }, (_, i) => [ CX + 66 * Math.cos(i * 2 * Math.PI / 46), CY + 66 * Math.sin(i * 2 * Math.PI / 46) ]),
            ms: 30
        })
    });
    arrastrar(s, H, {
        abajo: p => {
            ap = p;
            jarra.setAttribute("opacity", 1);
        },
        mover: p => {
            ap = p;
        },
        arriba: () => {
            ap = null;
            jarra.setAttribute("opacity", 0);
        }
    });
    let listo = false;
    H.bucle(t => {
        const d = dt(t);
        if (!ap || listo) return;
        jarra.setAttribute("transform", `translate(${ap[0].toFixed(1)} ${ap[1].toFixed(1)})`);
        const r = Math.hypot(ap[0] - CX, ap[1] - CY);
        const pan = panes.find(p => Math.hypot(ap[0] - p.x, ap[1] - p.y) < 15);
        if (pan) {
            pan.mojado += d;
            mojados += d;
            pan.c.setAttribute("fill", mezcla("rgb(250,244,228)", "rgb(200,200,196)", pan.mojado * 2));
        } else if (r >= 56 && r <= R) {
            let a = Math.atan2(ap[1] - CY, ap[0] - CX);
            if (a < 0) a += 2 * Math.PI;
            const sc = sectores[Math.floor(a / (2 * Math.PI) * S) % S];
            sc.v = Math.min(1, sc.v + d * 3.2 * H.rapido(.2));
            sc.e.setAttribute("opacity", (sc.v * .8).toFixed(2));
        } else fuera += d;
        if (sectores.every(q => q.v >= .95)) {
            listo = true;
            tapa.setAttribute("opacity", 1);
            H.sonar("hallazgo");
            setTimeout(() => H.fin(Math.max(1, 3 - mojados * 2.5 - fuera * .3)), 500);
        }
    });
}

function sesamoEncima(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 6, CX = 150, CY = 106;
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: 80,
        fill: SARTEN,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: 72,
        fill: "rgb(120,100,70)"
    });
    const panes = [];
    for (let i = 0; i < N; i++) {
        const a = i * 2 * Math.PI / N, x = CX + 46 * Math.cos(a), y = CY + 46 * Math.sin(a);
        el(s, "circle", {
            cx: x,
            cy: y,
            r: 18,
            fill: "rgb(250,240,214)",
            stroke: TINTA,
            "stroke-width": 2
        });
        const barra = el(s, "rect", {
            x: x - 10,
            y: y + 20,
            width: 0,
            height: 3,
            fill: VERDE_O
        });
        panes.push({
            x: x,
            y: y,
            v: 0,
            g: el(s, "g", {}),
            barra: barra
        });
    }
    const caen = el(s, "g", {});
    const salero = el(s, "g", {
        opacity: 0
    });
    el(salero, "rect", {
        x: -9,
        y: -40,
        width: 18,
        height: 26,
        rx: 4,
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 2
    });
    el(salero, "rect", {
        x: -9,
        y: -44,
        width: 18,
        height: 6,
        rx: 2,
        fill: ROJO,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const cuenta = letrero(H, s, "0 / 6", 14, 24, "start");
    H.ayuda("Hold the shaker over each bun until its little bar is full · what falls in the pan is wasted");
    let ap = null, perdido = 0;
    const dt = reloj();
    Object.assign(H.g, {
        tipo: "topping",
        bot: () => {
            const p = panes.find(q => q.v < 1);
            return p ? {
                t: "hold",
                p: [ p.x, p.y ],
                ms: 900 * (1 - p.v) / H.rapido(.2) + 30
            } : {
                t: "wait",
                ms: 100
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            ap = p;
            salero.setAttribute("opacity", 1);
        },
        mover: p => {
            ap = p;
        },
        arriba: () => {
            ap = null;
            salero.setAttribute("opacity", 0);
        }
    });
    let hecho = false;
    H.bucle(t => {
        const d = dt(t);
        if (!ap || hecho) return;
        salero.setAttribute("transform", `translate(${ap[0].toFixed(1)} ${(ap[1] + Math.sin(t / 40) * 2).toFixed(1)}) rotate(160)`);
        const p = panes.find(q => Math.hypot(ap[0] - q.x, ap[1] - q.y) < 18);
        if (Math.random() < .6) {
            const x = ap[0] + (Math.random() - .5) * 12, y = ap[1] + (Math.random() - .5) * 12;
            el(p ? p.g : caen, "rect", {
                x: x,
                y: y,
                width: 2.5,
                height: 1.6,
                fill: Math.random() < .3 ? "rgb(100,160,80)" : "rgb(252,244,222)"
            });
        }
        if (p) {
            p.v += d * 1.1 * H.rapido(.2);
            p.barra.setAttribute("width", (Math.min(1.4, p.v) * 14).toFixed(1));
            p.barra.setAttribute("fill", p.v > 1.35 ? ROJO : VERDE_O);
        } else perdido += d;
        const n = panes.filter(q => q.v >= .9).length;
        cuenta.textContent = `${n} / ${N}`;
        if (n >= N) {
            hecho = true;
            H.fin(Math.max(1, H.promedio(panes.map(q => H.notaDe(q.v - 1.1, .25, .6))) - perdido * .2));
        }
    });
}

function tronco(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 10, X0 = 40, X1 = 260, W = (X1 - X0) / N, Y = 104;
    el(s, "rect", {
        x: 20,
        y: 64,
        width: 260,
        height: 84,
        rx: 6,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 3
    });
    const t = [ 0, 0, .7, 1.7, 2.6, 2.6, 1.7, .7, 0, 0 ];
    const forma = el(s, "path", {
        d: "",
        fill: "rgb(250,244,228)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const linea = el(s, "path", {
        d: "",
        fill: "none",
        stroke: "rgb(232,222,200)",
        "stroke-width": 2
    });
    for (const x of [ X0, X1 ]) el(s, "line", {
        x1: x,
        y1: 70,
        x2: x,
        y2: 140,
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "3 4"
    });
    const manos = el(s, "g", {
        opacity: 0
    });
    for (const dx of [ -14, 14 ]) el(manos, "rect", {
        x: dx - 12,
        y: -12,
        width: 24,
        height: 20,
        rx: 8,
        fill: "rgb(250,214,184)",
        stroke: TINTA,
        "stroke-width": 2
    });
    H.ayuda("Roll the dough back and forth under your hands to stretch it into an even log, end to end (to the green lines)");
    const pintar = () => {
        const xs = t.map((_, i) => X0 + (i + .5) * W);
        const arriba = xs.map((x, i) => [ x, Y - Math.min(22, t[i] * 11) ]), abajo = xs.map((x, i) => [ x, Y + Math.min(22, t[i] * 11) ]).reverse();
        const pts = [ ...arriba, ...abajo ].filter((_, k) => true);
        forma.setAttribute("d", pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") + " Z");
        linea.setAttribute("d", arriba.filter((_, i) => t[i] > .2).map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${(p[1] + 5).toFixed(1)}`).join(" "));
    };
    pintar();
    let ult = null;
    Object.assign(H.g, {
        tipo: "tronco",
        t: t,
        bot: () => {
            let m = 0, g = -1;
            for (let i = 0; i < N - 1; i++) {
                const d = Math.abs(t[i] - t[i + 1]);
                if (d > g) {
                    g = d;
                    m = t[i] > t[i + 1] ? i : i + 1;
                }
            }
            return g < .08 ? {
                t: "boton"
            } : {
                t: "frotar",
                p: [ X0 + (m + .5) * W, Y ],
                amp: 6,
                n: 1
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
            manos.setAttribute("transform", `translate(${p[0].toFixed(1)} ${Y - 26})`);
            const dx = Math.abs(p[0] - ult[0]);
            const k = Math.min(1, dx * .08);
            const i = clamp(Math.floor((p[0] - X0) / W), 0, N - 1);
            for (const j of [ i - 1, i + 1 ]) {
                if (j < 0 || j >= N || t[i] <= t[j]) continue;
                const fl = k * (t[i] - t[j]) / 2;
                t[i] -= fl;
                t[j] += fl;
            }
            pintar();
            ult = p;
        },
        arriba: () => {
            ult = null;
            manos.setAttribute("opacity", 0);
        }
    });
    H.boton("Done ✓", () => {
        const media = t.reduce((a, b) => a + b, 0) / N;
        const desv = Math.sqrt(t.reduce((a, b) => a + (b - media) ** 2, 0) / N);
        H.fin(H.notaDe(desv, H.ancho(.16, .3), .5));
    });
}

function papelitos(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = paso.n || 5, CX = 192, CY = 104, R = 80, RP = 14, CRECE = 1.45;
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: R + 6,
        fill: "rgb(214,170,110)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: R - 2,
        fill: "rgb(196,150,90)"
    });
    for (let i = -4; i <= 4; i++) el(s, "line", {
        x1: CX - Math.sqrt(Math.max(0, (R - 4) ** 2 - (i * 16) ** 2)),
        y1: CY + i * 16,
        x2: CX + Math.sqrt(Math.max(0, (R - 4) ** 2 - (i * 16) ** 2)),
        y2: CY + i * 16,
        stroke: "rgb(176,130,76)",
        "stroke-width": 2
    });
    el(s, "rect", {
        x: 14,
        y: 28,
        width: 66,
        height: 156,
        rx: 6,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const piezas = [];
    for (let i = 0; i < N; i++) {
        const x = 47, y = 46 + i * 29;
        const g = el(s, "g", {
            transform: `translate(${x} ${y})`
        });
        const papel = el(g, "rect", {
            x: -RP - 3,
            y: -RP - 3,
            width: 2 * RP + 6,
            height: 2 * RP + 6,
            fill: "rgb(250,246,232)",
            stroke: "rgb(200,190,170)",
            "stroke-width": 1.2,
            opacity: 0
        });
        const masa = el(g, "rect", {
            x: -RP,
            y: -RP * .75,
            width: 2 * RP,
            height: RP * 1.5,
            rx: 6,
            fill: "rgb(250,248,240)",
            stroke: TINTA,
            "stroke-width": 2
        });
        const halo = el(g, "circle", {
            cx: 0,
            cy: 0,
            r: RP * CRECE,
            fill: "none",
            stroke: "rgba(120,190,110,0.7)",
            "stroke-width": 1.5,
            "stroke-dasharray": "3 3",
            opacity: 0
        });
        piezas.push({
            x: x,
            y: y,
            x0: x,
            y0: y,
            g: g,
            papel: papel,
            masa: masa,
            halo: halo,
            puesto: false
        });
    }
    const cuenta = letrero(H, s, `0 / ${N}`, 290, 24, "end");
    H.ayuda("Put each mantou on its paper in the steamer · they'll grow a lot while they rest (see the dotted ring) · leave room!");
    let toma = null;
    const SPOTS = Array.from({
        length: N
    }, (_, i) => i === N - 1 && N > 4 ? [ CX, CY ] : [ CX + 50 * Math.cos(i * 2 * Math.PI / (N - 1) - .3), CY + 50 * Math.sin(i * 2 * Math.PI / (N - 1) - .3) ]);
    Object.assign(H.g, {
        tipo: "papelitos",
        bot: () => {
            const i = piezas.findIndex(q => !q.puesto);
            return i < 0 ? {
                t: "wait",
                ms: 200
            } : {
                t: "drag",
                ps: [ [ piezas[i].x, piezas[i].y ], SPOTS[i] ],
                ms: 260,
                soltar: true
            };
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            const q = piezas.find(b => !b.puesto && Math.hypot(p[0] - b.x, p[1] - b.y) < RP + 6);
            if (q) {
                toma = q;
                q.halo.setAttribute("opacity", 1);
            }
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
            const b = toma;
            toma = null;
            if (Math.hypot(b.x - CX, b.y - CY) > R - RP) {
                b.x = b.x0;
                b.y = b.y0;
                b.g.setAttribute("transform", `translate(${b.x0} ${b.y0})`);
                b.halo.setAttribute("opacity", 0);
                H.sonar("no");
                return;
            }
            b.puesto = true;
            b.papel.setAttribute("opacity", 1);
            H.sonar("tocar");
            const n = piezas.filter(q => q.puesto).length;
            cuenta.textContent = `${n} / ${N}`;
            if (n < N) return;
            let k = 0;
            const crecer = () => {
                if (!H.vivo()) return;
                k = Math.min(1, k + .05);
                const e = 1 + (CRECE - 1) * k;
                for (const q of piezas) {
                    q.masa.setAttribute("transform", `scale(${e.toFixed(3)})`);
                    q.halo.setAttribute("opacity", 0);
                }
                if (k < 1) return requestAnimationFrame(crecer);
                const notas = piezas.map(q => {
                    const libre = Math.min(R - Math.hypot(q.x - CX, q.y - CY) - RP * CRECE, ...piezas.filter(o => o !== q).map(o => Math.hypot(o.x - q.x, o.y - q.y) - 2 * RP * CRECE));
                    if (libre < 0) el(s, "circle", {
                        cx: q.x,
                        cy: q.y,
                        r: 4,
                        fill: ROJO
                    });
                    return H.notaDe(Math.max(0, -libre), H.ancho(2, .35), 10);
                });
                setTimeout(() => H.fin(H.promedio(notas)), 500);
            };
            crecer();
        }
    });
}

function noAbrir(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const DUR = 5.5;
    el(s, "ellipse", {
        cx: 150,
        cy: 150,
        rx: 96,
        ry: 22,
        fill: "rgb(196,150,90)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "rect", {
        x: 54,
        y: 104,
        width: 192,
        height: 46,
        fill: "rgb(214,170,110)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const tapa = el(s, "g", {});
    el(tapa, "ellipse", {
        cx: 150,
        cy: 104,
        rx: 98,
        ry: 24,
        fill: "rgb(226,186,126)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(tapa, "path", {
        d: "M60 100 Q150 30 240 100",
        fill: "rgb(226,186,126)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(tapa, "rect", {
        x: 138,
        y: 54,
        width: 24,
        height: 10,
        rx: 4,
        fill: MADERA_O,
        stroke: TINTA,
        "stroke-width": 2
    });
    const vapor = el(s, "g", {});
    const barra = el(s, "rect", {
        x: 80,
        y: 180,
        width: 0,
        height: 8,
        fill: VERDE_O
    });
    el(s, "rect", {
        x: 80,
        y: 180,
        width: 140,
        height: 8,
        fill: "none",
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const aviso = letrero(H, s, "resting…", 150, 24);
    H.ayuda("The heat is off · let them rest with the lid on so they don't wrinkle · don't peek! · open it when the bar is full");
    let t0 = null, mirados = 0, listo = false;
    Object.assign(H.g, {
        tipo: "no_abrir",
        bot: () => listo ? {
            t: "boton"
        } : {
            t: "wait",
            ms: 200
        }
    });
    tocar(s, H, () => {
        if (listo) return;
        mirados++;
        H.sonar("no");
        aviso.textContent = mirados > 1 ? "they're wrinkling!" : "no peeking!";
        tapa.setAttribute("transform", "translate(0 -10)");
        setTimeout(() => tapa.setAttribute("transform", ""), 300);
    });
    H.bucle(t => {
        if (t0 === null) t0 = t;
        const k = clamp((t - t0) / 1e3 / DUR, 0, 1);
        barra.setAttribute("width", (140 * k).toFixed(1));
        tapa.setAttribute("transform", listo ? "" : `rotate(${(Math.sin(t / 90) * (k > .5 ? .8 : .3)).toFixed(2)} 150 100)`);
        if (Math.random() < .1 * (1 - k)) {
            const c = el(vapor, "circle", {
                cx: 70 + Math.random() * 160,
                cy: 92,
                r: 4,
                fill: "rgb(250,250,252)",
                opacity: .8
            });
            setTimeout(() => c.remove(), 500);
        }
        if (k >= 1 && !listo) {
            listo = true;
            aviso.textContent = "ready!";
            H.sonar("hallazgo");
            H.boton("Open the lid ✓", () => H.fin(Math.max(1, 3 - mirados * .8)));
        }
    });
}

function machete(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 3, P = 2200 / H.rapido(.25), TOL = H.ancho(10, .35);
    el(s, "rect", {
        x: 70,
        y: 156,
        width: 160,
        height: 26,
        rx: 4,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 3
    });
    const coco = el(s, "g", {});
    el(coco, "circle", {
        cx: 150,
        cy: 112,
        r: 44,
        fill: "rgb(120,80,50)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const pelos = el(coco, "g", {});
    for (let i = 0; i < 14; i++) el(pelos, "line", {
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 0,
        stroke: "rgb(150,104,66)",
        "stroke-width": 2
    });
    const seam = el(coco, "line", {
        x1: 0,
        y1: 70,
        x2: 0,
        y2: 154,
        stroke: "rgb(250,220,150)",
        "stroke-width": 3,
        "stroke-dasharray": "4 3"
    });
    const grietas = el(s, "g", {});
    const hoja = el(s, "g", {});
    el(hoja, "path", {
        d: "M150 66 L136 10 L170 10 Z",
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 2
    });
    el(hoja, "rect", {
        x: 140,
        y: -14,
        width: 20,
        height: 26,
        rx: 4,
        fill: MADERA_O,
        stroke: TINTA,
        "stroke-width": 2
    });
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("The coconut turns · tap to strike with the machete when its seam is right under the blade");
    let x = 0;
    const notas = [];
    Object.assign(H.g, {
        tipo: "machete",
        bot: () => Math.abs(x) < 2 && H.g.vis ? {
            t: "tap",
            p: [ 150, 112 ]
        } : {
            t: "wait",
            ms: 4
        }
    });
    tocar(s, H, () => {
        if (notas.length >= N) return;
        const n = H.g.vis ? H.notaDe(x, TOL, 30) : 1;
        notas.push(n);
        hoja.setAttribute("transform", "translate(0 18)");
        setTimeout(() => hoja.setAttribute("transform", ""), 140);
        const gx = 150 + (H.g.vis ? x : 30);
        el(grietas, "path", {
            d: `M${gx} 70 l-4 10 l6 8 l-3 10`,
            fill: "none",
            stroke: n >= 2.5 ? "rgb(250,240,214)" : TINTA,
            "stroke-width": 2
        });
        H.sonar(n >= 2.5 ? "tocar" : "no");
        cuenta.textContent = `${notas.length} / ${N}`;
        if (notas.length >= N) {
            el(s, "path", {
                d: "M150 68 L150 156",
                stroke: "rgb(250,250,246)",
                "stroke-width": 5
            });
            setTimeout(() => H.fin(H.promedio(notas)), 350);
        }
    });
    H.bucle(t => {
        const a = t / P * 2 * Math.PI;
        x = 40 * Math.sin(a);
        H.g.vis = Math.cos(a) > 0;
        seam.setAttribute("transform", `translate(${(150 + x).toFixed(1)} 0)`);
        seam.setAttribute("opacity", H.g.vis ? 1 : 0);
        [ ...pelos.children ].forEach((p, i) => {
            const b = a + i * .45, px = 150 + 40 * Math.sin(b), py = 80 + i * 17 % 64;
            p.setAttribute("x1", px.toFixed(1));
            p.setAttribute("y1", py);
            p.setAttribute("x2", (px + 5).toFixed(1));
            p.setAttribute("y2", py + 3);
            p.setAttribute("opacity", Math.cos(b) > 0 ? 1 : 0);
        });
    });
}

function trapo(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const CX = 150, CY = 74, VA = 2.2, VB = 5.2;
    el(s, "path", {
        d: "M104 120 H196 L188 186 H112 Z",
        fill: "rgba(220,236,246,0.9)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const leche = el(s, "rect", {
        x: 110,
        y: 184,
        width: 80,
        height: 0,
        fill: "rgb(250,250,244)"
    });
    el(s, "line", {
        x1: 104,
        y1: 132,
        x2: 196,
        y2: 132,
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "4 3"
    });
    const bulto = el(s, "g", {});
    const tela = el(bulto, "circle", {
        cx: 0,
        cy: 0,
        r: 30,
        fill: "rgb(246,240,226)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const pliegues = [ 0, 1, 2 ].map(() => el(bulto, "path", {
        d: "",
        fill: "none",
        stroke: "rgb(210,200,180)",
        "stroke-width": 2
    }));
    const gotas = el(s, "g", {});
    const med = medidor(H, s, {
        x: 236,
        y: 40,
        w: 12,
        h: 130,
        a: VA / 7,
        b: VB / 7,
        vertical: true,
        rojo: .2
    });
    H.ayuda("Twist the cloth: drag in circles around it at a steady pace · too fast and it rips, too slow and nothing comes out");
    let ult = null, giro = 0, v = 0, total = 0, rotura = 0, prev = null;
    const OBJ = 9 * Math.PI;
    Object.assign(H.g, {
        tipo: "trapo",
        bot: () => ({
            t: "girar",
            c: [ CX, CY ],
            r: 40,
            w: (VA + VB) / 2
        })
    });
    arrastrar(s, H, {
        abajo: p => {
            ult = Math.atan2(p[1] - CY, p[0] - CX);
        },
        mover: p => {
            if (ult === null) return;
            let a = Math.atan2(p[1] - CY, p[0] - CX), d = a - ult;
            while (d > Math.PI) d -= 2 * Math.PI;
            while (d < -Math.PI) d += 2 * Math.PI;
            ult = a;
            giro += Math.abs(d);
        },
        arriba: () => {
            ult = null;
        }
    });
    let gAnt = 0;
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        if (!dt) return;
        const dg = giro - gAnt;
        gAnt = giro;
        v = lerp(v, dg / dt, .2);
        med.poner(v / 7);
        bulto.setAttribute("transform", `translate(${CX} ${CY}) rotate(${(giro * 57.3).toFixed(0)}) scale(${(1 - .25 * total / OBJ).toFixed(3)})`);
        pliegues.forEach((p, i) => p.setAttribute("d", `M0 0 Q${10 + i * 6} ${-8 - i * 4} ${18 + i * 4} ${-22 + i * 8}`));
        if (v > VB * 1.2) {
            rotura += dt;
            tela.setAttribute("stroke-dasharray", "5 3");
        }
        if (v > VA * .6) {
            const k = v >= VA && v <= VB ? 1 : .35;
            total = Math.min(OBJ, total + dg * k);
            if (Math.random() < .5) {
                const c = el(gotas, "circle", {
                    cx: CX + (Math.random() - .5) * 10,
                    cy: 108,
                    r: 2,
                    fill: "rgb(250,250,244)"
                });
                setTimeout(() => c.remove(), 220);
            }
        }
        const h = 52 * total / OBJ;
        leche.setAttribute("y", (184 - h).toFixed(1));
        leche.setAttribute("height", h.toFixed(1));
        if (total >= OBJ) {
            total = OBJ + 1;
            H.fin(Math.max(1, 3 - rotura * 1.5));
        }
    });
}

function escarchar(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const S = 12, LIM = [ 76, 150 ], AZ = [ 224, 150 ];
    el(s, "ellipse", {
        cx: LIM[0],
        cy: LIM[1],
        rx: 50,
        ry: 16,
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(s, "ellipse", {
        cx: LIM[0],
        cy: LIM[1],
        rx: 38,
        ry: 10,
        fill: "rgb(200,230,140)"
    });
    el(s, "ellipse", {
        cx: AZ[0],
        cy: AZ[1],
        rx: 50,
        ry: 16,
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(s, "ellipse", {
        cx: AZ[0],
        cy: AZ[1],
        rx: 38,
        ry: 10,
        fill: "rgb(255,255,252)"
    });
    letrero(H, s, "lime", LIM[0], 186);
    letrero(H, s, "sugar", AZ[0], 186);
    const vaso = el(s, "g", {});
    el(vaso, "path", {
        d: "M-22 -60 H22 L26 0 H-26 Z",
        fill: "rgba(220,236,246,0.9)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const segs = Array.from({
        length: S
    }, (_, i) => el(vaso, "rect", {
        x: -26 + i * 52 / S,
        y: -2,
        width: 52 / S + .3,
        height: 5,
        fill: "rgb(255,255,252)",
        opacity: 0
    }));
    const humedo = el(vaso, "rect", {
        x: -26,
        y: -2,
        width: 52,
        height: 3,
        fill: "rgb(200,230,140)",
        opacity: 0
    });
    H.ayuda("Dip the rim in the lime, then in the sugar, and turn the glass (circles) until the whole rim is frosted");
    let pos = [ 150, 70 ], toma = false, mojado = false, ult = null, sinLimon = 0, rot = 0;
    const cov = new Array(S).fill(0);
    vaso.setAttribute("transform", `translate(${pos[0]} ${pos[1]})`);
    Object.assign(H.g, {
        tipo: "escarchar",
        bot: () => !mojado ? {
            t: "drag",
            ps: [ pos, [ LIM[0], LIM[1] - 4 ] ],
            ms: 300,
            soltar: true
        } : {
            t: "girar",
            c: AZ,
            r: 18,
            w: 6,
            desde: pos
        }
    });
    arrastrar(s, H, {
        abajo: p => {
            if (Math.hypot(p[0] - pos[0], p[1] - (pos[1] - 30)) < 44) {
                toma = true;
                ult = p;
            }
        },
        mover: p => {
            if (!toma) return;
            pos = [ p[0], p[1] ];
            if (Math.hypot(p[0] - LIM[0], p[1] - LIM[1]) < 30) {
                if (!mojado) H.sonar("tocar");
                mojado = true;
                humedo.setAttribute("opacity", 1);
            }
            if (Math.hypot(p[0] - AZ[0], p[1] - AZ[1]) < 32 && ult) {
                const d = Math.hypot(p[0] - ult[0], p[1] - ult[1]);
                rot += d * .08;
                if (mojado) {
                    const i = Math.floor(rot) % S;
                    cov[i] = 1;
                    segs[i].setAttribute("opacity", 1);
                } else sinLimon += d;
            }
            ult = p;
            vaso.setAttribute("transform", `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${(Math.sin(rot) * 4).toFixed(1)})`);
            if (cov.every(Boolean)) {
                toma = false;
                H.sonar("hallazgo");
                H.fin(Math.max(1, 3 - (sinLimon > 40 ? .6 : 0)));
            }
        },
        arriba: () => {
            toma = false;
            ult = null;
        }
    });
}

export const GESTOS_V115A = {
    mezclar_maiz: {
        nombre: "MIX",
        texto: () => "Add water little by little and knead until smooth",
        crear: mezclarMaiz
    },
    aplanar: {
        nombre: "FLATTEN",
        texto: () => "Press it flat with a plate",
        crear: aplanar
    },
    banar_arepa: {
        nombre: "OIL BATH",
        texto: () => "Baste it with hot oil until it puffs up",
        crear: banarAceite
    },
    ranura: {
        nombre: "SLIT",
        texto: () => "Cut a pocket along the edge",
        crear: ranura
    },
    sellar: {
        nombre: "PATCH",
        texto: () => "Seal the slit with a bit of dough",
        crear: sellar
    },
    gelatina_caldo: {
        nombre: "ASPIC",
        texto: () => "Cut the soup jelly into cubes",
        crear: gelatinaCaldo
    },
    acomodar: {
        nombre: "PLACE",
        texto: () => "Pleats down, in a ring, not touching",
        crear: acomodar
    },
    agua_borde: {
        nombre: "RIM WATER",
        texto: () => "Pour the water around the edge, then cover",
        crear: aguaBorde
    },
    topping: {
        nombre: "TOPPING",
        texto: () => "Sesame and scallions on every bun",
        crear: sesamoEncima
    },
    tronco: {
        nombre: "ROLL LOG",
        texto: () => "Roll the dough into an even log",
        crear: tronco
    },
    papelitos: {
        nombre: "STEAMER",
        texto: () => "Into the steamer, with room to grow",
        crear: papelitos
    },
    no_abrir: {
        nombre: "REST",
        texto: () => "Let them rest, lid on (don't peek!)",
        crear: noAbrir
    },
    machete: {
        nombre: "MACHETE",
        texto: () => "Crack the coconut on its seam",
        crear: machete
    },
    trapo: {
        nombre: "WRING",
        texto: () => "Twist the cloth to get the coconut milk",
        crear: trapo
    },
    escarchar: {
        nombre: "SUGAR RIM",
        texto: () => "Frost the rim with lime and sugar",
        crear: escarchar
    }
};