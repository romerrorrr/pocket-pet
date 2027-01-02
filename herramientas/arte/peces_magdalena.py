"""Los 21 peces colombianos que llenan el Magdalena desde que los chinos se fueron a West Lake.

No son de ningún set: tienen su propia fecha en EXTRAS, en calendario_2027.py.

Uso: python3 herramientas/arte/peces_magdalena.py [id ...]
"""

import math
import sys

import peces_otono  # noqa: F401  (registra los anteriores primero)
from formas import Lienzo, elipse, tubo
from pez import X, _ojito, aleta, destellos, manati, mezcla, pez, recortar, ruido
from peces_2027 import P, flor5, nuevo, r, sobre_cuerpo

VIEJOS = set(P)
ORO = r("7c4a12 b9781e e8b23a ffdc6e fff6c0")


def en(F, t, v):
    return int(F.px(t)), int(F.top(t) + (F.bot(t) - F.top(t)) * v)


def encima(l, m, x, y):
    """Pone el dibujo de m, ya con su contorno, sobre l corrido (x, y)."""
    adorno = m.img.copy()
    m.img.paste(l.img, (x, y), l.img)
    m.img.paste(adorno, (0, 0), adorno)
    m._usar(m.img)


# ---------------------------------------------------------------- Ya disponibles
@nuevo("mochila_arhuaca")
def _():
    # La mochila tejida de la Sierra Nevada, con su correa de cola a lomo
    def tejido(t, v, x, y):
        y = int(round(y))
        if t < 0.24:
            return None
        k = (x + 400) % 12
        if 0.14 < v < 0.24 or 0.76 < v < 0.84:
            return "4a2c1e"
        if 0.24 <= v <= 0.76:
            d = abs(k - 6) + abs(y)
            if d in (6, 5):
                return "4a2c1e"
            if d <= 2:
                return "a8562e"
        return "d8c4a0" if (x + y) % 2 else "efe2c4"

    def correa(l, F):
        tubo(l, [(F.px(0.94), F.cy - 2, 1.6), (F.px(0.8), F.top(0.6) - 9, 1.5), (F.px(0.5), F.top(0.5) - 11, 1.5), (F.px(0.28), F.top(0.3) + 1, 1.6)], r("4a2c1e a8562e efe2c4"))
    return pez(42, 23, "redondo", r("f6ead0 efe2c4 d8c4a0 b89c78"), r("4a2c1e 8a5030 d8b48c"), ("abanico", 0.24, 0.9), None, (0.6, 0.82, 0.2), 0.22, 0.16, tejido, detras=correa, orla=("efe2c4", 0.86))


@nuevo("jeep_yipao")
def _():
    # Un Willys cargado hasta el techo, como en el desfile del yipao
    def lata(t, v, x, y):
        if 0.3 < t < 0.36 or 0.64 < t < 0.68:
            return "8c1f22"
        if t > 0.1 and 0.46 < v < 0.54:
            return "ffe9b0"
        if t < 0.1:
            return "d8dce4" if int(y) % 2 else "5c6474"

    def carga(l, F):
        b = int(F.top(0.55)) + 3
        for i, (t, c) in enumerate(((0.38, "b98a4e 8f6232 dcb47a"), (0.5, "a87842 7c5228 cfa468"), (0.63, "b98a4e 8f6232 dcb47a"), (0.75, "a87842 7c5228 cfa468"))):
            x, (m, s, h) = int(F.px(t)), c.split()
            elipse(l, x, b - 4, 4.6, 5.4, (s, m, m, h))
            l.linea([(x - 2, b - 9), (x + 2, b - 9)], "5c3a1c")
        for a, (t, al) in enumerate(((0.44, 14), (0.57, 16), (0.7, 14))):
            x, y = int(F.px(t)), b - al
            for k in range(3):
                l.linea([(x + k * 2 - 3, y + 3), (x + k * 2 - 4, y - 2 + (k == 1))], ("f2cf3c", "8cc04a", "f2cf3c")[k], 2)
            l.punto(x, y + 4, "4a7a2c")
        for k in (-4, 0, 4):
            aleta(l, [(F.px(0.82), b - 6), (F.px(0.82) + 4 + abs(k), b - 15 + k), (F.px(0.82) + 8, b - 8 + k)], (F.px(0.82), b - 6), r("2f6b34 4c9a44 86cc5e"), 6)

    def llantas(l, F):
        for t in (0.28, 0.74):
            x, y = F.px(t), F.bot(t) + 0.5
            l.disco(x, y, 5.2, X)
            l.disco(x, y, 3.8, "3c3644")
            l.disco(x, y, 1.9, "d8dce4")
            l.punto(int(x), int(y), "8c1f22")
        x, y = en(F, 0.05, 0.36)
        l.disco(x, y, 1.6, "fff0a0")
    return pez(54, 16, "torpedo", r("f27a5c dc4636 c0302c 8c1f22"), r("8c1f22 dc4636 ff9a70"), ("abanico", 0.2, 1.1), None, None, 0, 0.13, lata, detras=carga, delante=llantas, brillos="ffe9b0", aire=14, orla=("ffe9b0", 0.84))


