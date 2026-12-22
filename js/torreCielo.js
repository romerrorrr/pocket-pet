const mez = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));

const rgb = (c, a = 1) => a === 1 ? `rgb(${c.join(",")})` : `rgba(${c.join(",")},${a})`;

export const TECHO = 13;

export const PARADAS = [ [ 14, "Above the rooftops!" ], [ 20, "Up with the kites!" ], [ 28, "Lost in the clouds!" ], [ 38, "Hello, stars!" ], [ 49, "The Moon!" ], [ 60, "Mimi says hi!" ], [ 75, "Rings of Saturn!" ], [ 92, "A dragon made of stars!" ], [ 112, "The heart of the sky ♥" ] ];

const CIELO = [ [ 13, [ 255, 190, 132 ] ], [ 17, [ 244, 140, 128 ] ], [ 22, [ 178, 98, 146 ] ], [ 29, [ 88, 66, 134 ] ], [ 38, [ 38, 34, 88 ] ], [ 52, [ 14, 14, 44 ] ], [ 70, [ 6, 6, 22 ] ] ];

const BAY = [ [ 0, 8, 2, 10 ], [ 12, 4, 14, 6 ], [ 3, 11, 1, 9 ], [ 15, 7, 13, 5 ] ];

function colorEn(p) {
    if (p <= CIELO[0][0]) return CIELO[0][1];
    for (let i = 1; i < CIELO.length; i++) if (p < CIELO[i][0]) {
        const [a, ca] = CIELO[i - 1], [b, cb] = CIELO[i];
        return mez(ca, cb, (p - a) / (b - a));
    }
    return CIELO[CIELO.length - 1][1];
}

const azar = n => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
};

