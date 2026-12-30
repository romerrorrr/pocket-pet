// Lo que las mascotas encuentran en cada cuarto y las partículas de sus rutinas. Todo se pinta píxel por píxel.
//   como: cae (se mece desde la ventana), rueda (llega por el piso), flota (baja despacio) o camina (bichos, a saltitos).
// Un cuarto nuevo necesita el suyo, que salga de ahí: lo exige tests/mascotas-cuartos.mjs.
const HOJA = [ "....oo", "..oolo", ".olmmo", "ommso.", "osoo..", "o....." ];
const PETALO = [ ".oo.", "ollo", "ommo", ".os.", "..o." ];
const REDONDO = [ "..ooo..", ".ollmo.", "ollmmmo", "olmmmso", "ommmsso", ".omsso.", "..ooo.." ];
const PAPEL = [ "ooooooooo", "olllllllo", "olmlllmlo", "olllmmllo", "ommmmmmmo", "ooooooooo" ];
const ESTRELLA = [ "...o...", "..olo..", "ooolooo", "olllmmo", ".olmmo.", "olmomso", "oo...oo" ];

export const HALLAZGOS = {
    depto: { que: "plum petal", como: "cae", col: { o: "#7a3048", l: "#ffd6e0", m: "#f09ab4", s: "#cc6888" }, dib: PETALO },
    te: { que: "tea leaf", como: "cae", col: { o: "#24462c", l: "#b8dc80", m: "#7cb058", s: "#4c8040" }, dib: HOJA },
    bote: { que: "gull feather", como: "cae", col: { o: "#4a5c6c", l: "#ffffff", m: "#dce8ec", s: "#a4b8c0" }, dib: [ ".....oo", "...oolo", "..olllo", ".ollmo.", "olmso..", "oso....", "o......" ] },
    cabana: { que: "snowflake", como: "cae", col: { o: "#5c88ac", l: "#ffffff", m: "#cfe8f6" }, dib: [ "...o...", ".o.l.o.", "..lml..", "olmlmlo", "..lml..", ".o.l.o.", "...o..." ] },
    finca: { que: "coffee cherry", como: "rueda", col: { o: "#5a1418", l: "#ff9480", m: "#d8383c", s: "#981c28", v: "#5c8c3c" }, dib: [ "...vv.", "..ov..", ".ollo.", "olmmmo", "ommmso", "omsso.", ".ooo.." ] },
    guatape: { que: "yellow butterfly", como: "flota", col: { o: "#6c4414", l: "#fff0a0", m: "#f8cc38", s: "#dc9820", n: "#2c1c18" }, dib: [ "oo...oo", "olonolo", "olmnmlo", ".omnmo.", ".osnso.", "..ono.." ], b: [ ".......", "..ono..", "..lnl..", "..mnm..", "..sns..", "..ono.." ] },
    cartagena: { que: "bougainvillea", como: "cae", col: { o: "#74144c", l: "#ff9cd0", m: "#e84498", s: "#ac2470", c: "#fff4c0" }, dib: [ "..ooo..", ".olmmo.", "olmmmmo", "ommcmso", ".omsso.", "..ooo.." ] },
    chunjie: { que: "red envelope", como: "cae", col: { o: "#641014", l: "#f45048", m: "#cc2830", c: "#ffd868" }, dib: [ "oooooo", "ollllo", "omccmo", "omccmo", "ommmmo", "ommmmo", "oooooo" ] },
    libreria: { que: "ginkgo leaf", como: "cae", col: { o: "#885418", l: "#ffe888", m: "#f4bc3c", s: "#d08c24" }, dib: [ ".oo.oo.", "ollollo", "olmmmmo", ".ommso.", "..oso..", "...o...", "...o..." ] },
    observatorio: { que: "shooting star", como: "flota", col: { o: "#8c5c2c", l: "#fff8d0", m: "#ffd860" , s: "#e8a83c" }, dib: ESTRELLA },
    ceramica: { que: "glazed bead", como: "rueda", col: { o: "#24405c", l: "#c4e4f0", m: "#6c9cc0", s: "#40688c" }, dib: [ "..ooo..", ".ollmo.", "ollmmmo", "olmommo", "ommmsso", ".omsso.", "..ooo.." ] },
    expreso: { que: "train ticket", como: "cae", col: { o: "#5c3c24", l: "#fff0c8", m: "#cc6040" }, dib: [ ".ooooooo.", "olllmlllo", ".olmmmlo.", "olllmlllo", ".ooooooo." ] },
    panaderia: { que: "bread roll", como: "rueda", col: { o: "#6c3c1c", l: "#ffdc98", m: "#e0a050", s: "#b87034" }, dib: [ "..ooooo..", ".ollmllo.", "olmmlmmmo", "ommmmmsso", ".ooooooo." ] },
    ovni: { que: "moon crystal", como: "flota", col: { o: "#1c5c50", l: "#e4fff0", m: "#74e8b8", s: "#38b088" }, dib: [ "..oo..", ".olmo.", "ollmso", "olmmso", "ommsso", ".omso.", "..oo.." ] },
    correo: { que: "airmail letter", como: "cae", col: { o: "#38506c", l: "#fffaf0", m: "#d84c4c" }, dib: PAPEL },
    discos: { que: "single record", como: "rueda", col: { o: "#14141c", l: "#74748c", m: "#30303c", s: "#20202c", c: "#f08c3c" }, dib: [ "..ooooo..", ".olmmmmo.", "olmmmmmmo", "ommcccmmo", "ommcocmmo", "ommcccmmo", "ommmmmslo", ".ommmslo.", "..ooooo.." ] },
    invernadero: { que: "dandelion seed", como: "flota", col: { o: "#a8b8a4", l: "#ffffff", s: "#74583c" }, dib: [ "l.l.l.l", ".lolol.", "..lol..", "...o...", "...o...", "...s...", "...s..." ] },
    pintura: { que: "paint tube", como: "rueda", col: { o: "#34344c", l: "#f4f4fc", m: "#5080dc", s: "#3454a4" }, dib: [ ".oooooooo.", "olllmmmmoo", "olllmmmmso", ".oooooooo." ] },
    barichara: { que: "big-bottomed ant", como: "camina", col: { o: "#3c1814", l: "#c06c40", m: "#8c3c24" }, dib: [ ".ooo...o.o", "olmmoooooo", "ommmoomoo.", ".ooo.o.o.." , ".o..o.o.o." ], b: [ ".ooo..o.o.", "olmmoooooo", "ommmoomoo.", ".ooo.o.o..", "..o.o.o.o." ] },
    wuzhen: { que: "indigo cloth", como: "cae", col: { o: "#142c50", l: "#ecf4fc", m: "#3464a0", s: "#244878" }, dib: [ "ooo..ooo.", "ommoommmo", "omlmmmlmo", "ommmlmmso", ".omsoosso", "..oo..oo." ] },
    relojeria: { que: "brass gear", como: "rueda", col: { o: "#5c3c14", l: "#ffe898", m: "#d8a840", s: "#a47424" }, dib: [ "...ooo...", ".ooolooo.", ".olllmmo.", "oolooomoo", "olmo.omso", "oomooosoo", ".ommmsso.", ".ooosooo.", "...ooo..." ] },
    arbol: { que: "acorn", como: "rueda", col: { o: "#482c18", l: "#f0bc70", m: "#c08440", s: "#8c5828", c: "#6c4828" }, dib: [ "...o...", ".occco.", "occccco", "ooooooo", "olmmmso", ".ommso.", "..oso..", "...o..." ] },
    botica: { que: "star anise", como: "rueda", col: { o: "#4c2414", l: "#d08c54", m: "#985430", c: "#f0c078" }, dib: [ "...o...", ".oolmo.", ".ommmo.", "olmcmlo", ".ommmo.", ".oomoo.", "...o..." ] },
    heladeria: { que: "cherry", como: "rueda", col: { o: "#640c24", l: "#ffb0b8", m: "#ec3450", s: "#ac1c3c", v: "#5c9448" }, dib: [ "....vv.", "...v...", "..oo...", ".olmoo.", "olmmmso", "ommmsso", ".omsso.", "..ooo.." ] },
    tayrona: { que: "little crab", como: "camina", col: { o: "#74201c", l: "#ff9c70", m: "#ec5c40", n: "#241414" }, dib: [ "oo.....oo", "ol.n.n.lo", ".ooooooo.", ".olmmmmo.", "oommmmmoo", ".o.o.o.o." ], b: [ ".oo...oo.", ".lon.nol.", ".ooooooo.", ".olmmmmo.", "oommmmmoo", "o.o...o.o" ] },
    submarino: { que: "sea bubble", como: "flota", col: { o: "#5ca4c8", l: "#ffffff", m: "#a8dcf0" }, dib: [ "..ooo..", ".oll.o.", "ol....o", "ol....o", "o....mo", ".o.mmo.", "..ooo.." ] },
    faro: { que: "scallop shell", como: "rueda", col: { o: "#7c3c3c", l: "#ffe4d4", m: "#f4a890", s: "#d07c6c" }, dib: [ "..ooooo..", ".olmlmlo.", "olmlmlmlo", "omlmlmlso", ".omlmlso.", "..osmso..", "..ooooo.." ] },
    costura: { que: "thread spool", como: "rueda", col: { o: "#4c2c20", l: "#f0c890", m: "#38a094", s: "#207064" }, dib: [ "ooooooo", "olllllo", ".ommso.", ".osmmo.", ".ommso.", "olllllo", "ooooooo" ] },
    suzhou: { que: "wisteria", como: "cae", col: { o: "#543874", l: "#ecd8ff", m: "#b48ce0", s: "#8860b8" }, dib: PETALO },
    xian: { que: "pomegranate", como: "rueda", col: { o: "#601820", l: "#ff9c7c", m: "#d84440", s: "#a0282c", c: "#f0b450" }, dib: [ "..c.c..", "..occ..", ".ollmo.", "ollmmmo", "ommmmso", "ommmsso", ".ooooo." ] },
    urumqi: { que: "grape", como: "rueda", col: { o: "#38204c", l: "#d4a8ec", m: "#8c50b0", s: "#603080" }, dib: [ ".ooo.", "ollmo", "olmmo", "ommso", ".ooo." ] },
    chaoshan: { que: "mandarin", como: "rueda", col: { o: "#84380c", l: "#ffd078", m: "#f49430", s: "#cc681c", v: "#4c8840" }, dib: [ "...vv..", "..ooo..", ".ollmo.", "ollmmmo", "olmmmso", "ommmsso", ".ooooo." ] },
    zhuhai: { que: "starfish", como: "camina", col: { o: "#8c3c1c", l: "#ffcc88", m: "#f48c4c", s: "#cc6430" }, dib: ESTRELLA },
    shanghai: { que: "loose pearl", como: "rueda", col: { o: "#74706c", l: "#ffffff", m: "#f0e4d8", s: "#c4b4ac" }, dib: REDONDO },
    chengdu: { que: "bamboo leaf", como: "cae", col: { o: "#2c5428", l: "#c4e87c", m: "#80bc4c", s: "#549038" }, dib: [ "......ooo", "...oollmo", ".oollmmo.", "olmmmso..", "osssoo...", "ooo......" ] },
    harbin: { que: "ice cube", como: "rueda", col: { o: "#4884ac", l: "#ffffff", m: "#c4ecfc", s: "#88c8e8" }, dib: [ "ooooooo", "olllmmo", "ollmmmo", "olmmmso", "ommmmso", "ommssso", "ooooooo" ] }
};