@nuevo("hamaca_pez")
def _():
    COL = ("e84e4a", "ffd04a", "2f9e8c", "f6f0dc", "e8743a", "2c6cb0")

    def tela(t, v, x, y):
        if t > 0.2:
            q = v * 9 + math.sin(t * 3) * 0.5
            c = COL[int(q) % 6]
            return mezcla(c, X, 0.2) if q % 1 < 0.2 else c

    def flecos(l, F):
        for i in range(13):
            t = 0.26 + i * 0.052
            x, y = F.px(t), F.bot(t) - 1
            l.linea([(x, y), (x + 1, y + 5 + i % 2)], COL[i % 2 * 3], 1)
            l.punto(x + 1, y + 6 + i % 2, "ffffff")
    return pez(54, 15, "cinta", r("ffd04a e8743a e84e4a"), r("b83c3a e8743a ffd888"), ("punta", 0.34, 0.9), (0.3, 0.8, 0.12, "baja"), None, 0, 0.13, tela, eje=-0.34, detras=flecos)


@nuevo("manati_rio")
def _():
    l = manati(74, r("4c5c6c 6c8090 8ca4b0 b4c8cc dcecea"))
    # jardín de buchón en el lomo: lo lleva de paseo
    m = Lienzo(l.w + 8, l.h + 22)
    alto = lambda x: 18 + next(y for y in range(l.h) if l.p[x - 4, y][3])
    for i, t in enumerate((0.3, 0.38, 0.46, 0.55, 0.63, 0.7)):
        x = int(4 + l.w * t)
        y = alto(x) + 1
        elipse(m, x, y - 1, 4.4, 2.6, r("2f6b34 4c9a44 86cc5e b4e884"))
        if i % 2 == 0:
            h = 7 + i % 3
            m.linea([(x, y - 2), (x, y - h)], "4c9a44")
            for a, b in ((0, 0), (-2, 1), (2, 1), (-1, 3), (1, 3), (0, -2)):
                m.punto(x + a, y - h + b, "b48af0" if b else "e0c8ff")
                m.punto(x + a + 1, y - h + b, "8a62d0")
            m.punto(x, y - h + 1, "ffe066")
    m.contorno(X)
    encima(l, m, 4, 18)
    destellos(m, "b4e8ff")
    return recortar(m)


@nuevo("gaita")
def _():
    # Gaita hembra de San Jacinto: cabeza de cera negra, pluma de pato y cinco huecos
    def cana(t, v, x, y):
        if t < 0.2:
            return "5a4a48" if v < 0.3 else "3a2e34"
        for d in (0.42, 0.52, 0.62, 0.72, 0.82):
            if abs(t - d) < 0.014 and 0.28 < v < 0.68:
                return "3c2214"
        if 0.2 < t < 0.24 or 0.31 < t < 0.34 or 0.9 < t < 0.94:
            return "c8322e" if v < 0.6 else "8c1f22"

    def pluma(l, F):
        aleta(l, [(F.px(0.1), F.top(0.1) + 2), (F.px(0.03), F.top(0.1) - 11), (F.px(0.09), F.top(0.1) - 15), (F.px(0.17), F.top(0.1) - 10), (F.px(0.16), F.top(0.15) + 2)], (F.px(0.12), F.top(0.1) + 2), r("b8c0cc e4eaf0 ffffff"), 9)
    return pez(60, 11, "cinta", r("f0cc84 dcae60 bd8a44 95672e"), r("8c1f22 d8443a ffb070"), ("lira", 0.22, 1.9), (0.42, 0.74, 0.5, "baja"), (0.62, 0.86, 0.4), 0.3, 0.12, cana, detras=pluma, ojo="ffe48c")