export function dibujarCielo(g, W, H, yDe, t, imgs = {}) {
    const techo = Math.round(yDe(TECHO));
    if (techo < 0) return;
    const fin = Math.min(H, techo), P = (x, y, w, h, c, a = 1) => {
        g.fillStyle = Array.isArray(c) ? rgb(c, a) : c;
        g.fillRect(Math.round(x), Math.round(y), w, h);
    };
    const pisoDe = y => TECHO + (techo - y) / 16;
    for (let y = 0; y < fin; y += 3) P(0, y, W, 3, colorEn(Math.round(pisoDe(y) * 1.4) / 1.4));
    for (let i = 0; i < 330; i++) {
        const p = 31 + azar(i) * 110, y = yDe(p);
        if (y < 0 || y >= fin) continue;
        const b = Math.sin(t / 500 + i * 1.7) > -.6;
        const x = azar(i + 500) * W;
        P(x, y, 1, 1, [ 255, 250, 220 ], b ? .95 : .35);
        if (i % 11 === 0 && b) {
            P(x - 1, y, 3, 1, [ 255, 250, 220 ], .5);
            P(x, y - 1, 1, 3, [ 255, 250, 220 ], .5);
        }
    }
    const h0 = techo;
    for (let x = 0; x < W; x++) {
        const a = 26 + 12 * Math.sin(x / 47 + .6) + 6 * Math.sin(x / 19), b = 14 + 7 * Math.sin(x / 31 + 2) + 4 * Math.sin(x / 11);
        P(x, h0 - a, 1, a, [ 150, 92, 128 ]);
        P(x, h0 - b, 1, b, [ 104, 64, 104 ]);
    }
    const px = Math.round(W * .15), py = h0 - 18, O = [ 58, 36, 66 ], L = [ 255, 208, 120 ];
    [ 30, 26, 22, 18, 14 ].forEach((w, k) => {
        const y = py - k * 11;
        P(px - w / 2, y - 7, w, 7, O);
        P(px - w / 2 - 3, y - 9, w + 6, 2, [ 88, 52, 78 ]);
        P(px - w / 2 - 5, y - 10, 2, 2, [ 88, 52, 78 ]);
        P(px + w / 2 + 3, y - 10, 2, 2, [ 88, 52, 78 ]);
        for (let x = -w / 2 + 3; x < w / 2 - 2; x += 5) P(px + x, y - 5, 2, 3, L);
    });
    P(px - 3, py - 58, 6, 4, O);
    P(px, py - 70, 1, 13, O);
    P(px - 1, py - 66, 3, 1, L);
    for (let i = -1; i < W / 58 + 1; i++) {
        const x = i * 58 + 14, y = h0 - 4 - (i & 1) * 5;
        for (let k = 0; k < 7; k++) P(x + 18 - k * 3, y - 10 + k, 10 + k * 6, 1, k % 2 ? [ 60, 40, 60 ] : [ 78, 50, 70 ]);
        P(x + 4, y - 3, 38, 8, [ 92, 52, 62 ]);
        for (let k = 0; k < 3; k++) if (azar(i * 7 + k) > .3) P(x + 9 + k * 11, y - 1, 4, 4, L);
    }
    for (let i = 0; i < 5; i++) {
        const y = yDe(18 + i * 1.8), x = (azar(i + 40) * .8 + .1) * W + Math.sin(t / 900 + i * 2) * 8;
        if (y < -10 || y > fin) continue;
        const c = [ [ 236, 70, 76 ], [ 252, 208, 70 ], [ 90, 190, 180 ], [ 250, 140, 180 ], [ 110, 140, 230 ] ][i];
        for (let k = 0; k < 5; k++) P(x - k, y - 5 + k, k * 2 + 1, 1, c);
        for (let k = 0; k < 4; k++) P(x - 3 + k, y + k, 7 - k * 2, 1, mez(c, [ 30, 16, 40 ], .25));
        for (let k = 0; k < 26; k++) P(x + Math.sin(k / 4 + t / 300) * 2, y + 4 + k, 1, 1, [ 255, 246, 230 ], .5);
    }
    for (let i = 0; i < 6; i++) {
        const y = yDe(15 + azar(i + 70) * 9), x = (azar(i + 80) * W + t / 40 * (i % 2 ? 1 : -.8)) % (W + 40);
        if (y < 0 || y > fin - 6) continue;
        const a = Math.floor(t / 180 + i) % 2, X = x < 0 ? x + W + 40 : x;
        P(X - 3, y - (a ? 2 : 0), 3, 1, [ 40, 26, 50 ]);
        P(X, y - 1, 1, 1, [ 40, 26, 50 ]);
        P(X + 1, y - (a ? 2 : 0), 3, 1, [ 40, 26, 50 ]);
    }
    for (let i = 0; i < 16; i++) {
        const p = 24 + i * .85, y = yDe(p), w = 34 + azar(i + 9) * 46;
        if (y < -20 || y > fin + 4) continue;
        const x = (azar(i + 20) * (W + 80) + t / (90 + i * 7)) % (W + 100) - 60, c = mez([ 255, 214, 196 ], [ 150, 130, 196 ], Math.min(1, (p - 24) / 11));
        P(x, y, w, 5, c, .92);
        P(x + w * .14, y - 5, w * .5, 5, c, .92);
        P(x + w * .3, y - 9, w * .26, 4, c, .92);
        P(x + w * .16, y - 5, w * .4, 1, [ 255, 246, 236 ], .7);
        P(x - 4, y + 2, w + 8, 3, c, .92);
        P(x + 2, y + 4, w - 6, 1, mez(c, [ 80, 50, 110 ], .4), .8);
    }
    for (let i = 0; i < 9; i++) {
        const p = 31 + (azar(i + 30) * 13 + t / 5200) % 13, y = yDe(p), x = azar(i + 60) * W + Math.sin(t / 1300 + i) * 5;
        if (y < -8 || y > fin) continue;
        P(x - 5, y - 5, 13, 13, [ 255, 170, 90 ], .16);
        P(x, y, 4, 5, [ 255, 176, 84 ]);
        P(x + 1, y + 1, 2, 3, [ 255, 240, 190 ]);
        P(x, y + 5, 4, 1, [ 170, 70, 50 ]);
    }
    {
        const y = Math.round(yDe(49)), x = Math.round(W * .78), R = 30;
        if (y > -R - 4 && y < fin + R) {
            for (let r = 3; r > 0; r--) {
                g.fillStyle = `rgba(255,240,200,${.05 * r})`;
                g.beginPath();
                g.arc(x, y, R + 18 - r * 4, 0, 7);
                g.fill();
            }
            for (let j = -R; j <= R; j++) {
                const w = Math.round(Math.sqrt(R * R - j * j));
                P(x - w, y + j, w * 2, 1, [ 255, 242, 204 ]);
                P(x + w - Math.max(2, Math.round(w * .2)), y + j, Math.max(2, Math.round(w * .2)), 1, [ 232, 206, 160 ]);
            }
            for (const [a, b, c] of [ [ -16, -12, 5 ], [ 10, 14, 7 ], [ -8, 17, 4 ], [ 15, -10, 4 ] ]) {
                P(x + a, y + b, c, c - 1, [ 236, 214, 170 ]);
                P(x + a, y + b, c, 1, [ 214, 186, 140 ]);
            }
            const s = Math.floor(t / 420) % 2, C = [ 250, 252, 255 ], N = [ 150, 120, 130 ];
            P(x - 4, y - 8 - s, 2, 7, C);
            P(x, y - 8 - s, 2, 7, C);
            P(x - 5, y - 2 - s, 9, 6, C);
            P(x - 4, y + 4, 8, 6, C);
            P(x - 3, y - s, 1, 2, N);
            P(x + 1, y - s, 1, 2, N);
            P(x + 6, y - 4 + s * 3, 2, 10, [ 176, 112, 62 ]);
            P(x + 4, y + 7, 6, 4, [ 150, 90, 60 ]);
        }
    }
    {
        const y = yDe(61) + Math.sin(t / 500) * 3, x = W * .22 + Math.sin(t / 1700) * 24;
        if (y > -14 && y < fin) {
            P(x - 6, y - 7, 12, 6, [ 150, 236, 120 ]);
            P(x - 3, y - 5, 2, 2, [ 20, 30, 30 ]);
            P(x + 1, y - 5, 2, 2, [ 20, 30, 30 ]);
            P(x - 14, y - 1, 28, 4, [ 190, 198, 214 ]);
            P(x - 9, y + 3, 18, 2, [ 120, 128, 150 ]);
            for (let k = 0; k < 4; k++) P(x - 11 + k * 7, y, 2, 2, Math.floor(t / 200 + k) % 2 ? [ 255, 220, 90 ] : [ 255, 110, 130 ]);
        }
    }
    {
        const y = Math.round(yDe(76)), x = Math.round(W * .2), R = 17;
        if (y > -R - 8 && y < fin + R) {
            const aro = (y0, y1) => {
                for (let a = 0; a < 90; a++) {
                    const q = a / 90 * Math.PI * 2, s = Math.sin(q);
                    if (s < y0 || s > y1) continue;
                    P(x + Math.cos(q) * 33, y + s * 8 - Math.cos(q) * 6, 3, 2, [ 246, 214, 160 ]);
                    P(x + Math.cos(q) * 27, y + s * 6 - Math.cos(q) * 5, 2, 1, [ 190, 140, 120 ]);
                }
            };
            aro(-1, 0);
            for (let j = -R; j <= R; j++) {
                const w = Math.round(Math.sqrt(R * R - j * j));
                P(x - w, y + j, w * 2, 1, (j + R) % 9 < 3 ? [ 226, 162, 110 ] : [ 244, 194, 134 ]);
                P(x + w - Math.round(w * .35), y + j, Math.round(w * .35), 1, [ 186, 116, 96 ]);
            }
            aro(0, 1);
        }
    }
    const estrellas = (l, cx, cy, e, cierra, c) => {
        const Q = l.map(([a, b]) => [ cx + a * e, cy + b * e ]);
        for (let i = 0; i < Q.length - (cierra ? 0 : 1); i++) {
            const [a, b] = Q[i], [d, f] = Q[(i + 1) % Q.length], n = Math.hypot(d - a, f - b);
            for (let k = 4; k < n - 3; k += 3) P(a + (d - a) * k / n, b + (f - b) * k / n, 1, 1, c, .55);
        }
        Q.forEach(([a, b], i) => {
            const g2 = Math.sin(t / 300 + i) > 0 ? 2 : 1;
            P(a - g2, b, g2 * 2 + 1, 1, c, .8);
            P(a, b - g2, 1, g2 * 2 + 1, c, .8);
            P(a, b, 1, 1, [ 255, 255, 255 ]);
        });
    };
    {
        const y = yDe(94);
        if (y > -60 && y < fin + 60) estrellas([ [ -9, 1 ], [ -7, -2 ], [ -4, -1 ], [ -2, 2 ], [ 1, 3 ], [ 4, 1 ], [ 5, -2 ], [ 8, -4 ], [ 10, -2 ], [ 9, 0 ] ], W * .74, y, 8, false, [ 150, 220, 255 ]);
        const h = yDe(114);
        if (h > -60 && h < fin + 60) estrellas([ [ 0, 6 ], [ -5, 1 ], [ -6, -3 ], [ -3, -5 ], [ 0, -2 ], [ 3, -5 ], [ 6, -3 ], [ 5, 1 ] ], W * .24, h, 8, true, [ 255, 150, 180 ]);
    }
    if (techo < H + 24) {
        P(0, techo - 3, W, 3, [ 44, 28, 40 ]);
        for (let y = 0; y < 14; y++) for (let x = 0; x < W; x += 6) P(x, techo + y, 5, 1, y > 11 ? [ 60, 36, 44 ] : (y + (x / 6 & 1) * 3) % 6 === 0 ? [ 72, 46, 58 ] : [ 104, 68, 78 ]);
        P(0, techo + 14, W, 3, [ 126, 78, 54 ]);
        P(0, techo + 17, W, 2, [ 40, 22, 30 ]);
    }
}