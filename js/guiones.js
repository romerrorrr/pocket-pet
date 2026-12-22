const TAU = Math.PI * 2;

const espera = p => ({
    t: "wait",
    p: p,
    ms: 0
});

const boton = {
    t: "boton"
};

const toca = (p, x = {}) => ({
    t: "tap",
    p: p,
    ...x
});

const traza = (ps, ms, x = {}) => ({
    t: "drag",
    ps: ps,
    ms: ms,
    libre: true,
    ...x
});

const termostato = (p, v, k = .5) => () => g => {
    const m = g.a + (g.b - g.a) * k;
    return v(g) < m ? {
        t: "seguir",
        pos: () => p,
        hasta: () => v(g) >= m + .02,
        luego: 20
    } : espera(p);
};

const circulo = (cx, cy, r, w, x = {}) => ({
    t: "seguir",
    pos: ms => [ cx + r * Math.cos(w * ms / 1e3), cy + r * (x.ry || 1) * Math.sin(w * ms / 1e3) ],
    ...x
});

const cuando = (p, si) => () => g => si(g) ? toca(p, {
    luego: 260
}) : espera(p);

const zigzag = (x0, x1, y0, y1, filas) => {
    const ps = [];
    for (let i = 0; i < filas; i++) {
        const y = y0 + (y1 - y0) * i / (filas - 1);
        ps.push(...i % 2 ? [ [ x1, y ], [ x0, y ] ] : [ [ x0, y ], [ x1, y ] ]);
    }
    return ps;
};

const ovalo = (cx, cy, rx, ry, filas) => {
    const ps = [];
    for (let i = 0; i < filas; i++) {
        const v = -1 + 2 * (i + .5) / filas, w = rx * Math.sqrt(1 - v * v), y = cy + ry * v;
        ps.push(...i % 2 ? [ [ cx + w, y ], [ cx - w, y ] ] : [ [ cx - w, y ], [ cx + w, y ] ]);
    }
    return ps;
};

const PUESTO = {
    machete: [ 150, 112 ],
    rebanar: [ 172, 110 ],
    tijera: [ 150, 104 ],
    flotan: [ 150, 78 ]
};

const propio = paso => {
    let ya = !PUESTO[paso.t];
    return g => {
        if (!ya) return ya = true, espera(PUESTO[paso.t]);
        const a = g.bot ? g.bot() : null;
        if (a && paso.t === "remojar_hoja") a.luego.ms -= 160;
        return a;
    };
};

const espiral = (cx, cy, r0, r1, vueltas, w) => ms => {
    const a = w * ms / 1e3, k = Math.min(1, a / (vueltas * TAU)), r = r0 + (r1 - r0) * k;
    return [ cx + r * Math.cos(a), cy + r * Math.sin(a) ];
};

