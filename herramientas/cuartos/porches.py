"""Dibuja el balcón de los cuartos que usan la misma construcción que los de referencia.

Todos los balcones de la app son un porche visto de frente: techo, puerta a la izquierda, dos postes,
baranda con el paisaje detrás, ventana con jardinera a la derecha, banca, tapete y un objeto del cuarto.
Aquí cada cuarto solo dice sus colores y dibuja sus detalles.

Uso: python3 porches.py [cuarto ...]        (sin nombres, dibuja todos los de CUARTOS)
El paisaje sale de paisajes/<cuarto>_<momento>.png, de 260x72, y va detrás del porche desde y=8."""

import math
import random
import sys
from pathlib import Path

from PIL import Image

from lib import MOMENTOS, SALIDA, VACIO, Lienzo, moteado, tinte, trama, veta

W, H = 260, 112
AQUI = Path(__file__).resolve().parent
PISO = 80
VIDRIO = dict(
    dia=("6f9fc4", "a4c9de", "d9ecf2"),
    amanecer=("a99fc0", "d6bccb", "f3dcd5"),
    atardecer=("e0915a", "f3b56c", "ffdc9a"),
    noche=("e2a04e", "f5c26a", "ffe3a0"),
)


# ---------------------------------------------------------------- piezas comunes


def duela(l, c):
    """Piso de tablas en perspectiva: las juntas se abren desde el centro."""
    filas = (80, 84, 89, 95, 103, 112)
    for j in range(5):
        y0, y1 = filas[j], filas[j + 1]
        ancho = 30 + j * 4
        for i in range(-3, 12):
            x = i * ancho + (j * 17) % 31
            a, b = max(0, x), min(W, x + ancho)
            if b > a:
                tono = [(1, 2, 3), (1, 2, 2), (2, 2, 3)][(i * 2 + j) % 3]
                veta(l, a, y0, b - a, y1 - y0, [c["piso"][k] for k in tono], False, j * 9 + i + 40, 0.3)
            if x >= 0:
                l.rect(x, y0, 1, y1 - y0, c["piso"][0])
        l.rect(0, y0, W, 1, c["piso"][3])
        l.rect(0, y1 - 1, W, 1, c["piso"][0])


def ladrillo(l, c):
    """Piso de baldosa de barro, con cada pieza de un tono apenas distinto."""
    r = random.Random(8)
    filas = (80, 85, 91, 98, 106, 112)
    for j in range(5):
        y0, y1 = filas[j], filas[j + 1]
        ancho = 22 + j * 4
        for i in range(-1, 14):
            x = i * ancho - (j % 2) * ancho // 2
            tono = r.choice([1, 2, 2, 2, 3])
            l.rect(x, y0, ancho, y1 - y0, c["piso"][tono])
            for _ in range(4):
                l.rect(x + r.randrange(2, ancho - 3), y0 + r.randrange(1, y1 - y0), 2, 1, c["piso"][r.choice([1, 3])])
            l.rect(x, y0, ancho, 1, c["piso"][4])
            l.rect(x + ancho - 1, y0, 1, y1 - y0, c["piso"][0])
        l.rect(0, y1 - 1, W, 1, c["piso"][0])


def tejas(l, c):
    """Techo de tejas redondas."""
    t = c["techo"]
    for x in range(W):
        q = x % 8
        for y in range(8):
            l.punto(x, y, t[3] if q in (2, 3) and y > 1 else t[1] if q in (6, 7) else t[2])
        l.punto(x, 0, t[3])
        if q == 7:
            l.rect(x, 1, 1, 8, t[0])
        if q < 7:
            l.rect(x, 7, 1, 2 if 1 <= q <= 5 else 1, t[1])
            l.punto(x, 9 if 1 <= q <= 5 else 8, t[0])


