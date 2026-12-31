// El gesto especial de cada mascota: qué cuadro va en cada momento y por dónde se mueve.
// Lo usan el jardín (al doble de tamaño) y el cuarto. Los cuadros están en assets/mascotas/t_<id>_<piel>.png
// y se dibujan con herramientas/arte/gestos_mascotas.py. Las medidas son píxeles del dibujo, sin agrandar.
//   n: cuadro propio del gesto. b: cuadro de la tira normal. rot: cuartos de vuelta.
//   alt: altura sobre el piso. dx: cuánto se corre hacia el lado del gesto. dir: -1 si mira al revés.
const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const tramo = (t, a, b) => lim((t - a) / (b - a));
const suave = u => u * u * (3 - 2 * u);
const arco = u => Math.sin(Math.PI * lim(u));
const turno = (t, seg, lista) => lista[Math.floor(t / seg) % lista.length];
const pose = (n, alt = 0, dx = 0, mas = {}) => ({ n, alt, dx, rot: 0, ...mas });
const normal = (b, alt = 0, dx = 0, mas = {}) => ({ b, alt, dx, rot: 0, ...mas });

function gato(t) {
    const u = tramo(t, .24, 1.12), alt = 27 * arco(u), dx = 16 * u;
    if (t < .24) return pose(0);
    if (u < .22) return pose(1, alt, dx);
    if (u < .78) return pose(2, alt, dx, { rot: -Math.floor(tramo(u, .22, .78) * 4.99) });
    if (u < 1) return pose(3, alt, dx);
    if (t < 1.28) return pose(0, 0, dx);
    // Aterriza, se sienta y saluda con la patita.
    return t > 1.45 && Math.floor((t - 1.45) / .22) % 2 === 0 ? pose(4, 0, dx) : normal(3, 0, dx);
}

function perro(t) {
    if (t < .25) return pose(0);
    if (t < .5) return pose(3, 0, 8 * tramo(t, .25, .5));
    if (t < 2.1) return pose(turno(t, .14, [ 1, 2 ]), 0, 8 + turno(t, .28, [ 0, 1, 0, -1 ]));
    if (t < 2.35) return pose(3, 0, 8 + 8 * tramo(t, 2.1, 2.35));
    if (t < 2.55) return pose(4, 0, 16);
    return normal(3, t < 2.8 ? 4 * arco(tramo(t, 2.55, 2.8)) : 0, 16);
}

function serpiente(t) {
    return pose(turno(t, .3, [ 1, 0, 1, 2, 3, 4, 1, 5, 1, 0, 3, 2 ]));
}

function panda(t) {
    const u = tramo(t, .22, 1.3), dx = 36 * u;
    if (t < .22) return pose(0);
    if (u < 1) return pose(1, 3 * Math.abs(Math.sin(u * Math.PI * 4)), dx, { rot: Math.floor(u * 8) });
    if (t < 1.45) return pose(0, 0, dx);
    return pose(turno(t - 1.45, .24, [ 2, 3 ]), 0, dx);
}

function dragon(t) {
    const u = t / 4.2, env = suave(tramo(u, 0, .16)) * suave(tramo(1 - u, 0, .16));
    const a = tramo(u, .08, .92) * Math.PI * 2;
    if (env < .04) return normal(7);
    return pose(turno(t, .13, [ 0, 1, 2, 3 ]), env * (22 + 5 * Math.sin(a * 2)), 14 * (1 - Math.cos(a)), { dir: Math.sin(a) < -.02 ? -1 : 1 });
}

function alien(t) {
    if (t < .25) return pose(0);
    const env = suave(tramo(t, .35, 1)) * suave(tramo(4 - t, .25, .9));
    const alt = env * (12 + 2 * Math.sin(t * 5));
    return pose(t > 1.9 && t < 2.8 ? 2 : 1, alt);
}

function nutria(t) {
    if (t < .22) return normal(4);
    return t > 3 ? pose(t < 3.7 && turno(t, .14, [ 0, 1 ]) ? 2 : 0) : pose(turno(t, .17, [ 0, 1 ]));
}

