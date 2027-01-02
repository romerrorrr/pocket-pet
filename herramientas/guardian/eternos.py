"""Los dos peces eternos, por encima de los celestiales: Kun Peng (West Lake) y Sua (Magdalena).

Uso: python3 herramientas/guardian/eternos.py [vista]   con Pillow y NumPy. Con `vista` guarda un cuadro en /tmp.
Todo se pinta a tamaño real: cada píxel calcula su lugar en la pluma, la aleta o el cuerpo y toma un tono de la rampa,
con trama. El de la ficha (pez_*.png) no es el grande reducido: se pinta otra vez con las medidas a escala.
"""
import sys
from multiprocessing import Pool
from math import cos, pi, radians, sin
from pathlib import Path

import numpy as np
from PIL import Image

RAIZ = Path(__file__).resolve().parents[2] / "assets/pesca"
BAYER = (np.array([[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]) + 0.5) / 16 - 0.5
TAU = 2 * pi


def R(s):
    return np.array([[int(h[i : i + 2], 16) for i in (0, 2, 4)] for h in s.split()], np.uint8)


class Lamina:
    def __init__(self, w, h, k=1.0):
        self.k, self.w, self.h = k, round(w * k), round(h * k)
        self.c = np.zeros((self.h, self.w, 3), np.uint8)
        self.m = np.zeros((self.h, self.w), bool)
        self.Y, self.X = np.mgrid[: self.h, : self.w]
        self.dx = self.dy = 0
        self.tr = BAYER[self.Y % 4, self.X % 4]

    def rampa(self, pal, q, suave=0.8):
        """q de 0 a 1 elige el tono; la trama mezcla los vecinos."""
        n = len(pal)
        return pal[np.clip((q * n + self.tr * suave).astype(int), 0, n - 1)]

    def pegar(self, mask, col, borde="0b0a1c"):
        if borde:
            g = mask.copy()
            g[1:] |= mask[:-1]; g[:-1] |= mask[1:]; g[:, 1:] |= mask[:, :-1]; g[:, :-1] |= mask[:, 1:]
            self.c[g & ~mask] = R(borde)[0]
            self.m |= g
        self.c[mask] = col[mask] if col.ndim == 3 else col
        self.m |= mask

    def tira(self, pts, color, borde="0b0a1c", n=70, minimo=0.55):
        """Un cuerpo, pluma o cinta. pts = (x, y, radio). color(u, v, d) recibe mapas: u a lo largo, v a lo ancho."""
        q = (curva(pts, n) + [self.dx, self.dy, 0]) * self.k
        x0, x1 = q[:, 0].min() - q[:, 2].max() - 2, q[:, 0].max() + q[:, 2].max() + 3
        y0, y1 = q[:, 1].min() - q[:, 2].max() - 2, q[:, 1].max() + q[:, 2].max() + 3
        x0, y0 = max(0, int(x0)), max(0, int(y0))
        x1, y1 = min(self.w, int(x1)), min(self.h, int(y1))
        if x1 <= x0 or y1 <= y0:
            return None
        X, Y = self.X[y0:y1, x0:x1] + 0.0, self.Y[y0:y1, x0:x1] + 0.0
        rr = np.maximum(q[:, 2], minimo)
        d = np.hypot(X[..., None] - q[:, 0], Y[..., None] - q[:, 1])
        i = (d / rr).argmin(-1)
        dist = np.take_along_axis(d, i[..., None], -1)[..., 0]
        tan = np.gradient(q[:, :2], axis=0)
        tan /= np.hypot(*tan.T)[:, None] + 1e-9
        lado = (X - q[i, 0]) * -tan[i, 1] + (Y - q[i, 1]) * tan[i, 0]
        U, V, D = (np.zeros((self.h, self.w)) for _ in range(3))
        M = np.zeros((self.h, self.w), bool)
        largo = np.r_[0, np.hypot(*np.diff(q[:, :2], axis=0).T).cumsum()] / self.k
        U[y0:y1, x0:x1] = i / (len(q) - 1)
        V[y0:y1, x0:x1] = np.clip(np.sign(lado) * dist / rr[i], -1, 1)
        D[y0:y1, x0:x1] = largo[i]
        M[y0:y1, x0:x1] = dist <= rr[i]
        self.pegar(M, color(U, V, D), borde)
        return M

    def punto(self, x, y, c):
        x, y = round((x + self.dx) * self.k), round((y + self.dy) * self.k)
        if 0 <= x < self.w and 0 <= y < self.h:
            self.c[y, x] = R(c)[0]
            self.m[y, x] = True

    def estrella(self, x, y, c, r=2, centro="ffffff"):
        for i in range(1, r + 1):
            for a, b in ((i, 0), (-i, 0), (0, i), (0, -i)):
                self.punto(x + a / self.k, y + b / self.k, c)
        self.punto(x, y, centro)

    def disco(self, x, y, r, f, borde="0b0a1c"):
        a, b = (self.X - (x + self.dx) * self.k) / (r * self.k), (self.Y - (y + self.dy) * self.k) / (r * self.k)
        q = np.hypot(a, b)
        self.pegar(q <= 1, f(a, b, q), borde)

    def imagen(self):
        return Image.fromarray(np.dstack([self.c, np.where(self.m, 255, 0).astype(np.uint8)]), "RGBA")


def curva(p, n=70):
    """Catmull-Rom con puntos repartidos parejo."""
    p = np.array([p[0], *p, p[-1]], float)
    t = np.linspace(0, 1, 24, endpoint=False)[:, None]
    q = np.concatenate([0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3) for a, b, c, d in zip(p, p[1:], p[2:], p[3:])] + [p[-1:]])
    s = np.r_[0, np.hypot(*np.diff(q[:, :2], axis=0).T).cumsum()]
    u = np.linspace(0, s[-1], n)
    return np.stack([np.interp(u, s, q[:, j]) for j in range(3)], 1)


