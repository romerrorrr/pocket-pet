"""Arte de las funciones de Together: sobres rojos, regalos, dibujos, árbol, viaje, frasco, cielos y visitas.

    python3 herramientas/arte/together_mas.py        (SALIDA=/otra/carpeta para dibujar fuera del repo)

Los objetos de las tarjetas miden 46x38 y todo se muestra al doble. Usa los colores y piezas de together.py.
"""

import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from together import X, Lienzo, corazoncito, follaje, letras, nuevo, trama  # noqa: E402

ORO = ("a8702c", "e0a83c", "f8d468", "fff4b8")
ROJO = ("7a1826", "a82434", "d03844", "f07068")


def moneda(l, x, y, r=3):
    l.disco(x, y, r, ORO[1]); l.disco(x - 0.4, y - 0.4, r - 1, ORO[2]); l.rect(x, y - 1, 1, 3, ORO[0]); l.punto(x - 1, y - r + 1, ORO[3])


def bloque(l, x, y, w, h, r):
    """Volumen simple: sombra, base, luz y brillo."""
    l.rect(x, y, w, h, r[1]); l.rect(x, y, w, 1, r[3]); l.rect(x, y + 1, w, 1, r[2]); l.rect(x, y + h - 2, w, 2, r[0]); l.rect(x + w - 1, y + 1, 1, h - 1, r[0])


# ---------------------------------------------------------------- tarjetas


def o_envelopes():
    l = nuevo()
    t = Lienzo(46, 38)
    t.rect(8, 6, 17, 27, ROJO[1]); t.rect(8, 6, 17, 1, ROJO[2]); t.rect(8, 6, 2, 27, ROJO[2]); t.rect(8, 12, 17, 1, ORO[1]); t.contorno(X)
    l.pegar(t, 0, 0)
    t = Lienzo(46, 38)
    t.rect(17, 4, 20, 30, ROJO[2]); t.rect(17, 4, 20, 1, ROJO[3]); t.rect(17, 4, 1, 30, ROJO[3]); t.rect(35, 5, 2, 29, ROJO[1]); t.rect(17, 32, 20, 2, ROJO[1])
    for j in range(7):
        t.rect(17 + j, 5 + j, 20 - 2 * j, 1, "e85058"); t.punto(17 + j, 5 + j, ORO[1]); t.punto(36 - j, 5 + j, ORO[1])
    t.disco(26.5, 17, 5.3, ORO[1]); t.disco(26.2, 16.6, 4.2, ORO[2]); corazoncito(t, 23, 15, ROJO[2], ORO[3])
    for x in (20, 26, 32):
        t.rect(x, 28, 2, 1, ORO[2]); t.punto(x, 27, ORO[2]); t.punto(x + 1, 29, ORO[1])
    t.contorno(X)
    l.pegar(t, 0, 0)
    for x, y in ((8, 32), (14, 34), (40, 31)):
        t = Lienzo(46, 38); moneda(t, x, y); t.contorno(X); l.pegar(t, 0, 0)
    return l


def o_gifts():
    l = nuevo()
    bloque(l, 8, 17, 30, 18, ("b05878", "e88ca4", "f4a8b8", "fccbd0"))
    bloque(l, 6, 12, 34, 7, ("b05878", "f09cb0", "f8b8c4", "ffdede"))
    l.rect(20, 12, 6, 23, ORO[1]); l.rect(20, 12, 2, 23, ORO[2]); l.rect(25, 13, 1, 22, ORO[0]); l.rect(6, 19, 34, 1, "a04c6c")
    for x, y in ((12, 25), (32, 28), (13, 31), (33, 23)):
        l.punto(x, y, "fff4f0"); l.punto(x + 1, y, "fff4f0")
    for s in (-1, 1):
        for i, (a, b) in enumerate(((1, 4), (0, 6), (0, 7), (0, 7), (1, 7), (2, 6), (4, 5))):
            x = 23 + s * (i + 2)
            l.rect(x, 4 + a, 1, b - a + 1, ORO[2] if i % 5 else ORO[1])
        l.rect(23 + s * 4, 7, 1, 2, ORO[0]); l.rect(23 + s * 5, 7, 1, 2, ORO[0])
    l.rect(21, 7, 4, 5, ORO[1]); l.rect(21, 7, 4, 1, ORO[3])
    l.contorno(X)
    return l


def o_drawings():
    l = nuevo()
    l.rect(6, 5, 28, 23, "c08c58"); l.rect(6, 5, 28, 1, "e8bc84"); l.rect(6, 26, 28, 2, "8a5a34"); l.rect(8, 7, 24, 18, "fff8e6")
    l.rect(9, 8, 22, 8, "a8d8ec"); l.rect(9, 16, 22, 8, "7cbc6c"); l.disco(26, 11, 2, "ffd45c")
    for x in range(9, 31):
        h = round(3 + 2 * math.sin(x / 3)); l.rect(x, 16 - h, 1, h, "5c9c68")
    corazoncito(l, 15, 13)
    l.contorno(X)
    t = Lienzo(46, 38)
    t.disco(33, 29, 7, "e4c090"); t.rect(26, 31, 14, 3, "c89c68"); t.disco(36, 32, 1.4, (0, 0, 0, 0))
    for x, y, c in ((29, 26, "e0445a"), (33, 24, "f4c85c"), (37, 27, "3f8fc8"), (29, 31, "6ea86c")):
        t.disco(x, y, 1.3, c)
    t.contorno(X); l.pegar(t, 0, 0)
    t = Lienzo(46, 38)
    for i in range(15):
        c = "e8c060" if i < 9 else "f0dcb8" if i < 12 else "e0445a"
        t.rect(41 - i, 5 + i, 2, 2, c); t.punto(42 - i, 5 + i, "fff0b0" if i < 9 else c)
    t.contorno(X); l.pegar(t, 0, 0)
    return l


def o_openwhen():
    l = nuevo()
    for k, (x, y, c, d) in enumerate(((3, 4, "9cc4dc", "6c94b4"), (9, 10, "f8c8c0", "d08c8c"), (15, 16, "fff4dc", "dcc498"))):
        t = Lienzo(46, 38)
        t.rect(x, y, 27, 18, c); t.rect(x, y + 16, 27, 2, d); t.rect(x + 25, y, 2, 18, d); t.rect(x, y, 27, 1, "ffffff")
        for i in range(13):
            j = round(i * 0.75); t.punto(x + i, y + j, d); t.punto(x + 25 - i, y + j, d)
        t.contorno(X)
        if k == 2:
            t.disco(x + 13, y + 10, 3.6, ROJO[1]); t.disco(x + 12.6, y + 9.6, 2.6, ROJO[2]); t.punto(x + 12, y + 9, "ffd0c8"); t.punto(x + 14, y + 9, "ffd0c8"); t.rect(x + 12, y + 10, 3, 1, "ffd0c8"); t.punto(x + 13, y + 11, "ffd0c8")
        l.pegar(t, 0, 0)
    return l