function conejo(t) {
    const salto = t < 1.2 ? 0 : 1, q = salto ? t - 1.2 : t, u = tramo(q, .18, 1.02);
    if (t >= 2.4) return normal(3);
    const alt = 28 * arco(u), dx = salto ? 20 * (1 - u) : 20 * u, dir = salto ? -1 : 1;
    if (u <= 0 || u >= 1) return pose(0, 0, dx, { dir });
    if (u < .26) return pose(1, alt, dx, { dir });
    if (u < .76) return pose(turno(u - .26, .125, [ 2, 3 ]), alt, dx, { dir });
    return pose(4, alt, dx, { dir });
}

function buho(t) {
    if (t < 2.3) {
        const u = t / 2.3, env = suave(tramo(u, 0, .3)) * suave(tramo(1 - u, 0, .3));
        const n = turno(t, .09, [ 0, 1, 2, 1 ]);
        return pose(n, env * 24 + (n === 2 ? 1 : 0), 9 * (1 - Math.cos(u * Math.PI * 2)));
    }
    if (t < 2.5) return normal(0);
    // La cabeza da la vuelta completa y el cuerpo no se mueve.
    if (t < 3.5) return [ pose(3), pose(4), pose(5), normal(0), normal(2) ][Math.floor((t - 2.5) / .2)];
    return normal(turno(t, .16, [ 0, 2 ]));
}

// Retreat, bud, peek out, bloom and fold the petals.
function tortuguita(t) {
    if(t<.18)return normal(2);
    if(t<.39)return pose(0);
    if(t<1.12)return pose(1);
    if(t<1.50)return pose(2);
    if(t<1.78)return pose(3);
    if(t<3.45)return pose(turno(t,.32,[4,5]));
    if(t<3.7)return pose(3);
    return normal(3);
}

function armadillo(t) {
    const gira = dx => Math.floor(dx / 7);
    if (t < .2) return normal(4);
    if (t < 1.5) { const dx = 42 * Math.sin(tramo(t, .2, 1.5) * Math.PI / 2); return pose(0, 0, dx, { rot: gira(dx) }); }
    // Rebota, se aplasta un poquito, y se asoma a ver si ya pasó todo.
    if (t < 1.95) { const u = tramo(t, 1.5, 1.95), dx = 42 - 12 * u; return pose(0, 13 * arco(u), dx, { rot: gira(dx) }); }
    if (t < 2.07) return pose(1, 0, 30);
    if (t < 2.27) return pose(0, 4 * arco(tramo(t, 2.07, 2.27)), 30);
    if (t < 2.45) return pose(1, 0, 30);
    if (t < 3.25) return pose(2, 0, 30 + (t < 2.75 ? turno(t, .1, [ 0, 1 ]) : 0));
    return normal(3, 0, 30);
}

export const GESTOS = {
    gato: { dur: 2.75, alcance: 16, eje: [ -.5, 11.5 ], en: gato, sonidos: [ [ .24, "perfecto4" ] ] },
    perro: { dur: 3.1, alcance: 16, eje: [ 0, 0 ], en: perro, sonidos: [ [ .5, "mimo" ] ] },
    serpiente: { dur: 3.6, alcance: 0, eje: [ 0, 0 ], en: serpiente, sonidos: [ [ 0, "campana" ] ] },
    panda: { dur: 2.9, alcance: 36, eje: [ -.5, 12.5 ], en: panda, sonidos: [ [ .22, "perfecto4" ] ] },
    dragon: { dur: 4.2, alcance: 28, eje: [ 0, 0 ], en: dragon, sonidos: [ [ .2, "poder" ] ] },
    alien: { dur: 4, alcance: 0, eje: [ 0, 0 ], en: alien, sonidos: [ [ .3, "poder" ] ] },
    nutria: { dur: 3.9, alcance: 0, eje: [ 0, 0 ], en: nutria, sonidos: [ [ .2, "campana" ] ] },
    conejo: { dur: 2.9, alcance: 20, eje: [ 0, 0 ], en: conejo, sonidos: [ [ .2, "perfecto4" ], [ 1.4, "perfecto4" ] ] },
    buho: { dur: 4, alcance: 18, eje: [ 0, 0 ], en: buho, sonidos: [ [ .1, "poder" ] ] },
    tortuguita: { dur: 4, alcance: 0, eje: [0,0], en: tortuguita, sonidos: [[1.78,"campana"]] },
    armadillo: { dur: 3.8, alcance: 42, eje: [ -.5, 10.5 ], en: armadillo, sonidos: [ [ .2, "perfecto4" ] ] }
};

