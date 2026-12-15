import { arrastrar, letrero, medidor, mezcla, clamp, lerp, VERDE, VERDE_O, ROJO, PAPEL, MADERA, MADERA_O, METAL, OLLA } from "./gestos.js";

const ACEITE = "rgb(236,196,90)";

const MASA_B = "rgb(250,244,228)";

const DORADO = "rgb(220,160,70)";

function giro(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = 6;
    const CX = 150, CY = 104, R = 74;
    const K = .3 * H.rapido(.3);
    el(s, "ellipse", {
        cx: CX + 4,
        cy: CY + 8,
        rx: R + 10,
        ry: R + 6,
        fill: "rgba(60,40,30,0.2)"
    });
    const llama = el(s, "g", {});
    const AH = 2.35;
    const hx = CX + (R - 22) * Math.cos(AH), hy = CY + (R - 22) * Math.sin(AH);
    for (let k = -2; k <= 2; k++) {
        const a = AH + k * .22;
        const fx = CX + (R + 6) * Math.cos(a), fy = CY + (R + 6) * Math.sin(a);
        el(llama, "path", {
            d: `M${(fx - 5).toFixed(1)} ${fy.toFixed(1)} q5 ${-12 + Math.abs(k) * 3} 10 0 Z`,
            fill: "rgb(250,150,50)",
            stroke: TINTA,
            "stroke-width": 1.2,
            transform: `rotate(${(a * 57.3 - 90).toFixed(0)} ${fx.toFixed(1)} ${fy.toFixed(1)}) rotate(180 ${fx.toFixed(1)} ${fy.toFixed(1)})`
        });
    }
    el(s, "rect", {
        x: CX + R - 4,
        y: CY - 7,
        width: 66,
        height: 14,
        rx: 6,
        fill: "rgb(60,56,60)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: R + 5,
        fill: "rgb(70,66,72)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: R - 2,
        fill: "rgb(96,92,98)"
    });
    const brasa = el(s, "circle", {
        cx: hx,
        cy: hy,
        r: 30,
        fill: "rgb(196,96,50)",
        opacity: .55
    });
    el(s, "circle", {
        cx: hx,
        cy: hy,
        r: 15,
        fill: "rgb(236,140,60)",
        opacity: .6
    });
    el(s, "ellipse", {
        cx: CX - 22,
        cy: CY - 30,
        rx: 26,
        ry: 8,
        fill: "rgba(255,255,255,0.12)",
        transform: `rotate(-30 ${CX - 22} ${CY - 30})`
    });
    const rueda = el(s, "g", {});
    const panes = [];
    for (let i = 0; i < N; i++) {
        const a = i * 2 * Math.PI / N;
        const g = el(rueda, "g", {});
        const halo = el(g, "circle", {
            cx: 0,
            cy: 0,
            r: 19,
            fill: "rgb(240,226,190)",
            stroke: TINTA,
            "stroke-width": 2
        });
        el(g, "circle", {
            cx: 0,
            cy: 0,
            r: 14,
            fill: MASA_B,
            stroke: TINTA,
            "stroke-width": 2
        });
        el(g, "path", {
            d: "M0 -2 q5 -1 4 4 q-3 5 -8 1 q-4 -6 3 -10 q9 -3 11 6",
            fill: "none",
            stroke: "rgb(214,200,170)",
            "stroke-width": 1.6
        });
        el(g, "circle", {
            cx: -6,
            cy: -6,
            r: 1.4,
            fill: "rgb(226,212,176)"
        });
        el(g, "circle", {
            cx: 7,
            cy: 5,
            r: 1.4,
            fill: "rgb(110,170,90)"
        });
        panes.push({
            a: a,
            g: g,
            halo: halo,
            d: 0
        });
    }
    const chispas = el(s, "g", {});
    const cuenta = letrero(H, s, "", 14, 24, "start");
    H.ayuda("Swirl the pan in circles so every bun passes over the flame · tap Done when they're all golden");
    let th = 0, ult = null, prev = null, quieto = 0;
    Object.assign(H.g, {
        tipo: "giro",
        panes: panes,
        cx: CX,
        cy: CY,
        th: 0
    });
    const color = d => d <= 1 ? mezcla("rgb(240,226,190)", "rgb(206,140,60)", d / .95) : mezcla("rgb(206,140,60)", "rgb(70,40,26)", (d - 1) / .45);
    arrastrar(s, H, {
        abajo: p => {
            ult = Math.atan2(p[1] - CY, p[0] - CX);
        },
        mover: p => {
            if (ult === null) return;
            const a = Math.atan2(p[1] - CY, p[0] - CX);
            let d = a - ult;
            while (d > Math.PI) d -= 2 * Math.PI;
            while (d < -Math.PI) d += 2 * Math.PI;
            if (Math.hypot(p[0] - CX, p[1] - CY) > 18) th += clamp(d, -.5, .5);
            ult = a;
        },
        arriba: () => {
            ult = null;
        }
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        H.g.th = th;
        rueda.setAttribute("transform", `translate(${CX} ${CY})`);
        brasa.setAttribute("r", (29 + 3 * Math.sin(t / 120)).toFixed(1));
        let listos = 0;
        for (const p of panes) {
            const ang = p.a + th;
            const x = (R - 30) * Math.cos(ang), y = (R - 30) * Math.sin(ang);
            let da = ang - AH;
            da = Math.atan2(Math.sin(da), Math.cos(da));
            const calor = Math.exp(-da * da / 1.2);
            p.d += K * calor * dt * clamp(t / 1800, .15, 1);
            p.g.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(ang * 57.3).toFixed(0)})`);
            p.halo.setAttribute("fill", color(p.d));
            if (p.d >= .78 && p.d <= 1.1) listos++;
        }
        cuenta.textContent = `${listos} / ${N} golden`;
        if (Math.random() < .25) {
            const c = el(chispas, "circle", {
                cx: hx + (Math.random() - .5) * 40,
                cy: hy + (Math.random() - .5) * 30,
                r: 1.5,
                fill: "rgb(255,240,200)"
            });
            setTimeout(() => c.remove(), 220);
        }
        quieto += dt;
    });
    H.boton("Done ✓", () => {
        const notas = panes.map(p => H.notaDe(p.d - .93, H.ancho(.2, .3), .35));
        H.fin(H.promedio(notas));
    });
}

function inclinar(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const X0 = 60, Y0 = 40, W = 180, HH = 120, CW = 9, CH = 6;
    const cw = W / CW, ch = HH / CH;
    const VOL = CW * CH * 1 + 4;
    const DUR = 13 / H.rapido(.25);
    const R = 17;
    let vol = VOL;
    el(s, "rect", {
        x: X0 - 10,
        y: Y0 - 10,
        width: W + 20,
        height: HH + 20,
        rx: 8,
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 3
    });
    const bandeja = el(s, "g", {});
    el(bandeja, "rect", {
        x: X0,
        y: Y0,
        width: W,
        height: HH,
        fill: "rgb(150,154,164)"
    });
    const celdas = [];
    for (let j = 0; j < CH; j++) for (let i = 0; i < CW; i++) celdas.push({
        i: i,
        j: j,
        t: 0,
        e: el(bandeja, "rect", {
            x: X0 + i * cw,
            y: Y0 + j * ch,
            width: cw + .5,
            height: ch + .5,
            fill: "rgb(250,250,246)",
            opacity: 0
        })
    });
    const gota = el(s, "ellipse", {
        cx: 150,
        cy: 100,
        rx: 22,
        ry: 16,
        fill: "rgb(252,252,248)",
        stroke: "rgb(214,214,208)",
        "stroke-width": 2
    });
    const flecha = el(s, "line", {
        x1: 150,
        y1: 100,
        x2: 150,
        y2: 100,
        stroke: VERDE_O,
        "stroke-width": 3,
        "stroke-linecap": "round",
        "stroke-dasharray": "4 4"
    });
    const med = medidor(H, s, {
        x: 70,
        y: 182,
        w: 130,
        h: 8,
        a: 0,
        b: 0
    });
    letrero(H, s, "steam", 208, 190, "start");
    H.ayuda("Press and point where the batter should run · cover every corner of the tray before the steam sets it");
    let pos = [ 150, 100 ], obj = null, prev = null, tiempo = 0;
    Object.assign(H.g, {
        tipo: "inclinar",
        celdas: celdas,
        x0: X0,
        y0: Y0,
        cw: cw,
        ch: ch,
        pos: pos
    });
    arrastrar(s, H, {
        abajo: p => {
            obj = p;
        },
        mover: p => {
            obj = p;
        },
        arriba: () => {
            obj = null;
        }
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        if (obj) {
            const dx = obj[0] - pos[0], dy = obj[1] - pos[1];
            const d = Math.hypot(dx, dy);
            const v = Math.min(d, 130 * dt);
            if (d > .5) {
                pos[0] += dx / d * v;
                pos[1] += dy / d * v;
            }
            pos[0] = clamp(pos[0], X0 + 10, X0 + W - 10);
            pos[1] = clamp(pos[1], Y0 + 8, Y0 + HH - 8);
            flecha.setAttribute("x1", pos[0]);
            flecha.setAttribute("y1", pos[1]);
            flecha.setAttribute("x2", obj[0]);
            flecha.setAttribute("y2", obj[1]);
        } else {
            flecha.setAttribute("x2", pos[0]);
            flecha.setAttribute("y2", pos[1]);
        }
        const tasa = 6 * dt;
        for (const c of celdas) {
            const cx = X0 + (c.i + .5) * cw, cy = Y0 + (c.j + .5) * ch;
            if (Math.abs(cx - pos[0]) < R && Math.abs(cy - pos[1]) < R && vol > 0 && c.t < 1) {
                const q = Math.min(tasa, vol, 1 - c.t);
                c.t += q;
                vol -= q;
                c.e.setAttribute("opacity", clamp(.3 + c.t * .6, 0, 1).toFixed(2));
            }
        }
        tiempo += dt;
        const k = vol / VOL;
        gota.setAttribute("cx", pos[0].toFixed(1));
        gota.setAttribute("cy", pos[1].toFixed(1));
        gota.setAttribute("rx", (8 + 16 * k).toFixed(1));
        gota.setAttribute("ry", (6 + 11 * k).toFixed(1));
        med.poner(1 - tiempo / DUR);
        H.g.vol = vol;
        if (vol >= 0 && (tiempo >= DUR || celdas.every(c => c.t >= .97))) {
            vol = -1;
            const ts = celdas.map(c => c.t);
            const media = ts.reduce((a, b) => a + b, 0) / ts.length;
            const desv = Math.sqrt(ts.reduce((a, b) => a + (b - media) ** 2, 0) / ts.length);
            const vacias = ts.filter(x => x < .9).length / ts.length;
            H.g.desv = desv;
            H.g.vacias = vacias;
            H.fin(H.notaDe(vacias, H.ancho(.035, .3), .3));
        }
    });
}

function rasparRollo(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const Y0 = 166, Y1 = 46, X0 = 70, X1 = 230;
    const VA = .055 * H.rapido(.2), VB = .11 * H.rapido(.2);
    el(s, "rect", {
        x: X0 - 12,
        y: Y1 - 12,
        width: X1 - X0 + 24,
        height: Y0 - Y1 + 24,
        rx: 6,
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 3
    });
    const lamina = el(s, "rect", {
        x: X0,
        y: Y1,
        width: X1 - X0,
        height: Y0 - Y1,
        fill: "rgb(248,248,242)"
    });
    for (let k = 0; k < 4; k++) el(s, "ellipse", {
        cx: X0 + 25 + k * 37,
        cy: Y0 - 14,
        rx: 9,
        ry: 5,
        fill: "rgb(246,160,140)",
        stroke: "rgb(220,120,110)",
        "stroke-width": 1.5
    });
    for (let k = 0; k < 6; k++) el(s, "rect", {
        x: X0 + 12 + k * 26,
        y: Y0 - 30,
        width: 3,
        height: 3,
        fill: "rgb(110,170,90)"
    });
    const rollo = el(s, "rect", {
        x: X0 - 2,
        y: Y0 - 8,
        width: X1 - X0 + 4,
        height: 10,
        rx: 5,
        fill: "rgb(242,240,232)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const esp = el(s, "g", {});
    el(esp, "rect", {
        x: X0 - 6,
        y: -4,
        width: X1 - X0 + 12,
        height: 6,
        rx: 2,
        fill: "rgb(200,204,214)",
        stroke: TINTA,
        "stroke-width": 2
    });
    el(esp, "rect", {
        x: 140,
        y: 2,
        width: 20,
        height: 18,
        rx: 4,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 2
    });
    const rotos = el(s, "g", {});
    const med = medidor(H, s, {
        x: 250,
        y: 40,
        w: 12,
        h: 130,
        a: .38,
        b: .72,
        vertical: true,
        rojo: .2
    });
    H.ayuda("Push the scraper up the sheet in one smooth stroke · keep the speed in the green so it rolls without tearing");
    let y = Y0 - 4, activo = false, ultT = 0, ultY = 0, v = 0;
    const lecturas = [];
    Object.assign(H.g, {
        tipo: "raspar",
        y0: Y0,
        y1: Y1,
        va: VA,
        vb: VB
    });
    const pinta = () => {
        esp.setAttribute("transform", `translate(0 ${y.toFixed(1)})`);
        const k = (Y0 - y) / (Y0 - Y1);
        lamina.setAttribute("height", Math.max(0, y - Y1).toFixed(1));
        rollo.setAttribute("y", (y - 6 - 8 * k).toFixed(1));
        rollo.setAttribute("height", (10 + 14 * k).toFixed(1));
    };
    pinta();
    arrastrar(s, H, {
        abajo: p => {
            if (Math.abs(p[1] - y) < 40) {
                activo = true;
                ultT = H.ahora();
                ultY = p[1];
            }
        },
        mover: p => {
            if (!activo) return;
            const ny = clamp(Math.min(y, p[1]), Y1, Y0);
            const t = H.ahora();
            const dt = Math.max(1, t - ultT);
            if (ny < y) {
                v = lerp(v, (y - ny) / dt, .35);
                const n = clamp((v - VA) / (VB - VA), -1, 2);
                med.poner(clamp(v / VB * .72, 0, 1));
                lecturas.push(H.notaDe(v - (VA + VB) / 2, (VB - VA) / 2, VB - VA));
                if (v > VB * 1.25 && Math.random() < .35) el(rotos, "path", {
                    d: `M${(X0 + 20 + Math.random() * 120).toFixed(0)} ${ny.toFixed(0)} l6 8 l-5 6`,
                    fill: "none",
                    stroke: TINTA,
                    "stroke-width": 1.5
                });
                y = ny;
                pinta();
            }
            ultT = t;
            ultY = p[1];
            if (y <= Y1 + 1) {
                activo = false;
                H.fin(lecturas.length ? H.promedio(lecturas) : 1);
            }
        },
        arriba: () => {
            activo = false;
        }
    });
}

function envolver(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const CX = 150, CY = 104, L = 70;
    const HOJA = "rgb(110,166,84)", HOJA_O = "rgb(84,140,70)";
    el(s, "polygon", {
        points: `${CX},${CY - L} ${CX + L},${CY} ${CX},${CY + L} ${CX - L},${CY}`,
        fill: HOJA,
        stroke: TINTA,
        "stroke-width": 3
    });
    for (const [x, y] of [ [ CX, CY - L ], [ CX + L, CY ], [ CX, CY + L ], [ CX - L, CY ] ]) el(s, "line", {
        x1: CX,
        y1: CY,
        x2: x,
        y2: y,
        stroke: HOJA_O,
        "stroke-width": 1.5
    });
    el(s, "ellipse", {
        cx: CX,
        cy: CY,
        rx: 30,
        ry: 22,
        fill: "rgb(248,242,222)",
        stroke: TINTA,
        "stroke-width": 2
    });
    for (const [dx, dy, c] of [ [ -10, -4, "rgb(170,100,60)" ], [ 8, 6, "rgb(196,70,60)" ], [ 12, -8, "rgb(170,100,60)" ], [ -4, 10, "rgb(230,190,120)" ] ]) el(s, "rect", {
        x: CX + dx,
        y: CY + dy,
        width: 5,
        height: 4,
        fill: c
    });
    const ORDEN = paso.orden || [ "abajo", "izq", "der", "arriba" ];
    const PUNTAS = {
        arriba: [ CX, CY - L ],
        der: [ CX + L, CY ],
        abajo: [ CX, CY + L ],
        izq: [ CX - L, CY ]
    };
    const capas = el(s, "g", {});
    const marcas = {};
    for (const k of Object.keys(PUNTAS)) {
        const [x, y] = PUNTAS[k];
        const g = el(s, "g", {});
        el(g, "circle", {
            cx: x,
            cy: y,
            r: 9,
            fill: "none",
            stroke: VERDE_O,
            "stroke-width": 2,
            "stroke-dasharray": "3 3"
        });
        const num = el(g, "text", {
            x: x + (k === "der" ? 16 : k === "izq" ? -16 : 0),
            y: y + (k === "abajo" ? 20 : k === "arriba" ? -12 : 4),
            "text-anchor": "middle",
            class: "cocina-cuenta"
        });
        num.textContent = String(ORDEN.indexOf(k) + 1);
        marcas[k] = g;
    }
    const arr = el(s, "polygon", {
        points: "",
        fill: HOJA,
        stroke: TINTA,
        "stroke-width": 2.5,
        opacity: 0
    });
    H.ayuda("Fold the lotus leaf: drag each corner to the middle, in the order shown (1 → 4)");
    let paso_ = 0, toma = null;
    const notas = [];
    Object.assign(H.g, {
        tipo: "envolver",
        orden: ORDEN,
        puntas: PUNTAS,
        cx: CX,
        cy: CY
    });
    const tri = (k, q) => {
        const [x, y] = PUNTAS[k];
        const dx = x - CX, dy = y - CY;
        const a = [ CX + dx * .5 - dy * .5, CY + dy * .5 + dx * .5 ], b = [ CX + dx * .5 + dy * .5, CY + dy * .5 - dx * .5 ];
        return `${a[0]},${a[1]} ${b[0]},${b[1]} ${q[0].toFixed(1)},${q[1].toFixed(1)}`;
    };
    arrastrar(s, H, {
        abajo: p => {
            const k = Object.keys(PUNTAS).find(k => !marcas[k].hecho && Math.hypot(p[0] - PUNTAS[k][0], p[1] - PUNTAS[k][1]) < 26);
            if (!k) return;
            toma = k;
            arr.setAttribute("opacity", 1);
            arr.setAttribute("points", tri(k, p));
        },
        mover: p => {
            if (toma) arr.setAttribute("points", tri(toma, p));
        },
        arriba: p => {
            if (!toma) return;
            const k = toma;
            toma = null;
            arr.setAttribute("opacity", 0);
            const d = Math.hypot(p[0] - CX, p[1] - CY);
            if (d > 40) {
                H.sonar("no");
                return;
            }
            const bienOrden = ORDEN[paso_] === k;
            notas.push(Math.min(bienOrden ? 3 : 1.6, H.notaDe(d, H.ancho(9, .35), 24)));
            marcas[k].hecho = true;
            marcas[k].setAttribute("opacity", 0);
            const fin = [ CX + (PUNTAS[k][0] - CX) * -.12, CY + (PUNTAS[k][1] - CY) * -.12 ];
            el(capas, "polygon", {
                points: tri(k, fin),
                fill: paso_ % 2 ? HOJA : "rgb(124,178,94)",
                stroke: TINTA,
                "stroke-width": 2.5
            });
            H.sonar(bienOrden ? "tocar" : "no");
            paso_++;
            H.g.n = paso_;
            if (paso_ >= 4) {
                el(capas, "rect", {
                    x: CX - 3,
                    y: CY - 40,
                    width: 6,
                    height: 80,
                    fill: "rgb(220,200,150)",
                    stroke: TINTA,
                    "stroke-width": 1.5
                });
                el(capas, "rect", {
                    x: CX - 40,
                    y: CY - 3,
                    width: 80,
                    height: 6,
                    fill: "rgb(220,200,150)",
                    stroke: TINTA,
                    "stroke-width": 1.5
                });
                H.fin(H.promedio(notas));
            }
        }
    });
}

function inflar(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const CX = 150, CY = 108;
    const R0 = 22, OBJ = 44, TOL = H.ancho(3.2, .35);
    el(s, "path", {
        d: "M40 70 Q150 210 260 70 Z",
        fill: "rgb(70,66,72)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "path", {
        d: "M58 84 Q150 186 242 84 Z",
        fill: ACEITE,
        opacity: .85
    });
    el(s, "circle", {
        cx: CX,
        cy: CY,
        r: OBJ,
        fill: "none",
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "5 5"
    });
    const burb = el(s, "g", {});
    const bola = el(s, "g", {});
    const cuerpo = el(bola, "ellipse", {
        cx: 0,
        cy: 0,
        rx: R0,
        ry: R0,
        fill: "rgb(236,180,86)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    const brillo = el(bola, "ellipse", {
        cx: -7,
        cy: -8,
        rx: 6,
        ry: 4,
        fill: "rgb(250,214,130)"
    });
    const semillas = [];
    for (let k = 0; k < 14; k++) semillas.push([ Math.cos(k * 2.4) * (.3 + .6 * (k * 37 % 10) / 10), Math.sin(k * 2.4) * (.3 + .6 * (k * 53 % 10) / 10), el(bola, "rect", {
        width: 2.5,
        height: 1.6,
        fill: "rgb(252,244,222)"
    }) ]);
    const cucharon = el(s, "g", {});
    el(cucharon, "ellipse", {
        cx: 0,
        cy: 0,
        rx: 22,
        ry: 6,
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 2
    });
    el(cucharon, "rect", {
        x: -3,
        y: -60,
        width: 6,
        height: 56,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 2
    });
    const grietas = el(s, "g", {});
    H.ayuda("Press the ball against the oil and let go, again and again · it puffs up a bit each time · stop on the ring");
    let r = R0, ap = false, t0 = 0, aplast = 0, rotas = 0, prev = null, ang = 0;
    Object.assign(H.g, {
        tipo: "inflar",
        r: R0,
        obj: OBJ
    });
    s.addEventListener("pointerdown", e => {
        e.preventDefault();
        if (!H.vivo()) return;
        ap = true;
        t0 = H.ahora();
    });
    const soltar = () => {
        if (!ap) return;
        ap = false;
        const d = (H.ahora() - t0) / 1e3;
        if (d > .9) {
            rotas++;
            el(grietas, "path", {
                d: `M${CX - 10 + rotas * 6} ${CY - r * .6} l4 6 l-3 5`,
                fill: "none",
                stroke: TINTA,
                "stroke-width": 1.8
            });
            H.sonar("no");
        } else {
            r += 6.5 * clamp(d / .45, .3, 1);
            H.sonar("tocar");
        }
        H.g.r = r;
    };
    s.addEventListener("pointerup", soltar);
    s.addEventListener("pointercancel", soltar);
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        aplast = lerp(aplast, ap ? .3 : 0, ap ? .25 : .15);
        ang += dt * 30;
        const rx = r * (1 + aplast * .5), ry = r * (1 - aplast);
        bola.setAttribute("transform", `translate(${CX} ${(CY + aplast * r * .8).toFixed(1)})`);
        cuerpo.setAttribute("rx", rx.toFixed(1));
        cuerpo.setAttribute("ry", ry.toFixed(1));
        brillo.setAttribute("cx", (-rx * .35).toFixed(1));
        brillo.setAttribute("cy", (-ry * .4).toFixed(1));
        for (const [a, b, e] of semillas) {
            e.setAttribute("x", (a * rx).toFixed(1));
            e.setAttribute("y", (b * ry).toFixed(1));
        }
        cucharon.setAttribute("transform", `translate(${CX} ${(CY - ry - 6).toFixed(1)})`);
        if (Math.random() < .3) {
            const c = el(burb, "circle", {
                cx: CX + (Math.random() - .5) * 150,
                cy: 96 + Math.random() * 30,
                r: 2,
                fill: "none",
                stroke: "rgb(255,236,170)",
                "stroke-width": 1.2
            });
            setTimeout(() => c.remove(), 300);
        }
    });
    H.boton("Scoop out ✓", () => H.fin(Math.max(1, H.notaDe(r - OBJ, TOL, 12) - .5 * rotas)));
}

function porcionar(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = paso.n || 5;
    const X0 = 44, X1 = 256, Y = 104;
    el(s, "rect", {
        x: 26,
        y: 70,
        width: 248,
        height: 74,
        rx: 6,
        fill: MADERA,
        stroke: TINTA,
        "stroke-width": 3
    });
    const tronco = el(s, "g", {});
    el(tronco, "rect", {
        x: X0,
        y: Y - 20,
        width: X1 - X0,
        height: 40,
        rx: 18,
        fill: MASA_B,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(tronco, "path", {
        d: `M${X0 + 10} ${Y - 8} H${X1 - 10}`,
        stroke: "rgb(232,222,200)",
        "stroke-width": 2
    });
    const cortesG = el(s, "g", {});
    const cuchillo = el(s, "g", {
        opacity: .9
    });
    el(cuchillo, "rect", {
        x: -2,
        y: 32,
        width: 4,
        height: 46,
        fill: METAL,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    el(cuchillo, "rect", {
        x: -5,
        y: 16,
        width: 10,
        height: 18,
        rx: 3,
        fill: MADERA_O,
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const cuenta = letrero(H, s, `0 / ${N - 1}`, 14, 24, "start");
    letrero(H, s, `${N} equal pieces`, 150, 186);
    H.ayuda(`By eye: tap ${N - 1} times along the dough to cut ${N} pieces the same size`);
    const cortes = [];
    Object.assign(H.g, {
        tipo: "porcionar",
        x0: X0,
        x1: X1,
        n: N
    });
    cuchillo.setAttribute("transform", "translate(150 0)");
    s.addEventListener("pointermove", e => {
        const p = H.aSvg(e);
        cuchillo.setAttribute("transform", `translate(${clamp(p[0], X0, X1).toFixed(1)} 0)`);
    });
    s.addEventListener("pointerdown", e => {
        e.preventDefault();
        if (!H.vivo() || cortes.length >= N - 1) return;
        const x = H.aSvg(e)[0];
        if (x < X0 + 6 || x > X1 - 6 || cortes.some(c => Math.abs(c - x) < 6)) return H.sonar("no");
        cortes.push(x);
        cuchillo.setAttribute("transform", `translate(${x.toFixed(1)} 0)`);
        el(cortesG, "line", {
            x1: x,
            y1: Y - 22,
            x2: x,
            y2: Y + 22,
            stroke: TINTA,
            "stroke-width": 2.5
        });
        H.sonar("tocar");
        cuenta.textContent = `${cortes.length} / ${N - 1}`;
        if (cortes.length >= N - 1) {
            const xs = [ X0, ...cortes.sort((a, b) => a - b), X1 ];
            const ideal = (X1 - X0) / N;
            const notas = [];
            for (let i = 0; i < N; i++) {
                const w = xs[i + 1] - xs[i];
                notas.push(H.notaDe(w - ideal, H.ancho(ideal * .07, .35), ideal * .3));
                const cx = (xs[i] + xs[i + 1]) / 2 + (i - (N - 1) / 2) * 4;
                el(cortesG, "text", {
                    x: cx,
                    y: Y + 40,
                    "text-anchor": "middle",
                    class: "cocina-cuenta",
                    fill: TINTA
                }).textContent = w > ideal * 1.07 ? "+" : w < ideal * .93 ? "−" : "✓";
            }
            tronco.setAttribute("opacity", .9);
            H.g.notas = notas;
            H.fin(H.promedio(notas));
        }
    });
}

function cachetes(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const BOLLOS = [ [ 92, 104 ], [ 208, 104 ] ];
    el(s, "ellipse", {
        cx: 150,
        cy: 150,
        rx: 130,
        ry: 24,
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 3
    });
    for (const [x, y] of BOLLOS) {
        el(s, "rect", {
            x: x - 42,
            y: y - 30,
            width: 84,
            height: 66,
            rx: 22,
            fill: "rgb(250,248,240)",
            stroke: TINTA,
            "stroke-width": 3
        });
        el(s, "ellipse", {
            cx: x - 12,
            cy: y - 18,
            rx: 16,
            ry: 6,
            fill: "rgb(255,255,255)"
        });
        el(s, "line", {
            x1: x,
            y1: y - 26,
            x2: x,
            y2: y + 32,
            stroke: "rgba(120,190,110,0.35)",
            "stroke-width": 1.5,
            "stroke-dasharray": "2 5"
        });
    }
    const puntos = el(s, "g", {});
    const cuenta = letrero(H, s, "0 / 4", 14, 24, "start");
    H.ayuda("Give each mantou two rosy cheeks · tap one side, then the same spot on the other side (mirror)");
    const taps = [];
    const notas = [];
    Object.assign(H.g, {
        tipo: "cachetes",
        bollos: BOLLOS,
        taps: taps
    });
    s.addEventListener("pointerdown", e => {
        e.preventDefault();
        if (!H.vivo() || taps.length >= 4) return;
        const p = H.aSvg(e);
        const b = BOLLOS[Math.floor(taps.length / 2)];
        if (Math.abs(p[0] - b[0]) > 42 || p[1] < b[1] - 30 || p[1] > b[1] + 36) return H.sonar("no");
        taps.push(p);
        el(puntos, "ellipse", {
            cx: p[0],
            cy: p[1],
            rx: 7,
            ry: 4.5,
            fill: "rgb(250,170,186)"
        });
        H.sonar("tocar");
        cuenta.textContent = `${taps.length} / 4`;
        if (taps.length % 2 === 0) {
            const [a, c] = taps.slice(-2);
            const espejo = Math.hypot(a[0] - b[0] + (c[0] - b[0]), a[1] - c[1]);
            const lados = Math.sign(a[0] - b[0]) !== Math.sign(c[0] - b[0]) && Math.abs(a[0] - b[0]) > 8;
            const abajo = (a[1] + c[1]) / 2 - b[1];
            let n = H.notaDe(espejo, H.ancho(4, .35), 14);
            if (!lados) n = Math.min(n, 1.5);
            if (abajo < -6) n -= .4;
            notas.push(Math.max(1, n));
            if (n >= 2.8) {
                el(puntos, "path", {
                    d: `M${b[0] - 6} ${b[1] + 14} q6 5 12 0`,
                    fill: "none",
                    stroke: TINTA,
                    "stroke-width": 1.5
                });
            }
        }
        if (taps.length >= 4) H.fin(H.promedio(notas));
    });
}

function levantar(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = paso.n || 3;
    const OLLA_X = 82, BOL_X = 222, ALTO = 52;
    el(s, "rect", {
        x: 26,
        y: 112,
        width: 112,
        height: 70,
        rx: 6,
        fill: OLLA,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "ellipse", {
        cx: OLLA_X,
        cy: 112,
        rx: 56,
        ry: 10,
        fill: "rgb(214,200,160)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    for (let k = 0; k < 6; k++) el(s, "path", {
        d: `M${40 + k * 14} 112 q4 -4 8 0`,
        fill: "none",
        stroke: "rgb(255,246,214)",
        "stroke-width": 2
    });
    el(s, "line", {
        x1: 20,
        y1: ALTO,
        x2: 140,
        y2: ALTO,
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "5 5"
    });
    letrero(H, s, "lift above", 146, ALTO + 4, "start");
    el(s, "path", {
        d: `M${BOL_X - 52} 120 Q${BOL_X} 196 ${BOL_X + 52} 120 Z`,
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "ellipse", {
        cx: BOL_X,
        cy: 120,
        rx: 52,
        ry: 10,
        fill: "rgb(214,176,112)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(s, "ellipse", {
        cx: BOL_X,
        cy: 120,
        rx: 14,
        ry: 4,
        fill: "none",
        stroke: VERDE_O,
        "stroke-width": 2,
        "stroke-dasharray": "3 3"
    });
    const enBol = el(s, "g", {});
    const hebras = el(s, "g", {});
    const lineas = [ 0, 1, 2, 3, 4 ].map(() => el(hebras, "path", {
        d: "",
        fill: "none",
        stroke: "rgb(255,240,196)",
        "stroke-width": 3
    }));
    const bordes = [ 0, 1, 2, 3, 4 ].map(() => el(hebras, "path", {
        d: "",
        fill: "none",
        stroke: TINTA,
        "stroke-width": 1
    }));
    const palillos = el(s, "g", {});
    el(palillos, "line", {
        x1: -4,
        y1: 0,
        x2: 10,
        y2: -46,
        stroke: MADERA_O,
        "stroke-width": 3
    });
    el(palillos, "line", {
        x1: 4,
        y1: 0,
        x2: 18,
        y2: -44,
        stroke: MADERA_O,
        "stroke-width": 3
    });
    const gotas = el(s, "g", {});
    const cuenta = letrero(H, s, `0 / ${N}`, 286, 24, "end");
    H.ayuda("Grab noodles from the pot, lift them high above the line so they drain, then let go over the bowl");
    let toma = false, maxAlto = 999, hechos = 0;
    const notas = [];
    Object.assign(H.g, {
        tipo: "levantar",
        olla: OLLA_X,
        bol: BOL_X,
        alto: ALTO
    });
    const dibuja = p => {
        palillos.setAttribute("transform", `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);
        lineas.forEach((l, i) => {
            const x0 = p[0] - 6 + i * 3;
            const fondo = toma ? Math.min(p[1] + 40 + i * 4, 150) : p[1];
            const d = `M${x0} ${p[1]} Q${x0 + (i - 2) * 4} ${(p[1] + fondo) / 2} ${x0 + (i - 2) * 6} ${fondo}`;
            l.setAttribute("d", toma ? d : "");
            bordes[i].setAttribute("d", toma ? d : "");
        });
    };
    dibuja([ OLLA_X, 150 ]);
    arrastrar(s, H, {
        abajo: p => {
            if (Math.abs(p[0] - OLLA_X) < 56 && p[1] > 90) {
                toma = true;
                maxAlto = p[1];
                dibuja(p);
                H.sonar("tocar");
            }
        },
        mover: p => {
            if (!toma) return;
            maxAlto = Math.min(maxAlto, p[1]);
            dibuja(p);
            if (p[1] > ALTO && Math.random() < .25) {
                const g = el(gotas, "circle", {
                    cx: p[0] + (Math.random() - .5) * 10,
                    cy: p[1] + 44,
                    r: 1.8,
                    fill: "rgb(190,220,240)"
                });
                setTimeout(() => g.remove(), 260);
            }
        },
        arriba: p => {
            if (!toma) return;
            toma = false;
            dibuja(p);
            const sobreBol = Math.abs(p[0] - BOL_X) < 52;
            if (!sobreBol) {
                H.sonar("no");
                return;
            }
            const nAlto = H.notaDe(Math.max(0, maxAlto - ALTO), H.ancho(4, .35), 40);
            const nLugar = H.notaDe(p[0] - BOL_X, H.ancho(14, .35), 34);
            notas.push((nAlto + nLugar) / 2);
            for (let k = 0; k < 4; k++) el(enBol, "path", {
                d: `M${p[0] - 14 + k * 7} 118 q4 -${4 + hechos * 2} 8 0`,
                fill: "none",
                stroke: "rgb(255,240,196)",
                "stroke-width": 2.5
            });
            hechos++;
            H.sonar(notas[notas.length - 1] >= 2.5 ? "hallazgo" : "tocar");
            cuenta.textContent = `${hechos} / ${N}`;
            if (hechos >= N) H.fin(H.promedio(notas));
        }
    });
}

