"""Dibuja el set Mercado de flores: tres accesorios y tres decoraciones, a tamaño real.

Uso: python3 herramientas/arte/mercado_flores.py   (con SALIDA=/otra/carpeta dibuja fuera del repo)
Después: python3 herramientas/cuartos/actualizar_sw.py
"""

import math
from formas import Lienzo, letras, poli

# Accesorios: se dibujan sobre el cuerpo de 96x96. La capa lleva un dibujo por mascota y postura.
HOJA = ("1f4a35", "2f7046", "4b9a55", "7cc268", "b8e28a")
PETALO = ("7a1f42", "b83458", "e0607a", "f58f98", "ffc4bd")


def hoja(l, x, y, ang, L, w, R=HOJA, tono=0, filo=None):
    a = math.radians(ang)
    dx, dy = math.sin(a), math.cos(a)
    P = {}
    for py in range(int(y - L - 3), int(y + L + 4)):
        for px in range(int(x - L - 3), int(x + L + 4)):
            u = (px + 0.5 - x) * dx + (py + 0.5 - y) * dy
            v = (px + 0.5 - x) * dy - (py + 0.5 - y) * dx
            t = u / L
            if 0 <= t <= 1:
                m = w / 2 * math.sin(math.pi * t**0.75) ** 0.8
                if abs(v) <= m:
                    P[px, py] = (t, v, m)
    for (px, py), (t, v, m) in P.items():
        bor = any((px + i, py + j) not in P for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        if bor:
            c = filo or R[0]
        elif abs(v) < 0.55:
            c = R[min(4, 3 + tono)]
        elif (v > 0) == (dy > 0 and dx <= 0.9):
            c = R[min(4, 2 + tono)] if t > 0.25 else R[1 + tono]
        else:
            c = R[max(1, 1 + tono)]
        l.punto(px, py, c)


def capa(filas):
    """filas: (y, centro, medio ancho, n, abanico, largo, ancho, tono), de abajo hacia arriba."""
    l = Lienzo(96, 96)
    for y, cx, m, n, ab, L, w, to in filas:
        orden = sorted(range(n), key=lambda i: -abs(i - (n - 1) / 2))
        for i in orden:
            k = (i - (n - 1) / 2) / ((n - 1) / 2)
            hoja(l, cx + k * m, y - abs(k) * 0.8, k * ab, L - abs(k) * 0.5, w, tono=to)
    return l


D = ["..WwW..", ".WWWWW.", "WWwYwWw", "wWYYyWW", "WWwywWw", ".wWWwW.", "..WwW.."]
D5 = [".WWW.", "WWYWw", "WYYyW", "wWyWw", ".wWw."]
C = {"W": "fffdf2", "w": "d9d6e6", "Y": "ffd04a", "y": "e79a2c"}


def margarita(l, cx, cy, g=True):
    s = D if g else D5
    k = len(s) // 2
    for j, f in enumerate(s):
        for i, ch in enumerate(f):
            if ch in C:
                l.punto(cx - k + i, cy - k + j, C[ch])


def collar(cx, y, ab=1):
    l = Lienzo(96, 96)
    pos = [(-10, 0, 0), (10, 0, 0), (-6, 2, 1), (6, 2, 1), (0, 4, 1)]
    for dx, dy, g in pos:
        m = Lienzo(96, 96)
        margarita(m, cx + dx, y + dy, g)
        m.contorno("3c3450")
        l.pegar(m, 0, 0)
    m = Lienzo(96, 96)
    for dx, dy, a in ((-9, 2, -30), (9, 2, 30), (-4, 6, -20), (4, 6, 20)):
        hoja(m, cx + dx, y + dy, a, 5, 4)
    m.pegar(l, 0, 0)
    return m


# El pie que Baozi estira al sentarse: por columna, la fila donde empieza. Sigue la arruga que ya tiene el cuerpo
# (columnas 46 a 49) y baja por la derecha hasta el borde azul (columna 57).
PIE = {42: 57, 43: 56, 44: 55, 45: 54, 46: 53, 47: 52, 48: 51, 49: 51, 50: 50, 51: 50, 52: 50, 53: 50}
PIE |= {54: 51, 55: 51, 56: 52, 57: 54, 58: 56}


def detras_del_pie(l, borde=True):
    """Quita la ropa que cae sobre el pie estirado de Baozi, para que el pie quede delante."""
    m = Lienzo(96, 96)
    for y in range(96):
        for x in range(96):
            if l.hay(x, y) and not (x in PIE and y >= PIE[x]) and not (38 <= x < 42 and y > 57):
                m.punto(x, y, "%02x%02x%02x" % l.img.getpixel((x, y))[:3])
    if borde:
        for x, y in PIE.items():
            if x < 58:
                vecinas = [PIE[n] for n in (x - 1, x + 1) if n in PIE and n < 58]
                for yy in range(y, max([y + 1, *vecinas])):
                    m.punto(x, yy, "3e4064")
        # La arruga del cuerpo queda dentro del pie: el contorno nuevo ya cuenta lo mismo.
        for x, y in (
            (46, 54),
            (46, 55),
            (47, 53),
            (47, 54),
            (47, 55),
            (48, 52),
            (48, 53),
            (48, 54),
            (49, 52),
            (49, 53),
        ):
            m.punto(x, y, "0d0c16")
    return m


def tulipan(cx, y):
    """Un tulipan al reves: caliz verde, tallo curvo y tres petalos con la punta hacia afuera."""
    l = Lienzo(96, 96)

    def petalo(x0, y0, pts, R, luz):
        # pts: filas (izq, der) desde y0; se dibuja simetrico y nitido
        P = {(x, y0 + k) for k, (a, b) in enumerate(pts) for x in range(x0 + a, x0 + b + 1)}
        for x, yy in P:
            b = any((x + i, yy + j) not in P for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1)))
            a0, b0 = pts[yy - y0]
            v = (x - x0 - a0) / max(1, b0 - a0)
            t = (yy - y0) / len(pts)
            q = 1 - abs(v - luz) * 1.5 - t * 0.45
            l.punto(x, yy, R[0] if b else R[1 + max(0, min(3, int(q * 4)))])

    OS = (PETALO[0], "9c2a4e", PETALO[1], PETALO[2], PETALO[3])
    izq = [
        (-5, 2),
        (-7, 3),
        (-9, 4),
        (-10, 4),
        (-11, 4),
        (-12, 4),
        (-12, 4),
        (-13, 4),
        (-13, 3),
        (-13, 3),
        (-14, 2),
        (-14, 1),
        (-15, -1),
        (-15, -4),
        (-16, -7),
        (-16, -10),
        (-17, -13),
    ]
    petalo(cx, y + 5, izq, PETALO, 0.3)
    petalo(cx, y + 5, [(-b, -a) for a, b in izq], OS, 0.35)
    cen = [
        (-3, 3),
        (-5, 5),
        (-6, 6),
        (-7, 7),
        (-7, 7),
        (-8, 8),
        (-8, 8),
        (-8, 8),
        (-8, 8),
        (-8, 8),
        (-7, 7),
        (-7, 7),
        (-6, 6),
        (-5, 5),
        (-4, 4),
        (-3, 3),
        (-2, 2),
        (-1, 1),
    ]
    petalo(cx, y + 4, cen, PETALO, 0.36)
    # caliz y tallo
    letras(l, cx - 5, y + 3, ("...#####...", "..#######..", ".####.####.", ".##..#..##."), HOJA[0])
    letras(l, cx - 3, y + 3, ("..###..", ".#####."), HOJA[2])
    l.rect(cx - 1, y + 3, 2, 1, HOJA[3])
    for x, yy, c in ((0, 2, 2), (0, 1, 3), (1, 1, 2), (1, 0, 3), (2, 0, 3), (3, 0, 2)):
        l.punto(cx + x, y + yy, HOJA[c])
    for x, yy in ((-1, 2), (-1, 1), (1, 2), (0, 0), (2, 1), (3, 1), (4, 0)):
        l.punto(cx + x, y + yy, HOJA[0])
    return l