def vigas(l, c, y):
    """Puntas de las vigas y sombra del alero sobre las paredes."""
    for x0, x1 in ((0, 36), (224, W)):
        for x in range(x0, x1):
            for k in range(7):
                if trama(x, y + k) < 0.8 - k * 0.13:
                    l.punto(x, y + k, c["pared"][0])
    for x in range(8, W, 22):
        l.rect(x, y - 1, 4, 4, c["borde"])
        l.rect(x, y - 1, 4, 3, c["madera"][1])


def muros(l, c):
    for x, w in ((0, 38), (222, 38)):
        if "muro" in c:
            c["muro"](l, x, 8, w, 72)
        else:
            moteado(l, x, 8, w, 72, c["pared"][:4], x + 1)
        c["zocalo"](l, c, x, w)
    l.rect(0, PISO, W, 1, c["borde"])


def puerta(l, c, hoja):
    m = c["madera"]
    l.rect(7, 11, 30, 69, c["borde"])
    l.rect(8, 12, 28, 68, m[2])
    l.rect(8, 12, 28, 1, m[4])
    l.rect(8, 12, 1, 68, m[4])
    l.rect(11, 15, 22, 65, c["borde"])
    hoja(l, c, 12, 16, 20, 62)
    l.rect(6, 78, 32, 2, m[3])
    l.rect(6, 80, 32, 1, c["borde"])


def postes(l, c):
    m = c["poste"]
    for x in (36, 219):
        l.rect(x, 8, 5, 73, c["borde"])
        l.rect(x + 1, 8, 3, 72, m[1])
        l.rect(x + 1, 8, 1, 72, m[2])
        l.rect(x - 1, 77, 7, 5, c["borde"])
        l.rect(x, 78, 5, 3, m[1])
        l.rect(x, 78, 5, 1, m[2])


def ventana(l, c):
    m = c["madera"]
    l.rect(227, 20, 26, 35, c["borde"])
    l.rect(228, 21, 24, 33, m[3])
    l.rect(228, 21, 24, 1, m[4])
    l.rect(228, 21, 1, 33, m[4])
    l.rect(251, 22, 1, 32, m[1])
    l.rect(230, 23, 20, 30, c["borde"])


def vidrio_ventana(l, c, momento):
    v = VIDRIO[momento]
    for y in range(28):
        for x in range(18):
            l.punto(231 + x, 24 + y, v[1] if trama(x, y) < 0.15 + y / 40 else v[0])
    if momento == "dia":
        for k in range(8):
            l.rect(233 + k, 38 - k, 2, 1, v[2])
    cr = c["cortina"]
    oscuro = 0 if momento == "noche" else 1
    for x in range(18):
        alto = 11 + (2 if x % 6 < 3 else 0)
        l.rect(231 + x, 24, 1, alto, cr[oscuro + (1 if x % 3 == 1 else 0)])
        l.punto(231 + x, 24 + alto - 1, cr[0])
    m = c["madera"][2 if momento != "noche" else 1]
    l.rect(239, 24, 2, 28, m)
    l.rect(231, 38, 18, 1, m)


def jardinera(l, c):
    r = random.Random(4)
    m = c["jardinera"]
    l.rect(225, 53, 30, 8, c["borde"])
    l.rect(226, 54, 28, 6, m[1])
    l.rect(226, 54, 28, 1, m[2])
    l.rect(226, 59, 28, 1, m[0])
    for x in range(226, 253, 2):
        l.rect(x, 50 + r.randint(0, 2), 2, 4, r.choice(c["hojas"]))
    for x in range(227, 253, 4):
        l.rect(x, 49 + r.randint(0, 2), 2, 2, r.choice(c["flores"]))


