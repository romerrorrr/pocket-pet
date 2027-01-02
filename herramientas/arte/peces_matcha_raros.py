"""Los raros, los súper raros y los legendarios de Matcha Lake. También escribe js/pecesMatcha.js con los 168.

Los míticos, el celestial y los eternos de este lago todavía no existen: van aparte.

Uso: python3 herramientas/arte/peces_matcha_raros.py [id ...]
"""

import json
import math
import sys
from pathlib import Path

from formas import Escalado, Lienzo, elipse, tubo
from peces_2027 import flor5, r, sobre_cuerpo
from peces_matcha import MATCHA, aletita, caja, cara, cipres, colita, contornear, en, m
from peces_otono import hoja, ojo
from pez import (
    X, _ojito, ajolote, aleta, barras, cabeza, destellos, junta, linea, manchas, mezcla, motas, pez, raya, recortar,
    ruido, tortuga,
)
from ropa import forma

ORO = r("7c4a12 b9781e e8b23a ffdc6e fff6c0")
VERDE = r("2c5c2c 4c8c3c 7cb44c b4dc74 e4f8b4")


def cintas(l, F, colores, desde=0.4, alto=1.25, largo=1.45, grosor=1.8):
    """Dos velos largos que salen de los costados."""
    for s, c in zip((-1, 1), colores):
        tubo(l, [(F.px(desde), F.cy + s * F.H * 0.35, 1.2), (F.px(0.75), F.cy + s * F.H * alto, grosor), (F.px(1.1), F.cy + s * F.H * alto * 0.7, grosor - 0.3), (F.px(largo), F.cy + s * F.H * (alto + 0.1), 1.2)], (mezcla(c, X, 0.4), c, mezcla(c, "ffffff", 0.5)), borde=False)


def corazon_latte(l, x, y):
    """Espuma de latte: un corazón dentro de otro, acostado como el pez."""
    for k, c in ((7.6, "fffaec"), (5.4, "6c9c38"), (3.9, "fffaec"), (1.8, "84ac44")):
        for j in range(-9, 10):
            for i in range(-10, 11):
                a, b = (i + 1) / k, j / k
                if (a * a + b * b - 0.72) ** 3 + a ** 3 * b * b * 1.0 < 0 or (abs(b) < 0.62 - a * 0.52 and 0 < a < 1.2):
                    l.punto(x - i, y + j, c)


# ================================================================ Raros (3)
@m("latte_art", "Latte-art koi", 3, (20, 45), 0.56, "tranquilo", "Poured by someone in love ♥")
def _():
    return pez(50, 20, "carpa", r("94bc50 84ac44 9cc45c ecf0c8 fffaec"), r("6c9838 a4cc64 f0f8d0"), ("velo", 0.4, 1.3), (0.3, 0.68, 0.34, "vela"), (0.58, 0.82, 0.28, "velo"), 0.28, 0, orla=("fffaec", 0.84), bigotes=1,
               delante=sobre_cuerpo(lambda l, F: corazon_latte(l, int(F.px(0.54)), int(F.cy))))


@m("koi_matcha", "Matcha koi", 3, (30, 65), 0.62, "pesado")
def _():
    return pez(51, 17, "carpa", r("fffcf0 fcf8e8 f4f0dc e0dcc4"), r("b4c48c e4ecc8 fffcf0"), ("suave", 0.3, 1.25), (0.3, 0.64, 0.36, "alta"), (0.62, 0.8, 0.26), 0.26, 0.18, manchas((7, 9, 0.5, r("5c8c34 84b448 a8d468"))), 0.14, bigotes=2, brillos="e4f8a4")


@m("tortuga_musgo", "Green-haired turtle", 3, (14, 26), 0.6, "pesado", "A thousand years of not hurrying")
def _():
    l = Lienzo(62, 46)
    t = tortuga(42, r("3c4420 5c6c2c 84943c acb858"), r("4c5c34 7c8c50 acbc78 d4dca4"))
    l.pegar(t, 2, 12)
    for i in range(17):
        x = 13 + i * 1.5
        y = 15 - 4 * math.sin(i / 16 * math.pi)
        L = 9 + (i * 5) % 7
        tubo(l, [(x, y, 1.4), (x + L * 0.7, y - 2 + i % 3, 1.4), (x + L * 1.5, y + 5 + i % 4, 0.6)], r("2c5c28 4c8c34 7cbc48 b4e470"), borde=False)
    _l = Lienzo(1, 1)
    _l._usar(l.img)
    _l.contorno(X)
    return recortar(_l)


@m("triton_tianmu", "Tianmu newt", 3, (8, 15), 0.52, "nervioso", "Found at the bottom of a mountain spring", lluvia=True)
def _():
    l = Lienzo(66, 36)
    R = r("2c2420 4c3c34 745c4c a48c70 d0bc98")
    aleta(l, [(36, 16), (46, 8), (60, 12), (64, 17), (54, 22), (40, 21)], (36, 18), r("94402c e0743c fcb464"), 9)
    for x, s in ((18, 1), (34, 1), (22, -1), (37, -1)):
        tubo(l, [(x, 18 + s * 2, 1.9), (x + 2, 18 + s * 8, 1.6), (x - 2, 18 + s * 11, 1.5)], R, borde=False)
    tubo(l, [(8, 17, 5), (16, 17, 4), (28, 18, 5), (40, 18, 3), (60, 16, 1)], R, lambda u, v, s, t: "fc9444" if v > 0.5 or v < -0.5 else "e8743c" if abs(v) < 0.14 and u > 0.16 else None)
    elipse(l, 9, 17.5, 7.4, 6.4, R, dibujo=lambda a, b, t: "fc9444" if abs(b) > 0.66 else None)
    for y in (11, 20):
        l.rect(6, y, 4, 4, "fff4dc")
        _ojito(l, 6, y + 1)
    l.contorno(X)
    destellos(l, "fcc884")
    return recortar(l)


@m("pato_mandarin", "Mandarin-duck fish", 3, (14, 26), 0.56, "tranquilo", "There are always two of them ♥")
def _():
    def plumas(t, v, x, y):
        if t < 0.3:
            if v < 0.26:
                return "2c7c5c" if t > 0.12 else "b4502c"
            return "fff8ec" if v < 0.52 else "e0742c" if (x + int(y)) % 3 else "b4502c"
        if t < 0.42:
            return "6c3c7c" if t < 0.36 else "fff8ec"
        if v > 0.64:
            return "e8c484" if (x + int(y) * 2) % 4 else "c89c5c"

    def vela(l, F):
        x, y = F.px(0.66), F.top(0.66) + 3
        aleta(l, [(x - 8, y), (x - 5, y - 9), (x + 1, y - 13), (x + 9, y - 10), (x + 6, y)], (x - 4, y), r("b4502c ec8c34 fcc46c"), 6, ("fff8ec", 0.84))
        l.linea([(F.px(-0.08), F.cy + 1), (F.px(0.03), F.cy)], "d8403c", 3)
    return pez(41, 18, "carpa", r("3c5c8c 54789c 8c6c54 c89c64 f4e0b4"), r("24406c 4c7cac a8d0dc"), ("suave", 0.24, 1), None, (0.62, 0.8, 0.2), 0.2, 0.18, plumas, detras=vela, brillos="ffe0a0", aire=6)


@m("martin_pescador", "Kingfisher fish", 3, (10, 18), 0.6, "tirones", "It wanted your bait too", hora="amanecer dia")
def _():
    def pico(l, F):
        tubo(l, [(F.px(-0.24), F.cy, 0.8), (F.px(0.05), F.cy, 2.2)], r("241c28 3c3444 6c6474"), recta=True)
    return pez(40, 16, "torpedo", r("1c7cac 2c9cc4 3cacc8 f09c44 e87c2c"), r("1c5c94 34a4d0 9ce8f0"), ("lira", 0.24, 1), (0.34, 0.84, 0.36, "punta"), (0.62, 0.8, 0.2), 0.2, 0.22, junta(motas("a4ecf4", 4, 0.08, 0.02, 0.4, 2), lambda t, v, x, y: "fffcf0" if 0.24 < t < 0.33 and 0.34 < v < 0.72 else "e87c2c" if t < 0.24 and 0.5 < v < 0.72 else None), detras=pico, brillos="a4f0fc")


@m("nutria", "River-otter pup", 3, (30, 55), 0.66, "saltarin", "It gave you a pebble. Then it left. ♥")
def _():
    l = Lienzo(76, 46)
    R = r("3c241c 6c4430 94644490 c0906c e4c4a0".replace("94644490", "946444"))
    P = r("8c6c54 d8b894 f0dcc0 fff4e4")
    tubo(l, [(50, 26, 5), (62, 30, 3.6), (72, 24, 1.4)], R)
    tubo(l, [(18, 20, 9), (30, 24, 10), (44, 25, 9), (54, 27, 6)], R, lambda u, v, s, t: P[2] if v < -0.56 and u < 0.9 else None)
    for x, y in ((46, 34), (52, 32)):
        tubo(l, [(x, y, 2.4), (x + 5, y + 5, 2.4)], R)
    for x in (22, 28):
        tubo(l, [(x, 31, 2.6), (x - 3, 36, 2.4)], R)
    elipse(l, 17, 17, 12, 10.5, R)
    elipse(l, 12, 21, 7, 5.4, P, borde=False)
    for x in (11, 25):
        elipse(l, x, 8, 2.8, 2.8, R)
    l.rect(7, 17, 4, 3, "2c1c20")
    l.rect(10, 11, 3, 4, "1b1322")
    l.rect(10, 11, 1, 1, "ffffff")
    l.rect(19, 12, 3, 4, "1b1322")
    l.rect(19, 12, 1, 1, "ffffff")
    l.linea([(9, 22), (11, 23), (13, 22)], R[0])
    l.rect(22, 17, 3, 2, "e89080")
    elipse(l, 17, 37, 5, 3.4, r("5c645c 8c948c b8c0b4 e4e8dc"))
    l.contorno(X)
    destellos(l, "ffe8b8")
    return recortar(l)


