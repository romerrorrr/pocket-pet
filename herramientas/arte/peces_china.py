"""Los 30 peces de la tanda china (semanas 35 a 44). Se suman a los de peces_2027.py.

Uso: python3 herramientas/arte/peces_china.py [id ...]
"""

import math
import sys

from formas import Lienzo, elipse, tubo
from lib import ASSETS
from peces_2027 import P, flor5, nuevo, r, sobre_cuerpo
from pez import X, aleta, barras, cabeza, camaron, destellos, junta, linea, manchas, mezcla, motas, pez, raya, recortar

VIEJOS = set(P)


def en(F, t, v):
    return int(F.px(t)), int(F.top(t) + (F.bot(t) - F.top(t)) * v)


# ---------------------------------------------------------------- 35. Taller de qipao
@nuevo("betta_qipao")
def _():
    def seda(t, v, x, y):
        if t > 0.24:
            a, b = (x + (int(y) // 5 % 2) * 4) % 8, int(y) % 5
            if (a, b) in ((2, 1), (1, 2), (3, 2), (2, 3)):
                return "ffc850"
            if (a, b) == (2, 2):
                return "fff4c0"

    def cierre(l, F):
        for i in range(8):
            x, y = en(F, 0.25 + i * 0.015, 0.12 + i * 0.1)
            l.punto(x, y, "ffd860")
            if i in (1, 4, 7):
                l.rect(x - 1, y, 4, 1, "ffe89c")
    return pez(42, 18, "huso", r("8c1428 b82038 d43448 ec5c60 f88c80"), r("a01c34 d43c4c f8707c"), ("velo", 0.52, 2), (0.28, 0.78, 0.7, "vela"), (0.5, 0.86, 0.6, "velo"), 0.45, 0.18, seda, ojo="fff0a8", orla=("ffd860", 0.84), delante=sobre_cuerpo(cierre), brillos="ffe89c")


@nuevo("boton_nudo")
def _():
    def nudos(l, F):
        for t in (0.42, 0.6, 0.78):
            x, y = en(F, t, 0.45)
            l.rect(x - 2, y - 1, 5, 1, "ffd860")
            l.rect(x - 2, y + 1, 5, 1, "ffd860")
            l.rect(x - 2, y, 1, 1, "ffd860")
            l.rect(x + 2, y, 1, 1, "ffd860")
            l.punto(x, y, "fff8d8")
    return pez(33, 12, "cory", r("1c5c58 2f8478 54ac98 a0dcc0"), r("1c5c58 3c9484 7cc8b0"), ("suave", 0.24, 1), (0.34, 0.6, 0.4, "alta"), (0.64, 0.8, 0.2), 0.2, 0.15, delante=sobre_cuerpo(nudos))


@nuevo("guppy_seda")
def _():
    def abanico(d, a, x, y):
        if d > 0.86:
            return "fff0d0"
        if 0.5 < d < 0.62:
            return "e0588c"
    return pez(25, 9, "huso", r("6ca8b8 98ccd4 c8ecec f8fff8"), r("d8809c f4a8bc ffd8e0"), ("abanico", 0.75, 2.5), (0.42, 0.66, 0.6, "punta"), (0.62, 0.78, 0.25), 0.2, 0.14, marca_aleta=abanico, raya_cola=12)


# ---------------------------------------------------------------- 36. Jardines de Suzhou
@nuevo("koi_jardin")
def _():
    def patio(t, v, x, y):
        # celosía de ventana sobre blanco, como un muro de jardín
        if t > 0.28 and 0.14 < v < 0.8:
            a, b = x % 9, int(y + 40) % 6
            if a == 0 or b == 0 or (a == 4 and b < 3) or (b == 3 and a > 4):
                return "3c4454"
    return pez(56, 21, "carpa", r("3c4454 e8e8e0 f8f8f0 ffffff ffffff"), r("8c94a0 ccd4d8 f8fcfc"), ("suave", 0.27, 0.95), (0.34, 0.7, 0.3, "baja"), (0.68, 0.84, 0.2), 0.22, 0.17, junta(patio, cabeza("e05c3c", 0.17, 0.6, "f08860")), bigotes=2, brillos="a8dcc8")


@nuevo("disco_luna")
def _():
    def puerta(t, v, x, y):
        a, b = (t - 0.56) * 1.0, (v - 0.5) * 0.9
        d = math.hypot(a, b)
        if d < 0.24:
            return "2f7c6c" if b > 0.1 and (x + int(y)) % 3 else "a8e0d0" if b < 0 else "58ac90"
        if d < 0.29:
            return "3c4048"
    return pez(38, 32, "disco", r("c8ccc8 e4e8e0 f4f4ec ffffff e4e8e0"), r("4c545c 7c848c acb4b8"), ("redonda", 0.18, 0.6), (0.2, 0.86, 0.16, "vela"), (0.3, 0.86, 0.15, "larga"), 0.12, 0.13, puerta)


@nuevo("taihu")
def _():
    return pez(36, 7, "aguja", r("b8ccd4 dceaec f8ffff ffffff"), r("9cb4c0 c8dce4 f0fcff"), ("horquilla", 0.2, 1.4), (0.62, 0.78, 0.5, "triangulo"), (0.68, 0.84, 0.35), 0.2, 0.1, linea("9cd4e4", 0.3, 0.5, 0.2), ojo="3c4c60", branquia=False)


# ---------------------------------------------------------------- 37. Medio Otoño
@nuevo("dorado_change")
def _():
    def luna(l, F):
        x, y = en(F, 0.55, 0.42)
        l.disco(x, y, 5, "f0c84c")
        l.disco(x, y, 4, "fff0b0")
        for a, b in ((-1, -1), (1, 1), (2, -1), (0, 2)):
            l.punto(x + a, y + b, "f0d078")

    def cintas(l, F):
        for s, c in ((-1, "f8a8c4"), (1, "a8c8f4")):
            tubo(l, [(F.px(0.6), F.cy + s * F.H * 0.3, 1.4), (F.px(1), F.cy + s * F.H * 0.95, 1.8), (F.px(1.35), F.cy + s * F.H * 0.7, 1.4), (F.px(1.6), F.cy + s * F.H * 1.05, 0.8)], (mezcla(c, X, 0.4), c, mezcla(c, "ffffff", 0.5)), borde=False)
    return pez(40, 26, "globo", r("b8c4e8 d8e0f8 f0f4ff ffffff fff8e8"), r("8ca4dc b8ccf4 eaf2ff"), ("velo", 0.62, 1.5), (0.3, 0.72, 0.42, "cresta"), (0.58, 0.82, 0.3, "velo"), 0.32, 0.18, detras=cintas, delante=sobre_cuerpo(luna), orla=("ffe08c", 0.86), brillos="fff0b0")


@nuevo("conejo_jade")
def _():
    def orejas(l, F):
        x = F.px(0.16)
        for d, k in ((0, 5), (5, 9)):
            tubo(l, [(x + d, F.top(0.16) + 3, 2), (x + d + k * 0.5, F.top(0.16) - 6, 2.6), (x + d + k, F.top(0.16) - 13, 1.2)], r("a8b0c8 e0e6f4 ffffff ffffff"), lambda u, v, s, t: "f8b0c4" if abs(v) < 0.35 and 0.2 < u < 0.85 else None)
    return pez(34, 20, "redondo", r("d0d8ec eef2fc ffffff ffffff"), r("6cc4a0 a0e0c4 d8fff0"), ("redonda", 0.2, 0.5), (0.5, 0.74, 0.16, "baja"), (0.62, 0.8, 0.18), 0.14, 0.17, motas("a8e8c8", 6, 0.4), ojo="f46c84", detras=orejas)


@nuevo("pomelo")
def _():
    def piel(t, v, x, y):
        if t > 0.24 and (x * 5 + int(y) * 3) % 11 == 0:
            return "b8bc3c"

    def hoja(l, F):
        aleta(l, [(F.px(0.42), F.top(0.42) + 1), (F.px(0.5), F.top(0.5) - 6), (F.px(0.78), F.top(0.6) - 7), (F.px(0.66), F.top(0.6) + 1)], (F.px(0.42), F.top(0.42)), r("2f6c3c 58a04c 9cd06c"), 6)
    return pez(29, 24, "globo", r("c8cc4c dce068 ecf08c f8f8b8"), r("6c9c40 9cc454 ccdc7c"), ("redonda", 0.2, 0.5), None, (0.6, 0.78, 0.14), 0.1, 0.16, piel, detras=hoja)


# ---------------------------------------------------------------- 38. Xi'an y los guerreros de terracota
@nuevo("guerrero")
def _():
    def placas(t, v, x, y):
        if t > 0.27 and v < 0.84:
            a, b = x % 5, int(y + 40) % 5
            if a == 0 or b == 0:
                return "6c4430"
            if (a, b) in ((2, 2), (3, 2)):
                return "d8604c"
            return "c49470" if v < 0.4 else "ac7c5c"

    def mono(l, F):
        x, y = F.px(0.14), F.top(0.14)
        elipse(l, x + 1, y - 2, 4.4, 4, r("4c3024 7c543c a07454 c49470"))
        l.linea([(x - 3, y + 1), (x + 6, y - 1)], "d8503c", 2)
        l.linea([(x + 6, y - 1), (x + 11, y + 1)], "d8503c", 1)
    return pez(50, 20, "torpedo", r("a87454 c4906c d8ac88 ecccac"), r("7c4c34 a87454 cc9c78"), ("suave", 0.24, 1), (0.36, 0.74, 0.34, "cresta"), (0.66, 0.82, 0.22), 0.2, 0.15, placas, ojo="fff0d0", detras=mono, brillos="ffdcb0")


@nuevo("biangbiang")
def _():
    l = Lienzo(86, 44)
    F = r("a87038 e8c484 fce8b8 fffae0")
    pts = [(12, 16), (24, 12), (36, 22), (48, 30), (60, 22), (70, 14), (78, 20)]
    tubo(l, [(x, y, 5 - abs(i - 2) * 0.55) for i, (x, y) in enumerate(pts)], F, lambda u, v, s, t: "d84c30" if (int(s) % 13 in (0, 1, 2) and abs(v + 0.1) < 0.45 and u > 0.16) else "5ca048" if int(s) % 13 == 7 and abs(v) < 0.5 and u > 0.16 else "e0b46c" if abs(v) > 0.74 else None)
    aleta(l, [(26, 9), (34, 4), (46, 14), (50, 24), (40, 21)], (32, 16), r("c89048 ecc888 fff0c8"), 9)
    aleta(l, [(74, 15), (84, 8), (82, 18), (85, 28), (74, 22)], (74, 18), r("c89048 ecc888 fff0c8"), 7)
    l.rect(13, 13, 3, 3, "fff4d0")
    l.rect(13, 13, 2, 2, "1b1322")
    l.punto(13, 13, "ffffff")
    l.linea([(8, 19), (11, 20)], "a87038")
    l.contorno(X)
    return recortar(l)


@nuevo("granada")
def _():
    def granos(t, v, x, y):
        a = math.hypot((t - 0.6) * 1.2, v - 0.52)
        if a < 0.27:
            return ("c82850", "f0587c", "ffa8b8")[(x + int(y) * 2) % 3]
        if a < 0.34:
            return "fff0d8"

    def corona_(l, F):
        x, y = F.px(0.55), F.top(0.55)
        aleta(l, [(x - 3, y + 2), (x - 5, y - 5), (x - 1, y - 2), (x + 1, y - 7), (x + 3, y - 2), (x + 7, y - 5), (x + 5, y + 2)], (x, y + 2), r("a82030 d03c44 f07060"), 6)
    return pez(27, 21, "redondo", r("a82030 cc3440 e45450 f48c74"), r("8c1c2c d03c44 f88470"), ("horquilla", 0.22, 0.6), None, (0.62, 0.8, 0.16), 0.12, 0.16, granos, detras=corona_)


# ---------------------------------------------------------------- 39. Una noche en Chang'an
@nuevo("koi_sancai")
def _():
    def vidriado(t, v, x, y):
        # Los tres colores del sancai, chorreados de arriba hacia abajo
        if t < 0.12:
            return None
        k = int(x // 4)
        cae = 0.3 + 0.45 * ((k * 37 % 10) / 10)
        c = ("e09828", "3c8c54", "fff0c8", "c46c1c", "58ac68")[(k * 3 + k // 3) % 5]
        if v < cae:
            return mezcla(c, "ffffff", 0.35) if v < 0.16 else c
        if v < cae + 0.08:
            return mezcla(c, "3c2410", 0.3)
    return pez(58, 22, "carpa", r("e8c070 f4dca0 fcecc4 fff8e0"), r("2f7c4c 5cac64 a8d88c"), ("velo", 0.3, 1.15), (0.32, 0.7, 0.36, "alta"), (0.66, 0.84, 0.24), 0.26, 0.18, vidriado, orla=("f0b43c", 0.84), bigotes=2, brillos="ffe08c")


@nuevo("pipa")
def _():
    l = Lienzo(78, 42)
    M = r("4c2414 8c4c24 bc7838 e0a45c f4d094")
    aleta(l, [(58, 17), (70, 9), (72, 18), (71, 29), (58, 22)], (58, 20), r("8c2c24 cc4c38 f49070"), 8, ("ffd860", 0.82))
    tubo(l, [(12, 20, 5), (22, 20, 11), (34, 20, 9), (46, 19, 4), (60, 19, 3)], M, lambda u, v, s, t: M[1] if abs(v) > 0.86 else None)
    aleta(l, [(24, 30), (30, 38), (38, 36), (36, 28)], (28, 28), r("8c2c24 cc4c38 f49070"), 7)
    aleta(l, [(26, 10), (34, 3), (42, 8), (40, 14)], (30, 12), r("8c2c24 cc4c38 f49070"), 7)
    for i, y in enumerate((17, 19, 21, 23)):
        l.linea([(23, y), (58, 18 + i * 0.6)], "fff0c8")
    for x in range(38, 56, 4):
        l.rect(x, 16, 1, 7, "5c3018")
    l.rect(22, 14, 2, 12, "4c2414")
    l.rect(12, 16, 3, 3, "fff4d0")
    l.rect(12, 16, 2, 2, "1b1322")
    l.punto(12, 16, "ffffff")
    l.linea([(8, 22), (11, 23)], "4c2414")
    l.contorno(X)
    return recortar(l)


@nuevo("dama_tang")
def _():
    def cara_(t, v, x, y):
        if t < 0.27:
            if v < 0.26:
                return "2c2030"
            if abs(t - 0.2) < 0.035 and abs(v - 0.68) < 0.12:
                return "f08c98"
        elif t > 0.3 and (x + int(y) * 2) % 6 == 0:
            return "f8d078"

    def pelo(l, F):
        elipse(l, F.px(0.2), F.top(0.2) - 2, 6, 5, r("140c1c 2c2030 4c3850 7c6480"))
        flor5(l, F.px(0.2) + 4, F.top(0.2) - 3, "f0607c", s="f898a8")
    return pez(33, 20, "globo", r("fce8d8 fff4e8 fff8f0 ffffff"), r("d86c4c f49c70 ffd0a0"), ("velo", 0.45, 1.2), (0.42, 0.74, 0.24, "baja"), (0.6, 0.82, 0.24, "velo"), 0.24, 0.17, cara_, detras=pelo)


# ---------------------------------------------------------------- 40. Peonías de Luoyang
@nuevo("diosa_luo")
def _():
    def agua(t, v, x, y):
        q = math.sin(x * 0.35 + math.sin(y * 0.6) * 1.4)
        if t > 0.24 and q > 0.82:
            return "e4fff8"
        if t > 0.24 and q < -0.86:
            return "4c94b4"

    def cintas(l, F):
        for s, c in ((-1, "f4a0bc"), (1, "f8d48c")):
            tubo(l, [(F.px(0.4), F.cy + s * F.H * 0.35, 1.2), (F.px(0.75), F.cy + s * F.H * 1.25, 1.9), (F.px(1.1), F.cy + s * F.H * 0.85, 1.6), (F.px(1.45), F.cy + s * F.H * 1.35, 0.8)], (mezcla(c, X, 0.4), c, mezcla(c, "ffffff", 0.5)), borde=False)
    return pez(56, 16, "torpedo", r("4c94b4 74bcd0 a8e0e4 dcf8f0 ffffff"), r("5ca8c4 98d8e4 dcfcfc"), ("velo", 0.42, 2), (0.26, 0.76, 0.6, "hilo"), (0.56, 0.84, 0.4, "velo"), 0.4, 0.17, agua, ojo="ffe48c", orla=("ffffff", 0.82), detras=cintas, brillos="c8fff4")


@nuevo("oranda_tinta")
def _():
    def gorro(l, F):
        for a, b, k in ((0.1, -0.02, 4), (0.2, -0.1, 4.6), (0.05, 0.16, 3.2), (0.27, 0.02, 3.6)):
            x, y = F.px(a), F.top(0.16) + F.H * (b + 0.12)
            elipse(l, x, y, k, k * 0.9, r("7c1c4c c04078 ec78a4 fcb8cc ffe8f0"))
    return pez(37, 25, "globo", r("241c34 3c3050 584870 80709c c8b8d8"), r("2c2040 4c3c64 7c6c98"), ("velo", 0.55, 1.4), (0.3, 0.7, 0.36, "alta"), (0.6, 0.82, 0.26, "velo"), 0.28, 0.17, escamas=0.35, orla=("ec78a4", 0.86), delante=gorro)


@nuevo("camaron_banquete")
def _():
    return camaron(36, r("8c3018 d86038 f49460 ffc898 fff0d8"), ("fff0d8", "e87850"))


# ---------------------------------------------------------------- 41. Fuegos artificiales de Liuyang
@nuevo("guppy_fuego")
def _():
    def estallido(d, a, x, y):
        k = int((a + 3.2) * 6)
        if d > 0.88:
            return ("ffd860", "ff7c9c", "7ce8f8")[k % 3]
        if k % 2 and d > 0.3:
            return ("f0b030", "e8487c", "38b4e0")[k // 2 % 3]
        return "241c5c" if d > 0.3 else "3c3080"
    return pez(29, 11, "huso", r("241c5c 3c3488 6058b4 a098e0"), r("241c5c 3c3488 6c64c4"), ("abanico", 0.85, 2.9), (0.36, 0.68, 0.85, "vela"), (0.6, 0.78, 0.3), 0.24, 0.15, motas("ffe08c", 5), ojo="fff0a8", marca_aleta=estallido, brillos="ffe08c", raya_cola=12)


@nuevo("tetra_chispa")
def _():
    def chispa(l, F):
        x, y = int(F.px(1.28)), int(F.cy)
        for i in range(8):
            t = i * math.pi / 4
            k = 5 if i % 2 == 0 else 3
            l.linea([(x, y), (x + math.cos(t) * k, y + math.sin(t) * k)], "ffc840")
            l.punto(x + math.cos(t) * k, y + math.sin(t) * k, "fff8d0")
        l.rect(x - 1, y - 1, 3, 3, "ffffff")
    return pez(23, 9, "huso", r("5c6474 8c94a4 bcc4d0 e8ecf4"), r("8c5c1c d8982c ffd05c"), ("punta", 0.18, 0.5), (0.4, 0.64, 0.45, "triangulo"), (0.6, 0.78, 0.3), 0.18, 0.14, linea("ffd05c", 0.36, 0.56, 0.24), delante=chispa)


@nuevo("cohete")
def _():
    def papel(t, v, x, y):
        if t < 0.2:
            return None
        q = (x + int(y)) % 8
        return "ffd860" if q in (0, 1) else "fff0dc" if t > 0.88 else None
    def mecha(l, F):
        tubo(l, [(F.px(0.98), F.cy, 1), (F.px(1.2), F.cy - 4, 1), (F.px(1.42), F.cy + 2, 1)], r("8c7c6c c8b8a0 f0e4cc"), borde=False)
        l.disco(F.px(1.44), F.cy + 2, 2, "ffb030")
        l.punto(int(F.px(1.44)), int(F.cy + 2), "fff8d0")
    return pez(38, 12, "aguja", r("8c1c24 c03038 e05048 f88868"), r("a87010 e8a82c ffdc70"), ("lira", 0.18, 1.3), (0.6, 0.86, 0.45, "triangulo"), (0.62, 0.86, 0.4), 0.18, 0.12, papel, detras=mecha)


# ---------------------------------------------------------------- 42. El bazar de Urumqi
@nuevo("pez_atlas")
def _():
    C = ("f0b41c", "e03c68", "2c9c94", "fff4dc", "6c3ca0")

    def atlas(t, v, x, y):
        if t > 0.22:
            q = (x + 60) % 11
            s = abs(q - 5) * 1.3 + (x * 7 % 3) * 0.6
            return C[int((y + 40 + s + (x + 60) // 11 * 4) % 15 // 3)]
    return pez(46, 24, "disco", r("e8a820 f4c038 fcd860 ffeca0"), r("a02c58 e03c68 f88ca0"), ("doble", 0.26, 0.9), (0.24, 0.82, 0.3, "vela"), (0.5, 0.84, 0.24, "larga"), 0.24, 0.16, atlas, orla=("2c9c94", 0.8), brillos="ffe08c")


@nuevo("raya_nan")
def _():
    def pan(a, b):
        d = math.hypot(a, b)
        if d > 0.78:
            return "e8b468" if int(math.atan2(b, a) * 9) % 2 else "f8d490"
        if 0.6 < d < 0.72:
            return "b87434"
        if d < 0.6:
            n = int(a * 14 + 40) * 7 + int(b * 14 + 40) * 11
            if n % 9 == 0:
                return "fff4d8"
            if abs(math.sin(math.atan2(b, a) * 4)) < 0.2 and d > 0.2:
                return "b87434"
    return raya(38, r("8c5020 c88440 e0a45c f0c080 fce0ac"), pan, cola="a86830")


@nuevo("pasa")
def _():
    def arruga(t, v, x, y):
        if t > 0.26 and abs(math.sin(x * 0.9 + v * 5)) < 0.3:
            return "5c3424"
    return pez(24, 12, "redondo", r("6c402c 8c5838 a87848 d0a870"), r("5c7c34 88a848 bcd06c"), ("horquilla", 0.24, 0.8), (0.42, 0.66, 0.3, "triangulo"), (0.6, 0.78, 0.22), 0.16, 0.15, arruga)


# ---------------------------------------------------------------- 43. Nieve en el Tianshan
@nuevo("betta_loto_nieve")
def _():
    def petalo(d, a, x, y):
        if d > 0.86:
            return "a8dcc8"
        if int((a + 3.2) * 5) % 2 and d > 0.4:
            return "ffffff"
    return pez(42, 17, "huso", r("7c6cac a898cc d4ccec f4f0ff ffffff"), r("8cb8c4 c8e4e8 f4ffff"), ("luna", 0.62, 2.3), (0.24, 0.8, 0.85, "vela"), (0.46, 0.88, 0.7, "velo"), 0.42, 0.18, motas("ffffff", 5), ojo="ffe48c", marca_aleta=petalo, brillos="dcf8ff", raya_cola=12)


@nuevo("pez_camello")
def _():
    def jorobas(l, F):
        M = r("8c5828 b88040 d8a45c f0c888")
        for t, k in ((0.38, 7), (0.66, 7)):
            elipse(l, F.px(t), F.top(t) - 1, k * 0.86, k, M, dibujo=lambda u, v, q: "8c5828" if v < -0.62 else None)

    def manta(t, v, x, y):
        if 0.44 < t < 0.6 and v < 0.72:
            return ("d04038", "f0b43c", "2c7c84", "d04038")[int(v * 9) % 4]
    return pez(42, 17, "carpa", r("b88040 d0985c e4b87c f4d8a8"), r("8c5828 b88040 e0b470"), ("espada", 0.2, 0.8), None, (0.68, 0.84, 0.22), 0.26, 0.15, manta, ojo="fff0d0", detras=jorobas)


@nuevo("trucha_tianchi")
def _():
    return pez(48, 13, "torpedo", r("2f6c84 4c94a4 88c4c8 d4ecec ffffff"), r("3c7c90 78b4bc c0e4e4"), ("suave", 0.2, 1.1), (0.4, 0.58, 0.45, "alta"), (0.66, 0.8, 0.3), 0.22, 0.13, junta(motas("1c4c64", 5, 0.2, 0.04, 0.5), linea("f4a0a4", 0.5, 0.62, 0.24)))


# ---------------------------------------------------------------- 44. Té de Chaoshan
@nuevo("mosaico")
def _():
    # Qianci: figuras hechas con pedacitos de porcelana en los techos
    C = ("e84c4c", "f4b83c", "2c9c8c", "3c74c4", "f090a8", "fff4dc", "6cbc5c")

    def trozos(t, v, x, y):
        if t > 0.2:
            f = int(y + 40) // 3
            q = x + f % 2 * 2
            if q % 5 == 0 or int(y + 40) % 3 == 0:
                return "f4ecdc" if v < 0.7 else "c8bca8"
            return C[(q // 5 * 3 + f * 2) % 7]
    return pez(52, 21, "huso", r("2c8c80 48b0a0 7cd0bc c8f0dc"), r("c83c40 f07050 ffc070"), ("lira", 0.28, 1.25), (0.26, 0.78, 0.5, "cresta"), (0.6, 0.84, 0.28), 0.28, 0.17, trozos, orla=("ffe08c", 0.82), brillos="ffe8b0")


@nuevo("bailarin_yingge")
def _():
    def cara_(t, v, x, y):
        if t < 0.27:
            if v < 0.24 and (x + int(y)) % 3:
                return "2464a4"
            if abs(v - 0.24 - t * 0.5) < 0.07:
                return "e83c40"
            return "fff4e4" if v > 0.62 else "f8d0b0" if v > 0.4 else None
        if t > 0.8:
            return "ffd860"
        if abs(((x + 40) % 10) - 5) + abs(int(y) % 8 - 4) < 3:
            return "ffd860"

    def palos(l, F):
        for a, b in ((0.34, 1), (0.6, -1)):
            x = F.px(a)
            l.linea([(x - 8, F.cy + b * 4 + 9), (x + 11, F.cy - b * 4 - 12)], "8c2820", 4)
            l.linea([(x - 7, F.cy + b * 4 + 8), (x + 10, F.cy - b * 4 - 12)], "e85c40", 2)
            l.linea([(x + 8, F.cy - b * 4 - 10), (x + 10, F.cy - b * 4 - 12)], "ffd860", 2)
    return pez(44, 17, "torpedo", r("1c4c8c 2c6cb4 4c94d4 a0d4f0"), r("a82030 dc4444 f88c74"), ("abanico", 0.26, 1.2), (0.34, 0.68, 0.3, "cresta"), (0.64, 0.82, 0.24), 0.2, 0.15, cara_, detras=palos)


@nuevo("bola_res")
def _():
    def bola(t, v, x, y):
        if t > 0.22 and (x * 7 + int(y) * 5) % 13 == 0:
            return "8c5444"

    def cebollin(l, F):
        for t, v in ((0.42, 0.24), (0.62, 0.42), (0.52, 0.66), (0.78, 0.3)):
            x, y = en(F, t, v)
            l.rect(x, y, 3, 1, "6cb44c")
            l.punto(x + 1, y, "c0e88c")
    return pez(27, 23, "redondo", r("8c5444 ac7460 c89480 e4bca4"), r("6c3c30 a86c58 d8a088"), ("redonda", 0.18, 0.4), (0.44, 0.68, 0.14, "baja"), (0.62, 0.8, 0.14), 0.1, 0.15, bola, delante=sobre_cuerpo(cebollin))


if __name__ == "__main__":
    for id in sys.argv[1:] or [i for i in P if i not in VIEJOS]:
        P[id]().guardar(f"pesca/pez_{id}.png")
    print(len(P) - len(VIEJOS), "peces")