const tono = (hex, luz) => {
    const n = parseInt(hex.slice(1), 16);
    return `rgb(${[ n >> 16, n >> 8 & 255, n & 255 ].map((v, i) => Math.round(v * luz[i] / 255)).join(",")})`;
};

// x es el centro y piso la fila donde se apoya.
export function dibujarHallazgo(ctx, cuarto, { x, h, cuadro = 0 }, piso, luz = [ 255, 255, 255 ]) {
    const H = HALLAZGOS[cuarto];
    if (!H) return;
    const filas = cuadro % 2 && H.b || H.dib, x0 = Math.round(x) - (filas[0].length >> 1), y0 = piso - Math.round(h) - filas.length + 1;
    filas.forEach((fila, j) => {
        for (let i = 0; i < fila.length; i++) if (H.col[fila[i]]) {
            ctx.fillStyle = tono(H.col[fila[i]], luz);
            ctx.fillRect(x0 + i, y0 + j, 1, 1);
        }
    });
}

const DIBUJOS = {
    corazon: [ [ ".r.r.", "rwrrr", "rrrrr", ".rrr.", "..r.." ], { r: "#e84060", w: "#ffd6e0" } ],
    zeta: [ [ "zzz", "..z", ".z.", "z..", "zzz" ], { z: "#d8e0ff" } ],
    nota: [ [ "..oo", "..o.", "..o.", "ooo.", "ooo." ], { o: "#fff0a5" } ],
    onda: [ [ ".oo", "o..", "o..", "o..", ".oo" ], { o: "#9eeed6" } ],
    interroga: [ [ ".oo.", "o..o", "..o.", "....", "..o." ], { o: "#fff6e0" } ]
};