@m("tenmoku", "Tenmoku-glaze fish", 3, (16, 32), 0.56, "pesado", "Tenmoku is how Japan says Tianmu", hora="atardecer noche")
def _():
    def pelo(t, v, x, y):
        # las vetas de "pelo de liebre" que deja el esmalte al escurrir
        if v < 0.1:
            return "c88c3c"
        if (x * 7) % 5 < 2 and v < 0.55 + 0.3 * ruido(x, 1, 4, 2):
            return "b4742c" if v < 0.3 else "84502c"
        if ruido(x, y, 9, 1.4) > 0.8:
            return "7c94c0"
    return pez(43, 20, "redondo", r("4c3430 342430 241c2c 1c1424"), r("3c2428 8c5428 e4ac54"), ("abanico", 0.3, 1.1), (0.34, 0.68, 0.28, "vela"), (0.6, 0.8, 0.22), 0.2, 0.17, pelo, ojo="e8b04c", orla=("f4cc7c", 0.86), brillos="e8b86c")


@m("betta_hojicha", "Hojicha betta", 3, (5, 9), 0.52, "tirones", "Roasted, warm, a little smoky")
def _():
    return pez(34, 13, "huso", r("6c3c28 8c5434 b47848 d8a874"), r("5c3020 a86438 ecb878"), ("luna", 0.72, 2.9), (0.28, 0.8, 1, "vela"), (0.4, 0.9, 1, "velo"), 0.6, 0.18, None, 0.3, orla=("fce8c4", 0.86), brillos="fcd8a0", raya_cola=12)


@m("genmaicha", "Genmaicha fish", 3, (12, 22), 0.5, "nervioso", "Somebody put popcorn in the tea")
def _():
    def arroz(l, F):
        for t, v in ((0.36, 0.26), (0.5, 0.56), (0.62, 0.22), (0.72, 0.62), (0.84, 0.34)):
            x, y = en(F, t, v)
            l.disco(x, y, 1.7, "fffaec")
            l.punto(x + 1, y + 1, "d8b07c")
        for t, h in ((0.36, 2), (0.52, 4), (0.68, 2)):
            x, y = F.px(t), F.top(t) - h
            l.disco(x, y, 2.6, "fffaec")
            l.disco(x + 2, y + 1, 1.6, "f0d8ac")
            l.punto(x + 1, y + 1, "c8944c")
    return pez(41, 17, "carpa", r("7c9c3c 94b04c b4c868 dce0a0"), r("8c6c34 c8a054 f0d898"), ("abanico", 0.28, 1.1), None, (0.6, 0.8, 0.24), 0.24, 0.17, lambda t, v, x, y: "b07c3c" if ruido(x, y, 4, 1.4) > 0.74 else None, delante=arroz, brillos="fff0c4", aire=3)


@m("ranchu_matcha", "Matcha ranchu", 3, (9, 17), 0.5, "tranquilo", "All cheeks")
def _():
    def gorro(l, F):
        for a, b, k in ((0.08, 0.04, 4), (0.19, -0.08, 4.8), (0.05, 0.3, 3.6), (0.29, 0, 4), (0.15, 0.48, 3.4)):
            elipse(l, F.px(a), F.top(0.2) + F.H * (b + 0.12), k, k * 0.92, r("4c7c2c 74a83c 9ccc54 c8e88c"))
        ojo(l, int(F.px(0.16)), int(F.cy) - 3, 4)
    return pez(36, 23, "globo", r("dcecac c8e08c b0d070 94b858"), r("6c9838 a4cc5c e0f4ac"), ("doble", 0.34, 1), None, (0.62, 0.8, 0.2), 0.2, 0.16, None, 0.3, delante=gorro, branquia=False, brillos="e8fcb8")


@m("pez_bonsai", "Bonsai fish", 3, (12, 24), 0.56, "pesado", "Trimmed every Sunday")
def _():
    def arbolito(l, F):
        x, y = F.px(0.54), F.top(0.54) + 2
        tubo(l, [(x, y, 2.6), (x + 4, y - 6, 2), (x - 2, y - 11, 1.6), (x + 2, y - 17, 1.2)], r("4c2c20 7c4c34 ac7850"))
        l.linea([(x + 2, y - 6), (x + 10, y - 9)], "7c4c34", 2)
        for a, b, w, h in ((-7, -11, 7, 3.6), (11, -10, 7, 3.6), (2, -18, 8, 4.4)):
            elipse(l, x + a, y + b, w, h, VERDE)
    return pez(42, 17, "jorobado", r("a4543c 8c4434 743834 5c2c2c"), r("5c2c2c a4543c e0946c"), ("suave", 0.26, 1.1), None, (0.62, 0.8, 0.22), 0.22, 0.17, linea("d8b46c", 0.42, 0.5, 0.26, 1, "fce0a0"), detras=arbolito, aire=16, brillos="c8f08c")


@m("somormujo", "Little-grebe fish", 3, (12, 22), 0.58, "tirones", "Blink and it's underwater", hora="amanecer atardecer")
def _():
    def pico(l, F):
        tubo(l, [(F.px(-0.12), F.cy + 1, 0.8), (F.px(0.04), F.cy, 2)], r("3c3028 e8dc94 fcf8c8"), recta=True)

    def pollito(l, F):
        x, y = F.px(0.66), F.top(0.66) + 1
        elipse(l, x, y, 6, 4, r("5c4838 94785c c4a888 e8d8b8"))
        elipse(l, x - 5, y - 4, 3.6, 3.4, r("5c4838 94785c c4a888 e8d8b8"))
        _ojito(l, int(x - 7), int(y - 5))
    return pez(38, 18, "globo", r("4c342c 6c4c3c 94705c d8bc9c"), r("3c2c28 7c5c4c c0a080"), ("punta", 0.16, 0.5), None, (0.6, 0.78, 0.2), 0.24, 0.2, junta(lambda t, v, x, y: "b4442c" if t < 0.32 and v > 0.34 else None, motas("a4846c", 4, 0.36, 0.1, 0.9, 2)), detras=pico, delante=pollito, ojo="f8e45c", aire=5, brillos="ffe8a8")


@m("pez_canoa", "Little-canoe fish", 3, (22, 40), 0.6, "pesado", "Two seats. One paddle. Us ♥")
def _():
    l = Lienzo(78, 48)
    M = r("5c2c1c 94502c c87c44 eca868 fcd4a0")
    colita(l, 62, 28, 13, 10, r("94502c d88c4c fcc88c"))
    for x, c, p in ((28, "f8f0e0", "3c2a30"), (44, "4c84b4", "5c3424")):
        caja(l, x - 4, 15, 9, 11, (mezcla(c, X, 0.3), c, mezcla(c, "ffffff", 0.4)), 1)
        elipse(l, x, 10, 5.4, 5.2, r("a86c50 f0c49c fcdcbc ffecd8"))
        l.rect(x - 5, 4, 10, 3, p)
        l.rect(x - 1, 7, 6, 3, p)
        l.punto(x - 3, 10, "1b1322")
    l.rect(37, 15, 16, 2, "e8c870")
    l.rect(40, 3, 9, 2, "e8c870")
    forma(l, [(3, 20), (10, 25), (62, 25), (68, 21), (62, 35), (50, 40), (18, 40), (8, 33)], M)
    l.linea([(9, 26), (62, 26)], M[3])
    for x in range(14, 62, 9):
        l.linea([(x, 29), (x + 1, 38)], M[1])
    l.linea([(18, 14), (26, 42)], "7c5238", 2)
    elipse(l, 27, 42, 3, 4, r("7c5238 b88454 e0b47c"))
    _ojito(l, 9, 28)
    l = contornear(l, X)
    destellos(l, "fce8b0")
    return recortar(l)


