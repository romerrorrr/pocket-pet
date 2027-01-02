"""Los raros, los súper raros y los legendarios de Matcha Lake. También escribe js/pecesMatcha.js con los 168.

Los míticos, el celestial y los eternos de este lago todavía no existen: van aparte.

Uso: python3 herramientas/arte/peces_matcha_raros.py [id ...]
"""

import json
import math
import sys
from pathlib import Path

from formas import Escalado, Lienzo, curva, elipse, tubo
from peces_2027 import flor5, r, sobre_cuerpo
from peces_matcha import MATCHA, aletita, caja, cara, cipres, colita, contornear, en, m, pez
from peces_otono import hoja, ojo
from pez import (
    X, _ojito, ajolote, aleta, barras, cabeza, destellos, junta, linea, manchas, mezcla, motas, raya, recortar,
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


def koi_arriba(w, h, P, R, dibujo, A, orla=None, brillos=None, copos=False):
    """Una koi vista desde arriba, como se ven en el lago. P es la curva de la cabeza a la cola."""
    l = Lienzo(w, h)
    K = curva(P, 20)

    def en_curva(u):
        i = min(len(K) - 2, max(1, int(u * (len(K) - 1))))
        d = K[i + 1][:2] - K[i - 1][:2]
        return K[i][0], K[i][1], K[i][2], math.atan2(d[1], d[0])
    for u, L, g in ((0.3, 14, 50), (0.62, 8, 42)):
        x, y, k, a = en_curva(u)
        for s in (-1, 1):
            b = a + s * math.pi / 2
            x0, y0 = x + math.cos(b) * k * 0.6, y + math.sin(b) * k * 0.6
            pts = [(x0 - math.cos(a) * 2, y0 - math.sin(a) * 2)]
            for dg, q in ((34, 0.8), (16, 1), (-4, 1), (-24, 0.8)):
                c = a + s * math.radians(g + dg)
                pts.append((x0 + math.cos(c) * L * q, y0 + math.sin(c) * L * q))
            aleta(l, pts + [(x0 + math.cos(a) * 3, y0 + math.sin(a) * 3)], (x0, y0), A, 8, orla)
    x, y, k, a = en_curva(1)
    pts = [(x + math.cos(a - 1.57) * k, y + math.sin(a - 1.57) * k)]
    for g, q in ((-44, 0.62), (-38, 1), (-20, 0.96), (0, 0.66), (14, 0.92), (32, 1.06), (44, 0.66)):
        c = a + math.radians(g)
        pts.append((x + math.cos(c) * 19 * q, y + math.sin(c) * 19 * q))
    aleta(l, pts + [(x + math.cos(a + 1.57) * k, y + math.sin(a + 1.57) * k)], (x, y), A, 9, orla)
    tubo(l, P, R, dibujo)
    # la aleta del lomo, doblada hacia atrás
    for i in range(18):
        x, y, k, a = en_curva(0.38 + i * 0.016)
        l.rect(int(x), int(y) - 1, 2, 3 if 3 < i < 13 else 2, A[0] if i % 3 == 0 else A[2])
    x, y, k, a = en_curva(0.1)
    for s in (-1, 1):
        b = a + s * math.pi / 2
        l.rect(int(x + math.cos(b) * k * 0.74), int(y + math.sin(b) * k * 0.74), 2, 2, "120c18")
        c = a + math.pi - s * 0.7
        x0, y0 = P[0][0] + math.cos(c) * P[0][2], P[0][1] + math.sin(c) * P[0][2]
        l.linea([(x0, y0), (x0 + math.cos(c - s * 0.3) * 4, y0 + math.sin(c - s * 0.3) * 4)], R[0])
    l = contornear(l, X)
    if copos:
        for x, y in ((8, 10), (w - 10, 14), (w // 2, 5), (26, h - 4), (w - 22, h - 2)):
            l.estrella(x, y, "c4e8f8", "ffffff")
    if brillos:
        destellos(l, brillos)
    return recortar(l)


# ================================================================ Raros (3)
@m("latte_art", "Latte-art koi", 3, (20, 45), 0.56, "tranquilo", "Poured by someone in love ♥")
def _():
    return pez(50, 20, "carpa", r("94bc50 84ac44 9cc45c ecf0c8 fffaec"), r("6c9838 a4cc64 f0f8d0"), ("velo", 0.4, 1.3), (0.3, 0.68, 0.34, "vela"), (0.58, 0.82, 0.28, "velo"), 0.28, 0, orla=("fffaec", 0.84), bigotes=1,
               delante=sobre_cuerpo(lambda l, F: corazon_latte(l, int(F.px(0.54)), int(F.cy))))


@m("koi_matcha", "Matcha koi", 3, (30, 65), 0.62, "pesado")
def _():
    def manchitas(u, v, s, t):
        q = ruido(s, v * 7, 7, 5.4)
        return "4c7c2c" if q > 0.68 else "84b448" if q > 0.55 else None
    return koi_arriba(84, 58, [(12, 20, 5.4), (20, 23, 8), (33, 30, 9), (46, 32, 7.4), (57, 26, 4.8), (64, 20, 2.6)], r("7c7c54 dcd4b0 f8f0d4 fffcf0 ffffff"), manchitas, r("b4bc84 e8ecc8 fffcf0"), None, "e4f8a4")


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
    l = Lienzo(84, 52)
    R = r("2c2028 4c3840 745854 a4846c d0b48c")
    for x, y, a, b in ((26, 24, 23, 9), (24, 32, 17, 44), (43, 27, 48, 12), (40, 33, 42, 47)):
        m_ = ((x + a) / 2 + 3, (y + b) / 2)
        tubo(l, [(x, y, 2.4), (*m_, 2), (a, b, 1.8)], R)
        s = -1 if b < y else 1
        for d in (-3, 0, 3):
            l.linea([(a, b), (a + d, b + s * 3)], "e0743c")
    aleta(l, [(46, 27), (56, 15), (68, 13), (76, 20), (79, 30), (72, 29), (64, 25), (56, 30), (50, 34)], (48, 30), r("94402c e0743c fcb464"), 11)

    def lomo(u, v, s, t):
        if abs(v) < 0.2 and u > 0.1:
            return "fc9444" if int(s) % 6 < 4 else "c85c30"
        if int(s) % 6 == 2 and 0.5 < abs(v) < 0.8:
            return "fc9444"
    tubo(l, [(14, 30, 6), (24, 28, 5.4), (36, 31, 6.6), (48, 30, 4.6), (60, 22, 2.8), (75, 23, 0.8)], R, lomo)
    elipse(l, 12, 30, 9.4, 8, R)
    for y in (22, 34):
        elipse(l, 10, y + 2, 3.4, 3.2, r("2c2028 fff4dc ffffff"))
        l.rect(9, y + 1, 2, 3, "120c18")
    for x, y in ((16, 29), (18, 32), (14, 32)):
        l.punto(x, y, "fc9444")
    l = contornear(l, X)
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
    l = Lienzo(84, 50)
    R = r("3c241c 6c4430 946444 b88460 dcb48c")
    P = r("8c6c54 dcc09c f4e4c8 fff8ec")
    # flota de espaldas, con la piedrita en la panza
    tubo(l, [(54, 30, 5), (66, 32, 4), (76, 26, 2)], R)
    for x, y in ((53, 19), (60, 21)):
        tubo(l, [(x - 3, 28, 3), (x, y, 2.6)], R)
        l.rect(x - 1, y - 2, 3, 2, "e8a898")
    tubo(l, [(24, 28, 9), (38, 30, 10.5), (54, 30, 7)], R, lambda u, v, s, t: P[3] if v > 0.5 else P[2] if v > 0.1 else None)
    elipse(l, 19, 20, 12.4, 11, R)
    for x in (9, 28):
        elipse(l, x, 11, 3, 3, R)
        l.punto(x, 11, "e89080")
    elipse(l, 17, 24, 7.4, 5.4, P, borde=False)
    l.rect(15, 20, 4, 3, "2c1c20")
    l.rect(16, 20, 1, 1, "a48c8c")
    l.linea([(13, 25), (15, 27), (17, 25), (19, 27), (21, 25)], R[0])
    for x in (10, 21):
        ojo(l, x, 15, 5)
    l.rect(7, 22, 3, 2, "f0a08c")
    l.rect(25, 22, 3, 2, "f0a08c")
    elipse(l, 39, 18, 5.4, 4, r("5c645c 949c94 c4ccc0 f0f4ec"))
    for a in (33, 45):
        tubo(l, [(a + (2 if a > 40 else -3), 26, 2.6), (a, 20, 2.4)], R)
    l = contornear(l, X)
    A = "a4dce0"
    for x0, x1, y in ((2, 16, 41), (20, 58, 43), (62, 78, 40), (28, 46, 46)):
        l.linea([(x0, y), (x1, y)], A)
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
    P = r("a87838 f0dcb0 fffaec ffffff")

    def palomita(l, x, y, k=1.0):
        for a, b, q in ((-2.4, 0.6, 2.6), (2.2, 0.8, 2.6), (0, -1.8, 2.8)):
            elipse(l, x + a * k, y + b * k, q * k, q * k, P, borde=False)
        l.punto(x, y + 1, "d8a04c")
        l.punto(x - 1, y + 1, "b87830")

    def arroz(l, F):
        for t, h, k in ((0.34, 1, 1), (0.5, 4, 1.25), (0.68, 2, 1.05)):
            palomita(l, F.px(t), F.top(t) - h, k)

    def granos(l, F):
        for t, v in ((0.36, 0.4), (0.5, 0.66), (0.64, 0.36), (0.78, 0.56)):
            x, y = en(F, t, v)
            l.rect(x - 1, y, 4, 2, "e8b860")
            l.rect(x, y, 2, 1, "fce8b0")
            l.rect(x - 1, y + 2, 4, 1, "5c7c2c")
    return pez(43, 19, "carpa", r("7c9c3c 94b04c b4c868 dce0a0"), r("8c6c34 c8a054 f0d898"), ("abanico", 0.28, 1.1), None, (0.6, 0.8, 0.24), 0.24, 0.17, lambda t, v, x, y: "64883a" if ruido(x, y, 4, 1.4) > 0.78 else None, detras=arroz, delante=sobre_cuerpo(granos), brillos="fff0c4", aire=5)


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
    l = Lienzo(74, 48)
    B = r("3c2824 5c4034 846450 b49474 e4cca4")
    K = r("5c4838 94785c c4a888 ecdcbc fffaec")
    colita(l, 51, 29, 14, 9, r("3c2c28 7c5c4c c0a080"))
    tubo(l, [(22, 29, 6), (34, 30, 10), (46, 29, 7), (54, 28, 3)], B, lambda u, v, s, t: B[4] if v < -0.6 else B[1] if int(s + v * 3) % 6 == 0 and u > 0.25 else None)
    tubo(l, [(18, 15, 6), (20, 23, 5.4), (26, 30, 6)], r("2c1c1c 9c3424 c4502c e07c44"))
    elipse(l, 17, 13, 8, 7, r("1c1418 342428 54383c 7c5c58"))
    elipse(l, 16, 18, 6, 4, r("9c3424 b4442c d86438 f09458"), borde=False)
    tubo(l, [(3, 16, 0.9), (11, 15, 2)], r("2c2420 5c5044 f0ec9c fffcc8"), recta=True)
    l.rect(9, 16, 3, 2, "f8f49c")
    ojo(l, 13, 10, 4)
    # el pollito a cuestas
    elipse(l, 40, 18, 7, 5, K)
    elipse(l, 33, 13, 5, 5, K)
    for a in (-1, 3):
        l.linea([(32 + a, 8), (34 + a, 10)], K[1])
    for x in (38, 42):
        l.linea([(x, 15), (x + 3, 19)], K[1])
    l.rect(27, 14, 2, 2, "f0a04c")
    _ojito(l, 31, 12)
    aletita(l, 34, 31, 11, 7, r("3c2824 846450 c4a47c"))
    l = contornear(l, X)
    destellos(l, "ffe8a8")
    return recortar(l)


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
    l = Lienzo(84, 54)
    R = r("4c7c30 8cb850 b4d87c d8f0ac f4fcdc")
    G = r("7c4430 c07848 ecac74 fcdcac")
    aleta(l, [(38, 24), (52, 15), (66, 14), (78, 24), (70, 31), (56, 35), (42, 35)], (40, 28), r("7cac48 b4d87c e4f8bc"), 9)
    for x, s in ((36, 1), (49, 1)):
        tubo(l, [(x, 33, 2.8), (x + 2, 41, 2.2)], R)
        for d in (-2, 0, 2):
            l.punto(x + 2 + d, 44, R[1])
    tubo(l, [(24, 28, 9), (38, 30, 8.4), (54, 28, 5), (74, 23, 1.4)], R, lambda u, v, s, t: "a8cc68" if int(s) % 7 == 3 and v > 0.2 else None)
    # branquias de plumita, tres por lado
    for s, x0 in ((-1, 10), (1, 31)):
        for i, (dx, dy) in enumerate(((3, -15), (9, -9), (10, 0))):
            x1, y1 = x0 + s * dx * (0.8 if s < 0 else 1), 22 + dy
            tubo(l, [(x0, 22 + i * 2, 1.8), ((x0 + x1) / 2, (22 + y1) / 2, 1.9), (x1, y1, 1)], G, borde=False)
            for k in (0.45, 0.7, 0.95):
                x, y = x0 + (x1 - x0) * k, 22 + (y1 - 22) * k
                l.linea([(x - 2, y + 2 * s), (x + 2, y - 2 * s)], G[2])
                l.linea([(x - 2, y - 2), (x, y)], G[1])
    elipse(l, 20, 26, 14, 11, R)
    for x in (10, 27):
        ojo(l, x, 21, 5)
        l.rect(x - 1, 28, 4, 2, "f4a490")
    l.linea([(16, 28), (18, 30), (22, 30), (24, 28)], R[0])
    aletita(l, 22, 36, 7, 7, R[1:4])
    l = contornear(l, X)
    destellos(l, "e4fcac")
    return recortar(l)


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
    l = Lienzo(76, 66)
    N = "2c2430"
    A = r("d8a83c f8dc6c fff4b0")

    def ala(d, a, x, y):
        if d > 0.94:
            return N
        if d > 0.76:
            return "f8dc6c" if math.floor(a * 9) % 2 and 0.82 < d < 0.9 else N
        return N if (a * 4.5) % 1 < 0.2 or 0.5 < d < 0.56 else None

    def baja(d, a, x, y):
        if d > 0.92:
            return N
        if d > 0.66:
            return "4ca8d4" if math.floor(a * 7) % 2 and 0.74 < d < 0.86 else N
        return N if (a * 4.5) % 1 < 0.2 else None
    tubo(l, [(48, 50, 2.4), (54, 57, 1.8), (57, 62, 2.4)], (N, N, N, "4c4458"), borde=False)
    aleta(l, [(28, 30), (26, 14), (33, 4), (48, 2), (60, 8), (58, 18), (50, 26), (40, 32)], (28, 34), A, 9, None, ala)
    aleta(l, [(27, 35), (42, 36), (53, 41), (55, 48), (50, 54), (41, 56), (32, 51)], (28, 33), A, 9, None, baja)
    elipse(l, 44, 50, 2.8, 2.6, r("a42c2c e85c4c fcac8c"))
    colita(l, 47, 34, 14, 8, A, (N, 0.84))
    tubo(l, [(10, 34, 4), (20, 34, 6.6), (34, 34, 5), (50, 34, 1.8)], r("2c2430 e0b44c f8dc6c fff0a4 fffce0"), lambda u, v, s, t: N if abs(v - 0.1) < 0.14 and u > 0.24 or v > 0.72 else None)
    for a, b in ((2, 22), (10, 19)):
        l.linea([(13, 28), (a + 3, b + 3)], N)
        l.disco(a + 3, b + 2, 1.2, N)
    ojo(l, 9, 31, 4)
    l.rect(13, 37, 3, 1, "f09c7c")
    l = contornear(l, X)
    destellos(l, "a4ecf4")
    return recortar(l)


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
    l = Lienzo(68, 62)
    B = r("243c34 4c6c54 789874 b0c48c e4ecb4")
    colita(l, 35, 33, 20, 12, r("3c5c4c 7c9c64 dccc80"), ("e0c464", 0.86))
    tubo(l, [(17, 13, 2), (19, 5, 2), (27, 5, 2), (29, 13, 2)], r("5c441c b08830 e4c05c fcec9c"))
    forma(l, [(8, 50), (11, 42), (11, 24), (14, 15), (20, 11), (27, 11), (33, 15), (36, 24), (36, 42), (39, 50)], B)
    for y, c in ((19, "d8b850"), (34, "d8b850"), (44, "d8b850")):
        for x in range(8, 40):
            if l.hay(x, y) and l.hay(x - 1, y) and l.hay(x + 1, y):
                l.rect(x, y, 1, 2, c if (x + y) % 3 else "fcec9c")
    for x in (27, 31):
        for y in (23, 27, 30):
            l.rect(x, y, 2, 2, "d8b850")
            l.punto(x, y, "fcec9c")
    for x, y in ((14, 39), (26, 39), (33, 40), (20, 41), (30, 16)):
        l.rect(x, y, 2, 1, "84ccac")
    elipse(l, 23.5, 50, 16, 3, r("243c34 1c2c2c 2c4438"))
    tubo(l, [(23, 50, 2.4), (23, 55, 3)], r("5c441c b08830 fcdc7c"))
    cara(l, 15, 23, 5, "e8a07c")
    aletita(l, 26, 36, 10, 8, r("3c5c4c 7c9c64 dccc80"))
    l = contornear(l, X)
    for x, y in ((3, 30), (2, 36), (4, 42)):
        l.linea([(x, y), (x, y + 3)], "ecdc90")
    destellos(l, "ecdc90")
    return recortar(l)


@m("cipres_cobre", "Copper arowana", 3, (40, 75), 0.66, "saltarin", estacion="otono")
def _():
    def ramas(l, F):
        # aletas de hojitas de ciprés ya rojizas
        C = r("943820 d8642c fcb464")
        for s, t0, t1 in ((-1, 0.52, 0.98), (1, 0.5, 0.96)):
            for i in range(9):
                t = t0 + (t1 - t0) * i / 8
                y = F.top(t) + 2 if s < 0 else F.bot(t) - 2
                hoja(l, F.px(t), y, s * (64 - i * 5), 11 + 3 * math.sin(i / 8 * math.pi), 3.4, C)
        for g in (-44, -22, 0, 22, 44):
            hoja(l, F.px(0.98), F.cy, g, 17 - abs(g) * 0.05, 4.4, C)

    def placas(t, v, x, y):
        y = int(round(y))
        a = (x + (y // 4 % 2) * 3) % 6
        if t > 0.2:
            return "6c3020" if a == 0 and y % 4 < 3 else "fcd894" if a == 2 and y % 4 == 1 else None
    return pez(58, 15, "arawana", r("8c4428 b4603c dc8c50 f4c48c"), r("943820 d8642c fcac5c"), ("punta", 0.05, 0.3), None, None, 0.3, 0.2, placas, detras=ramas, boca="arriba", bigotes=1, aire=6, brillos="fccc84")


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
        for dx, R in ((7, r("4c2c20 7c5030 a8744c")), (0, r("5c3424 a8744c e4bc84"))):
            x, y = F.px(0.18) + dx, F.top(0.18) + 2
            tubo(l, [(x, y, 1.6), (x + 2, y - 8, 1.5), (x + 9, y - 14, 1.4), (x + 10, y - 21, 0.9)], R, borde=False)
            tubo(l, [(x + 1, y - 5, 1.2), (x - 5, y - 9, 1.1), (x - 6, y - 14, 0.8)], R, borde=False)
            tubo(l, [(x + 6, y - 12, 1.2), (x + 3, y - 17, 1.1), (x + 3, y - 21, 0.8)], R, borde=False)

    def oreja(l, F):
        hoja(l, F.px(0.22), F.top(0.22) + 3, -20, 9, 5, r("7c4424 c88450 f4c49c"))
        l.rect(int(F.px(0)), int(F.cy), 2, 2, "3c2020")
    return pez(47, 18, "carpa", r("94542c b8703c dc9c5c fce4bc fff8e8"), r("7c4424 c07c44 f4c88c"), ("suave", 0.28, 1.15), (0.44, 0.7, 0.24, "baja"), (0.62, 0.8, 0.22), 0.24, 0.18, motas("fff8e4", 5, 0.28, 0.08, 0.62, 3), detras=astas, delante=oreja, tam_ojo=3, aire=14, brillos="fce4ac")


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
    def dibujo(t, v, x, y):
        q = ruido(x, y, 21, 5.5)
        if t < 0.22:
            return "f8d44c" if v > 0.6 else None
        return "f8d44c" if 0.5 < q < 0.56 else "1c7c84" if q >= 0.56 else None

    def cuernos(l, F):
        for dx in (0, 5):
            tubo(l, [(F.px(0.15) + dx, F.top(0.16) + 2, 1.8), (F.px(0.2) + dx, F.top(0.16) - 4, 1.4), (F.px(0.3) + dx, F.top(0.16) - 8, 0.8)], ORO[1:])

    def vela(d, a, x, y):
        return "145c5c" if 0.56 < d < 0.64 else "f8d85c" if 0.64 <= d < 0.84 else None
    return pez(47, 17, "cory", r("1c8464 34ac74 6ccc74 dcf0a4"), r("145c5c 34a484 7cdc9c"), ("abanico", 0.44, 1.7), (0.3, 0.8, 1.15, "hilo"), (0.54, 0.86, 0.5, "hilo"), 0.6, 0.26, dibujo, orla=("f8743c", 0.84), marca_aleta=vela, detras=cuernos, ojo="f8743c", tam_ojo=3, brillos="c4fc9c")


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
    l = Lienzo(74, 66)
    P = r("7c5c5c c8a89c ecd8c8 fcf0e4 ffffff")
    S = r("5c1020 a01830 cc2c3c ec6460")
    colita(l, 44, 44, 20, 12, r("7c1c2c c83c44 f8a49c"), ("fce0c8", 0.86))

    def veta(x, y, c):
        q = ruido(x, y * 1.2, 12, 8)
        return S[2] if q > 0.62 else S[3] if q > 0.57 else S[1] if q < 0.16 else c
    # el bloque del sello, con la base entintada
    for y in range(28, 60):
        for x in range(8, 46):
            if min(x - 8, 45 - x) + min(y - 28, 59 - y) < 2:
                continue
            c = P[4] if y < 30 or x < 10 else P[1] if x > 41 or y > 53 else P[2] if x > 34 else P[3]
            l.punto(x, y, "c41c30" if y > 55 else veta(x, y, c))
    # el pez tallado encima
    aleta(l, [(28, 14), (30, 5), (37, 6), (43, 13), (38, 18)], (30, 18), r("7c1c2c c83c44 f8a49c"), 7)
    aleta(l, [(41, 21), (50, 10), (53, 16), (51, 22), (54, 29), (46, 28)], (41, 22), r("7c1c2c c83c44 f8a49c"), 7)
    tubo(l, [(13, 21, 5), (24, 20, 9), (36, 21, 7), (43, 22, 3)], P, lambda u, v, s, t: S[2] if ruido(s, v * 8, 4, 6) > 0.6 else P[1] if int(s + abs(v) * 3) % 5 == 0 and u > 0.4 else None)
    ojo(l, 14, 17, 4)
    for y, fila in enumerate(("1111111", "1001001", "1111111", "1001001", "1111111", "0001000", "0001000")):
        for x, c in enumerate(fila):
            if c == "1":
                l.rect(27 + x * 2, 35 + y * 2, 2, 2, "a01830")
    cara(l, 13, 36, 5, "f09c8c")
    l = contornear(l, X)
    destellos(l, "fcb8a8")
    return recortar(l)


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
    def nieve(u, v, s, t):
        if u < 0.13:
            return None
        q = ruido(s, v * 7, 31, 5)
        return "4c8454" if q > 0.66 else "7cb47c" if q > 0.56 else "a4ccac" if q > 0.52 else None
    return koi_arriba(92, 64, [(13, 40, 6), (22, 36, 9), (36, 29, 10.4), (50, 28, 8.6), (62, 34, 5.6), (71, 38, 3)], r("6c8ca4 c8dce8 ecf6fc ffffff ffffff"), nieve, r("94bcd0 d4e8f4 ffffff"), ("7cc0dc", 0.9), copos=True)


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
    l = Lienzo(100, 84)
    M = r("14485c 2478a0 4cacc4 a4e4e4 f4fffc")
    # la ola que domó: queda detrás de él
    forma(l, [(6, 74), (20, 66), (40, 70), (58, 72), (74, 62), (80, 50), (76, 44), (70, 47), (73, 38), (82, 35), (90, 43), (92, 58), (88, 72), (76, 78), (12, 78)], M[:4])
    for x, y, k in ((72, 46, 3), (77, 38, 3.4), (84, 36, 3), (68, 50, 2), (90, 43, 2.4)):
        l.disco(x, y, k, M[4])
    for d in (0, 5, 10):
        l.linea([(86 - d, 46 + d), (86 - d, 58 + d * 0.6), (76 - d, 69 + d * 0.3)], M[3])
    # la cola, arriba, como la de los peces dragón de los tejados
    C = r("94201c d84838 fcb454")
    aleta(l, [(54, 27), (41, 23), (34, 12), (42, 13), (43, 3), (52, 11), (59, 1), (63, 11), (74, 5), (72, 15), (80, 18), (68, 25), (62, 29)], (58, 28), C, 9, ("ffdc6e", 0.84))
    aleta(l, [(62, 30), (72, 28), (70, 34), (80, 38), (72, 42), (78, 50), (68, 51), (68, 60), (56, 60)], (54, 44), C, 9, ("ffdc6e", 0.86))

    def cota(u, v, s, t):
        if v < -0.56 and u > 0.16:
            return "fff4c0" if int(s) % 4 else "e0a834"
        if u < 0.2:
            return None
        if 0.5 < u < 0.545 or 0.24 < u < 0.28:
            return "b82c34"
        a, b = (s + int((v + 1) * 4) % 2 * 2.5) % 5, (v + 1) * 4 % 1
        return "94601c" if a < 1.2 or b < 0.2 else "fff0a8" if a > 3.6 and v > 0 else None
    tubo(l, [(17, 53, 10), (30, 57, 13), (46, 56, 13), (59, 45, 10.5), (62, 33, 7), (58, 24, 4)], r("7c4c14 c88c28 e8b03c f8d468 fff0a8"), cota)
    # cara
    elipse(l, 9, 57, 5.4, 4.4, r("7c4c14 e8b03c f8d468 fff0a8"))
    l.linea([(5, 60), (11, 62), (17, 60)], "7c1c2c", 2)
    l.rect(7, 55, 2, 2, "7c4c14")
    for pts in (((8, 60, 1.3), (1 + 2, 66, 1.2), (6, 73, 0.7)), ((15, 62, 1.3), (14, 69, 1.2), (19, 75, 0.7))):
        tubo(l, pts, r("94201c e85c44 fcb454"), borde=False)
    l.linea([(12, 47), (19, 45)], "94201c", 2)
    ojo(l, 14, 49, 5)
    l.linea([(25, 47), (27, 53), (25, 62)], "94601c", 2)
    aleta(l, [(31, 59), (45, 60), (50, 67), (42, 66), (43, 73), (34, 69)], (30, 58), C, 7, ("ffdc6e", 0.82))
    forma(l, [(9, 45), (6, 32), (13, 38), (18, 28), (23, 38), (31, 33), (28, 46)], ORO)
    l.rect(9, 43, 19, 3, "b82c34")
    for x in (13, 18, 23):
        l.rect(x, 44, 2, 1, "ffdc6e")
    l.disco(18, 38, 1.8, "3cc498")
    for x, y in ((6, 32), (18, 27), (31, 33)):
        l.disco(x, y, 1.4, "fff8d8")
    l = contornear(l, X)
    destellos(l, "ffec9c")
    return recortar(l)


@m("flores_camino", "Flowers-on-the-path fish", 5, (45, 85), 0.82, "tranquilo", "“The flowers are open along the path. Take your time coming home.” ♥", estacion="primavera")
def _():
    C = (("f484a8", "fff0a0"), ("ffffff", "fcc84c"), ("fcb45c", "fff4c0"), ("c49cec", "fff0a0"), ("fc8c7c", "fff4b0"))
    l = Lienzo(100, 74)
    P = [(13, 25, 7), (25, 21, 8.4), (37, 30, 8.6), (44, 46, 8.4), (58, 55, 8), (72, 46, 7), (75, 31, 5.4), (84, 21, 3)]
    K = curva(P, 20)
    A = r("e87c9c f8b4c4 fff0f0")
    # la aleta del lomo lo acompaña en toda la curva, como los pétalos a la orilla
    n = len(K)
    for s, alto, a, b in ((1, 7.4, 0.17, 0.95), (-1, 5, 0.3, 0.95)):
        ori, fin = [], []
        for i in range(int(a * n), int(b * n), 5):
            d = K[min(i + 1, n - 1)][:2] - K[i - 1][:2]
            d = d / math.hypot(*d)
            k = K[i][2] * 0.7
            h = K[i][2] + alto * (0.6 if i // 5 % 2 else 1)
            ori.append((K[i][0] + d[1] * s * k, K[i][1] - d[0] * s * k))
            fin.append((K[i][0] + d[1] * s * h, K[i][1] - d[0] * s * h))
        for i in range(len(ori) - 1):
            aleta(l, [ori[i], fin[i], fin[i + 1], ori[i + 1]], ((ori[i][0] + ori[i + 1][0]) / 2, (ori[i][1] + ori[i + 1][1]) / 2), A, 5)
    aleta(l, [(82, 24), (80, 12), (87, 3), (89, 11), (97, 8), (94, 17), (98, 25), (89, 27)], (82, 23), A, 9, ("fce48c", 0.86))

    def senda(u, v, s, t):
        q = v + 0.16 * math.sin(s * 0.34)
        if u > 0.13 and abs(q) < 0.27:
            return "f4e4b8" if int(s) % 5 else "d4b480"
        if u > 0.13 and abs(q) < 0.38:
            return "4c8c3c"
    tubo(l, P, r("3c6c34 64a04c 84bc5c acd87c d8f4ac"), senda)
    for i in range(13):
        k = K[int((0.2 + i * 0.06) * n)]
        d = K[min(int((0.2 + i * 0.06) * n) + 1, n - 1)][:2] - k[:2]
        d = d / math.hypot(*d)
        s = 1 if i % 2 else -1
        x, y = round(k[0] + d[1] * s * k[2] * 0.8), round(k[1] - d[0] * s * k[2] * 0.8)
        c, q = C[i % 5]
        for a, b in ((-2, 0), (1, 0), (0, -2), (0, 1)):
            l.rect(x + a, y + b, 2, 2, c)
        l.punto(x + 1, y + 2, mezcla(c, X, 0.3))
        l.punto(x + 2, y + 1, mezcla(c, X, 0.3))
        l.rect(x, y, 2, 2, q)
    aleta(l, [(25, 27), (31, 33), (31, 42), (25, 38), (20, 41), (20, 31)], (25, 26), A, 7, ("fce48c", 0.84))
    ojo(l, 10, 21, 5)
    l.rect(13, 27, 4, 2, "f8a0a0")
    l.linea([(6, 27), (9, 28)], "3c6c34")
    for i, (x, y) in enumerate(((9, 16), (15, 13), (21, 11), (27, 13))):
        c, k = C[i]
        elipse(l, x, y, 3.8, 3.5, (mezcla(c, X, 0.35), mezcla(c, X, 0.12), c, mezcla(c, "ffffff", 0.5)))
        l.disco(x, y, 1, k)
    l = contornear(l, X)
    for i, (x, y) in enumerate(((56, 24), (62, 34), (16, 52), (26, 60), (90, 50), (52, 12))):
        c = C[i % 5][0] if i % 5 != 1 else "f8b4c4"
        l.rect(x, y, 3, 2, c)
        l.punto(x + 1, y - 1, mezcla(c, "ffffff", 0.5))
    return recortar(l)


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
    l = Lienzo(100, 84)
    V = r("3c7028 74a83c b4dc74")
    N = ("ffe07c", 0.9)
    # la falda: tres capas que caen desde la cintura
    aleta(l, [(43, 36), (62, 32), (80, 38), (90, 50), (88, 56), (93, 63), (85, 65), (85, 73), (76, 70), (70, 78), (63, 72), (54, 78), (50, 70), (41, 72), (42, 62), (36, 56)], (44, 36), r("3c7028 5c9034 84b848"), 11, N)
    aleta(l, [(43, 36), (58, 36), (72, 43), (80, 53), (73, 56), (72, 64), (64, 62), (57, 67), (52, 61), (44, 63), (40, 52)], (44, 36), V, 11, N)
    aleta(l, [(43, 35), (54, 37), (63, 45), (65, 52), (58, 52), (54, 56), (49, 51), (43, 52)], (44, 36), r("a8d068 dcf0a4 fcffe8"), 11, ("f0c850", 0.88))
    for x, y in ((66, 48), (78, 60), (60, 70), (50, 66), (72, 50), (84, 54)):
        flor5(l, x, y, "fffcf0", "fcc84c")
    # cuerpo de seda con faja dorada
    def seda(u, v, s, t):
        if u > 0.84:
            return "f0c040" if int(s) % 3 else "b9781e"
        if 0.24 < u < 0.36:
            return "fffcee" if v > -0.5 else "f0c850"
        return "3c7028" if u > 0.36 and math.sin(s * 0.9 + v * 5) < -0.86 else None
    tubo(l, [(19, 27, 9), (29, 29, 10), (39, 33, 8), (45, 38, 5)], r("3c6c28 6ca03c 98c854 c4e884 ecfcc4"), seda)
    # mangas largas
    aleta(l, [(31, 32), (37, 40), (34, 52), (30, 61), (26, 56), (20, 60), (21, 50), (17, 46), (25, 38)], (32, 31), r("5c9434 a4d058 ecfcc4"), 8, ("ffe07c", 0.86))
    aleta(l, [(33, 24), (42, 15), (54, 12), (51, 18), (58, 21), (49, 25), (50, 30), (40, 30)], (32, 27), r("5c9434 a4d058 ecfcc4"), 8, ("ffe07c", 0.86))
    # cara empolvada
    elipse(l, 16, 27, 9.4, 9, r("b8b08c f0ecd4 fffcf0 ffffff"))
    ojo(l, 11, 23, 5)
    l.linea([(10, 21), (14, 20)], "3c6c28")
    l.rect(15, 29, 4, 2, "f8a8a4")
    l.rect(7, 30, 3, 2, "d83c50")
    l.punto(14, 18, "d83c50")
    # corona de hojas de té
    for g, L in ((-158, 13), (-128, 16), (-96, 18), (-64, 16), (-34, 13)):
        hoja(l, 20, 18, g, L, 7, r("2c5c24 64a038 b4e068"))
    elipse(l, 20, 18, 7, 3.6, ORO)
    l.disco(20, 18, 1.8, "e8505c")
    for x in (25, 28):
        l.linea([(x, 20), (x, 26 + (x - 25))], "f0c040")
        l.disco(x, 28 + (x - 25), 1, "e8505c")
    l = contornear(l, X)
    destellos(l, "f4fca4")
    return recortar(l)


@m("betta_niebla", "Spirit of the green mist", 5, (12, 22), 0.82, "nervioso", "At dawn the lake breathes out, and this is its breath", hora="amanecer")
def _():
    l = Lienzo(104, 78)
    B = r("4c9c7c 84cca4 b4e8c4 dcfce0 ffffff")

    def rizo(x, y, x1, y1, k, giro, g0, r0=3.4, tono=B):
        """Un hilo de vapor que termina enroscado."""
        pts = [(x, y, r0), ((x + x1) / 2, (y + y1) / 2 - giro * 3, r0 + 0.4)]
        for i in range(7):
            g = math.radians(g0 + giro * i * 62)
            q = k * (1 - i * 0.125)
            pts.append((x1 + math.cos(g) * q, y1 + math.sin(g) * q, max(1, r0 - i * 0.38)))
        tubo(l, pts, tono)
    S = r("5ca88c 74bc98 98d4b0 c0ecc8 ecfcec")
    rizo(42, 40, 74, 40, 7, -1, 90, 3, S)
    rizo(38, 36, 67, 18, 9.5, 1, 120, 3.6)
    rizo(38, 42, 65, 60, 9.5, -1, -120, 3.6)
    rizo(27, 32, 42, 13, 7, 1, 130, 3, S)
    rizo(27, 46, 42, 65, 7, -1, -130, 3, S)
    tubo(l, [(13, 39, 7.4), (25, 39, 9.6), (38, 39, 7), (50, 39, 3)], B, lambda u, v, s, t: "ffffff" if 0.34 < u and math.sin(s * 0.5 + v * 3) > 0.84 else None)
    aleta(l, [(24, 42), (35, 44), (38, 52), (30, 50), (27, 54)], (24, 42), r("74c09c b4e8c4 f4fff4"), 7)
    ojo(l, 11, 34, 6)
    l.rect(15, 42, 4, 2, "a4ecb0")
    l.linea([(6, 42), (8, 43)], B[0])
    hoja(l, 19, 30, -118, 11, 6, r("3c8c4c 7cc464 d4fc94"))
    hoja(l, 20, 30, -66, 9, 5, r("3c8c4c 7cc464 d4fc94"))
    l = contornear(l, "245c50")
    # gotitas de rocío sueltas
    for i, (x, y) in enumerate(((84, 20), (87, 32), (84, 58), (56, 6), (54, 74), (30, 10), (24, 66), (66, 30), (68, 52), (4, 22))):
        l.estrella(x, y, "a4e4c0", "ffffff") if i % 3 == 0 else l.rect(x, y, 2, 2, "d4fce0")
    return recortar(l)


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
    O = r("7c4c1c c88c34 f0c864 fff4c0")

    def pua(l, x, y, g, L):
        g = math.radians(g)
        tubo(l, [(x, y, 1.8), (x + math.cos(g) * L * 0.6, y + math.sin(g) * L * 0.7, 1.7), (x + math.cos(g) * L * 0.86 + 3, y + math.sin(g) * L, 1)], O[1:], lambda u, v, s, t: "84b83c" if u > 0.84 else "3c5a24" if 0.44 < u < 0.54 else None, borde=False)

    def puas(l, F):
        for i in range(10):
            pua(l, F.px(0.3 + i * 0.05), F.cy - 3, -152 + i * 13, 31 - abs(i - 5))

    def abanico(l, F):
        # las aletas del pecho, abiertas como un batidor
        x, y = F.px(0.36), F.cy + 4
        G = [math.radians(a) for a in (28, 50, 72, 94, 116)]
        pts = [(x - 2, y)]
        for i, g in enumerate(G):
            pts.append((x + math.cos(g) * 21, y + math.sin(g) * 21))
            if i < 4:
                h = (g + G[i + 1]) / 2
                pts.append((x + math.cos(h) * 15, y + math.sin(h) * 15))
        aleta(l, pts, (x, y), r("a87424 e4b450 fce8a4"), 9, ("84b83c", 0.88))
        for g in G:
            l.linea([(x, y), (x + math.cos(g) * 20, y + math.sin(g) * 20)], "94601c")
    return pez(54, 23, "jorobado", r("dca43c ecbc54 fcd878 fff0b4 fffae0"), r("94601c e0a840 fff0a8"), ("abanico", 0.42, 1.6), None, (0.66, 0.82, 0.34), 0, 0, junta(barras("3c6c2c", (0.3, 0.44, 0.58, 0.72, 0.86), 0.034, "64983c", 0.012), barras("fffce8", (0.37, 0.51, 0.65, 0.79), 0.012)), detras=puas, delante=abanico, orla=("84b83c", 0.86), ojo="d8f474", tam_ojo=3, aire=18, brillos="fff0a0")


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