const PIEDRA = [ ".oo.", "olmo", "omso", ".oo." ];
const PIEDRAS = [ { o: "#3b3a44", l: "#c9c6c4", m: "#918e96", s: "#6d6a76" }, { o: "#4a3630", l: "#e6c9a4", m: "#bb9470", s: "#8f6b52" }, { o: "#2f4348", l: "#bcdcd4", m: "#83aca8", s: "#5d8586" } ];
const PLANETA = [ "...ooo...", "..olmmo..", ".olmmmso.", "aommmmsoa", ".aaaaaaa.", "..osso...", "...ooo..." ];
const COL_PLANETA = { o: "#4a2c52", l: "#ffd9a8", m: "#f09a78", s: "#c86a70", a: "#fff0a5" };
const NOTA = [ "..ooo", "..o.o", "..o..", "ooo..", "ooo.." ];
const PLUMA = [ "..o", ".oo", "oo.", "o.." ];

// Partículas calculadas a partir del tiempo: no guardan estado y salen iguales en el jardín y en el cuarto.
export function efectosGesto(id, ctx, { x, piso, k, t, alt, lado, dir, capa }) {
    const G = GESTOS[id];
    x = Math.round(x);
    const px = (dx, y, w, h, color) => {
        ctx.fillStyle = color;
        ctx.fillRect(x + Math.round(dx) * k, piso - Math.round(y) * k, w * k, h * k);
    };
    const dib = (filas, col, dx, y) => filas.forEach((fila, j) => {
        for (let i = 0; i < fila.length; i++) if (col[fila[i]]) px(Math.round(dx) + i, Math.round(y) - j, 1, 1, col[fila[i]]);
    });
    // Donde estaba la mascota hace un rato, visto desde donde está ahora.
    const antes = cuando => lado * (G.en(Math.max(0, cuando)).dx - G.en(t).dx);
    const polvo = (cuando, dx) => {
        const u = tramo(t, cuando, cuando + .45);
        if (u <= 0 || u >= 1) return;
        const base = antes(cuando) + dx, w = u < .6 ? 3 : 2;
        px(base - 4 - u * 6, 2 + u * 3, w, w - 1, "#f0ecd0");
        px(base + 3 + u * 6, 2 + u * 3, w, w - 1, "#f0ecd0");
    };
    const chispa = (dx, y, u, color = "#fff0a5") => {
        const r = u < .25 || u > .75 ? 0 : 1;
        px(dx - r, y, 1 + 2 * r, 1, color);
        px(dx, y + r, 1, 1 + 2 * r, color);
    };
    if (id === "alien") {
        const u = suave(tramo(t, .35, 1)) * suave(tramo(4 - t, .25, .9));
        if (capa === 0) {
            // Rayo en trama, no en transparencia: se abre hacia el piso.
            for (let y = 0; y < alt + 3; y++) {
                const w = Math.round(7 + (alt - y) * .3), corre = Math.floor(t * 14);
                for (let i = -w; i <= w; i++) if ((i + w) % 2 === 0 && (y + corre) % 3 !== 0 && (i + y) % 2 === 0) px(i, y, 1, 1, y % 2 ? "#9eeed6" : "#e8ffd8");
            }
        } else if (u > 0) {
            // El planetita sale del piso, queda flotando sobre las antenas y vuelve a bajar.
            const a = (1 - u) * 20 * lado, y = u * (alt + 31 + 1.5 * Math.sin(t * 4)) + 5;
            dib(PLANETA, COL_PLANETA, a - 4, y);
            for (let i = 0; i < 4; i++) {
                const r = t * 3 + i * Math.PI / 2;
                if (u > .6) chispa(a + Math.cos(r) * 11, y - 3 + Math.sin(r) * 4, (t * 1.4 + i / 4) % 1);
            }
        }
        return;
    }
    if (id === "dragon" && capa === 0) {
        for (let i = 1; i < 9; i++) {
            const c = Math.floor(t / .16) * .16 - (i - 1) * .16, u = (t - c) / 1.3, g = c > .3 && G.en(c);
            if (!g || g.b != null || u > 1) continue;
            const r = u < .2 || u > .75 ? 1 : 2, dx = antes(c) - lado * (g.dir || 1) * 12, y = g.alt + 3;
            px(dx - r, y + r, 2 * r + 1, r + 1, "#ffffff");
            px(dx - r - 1, y + r - 1, 2 * r + 3, r, "#e8f4fc");
            px(dx - r, y, 2 * r + 1, 1, "#bcd8ec");
        }
        return;
    }
    if (capa === 0) return;
    if (id === "dragon") {
        const u = tramo(t, 1.65, 2.35);
        if (u > 0 && u < 1) for (let i = 0; i < 6; i++) {
            const v = (u * 3 + i / 6) % 1, dx = dir * (16 + v * 12);
            px(dx, alt + 13 + Math.sin(i * 2.4 + t * 9) * v * 3, v < .6 ? 2 : 1, v < .6 ? 2 : 1, v < .35 ? "#fff0a5" : v < .7 ? "#f8b050" : "#e86a48");
        }
    } else if (id === "nutria") {
        for (let i = 0; i < 3; i++) {
            if (t < .22) break;
            if (t > 3) { dib(PIEDRA, PIEDRAS[i], dir * [ -5, 0, 5 ][i] - 2 - dir * 2, 15 + (i === 1 ? 1 : 0)); continue; }
            const u = (t / 1.02 + i / 3) % 1, sube = u < .7, v = sube ? u / .7 : (u - .7) / .3;
            // Sube en arco de una pata a la otra y vuelve por abajo, de pata en pata.
            const dx = sube ? 6 - 14 * v : -8 + 14 * v, y = 20 + (sube ? 21 * arco(v) : 0);
            dib(PIEDRA, PIEDRAS[i], dir * dx - 2, y);
        }
    } else if (id === "serpiente") {
        for (let i = 0; i < 3; i++) {
            const u = (t / 1.5 + i / 3) % 1;
            if (t < .2 || t > 3.4) break;
            const a = [ -17, 15, -11 ][i] + Math.round(2 * Math.sin(u * 7 + i));
            dib(NOTA, { o: u > .85 ? "#c8b878" : "#fff0a5" }, a, 22 + u * 17);
        }
    } else if (id === "buho") {
        for (let i = 0; i < 4; i++) {
            const c = .5 + i * .4, u = tramo(t, c, c + 1.3);
            if (u <= 0 || u >= 1) continue;
            const g = G.en(c), y = (g.alt + 12) * (1 - u) + 1;
            dib(PLUMA, { o: i % 2 ? "#fff6e0" : "#d8c49c" }, antes(c) + (i % 2 ? 12 : -14) + 4 * Math.sin(u * 9), y + 3);
        }
    } else if (id === "gato") {
        polvo(.24, 0);
        polvo(1.12, 0);
        for (let i = 0; i < 3; i++) if (t > 1.5) chispa([ -15, 14, 11 ][i], [ 19, 24, 10 ][i], (t * 1.3 + i / 3) % 1);
    } else if (id === "conejo") {
        for (const c of [ .18, 1.02, 1.38, 2.22 ]) polvo(c, 0);
    } else if (id === "tortuguita" && t>1.78 && t<3.45) {
        for(let i=0;i<3;i++) {
            const u=(t-1.78-i*.22)/1.15;
            if(u>0&&u<1)chispa(dir*(-4+10*(i-1)),24+8*u,u);
        }
    } else if (id === "armadillo") {
        for (const c of [ .3, .5, .7, .95, 1.2, 1.95 ]) polvo(c, -lado * 6);
    } else if (id === "panda") {
        for (const c of [ .35, .75, 1.3 ]) polvo(c, 0);
        for (let i = 0; i < 3; i++) if (t > 1.5) chispa([ -18, 18, 0 ][i], [ 24, 22, 30 ][i], (t * 1.3 + i / 3) % 1);
    } else if (id === "perro" && t > .5 && t < 2.1) {
        const u = (t * 2) % 1;
        px(-lado * (12 + u * 4), 10 + u * 3, 1, 3, "#fff6e0");
        px(-lado * (15 + u * 4), 7 + u * 2, 3, 1, "#fff6e0");
    }
}