@nuevo("poporo")
def _():
    # El poporo quimbaya: cuatro esferas de oro arriba y el cuerpo partido en gajos
    def gajos(t, v, x, y):
        if t > 0.24:
            q = (t * 4.6 + abs(v - 0.5) * 0.5) % 1
            if q < 0.12:
                return "8c5616"
            if q < 0.3 and v < 0.7:
                return "fff6c0"
        if 0.2 < t < 0.24:
            return "fff6c0" if int(y) % 2 else "b9781e"

    def esferas(l, F):
        b = F.top(0.44) + 2
        tubo(l, [(F.px(0.44), b + 1, 5), (F.px(0.44), b - 7, 2.6), (F.px(0.44), b - 11, 3.6)], ORO)
        for a, h in ((-7, 14), (7, 14), (-2.6, 18), (3, 18)):
            elipse(l, F.px(0.44) + a, b - h, 3.6, 3.6, ORO)
            l.punto(int(F.px(0.44) + a) - 1, int(b - h) - 2, "ffffff")

    def nariguera(l, F):
        x, y = F.px(0.0), F.cy + 2
        for s in (0, 1):
            l.linea([(x - 1, y + s), (x - 4, y + 2 + s), (x - 3, y + 5)], "ffdc6e")
        for t, v in ((0.36, 0.56), (0.55, 0.3), (0.72, 0.5)):
            a, c = en(F, t, v)
            l.punto(a, c, "ffffff")
    return pez(46, 26, "globo", r("fff6c0 ffdc6e e8b23a c88a24 8c5616"), r("9a6018 e8b23a fff0a8"), ("luna", 0.26, 1.0), None, (0.6, 0.84, 0.24, "velo"), 0.24, 0.18, gajos, ojo="3fd596", detras=esferas, delante=nariguera, brillos="fff0a0", orla=("fff6c0", 0.84))


@nuevo("bocadillo")
def _():
    # Bocadillo veleño en hoja de bijao, con su tirita amarrada
    def hoja(t, v, x, y):
        if t < 0.34:
            return ("f07a6c", "d8443e", "b82c34", "8c1c2a")[min(3, int(v * 4))] if t > 0.05 else None
        if 0.34 < t < 0.38:
            return "f0e0a8"
        if 0.6 < t < 0.65:
            return "f6e8b8" if v < 0.6 else "c4a868"
        if abs(v - 0.46) < 0.05:
            return "e8dc9c"
        if (x + int(y * 1.4) + 200) % 5 == 0:
            return "9c9450"
    return pez(34, 14, "torpedo", r("d8cc84 c4b468 a89850 847838"), r("7c7434 b8a858 e4d890"), ("doble", 0.26, 1.2), (0.42, 0.66, 0.26, "punta"), None, 0.18, 0.14, hoja)