def banca(l, c):
    m = c["banca"]
    for x in range(45, 219):
        for y in (105, 106, 107):
            if trama(x, y) < 0.55:
                l.punto(x, y, c["piso"][0])
    for x in (54, 126, 196):
        l.rect(x, 95, 6, 14, c["borde"])
        l.rect(x + 1, 95, 4, 13, m[1])
        l.rect(x + 1, 95, 1, 13, m[2])
    l.rect(60, 100, 136, 3, c["borde"])
    l.rect(60, 101, 136, 1, m[1])
    l.rect(126, 95, 6, 14, c["borde"])
    l.rect(127, 95, 4, 13, m[1])
    l.rect(127, 95, 1, 13, m[2])
    l.rect(46, 88, 164, 9, c["borde"])
    veta(l, 47, 89, 162, 4, m[2:5], False, 3, 0.3)
    l.rect(47, 89, 162, 1, m[4])
    l.rect(47, 93, 162, 1, m[1])
    veta(l, 47, 94, 162, 2, (m[1], m[2], m[2]), False, 4, 0.3)


def tapete(l, c):
    a, b, d = c["tapete"]
    for j in range(8):
        x = 6 - j // 2
        l.rect(x, 83 + j, 32, 1, c["borde"] if j in (0, 7) else d if j in (2, 5) else b if j in (1, 6) else a)
        l.punto(x, 83 + j, c["borde"])
        l.punto(x + 31, 83 + j, c["borde"])


# ---------------------------------------------------------------- Pottery studio


def zocalo_azulejo(l, c, x0, w):
    m, z = c["madera"], c["azul"]
    l.rect(x0, 56, w, 24, "f0e4cc")
    l.rect(x0, 55, w, 1, m[4])
    l.rect(x0, 56, w, 1, m[2])
    for x in range(x0 - x0 % 10, x0 + w, 10):
        for y in (57, 67):
            for a, b, alto, ancho in ((0, 0, 10, 1), (0, 9, 1, 10)):
                for i in range(ancho):
                    for j in range(alto):
                        if x0 <= x + a + i < x0 + w:
                            l.punto(x + a + i, y + b + j, "d5c0a1")
            for a, b in ((4, 2), (5, 2), (4, 6), (5, 6), (3, 3), (6, 3), (3, 5), (6, 5), (3, 4), (6, 4)):
                if x0 <= x + a < x0 + w:
                    l.punto(x + a, y + b, z[1] if (a + b) % 3 else z[2])
    l.rect(x0, 77, w, 3, z[1])
    l.rect(x0, 77, w, 1, z[2])
    l.rect(x0, 79, w, 1, z[0])


def puerta_ceramica(l, c, x, y, w, h):
    m, z = c["madera"], c["azul"]
    l.rect(x, y, w, h, m[3])
    for j in range(5):
        for i in range(3):
            l.rect(x + 1 + i * 6 + (i > 0), y + 2 + j * 9, 6 if i == 0 else 5, 8, "f4e9ce")
            l.rect(x + 1 + i * 6 + (i > 0), y + 9 + j * 9, 6 if i == 0 else 5, 1, "d5c0a1")
    l.rect(x + 1, y + 49, w - 2, 11, m[1])
    l.rect(x + 2, y + 50, w - 4, 9, m[2])
    l.rect(x + 2, y + 50, w - 4, 1, m[4])
    l.rect(x + w - 3, y + 28, 2, 6, c["borde"])
    # noren índigo con un cuenco pintado
    for i in range(w):
        corte = i in (6, 13)
        l.rect(x + i, y, 1, 17 if not corte else 3, z[1] if i % 5 else z[0])
        l.punto(x + i, y + 17, c["borde"] if not corte else "f4e9ce")
    l.rect(x, y, w, 1, z[2])
    l.rect(x + 7, y + 8, 6, 1, "f0e4cc")
    l.rect(x + 8, y + 9, 4, 2, "f0e4cc")
    l.rect(x + 9, y + 11, 2, 1, "f0e4cc")
    l.rect(x + 8, y + 5, 1, 2, "f0e4cc")
    l.rect(x + 11, y + 5, 1, 2, "f0e4cc")