def ruido(x, y, sem):
    def h(i, j):
        z = np.sin(i * 127.1 + j * 311.7 + sem * 74.7) * 43758.5453
        return z - np.floor(z)
    i, j = np.floor(x), np.floor(y)
    a, b = x - i, y - j
    a, b = a * a * (3 - 2 * a), b * b * (3 - 2 * b)
    return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b


def pluma(l, a, b, comba, r, pal, punta=None, ojo=None, lomo="fff3c4", borde="0b0a1c"):
    """Una pluma de a hasta b. comba la dobla hacia un lado; punta = (rampa, desde dónde); ojo = ocelo de pavo real."""
    a, b = np.array(a, float), np.array(b, float)
    d = b - a
    nx = np.array([-d[1], d[0]])
    pts = [(*(a + d * u + nx * comba * sin(u * pi) * 0.5), r * w) for u, w in ((0, 0.45), (0.25, 0.8), (0.55, 1), (0.8, 0.86), (0.94, 0.5), (1, 0.12))]

    def color(U, V, D):
        barba = ((D - np.abs(V) * r * 0.9) % 3.2) < 0.9
        q = np.clip(U * 0.78 + 0.1 + V * -0.16 - barba * 0.12, 0, 0.999)
        c = l.rampa(pal, q)
        if punta is not None:
            s = U + 0.05 * np.cos(V * 7) > punta[1]
            c[s] = l.rampa(punta[0], np.clip((U - punta[1]) / (1 - punta[1]) - V * 0.15, 0, 0.99))[s]
        if lomo:
            c[(np.abs(V) * r * l.k < 0.55) & (U < 0.9)] = R(lomo)[0]
        return c
    l.tira(pts, color, borde, 46)
    if ojo:
        x, y = a + d * 0.84 + nx * comba * sin(0.84 * pi) * 0.5
        for rr, cc in zip((r * 0.62, r * 0.4), ojo):
            l.disco(x, y, rr, lambda A, B, q, cc=cc: R(cc)[np.zeros_like(q, int)], None)


NOCHE = R("0c0d2b 131745 1c2468 27378c 3352b0 4579cf 62a6e6 97d6f6 d6f6ff")
VIOLETA = R("1a1044 2c1a6c 452897 6a3cc0 9459dc c084f0 e9b8fb")
ORO = R("5a2a12 8f4c16 c8801f f0b53a ffdd74 fff6c8")
MARFIL = R("6f7fb4 9fb2da cbdcf2 eaf4fc ffffff")