@nuevo("filigrana")
def _():
    # Hilo de plata de Mompox: el cuerpo es un encaje de rizos
    def rizo(t, v, x, y):
        y = int(round(y))
        if t < 0.22:
            return None
        if v < 0.1 or v > 0.9:
            return "f8fcff"
        a, b = (x + 400) % 9 - 4, (y + 404 + (x + 400) // 9 % 2 * 4) % 9 - 4
        d = a * a + b * b
        if 9 <= d <= 17:
            return "ffffff" if b < 0 else "a8b8d0"
        if d <= 1:
            return "ffe08a"
        return "3c4a6c" if (x + y) % 2 else "4c5c82"

    def borde(l, F):
        for i in range(7):
            x, y = F.px(0.3 + i * 0.08), F.top(0.3 + i * 0.08) - 1
            l.punto(x, y - 1, "ffffff")
    return pez(44, 24, "disco", r("f8fcff dce6f2 b4c2d8 8494b4"), r("5c6c94 b4c2d8 ffffff"), ("velo", 0.36, 1.2), (0.26, 0.76, 0.36, "cresta"), (0.52, 0.82, 0.34, "velo"), 0.3, 0.18, rizo, ojo="8cc8ff", delante=borde, orla=("ffffff", 0.82))


@nuevo("guardian_piedra")
def _():
    # Estatua de San Agustín: ojos de medialuna, colmillos y una guacharaca de musgo
    l = Lienzo(74, 60)
    x, y = 30, 32
    R = r("4c4a50 6e6c70 918f8e b4b2a8 d4d2c4")
    for s in (-1, 1):
        aleta(l, [(x + 20, y + s * 3), (x + 30, y + s * 15), (x + 37, y + s * 12), (x + 33, y)], (x + 18, y), r("4c4a50 7c7a7a a8a69c"), 7)
    aleta(l, [(x - 8, y - 17), (x - 4, y - 24), (x + 4, y - 21), (x + 12, y - 25), (x + 16, y - 15)], (x + 4, y - 8), r("4c4a50 7c7a7a a8a69c"), 7)

    def piedra(a, b, t):
        q = ruido(a * 20 + 50, b * 16 + 50, 3, 3.2)
        if b < -0.42 and ruido(a * 20 + 9, b * 16 + 9, 7, 4) > 0.5:
            return "6c9a48" if q > 0.5 else "4c7a38"
        return R[1] if q > 0.78 else R[4] if q < 0.14 else None
    elipse(l, x + 4, y, 23, 18, R, dibujo=piedra)
    l.rect(x - 15, y - 13, 32, 3, "b4b2a8")
    l.rect(x - 15, y - 10, 32, 1, "4c4a50")
    for i in range(6):
        l.rect(x - 14 + i * 5, y - 13, 1, 3, "6e6c70")
    for a in (-10, 5):
        l.rect(x + a, y - 7, 9, 6, "4c4a50")
        l.rect(x + a + 1, y - 6, 7, 4, "e8e4d0")
        l.rect(x + a + 2, y - 5, 4, 3, "2c2630")
        l.punto(x + a + 2, y - 5, "ffffff")
    l.rect(x - 3, y - 3, 5, 6, "b4b2a8")
    l.rect(x - 5, y + 1, 9, 3, "918f8e")
    l.rect(x - 4, y + 3, 2, 1, "2c2630")
    l.rect(x + 1, y + 3, 2, 1, "2c2630")
    l.rect(x - 11, y + 6, 22, 7, "4c4a50")
    for i in range(7):
        l.rect(x - 10 + i * 3, y + 7, 2, 5, "e8e4d0")
    for a in (-9, 6):
        l.rect(x + a, y + 6, 3, 7, "fffdf0")
        l.punto(x + a + 2, y + 12, "4c4a50")
    for a, b in ((20, -4), (22, 3)):
        flor5(l, x + a, y + b, "ff9ac0")
    l.contorno(X)
    destellos(l, "b4e884")
    return recortar(l)


@nuevo("sal_zipaquira")
def _():
    # La catedral de sal: cristales azules y una cruz de luz adentro
    def sal(t, v, x, y):
        y = int(round(y))
        if t < 0.24:
            return None
        cx, cy = x - 27, y + 1
        if abs(cx) <= 1 and -7 <= cy <= 7 or abs(cy + 2) <= 1 and abs(cx) <= 4:
            return "ffffff"
        if abs(cx) <= 2 and -8 <= cy <= 8 or abs(cy + 2) <= 2 and abs(cx) <= 5:
            return "8ce4ff"
        q = ((x * 2 + y + 300) // 7 + (x - y * 2 + 300) // 9) % 4
        return ("3c4c8c", "5468b0", "7c94d8", "4860a0")[q]

    def cristales(l, F):
        for i, (t, h, d) in enumerate(((0.3, 7, -2), (0.42, 12, -1), (0.55, 9, 1), (0.66, 13, 2), (0.78, 7, 3))):
            a, b = F.px(t), F.top(t) + 2
            aleta(l, [(a - 3, b), (a - 2 + d, b - h * 0.7), (a + d, b - h), (a + 2 + d, b - h * 0.6), (a + 3, b)], (a, b), r("5468b0 a4bcf0 f0f8ff"), 3)
    return pez(50, 23, "carpa", r("a4bcf0 7c94d8 5468b0 3c4c8c"), r("3c4c8c 7c94d8 d8ecff"), ("lira", 0.3, 1.2), None, (0.58, 0.82, 0.3), 0.26, 0.18, sal, ojo="ffffff", detras=cristales, orla=("f0f8ff", 0.84))


@nuevo("ajiaco")
def _():
    # Cazuela de barro con su mazorca, su crema y sus alcaparras
    def barro(t, v, x, y):
        y = int(round(y))
        if v < 0.3 and t > 0.2:
            if (x - 14) ** 2 + (y + 8) ** 2 < 14:
                return "ffffff"
            if (x * 3 + y * 5) % 17 == 0:
                return "4c8a3a"
            return "f8dc78" if (x + y) % 3 else "e8c04c"
        if 0.3 <= v < 0.38 and t > 0.2:
            return "3c2018"

    def mazorca(l, F):
        a, b = F.px(0.66), F.top(0.6) + 3
        tubo(l, [(a - 2, b + 2, 3.6), (a + 3, b - 6, 3.8), (a + 6, b - 11, 2.4)], r("c8902c f2c43c ffe27a fff4b8"), lambda u, v, s, t: "d8a02c" if int(s) % 3 == 0 or abs(v) < 0.1 else None)
    return pez(30, 24, "globo", r("c8764a a85634 8a4028 6c2e20"), r("6c2e20 b0603a e09a68"), ("redonda", 0.24, 0.55), None, (0.62, 0.84, 0.16), 0.2, 0.18, barro, detras=mazorca)


# ---------------------------------------------------------------- Los que llegan con fecha
@nuevo("cometa_pez")
def _():
    # Cometa de agosto en la plaza de Villa de Leyva
    l = Lienzo(84, 54)
    x, y = 26, 27
    tubo(l, [(x + 20, y, 0.8), (x + 30, y + 6, 0.8), (x + 40, y - 4, 0.8), (x + 52, y + 3, 0.8)], r("c8b090 f0e4cc ffffff"), borde=False)
    for a, b, c in ((29, 5, "ffd04a"), (40, -4, "3c9ad8"), (51, 3, "e84e4a")):
        for s in (-1, 1):
            aleta(l, [(x + a, y + b), (x + a + 2, y + b + s * 5), (x + a + 5, y + b + s * 3)], (x + a, y + b), (mezcla(c, X, 0.3), c, mezcla(c, "ffffff", 0.4)), 4)
    C = {(0, 0): "e84e4a", (1, 0): "ffd04a", (0, 1): "3c9ad8", (1, 1): "4cb46c"}
    for i in range(-21, 23):
        for j in range(-17, 18):
            d = abs(j) / 17 + (abs(i) / 21 if i < 0 else i / 22)
            if d <= 1:
                c = C[(i > 1, j > 0)]
                c = mezcla(c, "ffffff", 0.35) if (abs(i) + abs(j)) % 9 < 2 else c
                if i in (0, 1) or j == 0:
                    c = "8a5a34"
                l.punto(x + i, y + j, mezcla(c, X, 0.18) if j > 9 or i > 15 else c)
    l.disco(x - 11, y - 3, 2.6, "ffffff")
    _ojito(l, x - 12, y - 4)
    l.linea([(x - 17, y + 3), (x - 14, y + 4), (x - 11, y + 3)], "7c2430")
    l.contorno(X)
    return recortar(l)


@nuevo("oso_anteojos")
def _():
    def anteojos(t, v, x, y):
        y = int(round(y))
        d = math.hypot(x - 6.5, y + 2)
        if 3.4 < d < 6 and not (x > 9 and y > 0):
            return "f4dca8"
        if t < 0.1 and v > 0.45 or t < 0.3 and v > 0.78:
            return "f4dca8" if (x + y) % 2 else "e0c084"

    def orejas(l, F):
        for t in (0.2, 0.42):
            elipse(l, F.px(t), F.top(t) - 1, 4, 4, r("1e1a24 2e2833 463c48"))
            l.disco(F.px(t), F.top(t) - 1, 1.5, "8a6a58")

    def bromelia(l, F):
        a, b = en(F, 0.66, 0.06)
        for d, h in ((-7, -5), (-4, -9), (0, -11), (4, -9), (8, -5)):
            aleta(l, [(a - 2, b + 1), (a + d, b + h), (a + 2, b + 1)], (a, b), r("2f6b34 5cb04c a4e070"), 3)
        for d, h in ((-2, -6), (0, -8), (2, -6)):
            l.rect(a + d, b + h, 1, 4, "ff5c6c")
        l.rect(int(F.px(0.0)), int(F.cy) + 1, 3, 2, "1b1322")
    return pez(40, 30, "globo", r("5c4e5a 463c48 2e2833 1e1a24"), r("1e1a24 3c3440 6c5c68"), ("redonda", 0.2, 0.5), None, (0.64, 0.84, 0.14), 0.2, 0.2, anteojos, ojo="ffffff", detras=orejas, delante=bromelia, brillos="b4e884", branquia=False)


@nuevo("almojabana")
def _():
    def horno(t, v, x, y):
        if t > 0.2 and v < 0.66:
            q = ruido(x, y, 5, 3.4)
            if q > 0.66:
                return "b8702c"
            if q > 0.54:
                return "dc9c48"
        if abs(t - 0.56) < 0.02 and 0.06 < v < 0.34 or abs(t - 0.62 + v * 0.3) < 0.02 and v < 0.3:
            return "fff6d8"
    return pez(25, 19, "redondo", r("f8dc98 f4cc7c eabc6c d8a458 b88444"), r("b0742c e8b45c fce4a4"), ("redonda", 0.26, 0.6), (0.4, 0.7, 0.14, "baja"), None, 0.18, 0.18, horno)


@nuevo("guadua")
def _():
    def nudos(t, v, x, y):
        for d in (0.3, 0.52, 0.74, 0.94):
            if abs(t - d) < 0.012:
                return "f4f8d0"
            if 0 < t - d < 0.04:
                return "3c6c2c"

    def hojas(l, F):
        for t, s in ((0.31, -1), (0.53, -1), (0.75, -1)):
            a, b = F.px(t), F.top(t) + 1
            for dx, dy in ((7, -9), (11, -5)):
                aleta(l, [(a, b), (a + dx * 0.4, b + dy), (a + dx, b + dy - 1), (a + dx * 0.7, b + dy * 0.3)], (a, b), r("3c7c34 64ac44 a4dc68"), 3)
    return pez(44, 9, "cinta", r("b4dc78 8cc458 64a444 447c34"), r("3c7c34 64ac44 a4dc68"), ("punta", 0.24, 1.3), None, (0.6, 0.8, 0.4), 0.3, 0.12, nudos, detras=hojas, ojo="fff4b8")


@nuevo("palenquera")
def _():
    # La ponchera de frutas de las palenqueras de Cartagena
    def falda(t, v, x, y):
        if t > 0.28:
            return ("f6d02c", "2c5cc0", "d83038")[int((t * 7 + v * 1.4) % 3)]

    def frutas(l, F):
        a, b = F.px(0.44), F.top(0.44) + 1
        for dx, dy, rx, R in ((-9, -7, 4, "b83c2c e8643c ffa868"), (-2, -8, 4.6, "4c8c34 7cbc48 b8e474"), (6, -7, 4, "d89020 f8bc34 ffe480"), (12, -6, 3.4, "b83c2c e84e4a ff9a8c")):
            elipse(l, a + dx, b + dy, rx, rx, r(R))
        # piña con su corona
        elipse(l, a + 2, b - 13, 3.8, 4.8, r("a86820 d89c30 f8cc58"), dibujo=lambda u, v, t: "a86820" if (int(u * 4 + 9) + int(v * 5 + 9)) % 3 == 0 else None)
        for d in (-4, -1, 2, 5):
            l.linea([(a + 2, b - 17), (a + 1 + d, b - 23 + abs(d - 1) // 2)], "4c9a44", 1)
        # tajada de sandía
        aleta(l, [(a - 14, b - 9), (a - 8, b - 17), (a - 5, b - 9)], (a - 9, b - 20), r("e84e5c e84e5c ff7c80"), 5, ("3c8c3c", 0.9))
        elipse(l, a + 1, b - 2, 17, 3.6, r("8490a4 b8c4d4 e4ecf4 ffffff"))
    return pez(48, 17, "carpa", r("8a5a44 6c4434 5a3830"), r("d83038 f6d02c fff0a0"), ("velo", 0.38, 1.7), None, (0.56, 0.84, 0.44, "velo"), 0.3, 0.17, falda, ojo="ffffff", detras=frutas, aire=14, orla=("2c5cc0", 0.84))


@nuevo("pico_sonoro")
def _():
    # El picó de la costa: bafles pintados con colores fosforescentes
    l = Lienzo(84, 62)
    x, y = 10, 16
    for s in (-1, 1):
        aleta(l, [(x + 50, y + 16), (x + 60, y + 16 + s * 16), (x + 68, y + 16 + s * 14), (x + 62, y + 16)], (x + 48, y + 16), r("7c1c8c e83ca0 ffc02c"), 7, ("3cf0c8", 0.86))
    aleta(l, [(x + 12, y + 1), (x + 16, y - 9), (x + 24, y - 6), (x + 32, y - 11), (x + 42, y + 1)], (x + 28, y + 12), r("7c1c8c e83ca0 ffc02c"), 7, ("3cf0c8", 0.86))
    aleta(l, [(x + 20, y + 32), (x + 24, y + 40), (x + 34, y + 38), (x + 34, y + 32)], (x + 26, y + 28), r("7c1c8c e83ca0 ffc02c"), 7)
    l.rect(x, y, 52, 34, "1c1830")
    l.rect(x + 1, y + 1, 50, 32, "3c2c6c")
    for i in range(50):
        for j in range(32):
            q = math.sin(i * 0.2) * 4 + j
            c = ("ff4c8c", "ffa02c", "ffe83c", "3ce08c", "2cb4f0")[int(q // 5) % 5] if 2 < j < 29 and 1 < i < 48 else None
            if c:
                l.punto(x + 1 + i, y + 1 + j, mezcla(c, X, 0.22) if q % 5 < 1 else c)

    def bafle(cx, cy, R):
        l.disco(cx, cy, R, "100c1c")
        l.disco(cx, cy, R - 1.6, "ffffff")
        l.disco(cx, cy, R - 2.6, "2c2440")
        l.disco(cx, cy, R * 0.56, "4c4068")
        l.disco(cx, cy, R * 0.32, "100c1c")
        l.punto(int(cx) - 2, int(cy) - 2, "ffffff")
    bafle(x + 35, y + 20, 11.5)
    bafle(x + 35, y + 5, 4)
    bafle(x + 13, y + 11, 8)
    l.disco(x + 12, y + 11, 4, "ffffff")
    l.disco(x + 11, y + 11, 2.4, "120c18")
    l.punto(x + 10, y + 10, "ffffff")
    l.rect(x + 3, y + 23, 17, 7, "100c1c")
    for i in range(7):
        h = (3, 5, 2, 4, 5, 3, 4)[i]
        l.rect(x + 4 + i * 2 + i // 3, y + 29 - h, 1, h, ("3ce08c", "ffe83c", "ff4c8c")[i % 3])
    l.contorno(X)
    destellos(l, "3cf0c8")
    return recortar(l)


@nuevo("titi_cabeciblanco")
def _():
    # Tití cabeciblanco: solo vive en el norte de Colombia
    def pelo(t, v, x, y):
        y = int(round(y))
        if t < 0.27 and v > 0.22:
            return "3c3038" if math.hypot(x - 6, y + 1) > 4.6 else "6c5860"
        if v > 0.6:
            return "fff8ec" if (x + y) % 3 else "e8d8c4"
        if t > 0.3 and (x * 2 + y) % 5 == 0:
            return "6c3c24"

    def copete(l, F):
        a, b = F.px(0.2), F.top(0.2) + 3
        for i in range(11):
            g = math.radians(205 + i * 15)
            L = 9 + 3.5 * math.sin(i * 0.33)
            tubo(l, [(a, b, 2.4), (a + math.cos(g) * L * 0.6, b + math.sin(g) * L * 0.7, 2), (a + math.cos(g) * L + 3, b + math.sin(g) * L, 0.8)], r("d4ccd0 f4f0f0 ffffff"), borde=False)
        for i in range(1, 11, 2):
            g = math.radians(205 + i * 15)
            l.linea([(a + math.cos(g) * 4, b + math.sin(g) * 4), (a + math.cos(g) * 10 + 1, b + math.sin(g) * 10)], "b8acb8")
    return pez(44, 17, "huso", r("a8643c 8c4c2c 6c3c24"), r("6c3c24 b06c3c e8a86c"), ("espada", 0.5, 1.4), (0.46, 0.76, 0.28, "baja"), (0.6, 0.8, 0.24), 0.26, 0.17, pelo, ojo="e8a050", detras=copete)


@nuevo("nevado_cocuy")
def _():
    # Un pedazo del nevado del Cocuy, con su púlpito y su laguna
    def monte(t, v, x, y):
        if t < 0.22:
            return None
        nieve = 0.36 + 0.12 * math.sin(x * 0.7) + 0.06 * math.sin(x * 1.9)
        if v < nieve:
            return "ffffff" if v < nieve - 0.12 or (x + int(y)) % 2 else "b4dcf8"
        if v > 0.78:
            return "3cc8c0" if (x + int(y)) % 4 else "a4f4e4"
        q = (x * 2 + int(y) * 3 + 300) % 13
        return "5c6484" if q < 3 else "8c98b4" if q < 8 else "747ea0"

    def picos(l, F):
        for t, h, w in ((0.3, 10, 6), (0.46, 20, 9), (0.64, 14, 8), (0.8, 9, 6)):
            a, b = F.px(t), F.top(t) + 3
            for j in range(h + 1):
                m = w * j / h
                for i in range(-int(m), int(m) + 1):
                    c = "ffffff" if j < h * 0.55 + (i % 3) else "8c98b4"
                    l.punto(a + i, b - h + j, c if i < m * 0.25 else mezcla(c, "4c6cb0", 0.38))
        # el púlpito del diablo
        l.rect(int(F.px(0.57)), int(F.top(0.57)) - 8, 4, 10, "5c6484")
        l.rect(int(F.px(0.57)), int(F.top(0.57)) - 8, 2, 10, "8c98b4")

    def copos(l, F):
        for t, v in ((0.36, 0.2), (0.58, 0.24), (0.76, 0.3)):
            a, b = en(F, t, v)
            l.estrella(a, b, "b4dcf8", "ffffff")
    return pez(62, 25, "torpedo", r("ffffff c8e4fc 8c98b4 5c6484"), r("4c7cc0 9cd0f4 ffffff"), ("velo", 0.36, 1.5), None, (0.56, 0.84, 0.4, "velo"), 0.3, 0.19, monte, ojo="3cc8c0", detras=picos, delante=copos, brillos="c8f4ff", orla=("ffffff", 0.8))


@nuevo("tatacoa")
def _():
    # El desierto de la Tatacoa de noche: cárcavas rojas abajo y la Vía Láctea encima
    def cielo(t, v, x, y):
        y = int(round(y))
        if t < 0.2:
            return None
        suelo = 0.66 + 0.06 * math.sin(x * 0.42) + 0.03 * math.sin(x * 1.1)
        if v > suelo:
            if v < suelo + 0.07:
                return "ffd488"
            return ("7c2c20", "b84a28", "e07838", "f4a458")[int(x * 0.5 + math.sin(y * 0.9) * 1.4 + 90) % 4]
        if ruido(x, y, 4, 1.2) > 0.88:
            return "ffffff"
        if abs(v - 0.72 + t * 0.62) < 0.07 + 0.09 * ruido(x, y, 2, 3):
            return ("8a5cc8", "c48ae8", "f8dcf8")[int(ruido(x, y, 9, 1.8) * 2.99)]

    def cactus(l, F):
        R = r("2c5c3c 4c8c4c 84c468")
        for t, h, brazos in ((0.42, 17, ((-1, 7), (1, 10))), (0.62, 10, ((1, 5),))):
            a, b = F.px(t), F.top(t) + 2
            tubo(l, [(a, b, 2.4), (a, b - h, 2.1)], R, recta=True)
            for s, k in brazos:
                tubo(l, [(a, b - k + 1, 1.3), (a + s * 5, b - k, 1.5), (a + s * 5, b - k - 5, 1.4)], R)
            flor5(l, a, b - h - 2, "ff5c9c", "ffe066")

    def luna(l, F):
        a, b = en(F, 0.72, 0.24)
        l.disco(a, b, 2.2, "fff6c8")
        l.disco(a + 1, b - 1, 1.6, "34306e")
    return pez(60, 27, "carpa", r("161436 221e50 34306e 4c4690 b84a28"), r("7c2c20 e07838 ffc878"), ("velo", 0.36, 1.45), None, (0.56, 0.84, 0.36, "velo"), 0.26, 0.2, cielo, ojo="ffd257", detras=cactus, delante=sobre_cuerpo(luna), aire=10, brillos="ffe8a0", orla=("fff0b8", 0.84))


@nuevo("raspao")
def _():
    # Raspao con sirope y lechera, en su conito de papel
    def hielo(t, v, x, y):
        y = int(round(y))
        if t < 0.12:
            return None
        if t < 0.6:
            c = "ff5c7c" if t < 0.36 else "ffb02c" if v < 0.5 else "58c878"
            return "ffffff" if ruido(x, y, 8, 1.6) > 0.66 else c
        return "ffffff" if (x // 2) % 2 else "e84e5c"

    def lechera(l, F):
        for t, h in ((0.3, 4), (0.38, 7), (0.46, 5)):
            a, b = en(F, t, 0.02)
            l.rect(a, b, 2, h, "fff6dc")
        a, b = en(F, 0.5, 0.0)
        l.linea([(a, b + 1), (a + 5, b - 9)], "3c9ad8", 2)
        l.punto(a + 5, b - 8, "ffffff")
    return pez(33, 17, "globo", r("ffb4c4 ff5c7c e03c64"), r("e03c64 ff8ca0 ffe0e4"), ("abanico", 0.24, 0.8), None, (0.6, 0.8, 0.2), 0.2, 0.15, hielo, delante=lechera)


NUEVOS = [id for id in P if id not in VIEJOS]

if __name__ == "__main__":
    for id in sys.argv[1:] or NUEVOS:
        P[id]().guardar(f"pesca/pez_{id}.png")
