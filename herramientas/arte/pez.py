"""Motor para dibujar peces en pixel art, a tamaño real y mirando a la izquierda.

pez(...) arma un pez con su silueta, sus aletas y su dibujo. Los animales que no son peces (rayas, tortugas,
cangrejos, camarones…) tienen su propia función. La lista de peces está en peces_2027.py.
"""

import math

import numpy as np
from formas import Lienzo, curva, elipse, tubo
from lib import color, trama

X = "1b1322"

# Siluetas: alto por encima y por debajo del eje, de la boca (0) a la cola (1), en fracción de la altura total.
SILUETAS = {
    "carpa": ([(0, 0.12), (0.12, 0.3), (0.36, 0.5), (0.68, 0.34), (1, 0.15)], [(0, 0.1), (0.14, 0.3), (0.42, 0.46), (0.72, 0.28), (1, 0.13)]),
    "huso": ([(0, 0.08), (0.14, 0.3), (0.4, 0.48), (0.75, 0.32), (1, 0.16)], [(0, 0.1), (0.15, 0.34), (0.4, 0.5), (0.75, 0.32), (1, 0.16)]),
    "torpedo": ([(0, 0.14), (0.1, 0.34), (0.35, 0.48), (0.75, 0.4), (1, 0.22)], [(0, 0.12), (0.12, 0.38), (0.4, 0.5), (0.78, 0.36), (1, 0.22)]),
    "redondo": ([(0, 0.16), (0.12, 0.34), (0.42, 0.52), (0.76, 0.36), (1, 0.12)], [(0, 0.12), (0.14, 0.36), (0.46, 0.5), (0.78, 0.38), (1, 0.1)]),
    "jorobado": ([(0, 0.06), (0.16, 0.26), (0.34, 0.54), (0.62, 0.44), (1, 0.12)], [(0, 0.12), (0.18, 0.36), (0.45, 0.46), (0.74, 0.32), (1, 0.1)]),
    "disco": ([(0, 0.08), (0.08, 0.28), (0.3, 0.48), (0.62, 0.48), (0.88, 0.26), (1, 0.12)], [(0, 0.08), (0.08, 0.26), (0.3, 0.48), (0.62, 0.48), (0.88, 0.26), (1, 0.12)]),
    "hacha": ([(0, 0.18), (0.2, 0.24), (0.5, 0.26), (0.8, 0.22), (1, 0.12)], [(0, 0.02), (0.16, 0.42), (0.38, 0.74), (0.62, 0.46), (0.82, 0.08), (1, 0.02)]),
    "bagre": ([(0, 0.18), (0.1, 0.38), (0.3, 0.5), (0.7, 0.32), (1, 0.18)], [(0, 0.24), (0.12, 0.4), (0.34, 0.42), (0.7, 0.3), (1, 0.16)]),
    "cory": ([(0, 0.02), (0.16, 0.34), (0.34, 0.56), (0.7, 0.36), (1, 0.16)], [(0, 0.2), (0.14, 0.36), (0.4, 0.38), (0.72, 0.28), (1, 0.14)]),
    "chupador": ([(0, 0.1), (0.14, 0.4), (0.34, 0.56), (0.7, 0.34), (1, 0.16)], [(0, 0.28), (0.12, 0.34), (0.4, 0.34), (0.72, 0.26), (1, 0.14)]),
    "aguja": ([(0, 0.06), (0.2, 0.2), (0.4, 0.44), (0.78, 0.4), (1, 0.24)], [(0, 0.1), (0.2, 0.3), (0.4, 0.5), (0.78, 0.44), (1, 0.24)]),
    "cinta": ([(0, 0.3), (0.06, 0.46), (0.5, 0.5), (0.85, 0.4), (1, 0.16)], [(0, 0.24), (0.06, 0.44), (0.5, 0.5), (0.85, 0.36), (1, 0.12)]),
    "cuchillo": ([(0, 0.12), (0.1, 0.34), (0.3, 0.42), (0.7, 0.24), (1, 0.06)], [(0, 0.14), (0.1, 0.4), (0.3, 0.56), (0.7, 0.28), (1, 0.04)]),
    "arawana": ([(0, 0.34), (0.2, 0.4), (0.5, 0.42), (0.8, 0.34), (1, 0.18)], [(0, 0.02), (0.1, 0.36), (0.4, 0.56), (0.78, 0.42), (1, 0.18)]),
    "globo": ([(0, 0.12), (0.1, 0.32), (0.36, 0.5), (0.68, 0.36), (0.86, 0.14), (1, 0.12)], [(0, 0.1), (0.1, 0.34), (0.38, 0.52), (0.68, 0.38), (0.86, 0.14), (1, 0.1)]),
}