def o_skies():
    l = nuevo()
    for x, sky, sol in ((3, ("7cbce0", "a8d8ec", "d8f0f0"), "ffe07c"), (24, ("1c2350", "2c3874", "4a5a9c"), "fbf4d8")):
        t = Lienzo(46, 38)
        t.rect(x, 6, 19, 26, "b87848"); t.rect(x, 6, 19, 1, "e4ac74"); t.rect(x + 17, 7, 2, 25, "8a5230"); t.rect(x - 1 + (x > 9), 31, 20, 3, "9a6038"); t.rect(x - 1 + (x > 9), 31, 20, 1, "d49c64")
        for j in range(21):
            t.rect(x + 2, 8 + j, 15, 1, sky[min(2, j // 7)])
        t.disco(x + 11, 13, 3, sol)
        if x > 9:
            t.disco(x + 12.4, 12, 2.6, sky[0])
            for a, b in ((4, 11), (6, 19), (13, 21), (4, 24)):
                t.punto(x + a, b, "fff8e0")
        else:
            t.rect(x + 3, 20, 6, 2, "ffffff"); t.rect(x + 4, 19, 3, 1, "ffffff"); t.rect(x + 10, 24, 5, 1, "ffffff")
        t.rect(x + 9, 8, 1, 21, "b87848"); t.rect(x + 2, 18, 15, 1, "b87848")
        t.contorno(X); l.pegar(t, 0, 0)
    return l


def huella(l, x, y, c, k=1):
    l.disco(x, y + 2, 2.4, c); l.rect(x - 2, y + 3, 5, 2, c)
    for a, b in ((-4, -1), (-2, -3), (1, -3), (3, -1)):
        l.rect(x + a, y + b, 2, 2, c)


def o_visits():
    l = nuevo()
    l.rect(9, 3, 24, 32, "9a5c38"); l.rect(9, 3, 24, 1, "d8985c"); l.rect(11, 5, 20, 30, "d86c50"); l.rect(11, 5, 20, 1, "f49c78"); l.rect(29, 6, 2, 29, "a84838")
    l.rect(14, 8, 14, 10, "f8d890"); l.rect(20, 8, 2, 10, "a84838"); l.rect(14, 12, 14, 1, "a84838"); l.rect(14, 22, 14, 10, "e48060"); l.rect(14, 22, 14, 1, "a84838"); l.disco(27, 20, 1, ORO[2])
    l.contorno(X)
    for x, y in ((16, 33), (24, 30)):
        huella(l, x, y - 1, "7a2c28")
    t = Lienzo(46, 38); bloque(t, 32, 24, 11, 10, ("4c7898", "74acc8", "94c8dc", "d0ecf4")); t.rect(36, 24, 3, 10, ORO[2]); t.rect(35, 21, 2, 3, ORO[1]); t.rect(38, 21, 2, 3, ORO[1]); t.contorno(X); l.pegar(t, 0, 0)
    return l


def o_trip():
    l = nuevo()
    l.rect(4, 7, 38, 27, "f4e0b4")
    for x in (4, 23):
        l.rect(x, 7, 1, 27, "fff6d8")
    l.rect(13, 7, 1, 27, "d8bc84"); l.rect(32, 7, 1, 27, "d8bc84"); l.rect(4, 32, 38, 2, "d8bc84")
    follaje(l, 14, 16, 8, 6, ("5c9c74", "74b484", "94cc94"), 2, 0.1); follaje(l, 32, 25, 7, 5, ("c88c54", "e0ac6c", "f0c88c"), 5, 0.1)
    l.contorno(X)
    for i in range(9):
        x, y = 13 + i * 2.3, 18 - 5 * math.sin(i / 8 * math.pi) + i * 0.8
        if i % 2 == 0:
            l.rect(round(x), round(y), 2, 1, ROJO[2])
    for x, y, c in ((12, 9, ROJO[2]), (32, 15, "3f7fb8")):
        t = Lienzo(46, 38); t.disco(x, y, 3.4, c); t.rect(x - 1, y + 4, 3, 2, c); t.punto(x, y + 6, c); t.disco(x, y, 1, "fff8e6"); t.contorno(X); l.pegar(t, 0, 0)
    return l


ESTRELLA = (".....o.....", "....oao....", "....oao....", "oooobaoooo.", "obaaaaaaco.", ".obaaaaco..", "..oaaaco...", ".obaaaaco..", ".obacocao..", ".oco..oco..", "..o....o...")
COL_ESTRELLA = dict(rosa=("f49cb0", "ffd4dc", "c8607c"), azul=("74b0dc", "c8e8f8", "3f78a8"), oro=("f4c85c", "fff0b0", "c0842c"), menta=("88cc9c", "d4f4d4", "4c9068"), lila=("b494dc", "e4d4f8", "7c5cac"))


def estrella(c):
    a, b, d = COL_ESTRELLA[c]
    return letras("\n".join(ESTRELLA), dict(o=X, a=a, b=b, c=d))


def frasco(w, h, tapa=True):
    """El vidrio va encima de las estrellas: solo bordes y brillos."""
    l = Lienzo(w, h)
    c = 6
    for y in range(c, h - 1):
        d = max(0, 6 - (y - c)) if y < c + 6 else max(0, 4 - (h - 2 - y))
        l.rect(1 + d, y, 1, 1, "bcdce4"); l.rect(w - 2 - d, y, 1, 1, "84b0c0")
        if y % 1 == 0 and c + 10 < y < h - 10:
            l.rect(4, y, 2, 1, "f4ffff"); l.rect(w - 6, y, 1, 1, "d8f0f4")
    l.rect(5, h - 2, w - 10, 1, "84b0c0")
    l.contorno(X)
    t = Lienzo(w, h)
    t.rect(6, 1, w - 12, 6, "c08c58"); t.rect(6, 1, w - 12, 1, "ecc48c"); t.rect(6, 5, w - 12, 2, "8a5a34"); t.rect(4, 7, w - 8, 2, ROJO[2]); t.contorno(X)
    l.pegar(t, 0, 0)
    return l


def o_jar():
    l = nuevo()
    l.rect(12, 11, 23, 24, "dceef0")
    for x, y, c in ((12, 24, "rosa"), (22, 25, "oro"), (17, 17, "azul"), (24, 15, "menta"), (12, 14, "lila")):
        l.pegar(estrella(c), x, y)
    l.pegar(frasco(27, 38), 10, 0)
    return l


def o_months():
    """El librito del mes: tapa crema con luna y dos corazones, y otro debajo."""
    l = nuevo()
    t = Lienzo(46, 38); t.rect(6, 24, 32, 9, "4c6c9c"); t.rect(6, 24, 32, 2, "7c9cc8"); t.rect(9, 27, 29, 4, "fff4dc"); t.rect(9, 29, 29, 1, "dcc498"); t.contorno(X); l.pegar(t, 0, 0)
    t = Lienzo(46, 38)
    t.rect(11, 3, 25, 25, "c85868"); t.rect(11, 3, 25, 1, "f09ca0"); t.rect(11, 3, 4, 25, "983848"); t.rect(34, 4, 2, 24, "983848"); t.rect(13, 28, 23, 2, "fff4dc")
    t.rect(17, 6, 15, 15, "38427e"); t.disco(24, 12, 4, "fbf4d8"); t.disco(26, 11, 3.3, "38427e"); corazoncito(t, 21, 15); t.punto(19, 8, "ffffff"); t.punto(29, 18, "ffffff"); t.rect(19, 23, 11, 2, ORO[2]); t.rect(28, 28, 3, 7, ORO[1])
    t.contorno(X); l.pegar(t, 0, 0)
    return l


def o_tree():
    return miniatura(4)


# ---------------------------------------------------------------- sobres rojos


def sobre_rojo(diseno, abierto=False):
    """Sobre vertical de 48x68. Abierto, la solapa queda levantada y se ve el forro dorado."""
    rampa = dict(fu=ROJO, koi=("6c1430", "9c2044", "c43458", "f07c94"), peony=("84203c", "b83454", "dc5870", "f8a0a8"), cafe=("6c1c1c", "9c3028", "c84c38", "f08c60"))[diseno]
    l = Lienzo(48, 84)
    y0 = 16
    l.rect(1, y0, 46, 66, rampa[2]); l.rect(1, y0, 1, 66, rampa[3]); l.rect(45, y0, 2, 66, rampa[1]); l.rect(1, y0 + 64, 46, 2, rampa[1])
    for y in range(y0, y0 + 64):
        for x in range(2, 45):
            if trama(x, y) < 0.08 + 0.16 * (y - y0) / 64:
                l.punto(x, y, rampa[1])
    cy = y0 + 42
    if diseno == "fu":
        for r in range(15):
            l.rect(24 - r, cy - 15 + r, 2 * r + 1, 1, ORO[1]); l.rect(24 - r, cy + 15 - r, 2 * r + 1, 1, ORO[1])
        for r in range(12):
            l.rect(24 - r, cy - 12 + r, 2 * r + 1, 1, rampa[1]); l.rect(24 - r, cy + 12 - r, 2 * r + 1, 1, rampa[1])
        FU = ("..#....####", ".###.......", "...#..####.", "..#...#..#.", ".###..####.", "#.#.#......", "..#..#####.", "..#..#.#.#.", "..#..#####.", "..#..#.#.#.", "..#..#####.")
        for j, q in enumerate(FU):
            for i, c in enumerate(q):
                if c == "#":
                    l.punto(19 + i, cy - 5 + j, ORO[2])
    elif diseno == "koi":
        for s, (a, b) in ((1, ("fff4e4", "f07c40")), (-1, (ORO[2], "e8603c"))):
            for i in range(26):
                t = i / 25
                x = 24 + s * (11 * math.cos(t * 2.7 + 0.3)); y = cy + s * (13 * math.sin(t * 2.7 + 0.3))
                g = 3.2 * math.sin(min(1, (1 - t) * 1.5 + 0.12) * math.pi * 0.62) * (0.4 + 0.6 * min(1, (1 - t) * 3))
                l.disco(x, y, max(0.7, g), b if i % 9 in (3, 4, 5) else a)
            for k in (-1, 0, 1, 2):
                a2 = 2.7 + 0.3 + 0.14 * k
                l.disco(24 + s * (11 + k * 1.6) * math.cos(a2 + 0.12), cy + s * 14 * math.sin(a2 + 0.16), 0.9, a)
            l.punto(24 + s * 10, cy + s * 6, X); l.punto(24 + s * 12, cy + s * 6, X)
        for x, y in ((8, cy - 14), (38, cy + 14), (9, cy + 13), (39, cy - 13)):
            l.rect(x - 2, y, 5, 1, ORO[2]); l.rect(x - 1, y - 2, 3, 1, ORO[1])
    elif diseno == "peony":
        for x, y, r in ((15, cy + 8, 7), (32, cy - 1, 8), (21, cy - 10, 6)):
            follaje(l, x - 5, y + 6, 5, 3, ("3c6c50", "5c9068", "88b480"), x, 0.1)
            for k, (c, q) in enumerate((("b8486c", 1), ("e88ca4", .82), ("fcc4cc", .56), ("fff0ec", .3))):
                for a in range(7):
                    an = a * 6.283 / 7 + k * 0.4
                    l.disco(x + r * q * 0.55 * math.cos(an), y + r * q * 0.45 * math.sin(an), r * q * 0.5, c)
            l.disco(x, y, 1.2, ORO[2])
    else:
        for k, (h, c) in enumerate(((20, "b85838"), (12, "7c8848"), (4, "547048"))):
            for x in range(2, 45):
                y = cy + 14 - h + round(4 * math.sin(x / 7 + k * 2.1))
                l.rect(x, y, 1, y0 + 62 - y, c)
        l.disco(33, cy - 12, 5, ORO[2]); l.disco(32, cy - 13, 3, ORO[3])
        for x, y in ((11, cy + 10), (23, cy + 14), (35, cy + 9)):
            l.rect(x, y - 13, 1, 13, "e8d4a8"); [l.linea([(x, y - 13), (x + dx, y - 13 + dy)], "38583c") for dx, dy in ((-4, 1), (4, 1), (-3, -2), (3, -2), (-3, 4), (4, 4))]
        for x, y in ((8, cy + 19), (17, cy + 21), (29, cy + 20), (39, cy + 21)):
            l.rect(x, y, 2, 2, ROJO[2]); l.rect(x + 2, y + 1, 2, 2, "e85048")
    l.rect(4, y0 + 60, 40, 1, ORO[1])
    if abierto:
        # solapa hacia arriba, con el forro dorado y la boca oscura
        l.rect(2, y0, 44, 3, "4c0c18")
        for j in range(15):
            a = round(j * 1.3); l.rect(1 + a, y0 - 1 - j, 46 - 2 * a, 1, ORO[2] if j % 4 else ORO[1])
            l.punto(1 + a, y0 - 1 - j, ORO[0]); l.punto(46 - a, y0 - 1 - j, ORO[0])
    else:
        for j in range(17):
            a = round(j * j / 17); l.rect(1 + a, y0 + j, 46 - 2 * a, 1, rampa[1] if j > 14 else rampa[2])
            l.punto(1 + a, y0 + j, ORO[1]); l.punto(46 - a, y0 + j, ORO[1])
            if a + 2 < 24: l.punto(2 + a, y0 + j, ORO[2]); l.punto(45 - a, y0 + j, ORO[0])
        l.rect(1, y0, 46, 1, rampa[3]); l.rect(17, y0 + 17, 14, 1, ORO[0])
        l.disco(23.5, y0 + 15, 5.4, ORO[0]); l.disco(23.2, y0 + 14.6, 4.6, ORO[1]); l.disco(23, y0 + 14.2, 3.4, ORO[2]); corazoncito(l, 20, y0 + 12, ROJO[1], ROJO[2])
    l.contorno(X)
    return l


def moneda_grande():
    l = Lienzo(16, 16)
    l.disco(7.5, 7.5, 6.5, ORO[0]); l.disco(7.3, 7.1, 5.9, ORO[1]); l.disco(7.1, 6.8, 4.4, ORO[2]); corazoncito(l, 4, 5, ORO[1], ORO[3]); l.rect(4, 2, 3, 1, ORO[3])
    l.contorno(X)
    return l


# ---------------------------------------------------------------- regalos


def regalo(papel, parte):
    """Caja de 60x44 y tapa de 66x32 con el moño. Se dibujan aparte para que la tapa salte."""
    base, sombra, luz, cinta, cintao = dict(rose=("f0a0b0", "c87088", "fcc8cc", ORO[2], ORO[0]), sky=("8cc4e0", "5c94bc", "c0e4f0", "fff4e0", "c8a878"), leaf=("8cb478", "5c8854", "bcd8a0", ROJO[2], ROJO[0]), night=("3c4684", "28305f", "5c68ac", "f0c8d8", "b07c98"))[papel]
    q = random.Random(5)

    def dibujo(l, x0, y0, w, h):
        if papel == "rose":
            for y in range(y0, y0 + h, 7):
                for x in range(x0 + (y // 7 % 2) * 5, x0 + w - 2, 10):
                    l.punto(x + 1, y + 2, ORO[2]); l.punto(x, y + 3, ORO[2]); l.punto(x + 2, y + 3, ORO[2]); l.punto(x + 1, y + 4, ORO[2]); l.punto(x + 1, y + 3, "fff4f0")
        elif papel == "sky":
            for y in range(y0 + 2, y0 + h - 3, 9):
                for x in range(x0 + 2 + (y // 9 % 2) * 7, x0 + w - 8, 15):
                    l.rect(x, y + 2, 8, 2, "f8ffff"); l.rect(x + 2, y, 4, 2, "f8ffff"); l.rect(x, y + 4, 8, 1, luz)
        elif papel == "leaf":
            for y in range(y0 + 1, y0 + h - 4, 8):
                for x in range(x0 + 2 + (y // 8 % 2) * 6, x0 + w - 5, 12):
                    l.rect(x, y + 2, 4, 2, "4c7848"); l.rect(x + 1, y + 1, 4, 1, "4c7848"); l.punto(x + 4, y, "4c7848"); l.punto(x + 2, y + 2, luz); l.rect(x + 5, y + 4, 2, 2, ROJO[2])
        else:
            for _ in range(w * h // 38):
                x, y = q.randrange(x0 + 1, x0 + w - 2), q.randrange(y0 + 1, y0 + h - 1)
                l.punto(x, y, "fff4c8" if q.random() < .7 else "a8b4ec")
            for x, y in ((x0 + 9, y0 + 8), (x0 + w - 12, y0 + h - 12)):
                if h > 20: l.estrella(x, y, "fff4c8", "ffffff")

    if parte == "caja":
        l = Lienzo(60, 44)
        l.rect(1, 1, 58, 42, base); dibujo(l, 1, 1, 58, 42); l.rect(55, 1, 4, 42, sombra); l.rect(1, 40, 58, 3, sombra); l.rect(1, 1, 58, 4, sombra); l.rect(1, 5, 1, 35, luz)
        l.rect(25, 1, 10, 42, cinta); l.rect(33, 1, 2, 42, cintao); l.rect(25, 1, 1, 42, "fffaf0")
    else:
        l = Lienzo(66, 34)
        l.rect(1, 19, 64, 14, base); dibujo(l, 1, 19, 64, 14); l.rect(1, 19, 64, 1, luz); l.rect(1, 20, 64, 1, luz); l.rect(1, 31, 64, 2, sombra); l.rect(62, 20, 3, 13, sombra)
        l.rect(28, 19, 10, 14, cinta); l.rect(36, 19, 2, 14, cintao); l.rect(28, 19, 1, 14, "fffaf0")
        for s in (-1, 1):
            for i, (a, b) in enumerate(((7, 11), (5, 13), (3, 14), (2, 15), (1, 16), (1, 17), (1, 17), (2, 17), (3, 17), (5, 16), (7, 14))):
                x = 33 + s * (i + 4) - (s < 0)
                l.rect(x, a, 1, b - a, cinta); l.punto(x, b - 1, cintao); l.punto(x, a, "fffaf0")
                if 2 < i < 8: l.rect(x, 7 + abs(i - 5) // 2, 1, 5 - abs(i - 5), cintao)
            for i in range(9):
                l.rect(33 + s * (3 + i) - (s < 0), 14 + i // 2, 2, 3, cinta); l.punto(33 + s * (3 + i), 16 + i // 2, cintao)
        l.rect(29, 7, 8, 10, cinta); l.rect(29, 7, 8, 1, "fffaf0"); l.rect(35, 8, 2, 9, cintao); l.rect(29, 15, 8, 2, cintao)
    l.contorno(X)
    return l


# ---------------------------------------------------------------- árbol


def arbol(etapa, flor=False):
    """De semilla a árbol grande: 120x96, con el pie en (60, 92). En flor, todo de rosa."""
    l = Lienzo(120, 96)
    T, TL, TO = "7a4c34", "a87048", "4c2c24"
    H = ("2f6048", "488454", "6cac60", "a0d078") if not flor else ("a04c78", "d8789c", "f4a8c0", "ffe0e8")
    base = 92
    for x in range(40, 81):
        d = abs(x - 60) / 20
        if d < 1:
            h = round(4 * (1 - d * d)); l.rect(x, base - h + 3, 1, h + 1, "6c4430"); l.punto(x, base - h + 3, "94643c")
    if etapa == 0:
        l.rect(58, base - 3, 4, 3, "c08c58"); l.punto(58, base - 3, "e8bc84"); return l
    if etapa == 1:
        l.rect(59, base - 10, 2, 9, H[1])
        for s in (-1, 1):
            for i in range(6):
                l.rect(59 + s * (i + 1), base - 11 - round(3 * math.sin(i / 5 * 3)), 1, 3, H[2 if i % 3 else 3])
        l.contorno(X); return l
    alto = (0, 0, 24, 36, 48, 58, 66)[etapa]
    grueso = (0, 0, 1, 2, 3, 4, 5)[etapa]
    copas = {2: ((60, 24, 9, 7),), 3: ((60, 36, 15, 11), (52, 30, 8, 6), (69, 31, 8, 6)), 4: ((60, 49, 20, 14), (45, 40, 12, 9), (76, 41, 12, 9)),
             5: ((60, 60, 25, 16), (39, 48, 16, 11), (82, 49, 16, 11), (60, 45, 22, 10)), 6: ((60, 70, 30, 17), (34, 55, 20, 14), (87, 56, 20, 14), (60, 52, 28, 13), (45, 68, 18, 12), (77, 67, 18, 12))}[etapa]
    ramas = Lienzo(120, 96)
    for y in range(alto):
        a = grueso + round(3 * max(0, 1 - y / 9) * (etapa > 2)); cx = 60 + round(1.5 * math.sin(y / 13))
        ramas.rect(cx - a, base - y, 2 * a + 1, 1, T); ramas.rect(cx - a, base - y, max(1, a // 2 + 1), 1, TL); ramas.punto(cx + a, base - y, TO)
        if y % 7 == 3 and a > 2: ramas.punto(cx + (y % 3) - 1, base - y, TO)
    if etapa > 3:
        for x, y, *_ in copas[1:3]:
            ramas.linea([(60, base - alto * 0.55), (x, base - y)], T, 3); ramas.linea([(60, base - alto * 0.55 - 1), (x, base - y - 1)], TL, 1)
    ramas.contorno(X); l.pegar(ramas, 0, 0)
    c = Lienzo(120, 96)
    for i, (x, y, rx, ry) in enumerate(copas):
        follaje(c, x, base - y, rx, ry, H, 3 + i, 0.05, 0.1)
    c.contorno("1c3c34" if not flor else "6c2850"); l.pegar(c, 0, 0)
    q = random.Random(etapa + flor)
    pts = [(x, y) for x in range(12, 110) for y in range(4, 80) if c.hay(x, y) and c.hay(x + 3, y + 3) and c.hay(x - 3, y - 3)]
    if flor:
        for x, y in q.sample(pts, min(len(pts), 14 + etapa * 6)):
            l.estrella(x, y, "fff4f4", "f4c85c")
    elif etapa > 3:
        # frutos rojos: corazones chicos
        for x, y in q.sample(pts, 5 + (etapa - 4) * 4):
            for a, b in ((0, 0), (2, 0), (0, 1), (1, 1), (2, 1), (1, 2)): l.punto(x + a, y + b, "e0445a")
            l.punto(x, y, "ffb8b0")
    return l


def miniatura(etapa):
    l = nuevo()
    l.rect(22, 20, 4, 15, "7a4c34"); l.rect(22, 20, 1, 15, "a87048"); l.contorno(X)
    c = Lienzo(46, 38)
    for i, (x, y, a, b) in enumerate(((23, 15, 13, 9), (13, 19, 8, 6), (34, 19, 8, 6), (23, 9, 9, 6))):
        follaje(c, x, y, a, b, ("2f6048", "488454", "6cac60", "a0d078"), 3 + i, 0.05, 0.1)
    c.contorno("1c3c34"); l.pegar(c, 0, 0)
    for x, y in ((14, 17), (22, 11), (30, 19), (23, 19)):
        corazoncito(l, x - 3, y - 2) if (x, y) == (23, 19) else [l.punto(x + a, y + b, "e0445a") for a, b in ((0, 0), (2, 0), (0, 1), (1, 1), (2, 1), (1, 2))]
    t = Lienzo(46, 38); t.rect(3, 28, 10, 8, "74acc8"); t.rect(3, 28, 10, 1, "c0e4f0"); t.rect(3, 34, 10, 2, "4c7898"); t.linea([(13, 32), (17, 27)], "74acc8", 2); t.rect(16, 25, 3, 2, "94c8dc"); t.linea([(4, 27), (7, 24), (11, 27)], "4c7898"); t.contorno(X); l.pegar(t, 0, 0)
    l.rect(13, 36, 22, 1, "68a458")
    return l


def regadera():
    l = Lienzo(30, 24)
    bloque(l, 8, 9, 14, 13, ("4c7898", "74acc8", "94c8dc", "d8f0f8")); l.linea([(8, 18), (3, 9)], "74acc8", 3); l.rect(1, 6, 5, 3, "94c8dc"); l.linea([(10, 8), (14, 3), (20, 3), (25, 8), (25, 15), (22, 18)], "4c7898", 2)
    corazoncito(l, 12, 13); l.contorno(X)
    return l


def gota():
    return letras("..o..\n.owo.\n.obo.\nowbbo\nobbbo\n.ooo.", dict(o="2f5c88", w="e0f8ff", b="74bce4"))


# ---------------------------------------------------------------- viaje

# Mapas físicos, sin fronteras: la costa, los montes y los ríos alrededor de las ciudades del viaje.
CHINA = [[(94, 43), (126, 43), (126, 39.7), (124.3, 39.9), (121.3, 38.8), (121.9, 40.6), (120.8, 40.7), (119.5, 39.8), (118, 39.2), (117.7, 38.5), (118.9, 37.8), (119.2, 37.2), (120.7, 37.8), (122.6, 37.3), (122.3, 36.9), (120.4, 36), (119.3, 35),
          (120.3, 34.2), (121, 32.7), (121.9, 31.8), (121.8, 30.9), (120.8, 30.3), (122, 29.9), (121.6, 28.4), (120.6, 27.4), (119.7, 26.5), (119.3, 25.4), (118.1, 24.4), (117, 23.6), (115, 22.8), (113.6, 22.2), (112, 21.8), (110.6, 21.3),
          (110.4, 20.3), (109.8, 20.5), (109.8, 21.5), (108.3, 21.6), (107, 20.9), (105.8, 19), (106.2, 17), (94, 17)],
         [(108.7, 19.4), (109.7, 20), (111, 19.7), (110.4, 18.7), (109, 18.4)], [(121.5, 25.3), (120.1, 23.5), (120.8, 22), (121.4, 23.3), (122, 25)]]
COLOMBIA = [[(-65, 2), (-78.3, 2), (-77.2, 3.8), (-77.5, 5.5), (-77.3, 6.8), (-77.9, 7.2), (-78.4, 8.1), (-81, 7.4), (-81, 9), (-79.6, 9.6), (-78, 9.4), (-77.3, 8.6), (-76.8, 8), (-76.8, 8.7), (-76, 9.4), (-75.6, 10.5), (-74.9, 11.1), (-74.2, 11.35),
             (-73, 11.4), (-72, 12.2), (-71.3, 12.4), (-71.3, 11.8), (-72, 11.1), (-71.7, 10.4), (-71.1, 9.4), (-71.2, 10.9), (-70.2, 11.6), (-69, 11.5), (-68, 10.6), (-65, 10.6)]]
# Medidas y encuadre de cada mapa. js/togetherPages.js usa los mismos números para poner los pines.
MAPAS = dict(cn=(CHINA, 170, 120, 95, 42, 5.6, 5), co=(COLOMBIA, 170, 120, -80, 12.8, 12.4, 12))


def mapa(p):
    pts, W, H, lon0, lat0, kx, ky = MAPAS[p]
    l = Lienzo(W, H)
    for y in range(H):
        for x in range(W):
            l.punto(x, y, "9cd0dc" if trama(x, y) > 0.1 else "b4dfe4")
    m = Lienzo(W, H)
    for pol in pts:
        m.d.polygon([((x - lon0) * kx, (lat0 - y) * ky) for x, y in pol], fill=(1, 1, 1, 255))
    tierra = ("cfa868", "e4c488", "f4dfae") if p == "cn" else ("6c9c5c", "94c078", "bcdc98")
    for y in range(H):
        for x in range(W):
            if m.hay(x, y):
                borde = y < H - 2 and (not m.hay(x, y + 1) or not m.hay(x, y + 2))
                l.punto(x, y, tierra[0] if borde else tierra[2] if y and not m.hay(x, y - 1) or trama(x, y) < 0.14 else tierra[1])
            elif any(m.hay(x + a, y + b) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                l.punto(x, y, "3c5868")
            elif any(m.hay(x + a, y + b) for a, b in ((3, 0), (-3, 0), (0, 3), (0, -3))) and (x + y) % 2:
                l.punto(x, y, "d8f0f0")
    def monte(lon, lat, c=("8a7058", "b89870", "f8f4e4")):
        x, y = round((lon - lon0) * kx), round((lat0 - lat) * ky)
        for j in range(6): l.rect(x - j, y + j, j + 1, 1, c[1]); l.rect(x + 1, y + j, j, 1, c[0])
        l.rect(x - 1, y + 1, 2, 1, c[2]); l.punto(x, y, c[2])
    def rio(ps, c="7cc0d4"):
        l.linea([((a - lon0) * kx, (lat0 - b) * ky) for a, b in ps], c)
    if p == "cn":
        rio(((92, 33), (97, 31), (100, 27), (105, 29), (110, 30.5), (114, 30.3), (118, 31.5), (121, 31.8))); rio(((97, 35), (103, 36), (106, 39.5), (111, 40), (111, 35), (115, 35), (118.5, 37.6)))
        for a in ((97, 33), (99.5, 36.5), (100.5, 30), (99, 26), (102.5, 27), (107.5, 32.7), (113, 38.5), (116, 29), (117.5, 27.6), (108, 26.5), (112, 25.4), (105, 36.8)): monte(*a)
        for a, b in ((103, 41), (106, 41.5), (99, 40.8), (110, 41)): l.rect(round((a - lon0) * kx), round((lat0 - b) * ky), 5, 1, "cfa868")
        for a, b in ((110, 23), (101, 22.5), (114, 24.4), (119, 29), (121, 24)): follaje(l, round((a - lon0) * kx), round((lat0 - b) * ky), 4, 3, ("7c9c58", "98b86c", "bcd48c"), round(a), 0.1)
    else:
        rio(((-76, 2), (-75, 4), (-74.4, 7), (-74.2, 9), (-74.8, 11))); rio(((-73, 6.9), (-70, 7), (-67.6, 6.2), (-67.6, 3)))
        for a in ((-76.4, 7), (-76.3, 5.6), (-76.4, 3.6), (-72.9, 7.4), (-72.4, 6.4), (-74.9, 3.4), (-73.6, 10.9), (-72.9, 9.6), (-71, 8.7), (-69.8, 9.4)): monte(*a, ("4c7848", "74a060", "e4f0d0"))
        for a, b in ((-70, 3.6), (-72, 4.4), (-71, 5.6), (-69, 5), (-68, 8), (-77.4, 7.9), (-79, 8.8), (-75.6, 8.2)): follaje(l, round((a - lon0) * kx), round((lat0 - b) * ky), 4, 3, ("4c7c48", "6c9c58", "8cbc6c"), round(a * 3), 0.1)
    return l


def sello(ciudad):
    """Escena de 28x22 para el sello de cada ciudad."""
    l = Lienzo(28, 22)
    def cielo(*c):
        for y in range(22): l.rect(0, y, 28, 1, c[min(len(c) - 1, y * len(c) // 22)])
    def torre(x, base, pisos, w, a="c84c40", t="4c5868"):
        for k in range(pisos):
            q = w - k; l.rect(x - q // 2, base - 3 * k - 2, q, 2, a); l.rect(x - q // 2 - 1, base - 3 * k - 3, q + 2, 1, t)
        l.rect(x, base - 3 * pisos - 2, 1, 2, ORO[2])
    def loma(y, a, p, c, f=0):
        for x in range(28): h = y + round(a * math.sin(x / p + f)); l.rect(x, h, 1, 22 - h, c)
    def agua(y, c, b):
        l.rect(0, y, 28, 22 - y, c); [l.rect(x, y + 2 + (x * 7) % max(1, 20 - y), 4, 1, b) for x in range(1, 27, 6)]
    if ciudad == "hangzhou": cielo("f8c8a8", "fce0bc"); loma(12, 2, 4, "8c9cb4"); torre(20, 15, 3, 7); agua(15, "7cb4cc", "d4f0f0"); l.rect(5, 16, 8, 2, "7a4c34"); l.rect(7, 13, 4, 1, "c08c58"); l.rect(8, 14, 1, 2, "7a4c34")
    elif ciudad == "wuzhen": cielo("c4dce8", "e4f0ec"); [(l.rect(x, 7, 8, 9, "f4ece0"), l.rect(x - 1, 5, 10, 2, "4c5464"), l.rect(x + 3, 10, 2, 3, "8a4a34")) for x in (1, 19)]; agua(15, "689c94", "b8dcd0"); [l.punto(x, 15 - round(5 * math.sin((x - 8) / 11 * math.pi)), c) or l.rect(x, 15 - round(5 * math.sin((x - 8) / 11 * math.pi)), 1, 2, "a8a49c") for x in range(8, 20) for c in ("a8a49c",)]; l.rect(9, 5, 1, 3, ROJO[2]); l.rect(18, 5, 1, 3, ROJO[2])
    elif ciudad == "suzhou": cielo("d8ecd8", "f0f4e0"); l.rect(0, 5, 28, 13, "fcf8ec"); l.rect(0, 4, 28, 1, "4c5464"); l.disco(14, 12, 6, "4c5464"); l.disco(14, 12, 5, "a8d4c0"); follaje(l, 15, 13, 4, 3, ("488454", "6cac60", "a0d078"), 2, 0.1); l.rect(0, 18, 28, 4, "b8b0a0"); l.rect(3, 9, 2, 8, "5c9c54"); l.rect(24, 8, 2, 9, "5c9c54")
    elif ciudad == "shanghai": cielo("2c3468", "5c4c8c", "c0688c"); [l.rect(x, y, w, 18 - y, "1c2348") for x, y, w in ((1, 11, 4), (6, 8, 3), (18, 5, 4), (23, 9, 4))]; l.rect(13, 3, 1, 15, "d88cb0"); l.disco(13, 13, 2.5, "e8608c"); l.disco(13, 7, 1.5, "f49cb8"); l.rect(11, 15, 1, 3, "d88cb0"); l.rect(15, 15, 1, 3, "d88cb0"); [l.punto(x, y, "ffe08c") for x, y in ((2, 13), (7, 10), (19, 8), (20, 12), (24, 12), (25, 15))]; agua(18, "28305f", "e88ca8")
    elif ciudad == "cartagena": cielo("7cc8e4", "c0e8f0"); l.rect(3, 7, 9, 11, "f4b03c"); l.rect(14, 5, 10, 13, "e8604c"); [(l.rect(x, y, 2, 3, "3a5a78"), l.rect(x - 1, y + 3, 4, 1, "fff4e0")) for x, y in ((5, 9), (9, 9), (16, 8), (20, 8))]; l.rect(18, 14, 3, 4, "2f7f8c"); l.rect(6, 14, 3, 4, "2f7f8c"); l.rect(3, 6, 9, 1, "b84c38"); l.rect(14, 4, 10, 1, "a83c38"); l.rect(0, 18, 28, 4, "d8b888"); [l.punto(x, 12, "e07ca0") for x in range(14, 24, 2)]
    elif ciudad == "santamarta": cielo("68b8dc", "a8dcec"); loma(8, 3, 5, "e8f0f0"); loma(11, 3, 5, "5c8c74"); agua(14, "38a4b4", "b8f0e8"); l.rect(0, 19, 28, 3, "f4dca4"); l.linea([(22, 19), (20, 9)], "7a5238", 1); [l.linea([(20, 9), (20 + a, 9 + b)], "2f7048") for a, b in ((-5, 2), (-4, -2), (5, 1), (4, -2), (1, 4))]
    elif ciudad == "medellin": cielo("8cc4e4", "d8ecec"); loma(9, 3, 4, "5c8c5c", 1); [l.rect(x, 12 + x % 3, 3, 7, c) for x, c in zip(range(1, 27, 4), ("d87850", "f0b878", "c85848", "e8d0a0", "d87850", "f0b878", "c85848"))]; l.linea([(0, 3), (27, 9)], "3c4858"); [(l.rect(x, y, 4, 3, "f4f4ec"), l.rect(x, y + 1, 4, 1, "6cacc8")) for x, y in ((6, 6), (18, 8))]; l.rect(0, 19, 28, 3, "4c7848")
    elif ciudad == "guatape": cielo("94d0ec", "dcf0f0"); loma(14, 1, 4, "5c9c5c"); [l.rect(14 - w, 4 + j, 2 * w, 1, "988c84" if j % 3 else "84786f") for j, w in enumerate((2, 4, 5, 6, 6, 7, 7, 7, 8, 8, 8, 8))]; [l.rect(13 + (j % 2), 4 + j, 1, 1, "f8f4e4") for j in range(12)]; agua(16, "3f94a8", "b8e8e4")
    elif ciudad == "salento": cielo("a8dce8", "e4f4e8"); loma(12, 2, 6, "88bc74"); loma(16, 1, 4, "5c9c54", 2); [(l.rect(x, y, 1, 18 - y, "e8dcc0"), [l.linea([(x, y), (x + a, y + b)], "38703c") for a, b in ((-3, 1), (3, 1), (-2, -2), (2, -2))]) for x, y in ((6, 4), (14, 7), (22, 3))]
    elif ciudad == "bogota": cielo("98b4cc", "d0dce4"); loma(6, 3, 5, "4c7060"); l.rect(12, 2, 4, 3, "f8f4ec"); l.rect(13, 1, 1, 1, "f8f4ec"); [(l.rect(x, 11, 6, 8, c), l.rect(x, 10, 6, 1, "a04c38"), l.rect(x + 2, 13, 2, 3, "4c3428")) for x, c in ((1, "e8c45c"), (8, "6c9cc0"), (15, "d87058"), (21, "88ac70"))]; l.rect(0, 19, 28, 3, "a8a098")
    elif ciudad == "villadeleyva": cielo("78bce4", "c8e8f0"); loma(8, 3, 6, "a89068"); l.rect(3, 11, 22, 6, "fcf8f0"); l.rect(2, 10, 24, 1, "b85c40"); l.rect(11, 6, 6, 11, "f8f4ec"); l.rect(12, 4, 4, 2, "f8f4ec"); l.rect(13, 3, 2, 1, "b85c40"); l.rect(13, 13, 2, 4, "5c3c2c"); [l.rect(x, 13, 2, 2, "3c6c54") for x in (5, 21)]; l.rect(0, 17, 28, 5, "c8bca4"); [l.punto(x, 18 + x % 3, "a89c88") for x in range(0, 28, 2)]
    elif ciudad == "guangzhou": cielo("503c78", "b45c80", "f0a078"); [l.rect(14 - w // 2, 3 + j, w, 1, "f4a8c0" if j % 2 else "c86c94") for j, w in enumerate((1, 1, 5, 5, 4, 4, 3, 3, 3, 3, 4, 4, 5, 6, 7))]; [l.rect(x, y, 4, 18 - y, "38285c") for x, y in ((1, 11), (6, 14), (19, 12), (24, 9))]; agua(18, "4c3868", "f4b0a0")
    elif ciudad == "guilin": cielo("d4e4ec", "f4ece0"); [[l.rect(cx - round(w * (1 - (j / h) ** 2.2) ** .5), 16 - j, 2 * round(w * (1 - (j / h) ** 2.2) ** .5), 1, c) for j in range(h)] for cx, h, w, c in ((5, 11, 4, "9cb4b4"), (21, 13, 5, "9cb4b4"), (13, 9, 4, "5c8c7c"), (26, 7, 3, "5c8c7c"))]; agua(16, "88bcb8", "dcf0e8"); l.rect(6, 18, 9, 1, "6c4830"); l.rect(10, 15, 1, 3, "3c3430"); l.rect(9, 14, 3, 1, "d8b878")
    elif ciudad == "chengdu": cielo("c0dc98", "dcecb8"); [l.rect(x, 0, 2, 20, c) for x, c in ((2, "6ca858"), (7, "88bc6c"), (22, "6ca858"), (26, "88bc6c"))]; l.disco(14, 9, 5, "fcfcf4"); l.disco(9.5, 5, 1.7, "2c2830"); l.disco(18.5, 5, 1.7, "2c2830"); l.disco(12, 9, 1.3, "2c2830"); l.disco(16, 9, 1.3, "2c2830"); l.rect(13, 11, 2, 1, "2c2830"); l.disco(14, 18, 5, "2c2830"); l.rect(11, 17, 7, 5, "fcfcf4"); l.rect(0, 20, 28, 2, "5c8c4c")
    elif ciudad == "xian": cielo("f0b878", "f8dca8"); l.rect(0, 12, 28, 8, "8c7c74"); [l.rect(x, 11, 2, 1, "8c7c74") for x in range(0, 28, 4)]; l.rect(11, 15, 6, 5, "3c3034"); torre(14, 12, 2, 13, "b84438", "4c5c54"); [l.rect(x, 14, 3, 1, "a89890") for x in (2, 7, 20, 24)]; l.rect(0, 20, 28, 2, "c8a070")
    else: cielo("88c4e0", "d8ecec"); l.rect(4, 13, 20, 2, "fcf8f0"); l.rect(2, 15, 24, 2, "ece4d8"); [(l.rect(14 - w // 2, y, w, 2, "3c5ca8"), l.rect(14 - w // 2 + 1, y + 2, w - 2, 2, "c84438")) for y, w in ((3, 7), (6, 11), (9, 15))]; l.rect(13, 1, 2, 2, ORO[2]); l.rect(0, 17, 28, 5, "b8b0a4"); l.rect(12, 13, 4, 9, "d8d0c4")
    return l


# ---------------------------------------------------------------- lo demás


def caballete():
    """Decoración: el dibujo enmarcado sobre un caballete. 36x42; el hueco del dibujo (32x24) empieza en (2, 3)."""
    l = Lienzo(36, 42)
    M, ML, MO = "9a6038", "d09c64", "6a3c24"
    l.linea([(17, 26), (17, 34)], MO, 2)
    for s, x0, x1 in ((1, 8, 4), (-1, 27, 31)):
        l.linea([(x0, 26), (x1, 40)], M, 2); l.linea([(x0, 26), (x1, 40)], ML, 1)
    l.rect(7, 34, 22, 1, MO)
    l.rect(1, 2, 34, 26, "c88c4c"); l.rect(1, 2, 34, 1, "f0c484"); l.rect(1, 2, 1, 26, "f0c484"); l.rect(1, 27, 34, 1, "8a5430"); l.rect(34, 3, 1, 25, "8a5430"); l.rect(2, 3, 32, 24, "fff6e2")
    l.rect(4, 28, 28, 2, M); l.rect(4, 28, 28, 1, ML)
    l.contorno(X)
    return l


def tarjeta_caballete():
    l = caballete()
    for y in range(3, 27):
        l.rect(2, y, 32, 1, "a8d8ec" if y < 14 else "88c478")
    l.disco(27, 8, 2, "ffd45c")
    for x in range(2, 34): h = round(3 + 2 * math.sin(x / 4)); l.rect(x, 14 - h, 1, h, "5c9c68")
    corazoncito(l, 14, 13)
    return l


def candado():
    l = Lienzo(18, 20)
    l.linea([(5, 9), (5, 4), (7, 2), (10, 2), (12, 4), (12, 9)], "a8a4b0", 2); bloque(l, 2, 9, 14, 9, ORO); corazoncito(l, 6, 11, ROJO[1], ROJO[2]); l.contorno(X)
    return l


def huella_oro():
    l = Lienzo(14, 13); huella(l, 6, 6, "f0a8b4"); l.contorno("8c3050"); return l


def visita():
    """Lo que queda en el piso del cuarto después de una visita: huellas y un regalito. 34x18."""
    l = Lienzo(34, 18)
    for x, y in ((5, 11), (13, 5)):
        t = Lienzo(34, 18); huella(t, x, y, "f0a8b4"); t.contorno("8c3050"); l.pegar(t, 0, 0)
    t = Lienzo(34, 18)
    bloque(t, 20, 8, 12, 9, ("b05878", "e88ca4", "f4a8b8", "fccbd0")); t.rect(25, 8, 3, 9, ORO[2]); t.rect(23, 5, 3, 3, ORO[1]); t.rect(27, 5, 3, 3, ORO[1]); t.punto(26, 7, ORO[3]); t.contorno(X); l.pegar(t, 0, 0)
    return l


def petalo():
    return letras(".oo.\noppo\n.opo\n..o.", dict(o="c8608c", p="ffc8d8"))


def pincel(tipo):
    l = Lienzo(14, 14)
    if tipo == "goma":
        for i in range(7): l.rect(8 - i, 2 + i, 4, 2, "f49cac" if i > 3 else "74b0dc")
    elif tipo == "balde":
        l.rect(3, 5, 8, 7, "94a0b4"); l.rect(3, 5, 8, 2, "3f8fc8"); l.rect(4, 6, 1, 6, "d8e0ec"); l.linea([(3, 5), (5, 2), (8, 2), (10, 5)], "5c6478"); l.rect(11, 6, 1, 4, "3f8fc8")
    elif tipo == "volver":
        l.linea([(4, 4), (9, 4), (11, 6), (11, 9), (9, 11), (4, 11)], ROJO[2], 2); l.rect(2, 4, 1, 2, ROJO[2]); l.rect(3, 3, 1, 4, ROJO[2]); l.rect(4, 2, 1, 6, ROJO[2])
    else:
        g = 2 if tipo == "gordo" else 0
        for i in range(9): l.rect(10 - i, 2 + i, 2 + g // 2, 2, "f4c85c" if i < 6 else "f0dcb8" if i < 8 else "2c2830")
        if g: l.rect(1, 9, 4, 3, "2c2830")
    l.contorno(X)
    return l


def main():
    for n, f in dict(envelopes=o_envelopes, gifts=o_gifts, drawings=o_drawings, openwhen=o_openwhen, skies=o_skies, visits=o_visits, trip=o_trip, jar=o_jar, tree=o_tree, months=o_months, moneda=moneda_grande, regadera=regadera, gota=gota, candado=candado, huella=huella_oro, petalo=petalo, visita=visita).items():
        f().guardar(f"ui/together/{n}.png")
    for d in ("fu", "koi", "peony", "cafe"):
        sobre_rojo(d).guardar(f"ui/together/sobre_{d}.png"); sobre_rojo(d, True).guardar(f"ui/together/sobre_{d}_abierto.png")
    for p in ("rose", "sky", "leaf", "night"):
        for q in ("caja", "tapa"): regalo(p, q).guardar(f"ui/together/regalo_{p}_{q}.png")
    for e in range(7):
        arbol(e).guardar(f"ui/together/arbol_{e}.png")
        if e > 1: arbol(e, True).guardar(f"ui/together/arbol_{e}_flor.png")
    for c in COL_ESTRELLA: estrella(c).guardar(f"ui/together/estrella_{c}.png")
    frasco(74, 92).guardar("ui/together/frasco.png")
    for p in MAPAS: mapa(p).guardar(f"ui/together/mapa_{p}.png")
    for c in "hangzhou wuzhen suzhou shanghai cartagena santamarta medellin guatape salento bogota villadeleyva guangzhou guilin chengdu xian beijing".split(): sello(c).guardar(f"ui/together/sello_{c}.png")
    for t in ("fino", "gordo", "goma", "balde", "volver"): pincel(t).guardar(f"ui/together/dibujo_{t}.png")
    caballete().guardar("tienda/deco_dibujo_juntos.png"); tarjeta_caballete().guardar("tienda/deco_dibujo_juntos_muestra.png")


if __name__ == "__main__":
    main()
