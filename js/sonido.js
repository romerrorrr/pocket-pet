const CLAVE_PREF = "mochi_sonido";

let ctx = null;

let habilitado = true;

try {
    habilitado = localStorage.getItem(CLAVE_PREF) !== "0";
} catch (e) {
    habilitado = true;
}

let modoBase = "ambient";

let capturando = false;

let pegadoAlFinal = false;

function aplicarModo() {
    const tipo = capturando || pegadoAlFinal ? "play-and-record" : modoBase;
    try {
        if (navigator.audioSession && navigator.audioSession.type !== tipo) navigator.audioSession.type = tipo;
    } catch (e) {}
}

export function modoDeAudio(tipo) {
    modoBase = tipo;
    if (tipo !== "playback") pegadoAlFinal = false;
    aplicarModo();
}

export function capturaDeAudio(si) {
    capturando = !!si;
    if (capturando && modoBase === "playback") pegadoAlFinal = true;
    aplicarModo();
}

modoDeAudio("ambient");

export function contexto() {
    if (ctx) return ctx;
    const Constructor = window.AudioContext || window.webkitAudioContext;
    if (!Constructor) return null;
    try {
        ctx = new Constructor;
    } catch (e) {
        ctx = null;
    }
    return ctx;
}

function nota(frec, inicio, dur, {forma: forma = "square", vol: vol = .18, desliz: desliz = null} = {}) {
    const c = contexto();
    if (!c) return;
    const osc = c.createOscillator();
    const ganancia = c.createGain();
    osc.type = forma;
    osc.frequency.setValueAtTime(frec, inicio);
    if (desliz) osc.frequency.exponentialRampToValueAtTime(desliz, inicio + dur);
    ganancia.gain.setValueAtTime(1e-4, inicio);
    ganancia.gain.exponentialRampToValueAtTime(vol, inicio + .012);
    ganancia.gain.exponentialRampToValueAtTime(1e-4, inicio + dur);
    osc.connect(ganancia);
    ganancia.connect(c.destination);
    osc.start(inicio);
    osc.stop(inicio + dur + .02);
}