def baranda_ceramica(l, c):
    m = c["madera"]
    for y, alto in ((61, 3), (76, 4)):
        l.rect(41, y, 178, alto, m[2])
        l.rect(41, y, 178, 1, m[4])
        l.rect(41, y + alto - 1, 178, 1, m[0])
    for x in range(44, 217, 7):
        l.rect(x, 64, 3, 12, m[2])
        l.rect(x, 64, 1, 12, m[4])
        l.rect(x + 2, 64, 1, 12, m[1])


def vasijas(l, c):
    """Piezas recién horneadas sobre un banquito."""
    m, z = c["madera"], c["azul"]
    l.rect(226, 98, 28, 4, c["borde"])
    l.rect(227, 99, 26, 2, m[3])
    l.rect(227, 99, 26, 1, m[4])
    for x in (228, 248):
        l.rect(x, 101, 4, 9, c["borde"])
        l.rect(x + 1, 101, 2, 8, m[2])
    for cx, base, anchos, tono in (
        (234, 98, (4, 4, 6, 8, 10, 11, 12, 12, 11, 9, 7), (z[0], z[1], z[2], "f0e4cc")),
        (247, 98, (6, 6, 5, 8, 10, 10, 9, 6), ("9b604a", "b97855", "d39872", "d39872")),
        (240, 110, (12, 12, 11, 10, 8, 6), ("d5c0a1", "f0e4cc", "fffaf0", z[1])),
    ):
        n = len(anchos)
        for j, a in enumerate(anchos):
            y = base - n + j
            l.rect(cx - a // 2 - 1, y, a + 2, 1, c["borde"])
            l.rect(cx - a // 2, y, a, 1, tono[3] if j in (n - 5, n - 3) else tono[1])
            l.punto(cx - a // 2, y, tono[2])
            l.punto(cx - a // 2 + a - 1, y, tono[0])
        l.rect(cx - anchos[0] // 2, base - n - 1, anchos[0], 1, c["borde"])


# ---------------------------------------------------------------- Firefly Express


def techo_tren(l, c):
    """Marquesina del vagón con festón de lona."""
    v = c["verde"]
    l.rect(0, 0, W, 5, v[1])
    l.rect(0, 0, W, 1, v[2])
    l.rect(0, 4, W, 1, c["laton"][1])
    l.rect(0, 5, W, 1, c["borde"])
    for x in range(W):
        q = x % 12
        claro = x // 12 % 2
        t = ("dac395", "ffe7b1") if claro else ("81353a", "a64543")
        alto = 2 if q in (0, 11) else 3 if q in (1, 10) else 4
        l.rect(x, 6, 1, alto, t[1])
        l.punto(x, 5 + alto, t[0])
        l.punto(x, 6 + alto, c["borde"])


def zocalo_tren(l, c, x0, w):
    v, la = c["verde"], c["laton"]
    l.rect(x0, 50, w, 30, v[1])
    l.rect(x0, 49, w, 1, c["borde"])
    l.rect(x0, 50, w, 1, la[2])
    l.rect(x0, 51, w, 1, la[0])
    l.rect(x0, 52, w, 1, c["borde"])
    for x in range(x0 + 1, x0 + w - 9, 12):
        l.rect(x, 63, 11, 13, v[2])
        l.rect(x + 1, 64, 9, 11, v[0])
        l.rect(x + 2, 65, 7, 9, v[1])
        l.rect(x + 3, 66, 1, 7, v[2])
    l.rect(x0, 78, w, 1, la[1])


def puerta_tren(l, c, x, y, w, h):
    r, la = c["rojo"], c["laton"]
    veta(l, x, y, w, h, (r[0], r[1], r[1]), True, 5, 0.2)
    l.rect(x, y, w, 1, r[2])
    l.rect(x, y, 1, h, r[2])
    l.rect(x + 3, y + 4, 14, 24, c["borde"])
    l.rect(x + 4, y + 5, 12, 22, la[1])
    l.rect(x + 5, y + 6, 10, 20, c["borde"])
    l.rect(x + 3, y + 40, 14, 17, r[0])
    l.rect(x + 4, y + 41, 12, 15, r[1])
    l.rect(x + 4, y + 41, 12, 1, r[2])
    for a, b in ((0, -3), (-1, -1), (0, -1), (1, -1), (-3, 0), (-2, 0), (2, 0), (3, 0), (-1, 1), (0, 1), (1, 1), (0, 3), (0, 2), (0, -2), (-1, 0), (0, 0), (1, 0)):
        l.punto(x + 10 + a, y + 48 + b, la[1])
    l.punto(x + 10, y + 48, la[2])
    l.rect(x + 16, y + 31, 2, 5, la[2])
    l.punto(x + 17, y + 35, la[0])


def vidrio_puerta_tren(l, c, momento):
    v = VIDRIO[momento]
    for j in range(18):
        for i in range(8):
            l.punto(18 + i, 23 + j, v[1] if trama(i, j) < 0.2 + j / 26 else v[0])
    for k in range(5):
        l.punto(19 + k, 33 - k, v[2])
        l.punto(19 + k, 36 - k, v[2])


def baranda_tren(l, c):
    la = c["laton"]
    for y in (61, 76):
        l.rect(41, y, 178, 3, c["borde"])
        l.rect(41, y, 178, 1, la[2])
        l.rect(41, y + 1, 178, 1, la[1])
    for x in range(46, 217, 12):
        l.rect(x, 64, 1, 12, la[0])
        for a, b in ((-1, 0), (-2, 1), (-3, 2), (-3, 3), (-2, 4), (-1, 5), (1, 6), (2, 7), (3, 8), (3, 9), (2, 10), (1, 11)):
            l.punto(x + a, 64 + b, la[0])
            l.punto(x - a, 64 + b, la[0])
        l.rect(x - 1, 69, 3, 2, la[1])


def maletas(l, c):
    v, la = c["verde"], c["laton"]
    for x, y, w, h, t in ((225, 95, 29, 15, ("623a32", "96553c", "c88d4f")), (229, 83, 21, 12, v)):
        l.rect(x, y, w, h, c["borde"])
        l.rect(x + 1, y + 1, w - 2, h - 2, t[1])
        l.rect(x + 1, y + 1, w - 2, 1, t[2])
        l.rect(x + 1, y + h - 2, w - 2, 1, t[0])
        for q in (x + 4, x + w - 6):
            l.rect(q, y + 1, 2, h - 2, "623a32")
            l.rect(q, y + 4, 2, 2, la[2])
    l.rect(235, 80, 9, 3, c["borde"])
    l.rect(236, 81, 7, 1, la[1])
    l.rect(236, 100, 6, 5, "ffe7b1")
    l.rect(237, 102, 4, 1, "a64543")
    l.rect(237, 87, 3, 2, "ffe7b1")


# ---------------------------------------------------------------- Cloudtop Observatory


def techo_cobre(l, c):
    """Alero azul noche con remate dorado y estrellas."""
    n, o = c["noche"], c["oro"]
    l.rect(0, 0, W, 8, n[1])
    for x in range(W):
        for y in range(1, 6):
            if trama(x, y) < 0.14:
                l.punto(x, y, n[2])
    l.rect(0, 0, W, 1, n[3])
    for x in range(10, W, 26):
        l.estrella(x, 3, o[1], o[3])
        l.punto(x + 13, 2, o[2])
    l.rect(0, 6, W, 1, o[2])
    l.rect(0, 7, W, 1, o[0])
    l.rect(0, 8, W, 1, c["borde"])
    for x in range(4, W, 8):
        l.rect(x, 9, 3, 1, o[1])
        l.punto(x + 1, 10, o[1])


def zocalo_nogal(l, c, x0, w):
    m, o = c["madera"], c["oro"]
    l.rect(x0, 54, w, 26, m[1])
    l.rect(x0, 53, w, 1, c["borde"])
    l.rect(x0, 54, w, 1, m[4])
    l.rect(x0, 55, w, 1, o[0])
    l.rect(x0, 56, w, 1, c["borde"])
    for x in range(x0 + 1, x0 + w - 9, 12):
        l.rect(x, 59, 11, 18, m[0])
        l.rect(x + 1, 60, 9, 16, m[2])
        l.rect(x + 1, 60, 9, 1, m[3])
        l.estrella(x + 5, 68, o[1], o[3])


def puerta_luna(l, c, x, y, w, h):
    n, o = c["noche"], c["oro"]
    veta(l, x, y, w, h, (n[0], n[1], n[1]), True, 6, 0.2)
    l.rect(x, y, w, 1, n[3])
    l.rect(x, y, 1, h, n[3])
    for a, b, t in ((5, 7, 1), (14, 5, 0), (3, 17, 0), (6, 33, 0), (4, 53, 1), (13, 56, 0)):
        if t:
            l.estrella(x + a, y + b, o[1], o[3])
        else:
            l.punto(x + a, y + b, n[3])
    for j in range(-7, 8):
        for i in range(-7, 8):
            if i * i + j * j <= 50 and (i - 3) ** 2 + (j + 1) ** 2 > 32:
                l.punto(x + 10 + i, y + 20 + j, o[2] if j < 3 else o[1])
    l.rect(x + 3, y + 40, 14, 8, n[0])
    l.rect(x + 4, y + 41, 12, 6, n[2])
    l.rect(x + 4, y + 41, 12, 1, n[3])
    l.rect(x + 16, y + 32, 2, 5, o[2])
    l.punto(x + 17, y + 36, o[0])


def baranda_astros(l, c):
    o = c["oro"]
    for y in (61, 76):
        l.rect(41, y, 178, 3, c["borde"])
        l.rect(41, y, 178, 1, o[2])
        l.rect(41, y + 1, 178, 1, o[1])
    for x in range(44, 218, 6):
        l.rect(x, 64, 1, 12, c["noche"][0])
    fases = (0, 0.12, 0.25, 0.38, 0.5, 0.62, 0.75, 0.88)
    for k, x in enumerate(range(53, 215, 24)):
        cx, t = x, math.cos(2 * math.pi * fases[(k + 1) % 8])
        for j in range(-4, 5):
            for i in range(-4, 5):
                if i * i + j * j > 18:
                    continue
                ancho = math.sqrt(max(0, 18 - j * j))
                luz = i >= t * ancho if (k + 1) % 8 <= 4 else i <= -t * ancho
                borde = i * i + j * j > 11
                l.punto(cx + i, 70 + j, c["borde"] if borde else o[3] if luz else c["noche"][2])


def globo_celeste(l, c):
    n, o, m = c["noche"], c["oro"], c["madera"]
    l.rect(231, 105, 17, 5, c["borde"])
    l.rect(232, 106, 15, 3, m[2])
    l.rect(232, 106, 15, 1, m[4])
    l.rect(237, 100, 5, 6, c["borde"])
    l.rect(238, 100, 3, 6, o[1])
    l.disco(239, 91, 11, c["borde"])
    l.disco(239, 91, 10, o[1])
    l.disco(239, 91, 9, c["borde"])
    for j in range(-8, 9):
        for i in range(-8, 9):
            d = i * i + j * j
            if d <= 66:
                v = (i + j) / 16 + (trama(239 + i, 91 + j) - 0.5) * 0.35
                l.punto(239 + i, 91 + j, n[3] if v < -0.45 else n[2] if v < 0.1 else n[1])
    for x, y in ((234, 87), (241, 86), (244, 92), (237, 95)):
        l.punto(x, y, o[3])
    l.linea([(234, 87), (241, 86), (244, 92)], n[3], 1)
    for x, y in ((234, 87), (241, 86), (244, 92), (237, 95), (240, 97)):
        l.punto(x, y, o[3])
    for i in range(-10, 11):
        l.punto(239 + i, 91 + round(i * 0.35), o[2] if i < 3 else o[1])


# ---------------------------------------------------------------- cuartos

CUARTOS = {
    "ceramica": dict(
        borde="2f2623",
        pared=("d0c0a4", "e9dcc1", "f2e8d2", "f8f0de"),
        piso=("8a624c", "ab684d", "b97855", "c98b65", "d39872"),
        madera=("4a382d", "624b3c", "75563e", "937054", "be9971"),
        poste=("4a382d", "75563e", "be9971"),
        banca=("4a382d", "624b3c", "75563e", "937054", "ab8868"),
        techo=("26343f", "34546d", "456b83", "7698aa"),
        azul=("34546d", "456b83", "7698aa"),
        jardinera=("34546d", "456b83", "7698aa"),
        cortina=("c9b592", "e6d5ba", "f4e9ce"),
        hojas=("4f7a55", "6f9a63", "3f6448"),
        flores=("e0909a", "f3c3c4", "fff3ea"),
        tapete=("456b83", "34546d", "f0e4cc"),
        farol="papel",
        lugar_farol=56,
        suelo=ladrillo,
        cubierta=tejas,
        zocalo=zocalo_azulejo,
        hoja=puerta_ceramica,
        baranda=baranda_ceramica,
        objeto=vasijas,
        alero=11,
    ),
    "expreso": dict(
        borde="241d22",
        pared=("c9ae7c", "e9cf9e", "f1dcb2", "f8e8c6"),
        piso=("4d2d2a", "623a32", "774537", "8f563f", "a96948"),
        madera=("4a2a28", "623a32", "774537", "96553c", "c88d4f"),
        poste=("18383e", "265054", "497873"),
        banca=("4a2a28", "623a32", "774537", "96553c", "c88d4f"),
        verde=("18383e", "265054", "497873"),
        rojo=("81353a", "9c3940", "cf7054"),
        laton=("9a6637", "c88d4f", "e7af59"),
        jardinera=("18383e", "265054", "497873"),
        cortina=("81353a", "9c3940", "b94f4a"),
        hojas=("4f7a4c", "6c9553", "3c6247"),
        flores=("ffe7b1", "e7af59", "e0705c"),
        tapete=("a64543", "87353c", "e7af59"),
        farol="laton",
        suelo=duela,
        cubierta=techo_tren,
        zocalo=zocalo_tren,
        hoja=puerta_tren,
        vidrio_hoja=vidrio_puerta_tren,
        baranda=baranda_tren,
        objeto=maletas,
        alero=11,
    ),
    "observatorio": dict(
        borde="1c1a30",
        pared=("6c73a3", "7b82b2", "8a92c1", "a5add6"),
        piso=("38212f", "553039", "754543", "96604f", "bd8462"),
        madera=("38212f", "553039", "754543", "96604f", "bd8462"),
        poste=("7a4a2c", "b5793b", "ffdf8e"),
        banca=("38212f", "553039", "754543", "96604f", "bd8462"),
        noche=("232a4f", "2f3b6b", "435390", "8b9bd0"),
        oro=("7a4a2c", "b5793b", "e0a94e", "ffdf8e"),
        jardinera=("7a4a2c", "b5793b", "e0a94e"),
        cortina=("232a4f", "2f3b6b", "435390"),
        hojas=("2f6f78", "4fa3a0", "2f5a68"),
        flores=("fff5cf", "d7737a", "b5c1e6"),
        tapete=("2f3b6b", "232a4f", "e0a94e"),
        farol="luna",
        suelo=duela,
        cubierta=techo_cobre,
        zocalo=zocalo_nogal,
        hoja=puerta_luna,
        baranda=baranda_astros,
        objeto=globo_celeste,
        alero=11,
    ),
}


def farol(l, c, momento):
    """Va después del tinte, para que de noche esté encendido."""
    x, y = c.get("lugar_farol", 207), 22
    prendido = momento in ("noche", "atardecer")
    luz = ("f2a94f", "ffd27a", "fff2c4") if prendido else ("cdbb95", "ece0c0", "fbf5e2")
    if callable(c["farol"]):  # los cuartos de 2027 (carpeta taller) traen el suyo
        c["farol"](l, x, luz)
        return
    metal = {"papel": "4a382d", "laton": "c88d4f", "luna": "e0a94e"}[c["farol"]]
    l.rect(x, 9, 1, 6, c["borde"])
    if c["farol"] == "laton":
        l.rect(x - 4, 15, 9, 15, c["borde"])
        l.rect(x - 2, 14, 5, 1, c["borde"])
        l.rect(x - 3, 16, 7, 1, metal)
        l.rect(x - 3, 18, 7, 8, luz[1])
        l.rect(x - 1, 19, 3, 6, luz[2])
        l.rect(x - 3, 18, 1, 8, luz[0])
        l.rect(x - 3, 27, 7, 2, metal)
        return
    radio = 7 if c["farol"] == "papel" else 6
    l.disco(x, y, radio, c["borde"])
    for j in range(-radio, radio + 1):
        for i in range(-radio, radio + 1):
            d = i * i + j * j
            if d <= (radio - 1) ** 2 + 0.3:
                v = (i + j) / radio + (trama(x + i, y + j) - 0.5) * 0.5
                l.punto(x + i, y + j, luz[2] if v < -0.2 else luz[1] if v < 0.7 else luz[0])
    if c["farol"] == "papel":
        for j in (-3, 0, 3):
            for i in range(-5, 6, 2):
                if i * i + j * j < 34:
                    l.punto(x + i, y + j, luz[0])
    l.rect(x - 2, y - radio - 1, 5, 2, metal)
    l.rect(x - 2, y + radio, 5, 2, metal)
    l.rect(x, y + radio + 2, 1, 3, metal)


def porche(cuarto, momento):
    """El porche sin paisaje: donde se ve hacia afuera queda transparente. `cuarto` es un id o sus datos."""
    c = cuarto if isinstance(cuarto, dict) else CUARTOS[cuarto]
    l = Lienzo(W, H)
    c["suelo"](l, c)
    muros(l, c)
    c["cubierta"](l, c)
    vigas(l, c, c["alero"])
    puerta(l, c, c["hoja"])
    c["baranda"](l, c)
    postes(l, c)
    ventana(l, c)
    tapete(l, c)
    banca(l, c)
    c["objeto"](l, c)
    luces = [(c.get("lugar_farol", 207), 22, 92), (240, 40, 60), (22, 34, 44)]
    tinte(l, momento, luces)
    vidrio_ventana(l, c, momento)
    if "vidrio_hoja" in c:
        c["vidrio_hoja"](l, c, momento)
    flores = Lienzo(W, H)
    jardinera(flores, c)
    tinte(flores, momento, luces)
    l.pegar(flores, 0, 0)
    farol(l, c, momento)
    return l


def balcon(cuarto, momento):
    l = Lienzo(W, H)
    l.pegar(Image.open(AQUI / f"paisajes/{cuarto}_{momento}.png").convert("RGBA"), 0, 8)
    l.pegar(porche(cuarto, momento), 0, 0)
    return l


def vidrio(cuarto):
    """Máscara de lo que se ve hacia afuera: por ahí pasan la lluvia, la nieve y las nubes."""
    p = porche(cuarto, "dia")
    v = Lienzo(W, H)
    for y in range(H):
        for x in range(W):
            if not p.hay(x, y):
                v.punto(x, y, "ffffff")
    return v


if __name__ == "__main__":
    for cuarto in sys.argv[1:] or CUARTOS:
        for momento in MOMENTOS:
            balcon(cuarto, momento).img.convert("RGB").save(SALIDA / f"jardin/balcon_{cuarto}_{momento}.png")
        vidrio(cuarto).guardar(f"jardin/vidrio_{cuarto}.png")