@m("pez_pasarela", "Boardwalk fish", 3, (20, 38), 0.54, "pesado", "Creaks when it turns")
def _():
    def tablas(t, v, x, y):
        y = int(round(y))
        if t < 0.22:
            return None
        if v < 0.16:
            return "ecc088"
        if y % 4 == 0:
            return "5c3424"
        if (x + (y // 4 % 2) * 7) % 14 == 0:
            return "743c28"
        return "b87850" if y % 4 == 1 else None

    def baranda(l, F):
        for t in (0.28, 0.44, 0.6, 0.76, 0.92):
            l.rect(int(F.px(t)), int(F.top(t)) - 7, 2, 10, "7c4830")
        l.linea([(F.px(0.26), F.top(0.3) - 7), (F.px(0.6), F.top(0.6) - 7), (F.px(0.95), F.top(0.95) - 7)], "c88c5c", 2)
    return pez(51, 16, "torpedo", r("a86844 9c5c3c 8c5038 744030"), r("5c3c2c 84ac48 c8e48c"), ("abanico", 0.24, 1.2), None, (0.64, 0.8, 0.22), 0.22, 0.14, tablas, detras=baranda, brillos="d8f494", aire=4)


@m("raya_nenufar", "Lily-pad ray", 3, (25, 50), 0.56, "tranquilo", hora="dia atardecer")
def _():
    R = r("1c4c2c 2c7c3c 4ca44c 7ccc60 b4ec8c")

    def venas(a, b):
        if a > 0.1 and abs(b) < a * 0.16:
            return "1c4c2c"
        g = math.atan2(b, a)
        if a * a + b * b < 0.86 and abs((g * 2.4 + 20) % 1 - 0.5) < 0.07:
            return "a4dc7c"
    im = raya(40, R, venas, "2c7c3c")
    l = Lienzo(im.w + 4, im.h + 4)
    l.pegar(im, 2, 2)
    f = Lienzo(l.w, l.h)
    x, y = 27, l.h // 2
    for a in range(8):
        g = math.radians(a * 45)
        tubo(f, [(x, y, 1.6), (x + math.cos(g) * 7, y + math.sin(g) * 6, 1)], r("c84c84 f498bc fcd0e0"))
    f.disco(x, y, 2.2, "fcd44c")
    l.pegar(f, 0, 0)
    destellos(l, "fcd0e4")
    return recortar(l)


@m("medusa_matcha", "Matcha jellyfish", 3, (12, 24), 0.5, "tranquilo", "Jelly. Cream. Jelly.", hora="noche")
def _():
    l = Lienzo(54, 62)
    C = r("3c6c24 6c9c38 98c454 c8e88c f0fcd0")
    for x, h, d in ((13, 44, -2), (20, 52, 2), (34, 53, -2), (41, 44, 2)):
        tubo(l, [(x, 24, 1.5), (x + d, 32, 1.4), (x - d, 40, 1.2), (x + d, h, 0.9)], (C[1], C[2], C[4]), borde=False)
    for x, d in ((24, -2), (30, 2)):
        tubo(l, [(x, 24, 3), (x + d, 34, 2.8), (x - d, 44, 2), (x + d, 50, 0.9)], r("c8b48c f8ecd0 fffaf0"), lambda u, v, s, t: "d8c49c" if int(s) % 5 == 0 else None, borde=False)
    forma(l, [(5, 25), (6, 16), (12, 8), (20, 4), (34, 4), (42, 8), (48, 16), (49, 25), (43, 23), (38, 26), (33, 23), (27, 26), (21, 23), (16, 26), (11, 23)], C)
    forma(l, [(13, 10), (20, 5), (34, 5), (41, 10), (37, 14), (33, 11), (28, 15), (23, 11), (18, 14)], r("e8dcb8 fff8e4 ffffff"))
    l.disco(27, 4, 2.4, "e04c5c")
    for x in (20, 32):
        l.rect(x, 15, 3, 5, "1c3c1c")
        l.punto(x, 15, "ffffff")
    l.linea([(26, 19), (27, 20), (28, 19)], "1c3c1c")
    for x in (16, 36):
        l.rect(x, 20, 3, 2, "f0a49c")
    l.contorno(X)
    destellos(l, "dcf89c")
    return recortar(l)


@m("ajolote_matcha", "Matcha axolotl", 3, (14, 26), 0.52, "tranquilo", "It smiled first")
def _():
    l = ajolote(50, r("5c8c34 94bc54 bcdc80 dcf0b0 f4fcdc"), r("7c5430 b88448 e4b878 fce4b8"))
    destellos(l, "e4fcac")
    return l


@m("disco_anillos", "Tree-ring discus", 3, (14, 26), 0.54, "tranquilo", "Count them: older than the dam")
def _():
    def anillos(t, v, x, y):
        q = math.hypot((t - 0.54) * 1.16, (v - 0.5) * 0.98) * 15 + ruido(x, y, 4, 7) * 1.4
        if q > 7.4 and t > 0.2:
            return "6c4430"
        if t > 0.17:
            return "a46c40" if int(q) % 2 else None
    return pez(38, 30, "disco", r("f0cc94 e8bc80 dcac70 cc985c"), r("5c3828 6c9c3c b8dc7c"), ("abanico", 0.22, 0.7), (0.24, 0.88, 0.2, "vela"), (0.3, 0.88, 0.2, "larga"), 0.14, 0.14, anillos, orla=("dcf0a0", 0.88), brillos="fce0a8")


@m("cangrejo_taza", "Teacup hermit crab", 3, (5, 10), 0.56, "pesado", "Rent: one sip a month")
def _():
    l = Lienzo(58, 46)
    K = r("6c8c84 a4c8bc d4ece0 f4fcf4 ffffff")
    R = r("7c2c20 c0502c ec8444 fcb878")
    tubo(l, [(45, 13, 1.8), (53, 15, 1.8), (52, 24, 1.8), (44, 26, 1.8)], K)
    forma(l, [(18, 8), (47, 8), (45, 24), (40, 31), (26, 31), (20, 24)], K)
    elipse(l, 32, 9, 14.6, 3.6, r("a4c8bc 74a43c 94c44c b4dc64"))
    for x, y in ((27, 20), (38, 21)):
        flor5(l, x, y, "5c94b4", "fce08c")
    l.linea([(22, 27), (43, 27)], "5c94b4")
    for i, x in enumerate((18, 24, 30)):
        tubo(l, [(x, 32, 2), (x - 3, 37, 1.6), (x - 5, 42, 1)], R)
    tubo(l, [(24, 31, 5), (14, 29, 5)], R)
    for dx, dy, k in ((-10, 3, 5), (-3, 9, 4)):
        elipse(l, 15 + dx, 29 + dy, k, k * 0.8, R)
        l.linea([(15 + dx - k, 29 + dy), (15 + dx - 1, 29 + dy)], R[0])
    for x in (10, 15):
        l.linea([(x, 26), (x - 1, 20)], R[2], 2)
        _ojito(l, x - 2, 17)
    l = contornear(l, X)
    destellos(l, "dcfce8")
    return recortar(l)


@m("cola_golondrina", "Swallowtail fish", 3, (10, 18), 0.54, "nervioso", hora="dia")
def _():
    N, A, T = "2c2430", "f8dc6c", "3ca4c0"

    def alas(d, a, x, y):
        if d > 0.84:
            return T if (x + y) % 5 < 2 else N
        if d > 0.72:
            return N
        return N if math.floor(a * 7) % 2 and d < 0.66 and (x + y) % 2 == 0 else None
    return pez(35, 14, "huso", r("3c3444 e8c454 fce88c fff4c0"), r("d8a83c f8dc6c fff4b0"), ("espada", 0.66, 2.1), (0.26, 0.74, 1.05, "punta"), (0.5, 0.84, 0.66, "velo"), 0.4, 0.18, linea("2c2430", 0.44, 0.54, 0.24), marca_aleta=alas, brillos="a4ecf4")


@m("parfait", "Matcha-parfait fish", 3, (12, 22), 0.52, "saltarin", "We ordered one and two spoons ♥")
def _():
    l = Lienzo(54, 58)
    colita(l, 36, 38, 14, 11, r("5c8434 94bc54 d4ec9c"))
    for y in range(20, 55):
        a = 15 - max(0, y - 40) * 0.5
        for x in range(int(21 - a), int(21 + a) + 1):
            c = "fffaf0" if y < 24 else "94c04c" if y < 29 else "fff4dc" if y < 33 else "c89860" if y < 37 else "fffaf0" if y < 41 else "a84454" if y < 44 else "84b044" if y < 50 else "6c9834"
            if c == "c89860" and (x + y) % 3 == 0:
                c = "9c6c3c"
            if x == int(21 - a) + 2:
                c = "ffffff"
            l.punto(x, y, c)
    for x, y, k, R in ((13, 15, 7, r("5c8434 84ac48 acd464 dcf0a4")), (27, 15, 7.4, r("c8b48c ecdcb8 fff8e4 ffffff")), (20, 8, 6.6, r("5c8434 84ac48 acd464 dcf0a4"))):
        elipse(l, x, y, k, k * 0.9, R)
    l.disco(20, 2, 2.3, "dc3c50")
    l.linea([(33, 12), (39, 1)], "c88c4c", 3)
    l.rect(5, 19, 33, 2, "e4f0ec")
    cara(l, 11, 25, 5, "f0a0a0")
    aletita(l, 22, 35, 9, 8, r("5c8434 94bc54 d4ec9c"))
    l = contornear(l, X)
    destellos(l, "f4fcc4")
    return recortar(l)


@m("pangolin", "Pangolin fish", 3, (25, 45), 0.62, "pesado", "Very shy. Be nice to it.", hora="noche")
def _():
    l = Lienzo(80, 40)
    R = r("4c3424 7c5838 a88050 d0ac74 f0d8a4")
    for x in (26, 42):
        tubo(l, [(x, 27, 3), (x - 1, 34, 2.6)], r("7c5c4c b8947c dcbca0"))

    def escamas(u, v, s, t):
        a, b = (s + (int((v + 1) * 4) % 2) * 2.5) % 5, ((v + 1) * 4) % 1
        if v < -0.72 and u < 0.8:
            return "dcbca0"
        return R[0] if a < 1 or b < 0.16 else R[4] if a > 3.4 and v > 0 else None
    tubo(l, [(16, 20, 5), (28, 18, 10), (42, 19, 10), (56, 23, 6.4), (74, 20, 1.6)], R, escamas)
    tubo(l, [(3, 24, 1.3), (10, 21, 3.4), (17, 20, 5)], r("7c5c4c b8947c dcbca0 f4e0cc"))
    _ojito(l, 11, 18)
    l.rect(12, 23, 2, 1, "e8948c")
    l.contorno(X)
    destellos(l, "fce4a8")
    return recortar(l)


@m("campana_jingshan", "Temple-bell fish", 3, (16, 30), 0.58, "pesado", "From Jingshan, where the tea ceremony began", hora="amanecer atardecer")
def _():
    def bronce(t, v, x, y):
        y = int(round(y))
        if t > 0.9 or 0.3 < t < 0.33 or 0.66 < t < 0.69:
            return "d8c070"
        if 0.33 < t < 0.66 and abs(v - 0.5) < 0.3 and x % 4 < 2 and y % 4 < 2:
            return "dcd48c"
        return "7cb098" if ruido(x, y, 21, 2.6) > 0.66 else None
    return pez(40, 23, "torpedo", r("8c9c5c 6c8450 506c48 3c5040"), r("3c5040 7c9458 d8c070"), ("abanico", 0.28, 1), (0.34, 0.66, 0.22, "cresta"), (0.6, 0.78, 0.18), 0.16, 0.15, bronce, ojo="fce890", brillos="ecdc90")


@m("cipres_cobre", "Copper arowana", 3, (40, 75), 0.66, "saltarin", estacion="otono")
def _():
    return pez(60, 15, "arawana", r("8c4428 b4603c dc8c50 f4c48c"), r("943820 d8642c fcac5c"), ("redonda", 0.18, 1), (0.6, 0.96, 0.4, "vela"), (0.54, 0.96, 0.4, "larga"), 0.3, 0.2, lambda t, v, x, y: "6c3020" if t > 0.2 and (x + (int(round(y)) // 4 % 2) * 3) % 6 == 0 and int(round(y)) % 4 < 3 else "fcd894" if t > 0.2 and (x + (int(round(y)) // 4 % 2) * 3) % 6 == 2 and int(round(y)) % 4 == 1 else None, boca="arriba", bigotes=1, brillos="fccc84")


@m("campos_te", "Tea-terrace fish", 3, (18, 34), 0.54, "tranquilo", "Row after row after row", hora="amanecer dia")
def _():
    def hileras(t, v, x, y):
        q = (y + 3 * math.sin(x * 0.13)) % 5
        if t < 0.22:
            return None
        return "2c5c2c" if q < 1.2 else "94c850" if q < 2.4 else "b4e068" if q < 3 and x % 3 else None
    return pez(46, 23, "jorobado", r("6ca844 5c9c40 4c8c3c 4c7c38"), r("3c6c2c 74ac44 c4e884"), ("velo", 0.34, 1.1), (0.24, 0.74, 0.24, "vela"), (0.58, 0.82, 0.24, "velo"), 0.2, 0.16, hileras, orla=("fcf4b0", 0.88), brillos="e4fc9c")


@m("hora_dorada", "Golden-hour fish", 3, (16, 30), 0.56, "tirones", "Everyone looks good in this light ♥", hora="atardecer")
def _():
    def sol(t, v, x, y):
        d = math.hypot((t - 0.58) * 42, (v - 0.56) * 18)
        if d < 5.4 and v < 0.6:
            return "fffce0" if d < 4 else "ffe48c"
        if v > 0.6:
            return ("fcc86c" if abs(t - 0.58) < 0.13 and int(round(y)) % 2 == 0 else "7c5468" if int(round(y)) % 3 == 0 else "94606c")
    return pez(42, 18, "carpa", r("744c84 b45c84 e87c6c fcac5c 94606c"), r("843c6c e47454 fcc46c"), ("velo", 0.38, 1.3), (0.3, 0.7, 0.34, "vela"), (0.58, 0.84, 0.28, "velo"), 0.24, 0.17, sol, orla=("fff0a8", 0.86), ojo="fff0a8", brillos="ffe08c")


@m("luna_cuenco", "Moon-in-the-bowl puffer", 3, (12, 22), 0.52, "tranquilo", "Don't drink it. Just look ♥", hora="noche")
def _():
    l = Lienzo(58, 44)
    C = r("1c2440 344470 5470a0 8cacd0 c4dcec")
    colita(l, 39, 25, 15, 11, C[1:4])
    forma(l, [(4, 13), (40, 13), (39, 24), (33, 33), (27, 36), (17, 36), (11, 33), (5, 24)], C)
    l.rect(15, 36, 14, 3, C[1])
    elipse(l, 22, 13, 18.4, 7, r("5470a0 1c2c54 24386c 2c4478"))
    elipse(l, 24, 13, 6.4, 4.4, r("fce8a0 fff4c4 fffce8"), borde=False)
    l.rect(22, 12, 2, 1, "f0d488")
    l.rect(26, 14, 2, 1, "f0d488")
    for x, y in ((11, 12), (34, 11), (15, 16)):
        l.punto(x, y, "ffffff")
    cara(l, 9, 22, 5, "c88cb0")
    aletita(l, 24, 26, 10, 8, C[1:4])
    for x, y in ((18, 29), (33, 24), (29, 31)):
        l.punto(x, y, "fce8a0")
    l.contorno(X)
    destellos(l, "fff0b0")
    return recortar(l)


@m("wagashi", "Wagashi fish", 3, (8, 15), 0.48, "tranquilo", "Too pretty to eat. We ate it.", estacion="primavera")
def _():
    l = Lienzo(58, 44)
    R = r("b45c7c e88cac f8b4c8 fcd8e0 fff0f4")
    colita(l, 39, 22, 14, 11, r("5c8c34 98c454 d8f0a0"))
    for g in range(0, 360, 72):
        a = math.radians(g - 90)
        elipse(l, 23 + math.cos(a) * 10, 22 + math.sin(a) * 9.6, 8.4, 8.2, R)
    for g in range(0, 360, 72):
        a = math.radians(g - 90)
        l.linea([(23 + math.cos(a) * 7, 22 + math.sin(a) * 7), (23 + math.cos(a) * 15, 22 + math.sin(a) * 15)], R[1])
    l.disco(23, 22, 4.4, "fce07c")
    for x, y in ((21, 21), (24, 20), (25, 23), (22, 24)):
        l.punto(x, y, "d89c34")
    hoja(l, 30, 33, 20, 13, 7, r("3c6c2c 6ca03c a4d060"))
    cara(l, 9, 16, 5, "e06c94")
    l.contorno(X)
    destellos(l, "fcd4e4")
    return recortar(l)


@m("noren", "Café-curtain fish", 3, (16, 30), 0.52, "tranquilo", "Come in, we're open")
def _():
    def tela(l, F):
        # la cortina cuelga del lomo, en cuatro paños, con el ideograma del té
        x, y = int(F.px(0.32)), int(F.top(0.5)) + 2
        for i in range(4):
            for k in range(15 + i % 2):
                l.rect(x + i * 7, y + k, 6, 1, "fcf8ec" if k < 2 else "3c5c8c" if (i + k // 9) % 5 else "34507c")
        l.rect(x - 2, y - 2, 31, 2, "8c5c34")
        for a, b, w, h in ((8, 5, 12, 1), (11, 4, 1, 3), (16, 4, 1, 3), (13, 7, 2, 1), (11, 8, 2, 1), (15, 8, 2, 1), (9, 10, 10, 1), (13, 9, 2, 6), (10, 12, 2, 1), (16, 12, 2, 1)):
            l.rect(x + a, y + b, w, h, "fcf8ec")
    return pez(47, 23, "redondo", r("d8bc8c e4cca0 f0dcb8 f8ecd4"), r("24406c 4c74a8 b4d0e8"), ("abanico", 0.26, 1), (0.34, 0.74, 0.2, "baja"), (0.6, 0.8, 0.2), 0.18, 0, lambda t, v, x, y: "d0b080" if x % 6 == 0 and t > 0.24 else None, delante=tela, brillos="c8e0f8")


@m("ciervo_sika", "Sika-deer fish", 3, (28, 50), 0.6, "saltarin", "From the high meadows of Lin'an")
def _():
    def astas(l, F):
        for dx, c in ((4, "7c5030"), (0, "a8744c")):
            x, y = F.px(0.17) + dx, F.top(0.17) + 2
            l.linea([(x, y), (x + 1, y - 7), (x + 6, y - 14)], c, 2)
            l.linea([(x + 1, y - 6), (x - 4, y - 11)], c, 2)
            l.linea([(x + 3, y - 10), (x + 9, y - 10)], c, 1)
    return pez(47, 17, "carpa", r("94542c b8703c dc9c5c fce4bc fff8e8"), r("7c4424 c07c44 f4c88c"), ("suave", 0.26, 1.1), (0.36, 0.64, 0.26, "baja"), (0.62, 0.8, 0.22), 0.24, 0.18, motas("fff8e4", 5, 0.28, 0.08, 0.62, 3), detras=astas, tam_ojo=2, aire=10, brillos="fce4ac")


# ================================================================ Súper raros (4)
@m("garceta", "Great-egret fish", 4, (40, 75), 0.66, "tirones", "It stood so still, we thought it was a branch", hora="amanecer dia")
def _():
    l = Lienzo(96, 62)
    B = r("8c9cb4 c4d0dc e8eef4 fcfeff ffffff")
    for i, (a, b) in enumerate(((92, 30), (94, 40), (90, 50), (82, 55))):
        tubo(l, [(52, 34, 3), (70, 30 + i * 5, 3.4), (a, b, 0.7)], B)
    aleta(l, [(38, 30), (40, 12), (54, 3), (72, 4), (66, 14), (62, 30)], (44, 34), r("b4c0d0 dce6ee ffffff"), 9, ("ffffff", 0.9))
    tubo(l, [(30, 36, 5), (44, 36, 9.4), (60, 37, 7), (70, 38, 2)], B)
    tubo(l, [(17, 15, 3.6), (24, 18, 3), (18, 27, 2.8), (26, 37, 4.4)], B)
    elipse(l, 17, 14, 5.4, 4.4, B)
    tubo(l, [(2, 17, 0.7), (13, 15, 2)], r("a46c1c f0b03c fcdc7c"), recta=True)
    tubo(l, [(20, 11, 1), (30, 7, 1), (36, 9, 0.6)], B[1:], borde=False)
    l.rect(12, 12, 3, 2, "8cd4b4")
    _ojito(l, 14, 12)
    aleta(l, [(42, 44), (50, 46), (54, 56), (44, 54)], (42, 43), r("3c4454 6c7890 a4b4c8"), 5)
    l.contorno(X)
    destellos(l, "dcf4fc")
    return recortar(l)


@m("kintsugi", "Kintsugi fish", 4, (18, 34), 0.62, "pesado", "Broken once. Better now ♥")
def _():
    def grietas(l, F):
        for pts in (((0.26, 0.1), (0.36, 0.34), (0.32, 0.58), (0.44, 0.9)), ((0.36, 0.34), (0.56, 0.44), (0.68, 0.22), (0.78, 0.06)), ((0.56, 0.44), (0.64, 0.7), (0.6, 0.98)), ((0.64, 0.7), (0.86, 0.6), (0.98, 0.74))):
            q = [en(F, *p) for p in pts]
            l.linea([(x, y + 1) for x, y in q], "b9781e")
            l.linea(q, "ffd860")
    return pez(49, 24, "carpa", r("a4ccbc b8dcc8 cce8d8 dcf0e4 b4d4c8"), r("7cac9c b4d8c8 ecfcf4"), ("abanico", 0.34, 1.2), (0.28, 0.7, 0.32, "vela"), (0.58, 0.82, 0.26), 0.22, 0.17, orla=("ffd860", 0.86), delante=sobre_cuerpo(grietas), brillos="ffe890", ojo="ffe48c")


@m("betta_ginkgo", "Ginkgo betta", 4, (7, 13), 0.62, "tirones", "Its ancestor watched dinosaurs", estacion="otono")
def _():
    return pez(38, 14, "huso", r("b47c1c e0a830 f8d04c fcec9c"), r("dc9c20 f8cc40 fff094"), ("luna", 0.84, 3.3), (0.26, 0.82, 1.15, "vela"), (0.38, 0.92, 1.1, "velo"), 0.7, 0.18, None, 0.3, orla=("94b43c", 0.9), raya_cola=18, brillos="fff4a0")


@m("muntjac", "Black-muntjac fish", 4, (30, 55), 0.68, "saltarin", "Almost nobody has ever seen one", hora="amanecer noche")
def _():
    def detalle(l, F):
        for dx in (3, 0):
            x, y = F.px(0.2) + dx, F.top(0.2) + 2
            l.linea([(x, y), (x + 3, y - 7), (x + 1, y - 9)], "b88454" if dx else "e0b078", 2)
        elipse(l, F.px(0.17), F.top(0.17) + 1, 5, 3, r("94481c d8742c f8a44c fccc80"))
        tubo(l, [(F.px(0.27), F.top(0.27) + 2, 2), (F.px(0.35), F.top(0.3) - 5, 1)], r("241c24 5c4c4c a88c7c"))

    def cola(l, F):
        tubo(l, [(F.px(0.9), F.cy, 3), (F.px(1.02), F.cy - 7, 3.4), (F.px(1.12), F.cy - 11, 1.4)], r("3c343c fffcf4 ffffff ffffff"))
    return pez(51, 20, "carpa", r("2c2430 443844 5c4c54 74606c fff4e8"), r("1c1620 4c3c48 94808c"), ("suave", 0.3, 1.15), None, (0.6, 0.8, 0.24), 0.26, 0.18, lambda t, v, x, y: "6c5860" if ruido(x, y, 6, 1.6) > 0.76 else None, detras=cola, delante=detalle, ojo="f8b85c", aire=6, brillos="fcc47c")


@m("polilla_luna", "Luna-moth betta", 4, (8, 15), 0.6, "nervioso", "It only lives for the moon", hora="noche")
def _():
    def ocelos(l, F):
        for x, y in ((F.px(0.62), F.top(0.5) - 10), (F.px(0.8), F.bot(0.7) + 9)):
            elipse(l, x, y, 3.4, 3, r("7c2c4c fcf0c0 fce07c"))
            l.punto(x, y, "2c1c34")

    def antenas(l, F):
        for dx in (0, 5):
            tubo(l, [(F.px(0.1) + dx, F.top(0.1) + 2, 1), (F.px(0.02) + dx, F.top(0.1) - 7, 1.4), (F.px(-0.08) + dx, F.top(0.1) - 10, 0.6)], r("b88c34 f0cc64 fcf0b0"), borde=False)
    return pez(39, 13, "huso", r("ffffff f4fcec dcf4d0 b4e0b4"), r("6cbc94 a8e8b8 e4fcd8"), ("lira", 0.95, 2.9), (0.2, 0.86, 1.15, "punta"), (0.44, 0.9, 1.05, "velo"), 0.5, 0.17, orla=("c85c84", 0.93), detras=antenas, delante=ocelos, brillos="e0fcd4", ojo="fce07c")


@m("espiritu_bosque", "Forest-spirit fish", 4, (10, 20), 0.58, "nervioso", "It tilts its head, and rattles", hora="amanecer noche")
def _():
    l = Lienzo(66, 52)
    B = r("94b89c c8e4cc e4f4e4 f8fff4 ffffff")
    for s in (-1, 1):
        tubo(l, [(34, 27, 4), (48, 26 + s * 7, 4.4), (61, 24 + s * 16, 0.8)], r("5c9c74 94d0a0 c8f4c8 f0ffec"))
    aleta(l, [(28, 14), (32, 4), (44, 3), (44, 16)], (30, 20), r("5c9c74 94d0a0 d8fcd4"), 7)
    tubo(l, [(20, 24, 14), (32, 27, 11), (44, 27, 4)], B)
    for x, y, a, b in ((11, 18, 3, 4), (23, 20, 3.4, 4.4)):
        elipse(l, x, y, a, b, ("143024",) * 3, borde=False)
        l.punto(x - 1, y - 2, "ffffff")
    elipse(l, 16, 29, 2.4, 2, ("143024",) * 3, borde=False)
    for x in (7, 26):
        l.rect(x, 26, 3, 2, "a8e090")
    hoja(l, 19, 11, -60, 12, 6, r("2c6c2c 5ca43c a4dc64"))
    hoja(l, 18, 11, -130, 10, 5, r("2c6c2c 5ca43c a4dc64"))
    aletita(l, 29, 30, 9, 9, r("5c9c74 94d0a0 d8fcd4"))
    l = contornear(l, "2c5c4c")
    for x, y in ((4, 42), (52, 44), (56, 6), (8, 5), (30, 47)):
        l.estrella(x, y, "a8f08c", "ffffff")
    return recortar(l)


@m("koi_marmol", "Marbled matcha koi", 4, (35, 75), 0.68, "pesado", "Stirred exactly once")
def _():
    def marmol(t, v, x, y):
        q = math.sin(x * 0.28 + math.sin(y * 0.42 + x * 0.06) * 2.6)
        if t < 0.16:
            return None
        return "5c8c34" if q > 0.82 else "84b448" if q > 0.34 else "c0e080" if q > 0.16 else None
    return pez(57, 20, "carpa", r("fffdf4 fffaec f8f4e0 e8e4cc d4d4b8"), r("94ac64 dcecb4 fffdf0"), ("velo", 0.42, 1.5), (0.28, 0.68, 0.42, "vela"), (0.58, 0.82, 0.34, "velo"), 0.32, 0.19, marmol, orla=("84b448", 0.88), bigotes=2, brillos="ecfcb0")


@m("dragoneta", "Duckweed dragonet", 4, (9, 17), 0.62, "nervioso", "Small dragon. Big opinions.")
def _():
    def ojos(t, v, x, y):
        q = math.sin(t * 17) + math.cos(v * 9 + t * 3)
        return "f8d44c" if q > 1.25 else "1c6c7c" if -0.3 < q < 0.1 else "54ccb0" if q < -1.1 else None

    def cuernos(l, F):
        for dx in (0, 5):
            tubo(l, [(F.px(0.15) + dx, F.top(0.16) + 2, 1.6), (F.px(0.2) + dx, F.top(0.16) - 6, 0.8)], ORO[1:])
    return pez(45, 16, "cory", r("2c8c54 4cac5c 7ccc64 dcf0a4"), r("145c5c 3cb48c f8d85c"), ("abanico", 0.44, 1.7), (0.3, 0.78, 1.1, "hilo"), (0.54, 0.86, 0.5, "hilo"), 0.6, 0.26, ojos, orla=("f8743c", 0.86), detras=cuernos, ojo="f8743c", brillos="c4fc9c")


@m("oranda_camelia", "Camellia oranda", 4, (14, 26), 0.6, "tranquilo", "Tea is a camellia. Surprise!", estacion="invierno")
def _():
    def camelia(l, F):
        x, y = F.px(0.2), F.top(0.2) + 3
        for g in (200, 330):
            hoja(l, x, y, g, 13, 7, r("1c4c2c 3c7c3c 7cb454"))
        for g in range(0, 360, 60):
            a = math.radians(g)
            elipse(l, x + math.cos(a) * 5, y + math.sin(a) * 4, 4.4, 4, r("d8c8bc f8f0e4 ffffff ffffff"))
        l.disco(x, y, 3, "fcc83c")
        for a, b in ((-1, -1), (1, 0), (0, 2), (-2, 1)):
            l.punto(x + a, y + b, "d8842c")
    return pez(42, 28, "globo", r("a8cc74 bcdc88 d4eca8 ecf8cc fcfff0"), r("7cac4c c0e08c f8ffe4"), ("velo", 0.62, 1.5), (0.34, 0.74, 0.36, "vela"), (0.58, 0.84, 0.34, "velo"), 0.3, 0.17, None, 0.35, orla=("ffffff", 0.84), delante=camelia, branquia=False, brillos="fcf8c4", aire=4)


@m("dama_te", "Tea-ceremony goldfish", 4, (14, 26), 0.6, "tranquilo", "One meeting, one chance ♥")
def _():
    def kimono(t, v, x, y):
        y = int(round(y))
        if t < 0.26:
            return None
        if t < 0.33:
            return "fffaf0" if t < 0.3 else "d84c5c"
        if 0.52 < t < 0.66:
            return "f0c44c" if (x + y) % 4 else "c8902c"
        return None

    def mono(l, F):
        x, y = F.px(0.2), F.top(0.2)
        elipse(l, x, y + 1, 8, 4, r("1c1420 3c2c3c 64506c 8c7490"))
        elipse(l, x + 4, y - 5, 5, 4, r("1c1420 3c2c3c 64506c 8c7490"))
        l.linea([(x - 3, y - 7), (x + 11, y - 3)], "f0c44c")
        flor5(l, x - 3, y - 1, "fc8ca4", "fff0a0")

    def flores(l, F):
        for t, v in ((0.42, 0.3), (0.44, 0.74), (0.76, 0.3), (0.84, 0.66), (0.72, 0.84)):
            flor5(l, *en(F, t, v), "fff4f0", "f8c84c")
        for d in range(2):
            l.rect(int(F.px(0.12)), int(F.cy) + 4, 3, 2, "f8a0a0")
    return pez(44, 25, "globo", r("4c8c5c 5ca06c 74b47c 94c894"), r("3c7c54 7cbc84 dcf4d0"), ("velo", 0.6, 1.5), None, (0.58, 0.84, 0.34, "velo"), 0.28, 0.18, junta(kimono, lambda t, v, x, y: "fff0e0" if t < 0.26 else None), orla=("d84c5c", 0.88), delante=lambda l, F: (sobre_cuerpo(flores)(l, F), mono(l, F)), branquia=False, aire=7, brillos="fce4b0")


@m("arowana_esmeralda", "Emerald arowana", 4, (50, 95), 0.76, "saltarin", "The old ladies bow to it")
def _():
    def placas(t, v, x, y):
        y = int(round(y))
        a, b = (x + (y // 5 % 2) * 4) % 8, y % 5
        if t > 0.2 and v < 0.84:
            return "f4d860" if a == 0 and b < 4 else "0c4c3c" if b == 4 else "84ecb0" if a in (3, 4) and b == 1 else None
    return pez(70, 19, "arawana", r("147054 1c9464 34b874 7cdc98 e8fcc8"), r("0c5c4c 2ca478 a4f4b4"), ("redonda", 0.2, 1.1), (0.58, 0.97, 0.44, "vela"), (0.52, 0.97, 0.44, "larga"), 0.34, 0.24, placas, orla=("f4d860", 0.86), boca="arriba", bigotes=1, ojo="f8d84c", brillos="b4fccc")


@m("hipocampo", "Cypress seahorse", 4, (12, 22), 0.58, "tranquilo", "Wrong water. Nobody told it.")
def _():
    l = Lienzo(50, 74)
    R = r("2c5c30 4c8c3c 7cbc4c b4e070 e8fcb0")
    for i, (x, y) in enumerate(((31, 16), (34, 23), (36, 31), (34, 39), (31, 47))):
        g = (-50, -24, 0, 18, 30)[i]
        hoja(l, x - 2, y, g, 13 - abs(i - 2), 7, r("94481c d8782c fcb458"))
    aleta(l, [(31, 28), (44, 24), (47, 32), (43, 40), (31, 38)], (30, 33), r("94481c e88c34 fcd084"), 7)
    tubo(l, [(21, 14, 6), (27, 22, 6), (29, 33, 8), (25, 45, 5.4), (22, 55, 3.6), (28, 63, 2.8), (35, 59, 2.2), (32, 54, 1.6)], R, lambda u, v, s, t: R[0] if int(s) % 5 == 0 and u > 0.1 else "f4f0b4" if v < -0.5 and 0.12 < u < 0.6 else None)
    tubo(l, [(4, 20, 2.4), (12, 17, 2), (20, 14, 5.4)], R)
    for a, b in ((18, 2), (23, 3), (28, 6)):
        l.linea([(22, 10), (a, b)], "d8782c", 2)
        l.punto(a, b, "fcd084")
    ojo(l, 17, 11, 4)
    l.rect(18, 17, 3, 2, "f4a488")
    l.contorno(X)
    destellos(l, "e4fca4")
    return recortar(l)


@m("bosque_luciernagas", "Firefly-forest fish", 4, (20, 40), 0.64, "tranquilo", "We turned off the flashlight ♥", hora="noche")
def _():
    def noche(t, v, x, y):
        if t < 0.2:
            return None
        k = (x % 11) - 5
        if v > 0.16 + (x // 11 % 3) * 0.06 + abs(k) * 0.1 and v < 0.74 and abs(k) < 5:
            return "0c1c2c"
        if v >= 0.74:
            return "1c4c44" if (x + int(y)) % 3 else "2c6c50"

    def luces(l, F):
        for t, v in ((0.3, 0.3), (0.4, 0.62), (0.52, 0.2), (0.6, 0.5), (0.72, 0.36), (0.8, 0.66), (0.9, 0.44), (0.48, 0.8)):
            l.estrella(*en(F, t, v), "84b43c", "f8ffa8")
        elipse(l, *en(F, 0.72, 0.16), 2.6, 2.6, r("fce8a0 fff8d0 ffffff"), borde=False)
    return pez(52, 24, "redondo", r("1c2450 24346c 2c4c7c 2c5c74 1c4c44"), r("14203c 2c4c74 6c9cac"), ("velo", 0.44, 1.35), (0.26, 0.72, 0.36, "vela"), (0.58, 0.84, 0.3, "velo"), 0.24, 0.17, noche, orla=("d8f45c", 0.87), ojo="f0fc8c", delante=sobre_cuerpo(luces), brillos="e4fc7c")


@m("piedra_sangre", "Bloodstone fish", 4, (18, 34), 0.66, "pesado", "Carved like a seal from Changhua stone")
def _():
    def vetas(t, v, x, y):
        q = ruido(x, y, 12, 6.5)
        if q > 0.56:
            return "c41c30" if q > 0.64 else "e44c50"
        return "7c6c74" if q < 0.18 else None

    def sello(l, F):
        x, y = en(F, 0.72, 0.52)
        l.rect(x - 4, y - 5, 10, 10, "a8142c")
        for a, b, w, h in ((-2, -3, 6, 1), (0, -3, 1, 7), (3, -3, 1, 7), (-2, 0, 6, 1), (-2, 3, 6, 1)):
            l.rect(x + a, y + b, w, h, "fce8dc")
    return pez(48, 22, "carpa", r("fcf0e4 f4e4d4 e4ccbc ccb0a8"), r("7c1c2c c83c44 f8a49c"), ("abanico", 0.32, 1.2), (0.3, 0.7, 0.34, "cresta"), (0.6, 0.82, 0.26), 0.22, 0.17, vetas, ojo="fce0a0", delante=sobre_cuerpo(sello), brillos="fcb8a8")


@m("celadon_secreto", "Secret-celadon fish", 4, (20, 38), 0.62, "tranquilo", "A green only the kings of Wuyue could own")
def _():
    def loto(t, v, x, y):
        if t < 0.24:
            return None
        q = abs(((t - 0.24) * 5.2) % 1 - 0.5)
        if abs(v - (0.24 + q * 0.7)) < 0.045 or abs(v - (0.5 + q * 0.7)) < 0.045:
            return "5c8c7c"
        if abs(v - (0.3 + q * 0.7)) < 0.03:
            return "e0f4dc"

    def asa(l, F):
        tubo(l, [(F.px(0.36), F.top(0.36) + 2, 1.8), (F.px(0.46), F.top(0.4) - 9, 1.8), (F.px(0.68), F.top(0.6) - 9, 1.8), (F.px(0.78), F.top(0.78) + 2, 1.8)], r("5c8c7c 94c0a4 d0ecd0 f4fff0"))
    return pez(47, 25, "redondo", r("c8e4c4 acd0b0 94bca0 7ca890 64907c"), r("5c8c7c 9cc8ac e0f8dc"), ("abanico", 0.32, 1.1), None, (0.6, 0.8, 0.22), 0.18, 0.16, loto, detras=asa, orla=("f0cc60", 0.88), aire=7, brillos="d8fce0", ojo="f0d478")


@m("zorro_niebla", "Mist-fox fish", 4, (25, 48), 0.68, "nervioso", "Follow it and you'll miss the last bus", hora="amanecer", lluvia=False)
def _():
    l = Lienzo(94, 58)
    R = r("7c5c74 c0849c ecb8b4 fcdcd0 fff6f0")
    for i, (a, b, c) in enumerate(((84, 10, 5), (90, 27, 5.6), (84, 46, 5))):
        tubo(l, [(52, 30, 4), (68, 22 + i * 8, 5.6), (a - 4, b, c), (a + 2, b - 5, 1)], r("8c94b4 c0cce0 e4ecf8 ffffff"), lambda u, v, s, t: "fcc4b8" if u > 0.8 else None)
    tubo(l, [(20, 28, 11), (36, 31, 11), (54, 31, 5)], R, lambda u, v, s, t: "ffffff" if v < -0.45 and u < 0.8 else None)
    for x in (13, 27):
        forma(l, [(x - 5, 21), (x + 1, 4), (x + 7, 20)], R)
        l.linea([(x + 1, 11), (x + 1, 18)], "fce4e0", 2)
    tubo(l, [(5, 31, 1.4), (13, 30, 5)], r("7c5c74 fcdcd0 ffffff ffffff"))
    l.rect(3, 29, 3, 3, "3c2434")
    ojo(l, 13, 22, 5)
    l.rect(18, 29, 4, 2, "fc98a0")
    elipse(l, 19, 17, 2, 2.6, r("d84c6c fc7c94 fcc4cc"))
    aletita(l, 34, 36, 12, 11, r("8c94b4 c0cce0 ffffff"))
    l = contornear(l, X)
    destellos(l, "fce4f0")
    return recortar(l)


@m("guppy_pavo", "Peacock guppy", 4, (5, 10), 0.58, "tirones", "It brought its own audience")
def _():
    def ojos(l, F):
        for a, k in ((-42, 21), (-22, 25), (0, 27), (22, 25), (42, 21), (-30, 14), (0, 17), (30, 14)):
            g = math.radians(a)
            x, y = F.px(1) + math.cos(g) * k, F.cy + math.sin(g) * k
            if l.hay(int(x), int(y)):
                elipse(l, x, y, 3.2, 2.7, r("e8b43c 3ca8c4 2c5cb0"), suave=0)
                l.punto(x, y, "14204c")
    return pez(33, 12, "huso", r("1c4c94 2474b0 34a4b0 9ce4c0"), r("1c6c4c 34a45c a4e06c"), ("luna", 0.94, 4.3), (0.34, 0.66, 0.9, "punta"), (0.6, 0.8, 0.4), 0.3, 0.18, motas("a4f4d4", 4, 0.24, 0.1, 0.7, 2), raya_cola=14, orla_cola=("f0cc4c", 0.93), delante=ojos, brillos="a4f8c8")


@m("koi_nevado", "First-snow koi", 4, (35, 75), 0.68, "pesado", "Green below, white above, and nobody else around", estacion="invierno")
def _():
    def nieve(t, v, x, y):
        if v < 0.34 + 0.14 * ruido(x, 2, 5, 5):
            return "ffffff"
        return "ffffff" if ruido(x, y, 31, 1.3) > 0.84 else None

    def copos(l, F):
        for t, v in ((0.44, 0.62), (0.68, 0.58)):
            x, y = en(F, t, v)
            for a, b in ((1, 1), (1, -1), (-1, 1), (-1, -1), (2, 0), (-2, 0), (0, 2), (0, -2)):
                l.punto(x + a, y + b, "e8fcff")
    return pez(55, 19, "carpa", r("f4fcff b4d4c0 7cac6c 64985c a4c894"), r("8cb4c8 cce4f0 ffffff"), ("velo", 0.42, 1.5), (0.28, 0.68, 0.42, "vela"), (0.58, 0.82, 0.32, "velo"), 0.3, 0.19, nieve, orla=("ffffff", 0.8), bigotes=2, delante=copos, brillos="e4fcff")


@m("leopardo_nublado", "Clouded-leopard fish", 4, (35, 65), 0.74, "tirones", "The shyest cat on Mount Tianmu", hora="atardecer noche")
def _():
    def nubes(t, v, x, y):
        a = (x + (int(y + 30) // 9 % 2) * 6 + 2 * ruido(x, y, 3, 4)) % 12
        b = (y + 30 + 2 * ruido(x, y, 8, 4)) % 9
        d = math.hypot((a - 5.5) / 5, (b - 4) / 3.9)
        if t < 0.24:
            return "3c2c24" if ruido(x, y, 5, 1.6) > 0.74 else None
        if v > 0.84:
            return None
        return "3c2c24" if 0.74 < d < 1.0 and (a > 4 or b > 5) else "a47c4c" if d <= 0.74 else None

    def orejas(l, F):
        for t in (0.12, 0.25):
            elipse(l, F.px(t), F.top(t), 3.6, 3.6, r("3c2c24 a47c4c e8c484 fcdcac"))
        x = int(F.px(0))
        l.rect(x, int(F.cy) - 1, 3, 2, "d8746c")
        for d in (-1, 1, 3):
            l.linea([(x + 2, F.cy + 2 + d * 0.5), (x - 5, F.cy + 3 + d * 1.6)], "fffaf0")
    return pez(57, 23, "torpedo", r("d0a05c dcb474 ecc88c fce8c0 fff6e4"), r("6c4c30 c89c5c f8dca0"), ("suave", 0.34, 1.15), None, (0.62, 0.8, 0.22), 0.24, 0.18, nubes, delante=orejas, ojo="b4dc5c", tam_ojo=3, aire=3, brillos="fcdc98", marca_aleta=lambda d, a, x, y: "3c2c24" if 0.5 < d < 0.62 or 0.8 < d < 0.9 else None)


@m("disco_arcoiris", "Rainbow-mist discus", 4, (16, 30), 0.64, "tranquilo", "Rain first, then this", lluvia=True)
def _():
    def arco(t, v, x, y):
        d = math.hypot((t - 0.56) * 38, (v - 0.86) * 32)
        C = ("b48ce0", "7cacf0", "84dca4", "f8ec8c", "fcbc74", "f88c8c")
        if t > 0.18 and 13 < d < 25:
            return C[int((d - 13) / 2)]
        if t > 0.18 and v > 0.78 and ruido(x, y, 6, 3) > 0.42:
            return "ffffff"
    return pez(40, 34, "disco", r("94c4dc a8d4e4 bce0e8 d4ecf0 ecf8f8"), r("7cacc8 b8dcec f8ffff"), ("abanico", 0.28, 0.85), (0.22, 0.9, 0.3, "vela"), (0.28, 0.9, 0.3, "velo"), 0.22, 0.14, arco, orla=("fcd4e4", 0.86), ojo="f8d86c", brillos="fce8f8")


# ================================================================ Legendarios (5)
@m("rey_wuyue", "King of Wuyue", 5, (60, 110), 0.88, "pesado", "He tamed the tide with three thousand arrows")
def _():
    def cota(t, v, x, y):
        y = int(round(y))
        if t < 0.22:
            return None
        a, b = (x + (y // 3 % 2) * 2) % 4, y % 3
        if 0.44 < t < 0.5 or 0.74 < t < 0.78:
            return "b82c34" if b else "7c1c2c"
        return "94601c" if a == 0 or b == 2 else "fff0a8" if a == 2 and b == 0 and v < 0.5 else None

    def corona(l, F):
        x, y = F.px(0.16), F.top(0.16)
        forma(l, [(x - 7, y + 3), (x - 9, y - 7), (x - 4, y - 3), (x, y - 12), (x + 4, y - 3), (x + 10, y - 7), (x + 8, y + 3)], ORO)
        l.rect(int(x) - 7, int(y) + 1, 15, 2, "b82c34")
        l.disco(x, y - 4, 1.4, "3cc498")
        for a, b in ((-9, -8), (0, -13), (10, -8)):
            l.disco(x + a, y + b, 1.2, "fff8d8")

    def capa(l, F):
        cintas(l, F, ("c83440", "c83440"), 0.34, 1.05, 1.42, 2.4)
    return pez(54, 23, "carpa", r("c88c28 e0a834 f4c84c fce080 fff4c0"), r("94201c d84838 fcb454"), ("velo", 0.44, 1.6), (0.3, 0.76, 0.5, "cresta"), (0.58, 0.84, 0.36, "velo"), 0.36, 0.2, cota, orla=("ffdc6e", 0.84), detras=capa, delante=corona, bigotes=2, ojo="fff4b0", tam_ojo=3, aire=6, brillos="ffec9c")


@m("flores_camino", "Flowers-on-the-path fish", 5, (45, 85), 0.82, "tranquilo", "“The flowers are open along the path. Take your time coming home.” ♥", estacion="primavera")
def _():
    C = (("f484a8", "fff0a0"), ("ffffff", "fcc84c"), ("fcb45c", "fff4c0"), ("c49cec", "fff0a0"), ("fc8c7c", "fff4b0"))

    def senda(l, F):
        pts = [(F.px(0.26 + i * 0.012), F.cy + math.sin(i * 0.14) * 4 + 1) for i in range(60)]
        for x, y in pts:
            l.rect(int(x), int(y) - 1, 2, 4, "f0dcac")
            l.punto(x, y + 3, "c8a874")

    def jardin(l, F):
        sobre_cuerpo(senda)(l, F)
        for i, (t, dy) in enumerate(((0.33, -6), (0.42, -8), (0.5, -5), (0.6, -7), (0.69, -5), (0.79, -4), (0.9, -3), (0.36, 7), (0.46, 9), (0.55, 7), (0.66, 7), (0.76, 5), (0.86, 4))):
            flor5(l, int(F.px(t)), int(F.cy + dy), *C[i * 2 % 5])

    def corona(l, F):
        for i, t in enumerate((0.1, 0.17, 0.24, 0.31)):
            x, y = F.px(t), F.top(t) - 1
            c, k = C[i]
            l.disco(x, y, 2.8, mezcla(c, X, 0.16))
            l.disco(x - 0.5, y - 0.5, 2, c)
            l.disco(x, y, 0.9, k)

    def petalos(l, F):
        cintas(l, F, ("8ccc6c", "8ccc6c"), 0.4, 1.02, 1.44, 1.6)
        for i in range(12):
            s = -1 if i % 2 else 1
            u = i / 11
            x = F.px(0.6 + u * 0.82)
            y = F.cy + s * F.H * (0.98 + 0.2 * math.sin(u * 7))
            flor5(l, x, y, *C[i % 5])
    return pez(55, 23, "carpa", r("64a04c 7cb458 9ccc70 c4e498 ecf8d0"), r("e87c9c f8b4c4 fff0f0"), ("velo", 0.5, 1.75), (0.36, 0.76, 0.46, "vela"), (0.56, 0.84, 0.4, "velo"), 0.36, 0.2, None, 0, "fce48c", orla=("fce48c", 0.88), detras=petalos, delante=lambda l, F: (jardin(l, F), corona(l, F)), tam_ojo=3, branquia=False, brillos="fcd0e0")


@m("esturion_bosque", "Ancient-forest sturgeon", 5, (120, 220), 0.96, "pesado", "You thought it was an island")
def _():
    def lomo(t, v, x, y):
        y = int(round(y))
        if v < 0.3 + 0.1 * ruido(x, 1, 7, 4):
            return "84b848" if ruido(x, y, 4, 2) > 0.5 else "5c9038"
        if 0.46 < v < 0.56 and x % 7 < 3 and t > 0.18:
            return "dcd0a0"
        return "54685c" if ruido(x, y, 14, 2) > 0.72 else None

    def bosque(l, F):
        for i, (t, h) in enumerate(((0.28, 12), (0.37, 19), (0.47, 27), (0.57, 21), (0.66, 28), (0.75, 18), (0.83, 11))):
            x, y = F.px(t), F.top(t) + 3
            l.rect(int(x) - 1, int(y) - 7, 3, 8, "7c5038")
            l.rect(int(x) - 1, int(y) - 7, 1, 8, "b08058")
            cipres(l, x, y - 4, h * 0.82, r("1c5038 3c8448 84c45c") if i % 2 else r("2c6438 54a04c a4dc6c"))

    def detalle(l, F):
        x, y = F.px(0.53), F.top(0.5) - 4
        l.rect(int(x) - 2, int(y), 5, 3, "ffffff")
        l.rect(int(x) - 3, int(y) - 4, 2, 5, "ffffff")
        l.rect(int(x) - 5, int(y) - 4, 2, 1, "f0b03c")
    return pez(74, 18, "aguja", r("6c8474 54705c 7c9484 b4c4ac e8ecd4"), r("3c5448 748c74 b8ccac"), ("espada", 0.14, 1.5), None, (0.76, 0.88, 0.3), 0.3, 0.14, lomo, detras=bosque, delante=detalle, bigotes=4, ojo="fce080", aire=22, brillos="d8f8a4")


@m("emperatriz_matcha", "Matcha empress", 5, (50, 95), 0.86, "tirones", "Ceremonial grade")
def _():
    def seda(t, v, x, y):
        y = int(round(y))
        q = math.sin(x * 0.3 + math.sin(y * 0.55) * 1.8)
        if t < 0.22:
            return "fffcee"
        if q > 0.86:
            return "fff4b4"
        if q < -0.84:
            return "3c7428"
        return "f0d060" if (x + y * 2) % 9 == 0 and v > 0.3 else None

    def tocado(l, F):
        x, y = F.px(0.17), F.top(0.17) + 1
        for g, L in ((-150, 12), (-118, 15), (-88, 17), (-58, 15), (-28, 12)):
            hoja(l, x, y, g, L, 6, r("2c5c24 64a038 b4e068"))
        elipse(l, x, y, 5.4, 4, ORO)
        l.disco(x, y, 1.8, "e8505c")
        for s in (0, 7):
            l.linea([(x - 4 + s * 1.4, y + 3), (x - 4 + s * 1.4, y + 9)], "ffdc6e")
            l.punto(x - 4 + s * 1.4, y + 10, "fff8e0")
        l.rect(int(F.px(0.1)), int(F.cy) + 4, 4, 2, "f8a8a4")
    return pez(51, 21, "carpa", r("5c9434 74ac40 94c854 bce07c ecf8c4"), r("4c8430 9ccc58 f0fcc0"), ("velo", 0.56, 2.05), (0.3, 0.74, 0.58, "vela"), (0.54, 0.84, 0.52, "velo"), 0.44, 0.22, seda, orla=("ffe07c", 0.85), detras=lambda l, F: cintas(l, F, ("fff0b8", "fff0b8"), 0.44, 1.35, 1.5, 1.7), delante=tocado, tam_ojo=3, ojo="e8c04c", branquia=False, aire=6, brillos="f4fca4")


@m("betta_niebla", "Spirit of the green mist", 5, (12, 22), 0.82, "nervioso", "At dawn the lake breathes out, and this is its breath", hora="amanecer")
def _():
    def velo(d, a, x, y):
        q = ruido(x, y, 7, 5)
        if d > 0.9:
            return "ffffff"
        if d > 0.6 and q > 0.62:
            return "f0fcf4"
        if d > 0.34 and q < 0.28:
            return "8cd0a8"
    return pez(42, 14, "huso", r("5cb088 84d0a0 b8ecc0 e8fce8 ffffff"), r("74c09c b4e8c4 e4fce8"), ("velo", 0.95, 3.8), (0.2, 0.9, 1.6, "punta"), (0.36, 0.92, 1.4, "hilo"), 1.1, 0.24, lambda t, v, x, y: "e0fc9c" if t > 0.24 and math.sin(x * 0.4 + y * 0.5) > 0.86 else None, marca_aleta=velo, raya_cola=13, ojo="f8fc9c", brillos="dcfce4")


@m("ojo_cielo", "Eye-of-Heaven fish", 5, (55, 100), 0.9, "pesado", "Tianmu means “the eyes of heaven”", hora="dia noche")
def _():
    def cielo(t, v, x, y):
        q = ruido(x, y, 9, 5)
        if t > 0.22 and q > 0.68:
            return "ffffff" if q > 0.74 else "d4ecfc"
        if t > 0.22 and v > 0.8:
            return "4c9470" if (x // 5) % 2 else "64ac7c"

    def ojos(l, F):
        x, y = F.px(0.58), F.cy
        forma(l, [(x - 15, y), (x - 7, y - 8), (x + 3, y - 9), (x + 15, y), (x + 4, y + 8), (x - 7, y + 7)], r("b9781e fff8e4 ffffff ffffff"))
        elipse(l, x, y - 0.5, 7.4, 7.4, r("14406c 1c70a0 34a8c0 84e8d4"))
        for a in range(0, 360, 30):
            g = math.radians(a)
            l.punto(x + math.cos(g) * 5.4, y - 0.5 + math.sin(g) * 5.4, "ffe48c")
        l.disco(x, y, 2.8, "0c1c34")
        l.rect(int(x) - 4, int(y) - 5, 3, 3, "ffffff")
        for a, L in ((-120, 14), (-96, 16), (-72, 15), (-48, 13)):
            g = math.radians(a)
            l.linea([(x + math.cos(g) * 9, y + math.sin(g) * 9), (x + math.cos(g) * L, y + math.sin(g) * L)], "ffd860")

    def segundo(d, a, x, y):
        return "2c8cb4" if 0.52 < d < 0.58 else "ffe48c" if 0.58 <= d < 0.63 else None
    return pez(56, 29, "redondo", r("2c64b0 3c84c8 5ca8dc 94d0ec c8ecf4"), r("2c5ca4 64a8dc d8f4fc"), ("luna", 0.5, 1.5), (0.22, 0.8, 0.34, "cresta"), (0.5, 0.84, 0.32, "velo"), 0.26, 0.16, cielo, marca_aleta=segundo, orla=("ffe48c", 0.88), delante=sobre_cuerpo(ojos), ojo="ffe48c", tam_ojo=3, aire=3, brillos="c8f0fc")


@m("leon_batidor", "Golden-whisk lionfish", 5, (30, 55), 0.88, "tirones", "One hundred and twenty bristles, hand-split")
def _():
    B = r("7c4c1c b88030 e4b450 fce08c fff8d0")

    def puas(l, F):
        for i in range(13):
            g = math.radians(-158 + i * 11)
            L = 30 - abs(i - 6) * 0.9
            x, y = F.px(0.34 + i * 0.035), F.cy - 3
            tubo(l, [(x, y, 1.5), (x + math.cos(g) * L * 0.6, y + math.sin(g) * L * 0.72, 1.4), (x + math.cos(g) * L * 0.86 + 3, y + math.sin(g) * L, 0.7)], r("b88030 f0c864 fff4c0"), lambda u, v, s, t: "84b83c" if u > 0.84 else "3c5a24" if 0.44 < u < 0.52 else None, borde=False)
        for i in range(8):
            g = math.radians(28 + i * 15)
            L = 24 - abs(i - 3) * 1.4
            x, y = F.px(0.36 + i * 0.05), F.cy + 4
            tubo(l, [(x, y, 1.5), (x + math.cos(g) * L * 0.6, y + math.sin(g) * L * 0.7, 1.3), (x + math.cos(g) * L * 0.8 + 3, y + math.sin(g) * L, 0.7)], r("b88030 f0c864 fff4c0"), lambda u, v, s, t: "84b83c" if u > 0.84 else None, borde=False)
    return pez(54, 22, "jorobado", r("dca43c ecbc54 fcd878 fff0b4 fffae0"), r("94601c e0a840 fff0a8"), ("abanico", 0.44, 1.7), None, None, 0, 0.32, junta(barras("3c6c2c", (0.3, 0.44, 0.58, 0.72, 0.86), 0.034, "64983c", 0.012), barras("fffce8", (0.37, 0.51, 0.65, 0.79), 0.012)), detras=puas, orla=("84b83c", 0.86), ojo="d8f474", tam_ojo=3, aire=18, brillos="fff0a0")


@m("sabio_te", "Sage of Tea", 5, (50, 90), 0.84, "tranquilo", "He wrote a whole book about one leaf", hora="amanecer atardecer")
def _():
    def texto(t, v, x, y):
        y = int(round(y))
        if t < 0.24:
            return None
        if t < 0.28 or t > 0.95:
            return "8c5c34" if t < 0.28 else None
        if v < 0.12 or v > 0.9:
            return "c89c5c"
        if x % 5 in (1, 2, 3) and 0.2 < v < 0.84:
            return "3c3434" if ruido(x * 3, y * 3, 5, 2.2) > 0.52 else None

    def sabio(l, F):
        x, y = F.px(0.13), F.top(0.13)
        forma(l, [(x - 7, y + 3), (x - 6, y - 5), (x + 1, y - 9), (x + 9, y - 7), (x + 9, y + 3)], r("1c2c34 34505c 5c7c84 94b0b0"))
        l.rect(int(x) - 7, int(y) + 1, 17, 2, "c89c5c")
        l.linea([(F.px(0.06), F.cy - 5), (F.px(0.2), F.cy - 7)], "f4f4ec", 2)
        for i in range(4):
            tubo(l, [(F.px(0.03 + i * 0.045), F.bot(0.08) - 2, 1.8), (F.px(0.03 + i * 0.05), F.bot(0.1) + 8, 1.7), (F.px(0.08 + i * 0.06), F.bot(0.1) + 16 - i * 2, 0.7)], r("b4bcbc e4e8e4 ffffff"), borde=False)

    def hojas(l, F):
        hoja(l, F.px(0.56), F.top(0.56) + 2, -116, 16, 8, VERDE)
        hoja(l, F.px(0.58), F.top(0.58) + 2, -58, 16, 8, VERDE)
        hoja(l, F.px(0.57), F.top(0.57) + 2, -88, 12, 5, r("5c9434 a4d058 e4fca4"))
    return pez(58, 22, "torpedo", r("fff8e0 f8ecc8 f0dcb0 dcc090"), r("3c6c4c 74ac6c d4f0b4"), ("velo", 0.42, 1.6), None, (0.64, 0.84, 0.34, "velo"), 0, 0.18, texto, orla=("e8c464", 0.88), detras=hojas, delante=sabio, tam_ojo=3, ojo="b4d86c", branquia=False, aire=10, brillos="ecfcbc")


@m("cisne_luna", "Moonlit swan", 5, (60, 110), 0.84, "tranquilo", "The moon came down for a swim", hora="noche")
def _():
    l = Escalado(108, 76, 0.82)
    B = r("7c8cc0 b4c0e4 dce4f8 f4f8ff ffffff")
    for i, (a, b) in enumerate(((103, 26), (106, 40), (101, 54), (92, 65))):
        tubo(l, [(60, 50, 4), (80, 40 + i * 6, 5), (a, b, 0.8)], B)
    for i in range(6):
        g = math.radians(-128 + i * 17)
        L = 36 - abs(i - 2.4) * 3
        tubo(l, [(48 + i * 3, 46, 4), (50 + i * 3 + math.cos(g) * L * 0.6, 46 + math.sin(g) * L * 0.6, 4.6), (52 + i * 3 + math.cos(g) * L, 46 + math.sin(g) * L, 1)], B)
    tubo(l, [(30, 52, 7), (46, 51, 13), (64, 52, 10), (76, 53, 3)], B, lambda u, v, s, t: B[1] if (int(s) + int((v + 1) * 5) * 3) % 8 == 0 and u > 0.2 else None)
    tubo(l, [(19, 16, 5), (28, 14, 4.6), (34, 22, 4.4), (25, 33, 4.4), (22, 43, 5), (32, 52, 6.4)], B)
    elipse(l, 18, 16, 7, 6, B)
    tubo(l, [(4, 20, 1.4), (13, 17, 3)], r("2c2444 f09c3c fcc870"), recta=True)
    l.rect(11, 14, 3, 3, "2c2444")
    _ojito(l, 15, 13)
    l.rect(17, 18, 3, 2, "f8b4cc")
    # la luna creciente que lleva de corona
    c = Lienzo(l.w, l.h)
    c.disco(17, 4, 4, "ffe48c")
    for y in range(12):
        for x in range(8, 30):
            if (x - 19.2) ** 2 + (y - 2.2) ** 2 < 12:
                c.p[x, y] = (0, 0, 0, 0)
    l.pegar(c, 0, 0)
    for x, y in ((44, 50), (54, 56), (62, 48), (50, 44), (70, 54)):
        l.estrella(x, y, "fff0b0", "ffffff")
    l = contornear(l, "1c1c44")
    destellos(l, "ffe8a0")
    return recortar(l)


# ---------------------------------------------------------------- datos para la app
# Lo que suma cada rareza en peso, igual que en los otros dos lugares: así ninguna sale más fácil aquí.
SUMA = {0: 42, 1: 300, 2: 150, 3: 40, 4: 21, 5: 3}


def escribir_js():
    datos = [d for _, d in MATCHA.values()]
    cuantos = {k: sum(d["rareza"] == k for d in datos) for k in SUMA}
    peces, notas = [], {}
    for d in datos:
        k = d["rareza"]
        alto = d["cm"] and d["cm"][1] >= 15
        puntos = {0: 0, 1: 2 if alto or d["cuando"] else 1, 2: 4 if d["cuando"] or d["cm"] and d["cm"][1] >= 25 else 3, 3: 6, 4: 12, 5: 25}[k]
        p = dict(id=d["id"], nombre=d["nombre"], lugar="matcha", puntos=puntos, peso=round(SUMA[k] / cuantos[k], 3), rareza=k, cm=d["cm"], fuerza=d["fuerza"], estilo=d["estilo"])
        if d["cuando"]:
            p["cuando"] = d["cuando"]
        peces.append("    " + json.dumps(p, ensure_ascii=False))
        if d["nota"]:
            notas[d["id"]] = d["nota"]
    js = "// Generated by herramientas/arte/peces_matcha_raros.py. Change that file, not this one.\n"
    js += "export const PECES_MATCHA = [\n" + ",\n".join(peces) + "\n];\n\n"
    js += "export const NOTAS_MATCHA = " + json.dumps(notas, ensure_ascii=False, indent=4) + ";\n"
    (Path(__file__).resolve().parents[2] / "js/pecesMatcha.js").write_text(js)
    print(len(datos), "peces:", cuantos)


if __name__ == "__main__":
    for id in sys.argv[1:] or MATCHA:
        MATCHA[id][0]().guardar(f"pesca/pez_{id}.png")
    escribir_js()