def petalito(l, cx, y):
    m = Lienzo(96, 96)
    letras(m, cx - 2, y - 2, (".#.#.", "#####", ".###.", "#####", ".#.#."), PETALO[3])
    m.punto(cx, y, "ffd04a")
    m.punto(cx - 1, y - 1, PETALO[4])
    m.punto(cx + 1, y + 1, PETALO[2])
    m.contorno(PETALO[0])
    l.pegar(m, 0, 0)


# Decoraciones: cada cuadro de la tira lleva 1 px de margen para el contorno.
X = "2a1712"
MAD = ("5b3524", "8a5636", "b57a4a", "d9a468")
VER = ("1f4a35", "3b7f49", "6bb45c", "a9d977")
F = {
    "tulR": (["a.b.a", "abbca", "abbca", ".aba."], {"a": "b83458", "b": "e0607a", "c": "ffb3b0"}),
    "tulA": (["a.b.a", "abbca", "abbca", ".aba."], {"a": "d9892c", "b": "f6bf4a", "c": "fdeaa0"}),
    "marg": (
        [".www.", "wwyww", "wyoyw", "wwyws", ".wss."],
        {"w": "fffdf2", "s": "cfd3e6", "y": "ffd04a", "o": "e08a28"},
    ),
    "gir": (
        [".ama.", "amoma", "moOom", "amoma", ".ama."],
        {"a": "f6bf4a", "m": "ffdf7a", "o": "7a4526", "O": "4f2a1c"},
    ),
    "lav": (["l", "Ll", "lL", "Ll", "lL"], {"l": "c0a2ea", "L": "8a68c4"}),
    "rosa": ([".rr.", "rRrp", "pRRr", ".pr."], {"r": "f58f98", "R": "c8486a", "p": "ffc9c4"}),
}