// Partículas de las rutinas. u va de 0 a 1 mientras vive; no guardan estado.
export function dibujarEfecto(ctx, { t, x, h, u = 0, dir = 1 }, piso) {
    const px = (dx, y, w, a, color) => {
        ctx.fillStyle = color;
        ctx.fillRect(Math.round(x + dx), piso - Math.round(h + y), w, a);
    };
    const D = DIBUJOS[t];
    if (D) D[0].forEach((fila, j) => {
        for (let i = 0; i < fila.length; i++) {
            const c = D[1][fila[dir < 0 ? fila.length - 1 - i : i]];
            if (c) px(i - 2, u * 12 + 4 - j, 1, 1, c);
        }
    });
    else if (t === "gota") px(dir * u * 9, 11 * Math.sin(Math.PI * u), u < .7 ? 2 : 1, u < .7 ? 2 : 1, u < .5 ? "#d8f4ff" : "#8cccec");
    else if (t === "humo") {
        const r = u < .2 || u > .75 ? 1 : 2;
        px(Math.round(1.5 * Math.sin(u * 7)) - (r >> 1), u * 14, r, r, u < .6 ? "#ffffff" : "#d4dce8");
    } else if (t === "fuego") px(0, Math.sin(u * 12) * 1.5, u < .7 ? 3 : 2, u < .7 ? 2 : 1, u < .35 ? "#fff0a5" : u < .7 ? "#f8b050" : "#e86a48");
    else if (t === "miga") px(dir * u * 6, 5 * Math.sin(Math.PI * u) * (1 - u), 1, 1, u < .5 ? "#e8f0b0" : "#98b85c");
    else if (t === "polvo") px(dir * u * 6, u * 3, u < .6 ? 3 : 2, u < .6 ? 2 : 1, "#f0ecd0");
    else if (t === "chispa") {
        const r = u < .25 || u > .75 ? 0 : 1;
        px(-r, 0, 1 + 2 * r, 1, "#fff0a5");
        px(0, r, 1, 1 + 2 * r, "#fff0a5");
    }
}