export const GUIONES = {
    amasar: () => g => g.k > 1.02 && g.k < 1.1 ? toca([ 150, 104 ], {
        luego: 220
    }) : espera([ 150, 104 ]),
    estirar: () => g => ({
        t: "seguir",
        pos: ms => [ 150 + 26 * Math.sin(ms / 190), 104 + 44 * Math.sin(ms / 260) ],
        hasta: () => g.r >= g.meta - .6
    }),
    rellenar: () => g => ({
        t: "seguir",
        pos: () => [ 130, 108 ],
        hasta: () => g.f >= g.meta - .01
    }),
    verter: () => g => ({
        t: "seguir",
        pos: () => [ 226, 62 ],
        hasta: () => g.f >= g.meta - .01
    }),
    plegar: () => g => g.dif > -3 && g.dif < 6 ? toca([ 150, 104 ], {
        luego: 60
    }) : espera([ 150, 104 ]),
    cocinar: () => {
        let hechos = 0;
        return g => g.x >= g.meta - .06 && hechos <= g.fase ? (hechos++, {
            t: "boton",
            cuando: () => g.x >= g.meta
        }) : espera([ 262, 190 ]);
    },
    cortar: () => g => g.faltan.length ? traza([ [ g.faltan[0], 46 ], [ g.faltan[0], 160 ] ], 300) : null,
    revolver: () => g => ({
        t: "seguir",
        pos: () => g.meta()
    }),
    saltear: () => g => {
        let x0 = 0, tiro = 0;
        return {
            t: "seguir",
            pos: ms => {
                if (!ms) {
                    x0 = g.x;
                    return [ x0, 164 ];
                }
                if (g.vuelo) {
                    tiro = 1;
                    const d = g.vuelo;
                    return [ d.x0 + d.vx * Math.min(1, (performance.now() - g.t0 - d.t0) / 1e3 / (d.conLlama ? 1.6 : 1.2) * 1.5) * (d.conLlama ? 1.6 : 1.2), 118 ];
                }
                return [ x0, 164 - Math.min(48, ms * .4) ];
            },
            cuando: () => g.alto,
            hasta: ms => tiro && !g.vuelo && ms > 400
        };
    },
    lamian: () => g => g.libre ? traza([ [ 150, 105 ], [ 150 + g.dx, 105 ] ], 520, {
        final: 200
    }) : null,
    lavar: () => g => {
        let q = null, b = [ 150, 110 ];
        return {
            t: "seguir",
            pos: ms => {
                const m = g.manchas;
                if (m.length && (!q || !m.includes(q))) q = m.slice().sort((u, v) => Math.hypot(u.x - b[0], u.y - b[1]) - Math.hypot(v.x - b[0], v.y - b[1]))[0];
                if (q) b = [ b[0] + (q.x - b[0]) * .16, b[1] + (q.y - b[1]) * .16 ];
                return [ b[0] + 15 * Math.sin(ms / 45), b[1] + 3 * Math.sin(ms / 70) ];
            }
        };
    },
    espolvorear: () => g => Math.min(...g.cant) >= g.meta - .16 ? boton : {
        t: "seguir",
        pos: ms => {
            const k = ms / 1050 % 2;
            return [ 54 + 192 * (k < 1 ? k : 2 - k), 84 + 5 * Math.sin(ms / 160) ];
        },
        hasta: () => Math.min(...g.cant) >= g.meta - .16
    },
    dibujar: () => g => ({
        t: "seguir",
        pos: ms => {
            const f = Math.min(g.pts.length - 1, ms / 3e3 * (g.pts.length - 1)), i = Math.min(g.pts.length - 2, Math.floor(f)), u = f - i, a = g.pts[i], b = g.pts[i + 1];
            return [ a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u ];
        },
        hasta: ms => ms > 3150
    }),
    aplastar: () => g => g.g > g.meta + .03 ? toca([ 150, 92 ], {
        luego: 130
    }) : boton,
    agitar: () => () => ({
        t: "seguir",
        pos: ms => [ 150 + 52 * Math.sin(ms / 42), 104 ]
    }),
    enrollar: () => g => g.y >= g.y1 - 1 ? traza([ [ 150, 166 ], [ 150, 32 ] ], 900) : null,
    rallar: () => g => ({
        t: "seguir",
        pos: ms => [ g.x, (g.y0 + g.y1) / 2 - (g.y1 - g.y0) / 2 * Math.cos(ms / 170) ],
        max: 9e3
    }),
    pelar: () => g => circulo(g.cx, g.cy, g.r, 2.1),
    manga: () => g => {
        const q = g.sig;
        return q ? {
            t: "seguir",
            pos: () => [ q.x, q.y ],
            hasta: () => q.r >= g.meta - .2,
            luego: 90
        } : null;
    },
    apilar: () => {
        let antes = 0;
        return g => {
            if (g.x === null || g.x === undefined) return null;
            const v = g.x - antes;
            antes = g.x;
            return Math.abs(g.x + v - g.meta) < 2.2 ? toca([ 150, 110 ], {
                luego: 200
            }) : espera([ 150, 110 ]);
        };
    },
    bolitas: () => g => g.r < g.meta - .03 ? circulo(130, 104, 24, 11, {
        hasta: () => g.r >= g.meta - .01
    }) : boton,
    untar: () => g => ({
        t: "camino",
        ps: g.faltan.length > 24 ? ovalo(g.cx, g.cy, 74, 56, 6) : g.faltan.slice(0, 12).map(c => [ c.x, c.y ]).concat([ [ g.cx, g.cy ] ]),
        ms: 2600,
        libre: true
    }),
    romper: () => g => g.sig ? toca(g.sig, {
        luego: 260
    }) : null,
    elegir: () => g => g.sig ? {
        t: "dom",
        el: g.sig
    } : boton,
    torcer: () => g => circulo(g.cx, g.cy, 80, g.W0 * 1e3),
    cuchilla: () => g => traza([ [ 84, 112 ], [ 84 + (g.obj - g.r0) / g.k, 112 ] ], 420, {
        final: 120
    }),
    agua_fria: cuando([ 252, 60 ], g => g.f >= .915 && g.f < 1.05),
    leudar: () => {
        const ya = [ 0, 0 ];
        return g => {
            const i = g.k[1] / 1 >= g.k[0] && !ya[1] ? 1 : ya[0] ? 1 : 0, p = [ g.cx[i], g.y ];
            if (ya[i]) return null;
            if (g.k[i] >= 1.99) {
                ya[i] = 1;
                return toca(p, {
                    luego: 200
                });
            }
            return espera(p);
        };
    },
    exprimir: () => g => g.v < .1 ? {
        t: "seguir",
        pos: () => [ 150, 78 ],
        hasta: () => g.v >= (g.a + g.b) / 2 - .01,
        luego: 380
    } : null,
    mortero: () => {
        let u = 0;
        return (g, t) => g.prox && g.prox !== u && t >= g.prox - 12 ? (u = g.prox, toca([ 160, 78 ], {
            luego: 10
        })) : espera([ 160, 78 ]);
    },
    abrir: () => g => traza([ [ 160, 100 ], [ 160 + g.meta / 2 + 8, 100 ] ], (g.meta / 2 + 8) / (g.vlim * .55)),
    rodar: () => g => Math.min(...g.c) >= .8 ? boton : circulo(g.cx, g.cy, 62, 3.4, {
        hasta: () => Math.min(...g.c) >= .8,
        max: 11e3
    }),
    moler: () => g => g.v >= .65 ? boton : circulo(g.cx, g.cy, 40, 10, {
        hasta: () => g.v >= .65
    }),
    licuar: () => g => g.e > .12 ? espera([ 150, 176 ]) : {
        t: "seguir",
        pos: () => [ 150, 176 ],
        hasta: () => g.e >= .5,
        luego: 60
    },
    termometro: cuando([ 130, 130 ], g => g.T <= 80.6),
    aceite: termostato([ 150, 180 ], g => g.T),
    solos: termostato([ 150, 184 ], g => g.T),
    palmear: () => {
        let u = 0;
        return (g, t) => {
            const p = [ g.lado < 0 ? 64 : 236, 118 ];
            return t - u >= 430 ? (u = t, toca(p, {
                viaje: 0,
                luego: 0
            })) : espera(p);
        };
    },
    enroscar: () => g => ({
        t: "seguir",
        pos: ms => {
            const f = Math.min(g.pts.length - 1, ms / 3900 * g.pts.length), i = Math.floor(f), a = g.pts[i], b = g.pts[Math.min(g.pts.length - 1, i + 1)];
            return [ a[0] + (b[0] - a[0]) * (f - i), a[1] + (b[1] - a[1]) * (f - i) ];
        }
    }),
    desgranar: () => g => g.grumos[0] ? toca(() => g.grumos[0] ? [ g.grumos[0].x, g.grumos[0].y ] : [ 150, 100 ], {
        luego: 110
    }) : null,
    yemas: () => g => g.yemas[0] ? toca(() => g.yemas[0] ? [ g.yemas[0].x, g.yemas[0].y ] : [ 150, 100 ], {
        luego: 130
    }) : null,
    espesar: () => g => g.v >= .78 ? boton : circulo(g.cx, g.cy, 44, 9, {
        hasta: () => g.v >= .78
    }),
    remolino: () => {
        let gira = false;
        return g => (gira = !gira) ? circulo(g.cx, g.cy, 48, 11, {
            hasta: () => g.w >= .7,
            luego: 0
        }) : toca(g.bol, {
            luego: 500
        });
    },
    escurrir: () => () => ({
        t: "seguir",
        pos: ms => [ 150, 104 + 31 * Math.sin(ms / 95) ]
    }),
    marcar: () => g => {
        const q = g.guias[g.n];
        return q ? traza([ [ q.x1, q.y1 ], [ q.x2, q.y2 ] ], 330) : null;
    },
    banar: () => g => traza([ g.salsa, [ g.salsa[0] + 60, 120 ], g.meta ], 620, {
        agarra: 160,
        final: 120
    }),
    descascarar: () => g => {
        const q = g.segs[g.i];
        return q ? traza([ [ q.x, q.y ], [ q.x + 38 * Math.cos(q.r), q.y + 38 * Math.sin(q.r) ] ], 330) : null;
    },
    cono: () => g => traza([ [ 206, 96 ], [ 206 - (84 - g.obj) / g.k, 96 ] ], 700, {
        final: 200
    }),
    soasar: () => {
        let x = 150, i = 0;
        return g => i >= g.ns ? boton : {
            t: "seguir",
            pos: () => {
                if (g.h[i] >= .86) i++;
                const m = g.fx + g.w / 2 - (Math.min(i, g.ns - 1) + .5) * g.w / g.ns;
                x += Math.max(-3.4, Math.min(3.4, m - x));
                return [ x, 96 ];
            },
            hasta: () => i >= g.ns
        };
    },
    huecos: () => {
        let i = 0;
        return g => g.hoyos[i] ? {
            t: "seguir",
            pos: () => {
                const q = g.hoyos[Math.min(i, g.hoyos.length - 1)];
                return [ q.x, q.y ];
            },
            hasta: ms => ms > 120 && g.f >= .91 && ++i > 0,
            luego: 40
        } : null;
    },
    balanza: () => {
        let y = 0;
        return g => y ? null : (y = 1, {
            t: "seguir",
            pos: () => [ 226, 66 ],
            hasta: () => g.m + g.aire >= g.obj
        });
    },
    huevo: () => {
        let u = 0;
        return (g, t) => {
            const f = .5 - .5 * Math.cos(TAU * (t - g.tBase) / g.P), sube = Math.sin(TAU * (t - g.tBase) / g.P) > 0;
            return sube && f > g.mid - .04 && f < g.mid + .06 && t - u > 900 && t > g.tBase ? (u = t, 
            toca([ 150, 80 ], {
                luego: 0
            })) : espera([ 150, 80 ]);
        };
    },
    prensar: () => g => g.p < .05 ? {
        t: "seguir",
        pos: () => [ 130, 70 ],
        hasta: () => g.p >= (g.a + g.b) / 2 - .03,
        luego: 300
    } : null,
    picar: () => {
        let u = 0;
        return (g, t) => {
            const p = [ g.lado < 0 ? 112 : 188, 104 ];
            return t - u >= 285 ? (u = t, toca(p, {
                viaje: 0,
                luego: 0
            })) : espera(p);
        };
    },
    espumar: () => g => g.espumas[0] ? toca([ g.espumas[0].x, g.espumas[0].y ], {
        luego: 60
    }) : null,
    sacudir: () => () => ({
        t: "seguir",
        pos: ms => [ 150 + 32 * Math.sin(ms / 110), 96 ]
    }),
    limpiar: () => g => g.bits[0] ? toca([ g.bits[0].x, g.bits[0].y ], {
        luego: 60
    }) : null,
    brotes: () => {
        const l = [];
        return g => {
            const q = g.brotes.find((b, i) => b.bueno && !l.includes(i));
            if (!q) return null;
            l.push(g.brotes.indexOf(q));
            return traza([ [ q.x, q.y + 12 ], [ q.x, q.y - 26 ] ], 260);
        };
    },
    red: () => g => ({
        t: "seguir",
        pos: () => [ g.fx + g.vx * 16, g.fy + g.vy * 16 ],
        hasta: ms => ms > 1300
    }),
    palillo: cuando([ 150, 108 ], g => g.c >= .96),
    aceite_tibio: () => g => {
        const q = g.cams.slice().sort((a, b) => a.listo - b.listo)[0];
        return q ? g.t >= q.listo + 40 ? toca([ q.x, q.y ], {
            viaje: 90,
            luego: 10
        }) : espera([ q.x, q.y ]) : null;
    },
    raspar: () => () => traza([ [ 40, 66 ], [ 262, 68 ] ], 1100),
    tapita: () => {
        let u = 0;
        return (g, t) => t - u > 650 && Math.abs(g.off) < 1.6 ? (u = t, toca([ 150, 64 ], {
            luego: 0
        })) : espera([ 150, 64 ]);
    },
    volar: () => () => traza([ [ 52, 70 ], [ 196, 118 ] ], 330),
    flotar: cuando([ 150, 118 ], g => g.tUlt && g.t >= g.tUlt + 220),
    escaldar: () => g => circulo(g.cx, g.cy, 34, 7),
    transparente: cuando([ 150, 112 ], g => g.k >= .96),
    ventanita: cuando([ 150, 112 ], g => g.k >= .57),
    sin_abrir: cuando([ 150, 112 ], g => g.k >= .99),
    laminar: () => g => g.sig === "up" ? traza([ [ 150, 140 ], [ 150, 64 ] ], 260) : g.sig === "down" ? traza([ [ 150, 64 ], [ 150, 140 ] ], 260) : traza([ [ 104, 102 ], [ 196, 102 ] ], 260),
    hojas: () => g => g.t0 === null ? toca([ 130, 110 ], {
        luego: 200
    }) : (g.t - g.t0) / g.T >= .99 ? toca([ 130, 110 ], {
        luego: 420
    }) : espera([ 130, 110 ]),
    budare: cuando([ 150, 116 ], g => (g.t - g.t0) / g.T >= .99),
    bolsa: () => g => traza([ [ g.cx, g.cy - 54 ], [ g.cx, g.cy + 54 ] ], 700, {
        final: 160
    }),
    gelatina: cuando([ 150, 110 ], g => g.amp <= .06),
    desmechar: () => () => traza([ [ 74, 104 ], [ 228, 104 ] ], 330),
    remojar: () => g => {
        let sale = 0;
        return {
            t: "seguir",
            pos: ms => {
                if (g.k >= .96) sale = 1;
                return [ 150, sale ? 60 : 60 + Math.min(72, ms * .22) ];
            },
            hasta: ms => sale && g.k === 0,
            luego: 260
        };
    },
    armar: () => g => toca([ g.sig.x, g.sig.y ], {
        luego: 300
    }),
    queso: () => g => traza([ [ 150, 152 ], [ 150, 152 - g.meta - 12 ] ], (g.meta + 12) / (g.vlim * .7)),
    tostar: () => g => g.r >= .73 ? boton : {
        t: "seguir",
        pos: ms => [ g.cx + 34 * Math.sin(ms / 110), 112 ],
        hasta: () => g.r >= .73
    },
    pelusa: () => g => ({
        t: "camino",
        ps: ovalo(g.cx, g.cy, 56, 54, 7),
        ms: 2500,
        libre: true
    }),
    gota: () => {
        let n = 0;
        return g => !n && g.k >= .45 ? (n = 1, toca([ 220, 120 ], {
            luego: 500
        })) : n === 1 && g.k >= .96 ? (n = 2, toca([ 220, 120 ])) : espera([ 220, 120 ]);
    },
    pitillo: () => g => traza([ [ g.cx, 48 ], [ g.cx, 132 ] ], 130, {
        agarra: 0,
        final: 0
    }),
    voltear: () => () => traza([ [ 150, 158 ], [ 150, 68 ] ], 104, {
        agarra: 0,
        final: 0
    }),
    extender: () => g => {
        let a = 0, u = 0, r = 18;
        return {
            t: "seguir",
            pos: ms => {
                const m = (Math.min(5, g.anillo || 1) + .5) * 12.33;
                r += Math.max(-1, Math.min(1, m - r));
                a += (ms - u) * .42 / Math.max(10, r);
                u = ms;
                return [ g.cx + r * Math.cos(a), g.cy + r * Math.sin(a) ];
            }
        };
    },
    helado: () => g => traza([ [ 56, 138 ], [ 56 + g.obj, 138 ] ], 700, {
        final: 120
    }),
    una_direccion: () => g => circulo(g.cx, g.cy, 34, 11, {
        ry: .55
    }),
    tofu: () => {
        let i = 0;
        return g => i < g.guias.length ? traza([ [ g.guias[i], 74 ], [ g.guias[i++], 158 ] ], 84 / (g.vlim * .62)) : null;
    },
    pintar: () => g => ({
        t: "seguir",
        pos: espiral(g.cx, g.cy, 2, 44, 4.2, 6),
        hasta: ms => ms > 4900
    }),
    glasear: () => g => g.dy !== null && g.dy < 3 && g.dy > -5 ? toca([ 150, 116 ], {
        luego: 120
    }) : espera([ 150, 116 ]),
    blanquear: () => g => {
        let t1 = 0;
        return {
            t: "seguir",
            pos: ms => {
                if (g.k >= .88 && !t1) t1 = ms;
                return t1 ? [ Math.min(220, 92 + (ms - t1) * .4), 130 ] : [ 150 - Math.min(58, ms * .2), 42 + Math.min(88, ms * .3) ];
            }
        };
    },
    despegar: () => g => circulo(g.cx, g.cy, 46, 11, {
        ry: .6
    }),
    rizar: () => g => circulo(g.cx, g.cy, 62, 2.5),
    chile: () => g => ({
        t: "seguir",
        pos: () => [ 220, 48 ],
        hasta: () => g.v >= (g.a + g.b) / 2 - .01
    }),
    aplaudir: () => g => g.lado < 0 ? traza([ [ 36, 112 ], [ 104, 112 ] ], 220) : traza([ [ 264, 112 ], [ 196, 112 ] ], 220),
    soya: () => g => g.soy < (g.a + g.b) / 2 - .02 ? {
        t: "seguir",
        pos: () => [ 236, 54 ],
        hasta: () => g.soy >= (g.a + g.b) / 2 - .01
    } : g.mezcla < 1.02 ? {
        t: "seguir",
        pos: ms => [ g.cx + 44 * Math.sin(ms / 130), g.cy + 5 * Math.sin(ms / 90) ],
        hasta: () => g.mezcla >= 1.05
    } : boton,
    masaje: () => g => ({
        t: "camino",
        ps: ovalo(g.cx, g.cy, 70, 46, 5),
        ms: 2600,
        libre: true
    }),
    pulpa: () => {
        let i = 0;
        return g => {
            const x = g.mitades[i++ % 2];
            return {
                t: "seguir",
                pos: espiral(x, 100, 4, 28, 3, 8),
                hasta: ms => ms > 2900
            };
        };
    },
    flor: () => {
        let u = 0;
        return (g, t) => {
            const d = Math.sin((t - g.t0) / g.P * TAU - g.sitio), c = Math.cos((t - g.t0) / g.P * TAU - g.sitio);
            return t - u > 250 && c > 0 && Math.abs(d + .02) < .06 ? (u = t, toca([ 150, 96 ], {
                luego: 0
            })) : espera([ 150, 96 ]);
        };
    },
    arequipe: () => g => g.v >= .84 ? boton : circulo(g.cx, g.cy, 46, 13, {
        ry: .7,
        hasta: () => g.v >= .84
    }),
    giro: () => g => Math.min(...g.panes.map(x => x.d)) >= .86 ? boton : circulo(g.cx, g.cy, 50, 9, {
        hasta: () => Math.min(...g.panes.map(x => x.d)) >= .86
    }),
    inclinar: () => g => {
        const ys = [ 14, 44, 76, 106 ], ps = [];
        ys.forEach((y, k) => ps.push(...k % 2 ? [ [ g.x0 + 170, g.y0 + y ], [ g.x0 + 10, g.y0 + y ] ] : [ [ g.x0 + 10, g.y0 + y ], [ g.x0 + 170, g.y0 + y ] ]));
        let i = 0, b = [ 150, 100 ], ult = 0;
        return {
            t: "seguir",
            pos: ms => {
                let m;
                if (i < ps.length) {
                    m = ps[i];
                    if (Math.hypot(g.pos[0] - m[0], g.pos[1] - m[1]) < 6 || ms - ult > 1500) {
                        i++;
                        ult = ms;
                    }
                } else {
                    const c = g.celdas.reduce((p, q) => q.t < p.t ? q : p);
                    m = [ g.x0 + (c.i + .5) * g.cw, g.y0 + (c.j + .5) * g.ch ];
                }
                b = [ b[0] + (m[0] - b[0]) * .3, b[1] + (m[1] - b[1]) * .3 ];
                return b;
            }
        };
    },
    raspar_rollo: () => g => ({
        t: "seguir",
        pos: ms => [ 150, Math.max(g.y1 - 2, g.y0 - 4 - (g.va + g.vb) / 2 * ms) ]
    }),
    envolver: () => {
        let i = 0;
        return g => i < g.orden.length ? traza([ g.puntas[g.orden[i++]], [ g.cx, g.cy ] ], 420) : null;
    },
    inflar: () => g => g.r >= g.obj - 2 ? boton : {
        t: "hold",
        p: [ 150, 100 ],
        ms: g.obj - g.r >= 6.5 ? 460 : Math.max(140, 450 * (g.obj - g.r) / 6.5)
    },
    porcionar: () => {
        let i = 1;
        return g => i < g.n ? toca([ g.x0 + (g.x1 - g.x0) * i++ / g.n, 104 ], {
            luego: 260
        }) : null;
    },
    cachetes: () => {
        let i = 0;
        return g => {
            const b = g.bollos[Math.floor(i / 2)];
            return b ? toca([ b[0] + (i++ % 2 ? 22 : -22), b[1] + 10 ], {
                luego: 320
            }) : null;
        };
    },
    levantar: () => g => traza([ [ g.olla, 140 ], [ g.olla, g.alto - 10 ], [ g.bol, g.alto - 4 ] ], 1100),
    cuchara_plana: () => g => traza([ [ 52, g.sup + g.banda / 2 ], [ 214, g.sup + g.banda / 2 ] ], 760),
    wonton: () => g => {
        const q = g.pasos[g.fase()];
        return q ? traza([ q.de, q.a ], 360) : null;
    },
    equilibrar: () => g => Math.abs(g.v()) < .02 && Math.abs(g.obj()) < .08 ? boton : g.obj() < -.08 ? toca([ 254, 130 ], {
        luego: 380
    }) : g.obj() > .08 ? toca([ 46, 130 ], {
        luego: 380
    }) : espera([ 150, 150 ]),
    deslizar: () => g => ({
        t: "seguir",
        pos: () => [ g.ax() - 10, 60 ]
    }),
    desmoronar: () => {
        let i = 0, b = 0;
        return g => {
            if (b) {
                b = 0;
                return boton;
            }
            const q = g.trozos[i];
            if (!q) return null;
            i++;
            b = 1;
            return {
                t: "frotar",
                p: [ q.x, q.y ],
                amp: 12,
                n: Math.round(g.obj / 2),
                vel: 110
            };
        };
    },
    hervor: () => g => g.temp() < (g.a + g.b) / 2 ? {
        t: "seguir",
        pos: () => [ 150, 186 ],
        hasta: () => g.temp() >= (g.a + g.b) / 2,
        luego: 0
    } : espera([ 150, 186 ]),
    pulsos: () => () => ({
        t: "hold",
        p: [ 150, 172 ],
        ms: 220
    }),
    chicharron: () => g => {
        const q = g.piezas.find(z => !z.hecho && z.p >= .9);
        return q ? toca([ q.x, q.y ], {
            viaje: 120,
            luego: 0
        }) : null;
    },
    armar_bandeja: () => {
        const o = [ "arroz", "frijol", "huevo", "chicharron", "maduro", "aguacate", "arepa" ];
        let i = 0;
        return g => {
            const id = o[i++], a = g.tray.find(x => x.id === id), b = g.cosas.find(x => x.id === id);
            return a && b ? traza([ [ a.x, a.y ], [ b.x, b.y ] ], 520) : null;
        };
    }
};

for (const t of [ "mezclar_maiz", "aplanar", "banar_arepa", "ranura", "sellar", "gelatina_caldo", "acomodar", "agua_borde", "topping", "tronco", "papelitos", "no_abrir", "machete", "trapo", "escarchar", "batir", "camarones", "zigzag", "amasar_queso", "horno", "molinillo", "lamina", "puntito", "flotan", "fondo", "calado", "huevo_leche", "tijera", "cucharon", "escaldar_masa", "boca_tigre", "rebozar", "escurrir_aceite", "azucar", "colar", "hielo", "remojar_hoja", "capas", "abrir_hoja", "molino", "prensar_bolsa", "cuajar", "rebanar", "bambu", "xuecai", "frijoles", "tajadas", "huevo_frito" ]) GUIONES[t] = propio;