def mezcla(a, b, t):
    a, b = color(a), color(b)
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3)) + (255,)


def _poli(pts):
    """Píxeles de un polígono con bordes nítidos."""
    pts = np.array(pts, float)
    x0, y0 = np.floor(pts.min(0)).astype(int)
    x1, y1 = np.ceil(pts.max(0)).astype(int)
    s = set()
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1):
            dentro, px, py = False, x + 0.5, y + 0.5
            for (ax, ay), (bx, by) in zip(pts, np.roll(pts, -1, 0)):
                if (ay > py) != (by > py) and px < (bx - ax) * (py - ay) / (by - ay) + ax:
                    dentro = not dentro
            if dentro:
                s.add((x, y))
    return s


def aleta(l, pts, base, R, rayos=7, orla=None, dibujo=None, sentido=0):
    """Una aleta. R = (sombra, base, luz). base es de donde salen los radios. orla = (color, desde)."""
    P = _poli(pts)
    if not P:
        return
    lejos = max(math.hypot(x - base[0], y - base[1]) for x, y in P) or 1
    for x, y in P:
        d = math.hypot(x + 0.5 - base[0], y + 0.5 - base[1]) / lejos
        a = math.atan2(y + 0.5 - base[1], x + 0.5 - base[0]) if not sentido else (x - sentido * y) / 3
        radio = math.floor(a * rayos) % 2 if not sentido else int(x - sentido * y) % 3 == 0
        c = R[0] if d < 0.22 else R[1] if radio else R[2]
        if orla and d + (trama(x, y) - 0.5) * 0.16 > orla[1]:
            c = orla[0]
        if dibujo:
            c = dibujo(d, a, x, y) or c
        l.punto(x, y, c)


def _cola(tipo, x, y, m, L, H):
    """Contornos de la cola. m es el medio alto donde nace; L y H su largo y su medio alto."""
    s = lambda q: [(x + u * L, y + v * H) for u, v in q]
    ini, fin = [(x - 1, y - m)], [(x - 1, y + m)]
    f = {
        "horquilla": [(0.35, -0.5), (0.8, -0.95), (1, -1), (0.82, -0.5), (0.58, 0), (0.82, 0.5), (1, 1), (0.8, 0.95), (0.35, 0.5)],
        "suave": [(0.35, -0.7), (0.85, -1), (1, -0.8), (0.84, 0), (1, 0.8), (0.85, 1), (0.35, 0.7)],
        "redonda": [(0.35, -0.8), (0.7, -1), (0.94, -0.62), (1, 0), (0.94, 0.62), (0.7, 1), (0.35, 0.8)],
        "abanico": [(0.3, -0.75), (0.7, -1), (1, -0.9), (0.94, -0.4), (1, 0), (0.94, 0.4), (1, 0.9), (0.7, 1), (0.3, 0.75)],
        "velo": [(0.25, -0.75), (0.6, -1), (0.95, -0.7), (0.86, -0.3), (1, 0.12), (0.84, 0.4), (0.98, 0.86), (0.72, 1.1), (0.55, 0.92), (0.3, 0.8)],
        "luna": [(0.18, -0.72), (0.42, -1), (0.72, -0.86), (0.92, -0.5), (1, 0), (0.92, 0.5), (0.72, 0.86), (0.42, 1), (0.18, 0.72)],
        "lira": [(0.3, -0.7), (1, -1), (0.6, -0.55), (0.52, 0), (0.6, 0.55), (1, 1), (0.3, 0.7)],
        "espada": [(0.3, -0.75), (0.5, -0.8), (0.58, 0), (0.62, 0.6), (1, 1), (0.92, 1.12), (0.3, 0.85)],
        "punta": [(0.4, -0.6), (1, 0), (0.4, 0.6)],
        "doble": [(0.3, -0.7), (0.85, -1), (1, -0.72), (0.7, -0.24), (0.55, 0), (0.75, 0.2), (0.95, 0.75), (0.75, 1), (0.3, 0.72)],
    }[tipo]
    return ini + s(f) + fin