function cucharaPlana(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = paso.n || 3;
    const SUP = 84, BANDA = H.ancho(9, .35);
    const XA = 40, XB = 206;
    el(s, "path", {
        d: `M${XA - 12} 58 L${XA + 6} 182 H${XB - 6} L${XB + 12} 58 Z`,
        fill: "rgb(196,150,100)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "rect", {
        x: XA,
        y: SUP,
        width: XB - XA,
        height: 94,
        fill: "rgb(252,250,240)"
    });
    el(s, "rect", {
        x: XA,
        y: SUP - 2,
        width: XB - XA,
        height: 4,
        fill: "rgb(255,255,252)"
    });
    el(s, "rect", {
        x: XA - 4,
        y: 172,
        width: XB - XA + 8,
        height: 8,
        fill: "rgb(150,100,60)",
        stroke: TINTA,
        "stroke-width": 1.5
    });
    el(s, "line", {
        x1: XA,
        y1: SUP + 3,
        x2: XB,
        y2: SUP + 3,
        stroke: VERDE_O,
        "stroke-width": 1.5,
        "stroke-dasharray": "3 4"
    });
    el(s, "line", {
        x1: XA,
        y1: SUP + 3 + BANDA,
        x2: XB,
        y2: SUP + 3 + BANDA,
        stroke: VERDE_O,
        "stroke-width": 1.5,
        "stroke-dasharray": "3 4"
    });
    el(s, "path", {
        d: "M222 128 Q250 182 278 128 Z",
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(s, "ellipse", {
        cx: 250,
        cy: 128,
        rx: 28,
        ry: 6,
        fill: "rgb(236,232,222)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const enBol = el(s, "g", {});
    const surco = el(s, "path", {
        d: "",
        fill: "none",
        stroke: "rgb(232,228,214)",
        "stroke-width": 3
    });
    const cuchara = el(s, "g", {});
    el(cuchara, "ellipse", {
        cx: 0,
        cy: 0,
        rx: 16,
        ry: 4,
        fill: "rgb(230,232,236)",
        stroke: TINTA,
        "stroke-width": 2
    });
    el(cuchara, "rect", {
        x: 14,
        y: -26,
        width: 5,
        height: 26,
        fill: "rgb(200,204,214)",
        stroke: TINTA,
        "stroke-width": 1.5,
        transform: "rotate(30 14 0)"
    });
    const capa = el(cuchara, "ellipse", {
        cx: 0,
        cy: -3,
        rx: 0,
        ry: 2.5,
        fill: "rgb(255,255,252)",
        stroke: "rgb(214,210,200)",
        "stroke-width": 1
    });
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("Slide the flat spoon across just under the surface, left to right · stay between the green lines for thin silky layers");
    let pts = null, dentro = 0, total = 0, hechos = 0;
    const notas = [];
    cuchara.setAttribute("transform", `translate(30 ${SUP - 14})`);
    Object.assign(H.g, {
        tipo: "cuchara",
        sup: SUP + 3,
        banda: BANDA
    });
    arrastrar(s, H, {
        abajo: p => {
            if (p[0] < 100) {
                pts = [ p ];
                dentro = 0;
                total = 0;
            }
        },
        mover: p => {
            if (!pts) return;
            const q = pts[pts.length - 1];
            cuchara.setAttribute("transform", `translate(${p[0].toFixed(1)} ${p[1].toFixed(1)})`);
            if (p[0] > q[0] && p[0] > XA && p[0] < XB) {
                const dx = p[0] - q[0];
                total += dx;
                if (p[1] >= SUP + 1 && p[1] <= SUP + 5 + BANDA) dentro += dx;
                capa.setAttribute("rx", clamp(total / 12, 0, 15).toFixed(1));
                capa.setAttribute("fill", p[1] > SUP + 5 + BANDA ? "rgb(236,232,220)" : "rgb(255,255,252)");
            }
            pts.push(p);
            surco.setAttribute("d", pts.filter(z => z[0] > XA && z[0] < XB && z[1] > SUP).map((z, i) => `${i ? "L" : "M"}${z[0].toFixed(1)} ${Math.max(SUP, z[1]).toFixed(1)}`).join(" "));
        },
        arriba: () => {
            if (!pts) return;
            pts = null;
            if (total < 100) {
                H.sonar("no");
                return;
            }
            const f = dentro / total;
            notas.push(H.notaDe(1 - f, .15, .5));
            el(enBol, "ellipse", {
                cx: 250 + (hechos - 1) * 6,
                cy: 126 - hechos * 2,
                rx: 14,
                ry: 3.5,
                fill: f > .7 ? "rgb(255,255,252)" : "rgb(236,232,220)",
                stroke: "rgb(200,196,186)",
                "stroke-width": 1
            });
            hechos++;
            H.sonar(f > .8 ? "hallazgo" : "tocar");
            cuenta.textContent = `${hechos} / ${N}`;
            capa.setAttribute("rx", 0);
            cuchara.setAttribute("transform", `translate(30 ${SUP - 14})`);
            if (hechos >= N) H.fin(H.promedio(notas));
        }
    });
}

function wonton(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = paso.n || 2;
    const CX = 150, CY = 106, L = 56;
    const PIEL = "rgb(252,248,236)";
    const g = el(s, "g", {});
    const pista = el(s, "g", {});
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    const PASOS = [ {
        de: [ CX, CY + L ],
        a: [ CX, CY - L ],
        txt: "Fold the bottom corner up to the top"
    }, {
        de: [ CX, CY ],
        a: [ CX, CY - 34 ],
        txt: "Fold it up once more"
    }, {
        de: [ CX - 52, CY - 8 ],
        a: [ CX + 40, CY - 4 ],
        txt: "Bring the left tip over to the right tip and pinch"
    } ];
    let wn = 0, fase = 0, toma = false;
    const notas = [];
    const dibujar = () => {
        g.innerHTML = "";
        pista.innerHTML = "";
        if (fase === 0) {
            el(g, "polygon", {
                points: `${CX},${CY - L} ${CX + L},${CY} ${CX},${CY + L} ${CX - L},${CY}`,
                fill: PIEL,
                stroke: TINTA,
                "stroke-width": 3
            });
            el(g, "circle", {
                cx: CX,
                cy: CY,
                r: 13,
                fill: "rgb(222,150,120)",
                stroke: TINTA,
                "stroke-width": 2
            });
        } else if (fase === 1) {
            el(g, "polygon", {
                points: `${CX - L},${CY} ${CX + L},${CY} ${CX},${CY - L}`,
                fill: PIEL,
                stroke: TINTA,
                "stroke-width": 3
            });
            el(g, "path", {
                d: `M${CX - 14} ${CY - 6} q14 -14 28 0`,
                fill: "none",
                stroke: "rgb(226,214,190)",
                "stroke-width": 2
            });
        } else if (fase === 2) {
            el(g, "polygon", {
                points: `${CX - L},${CY} ${CX + L},${CY} ${CX + 34},${CY - 22} ${CX - 34},${CY - 22}`,
                fill: PIEL,
                stroke: TINTA,
                "stroke-width": 3
            });
            el(g, "line", {
                x1: CX - 34,
                y1: CY - 10,
                x2: CX + 34,
                y2: CY - 10,
                stroke: "rgb(226,214,190)",
                "stroke-width": 2
            });
        } else {
            el(g, "path", {
                d: `M${CX - 30} ${CY} Q${CX} ${CY - 40} ${CX + 30} ${CY} Q${CX} ${CY + 18} ${CX - 30} ${CY} Z`,
                fill: PIEL,
                stroke: TINTA,
                "stroke-width": 3
            });
            el(g, "path", {
                d: `M${CX - 30} ${CY} q-14 -10 -6 -22 M${CX + 30} ${CY} q14 -10 6 -22`,
                fill: "none",
                stroke: TINTA,
                "stroke-width": 2.5
            });
            el(g, "circle", {
                cx: CX,
                cy: CY - 10,
                r: 9,
                fill: "rgb(240,196,176)",
                stroke: TINTA,
                "stroke-width": 1.5
            });
            return;
        }
        const P = PASOS[fase];
        el(pista, "circle", {
            cx: P.de[0],
            cy: P.de[1],
            r: 9,
            fill: "none",
            stroke: VERDE_O,
            "stroke-width": 2,
            "stroke-dasharray": "3 3"
        });
        el(pista, "circle", {
            cx: P.a[0],
            cy: P.a[1],
            r: 6,
            fill: "rgba(120,190,110,0.35)"
        });
        H.ayuda(P.txt);
    };
    dibujar();
    const traz = el(s, "line", {
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 0,
        stroke: "rgb(250,240,220)",
        "stroke-width": 5,
        "stroke-linecap": "round",
        opacity: 0
    });
    Object.assign(H.g, {
        tipo: "wonton",
        pasos: PASOS,
        fase: () => fase
    });
    arrastrar(s, H, {
        abajo: p => {
            if (fase > 2) return;
            const P = PASOS[fase];
            if (Math.hypot(p[0] - P.de[0], p[1] - P.de[1]) > 26) return;
            toma = true;
            traz.setAttribute("x1", p[0]);
            traz.setAttribute("y1", p[1]);
            traz.setAttribute("opacity", .8);
        },
        mover: p => {
            if (toma) {
                traz.setAttribute("x2", p[0]);
                traz.setAttribute("y2", p[1]);
            }
        },
        arriba: p => {
            if (!toma) return;
            toma = false;
            traz.setAttribute("opacity", 0);
            const P = PASOS[fase];
            const d = Math.hypot(p[0] - P.a[0], p[1] - P.a[1]);
            if (d > 30) {
                H.sonar("no");
                return;
            }
            notas.push(H.notaDe(d, H.ancho(7, .35), 22));
            fase++;
            H.sonar("tocar");
            dibujar();
            if (fase > 2) {
                wn++;
                cuenta.textContent = `${wn} / ${N}`;
                H.sonar("hallazgo");
                if (wn >= N) {
                    H.fin(H.promedio(notas));
                    return;
                }
                setTimeout(() => {
                    if (!H.vivo()) return;
                    fase = 0;
                    dibujar();
                }, 550);
            }
        }
    });
}

function equilibrar(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const DERIVA = -.018 * H.rapido(.4);
    el(s, "rect", {
        x: 104,
        y: 96,
        width: 92,
        height: 74,
        rx: 8,
        fill: OLLA,
        stroke: TINTA,
        "stroke-width": 3
    });
    const liquido = el(s, "ellipse", {
        cx: 150,
        cy: 98,
        rx: 44,
        ry: 9,
        fill: "rgb(140,40,50)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const caen = el(s, "g", {});
    const frasco = (x, color, tapa, txt, dato) => {
        const g = el(s, "g", {
            "data-frasco": dato
        });
        el(g, "rect", {
            x: x - 26,
            y: 100,
            width: 52,
            height: 62,
            rx: 8,
            fill: "rgba(230,240,246,0.9)",
            stroke: TINTA,
            "stroke-width": 2.5
        });
        el(g, "rect", {
            x: x - 22,
            y: 90,
            width: 44,
            height: 12,
            rx: 3,
            fill: tapa,
            stroke: TINTA,
            "stroke-width": 2
        });
        for (let k = 0; k < 6; k++) el(g, dato === "agrio" ? "circle" : "rect", dato === "agrio" ? {
            cx: x - 14 + k % 3 * 14,
            cy: 132 + Math.floor(k / 3) * 14,
            r: 6,
            fill: color,
            stroke: TINTA,
            "stroke-width": 1.2
        } : {
            x: x - 18 + k % 3 * 13,
            y: 124 + Math.floor(k / 3) * 14,
            width: 9,
            height: 9,
            fill: color,
            stroke: TINTA,
            "stroke-width": 1.2
        });
        const t = el(g, "text", {
            x: x,
            y: 182,
            "text-anchor": "middle",
            class: "cocina-cuenta"
        });
        t.textContent = txt;
        return g;
    };
    frasco(46, "rgb(90,30,40)", "rgb(170,110,70)", "SOUR", "agrio");
    frasco(254, "rgb(250,250,246)", "rgb(206,58,54)", "SWEET", "dulce");
    el(s, "rect", {
        x: 60,
        y: 30,
        width: 180,
        height: 14,
        rx: 4,
        fill: "rgb(250,240,170)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(s, "rect", {
        x: 60,
        y: 32,
        width: 60,
        height: 10,
        fill: "rgb(230,150,150)"
    });
    el(s, "rect", {
        x: 180,
        y: 32,
        width: 58,
        height: 10,
        fill: "rgb(250,250,246)"
    });
    const TOL = H.ancho(.07, .35);
    const zona = el(s, "rect", {
        x: 150 - 180 * TOL,
        y: 32,
        width: 360 * TOL,
        height: 10,
        fill: VERDE
    });
    const aguja = el(s, "rect", {
        x: 148,
        y: 24,
        width: 4,
        height: 26,
        fill: TINTA
    });
    letrero(H, s, "taste", 150, 20);
    H.ayuda("The plums keep steeping sour · tap SWEET or SOUR a little at a time (it takes a moment to dissolve) · taste when it's in the green");
    let v = -.35, obj = -.35, prev = null, toques = 0;
    Object.assign(H.g, {
        tipo: "equilibrar",
        v: () => v,
        obj: () => obj
    });
    s.addEventListener("pointerdown", e => {
        e.preventDefault();
        if (!H.vivo()) return;
        const p = H.aSvg(e);
        let lado = 0;
        if (p[0] < 90) lado = -1; else if (p[0] > 210) lado = 1;
        if (!lado) return;
        toques++;
        obj = clamp(obj + lado * .16, -1, 1);
        H.sonar("tocar");
        const x = lado < 0 ? 46 : 254;
        const c = el(caen, lado < 0 ? "circle" : "rect", lado < 0 ? {
            cx: x,
            cy: 80,
            r: 6,
            fill: "rgb(90,30,40)",
            stroke: TINTA,
            "stroke-width": 1.2
        } : {
            x: x - 4,
            y: 76,
            width: 8,
            height: 8,
            fill: "rgb(250,250,246)",
            stroke: TINTA,
            "stroke-width": 1.2
        });
        let k = 0;
        const vuela = () => {
            k += .08;
            if (k >= 1 || !H.vivo()) {
                c.remove();
                return;
            }
            const xx = lerp(x, 150, k), yy = 80 - 40 * Math.sin(k * Math.PI) + 18 * k;
            if (lado < 0) {
                c.setAttribute("cx", xx);
                c.setAttribute("cy", yy);
            } else {
                c.setAttribute("x", xx - 4);
                c.setAttribute("y", yy - 4);
            }
            requestAnimationFrame(vuela);
        };
        vuela();
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        obj = clamp(obj + DERIVA * dt, -1, 1);
        v = lerp(v, obj, 1 - Math.exp(-dt / .55));
        aguja.setAttribute("x", (150 + v * 90 - 2).toFixed(1));
        liquido.setAttribute("fill", mezcla("rgb(110,24,40)", "rgb(196,84,90)", (v + 1) / 2));
    });
    H.boton("Taste ✓", () => H.fin(toques ? H.notaDe(v, TOL, .3) : 1));
}

function deslizarHuevo(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const W0 = 1.2 * H.rapido(.35), AMP = 46;
    el(s, "path", {
        d: "M30 120 Q150 200 270 120 Z",
        fill: "rgb(70,66,72)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "path", {
        d: "M44 128 Q150 186 256 128 Z",
        fill: ACEITE,
        opacity: .85
    });
    const arepa = el(s, "g", {});
    el(arepa, "ellipse", {
        cx: 0,
        cy: 0,
        rx: 46,
        ry: 16,
        fill: "rgb(232,180,90)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(arepa, "ellipse", {
        cx: -6,
        cy: -4,
        rx: 24,
        ry: 6,
        fill: "rgb(246,206,120)"
    });
    const ranura = el(arepa, "ellipse", {
        cx: 0,
        cy: -8,
        rx: 12,
        ry: 4,
        fill: "rgb(120,80,40)",
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const yema = el(arepa, "ellipse", {
        cx: 0,
        cy: -8,
        rx: 0,
        ry: 2.5,
        fill: "rgb(250,190,40)"
    });
    const taza = el(s, "g", {});
    el(taza, "path", {
        d: "M-16 -14 H16 L12 12 H-12 Z",
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 2.5
    });
    el(taza, "ellipse", {
        cx: 0,
        cy: -14,
        rx: 16,
        ry: 4,
        fill: "rgb(250,190,40)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const chorro = el(s, "line", {
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 0,
        stroke: "rgb(250,200,60)",
        "stroke-width": 5,
        "stroke-linecap": "round",
        opacity: 0
    });
    const regado = el(s, "g", {});
    const med = medidor(H, s, {
        x: 70,
        y: 18,
        w: 160,
        h: 10,
        a: .85,
        b: 1
    });
    H.ayuda("The arepa bobs in the oil · press to pour the egg and slide your finger to keep the cup right over the slit");
    let tx = 150, vertiendo = false, lleno = 0, regadoN = 0, prev = null, ax = 150;
    Object.assign(H.g, {
        tipo: "deslizar",
        ax: () => ax,
        tx: () => tx
    });
    arrastrar(s, H, {
        abajo: p => {
            vertiendo = true;
            tx = clamp(p[0], 40, 260);
        },
        mover: p => {
            tx = clamp(p[0], 40, 260);
        },
        arriba: () => {
            vertiendo = false;
        }
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        ax = 150 + AMP * Math.sin(t / 1e3 * W0) + 10 * Math.sin(t / 1e3 * W0 * 2.3);
        const ay = 138 + 2 * Math.sin(t / 220);
        arepa.setAttribute("transform", `translate(${ax.toFixed(1)} ${ay.toFixed(1)})`);
        taza.setAttribute("transform", `translate(${tx.toFixed(1)} 56) rotate(${vertiendo ? 50 : 0})`);
        chorro.setAttribute("opacity", vertiendo ? 1 : 0);
        if (vertiendo) {
            chorro.setAttribute("x1", tx + 10);
            chorro.setAttribute("y1", 62);
            chorro.setAttribute("x2", tx + 10);
            chorro.setAttribute("y2", ay - 8);
            const dentro = Math.abs(tx + 10 - ax) < 11;
            if (dentro) lleno += dt * .42; else {
                regadoN += dt;
                if (Math.random() < .5) el(regado, "ellipse", {
                    cx: tx + 10 + (Math.random() - .5) * 6,
                    cy: ay - 4 + Math.random() * 10,
                    rx: 3,
                    ry: 1.6,
                    fill: "rgb(250,246,230)"
                });
            }
        }
        yema.setAttribute("rx", clamp(lleno * 11, 0, 11).toFixed(1));
        med.poner(lleno);
        H.g.lleno = lleno;
        if (lleno >= 1) {
            vertiendo = false;
            H.fin(H.notaDe(regadoN, H.ancho(.18, .35), 1.2));
        }
    });
}

function desmoronar(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = paso.n || 4;
    const OBJ = 9;
    el(s, "ellipse", {
        cx: 150,
        cy: 120,
        rx: 124,
        ry: 58,
        fill: "rgb(206,214,226)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "ellipse", {
        cx: 150,
        cy: 116,
        rx: 110,
        ry: 48,
        fill: "rgb(230,236,244)"
    });
    const migas = el(s, "g", {});
    const trozos = [];
    for (let i = 0; i < N; i++) {
        const x = 150 + (i - (N - 1) / 2) * 52, y = 112 + i % 2 * 12;
        const e = el(s, "rect", {
            x: x - 17,
            y: y - 13,
            width: 34,
            height: 26,
            rx: 6,
            fill: "rgb(252,250,236)",
            stroke: TINTA,
            "stroke-width": 2.5
        });
        trozos.push({
            x: x,
            y: y,
            e: e,
            n: 0,
            hecho: false
        });
    }
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("Rub each piece of cheese between your fingers (back and forth) until it's fine crumbs · don't overwork it into paste");
    let ult = null, dir = 0, activo = null;
    const notas = [];
    Object.assign(H.g, {
        tipo: "desmoronar",
        trozos: trozos,
        obj: OBJ
    });
    const cerrar = tr => {
        if (!tr || tr.hecho || tr.n < 2) return;
        tr.hecho = true;
        notas.push(H.notaDe(tr.n - OBJ, H.ancho(1.6, .35), 6));
        H.sonar(Math.abs(tr.n - OBJ) <= 2 ? "hallazgo" : "tocar");
        cuenta.textContent = `${notas.length} / ${N}`;
        if (notas.length >= N) H.fin(H.promedio(notas));
    };
    arrastrar(s, H, {
        abajo: p => {
            ult = p;
            const tr = trozos.find(t => !t.hecho && Math.abs(p[0] - t.x) < 26 && Math.abs(p[1] - t.y) < 24);
            if (activo && tr !== activo) cerrar(activo);
            activo = tr || activo;
        },
        mover: p => {
            if (!ult) return;
            const dx = p[0] - ult[0];
            const tr = trozos.find(t => !t.hecho && Math.abs(p[0] - t.x) < 26 && Math.abs(p[1] - t.y) < 24);
            if (tr && activo && tr !== activo) cerrar(activo);
            if (tr) activo = tr;
            if (Math.abs(dx) > 7 && activo && !activo.hecho) {
                const d = Math.sign(dx);
                if (d !== dir) {
                    dir = d;
                    const t = activo;
                    t.n++;
                    const k = clamp(1 - t.n / OBJ, 0, 1);
                    t.e.setAttribute("width", (8 + 26 * k).toFixed(1));
                    t.e.setAttribute("height", (6 + 20 * k).toFixed(1));
                    t.e.setAttribute("x", (t.x - 4 - 13 * k).toFixed(1));
                    t.e.setAttribute("y", (t.y - 3 - 10 * k).toFixed(1));
                    if (t.n > OBJ + 2) t.e.setAttribute("fill", "rgb(236,226,190)");
                    for (let m = 0; m < 3; m++) el(migas, "rect", {
                        x: (t.x + (Math.random() - .5) * 40).toFixed(1),
                        y: (t.y + 8 + Math.random() * 16).toFixed(1),
                        width: t.n > OBJ + 2 ? 4 : 2.5,
                        height: t.n > OBJ + 2 ? 3 : 2,
                        fill: t.n > OBJ + 2 ? "rgb(236,226,190)" : "rgb(252,250,236)",
                        stroke: TINTA,
                        "stroke-width": .6
                    });
                    H.sonar("tocar");
                }
                ult = p;
            }
        },
        arriba: () => {
            ult = null;
        }
    });
    H.boton("Next ✓", () => {
        cerrar(activo);
        activo = null;
    });
}

function hervorSuave(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const DUR = 7, A = .62, B = .8;
    el(s, "rect", {
        x: 84,
        y: 76,
        width: 112,
        height: 84,
        rx: 8,
        fill: OLLA,
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "rect", {
        x: 70,
        y: 84,
        width: 16,
        height: 8,
        rx: 3,
        fill: "rgb(60,56,60)",
        stroke: TINTA,
        "stroke-width": 2
    });
    el(s, "rect", {
        x: 194,
        y: 84,
        width: 16,
        height: 8,
        rx: 3,
        fill: "rgb(60,56,60)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const leche = el(s, "ellipse", {
        cx: 140,
        cy: 80,
        rx: 54,
        ry: 9,
        fill: "rgb(252,250,244)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const espuma = el(s, "path", {
        d: "",
        fill: "rgb(255,255,252)",
        stroke: TINTA,
        "stroke-width": 1.5
    });
    const burb = el(s, "g", {});
    el(s, "rect", {
        x: 84,
        y: 180,
        width: 112,
        height: 8,
        rx: 3,
        fill: "rgb(60,56,60)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const fuego = el(s, "g", {});
    const llamas = [ 0, 1, 2, 3, 4 ].map(i => el(fuego, "path", {
        d: "",
        fill: "rgb(90,150,240)",
        stroke: TINTA,
        "stroke-width": 1.2
    }));
    letrero(H, s, "simmer", 30, 24, "start");
    const med = medidor(H, s, {
        x: 236,
        y: 40,
        w: 14,
        h: 130,
        a: A,
        b: B,
        vertical: true,
        rojo: .12
    });
    const reloj = el(s, "rect", {
        x: 30,
        y: 30,
        width: 0,
        height: 6,
        fill: VERDE_O
    });
    el(s, "rect", {
        x: 30,
        y: 30,
        width: 80,
        height: 6,
        fill: "none",
        stroke: TINTA,
        "stroke-width": 1.5
    });
    H.ayuda("Hold to turn the flame up, let go to turn it down · keep the milk at a gentle simmer (green) until the bar fills · never let it boil over");
    let temp = .4, ap = false, prev = null, tiempo = 0, bien = 0, regada = 0, empezo = false;
    Object.assign(H.g, {
        tipo: "hervor",
        temp: () => temp,
        a: A,
        b: B
    });
    s.addEventListener("pointerdown", e => {
        e.preventDefault();
        if (H.vivo()) ap = true;
    });
    const sol = () => {
        ap = false;
    };
    s.addEventListener("pointerup", sol);
    s.addEventListener("pointercancel", sol);
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        temp = clamp(temp + (ap ? .34 : -.2) * H.rapido(.25) * dt + .02 * Math.sin(t / 700) * dt, 0, 1);
        med.poner(temp);
        const f = ap ? 1 : .45;
        llamas.forEach((l, i) => {
            const x = 94 + i * 20, h = (14 + 8 * Math.sin(t / 90 + i)) * f + 4;
            l.setAttribute("d", `M${x} 180 q6 -${h.toFixed(1)} 12 0 Z`);
            l.setAttribute("fill", ap ? "rgb(250,160,60)" : "rgb(90,150,240)");
        });
        if (temp > .55 && Math.random() < (temp - .5) * .8) {
            const c = el(burb, "circle", {
                cx: 100 + Math.random() * 80,
                cy: 80,
                r: 2 + Math.random() * 2,
                fill: "rgb(255,255,252)",
                stroke: TINTA,
                "stroke-width": 1
            });
            setTimeout(() => c.remove(), 260);
        }
        const sube = clamp((temp - B) / (1 - B), 0, 1);
        espuma.setAttribute("d", sube > 0 ? `M86 80 Q140 ${(80 - 30 * sube).toFixed(1)} 194 80 Z` : "");
        if (temp > .97) regada += dt;
        if (temp >= A && temp <= B) {
            bien += dt;
            empezo = true;
        }
        if (empezo) tiempo += dt;
        reloj.setAttribute("width", (80 * clamp(tiempo / DUR, 0, 1)).toFixed(1));
        leche.setAttribute("fill", regada > .3 ? "rgb(240,232,214)" : "rgb(252,250,244)");
        if (tiempo >= DUR) H.fin(Math.max(1, H.notaDe(1 - bien / DUR, .2, .5) - regada));
    });
}

function pulsos(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = paso.n || 6;
    const LARGO = .55;
    el(s, "rect", {
        x: 112,
        y: 160,
        width: 76,
        height: 26,
        rx: 6,
        fill: "rgb(206,58,54)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "circle", {
        cx: 150,
        cy: 173,
        r: 6,
        fill: "rgb(250,250,246)",
        stroke: TINTA,
        "stroke-width": 2
    });
    el(s, "path", {
        d: "M110 40 H190 L180 158 H120 Z",
        fill: "rgba(220,236,246,0.85)",
        stroke: TINTA,
        "stroke-width": 3
    });
    const liquido = el(s, "path", {
        d: "M117 92 H183 L180 156 H120 Z",
        fill: "rgb(232,240,214)"
    });
    el(s, "rect", {
        x: 106,
        y: 32,
        width: 88,
        height: 10,
        rx: 3,
        fill: "rgb(60,56,60)",
        stroke: TINTA,
        "stroke-width": 2
    });
    const hielos = [];
    for (let i = 0; i < N; i++) hielos.push({
        e: el(s, "rect", {
            x: 126 + i % 3 * 18,
            y: 104 + Math.floor(i / 3) * 20,
            width: 14,
            height: 14,
            rx: 2,
            fill: "rgb(214,236,250)",
            stroke: TINTA,
            "stroke-width": 1.5
        }),
        roto: false
    });
    const remolino = el(s, "path", {
        d: "",
        fill: "none",
        stroke: "rgb(250,252,244)",
        "stroke-width": 2
    });
    const med = medidor(H, s, {
        x: 222,
        y: 50,
        w: 14,
        h: 110,
        a: 0,
        b: .55,
        vertical: true,
        rojo: .3
    });
    letrero(H, s, "motor", 229, 44);
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("Pulse, don't hold: short presses crush the ice · holding too long melts it and heats the motor");
    let ap = false, t0 = 0, calor = 0, prev = null, ang = 0, malos = 0, pulsosN = 0;
    Object.assign(H.g, {
        tipo: "pulsos",
        largo: LARGO,
        hielos: hielos
    });
    s.addEventListener("pointerdown", e => {
        e.preventDefault();
        if (H.vivo()) {
            ap = true;
            t0 = H.ahora();
        }
    });
    const sol = () => {
        if (!ap) return;
        ap = false;
        const d = (H.ahora() - t0) / 1e3;
        pulsosN++;
        if (d > LARGO) {
            malos++;
            H.sonar("no");
            liquido.setAttribute("fill", mezcla("rgb(232,240,214)", "rgb(214,226,200)", malos / 3));
            return;
        }
        if (d < .08) return;
        const h = hielos.find(x => !x.roto);
        if (h) {
            h.roto = true;
            h.e.setAttribute("width", 6);
            h.e.setAttribute("height", 6);
            H.sonar("tocar");
        }
        const n = hielos.filter(x => x.roto).length;
        cuenta.textContent = `${n} / ${N}`;
        if (n >= N) H.fin(Math.max(1, 3 - .6 * malos - (calor > .55 ? .5 : 0)));
    };
    s.addEventListener("pointerup", sol);
    s.addEventListener("pointercancel", sol);
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        calor = clamp(calor + (ap ? .55 : -.25) * dt, 0, 1);
        med.poner(calor);
        if (ap) ang += dt * 25;
        remolino.setAttribute("d", ap ? `M128 ${(140 + 4 * Math.sin(ang)).toFixed(1)} Q150 ${(120 + 6 * Math.cos(ang)).toFixed(1)} 172 ${(140 - 4 * Math.sin(ang)).toFixed(1)}` : "");
        for (const h of hielos) if (!h.roto && ap) h.e.setAttribute("transform", `translate(${(Math.random() - .5) * 3} ${(Math.random() - .5) * 3})`);
    });
}

function chicharron(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    const N = paso.n || 4;
    el(s, "ellipse", {
        cx: 150,
        cy: 112,
        rx: 128,
        ry: 66,
        fill: "rgb(70,66,72)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "ellipse", {
        cx: 150,
        cy: 112,
        rx: 112,
        ry: 54,
        fill: ACEITE,
        opacity: .6
    });
    const burb = el(s, "g", {});
    const piezas = [];
    const vel = [ .21, .26, .17, .24, .2 ];
    for (let i = 0; i < N; i++) {
        const x = 150 + (i - (N - 1) / 2) * 56, y = 108 + (i % 2 ? 10 : -6);
        const g = el(s, "g", {
            transform: `translate(${x} ${y})`
        });
        const piel = el(g, "rect", {
            x: -22,
            y: -16,
            width: 44,
            height: 18,
            rx: 6,
            fill: "rgb(250,226,200)",
            stroke: TINTA,
            "stroke-width": 2.5
        });
        const carne = el(g, "rect", {
            x: -22,
            y: 0,
            width: 44,
            height: 14,
            rx: 4,
            fill: "rgb(214,140,120)",
            stroke: TINTA,
            "stroke-width": 2
        });
        for (let k = 0; k < 3; k++) el(g, "line", {
            x1: -14 + k * 12,
            y1: -14,
            x2: -14 + k * 12,
            y2: 12,
            stroke: "rgba(60,30,20,0.35)",
            "stroke-width": 1.5
        });
        piezas.push({
            x: x,
            y: y,
            g: g,
            piel: piel,
            carne: carne,
            p: 0,
            lado: 0,
            v: vel[i % vel.length] * H.rapido(.3),
            notas: [],
            hecho: false
        });
    }
    const cuenta = letrero(H, s, `0 / ${N}`, 14, 24, "start");
    H.ayuda("Each piece cooks at its own pace · tap it to flip when the bottom turns golden · then once more for the other side");
    const color = p => p <= 1 ? mezcla("rgb(250,226,200)", "rgb(214,140,50)", p) : mezcla("rgb(214,140,50)", "rgb(60,34,20)", (p - 1) / .5);
    let prev = null;
    Object.assign(H.g, {
        tipo: "chicharron",
        piezas: piezas
    });
    s.addEventListener("pointerdown", e => {
        e.preventDefault();
        if (!H.vivo()) return;
        const p = H.aSvg(e);
        const pz = piezas.find(q => !q.hecho && Math.abs(p[0] - q.x) < 28 && Math.abs(p[1] - q.y) < 24);
        if (!pz) return;
        pz.notas.push(H.notaDe(pz.p - .9, H.ancho(.12, .3), .45));
        pz.lado++;
        pz.p = 0;
        H.sonar(Math.abs(pz.notas[pz.notas.length - 1] - 3) < .4 ? "hallazgo" : "tocar");
        pz.g.setAttribute("transform", `translate(${pz.x} ${pz.y}) scale(1 ${pz.lado % 2 ? -1 : 1})`);
        if (pz.lado >= 2) {
            pz.hecho = true;
            pz.piel.setAttribute("fill", "rgb(220,150,60)");
            pz.carne.setAttribute("fill", "rgb(170,96,60)");
            pz.g.setAttribute("transform", `translate(${pz.x} ${pz.y})`);
            pz.g.setAttribute("opacity", .75);
        }
        const hechos = piezas.filter(q => q.hecho);
        cuenta.textContent = `${hechos.length} / ${N}`;
        if (hechos.length >= N) H.fin(H.promedio(piezas.flatMap(q => q.notas)));
    });
    H.bucle(t => {
        const dt = prev === null ? 0 : Math.min(.05, (t - prev) / 1e3);
        prev = t;
        for (const q of piezas) {
            if (q.hecho) continue;
            q.p += q.v * dt;
            const debajo = q.lado % 2 ? q.piel : q.carne;
            debajo.setAttribute("stroke", q.p > .78 && q.p < 1.05 ? "rgb(250,200,60)" : TINTA);
            (q.lado % 2 ? q.carne : q.piel).setAttribute("fill", color(q.p));
            if (Math.random() < .08 + q.p * .1) {
                const c = el(burb, "circle", {
                    cx: q.x + (Math.random() - .5) * 50,
                    cy: q.y + 18 + Math.random() * 4,
                    r: 1.6,
                    fill: "rgb(255,240,190)"
                });
                setTimeout(() => c.remove(), 240);
            }
            if (q.p > 1.6) {
                q.notas.push(1);
                q.lado++;
                q.p = 0;
                if (q.lado >= 2) {
                    q.hecho = true;
                    q.g.setAttribute("opacity", .75);
                }
            }
        }
        if (piezas.every(q => q.hecho)) H.fin(H.promedio(piezas.flatMap(q => q.notas)));
    });
}

function armarBandeja(s, paso, H) {
    const {el: el, TINTA: TINTA} = H;
    el(s, "ellipse", {
        cx: 150,
        cy: 82,
        rx: 136,
        ry: 64,
        fill: "rgb(246,244,238)",
        stroke: TINTA,
        "stroke-width": 3
    });
    el(s, "ellipse", {
        cx: 150,
        cy: 82,
        rx: 120,
        ry: 54,
        fill: "none",
        stroke: "rgb(226,222,214)",
        "stroke-width": 2
    });
    const COSAS = [ {
        id: "arroz",
        nombre: "rice",
        x: 92,
        y: 62,
        dib: (g, k = 1) => el(g, "ellipse", {
            cx: 0,
            cy: 0,
            rx: 26 * k,
            ry: 14 * k,
            fill: "rgb(252,250,244)",
            stroke: TINTA,
            "stroke-width": 2
        })
    }, {
        id: "frijol",
        nombre: "beans",
        x: 160,
        y: 50,
        dib: (g, k = 1) => {
            el(g, "ellipse", {
                cx: 0,
                cy: 0,
                rx: 22 * k,
                ry: 12 * k,
                fill: "rgb(120,60,46)",
                stroke: TINTA,
                "stroke-width": 2
            });
            el(g, "ellipse", {
                cx: -5 * k,
                cy: -3 * k,
                rx: 8 * k,
                ry: 3 * k,
                fill: "rgb(160,90,66)"
            });
        }
    }, {
        id: "huevo",
        nombre: "egg",
        x: 92,
        y: 52,
        encima: "arroz",
        dib: (g, k = 1) => {
            el(g, "ellipse", {
                cx: 0,
                cy: 0,
                rx: 15 * k,
                ry: 9 * k,
                fill: "rgb(255,255,255)",
                stroke: TINTA,
                "stroke-width": 2
            });
            el(g, "circle", {
                cx: 1,
                cy: -1,
                r: 5 * k,
                fill: "rgb(250,190,40)"
            });
        }
    }, {
        id: "chicharron",
        nombre: "chicharrón",
        x: 222,
        y: 64,
        dib: (g, k = 1) => {
            el(g, "rect", {
                x: -18 * k,
                y: -9 * k,
                width: 36 * k,
                height: 18 * k,
                rx: 4,
                fill: "rgb(196,120,60)",
                stroke: TINTA,
                "stroke-width": 2
            });
            el(g, "rect", {
                x: -18 * k,
                y: -9 * k,
                width: 36 * k,
                height: 6 * k,
                fill: "rgb(236,200,140)"
            });
        }
    }, {
        id: "maduro",
        nombre: "plantain",
        x: 150,
        y: 110,
        dib: (g, k = 1) => el(g, "ellipse", {
            cx: 0,
            cy: 0,
            rx: 24 * k,
            ry: 7 * k,
            fill: "rgb(220,140,50)",
            stroke: TINTA,
            "stroke-width": 2
        })
    }, {
        id: "aguacate",
        nombre: "avocado",
        x: 216,
        y: 104,
        dib: (g, k = 1) => {
            el(g, "ellipse", {
                cx: 0,
                cy: 0,
                rx: 16 * k,
                ry: 9 * k,
                fill: "rgb(150,190,80)",
                stroke: TINTA,
                "stroke-width": 2
            });
            el(g, "ellipse", {
                cx: -2,
                cy: -1,
                rx: 9 * k,
                ry: 5 * k,
                fill: "rgb(210,226,140)"
            });
        }
    }, {
        id: "arepa",
        nombre: "arepa",
        x: 88,
        y: 104,
        dib: (g, k = 1) => el(g, "ellipse", {
            cx: 0,
            cy: 0,
            rx: 16 * k,
            ry: 10 * k,
            fill: "rgb(238,214,150)",
            stroke: TINTA,
            "stroke-width": 2
        })
    } ];
    for (const c of COSAS) {
        const g = el(s, "g", {
            transform: `translate(${c.x} ${c.y})`,
            opacity: .32
        });
        c.dib(g);
        c.hueco = g;
    }
    const bandeja = el(s, "g", {});
    const tray = COSAS.map((c, i) => ({
        c: c,
        x: 26 + i * 41,
        y: 176
    }));
    for (const t of tray) {
        el(s, "rect", {
            x: t.x - 19,
            y: 156,
            width: 38,
            height: 40,
            rx: 4,
            fill: "rgb(236,226,206)",
            stroke: TINTA,
            "stroke-width": 2
        });
        t.g = el(s, "g", {
            transform: `translate(${t.x} ${t.y - 6})`
        });
        t.c.dib(t.g, .62);
    }
    const cuenta = letrero(H, s, `0 / ${COSAS.length}`, 14, 24, "start");
    H.ayuda("Build the bandeja: drag each thing from the tray to its own spot on the plate (the egg goes on the rice)");
    let toma = null, errores = 0;
    const notas = [];
    Object.assign(H.g, {
        tipo: "armar",
        cosas: COSAS.map(c => ({
            id: c.id,
            x: c.x,
            y: c.y
        })),
        tray: tray.map(t => ({
            id: t.c.id,
            x: t.x,
            y: t.y - 6
        }))
    });
    arrastrar(s, H, {
        abajo: p => {
            const t = tray.find(t => !t.puesto && Math.abs(p[0] - t.x) < 20 && p[1] > 150);
            if (!t) return;
            if (t.c.encima && !COSAS.find(c => c.id === t.c.encima).puesto) {
                H.ayuda("The egg goes on top of the rice · rice first!");
                H.sonar("no");
                return;
            }
            toma = t;
            t.g.setAttribute("transform", `translate(${p[0]} ${p[1]}) scale(1.4)`);
        },
        mover: p => {
            if (toma) toma.g.setAttribute("transform", `translate(${p[0]} ${p[1]}) scale(1.4)`);
        },
        arriba: p => {
            if (!toma) return;
            const t = toma;
            toma = null;
            const c = t.c;
            const d = Math.hypot(p[0] - c.x, p[1] - c.y);
            const otra = COSAS.find(o => o !== c && !o.puesto && Math.hypot(p[0] - o.x, p[1] - o.y) < 18);
            if (d > 28 || otra && Math.hypot(p[0] - otra.x, p[1] - otra.y) < d) {
                errores++;
                H.sonar("no");
                t.g.setAttribute("transform", `translate(${t.x} ${t.y - 6})`);
                return;
            }
            notas.push(H.notaDe(d, H.ancho(6, .35), 20));
            t.puesto = true;
            c.puesto = true;
            t.g.setAttribute("opacity", 0);
            c.hueco.setAttribute("opacity", 1);
            H.sonar("tocar");
            cuenta.textContent = `${notas.length} / ${COSAS.length}`;
            if (notas.length >= COSAS.length) H.fin(Math.max(1, H.promedio(notas) - .25 * errores));
        }
    });
}

export const GESTOS_V114 = {
    giro: {
        nombre: "SPIN PAN",
        texto: () => "Swirl the pan so every bottom turns golden",
        crear: giro
    },
    inclinar: {
        nombre: "TILT",
        texto: () => "Tilt the tray so the batter covers it thin and even",
        crear: inclinar
    },
    raspar_rollo: {
        nombre: "ROLL SHEET",
        texto: () => "Roll the sheet up with the scraper, smooth and steady",
        crear: rasparRollo
    },
    envolver: {
        nombre: "WRAP",
        texto: () => "Fold the lotus leaf around the rice, in order",
        crear: envolver
    },
    inflar: {
        nombre: "PUFF",
        texto: () => "Press it in the oil so it puffs up to the ring",
        crear: inflar
    },
    porcionar: {
        nombre: "PORTION",
        texto: p => `Cut the dough into ${p.n || 5} equal pieces, by eye`,
        crear: porcionar
    },
    cachetes: {
        nombre: "CHEEKS",
        texto: () => "Give each mantou two rosy cheeks",
        crear: cachetes
    },
    levantar: {
        nombre: "LIFT",
        texto: () => "Lift the noodles high and drop them in the bowl",
        crear: levantar
    },
    cuchara_plana: {
        nombre: "SILKEN",
        texto: () => "Scoop thin, silky layers of tofu",
        crear: cucharaPlana
    },
    wonton: {
        nombre: "WONTON",
        texto: () => "Fold the wontons: up, up, pinch",
        crear: wonton
    },
    equilibrar: {
        nombre: "BALANCE",
        texto: () => "Balance sour and sweet, little by little",
        crear: equilibrar
    },
    deslizar: {
        nombre: "SLIP IN",
        texto: () => "Pour the egg into the arepa's slit",
        crear: deslizarHuevo
    },
    desmoronar: {
        nombre: "CRUMBLE",
        texto: () => "Crumble the cheese (not into paste!)",
        crear: desmoronar
    },
    hervor: {
        nombre: "SIMMER",
        texto: () => "Keep the milk at a gentle simmer",
        crear: hervorSuave
    },
    pulsos: {
        nombre: "PULSE",
        texto: () => "Blend in short pulses to crush the ice",
        crear: pulsos
    },
    chicharron: {
        nombre: "CRACKLE",
        texto: () => "Flip each chicharrón when it's golden",
        crear: chicharron
    },
    armar_bandeja: {
        nombre: "ASSEMBLE",
        texto: () => "Build the bandeja, everything in its place",
        crear: armarBandeja
    }
};