def flor(l, n, x, y):
    s, c = F[n]
    for j, f in enumerate(s):
        for i, ch in enumerate(f):
            if ch in c:
                l.punto(x + i, y + j, c[ch])


def tallo(l, x, y0, y1, dx=0, c=VER[1]):
    l.linea([(x, y0), (x + dx, y1)], c)


def hojita(l, x, y, s=1, c=2):
    for i, (a, b) in enumerate(((0, 0), (1, -1), (2, -2), (2, -1), (3, -2))):
        l.punto(x + s * a, y + b, VER[c if i % 2 else c + 1 if c < 3 else 3])


def mariposa(l, x, y, k):
    A, B, C = "ffcf5a", "f08a3c", "2a1712"
    s = (["a...a", "aa.aa", ".aCa.", ".b.b."], [".a.a.", ".aCa.", "..C..", ".b.b."])[k]
    c = {"a": A, "b": B, "C": C}
    for j, f in enumerate(s):
        for i, ch in enumerate(f):
            if ch in c:
                l.punto(x + i, y + j, c[ch])


def cubo(l, x, y, w, h, R):
    for j in range(h):
        m = j * 2 // h
        for i in range(w - m * 2):
            v = i / (w - m * 2)
            l.punto(x + m + i, y + j, R[3] if v < 0.2 else R[2] if v < 0.6 else R[1])
    l.rect(x - 1, y, w + 2, 1, R[3])
    l.rect(x, y + h // 2, w - 1, 1, R[0])


ZINC = ("4c6474", "6f8d9c", "98b6c0", "d2e6e6")
ROSA = ("8a3a50", "c25a72", "ea8c98", "ffc4c0")
CREMA = ("9a7a50", "cdb07c", "ecd9aa", "fdf3d2")
AZUL = ("23456b", "3a6f9f", "62a0c8", "b0dcec")


def carrito(k=0, W=38, H=48):
    l = Lienzo(W, H)
    # flores de atras hacia adelante
    for x in (4, 32):
        l.rect(x, 9, 2, 24, MAD[1])
        l.rect(x, 9, 1, 24, MAD[3])
    # interior en sombra
    for x, y, n in ((7, 14, "lav"), (10, 12, "lav"), (13, 14, "lav"), (9, 16, "lav")):
        tallo(l, x, y + 4, 27)
        flor(l, n, x, y)
    for x, y, n in ((17, 12, "gir"), (21, 15, "gir"), (16, 17, "gir")):
        tallo(l, x + 2, y + 4, 27)
        flor(l, n, x, y)
    for x, y, n in ((26, 13, "tulR"), (29, 16, "tulA"), (25, 18, "tulR")):
        tallo(l, x + 2, y + 3, 27)
        flor(l, n, x, y)
    for x, y, s in ((8, 25, -1), (12, 24, 1), (18, 25, -1), (22, 24, 1), (27, 25, -1), (30, 24, 1)):
        hojita(l, x, y, s)
    cubo(l, 7, 24, 8, 8, ZINC)
    cubo(l, 16, 24, 8, 8, CREMA)
    cubo(l, 25, 24, 7, 8, AZUL)
    # cajon de madera
    l.rect(1, 32, 36, 9, MAD[1])
    l.rect(1, 32, 36, 1, MAD[3])
    l.rect(1, 33, 36, 3, MAD[2])
    l.rect(1, 36, 36, 1, MAD[0])
    l.rect(1, 37, 36, 3, MAD[2])
    l.rect(1, 40, 36, 1, MAD[0])
    for x in (9, 20, 30):
        l.rect(x, 33, 1, 3, MAD[1])
    for x in (5, 25, 33):
        l.rect(x, 37, 1, 3, MAD[1])
    # ramitos en el frente
    for x, y, n in ((3, 31, "marg"), (29, 31, "rosa")):
        flor(l, n, x, y)
    hojita(l, 8, 35, 1)
    hojita(l, 29, 35, -1)
    # letrero
    l.rect(13, 33, 12, 7, MAD[0])
    l.rect(14, 34, 10, 5, CREMA[3])
    letras(l, 16, 34, (".#.#.", "#####", ".###.", "..#.."), "d8486a")
    # ruedas
    for cx in (9, 28):
        for y in range(36, 48):
            for x in range(cx - 6, cx + 7):
                d = math.hypot(x - cx, y - 42)
                if d <= 5.4:
                    if d > 4.2:
                        l.punto(x, y, MAD[0])
                    elif d > 3:
                        l.punto(x, y, MAD[3] if x + y < cx + 42 else MAD[1])
                    elif d < 1.2:
                        l.punto(x, y, "f2c65a")
                    elif x == cx or y == 42:
                        l.punto(x, y, MAD[2])
                    else:
                        l.punto(x, y, "3a241c")
    # toldo de rayas con flecos redondos
    for x in range(1, 37):
        b = ((x - 1) // 4) % 2
        R = ROSA if b else CREMA
        for y in range(1, 8):
            if x < 1 + max(0, 3 - y) or x > 36 - max(0, 3 - y):
                continue
            l.punto(x, y, R[3] if y < 3 else R[2])
        i = (x - 1) % 4
        for y in range(8, 11 if i in (1, 2) else 10):
            l.punto(x, y, R[1])
    l.rect(3, 1, 32, 1, MAD[2])
    m = Lienzo(W + 2, H + 2)
    m.pegar(l, 1, 1)
    m.contorno(X)
    if k:
        x, y = ((28, 9), (27, 10), (28, 10))[k - 1]
        mariposa(m, x - (1 if k == 1 else 0), y + (k - 1), (k - 1) % 2)
    return m


def regadera(k=0):
    W, H = 28, 34
    l = Lienzo(W, H)
    d = (0, 1)[k]
    for x, y, n, b in (
        (9, 2, "tulR", 14),
        (4, 6, "marg", 12),
        (14, 5, "tulA", 15),
        (8, 8, "rosa", 12),
        (13, 10, "marg", 15),
        (4, 11, "lav", 11),
        (19, 8, "lav", 17),
    ):
        q = d if y < 8 else 0
        tallo(l, x + 2 + q, y + 4, 20, b - x - 2 - q)
        flor(l, n, x + q, y)
    for x, y, s in ((8, 18, -1), (5, 17, -1), (17, 17, 1), (12, 17, 1)):
        hojita(l, x, y, s)
    # asa, pico y cuerpo
    q = [(6, 21), (2, 20), (1, 24), (3, 29), (6, 30)]
    l.linea(q, AZUL[0], 2)
    l.linea([(a, b) for a, b in q], AZUL[2])
    poli(l, [(17, 28), (17, 24), (24, 17), (26, 18), (20, 29)], AZUL[2])
    l.linea([(18, 28), (25, 19)], AZUL[1])
    l.linea([(17, 24), (23, 18)], AZUL[3])
    l.linea([(22, 15), (27, 20)], AZUL[1], 2)
    l.linea([(22, 15), (26, 19)], AZUL[3])
    for y in range(20, 33):
        m = 0 if y < 30 else 0
        for x in range(5, 19):
            v = (x - 5) / 13
            l.punto(x, y, AZUL[3] if 0.12 < v < 0.26 else AZUL[2] if v < 0.62 else AZUL[1])
    l.rect(4, 20, 16, 2, AZUL[2])
    l.rect(4, 20, 16, 1, AZUL[3])
    l.rect(5, 31, 14, 1, AZUL[0])
    flor(l, "marg", 9, 24)
    m = Lienzo(W + 2, H + 2)
    m.pegar(l, 1, 1)
    m.contorno(X)
    return m


def secas(k=0):
    # Tres ramos boca abajo. Los hilos suben hasta el techo; los ramos se mecen un pixel.
    W, H = 36, 38
    l = Lienzo(W, H)
    s = (0, 1, 0, -1)[k]
    for x in (6, 29):
        l.linea([(x, 0), (x, 10)], "c9a870")
    for y, c in ((10, MAD[3]), (11, MAD[2]), (12, MAD[1])):
        l.rect(1, y, 34, 1, c)
    for x in (1, 34):
        l.rect(x, 10, 1, 3, MAD[0])

    def w(y):
        return round(s * (y - 14) / 18)

    def ramo(cx, largo, cab, cinta, hoj):
        for i in range(-3, 4):
            y1 = largo - abs(i) * 2
            t = cx + (1 if i > 0 else -1 if i < 0 else 0)
            l.linea([(t, 13), (t + w(18), 18), (cx + i * 1.6 + w(y1), y1)], hoj[abs(i) % 2])
        for x, y, n in cab:
            flor(l, n, cx + x + w(y), y)
        l.rect(cx - 1 + w(16), 16, 3, 2, cinta[1])
        l.rect(cx - 1 + w(16), 16, 2, 1, cinta[0])
        l.punto(cx + 2 + w(17), 18, cinta[1])
        l.punto(cx + 2 + w(17), 19, cinta[1])

    SEC = ("8b8a4e", "a9a562")
    F["lavs"] = (["lL", "Ll", "lL", "Ll", ".l"], {"l": "a78fc8", "L": "7a62a4"})
    F["rosas"] = ([".pr.", "pRRr", "rRrp", ".rr."], {"r": "dc8a80", "R": "a8505a", "p": "f2bca8"})
    F["tri"] = (["a.", "ba", "ab", "ba", "ab", "a."], {"a": "e6c274", "b": "b98a3e"})
    F["hojs"] = (["ab.", ".abb", "aab.", ".bb"], {"a": "8fae7c", "b": "5f8460"})
    ramo(
        7,
        31,
        [(-5, 23, "lavs"), (-2, 26, "lavs"), (1, 28, "lavs"), (3, 24, "lavs"), (0, 22, "lavs")],
        ("f0dcb0", "c9a870"),
        SEC,
    )
    ramo(
        18,
        33,
        [(-6, 23, "hojs"), (3, 23, "hojs"), (-4, 26, "rosas"), (1, 27, "rosas"), (-2, 31, "rosas"), (-2, 22, "rosas")],
        ("f5a0a0", "c25a72"),
        ("5f8460", "7d9c6c"),
    )
    ramo(
        28,
        30,
        [(-4, 22, "tri"), (-2, 25, "tri"), (1, 26, "tri"), (3, 22, "tri"), (0, 21, "tri")],
        ("b0dcec", "62a0c8"),
        ("b98a3e", "d2a858"),
    )
    m = Lienzo(W + 2, H + 2)
    m.pegar(l, 1, 1)
    m.contorno(X)
    return m


def tira(fr):
    w, h = fr[0].w, fr[0].h
    t = Lienzo(w * len(fr), h)
    for i, f in enumerate(fr):
        t.pegar(f, i * w, 0)
    return t


ANIM = {
    "carrito_flores": [carrito(k) for k in (0, 1, 2, 3)],
    "regadera_ramo": [regadera(0), regadera(1)],
    "flores_secas": [secas(k) for k in range(4)],
}


def accesorios():
    def g(l, n):
        return l.guardar(f"tienda/acc_{n}.png")

    def b(l, cx):
        petalito(l, cx, 48)
        m = Lienzo(96, 96)
        m.pegar(l, 0, 1)
        return m

    g(
        b(
            capa([(50, 46.5, 10, 4, 30, 14, 11, 0), (46, 46.5, 6.5, 3, 34, 12, 11, 1), (42, 46.5, 5, 4, 62, 9, 8, 1)]),
            46,
        ),
        "capa_hojas",
    )
    g(
        detras_del_pie(
            b(
                capa([(49, 47, 10, 4, 34, 13, 11, 0), (46, 47, 6.5, 3, 38, 12, 11, 1), (42, 46.5, 5, 4, 62, 9, 8, 1)]),
                46,
            )
        ),
        "capa_hojas_sentado",
    )
    g(
        b(
            capa([(50, 47.5, 10, 4, 24, 15, 11, 0), (46, 47.5, 6.5, 3, 30, 12, 11, 1), (42, 47.5, 5, 4, 62, 9, 8, 1)]),
            47,
        ),
        "capa_hojas_mantou",
    )
    g(
        b(capa([(50, 48, 9.5, 4, 26, 14, 11, 0), (46, 48, 6.5, 3, 32, 12, 11, 1), (42, 48, 5, 4, 62, 9, 8, 1)]), 47),
        "capa_hojas_mantou_sentado",
    )
    g(collar(46, 45), "collar_margaritas")
    g(detras_del_pie(collar(46, 45), borde=False), "collar_margaritas_sentado")
    g(collar(47, 45), "collar_margaritas_mantou")
    g(collar(47, 45), "collar_margaritas_mantou_sentado")
    g(tulipan(47, 1), "gorro_tulipan")
    g(tulipan(47, 3), "gorro_tulipan_mantou")


def decoraciones():
    for n, f in ANIM.items():
        tira(f).guardar(f"tienda/anim_{n}.png")
        f[0].guardar(f"tienda/deco_{n}.png")


if __name__ == "__main__":
    accesorios()
    decoraciones()