def kunpeng(t=0.0, k=1.0):
    """El Kun: un pez del tamaño de mil li. El Peng: el ave en que se convierte. Aquí, a mitad del salto."""
    l = Lamina(232, 210, k)
    l.dx, l.dy = 9, 36
    b = sin(t)            # aleteo
    c = cos(t)
    onda = lambda f, a=1.0: a * sin(t - f)
    chico = k < 0.8

    def ala(raiz, hasta, n, abre, largo, r, pal, lejos):
        """Tres hileras de plumas a lo largo del brazo del ala."""
        brazo = curva([(*raiz, 0), ((raiz[0] + hasta[0]) / 2 - 7 * (1 if not lejos else -1), (raiz[1] + hasta[1]) / 2 - 7, 0), (*hasta, 0)], 60)
        hil = [(1.0, 1.0, n, pal, (R("4579cf 62a6e6 97d6f6 d6f6ff ffffff"), 0.72)), (0.62, 0.86, n, VIOLETA, (R("c084f0 e9b8fb ffe9ff"), 0.8)), (0.34, 0.72, n - 1, R("8f4c16 c8801f f0b53a ffdd74"), (R("ffdd74 fff6c8 ffffff"), 0.7))]
        if chico:
            hil = [(a_, b_ * 1.45, max(4, round(n_ * 0.62)), p_, q_) for a_, b_, n_, p_, q_ in hil]
        for fila, (lar, an, m, p, pt) in enumerate(hil):
            for i in range(m):
                u = i / (m - 1)
                x, y, _ = brazo[int((0.06 + 0.94 * u) * 59)]
                ang = radians(abre[0] + (abre[1] - abre[0]) * u ** 0.9 + onda(u * 1.6 + fila * 0.4, 4.5))
                L = largo * lar * (0.52 + 0.48 * sin((0.18 + 0.72 * u) * pi) + 0.16 * u)
                pluma(l, (x, y), (x + cos(ang) * L, y + sin(ang) * L), 0.2 * (1 if not lejos else -1), r * an, p if not (lejos and fila == 0) else p[:-1], pt, ("ffdd74", "1c2468") if fila == 0 and not chico and i % 2 == 0 else None, "8fc8f4" if fila == 0 else "f6d8ff" if fila == 1 else None)
        # hueso del ala, en oro
        l.tira([(x, y, 2.6 * (1 - 0.55 * i / 59)) for i, (x, y, _) in enumerate(brazo)][::6], lambda U, V, D: l.rampa(ORO, 0.55 - V * 0.4 + 0.12 * np.sin(D * 1.3)))

    # cintas de la cola, al fondo
    for i, (x, y) in enumerate(((216, 62), (221, 96), (214, 136), (192, 160))):
        f = i * 0.8
        l.tira([(170, 106, 2.6), (184, 96 + i * 9 + onda(f, 3), 3), (200, (102 + y) / 2 + onda(f + 1, 5), 2.4), (x - 4 + onda(f + 2, 2), y + onda(f + 1.8, 5), 0.5)], lambda U, V, D, i=i: l.rampa((NOCHE[3:], VIOLETA[2:])[i % 2], np.clip(U * 0.9 - V * 0.2, 0, 0.99)))
    # ala lejana
    ala((78, 60 + b), (40, 18 + 7 * b), 10, (-66, -158), 56, 5.4, NOCHE[1:-1], True)
    # aletas de la cola: dos abanicos con plumas
    for s, (a0, a1), n in ((-1, (-112, -34), 6), (1, (74, 2), 6)):
        for i in range(n):
            u = i / (n - 1)
            ang = radians(a0 + (a1 - a0) * u + onda(1.5 + u, 5))
            L = (30, 38, 44, 43, 37, 30)[i]
            pluma(l, (170, 106), (170 + cos(ang) * L, 106 + sin(ang) * L), 0.22 * s, 5, NOCHE[1:], (R("c084f0 e9b8fb ffe9ff"), 0.76), None, "97d6f6")
    # velo de las pélvicas
    for i in range(5):
        u = i / 4
        ang = radians(108 - 62 * u + onda(u * 2, 5))
        pluma(l, (112 + 5 * i, 112 + i), (114 + 5 * i + cos(ang) * (30 - 2 * i), 112 + sin(ang) * (34 - 2 * i)), -0.25, 3.4, VIOLETA, (R("97d6f6 d6f6ff ffffff"), 0.72), None, None)
    # cuerpo
    cuerpo = [(19, 88, 5), (29, 84, 14.5), (47, 78, 22.5), (70, 76, 27), (95, 82, 26), (120, 95 + onda(1, 1), 20), (142, 107 + onda(1.4, 1.5), 12.5), (158, 110 + onda(1.8, 1.5), 7.5), (174, 105 + onda(2.2, 1.5), 4.4)]

    def piel(U, V, D):
        nebulosa = ruido(D * 0.085 + 3, V * 1.9 + 5, 2) * 0.62 + ruido(D * 0.21, V * 4, 7) * 0.38
        # luz de arriba, y una luz fría que vuelve desde el agua
        q = 0.30 - 0.30 * np.abs(V + 0.52) + 0.36 * (nebulosa - 0.34) + 0.10 * np.sin(D * 0.06)
        q = np.where(V < -0.86, 0.62, q)
        col = l.rampa(NOCHE, np.clip(q, 0.02, 0.9))
        vio = (nebulosa > 0.55) & (V < 0.2)
        col[vio] = l.rampa(VIOLETA, np.clip((nebulosa - 0.50) * 2.6, 0, 0.9))[vio]
        # escamas: media luna fina por escama, solo en el costado
        paso = 6.4
        fila = np.round(V * 4.6)
        dx = ((D + (fila % 2) * paso / 2) % paso) / paso - 0.5
        dy = V * 4.6 - fila
        arco = np.hypot(dx * 1.25, dy)
        esc = (np.abs(arco - 0.52) < 0.085) & (dx > 0) & (U > 0.33) & (V > -0.72) & (V < 0.30)
        col[esc] = l.rampa(NOCHE, np.clip(0.50 + 0.24 * (nebulosa - 0.3) - V * 0.14, 0, 0.9))[esc] if not chico else col[esc]
        # vientre de marfil con los pliegues de una ballena
        limite = 0.24 + 0.10 * np.sin(U * 5.5 + 0.4) - 0.14 * (U < 0.2) + 0.5 * np.clip(U - 0.72, 0, 1)
        panza = V > limite
        z = (V - limite) / (1 - limite)
        col[panza] = l.rampa(MARFIL, np.clip(0.95 - z * 0.85 - 0.12 * U, 0, 0.99))[panza]
        surco = panza & (U < 0.66) & (((z * (6 if not chico else 4)) % 1) < (0.24 if not chico else 0.3)) & (z > 0.1)
        col[surco] = R("7c8cc2")[0]
        # filigrana de oro entre el cielo y el vientre
        orla = np.abs(V - limite) < (0.055 if not chico else 0.08)
        col[orla] = l.rampa(ORO, np.clip(0.72 + 0.26 * np.sin(D * 0.35 - t), 0, 0.99))[orla]
        return col
    l.tira(cuerpo, piel, n=150)
    # estrellas del lomo: una constelación que titila
    LUCES = [(56, 64), (67, 58), (79, 66), (95, 64), (106, 74), (118, 82), (130, 92), (143, 101), (74, 74), (98, 84), (61, 74)]
    if not chico:
        for (x, y), (u, v) in zip(LUCES[:7], LUCES[1:8]):
            for j in range(1, 12):
                if j % 3:
                    l.punto(x + (u - x) * j / 12, y + (v - y) * j / 12, "7fb4ea")
    for i, (x, y) in enumerate(LUCES if not chico else LUCES[1:8:2]):
        g = sin(t * (1 + i % 2) + i * 2.1)
        l.estrella(x, y, "ffe9a0" if i % 3 == 0 else "bfeaff", 2 if g > 0.25 and not chico else 1)
    # cabeza: corona, boca, ojo
    for i, (dx, dy, L, an) in enumerate(((44, 62, 24, -50), (52, 58, 28, -40), (61, 54, 26, -30))):
        ang = radians(an + onda(i * 0.5, 4))
        pluma(l, (dx, dy), (dx + cos(ang) * L, dy + sin(ang) * L), 0.34, 2.7, R("8f4c16 c8801f f0b53a ffdd74 fff6c8"), None, None, None)
    l.tira([(19, 92, 0.6), (30, 95, 0.8), (41, 93, 0.8), (49, 87, 0.5)], lambda U, V, D: R("0b0a1c")[np.zeros_like(U, int)], None)
    l.tira([(20, 94, 0.5), (30, 97, 0.5), (41, 95, 0.5)], lambda U, V, D: R("fffdf0")[np.zeros_like(U, int)], None)
    ex, ey = 44, 80
    l.tira([(33, 79, 0.6), (39, 74.5, 1.5), (47, 74, 1.9), (55, 79, 1.3), (62, 86, 0.4)], lambda U, V, D: l.rampa(ORO, 0.7 - V * 0.3), None)
    l.disco(ex, ey, 4.6 if not chico else 5.2, lambda a, b_, q: R("0b0a1c 0b0a1c")[np.zeros_like(q, int)], None)
    l.disco(ex, ey, 3.6, lambda a, b_, q: l.rampa(R("fffbe0 ffe98a ffb83a d9641e"), np.clip(q * 0.9, 0, 0.99)), None)
    l.tira([(ex, ey - 2.4, 0.5), (ex, ey, 1), (ex, ey + 2.4, 0.5)], lambda U, V, D: R("0b0a1c")[np.zeros_like(U, int)], None, 12)
    l.punto(ex - 1.2, ey - 1.4, "ffffff")
    for i, (x, y) in enumerate(((33, 72), (28, 77), (38, 68))):
        l.punto(x, y, "ffdd74")
    # bigotes largos, como los de un dragón
    for s, (pts, pal) in enumerate((([(23, 90, 1.3), (12, 98 + onda(0.5, 2), 1.3), (10, 114 + onda(1, 4), 1.1), (22, 126 + onda(1.6, 5), 0.5)], ORO[2:]), ([(27, 94, 1.3), (22, 106 + onda(0.9, 2), 1.2), (30, 120 + onda(1.5, 4), 1), (46, 126 + onda(2, 5), 0.5)], ORO[1:]))):
        l.tira(pts, lambda U, V, D, pal=pal: l.rampa(pal, np.clip(0.75 - V * 0.3 - U * 0.2, 0, 0.99)))
    # pectoral cercana, como un ala pequeña
    for i in range(6):
        u = i / 5
        ang = radians(118 - 74 * u + onda(u * 1.4 + 0.5, 6))
        L = (26, 33, 38, 38, 33, 26)[i]
        pluma(l, (72 + 3 * i, 92 - 0.5 * i), (72 + 3 * i + cos(ang) * L, 92 + sin(ang) * L), -0.24, 4.2, NOCHE[1:], (R("c8801f f0b53a ffdd74 fff6c8"), 0.74), None, "97d6f6")
    l.tira([(69, 92, 2), (78, 94, 3.2), (90, 91, 2)], lambda U, V, D: l.rampa(ORO, 0.6 - V * 0.4))
    # ala cercana, delante de todo
    ala((92, 66 - b), (150, 26 - 8 * b), 12, (-112, -10), 64, 6.2, NOCHE[1:], False)
    # polvo de estrellas alrededor
    for i, (x, y) in enumerate(((12, 60), (18, 40), (58, 146), (100, 164), (160, 150), (96, -30), (206, 30), (28, 148), (8, 74), (204, 160))):
        g = sin(t + i * 1.9)
        if g > -0.45 and not l.m[max(0, round((y + 36) * k) - 2) : round((y + 36) * k) + 3, max(0, round((x + 9) * k) - 2) : round((x + 9) * k) + 3].any():
            l.estrella(x, y, ("ffdd74", "97d6f6", "e9b8fb")[i % 3], 2 if g > 0.5 else 1 if g > 0 else 0)
    return l.imagen()