def pez(
    L, H, silueta, lomo, aletas, cola=("horquilla", 0.28, 0.8), dorsal=(0.3, 0.7, 0.4, "alta"), anal=(0.62, 0.84, 0.26),
    pelvica=0.24, pecho=0.2, dibujo=None, escamas=0.0, ojo="e8c860", orla=None, orla_cola=None, bigotes=0, boca="abajo",
    marca_aleta=None, brillos=None, eje=0.0, tam_ojo=None, detras=None, delante=None, branquia=True, raya_cola=9, aire=0,
):
    """L y H son el largo y el alto del cuerpo. lomo es la rampa vertical, del lomo a la panza.

    aletas = (sombra, base, luz). dorsal = (desde, hasta, alto, forma). dibujo(t, v, x, y) puede devolver un color:
    t va de la boca a la cola y v del lomo a la panza. aire agranda el lienzo si lleva algo alto encima. delante(l, F) y detras(l, F) agregan detalles propios.
    """
    colaL, colaH = max(3, cola[1] * L), max(3, cola[2] * H / 2)
    dA, aA = dorsal[2] * H if dorsal else 0, anal[2] * H if anal else 0
    mx, my = 12, int(max(dA, aA, pelvica * H, colaH - H / 2, 0)) + 12 + aire
    l = Lienzo(int(L + colaL * 1.1) + mx * 2, int(H) + my * 2)
    cy = my + H / 2
    arriba, abajo = (curva(q, 10) for q in SILUETAS[silueta])
    arco = lambda t: math.sin(t * math.pi) * eje * H - (eje * H if eje else 0) * 0.3
    top = lambda t: cy + arco(t) - np.interp(t, arriba[:, 0], arriba[:, 1]) * H
    bot = lambda t: cy + arco(t) + np.interp(t, abajo[:, 0], abajo[:, 1]) * H
    px = lambda t: mx + t * L

    class F:
        pass

    F.top, F.bot, F.px, F.L, F.H, F.cy, F.mx = top, bot, px, L, H, cy, mx
    if detras:
        detras(l, F)
    # cola
    m = max(1.2, (bot(1) - top(1)) / 2 - 0.3)
    yc = (top(1) + bot(1)) / 2
    aleta(l, _cola(cola[0], px(1), yc, m, colaL, colaH), (px(1) - 2, yc), aletas, raya_cola, orla_cola or orla, marca_aleta)
    # dorsal
    if dorsal:
        a, b, _, forma = dorsal
        s = {
            "alta": [(0, 0.1), (0.18, 0.9), (0.32, 1), (0.62, 0.6), (1.04, 0.42)],
            "vela": [(-0.02, 0.4), (0.2, 0.86), (0.6, 1), (1.06, 0.95), (1.14, 0.5)],
            "baja": [(0, 0.3), (0.2, 0.9), (0.6, 0.8), (1.02, 0.6)],
            "punta": [(0.1, 0.4), (0.62, 0.9), (1.2, 1), (1.02, 0.4)],
            "hilo": [(0.1, 0.35), (0.5, 0.8), (1.1, 1.15), (0.9, 0.55), (1.02, 0.25)],
            "cresta": [(0, 0.5), (0.1, 1), (0.22, 0.66), (0.34, 1.05), (0.48, 0.68), (0.62, 0.95), (0.76, 0.6), (0.92, 0.72), (1.06, 0.3)],
            "triangulo": [(0.3, 0.7), (0.55, 1), (0.8, 0.62), (0.96, 0.4)],
        }[forma]
        pts = [(px(a), top(a) + 1.6)] + [(px(a + (b - a) * u), top(min(1, a + (b - a) * u)) - v * dA) for u, v in s]
        pts += [(px(min(1, b)), top(min(1, b)) + 1.6)]
        aleta(l, pts, (px((a + b) / 2) - 2, cy), aletas, 11, orla, marca_aleta, 0.4)
    if anal:
        a, b = anal[:2]
        forma = anal[3] if len(anal) > 3 else "corta"
        s = {
            "corta": [(0.1, 0.8), (0.4, 1), (0.8, 0.7), (1.08, 0.5)],
            "larga": [(0.05, 0.8), (0.4, 0.9), (0.8, 0.8), (1.05, 0.7)],
            "hilo": [(0.1, 0.4), (0.5, 0.8), (1.1, 1.15), (0.92, 0.5)],
            "velo": [(0, 0.6), (0.3, 0.92), (0.7, 1), (1.2, 1.1), (1.24, 0.5)],
        }[forma]
        pts = [(px(a), bot(a) - 1.6)] + [(px(a + (b - a) * u), bot(min(1, a + (b - a) * u)) + v * aA) for u, v in s]
        aleta(l, pts + [(px(min(1, b)), bot(min(1, b)) - 1.6)], (px((a + b) / 2) - 2, cy), aletas, 11, orla, marca_aleta, -0.4)
    if pelvica:
        p, q = 0.4, pelvica * H
        pts = [(px(p), bot(p) - 1.5), (px(p) + q * 0.25, bot(p) + q * 0.9), (px(p) + q * 0.8, bot(p) + q), (px(p) + q * 0.75 + 1.5, bot(p + 0.08) - 1.5)]
        aleta(l, pts, (px(p), bot(p) - 2), aletas, 8, orla, marca_aleta)
    # cuerpo
    n = len(lomo)
    for x in range(int(mx), int(math.ceil(mx + L))):
        t = (x + 0.5 - mx) / L
        y0, y1 = top(t), bot(t)
        for y in range(int(round(y0)), max(int(round(y0)) + 1, int(round(y1)))):
            v = (y + 0.5 - y0) / max(1, y1 - y0)
            k = v * n + (trama(x, y) - 0.5) * 0.7
            c = lomo[max(0, min(n - 1, int(k)))]
            if escamas and t > 0.24 and (x + (y // 2 % 2) * 1) % 3 == 0 and y % 2 == 0:
                c = mezcla(c, lomo[0] if v > 0.45 else lomo[-1], escamas)
            if dibujo:
                c = dibujo(t, v, x - mx, y - cy) or c
            l.punto(x, y, c)
    # cara
    r = tam_ojo or (2 if H >= 13 else 1)
    te = 0.13 if L > 26 else 0.17
    ex, ey = int(px(te)) + (1 if r > 1 else 0), int(top(te) + (bot(te) - top(te)) * 0.4)
    if branquia and L > 20:
        g = te + (0.12 if L > 30 else 0.14)
        for y in range(int(top(g) + (bot(g) - top(g)) * 0.24), int(top(g) + (bot(g) - top(g)) * 0.8)):
            k = (y - (top(g) + bot(g)) / 2) / ((bot(g) - top(g)) / 2)
            xx = int(px(g) - k * k * 2)
            if l.hay(xx, y):
                l.punto(xx, y, mezcla(l.p[xx, y], X, 0.4))
    if r > 1:
        for a in range(-1, 2):
            for b in range(-1, 2):
                l.punto(ex + a, ey + b, ojo)
        l.rect(ex, ey, 1, 1, "120c18")
        l.punto(ex, ey + 1, "120c18") if r > 2 else None
        l.punto(ex - 1, ey - 1, "ffffff")
        for a, b in ((2, 0), (0, 2), (-1, 2), (2, 1), (2, -1), (1, 2)):
            if l.hay(ex + a, ey + b) and (a, b) in ((2, 0), (0, 2), (1, 2), (2, 1)):
                l.punto(ex + a, ey + b, mezcla(l.p[ex + a, ey + b], X, 0.35))
    else:
        l.punto(ex, ey, "120c18")
        l.punto(ex - 1, ey, "ffffff")
    if L > 20:
        by = int((top(0.03) + bot(0.03)) / 2) + (1 if boca == "abajo" else -1)
        for i in range(max(1, int(L * 0.05))):
            if l.hay(int(px(0)) + i, by):
                l.punto(int(px(0)) + i, by, mezcla(lomo[0], X, 0.6))
    # aleta del pecho, encima del cuerpo
    if pecho:
        p, q = te + (0.17 if L > 26 else 0.2), max(3, pecho * L)
        yy = top(p) + (bot(p) - top(p)) * 0.66
        pts = [(px(p), yy - 1), (px(p) + q * 0.95, yy + q * 0.1), (px(p) + q * 0.8, yy + q * 0.52), (px(p) + 1, yy + 2)]
        P = _poli(pts)
        aleta(l, pts, (px(p), yy), aletas, 8, orla, marca_aleta)
        for x, y in P:
            if (x, y + 1) not in P and l.hay(x, y + 1):
                l.punto(x, y + 1, mezcla(l.p[x, y + 1], aletas[0], 0.6))
    if delante:
        delante(l, F)
    l.contorno(X)
    for i in range(bigotes):
        s = 1 if i % 2 else -1
        largo = (0.26 if i < 2 else 0.14) * L
        x0, y0 = px(0.03), (top(0.03) + bot(0.03)) / 2 + s * 1.5
        for x, y in curva([(x0, y0), (x0 - largo * 0.28, y0 + s * largo * 0.16 + (2 if i > 1 else 0)), (x0 - largo * 0.2 * (1 if i < 2 else -2), y0 + s * largo * 0.5 + 2)], 12)[:, :2]:
            if not (l.hay(int(x), int(y)) and x > px(0.02)):
                l.punto(x, y, X)
    if brillos:
        destellos(l, brillos)
    return recortar(l)


def destellos(l, c, n=4):
    """Las chispas de los peces épicos y legendarios, en los huecos de alrededor."""
    x0, y0, x1, y1 = l.img.getbbox()
    sitios = [(0.05, 0.08), (0.9, 0.04), (0.62, 0.97), (0.14, 0.92), (0.45, 0.02), (0.96, 0.9)]
    puestos = 0
    for u, v in sitios:
        x, y = round(x0 + u * (x1 - x0)), round(y0 + v * (y1 - y0))
        if puestos < n and not any(l.hay(x + a, y + b) for a in range(-3, 4) for b in range(-3, 4)):
            l.estrella(x, y, c, "ffffff") if puestos % 2 == 0 else l.punto(x, y, c)
            puestos += 1


def recortar(l):
    caja = l.img.getbbox()
    m = Lienzo(1, 1)
    m._usar(l.img.crop(caja))
    return m


# ------------------------------------------------------------------ dibujos del cuerpo


def ruido(x, y, sem, esc=4.0):
    """Ruido suave de 0 a 1, para manchas."""
    def h(i, j):
        n = math.sin(i * 127.1 + j * 311.7 + sem * 74.7) * 43758.5453
        return n - math.floor(n)
    u, v = x / esc, y / esc
    i, j = math.floor(u), math.floor(v)
    a, b = u - i, v - j
    a, b = a * a * (3 - 2 * a), b * b * (3 - 2 * b)
    return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b


def manchas(*capas):
    """capas: (semilla, tamaño, umbral, (sombra, base, luz)), en orden de abajo hacia arriba."""
    def f(t, v, x, y):
        r = None
        for sem, esc, um, R in capas:
            q = ruido(x, y, sem, esc)
            if q > um:
                r = R[2] if v < 0.3 else R[0] if v > 0.72 or q < um + 0.03 else R[1]
        return r
    return f


def barras(c, donde, ancho=0.05, c2=None, onda=0.0):
    def f(t, v, x, y):
        for d in donde:
            q = abs(t + math.sin(v * 5) * onda - d)
            if q < ancho * (1 - 0.35 * v):
                return c2 if c2 and v > 0.6 else c
    return f


def linea(c, v0, v1, desde=0.1, hasta=1.0, c2=None):
    def f(t, v, x, y):
        if desde < t < hasta and v0 <= v <= v1:
            return c2 if c2 and v > (v0 + v1) / 2 else c
    return f


def motas(c, cada=4, desde=0.22, v0=0.1, v1=0.75, corre=2, halo=None):
    def f(t, v, x, y):
        yy = int(round(y))
        if t > desde and v0 < v < v1:
            fila = yy // (cada - 1)
            if yy % (cada - 1) == 0 and (x + fila * corre) % cada == 0:
                return c
            if halo and yy % (cada - 1) == 0 and (x + fila * corre) % cada == 1:
                return halo
    return f


def junta(*fs):
    """Pone varios dibujos juntos: el último manda."""
    def f(t, v, x, y):
        r = None
        for g in fs:
            r = g(t, v, x, y) or r
        return r
    return f


def cabeza(c, hasta=0.24, v1=1.0, c2=None):
    def f(t, v, x, y):
        if t < hasta + 0.04 * math.sin(v * 6) and v < v1:
            return c2 if c2 and v > 0.55 else c
    return f


# ------------------------------------------------------------------ otros animales


def _ojito(l, x, y, blanco="ffffff"):
    l.rect(x, y, 2, 2, "120c18")
    l.punto(x, y, blanco)


def raya(w, R, dibujo=None, cola="6a4a3a", brillos=None):
    """Una raya vista desde arriba, nadando a la izquierda."""
    l = Lienzo(w + 40, w + 20)
    cx, cy = 10 + w * 0.5, 10 + w * 0.42
    tubo(l, [(cx + w * 0.4, cy, 2.2), (cx + w * 0.62, cy + 2, 1.4), (cx + w * 0.88, cy - 2, 1), (cx + w * 1.05, cy + 1, 0.7)], (R[0], cola, R[1]), borde=False)
    for s in (-1, 1):
        aleta(l, [(cx + w * 0.26, cy + s * 2), (cx + w * 0.34, cy + s * w * 0.18), (cx + w * 0.5, cy + s * w * 0.14), (cx + w * 0.46, cy + s)], (cx + w * 0.26, cy), (R[0], R[1], R[2]), 6)

    def pinta(a, b, tono):
        borde = a * a + b * b
        c = dibujo(a, b) if dibujo else None
        if c:
            return c
        if borde > 0.8:
            return R[1] if (int(math.atan2(b, a) * 14)) % 2 else R[2]
    elipse(l, cx, cy, w * 0.46, w * 0.38, R, dibujo=pinta)
    for s in (-1, 1):
        x, y = round(cx - w * 0.22), round(cy + s * w * 0.1) - 1
        l.rect(x - 1, y - 1, 4, 4, R[-1])
        _ojito(l, x, y)
    l.contorno(X)
    if brillos:
        destellos(l, brillos)
    return recortar(l)


def delfin(w, R, panza, brillos=None, dibujo=None):
    l = Lienzo(w + 26, int(w * 0.62) + 24)
    y = 14 + w * 0.2
    x = 10
    # cola
    for s, q in ((-1, 0.9), (1, 0.7)):
        aleta(l, [(x + w * 0.84, y + w * 0.12), (x + w * (0.98 + 0.06 * q), y + w * 0.1 + s * w * 0.17), (x + w * 1.06, y + w * 0.1 + s * w * 0.15), (x + w * 0.92, y + w * 0.17)], (x + w * 0.84, y + w * 0.12), (R[0], R[1], R[2]), 5)
    aleta(l, [(x + w * 0.44, y - w * 0.1), (x + w * 0.54, y - w * 0.25), (x + w * 0.6, y - w * 0.22), (x + w * 0.64, y - w * 0.06)], (x + w * 0.5, y), (R[1], R[2], R[2]), 5)

    def pinta(u, v, s, tono):
        c = dibujo(u, v, s) if dibujo else None
        if c:
            return c
        if v < -0.32 and u < 0.86:
            return panza[1] if v < -0.55 else panza[0]
    # pico largo, como el del delfín rosado del Amazonas y el Magdalena medio
    tubo(l, [(x, y + w * 0.08, w * 0.022), (x + w * 0.2, y + w * 0.06, w * 0.04)], (R[0], R[1], R[2], R[3]), recta=True)
    tubo(l, [(x + w * 0.17, y + w * 0.03, w * 0.085), (x + w * 0.27, y + w * 0.01, w * 0.12), (x + w * 0.46, y, w * 0.145), (x + w * 0.68, y + w * 0.05, w * 0.1), (x + w * 0.88, y + w * 0.13, w * 0.04)], R, pinta)
    aleta(l, [(x + w * 0.33, y + w * 0.06), (x + w * 0.44, y + w * 0.09), (x + w * 0.5, y + w * 0.24), (x + w * 0.42, y + w * 0.22)], (x + w * 0.36, y + w * 0.06), (R[0], R[1], R[2]), 6)
    ex, ey = int(x + w * 0.21), int(y + w * 0.005)
    _ojito(l, ex, ey)
    l.rect(ex + 1, ey + 3, 2, 1, mezcla(R[2], "ff7a8a", 0.6))
    for i in range(int(w * 0.17)):
        l.punto(x + 2 + i, y + w * 0.085, R[0])
    l.contorno(X)
    if brillos:
        destellos(l, brillos)
    return recortar(l)


def tortuga(w, C, P, marcas=None):
    """C = caparazón, P = piel, de oscuro a claro."""
    l = Lienzo(w + 20, w + 10)
    x, y = 10 + w * 0.55, 8 + w * 0.36
    for a, b, g in ((-0.26, 0.24, 35), (0.24, 0.24, -30)):
        elipse(l, x + a * w, y + b * w, w * 0.15, w * 0.075, P, giro=g)
    elipse(l, x - w * 0.42, y + w * 0.06, w * 0.13, w * 0.11, P)
    l.linea([(x + w * 0.36, y + w * 0.16), (x + w * 0.47, y + w * 0.22)], P[1], 2)

    def placas(a, b, tono):
        if b > 0.45:
            return C[2] if (int(a * 6 + 9) % 2) else C[1]
        u, v = a * 2.4, b * 2.2 + 0.4
        q = abs((u + 10) % 1 - 0.5)
        r = abs((v + 10) % 1 - 0.5)
        if q > 0.4 or r > 0.42:
            return C[1]
        if marcas and q < 0.16 and r < 0.2:
            return marcas
    elipse(l, x, y, w * 0.36, w * 0.27, C, dibujo=placas)
    l.rect(int(x - w * 0.34), int(y + w * 0.17), int(w * 0.68), 2, P[3])
    _ojito(l, int(x - w * 0.47), int(y + w * 0.02))
    l.contorno(X)
    return recortar(l)


def cangrejo(w, R, pinza, puntas=None):
    l = Lienzo(w + 20, w + 10)
    x, y = 10 + w / 2, 8 + w * 0.42
    for s in (-1, 1):
        for i, (a, b) in enumerate(((0.36, 0.12), (0.34, 0.22), (0.26, 0.3))):
            l.linea([(x + s * w * 0.2, y + b * w * 0.5), (x + s * w * (a + 0.08), y + b * w * 0.55 - 2), (x + s * w * (a + 0.14 - i * 0.03), y + b * w + 2)], R[1], 2)
        tubo(l, [(x + s * w * 0.24, y, 1.8), (x + s * w * 0.4, y - w * 0.1, 1.6), (x + s * w * 0.36, y - w * 0.2, 1.6)], R[:4], borde=False)
        elipse(l, x + s * w * 0.35, y - w * 0.28, w * 0.13, w * 0.11, pinza)
        for i in range(3):
            l.punto(x + s * w * 0.33 - (s < 0), y - w * 0.4 + i, (0, 0, 0, 0))
            l.punto(x + s * w * 0.33 - (s < 0) + 1, y - w * 0.4 + i, (0, 0, 0, 0)) if i < 2 else None
        if puntas:
            for i in range(-2, 3):
                l.punto(x + s * w * 0.36 + i, y - w * 0.2 + abs(i) % 2, puntas)
    elipse(l, x, y, w * 0.27, w * 0.19, R)
    for s in (-1, 1):
        l.rect(round(x + s * w * 0.1) - 1, round(y - w * 0.24), 2, 4, R[2])
        _ojito(l, round(x + s * w * 0.1) - 1, round(y - w * 0.27))
    l.rect(round(x) - 2, round(y + w * 0.06), 4, 1, R[0])
    l.contorno(X)
    return recortar(l)


def camaron(w, R, rayas=None):
    l = Lienzo(w + 26, w)
    x, y = 14, w * 0.42
    pts = [(x + w * 0.02, y, w * 0.07), (x + w * 0.2, y - w * 0.04, w * 0.13), (x + w * 0.45, y - w * 0.08, w * 0.13), (x + w * 0.68, y, w * 0.1), (x + w * 0.84, y + w * 0.16, w * 0.06)]
    for i in range(5):
        l.linea([(x + w * (0.2 + i * 0.1), y + w * 0.05), (x + w * (0.17 + i * 0.1), y + w * 0.17)], R[1])
    aleta(l, [(x + w * 0.8, y + w * 0.14), (x + w * 0.98, y + w * 0.12), (x + w * 1.04, y + w * 0.24), (x + w * 0.92, y + w * 0.34), (x + w * 0.8, y + w * 0.24)], (x + w * 0.8, y + w * 0.18), (R[1], R[2], R[3]), 5)

    def pinta(u, v, s, tono):
        if rayas and u > 0.2 and int(s) % 5 < 2:
            return rayas[0] if v > 0 else rayas[1]
        if not rayas and u > 0.3 and int(s) % 4 == 0:
            return R[1]
    tubo(l, pts, R, pinta)
    l.linea([(x - 2, y - 2), (x + w * 0.16, y - w * 0.12)], R[2])
    _ojito(l, int(x + w * 0.06), int(y - w * 0.07))
    l.contorno(X)
    for s, a in ((-1, 0.36), (-0.6, 0.2)):
        for qx, qy in curva([(x, y - 1), (x - 6, y + s * 7), (x + w * a, y + s * 12 - 1)], 14)[:, :2]:
            if not l.hay(int(qx), int(qy)):
                l.punto(qx, qy, R[0])
    return recortar(l)


def caracol(w, C, P, banda=None):
    l = Lienzo(w + 20, w + 14)
    x, y = 8 + w * 0.56, 8 + w * 0.36
    tubo(l, [(x - w * 0.5, y + w * 0.26, w * 0.07), (x - w * 0.36, y + w * 0.34, w * 0.09), (x, y + w * 0.38, w * 0.09), (x + w * 0.42, y + w * 0.4, w * 0.04)], P)

    def espiral(a, b, tono):
        r, th = math.hypot(a, b), math.atan2(b, a)
        q = (r * 2.3 - th / (2 * math.pi)) % 1
        if q < 0.17:
            return C[1]
        if banda and 0.42 < q < 0.66:
            return banda
    elipse(l, x, y, w * 0.36, w * 0.34, C, dibujo=espiral)
    for d in (0, 3):
        l.linea([(x - w * 0.5 + d, y + w * 0.22), (x - w * 0.56 + d, y + w * 0.06)], P[2])
        l.punto(x - w * 0.56 + d, y + w * 0.05, "120c18")
    l.contorno(X)
    return recortar(l)


def rana(w, R, panza, dibujo=None, encima=None):
    l = Lienzo(w + 20, w + 20)
    x, y = 10 + w / 2, 12 + w * 0.4
    elipse(l, x + w * 0.28, y + w * 0.12, w * 0.19, w * 0.17, R, dibujo=dibujo)
    elipse(l, x + w * 0.02, y + w * 0.02, w * 0.36, w * 0.27, R, dibujo=lambda a, b, t: (panza[1] if b > 0.6 else panza[0]) if b > 0.4 and a < 0.4 else dibujo(a, b, t) if dibujo else None)
    for a in (-0.2, 0.12):
        l.rect(round(x + a * w), round(y + w * 0.2), 3, round(w * 0.1), R[2])
        l.rect(round(x + a * w) - 2, round(y + w * 0.3), 6, 2, R[3])
    l.rect(round(x + w * 0.24), round(y + w * 0.29), round(w * 0.22), 2, R[2])
    for a in (-0.24, 0.0):
        elipse(l, x + a * w, y - w * 0.22, w * 0.1, w * 0.1, R)
        _ojito(l, round(x + a * w) - 1, round(y - w * 0.24))
    for i in range(round(w * 0.26)):
        l.punto(x - w * 0.26 + i, y + 0.6 + (1 if 1 < i < w * 0.26 - 2 else 0), R[0])
    if encima:
        encima(l, x, y)
    l.contorno(X)
    return recortar(l)


def ajolote(w, R, B):
    """R = piel y B = branquias, de oscuro a claro."""
    l = Lienzo(w + 24, w)
    x, y = 14, w * 0.36
    aleta(l, [(x + w * 0.6, y), (x + w * 0.78, y - w * 0.13), (x + w * 1.06, y + w * 0.05), (x + w * 0.8, y + w * 0.16), (x + w * 0.6, y + w * 0.08)], (x + w * 0.5, y), (R[1], R[2], R[3]), 9)
    for a in (0.36, 0.62):
        tubo(l, [(x + w * a, y + w * 0.08, w * 0.045), (x + w * (a - 0.04), y + w * 0.2, w * 0.035)], R, borde=False)
    tubo(l, [(x + w * 0.24, y, w * 0.12), (x + w * 0.5, y + w * 0.01, w * 0.11), (x + w * 0.75, y + w * 0.02, w * 0.06), (x + w * 0.98, y + w * 0.05, w * 0.02)], R)
    for i, (dx, dy) in enumerate(((0.1, -0.24), (0.19, -0.19), (0.23, -0.09))):
        a, b = x + w * 0.24, y - w * 0.04
        l.linea([(a, b), (a + dx * w, b + dy * w)], B[1], 2)
        for k in (0.45, 0.7, 0.95):
            l.rect(int(a + dx * w * k) - 1, int(b + dy * w * k) - 1, 3, 2, B[2 if k < 0.9 else 3])
    elipse(l, x + w * 0.15, y, w * 0.17, w * 0.14, R)
    _ojito(l, int(x + w * 0.06), int(y - w * 0.05))
    l.rect(int(x + w * 0.1), int(y + w * 0.02) + 1, 2, 1, B[2])
    for i in range(int(w * 0.13)):
        l.punto(x + 1 + i, y + w * 0.05 + (1 if i else 0), R[0])
    l.contorno(X)
    return recortar(l)


def manati(w, R, brillos=None):
    l = Lienzo(w + 26, int(w * 0.6) + 20)
    x, y = 10, 10 + w * 0.24
    elipse(l, x + w * 0.94, y + w * 0.1, w * 0.13, w * 0.11, R)
    tubo(l, [(x + w * 0.12, y + w * 0.04, w * 0.13), (x + w * 0.3, y, w * 0.18), (x + w * 0.52, y, w * 0.21), (x + w * 0.76, y + w * 0.05, w * 0.12), (x + w * 0.9, y + w * 0.09, w * 0.07)], R, lambda u, v, s, t: R[4] if v < -0.62 and u < 0.8 else R[1] if u > 0.24 and int(s) % 9 == 0 and abs(v) < 0.5 else None)
    elipse(l, x + w * 0.07, y + w * 0.1, w * 0.09, w * 0.08, (R[0], R[2], R[3], R[4], R[4]))
    tubo(l, [(x + w * 0.32, y + w * 0.12, w * 0.05), (x + w * 0.36, y + w * 0.24, w * 0.055)], R)
    _ojito(l, int(x + w * 0.14), int(y - w * 0.02))
    l.punto(x + w * 0.03, y + w * 0.08, R[0])
    l.punto(x + w * 0.09, y + w * 0.08, R[0])
    l.rect(int(x + w * 0.17), int(y + w * 0.05), 2, 1, "e88a94")
    l.contorno(X)
    if brillos:
        destellos(l, brillos)
    return recortar(l)