// La señal que el alien manda a la tele: estática y, enseguida, una carita que parpadea.
const CARITA = [ ".g.......g.", "..g.....g..", "..ggggggg..", ".ggggggggg.", "ggnngggnngg", "ggnngggnngg", ".ggggggggg.", "..ggnnngg..", "...ggggg..." ];
export function dibujarSenal(ctx, x0, y0, x1, y1, seg) {
    const w = x1 - x0 + 1, a = y1 - y0 + 1, t = Math.floor(seg * 10);
    ctx.fillStyle = "#10241c";
    ctx.fillRect(x0, y0, w, a);
    if (seg < .7) {
        for (let y = 0; y < a; y += 2) for (let x = 0; x < w; x += 2) {
            const r = (x * 7 + y * 13 + t * 31 + (x ^ y) * 5) % 11;
            if (r < 5) { ctx.fillStyle = r < 2 ? "#e8ffd8" : "#4c9c7c"; ctx.fillRect(x0 + x, y0 + y, 2, 1); }
        }
        return;
    }
    ctx.fillStyle = "#1c4434";
    for (let y = t % 4; y < a; y += 4) ctx.fillRect(x0, y0 + y, w, 1);
    const cx = x0 + (w - 11 >> 1), cy = y0 + (a - 9 >> 1) + (Math.floor(seg * 3) % 2), cierra = seg % 1.6 > 1.4;
    CARITA.forEach((fila, j) => {
        for (let i = 0; i < 11; i++) {
            if (fila[i] === ".") continue;
            const ojo = fila[i] === "n" && !(cierra && j < 6);
            ctx.fillStyle = ojo ? "#10241c" : "#9eeed6";
            ctx.fillRect(cx + i, cy + j, 1, 1);
        }
    });
}