SOL = R("7a2a0c b3480f e27a17 f9a928 ffd257 fff0a0 fffde4")
ORO2 = R("4a1a10 7c3413 b05c18 dc8d24 f7bd45 ffe084 fffacf")
ESM = R("063c34 0b6a50 14a070 3fd596 a4ffd0 f0fff4")
ROJO = R("3c0a1e 7a1024 b81c28 e83c2c fb7434 ffb24a")
AZUL = R("0c1c50 123c8c 1a6cc4 2ba6e0 7ae0f0")


def sua(t=0.0, k=1.0):
    """El pez que llevó el primer sol río arriba. Oro de tunjo, esmeraldas y plumas de guacamaya."""
    l = Lamina(216, 204, k)
    cx, cy = 112, 100
    RO = 84
    chico = k < 0.8
    onda = lambda f, a=1.0: a * sin(t - f)
    P = lambda g, r: (cx + cos(radians(g + RO)) * r, cy + sin(radians(g + RO)) * r)
    AR = 52

    # plumas del lomo: rayos de sol alrededor del anillo, en dos hileras
    def corona(n, L0, r, pal, pt, fase, lomo, r0):
        for i in range(n):
            u = i / (n - 1)
            g = 8 - 196 * u + fase
            L = L0 * (0.62 + 0.38 * sin((0.1 + 0.85 * u) * pi)) * (1 + 0.05 * sin(t * 1 + i * 1.7))
            gi = g + RO + 16 + onda(u * 5, 4)
            a, b = P(g, r0), P(g, r0)
            pluma(l, a, (b[0] + cos(radians(gi)) * L, b[1] + sin(radians(gi)) * L), 0.18, r, pal, pt, None, lomo, "220812")
    f = 0.62 if chico else 1
    corona(round(23 * f), 42, 5.4 / f ** 0.8, ROJO, (R("ffb24a ffd257 fff0a0"), 0.8), 0, "ffb24a", AR + 4)
    corona(round(22 * f), 29, 4.6 / f ** 0.8, R("b05c18 dc8d24 f7bd45 ffe084"), (R("3fd596 a4ffd0"), 0.78), -4, None, AR + 4)
    corona(round(23 * f), 19, 4 / f ** 0.8, AZUL, (R("7ae0f0 e8ffff"), 0.72), 0, None, AR + 4)
    # cola: abanico de plumas largas con ocelos
    tx, ty = P(22, AR)
    COLA = ((46, 30), (62, 40), (78, 46), (94, 46), (110, 40), (126, 30))
    for i, (g, L) in enumerate(COLA):
        g += RO + 8 + onda(0.6 + i * 0.3, 5)
        pluma(l, (tx, ty), (tx + cos(radians(g)) * L, ty + sin(radians(g)) * L), 0.3, 5.6, (ROJO, AZUL, ROJO, AZUL, ROJO, AZUL)[i], (ORO2[3:], 0.8), ("ffe084", "0b6a50") if not chico else None, "ffe084", "220812")
    # el sol: disco repujado como un pectoral muisca
    giro = t / 16

    def disco(a, b, q):
        ang = np.arctan2(b, a) + giro
        col = l.rampa(SOL, np.clip(1.06 - q * 0.62 - (a + b) * 0.12 + 0.03 * sin(t), 0, 0.999))
        for radio, an in ((0.93, 0.05), (0.70, 0.035), (0.36, 0.045)):
            col[np.abs(q - radio) < an] = R("b3480f")[0]
            col[np.abs(q - radio + an * 1.5) < an * 0.6] = R("fffde4")[0]
        tri = np.abs(((ang * 16 / TAU) % 1) - 0.5) * 2
        col[(q > 0.73) & (q < 0.89) & (tri > (q - 0.73) / 0.16)] = R("d2600f")[0]
        if not chico:
            # ocho espirales entre los dos anillos
            g8 = ((ang * 8 / TAU) % 1 - 0.5) * TAU / 8 * 0.53
            px, py = g8 * 1.0, q - 0.53
            rho, th = np.hypot(px, py), np.arctan2(py, px)
            esp = (np.abs(((rho * 11 - th / TAU) % 1) - 0.5) < 0.2) & (rho < 0.15)
            col[esp] = R("b3480f")[0]
        nucleo = q < 0.3
        col[nucleo] = l.rampa(R("f9a928 ffd257 fff0a0 fffde4 ffffff"), np.clip(1.05 - q * 2.6 + 0.08 * sin(t * 2), 0, 0.999))[nucleo]
        return col
    for i in range(16):
        g = i * 22.5 - giro * 360 / TAU
        L = 9 if i % 2 else 6
        a, b = P(g, 27), P(g, 31 + L + 0.8 * sin(t * 2 + i))
        l.tira([(*a, 3.4), (*b, 0.4)], lambda U, V, D: l.rampa(SOL, np.clip(0.9 - U * 0.5 - V * 0.15, 0, 0.99)), "5a1a0a", 20)
    l.disco(cx, cy, 29, disco, "5a1a0a")
    # cuerpo enroscado, de la cola a la cabeza
    AN = [(22, 3.5), (8, 6.5), (-14, 10.5), (-42, 14), (-72, 16.5), (-102, 18), (-132, 18.5), (-160, 18), (-186, 17), (-208, 16), (-216, 15)]
    cuerpo = [(*P(g, AR + onda(i * 0.5, 0.7) * (i < 9) ), r) for i, (g, r) in enumerate(AN)]

    def piel(U, V, D):
        # V: hacia afuera (lomo) es positivo en este sentido de giro; se normaliza para que -1 sea el lomo
        V = V * LOMO
        luz = 0.66 - 0.36 * np.abs(V + 0.34) ** 1.25 - 0.16 * (V > 0.5)
        col = l.rampa(ORO2, np.clip(luz + 0.05 * np.sin(D * 0.2 - t * 2), 0.02, 0.98))
        paso = 9.0 if not chico else 12
        filas = 3.4 if not chico else 2.1
        fila = np.round(V * filas)
        dx = ((D + (fila % 2) * paso / 2) % paso) / paso - 0.5
        dy = V * filas - fila
        rho = np.hypot(dx * 1.1, dy)
        zona = (U < 0.9) & (V < 0.64)
        # escamas de pirarucú: borde rojo hacia la cola, oro hacia la cabeza, y una luz en cada una
        filo = zona & (dx < 0.02) & (np.abs(rho - 0.5) < 0.1)
        col[filo] = np.where((U < 0.56)[..., None], R("b81c28")[0], R("7c3413")[0])[filo]
        brillo = zona & (dx < 0) & (np.abs(rho - 0.33) < 0.07) & (V < 0.2)
        col[brillo] = R("fffacf")[0]
        n = (np.floor((D + (fila % 2) * paso / 2) / paso) * 3 + fila * 5) % 7 == 0
        gema = zona & n & (np.hypot(dx * paso, dy * 5) < 1.7)
        if not chico:
            col[gema] = l.rampa(ESM, np.clip(0.6 - dx * 2 - dy, 0, 0.99))[gema]
        # vientre crema con placas
        panza = V > 0.62
        col[panza] = l.rampa(R("c8701c f0b050 ffe0a0 fff8dc"), np.clip(0.95 - (V - 0.62) * 1.5, 0, 0.99))[panza]
        col[panza & ((D % 4.2) < 0.9)] = R("a8541a")[0]
        col[np.abs(V - 0.62) < 0.05] = R("4a1a10")[0]
        # cabeza: máscara de oro con grecas
        return col
    LOMO = -1
    l.tira(cuerpo, piel, "220812", 190)
    # cabeza: sale del anillo y mira hacia la izquierda. H(u, v) = adelante, arriba
    o = P(-210, AR)
    fx, fy = cos(radians(-202 + onda(0, 2))), sin(radians(-202 + onda(0, 2)))
    H = lambda u, v: (o[0] + fx * u - fy * v, o[1] + fy * u + fx * v)
    for i, (u, v, L, gi) in enumerate(((2, 15, 34, -58), (8, 15, 31, -72), (14, 13, 26, -88), (20, 11, 19, -104))):
        g2 = gi + onda(i * 0.6, 4)
        a = H(u, v - 3)
        pluma(l, a, (a[0] + cos(radians(g2)) * L, a[1] + sin(radians(g2)) * L), 0.3, 4.2, (AZUL, ROJO, ORO2[2:], ROJO)[i], (R("ffe084 fffacf"), 0.8), None, None, "220812")
    boca = 1.2 * sin(t * 2)
    l.tira([(*H(4, -9), 7), (*H(17, -12 - boca * 0.5), 6.5), (*H(28, -13 - boca), 4.6), (*H(37, -10 - boca), 2.2)], lambda U, V, D: l.rampa(R("c8701c f0b050 ffe0a0 fff8dc"), np.clip(0.55 + V * LOMO * -0.45, 0, 0.99)), "220812")
    l.tira([(*H(8, -6), 3), (*H(22, -7), 3), (*H(33, -6), 1.6)], lambda U, V, D: R("7a1024 b81c28")[(D * 0.4).astype(int) % 2], None)

    def cara(U, V, D):
        V = V * LOMO
        col = l.rampa(ORO2, np.clip(0.74 - 0.40 * np.abs(V + 0.32) ** 1.2 - 0.1 * U, 0.02, 0.98))
        if not chico:
            col[np.abs(D - 7) < 0.9] = R("4a1a10")[0]
            col[np.abs(D - 9.4) < 1.1] = l.rampa(ESM[2:], np.clip(0.5 - V * 0.4, 0, 0.99))[np.abs(D - 9.4) < 1.1]
            col[np.abs(D - 11.6) < 0.6] = R("4a1a10")[0]
        labio = (V > 0.72) & (U > 0.35)
        col[labio] = R("fff0a0")[0]
        return col
    l.tira([(*H(-8, 0), 15.5), (*H(6, 1), 16), (*H(18, 0.5), 13), (*H(29, -0.5), 9), (*H(38, -1.5), 5.6), (*H(43, -2), 3)], cara, "220812", 100)
    # dientes, ceja, ojo de esmeralda, greca y nariz
    for u in (22, 27, 32, 37):
        x, y = H(u, -8.4 + (u - 22) * 0.12)
        l.punto(x, y, "ffffff"); l.punto(x, y + 1, "fff8dc")
    ex, ey = H(21, 3)
    l.disco(ex, ey, 6 if not chico else 6.6, lambda a, b, q: R("220812")[np.zeros_like(q, int)], None)
    l.disco(ex, ey, 4.8, lambda a, b, q: l.rampa(R("f0fff4 a4ffd0 3fd596 14a070 0b6a50"), np.clip(q * 0.95, 0, 0.99)), None)
    l.tira([(ex, ey - 3, 0.6), (ex, ey, 1.3), (ex, ey + 3, 0.6)], lambda U, V, D: R("06201c")[np.zeros_like(U, int)], None, 12)
    l.punto(ex - 1.6, ey - 1.8, "ffffff"); l.punto(ex - 0.6, ey - 2.2, "ffffff")
    l.tira([(*H(10, 9), 1), (*H(17, 11), 2.4), (*H(25, 9), 2.2), (*H(32, 4.5), 0.6)], lambda U, V, D: l.rampa(ORO2[2:], np.clip(0.7 - V * LOMO * 0.35, 0, 0.99)), "4a1a10")
    if not chico:
        gx, gy = H(1, -2)
        for j in range(70):
            a = j / 70 * 2.2 * TAU
            l.punto(gx + cos(a) * (0.8 + a * 0.4), gy + sin(a) * (0.8 + a * 0.4), "7c3413")
        l.punto(*H(38, 1), "4a1a10"); l.punto(*H(37, 1.4), "4a1a10")
    for s, (u, v, d) in enumerate(((39, -3, 1), (34, -14, -1))):
        a = H(u, v)
        l.tira([(*a, 1.4), (a[0] - 9, a[1] + 8 + 3 * s + onda(s, 2), 1.4), (a[0] - 8 - 3 * d, a[1] + 24 + onda(1 + s, 3), 1.1), (a[0] + 4 - 9 * d, a[1] + 38 + onda(1.6 + s, 4), 0.4)], lambda U, V, D: l.rampa(ESM[1:], np.clip(0.3 + U * 0.6, 0, 0.99)), "220812")
    # aleta pectoral sobre el cuerpo: tres colores de guacamaya
    px, py = P(-184, AR - 6)
    for i in range(6 if not chico else 4):
        u = i / (5 if not chico else 3)
        g = RO - 128 + 70 * u + onda(u * 2, 7)
        L = 24 + 9 * sin(u * pi)
        pluma(l, (px, py), (px + cos(radians(g)) * L, py + sin(radians(g)) * L), 0.24, 4.2, (ROJO, ORO2[2:], AZUL)[i % 3], (R("ffe084 fffacf"), 0.8), None, None, "220812")
    l.disco(px, py, 4, lambda a, b, q: l.rampa(ESM, np.clip(0.75 - (a + b) * 0.35, 0, 0.99)), "220812")
    for i, (g, r0) in enumerate(((40, 84), (150, 90), (170, 96), (64, 92), (100, 84), (118, 92))):
        x, y = P(g, r0)
        z = sin(t + i * 2.2)
        if z > -0.4 and not l.m[max(0, round(y * k) - 2) : round(y * k) + 3, max(0, round(x * k) - 2) : round(x * k) + 3].any():
            l.estrella(x, y, ("ffd257", "a4ffd0")[i % 2], 2 if z > 0.5 else 1 if z > 0 else 0)
    return l.imagen()