function ruido(inicio, dur, {vol: vol = .3, corte: corte = 1200} = {}) {
    const c = contexto();
    if (!c) return;
    const n = Math.max(1, Math.floor(c.sampleRate * dur));
    const b = c.createBuffer(1, n, c.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n) ** 2;
    const s = c.createBufferSource();
    s.buffer = b;
    const f = c.createBiquadFilter();
    f.type = "lowpass";
    f.frequency.setValueAtTime(corte, inicio);
    f.frequency.exponentialRampToValueAtTime(120, inicio + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(vol, inicio);
    g.gain.exponentialRampToValueAtTime(1e-4, inicio + dur);
    s.connect(f);
    f.connect(g);
    g.connect(c.destination);
    s.start(inicio);
    s.stop(inicio + dur + .02);
}

const ESCALA = [ 523, 587, 659, 784, 880, 1047, 1175, 1319 ];

const VOCES = {
    campana: t => {
        nota(523, t, 1.1, {
            forma: "sine",
            vol: .2
        });
        nota(1046, t, .8, {
            forma: "sine",
            vol: .08
        });
        nota(1568, t, .4, {
            forma: "triangle",
            vol: .04
        });
    },
    uva: t => {
        nota(880, t, .05, {
            forma: "triangle",
            vol: .14,
            desliz: 440
        });
        nota(1320, t + .05, .06, {
            forma: "square",
            vol: .05
        });
    },
    papel: t => {
        ruido(t, .18, {
            vol: .12,
            corte: 4e3
        });
    },
    crepitar: t => {
        for (let i = 0; i < 6; i++) ruido(t + i * .06 + Math.random() * .04, .04, {
            vol: .1 + Math.random() * .1,
            corte: 2500 + Math.random() * 3e3
        });
    },
    petardo: t => {
        ruido(t, .35, {
            vol: .5,
            corte: 1800
        });
        nota(90, t, .2, {
            forma: "sawtooth",
            vol: .12,
            desliz: 40
        });
    },
    cascabel: t => {
        for (let i = 0; i < 5; i++) nota(2093 + i % 2 * 300, t + i * .07, .08, {
            forma: "square",
            vol: .04
        });
    },
    fosforo: t => {
        ruido(t, .3, {
            vol: .25,
            corte: 5e3
        });
        nota(200, t + .05, .3, {
            forma: "sawtooth",
            vol: .04,
            desliz: 400
        });
    },
    comer: t => {
        nota(523, t, .08);
        nota(659, t + .09, .08);
        nota(784, t + .18, .12);
    },
    beber: t => {
        nota(440, t, .07, {
            forma: "triangle"
        });
        nota(660, t + .08, .14, {
            forma: "triangle"
        });
    },
    limpiar: t => {
        nota(880, t, .06, {
            forma: "triangle",
            vol: .12,
            desliz: 1600
        });
        nota(1046, t + .1, .06, {
            forma: "triangle",
            vol: .12,
            desliz: 1760
        });
        nota(1318, t + .2, .1, {
            forma: "triangle",
            vol: .12,
            desliz: 1980
        });
    },
    dormir: t => {
        nota(587, t, .16, {
            forma: "sine",
            vol: .14
        });
        nota(440, t + .16, .16, {
            forma: "sine",
            vol: .14
        });
        nota(330, t + .32, .26, {
            forma: "sine",
            vol: .14
        });
    },
    despertar: t => {
        nota(392, t, .1, {
            forma: "sine",
            vol: .14
        });
        nota(587, t + .1, .16, {
            forma: "sine",
            vol: .14
        });
    },
    medicina: t => {
        nota(659, t, .1, {
            forma: "sine"
        });
        nota(880, t + .12, .2, {
            forma: "sine"
        });
    },
    atrapar: t => nota(880, t, .1, {
        desliz: 1320,
        vol: .16
    }),
    mimo: t => {
        nota(660, t, .09, {
            forma: "sine",
            vol: .13
        });
        nota(990, t + .07, .14, {
            forma: "sine",
            vol: .11
        });
    },
    encuentro: t => {
        nota(523, t, .1);
        nota(659, t + .11, .1);
        nota(784, t + .22, .1);
        nota(1046, t + .33, .2);
    },
    descubrimiento: t => {
        nota(392, t, .12);
        nota(523, t + .12, .12);
        nota(659, t + .24, .12);
        nota(880, t + .36, .28);
    },
    hito: t => {
        nota(523, t, .1);
        nota(523, t + .11, .08);
        nota(784, t + .2, .1);
        nota(1046, t + .32, .32);
    },
    carta: t => {
        nota(698, t, .14, {
            forma: "sine",
            vol: .15
        });
        nota(880, t + .15, .14, {
            forma: "sine",
            vol: .15
        });
        nota(1174, t + .3, .3, {
            forma: "sine",
            vol: .13
        });
    },
    paso: t => nota(220, t, .04, {
        forma: "triangle",
        vol: .07
    }),
    obturador: t => {
        nota(1800, t, .03, {
            forma: "square",
            vol: .1,
            desliz: 900
        });
        nota(300, t + .04, .06, {
            forma: "triangle",
            vol: .12,
            desliz: 120
        });
    },
    impresora: t => {
        for (let i = 0; i < 6; i++) nota(i % 2 ? 180 : 240, t + i * .09, .05, {
            forma: "square",
            vol: .035
        });
    },
    moneda: t => {
        nota(988, t, .06, {
            forma: "square",
            vol: .07
        });
        nota(1319, t + .06, .16, {
            forma: "square",
            vol: .07
        });
    },
    compra: t => {
        nota(784, t, .07, {
            forma: "square",
            vol: .08
        });
        nota(988, t + .07, .07, {
            forma: "square",
            vol: .08
        });
        nota(1319, t + .14, .2, {
            forma: "triangle",
            vol: .12
        });
    },
    guardado: t => {
        nota(784, t, .07, {
            forma: "triangle",
            vol: .14
        });
        nota(1175, t + .08, .14, {
            forma: "triangle",
            vol: .14
        });
    },
    enganche: t => {
        nota(988, t, .05, {
            vol: .08
        });
        nota(1319, t + .06, .08, {
            vol: .08
        });
    },
    hallazgo: t => {
        [ 523, 659, 784, 1047, 1319, 1568 ].forEach((f, i) => nota(f, t + i * .07, .12, {
            vol: .11
        }));
    },
    tecla: t => nota(620 + Math.random() * 60, t, .025, {
        forma: "square",
        vol: .025
    }),
    hoja: t => {
        ruido(t, .16, {
            vol: .07,
            corte: 2600
        });
        nota(1760, t + .04, .03, {
            forma: "triangle",
            vol: .02
        });
    },
    grieta: t => {
        nota(160, t, .05, {
            forma: "sawtooth",
            vol: .08,
            desliz: 90
        });
        nota(1400, t + .02, .03, {
            forma: "square",
            vol: .04
        });
    },
    eclosion: t => {
        nota(392, t, .08, {
            vol: .1
        });
        nota(523, t + .08, .08, {
            vol: .1
        });
        nota(659, t + .16, .08, {
            vol: .1
        });
        nota(1047, t + .24, .3, {
            forma: "triangle",
            vol: .14
        });
    },
    tocar: t => nota(880, t, .03, {
        forma: "square",
        vol: .04
    }),
    tejo: t => {
        nota(110, t, .12, {
            forma: "triangle",
            vol: .22,
            desliz: 60
        });
        ruido(t, .08, {
            vol: .12,
            corte: 600
        });
    },
    ficha: t => {
        nota(1568, t, .05, {
            forma: "triangle",
            vol: .1
        });
        nota(2093, t + .03, .09, {
            forma: "triangle",
            vol: .07
        });
    },
    rana: t => {
        nota(180, t, .09, {
            forma: "sawtooth",
            vol: .14,
            desliz: 120
        });
        nota(200, t + .12, .12, {
            forma: "sawtooth",
            vol: .14,
            desliz: 130
        });
        nota(1319, t + .26, .1, {
            forma: "triangle",
            vol: .12
        });
        nota(1760, t + .34, .22, {
            forma: "triangle",
            vol: .12
        });
    },
    mecha: t => {
        ruido(t, .6, {
            vol: .5,
            corte: 3e3
        });
        nota(80, t, .35, {
            forma: "sawtooth",
            vol: .16,
            desliz: 40
        });
    },
    poder: t => {
        [ 659, 880, 1109, 1319 ].forEach((f, i) => nota(f, t + i * .05, .1, {
            forma: "triangle",
            vol: .14
        }));
        nota(1760, t + .2, .22, {
            forma: "sine",
            vol: .08
        });
    },
    tormenta: t => {
        ruido(t, .5, {
            vol: .22,
            corte: 900
        });
        [ 392, 494, 587, 784, 988 ].forEach((f, i) => nota(f, t + i * .08, .12, {
            vol: .09
        }));
    },
    apilar: t => {
        nota(196, t, .07, {
            forma: "triangle",
            vol: .2,
            desliz: 130
        });
        ruido(t, .05, {
            vol: .1,
            corte: 1600
        });
    },
    verter: t => {
        const f = 420 + Math.random() * 260;
        nota(f, t, .07, {
            forma: "sine",
            vol: .05,
            desliz: f * 1.5
        });
        nota(f * 1.4, t + .05, .05, {
            forma: "sine",
            vol: .035,
            desliz: f * 1.9
        });
    },
    hielo: t => {
        for (let i = 0; i < 4; i++) nota(2400 + Math.random() * 1400, t + i * .035 + Math.random() * .02, .05, {
            forma: "triangle",
            vol: .06
        });
        ruido(t, .06, {
            vol: .06,
            corte: 6e3
        });
    },
    agitar: t => {
        ruido(t, .07, {
            vol: .11,
            corte: 5200
        });
        nota(3100 + Math.random() * 500, t + .02, .03, {
            forma: "triangle",
            vol: .035
        });
    },
    cristal: t => {
        nota(2093, t, .3, {
            forma: "sine",
            vol: .09
        });
        nota(3136, t, .22, {
            forma: "sine",
            vol: .05
        });
        nota(4186, t + .01, .12, {
            forma: "sine",
            vol: .025
        });
    },
    brindis: t => {
        for (const d of [ 0, .09 ]) {
            nota(2349, t + d, .45, {
                forma: "sine",
                vol: .09
            });
            nota(3520, t + d, .3, {
                forma: "sine",
                vol: .05
            });
        }
        [ 523, 659, 784, 1047 ].forEach((f, i) => nota(f, t + .22 + i * .08, .16, {
            forma: "triangle",
            vol: .11
        }));
    },
    descorchar: t => {
        nota(300, t, .05, {
            forma: "sine",
            vol: .25,
            desliz: 900
        });
        ruido(t + .03, .35, {
            vol: .07,
            corte: 7e3
        });
    },
    licuadora: t => {
        nota(150 + Math.random() * 12, t, .14, {
            forma: "sawtooth",
            vol: .06
        });
        ruido(t, .14, {
            vol: .06,
            corte: 2600
        });
    },
    majar: t => {
        nota(130, t, .08, {
            forma: "triangle",
            vol: .18,
            desliz: 80
        });
        ruido(t, .07, {
            vol: .09,
            corte: 900
        });
    },
    farol: t => {
        nota(1175, t, .16, {
            forma: "sine",
            vol: .1
        });
        nota(1760, t + .06, .2, {
            forma: "sine",
            vol: .06
        });
    },
    ropa: t => {
        ruido(t, .12, {
            vol: .07,
            corte: 3200
        });
        nota(988, t + .08, .1, {
            forma: "triangle",
            vol: .09
        });
    },
    aletazo: t => {
        ruido(t, .55, {
            vol: .34,
            corte: 700
        });
        nota(92, t, .4, {
            forma: "sine",
            vol: .26,
            desliz: 38
        });
    },
    no: t => {
        nota(220, t, .1, {
            forma: "sawtooth",
            vol: .1
        });
        nota(165, t + .11, .18, {
            forma: "sawtooth",
            vol: .1
        });
    }
};

for (let i = 1; i <= 7; i++) VOCES[`perfecto${i}`] = t => {
    nota(ESCALA[i - 1], t, .1, {
        vol: .12
    });
    nota(ESCALA[i], t + .07, .16, {
        forma: "triangle",
        vol: .14
    });
};

const ultimas = {};

export function sonar(tipo) {
    if (!habilitado) return;
    const voz = VOCES[tipo];
    if (!voz) return;
    const ya = performance.now();
    if (ya - (ultimas[tipo] || 0) < 45) return;
    ultimas[tipo] = ya;
    const c = contexto();
    if (!c) return;
    if (c.state !== "running") c.resume().catch(() => {});
    try {
        voz(c.currentTime + .01);
    } catch (e) {}
}

export function despertarConPrimerToque() {
    let desbloqueado = false;
    const abrir = () => {
        const c = contexto();
        if (!c) return;
        if (c.state !== "running") c.resume().catch(() => {});
        if (desbloqueado) return;
        try {
            const b = c.createBuffer(1, 1, 22050);
            const s = c.createBufferSource();
            s.buffer = b;
            s.connect(c.destination);
            s.start(0);
        } catch (e) {}
        if (c.state === "running") desbloqueado = true; else c.resume().then(() => {
            if (c.state === "running") desbloqueado = true;
        }).catch(() => {});
    };
    for (const ev of [ "pointerdown", "touchstart", "touchend", "click" ]) window.addEventListener(ev, abrir, {
        passive: true,
        capture: true
    });
}

export function sonidoHabilitado() {
    return habilitado;
}

export function alternarSonido() {
    habilitado = !habilitado;
    try {
        localStorage.setItem(CLAVE_PREF, habilitado ? "1" : "0");
    } catch (e) {}
    if (habilitado) sonar("mimo");
    return habilitado;
}