CUADROS = 28
if __name__ == "__main__":
    for id, f, k in (("kunpeng", kunpeng, 0.46), ("sua", sua, 0.47)):
        if "vista" in sys.argv:
            f(0.6).save(f"/tmp/r/{id}.png"); f(0.6, k).save(f"/tmp/r/{id}_ch.png")
            continue
        with Pool() as grupo:
            ims = grupo.map(f, [i * TAU / CUADROS for i in range(CUADROS)])
        caja = (min(i.getbbox()[0] for i in ims), min(i.getbbox()[1] for i in ims), max(i.getbbox()[2] for i in ims), max(i.getbbox()[3] for i in ims))
        ims = [i.crop(caja) for i in ims]
        ims[0].save(RAIZ / f"celestial_{id}.png", save_all=True, append_images=ims[2::2], duration=160, loop=0, disposal=0, blend=0)
        hoja = Image.new("RGBA", (ims[0].width * 7, ims[0].height * 4))
        for i, im in enumerate(ims):
            hoja.paste(im, (i % 7 * im.width, i // 7 * im.height))
        hoja.quantize(255, method=Image.Quantize.FASTOCTREE, dither=0).save(RAIZ / f"eterno_{id}.png", optimize=True)
        ch = f(0.6, k)
        ch.crop(ch.getbbox()).save(RAIZ / f"pez_{id}.png", optimize=True)
        print(id, ims[0].size, ch.getbbox())
    # el pergamino sellado del libro: la misma forma que el celestial, en noche con cinta turquesa y un ojo de oro
    s = Image.open(RAIZ / "celestial_sellado.png").convert("RGBA")
    p = s.load()
    noche, cinta = ("070718", "131745", "1c2468", "27378c", "3557b5", "97d6f6"), ("042a2e", "0b5a5e", "149a90", "4fe0c4")
    rgb = lambda h: tuple(int(h[i : i + 2], 16) for i in (0, 2, 4)) + (255,)
    for y in range(s.height):
        for x in range(s.width):
            r, g, b, a = p[x, y]
            if a < 128 or max(r, g, b) < 50:
                continue
            if max(r, g, b) - min(r, g, b) < 40:
                p[x, y] = rgb(noche[min(5, max(0, (r - 120) * 6 // 130))])
            elif r > g * 1.7:
                p[x, y] = rgb(cinta[min(3, r // 64)])
    for y in range(12, 22):
        for x in range(25, 35):
            e, q = ((x - 29.5) / 5.2) ** 2 + ((y - 16.5) / 3.1) ** 2, (x - 29.5) ** 2 + (y - 16.5) ** 2
            d = ((x - 29.5) ** 2 + (y - 16.5) ** 2) ** 0.5
            p[x, y] = rgb("070718") if q < 1.2 else rgb("4fe0c4") if q < 6 and e < 1 else rgb("fff6c8") if e < 1 else rgb("6b3f10") if e < 1.9 else p[x, y]
    s.save(RAIZ / "eterno_sellado.png", optimize=True)
