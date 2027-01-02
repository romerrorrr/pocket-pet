"""Los comunes, los poco comunes y los objetos perdidos de Matcha Lake (Qingshan, en Hangzhou).

Cada uno lleva aquí mismo sus datos; los raros en adelante están en peces_matcha_raros.py, que también escribe
js/pecesMatcha.js.

Uso: python3 herramientas/arte/peces_matcha_raros.py [id ...]
"""

import math

from formas import Lienzo, elipse, tubo
from pez import (
    X, _ojito, aleta, barras, cabeza, camaron, caracol, cangrejo, junta, linea, manchas, mezcla, motas, rana, raya,
    recortar, ruido,
)
from pez import pez as _pez
from peces_2027 import flor5, r, sobre_cuerpo
from peces_otono import hoja, ojo
from ropa import forma

MATCHA = {}
TE = r("3c5a24 5c8434 84ac48 b0cf6c dcec a4".replace(" a4", "a4"))
CREMA = r("b09c78 d8c8a4 efe4c8 fbf6e6")
CONTRA = r("5c8434 84ac48 b0cf6c")


def m(id, nombre, rareza, cm, fuerza, estilo, nota="", hora=None, lluvia=False, estacion=None):
    """Registra un pez con sus datos. hora = "amanecer noche"; estacion = una sola."""
    def f(fn):
        assert id not in MATCHA, id
        cuando = {}
        if hora:
            cuando["hora"] = hora.split()
        if lluvia:
            cuando["lluvia"] = True
        if estacion:
            cuando["estacion"] = estacion
        MATCHA[id] = (fn, dict(id=id, nombre=nombre, rareza=rareza, cm=cm, fuerza=fuerza, estilo=estilo, cuando=cuando, nota=nota))
        return fn
    return f


def en(F, t, v):
    return int(F.px(t)), int(F.top(t) + (F.bot(t) - F.top(t)) * v)


def pez(L, H, *a, delante=None, **k):
    """El pez de siempre, con más volumen: brillo en el lomo, sombra en la panza y en la base de la cola."""
    def pulir(l, F):
        if H >= 10:
            for i in range(int(L)):
                t = (i + 0.5) / L
                x, y0, y1 = int(F.px(0)) + i, int(round(F.top(t))), int(round(F.bot(t)))
                oscuros = [y1 - 1] + ([y1 - 2] if H >= 16 and (x + y1) % 2 and 0.2 < t < 0.9 else [])
                if t > 0.93:
                    oscuros = range(y0, y1)
                for y in oscuros:
                    if l.hay(x, y):
                        l.punto(x, y, mezcla(l.p[x, y], X, 0.2))
                y = y0 + 2 + (H >= 18)
                if (0.32 < t < 0.5 or 0.55 < t < 0.6) and l.hay(x, y):
                    l.punto(x, y, mezcla(l.p[x, y], "fffff0", 0.5))
        if delante:
            delante(l, F)
    return _pez(L, H, *a, delante=pulir, **k)


def caja(l, x, y, w, h, R, esquina=1):
    """Un bloque con luz arriba y a la izquierda. R de oscuro a claro (3)."""
    for j in range(h):
        for i in range(w):
            if min(i, w - 1 - i) + min(j, h - 1 - j) < esquina:
                continue
            l.punto(x + i, y + j, R[2] if j < 2 or i < 1 else R[0] if j > h - 3 or i > w - 3 else R[1])


def colita(l, x, y, L, H, R, orla=None):
    """Una cola de pez suelta, para los que son un objeto."""
    aleta(l, [(x, y - 2), (x + L * 0.45, y - H * 0.5), (x + L, y - H), (x + L * 0.8, y), (x + L, y + H), (x + L * 0.45, y + H * 0.5), (x, y + 2)], (x, y), R, 6, orla)


def aletita(l, x, y, w, h, R, s=1):
    aleta(l, [(x, y), (x + w * 0.9, y + s * h * 0.4), (x + w, y + s * h), (x + w * 0.3, y + s * h * 0.8)], (x, y), R, 5)


def contornear(l, c=X):
    """El contorno, con aire alrededor para que no se corte en la orilla del lienzo."""
    n = Lienzo(l.w + 4, l.h + 4)
    n.pegar(l, 2, 2)
    n.contorno(c)
    return n


def cipres(l, x, y, h, R):
    """Un cipresito en punta sobre el lomo: luz a la izquierda, sombra a la derecha."""
    for k in range(int(h) + 1):
        a = k * 0.4
        for i in range(-round(a), round(a) + 1):
            l.punto(x + i, y - h + k, R[2] if i <= -a * 0.3 and (k + i) % 4 else R[0] if i > a * 0.45 or (k + i) % 4 == 0 else R[1])


def cara(l, x, y, h=4, rubor=None):
    ojo(l, int(x), int(y), h)
    if rubor:
        l.rect(int(x) + 3, int(y) + h + 1, 3, 2, rubor)


# ================================================================ Objetos perdidos (0)
@m("batidor_perdido", "A lost tea whisk…", 0, None, 0.05, "tranquilo", "Someone's matcha is still lumpy")
def _():
    l = Lienzo(44, 30)
    B = r("7c5a2c b08a48 d8b870 f2dc9c")
    for i in range(9):
        y = 5 + i * 2
        l.linea([(16, 13 + (i - 4) * 0.6), (26, y), (36, 7 + i * 1.5)], B[3] if i % 2 else B[2])
    tubo(l, [(4, 13, 4.4), (15, 13, 4.4)], B, lambda u, v, s, t: B[0] if int(s) == 6 else None, recta=True)
    l.rect(15, 8, 2, 11, "3c5a24")
    for y in range(8, 19, 3):
        l.rect(15, y, 2, 1, "84ac48")
    for x, y in ((34, 9), (35, 14), (33, 18)):
        l.rect(x, y, 3, 2, "a8cc5c")
    l = contornear(l, X)
    return recortar(l)


@m("lata_matcha", "An empty matcha tin…", 0, None, 0.05, "tranquilo", "It still smells amazing")
def _():
    l = Lienzo(30, 34)
    T = r("2c4a24 44703a 64984c 94c064")
    caja(l, 5, 9, 18, 21, T[:3], 1)
    caja(l, 4, 4, 20, 6, r("9c7c3c d8b860 f4e09c"), 1)
    l.rect(8, 15, 12, 10, "f6f0dc")
    hoja(l, 10, 23, -50, 9, 5, r("3c6a2c 5c9440 94c85c"))
    l.contorno(X)
    return recortar(l)


@m("pala_kayak", "A kayak paddle…", 0, None, 0.15, "pesado", "So that's why they were going in circles")
def _():
    l = Lienzo(56, 24)
    l.linea([(12, 16), (42, 7)], "2c3444", 3)
    l.linea([(12, 15), (42, 6)], "5c6c84", 1)
    for x, y, g in ((9, 17, -16), (45, 6, -16)):
        elipse(l, x, y, 7.4, 3.8, r("a83c1c e8642c fc9448 ffc88c"), giro=g)
    l.contorno(X)
    return recortar(l)


@m("casco_bici", "A bike helmet…", 0, None, 0.05, "tranquilo", "From the green trail around the lake")
def _():
    l = Lienzo(40, 28)
    C = r("1c5c6c 2c8c98 54bcc0 a4ecdc")
    tubo(l, [(9, 18, 0.8), (14, 24, 0.8), (22, 24, 0.8), (26, 18, 0.8)], ("3c3044",) * 3, borde=False)
    forma(l, [(4, 18), (5, 11), (11, 5), (20, 3), (29, 6), (34, 12), (35, 17), (28, 19), (16, 17)], C)
    for a in (0, 8, 16):
        l.linea([(11 + a, 13), (16 + a, 7)], "143c4c", 2)
    l.contorno(X)
    return recortar(l)


@m("rama_cipres", "A cypress twig…", 0, None, 0.05, "tranquilo", "Turns copper in autumn")
def _():
    l = Lienzo(48, 30)
    for i in range(9):
        x, y = 8 + i * 4, 17 - i * 0.9
        q = 9 - abs(i - 3) * 0.9
        for s in (-1, 1):
            l.linea([(x, y), (x + 4, y + s * q)], ("5c9440", "84b84c", "a4cc64")[(i + (s > 0)) % 3], 2)
    l.linea([(3, 18), (42, 9)], "8c5c3c", 2)
    for x, y in ((14, 21), (22, 19)):
        elipse(l, x, y, 3, 3, r("6c4428 9c6c3c c89c5c"))
    l.contorno(X)
    return recortar(l)


@m("vaso_latte", "An iced-latte cup…", 0, None, 0.05, "tranquilo", "We take our trash home, okay? ♥")
def _():
    l = Lienzo(28, 38)
    l.linea([(15, 12), (18, 1)], "3c7c40", 2)
    for y in range(11, 34):
        a = 6 + (y - 11) * 0.12
        for x in range(int(a), int(27 - a) + 1):
            c = "eef6ee" if y < 15 else "84ac48" if y < 21 + (x % 5 == 0) * 2 else "b0cf6c" if y < 25 + (x % 4 == 1) * 2 else "f6f0dc"
            l.punto(x, y, "ffffff" if x == int(a) + 2 else c)
    for x, y in ((11, 17), (16, 19), (13, 22)):
        l.rect(x, y, 3, 3, "dcf4f0")
    caja(l, 4, 9, 20, 3, r("b8c8cc e4eef0 ffffff"), 0)
    l = contornear(l, X)
    return recortar(l)


# ================================================================ Comunes (1): los de siempre en el lago
@m("pez_lenteja", "Duckweed minnow", 1, (3, 6), 0.13, "nervioso", "It wears the lake on its back")
def _():
    def hojitas(t, v, x, y):
        if v < 0.42 and ruido(x, y, 3, 2.1) > 0.44:
            return "a8d45c" if (x + int(y)) % 3 else "5c9c34"
    return pez(27, 9, "huso", r("7c9470 a8bc94 d4dcc0 f2f4e4"), r("7c9c5c b4cc88 dcecb4"), ("horquilla", 0.27, 1.1), (0.4, 0.62, 0.34, "alta"), (0.62, 0.8, 0.24), 0.2, 0.14, hojitas)


@m("locha_espina", "Spined loach", 1, (6, 11), 0.22, "nervioso")
def _():
    return pez(40, 7, "cinta", r("a89468 ccb888 e8dab0 f8f2dc"), r("a48c5c d4c494 f0e8c8"), ("redonda", 0.16, 1.1), (0.46, 0.6, 0.5, "triangulo"), (0.72, 0.82, 0.3), 0.28, 0.1, junta(motas("6c5434", 5, 0.16, 0.36, 0.62, 0), motas("8c7448", 4, 0.12, 0.0, 0.3)), bigotes=3)


@m("gobio_tianmu", "Tianmu goby", 1, (4, 8), 0.24, "pesado", "It climbs the streams of Mount Tianmu")
def _():
    return pez(30, 10, "torpedo", r("8c6c50 b08c68 d0b08c ecdcc0"), r("a8643c ec9c54 fcd08c"), ("redonda", 0.24, 1.2), (0.3, 0.84, 0.52, "cresta"), (0.58, 0.84, 0.28, "larga"), 0.24, 0.2, junta(barras("74543c", (0.34, 0.5, 0.66, 0.82), 0.04), cabeza("dc8c50", 0.2, 0.9)), orla=("7cc8d4", 0.84))


@m("cola_amarilla", "Yellowfin nase", 1, (15, 30), 0.3, "tirones")
def _():
    return pez(42, 14, "huso", r("6c8484 a4b8b4 dce4dc f8f8f0"), r("c8942c f0c440 fce88c"), ("horquilla", 0.27, 1.25), (0.38, 0.58, 0.42, "alta"), (0.66, 0.84, 0.24), 0.24, 0.16, escamas=0.2)


@m("culter_rojo", "Redfin culter", 1, (18, 34), 0.36, "saltarin")
def _():
    return pez(46, 12, "arawana", r("5c7c94 94b4c4 d4e4ec f8fcfc"), r("a8342c e05c44 fca088"), ("horquilla", 0.25, 1.35), (0.56, 0.68, 0.5, "triangulo"), (0.66, 0.94, 0.3, "larga"), 0.26, 0.17, linea("7c9cac", 0.44, 0.5, 0.26), boca="arriba")


@m("gobio_lagarto", "Lizard gudgeon", 1, (8, 16), 0.24, "nervioso")
def _():
    return pez(43, 8, "aguja", r("7c7454 a89c74 d4c8a0 f0ead4"), r("8c7c50 c0b080 e8dcb4"), ("horquilla", 0.2, 1.3), (0.36, 0.5, 0.6, "alta"), (0.72, 0.8, 0.3), 0.34, 0.15, manchas((6, 4, 0.58, r("5c5438 6c6444 7c7450"))))


@m("medio_pico", "Halfbeak", 1, (8, 17), 0.2, "nervioso", "Half a beak is plenty")
def _():
    def pico(l, F):
        l.linea([(F.px(-0.24), F.cy + 2), (F.px(0.06), F.cy + 2)], "4c7c7c", 2)
        l.punto(F.px(-0.24), F.cy + 2, "f07c54")
    return pez(38, 7, "aguja", r("4c8c84 8cc4b4 dcf0e4 f8fcf4"), r("6ca89c acd8c8 e0f4ec"), ("horquilla", 0.2, 1.4), (0.7, 0.88, 0.5, "baja"), (0.7, 0.88, 0.4), 0.2, 0.13, linea("e8fcf8", 0.4, 0.55, 0.2), detras=pico)


@m("gobio_aceite", "Oily gudgeon", 1, (6, 12), 0.25, "tranquilo")
def _():
    return pez(33, 11, "huso", r("4c4838 847858 bcac80 e8dcb4"), r("3c3428 7c6c4c e0a050"), ("suave", 0.24, 1.2), (0.34, 0.58, 0.5, "alta"), (0.62, 0.78, 0.3), 0.28, 0.18, junta(manchas((11, 5, 0.52, r("2c281f 3c3628 544c38"))), lambda t, v, x, y: "e8843c" if 0.2 < t < 0.27 and 0.2 < v < 0.85 else None))


@m("amarga_esbelta", "Slender bitterling", 1, (4, 7), 0.18, "tranquilo", "It lays its eggs inside mussels")
def _():
    return pez(29, 12, "jorobado", r("7c949c b4c4c8 e4ecec fcf8f4"), r("c86c7c f0a4a8 fcdcd4"), ("horquilla", 0.28, 1.1), (0.36, 0.72, 0.36, "vela"), (0.56, 0.86, 0.3, "larga"), 0.2, 0.15, junta(linea("34b4ac", 0.4, 0.56, 0.52), lambda t, v, x, y: "4c6ca4" if 0.27 < t < 0.32 and 0.25 < v < 0.5 else None))


@m("paraiso_redondo", "Round-tail paradise fish", 1, (4, 8), 0.2, "tranquilo")
def _():
    return pez(31, 13, "huso", r("3c4c44 5c7460 8ca080 bccca4"), r("2c5c74 4c94a4 9cdcd0"), ("luna", 0.34, 1.35), (0.34, 0.9, 0.42, "punta"), (0.4, 0.92, 0.42, "velo"), 0.34, 0.16, barras("2c3c40", (0.36, 0.5, 0.64, 0.78), 0.035, None, 0.01), orla=("e8744c", 0.84))


@m("camaron_hierba", "Grass shrimp", 1, (3, 6), 0.12, "nervioso")
def _():
    return camaron(31, r("4c7c3c 7cac54 acd47c d8f0b0 f4fce0"))


@m("caracol_planorbis", "Ramshorn snail", 1, (1, 3), 0.08, "tranquilo", "It was not in a hurry")
def _():
    return caracol(26, r("6c2c24 a44c34 d47c50 f0ac78 fcd8a8"), r("6c4c3c a87c60 d8b090"), "b85c3c")


@m("escarabajo_buzo", "Diving beetle", 1, (2, 4), 0.2, "nervioso", "It carries its own air bubble")
def _():
    l = Lienzo(40, 30)
    for s in (-1, 1):
        for x, L in ((14, 7), (20, 9), (26, 8)):
            l.linea([(x, 14), (x + 3, 14 + s * L), (x + 8, 14 + s * (L + 2))], "8c6434", 2 if x == 26 else 1)
    G = r("1c2c24 2c4c38 44745070 74a474".replace("44745070", "447450"))
    elipse(l, 20, 14, 12, 7, G, dibujo=lambda a, b, t: "d8b044" if abs(a * a + b * b - 0.78) < 0.12 else "1c2c24" if abs(b) < 0.08 and a > -0.4 else None)
    elipse(l, 9, 14, 4, 4.6, G)
    _ojito(l, 7, 10)
    _ojito(l, 7, 16)
    l.disco(35, 14, 2.4, "d4f0f4")
    l.punto(34, 13, "ffffff")
    l.contorno(X)
    return recortar(l)


@m("zapatero", "Water strider", 1, (1, 3), 0.1, "saltarin", "It was only passing by")
def _():
    l = Lienzo(48, 32)
    for s in (-1, 1):
        l.linea([(18, 15), (10, 15 + s * 7), (3, 15 + s * 8)], "5c4434")
        l.linea([(22, 15), (26, 15 + s * 11), (18, 15 + s * 14)], "5c4434")
        l.linea([(27, 15), (36, 15 + s * 9), (45, 15 + s * 11)], "5c4434")
    tubo(l, [(10, 15, 1.6), (17, 15, 3), (28, 15, 2.4), (36, 15, 1)], r("2c2420 5c4838 8c7454 bca47c"))
    _ojito(l, 9, 12)
    _ojito(l, 9, 16)
    l = contornear(l, X)
    return recortar(l)


@m("ranita_arbol", "Little tree frog", 1, (2, 4), 0.2, "saltarin", "Smaller than a teaspoon", hora="atardecer noche")
def _():
    return rana(23, r("2c6c34 54a444 8cd05c c4ec8c"), r("f4f0d0 dcd8ac"), lambda a, b, t: "3c2c24" if -0.02 < b < 0.14 and a < 0.3 else None)


@m("larva_estuche", "Caddis case-maker", 1, (1, 4), 0.08, "tranquilo", "It builds a house with cypress needles")
def _():
    l = Lienzo(44, 22)
    for s in (-1, 1):
        for x in (8, 11):
            l.linea([(x, 10), (x - 3, 10 + s * 6)], "6c5434")
    elipse(l, 8, 10, 5, 4, r("5c3c24 a4743c d4a860 f0d494"))
    C = ("7c5434", "a47848", "5c8434", "c49c60", "4c3824")
    tubo(l, [(13, 10, 4.6), (38, 10, 3.6)], r("3c2c1c 7c5c3c a8845c c8a87c"), lambda u, v, s, t: C[int(s // 3 + (v + 1) * 2.4) % 5] if (int(s) + int((v + 1) * 3)) % 4 else "3c2c1c", recta=True)
    _ojito(l, 5, 8)
    l.contorno(X)
    return recortar(l)


@m("carpita_amur", "Amur minnow", 1, (5, 9), 0.18, "nervioso")
def _():
    return pez(32, 9, "torpedo", r("846c4c b49c6c e0cc98 f8f0d8"), r("b4844c e0b478 f8e0b0"), ("horquilla", 0.24, 1.2), (0.46, 0.62, 0.46, "alta"), (0.64, 0.78, 0.34), 0.28, 0.15, junta(motas("5c4430", 3, 0.16, 0.0, 0.36), linea("d4602c", 0.66, 0.8, 0.2, 0.6)))


@m("perca_cristal", "Glass perchlet", 1, (3, 6), 0.14, "tranquilo", "You can read through it")
def _():
    def huesos(t, v, x, y):
        if t > 0.28:
            if 0.44 < v < 0.54:
                return "a4b8a8"
            if x % 3 == 0 and 0.2 < v < 0.82 and t < 0.86:
                return "bcd4c4"
        elif t > 0.17 and 0.5 < v < 0.8:
            return "f4f8e8"
    return pez(28, 14, "disco", r("c4dccc d8ecdc e8f8ec f4fcf4"), r("a4c4b4 cce4d8 f0fcf4"), ("horquilla", 0.28, 0.95), (0.34, 0.78, 0.4, "cresta"), (0.54, 0.84, 0.3, "larga"), 0.24, 0.13, huesos)


@m("gobio_plata", "Silver gudgeon", 1, (6, 11), 0.18, "nervioso")
def _():
    return pez(32, 8, "aguja", r("8c9cb0 c4d0dc ecf2f6 ffffff"), r("a4b0c0 d4dce4 f4f8fc"), ("horquilla", 0.25, 1.35), (0.38, 0.54, 0.54, "triangulo"), (0.68, 0.8, 0.3), 0.3, 0.14, linea("fcfcff", 0.34, 0.48, 0.2, 0.96, "6c7c98"))


@m("ranita_cola", "Froglet", 1, (2, 4), 0.14, "saltarin", "Almost done growing up", estacion="primavera")
def _():
    l = Lienzo(42, 30)
    tubo(l, [(22, 17, 4), (30, 15, 3.4), (39, 10, 1)], r("3c4c2c 6c8444 9cb45c c4d484"))
    l.pegar(rana(22, r("3c4c2c 6c8444 9cb45c c4d484"), r("f0ecd0 d8d0a8")), 2, 4)
    return recortar(l)


@m("mejillon_cisne", "Swan mussel", 1, (6, 14), 0.12, "pesado", "Bitterlings rent rooms in there")
def _():
    l = Lienzo(42, 30)
    V = r("2c3c1c 54682c 84943c b4bc5c dcdc8c")
    forma(l, [(4, 15), (9, 8), (19, 4), (30, 6), (37, 12), (36, 19), (27, 24), (13, 23), (6, 20)], V)
    for k in (0.45, 0.66, 0.85):
        for a in range(-20, 200, 3):
            x, y = 16 + math.cos(math.radians(a)) * 20 * k, 9 + math.sin(math.radians(a)) * 14 * k
            if l.hay(int(x), int(y)):
                l.punto(x, y, V[1])
    l.contorno(X)
    return recortar(l)


# ---------------------------------------------------------------- el bosque de cipreses
@m("aguja_cipres", "Cypress-needle fish", 1, (4, 8), 0.16, "nervioso")
def _():
    def hojas(t, v, x, y):
        y = int(round(y))
        if t > 0.2:
            return "3c7434" if v < 0.56 and v > 0.42 else "b4dc74" if (x + abs(y) * 2) % 4 == 0 else None
    return pez(33, 10, "huso", r("6cac48 84bc54 6ca444 548c3c"), r("3c7434 74b04c c4e48c"), ("lira", 0.34, 1.5), (0.26, 0.84, 0.4, "cresta"), (0.5, 0.84, 0.36, "larga"), 0.2, 0.16, hojas)


@m("pina_cipres", "Cypress-cone puffer", 1, (3, 7), 0.18, "tranquilo", "Green in summer, rolling away by winter")
def _():
    def placas(t, v, x, y):
        y = int(round(y))
        a, b = (x + (y // 4 % 2) * 3) % 6, y % 4
        if t > 0.2:
            return "4c6c34" if a == 0 or b == 0 else "d4dc94" if a == 3 and b == 2 else None
    return pez(25, 19, "globo", r("a4b86c 90a85c 7c944c 64803c"), r("5c7434 90a854 c8d48c"), ("redonda", 0.26, 0.6), None, (0.62, 0.78, 0.16), 0.14, 0.17, placas)


@m("pez_corteza", "Bark fish", 1, (7, 14), 0.24, "pesado", "You pulled it off a tree, basically")
def _():
    def vetas(t, v, x, y):
        q = ruido(x * 0.35, y * 1.7, 9, 2.2)
        return "5c3c2c" if q > 0.62 else "c8a07c" if q < 0.24 else "6ca044" if v < 0.16 and ruido(x, 1, 4, 3) > 0.5 else None
    return pez(37, 12, "torpedo", r("a47c5c 946c50 846048 745440"), r("5c3c2c 8c6448 b88c68"), ("abanico", 0.2, 1), (0.34, 0.7, 0.3, "baja"), (0.62, 0.8, 0.2), 0.18, 0.15, vetas)


@m("pez_rodilla", "Cypress-knee fish", 1, (6, 12), 0.3, "pesado", "Named after the roots that poke out of the water")
def _():
    def rodillas(l, F):
        for t, h in ((0.36, 7), (0.52, 10), (0.68, 6)):
            x, y = F.px(t), F.top(t) + 3
            tubo(l, [(x, y, 3), (x + 0.5, y - h * 0.6, 2.2), (x + 1, y - h, 1.5)], r("5c2c20 94503c c07c58 e4ac84"))
    return pez(33, 13, "carpa", r("b87454 a46448 8c503c 743c30"), r("6c382c a86048 d8987c"), ("suave", 0.24, 1), None, (0.62, 0.8, 0.22), 0.2, 0.17, linea("dca07c", 0.52, 0.58, 0.28), detras=rodillas)


@m("marimo", "Moss-ball puffer", 1, (3, 8), 0.1, "tranquilo", "Very round. Very calm.")
def _():
    def pelusa(t, v, x, y):
        q = ruido(x, y, 5, 1.5)
        return "a4cc5c" if q > 0.7 else "3c6c2c" if q < 0.26 else None
    return pez(25, 22, "globo", r("84b44c 6ca040 548834 3c702c"), r("3c6c2c 6ca044 a4cc64"), ("redonda", 0.22, 0.5), None, None, 0, 0.16, pelusa, ojo="fcfce0")


@m("trebol_agua", "Water-clover fish", 1, (4, 8), 0.14, "tranquilo", "Four leaves. Lucky catch!")
def _():
    def treboles(l, F):
        for t, v in ((0.42, 0.34), (0.68, 0.5)):
            x, y = en(F, t, v)
            for a, b in ((-2, -2), (1, -2), (-2, 1), (1, 1)):
                l.rect(x + a, y + b, 2, 2, "2c7c3c")
            l.punto(x, y, "d4f0a4")
    return pez(30, 15, "redondo", r("acdc8c 94cc78 b4dc94 dcf0c4"), r("3c8c44 74bc64 b8e89c"), ("doble", 0.28, 1), (0.34, 0.66, 0.3, "alta"), (0.6, 0.8, 0.22), 0.2, 0.16, delante=sobre_cuerpo(treboles))


@m("azolla", "Azolla minnow", 1, (2, 5), 0.13, "nervioso", "Tiny ferns that blush in the sun")
def _():
    def helecho(t, v, x, y):
        y = int(round(y))
        return "e88c6c" if (x + y * 2) % 5 == 0 else "84a84c" if (x - y) % 4 == 0 and v < 0.7 else None
    return pez(26, 10, "huso", r("a83c44 c45854 d47c6c e8b09c"), r("6c8c3c a4bc5c e08c74"), ("abanico", 0.28, 1.2), (0.28, 0.74, 0.4, "cresta"), (0.58, 0.82, 0.3), 0.24, 0.16, helecho)


@m("rana_bocado", "Frogbit fish", 1, (4, 9), 0.16, "tranquilo")
def _():
    def flor(l, F):
        x, y = en(F, 0.44, -0.16)
        for a in range(3):
            g = math.radians(a * 120 - 90)
            l.disco(x + math.cos(g) * 2.4, y + math.sin(g) * 2, 1.7, "ffffff")
        l.disco(x, y, 1, "f4d048")
    return pez(30, 14, "redondo", r("74b860 5ca450 4c9048 b4d48c"), r("3c7c40 64a854 a4d47c"), ("luna", 0.26, 0.9), None, (0.6, 0.8, 0.22), 0.2, 0.16, lambda t, v, x, y: "a4d47c" if t > 0.24 and abs(math.hypot((t - 0.56) * 2.2, v - 0.5) - 0.36) < 0.05 else None, delante=flor, aire=4)


@m("capullo_nenufar", "Water-lily bud fish", 1, (4, 8), 0.15, "tranquilo", hora="amanecer dia")
def _():
    l = Lienzo(52, 34)
    V = r("2c5c34 548c44 84bc5c bce48c")
    colita(l, 33, 17, 13, 8, V[1:])
    R = r("a84c74 e484a4 f8b4cc fcdce8 ffffff")
    for g, k in ((-26, 20), (26, 20), (-12, 23), (12, 23), (0, 25)):
        a = math.radians(180 + g)
        x1, y1 = 32 + math.cos(a) * k, 17 + math.sin(a) * k
        tubo(l, [(32, 17, 2.4), (32 + math.cos(a) * k * 0.55, 17 + math.sin(a) * k * 0.75, 5), (x1, y1, 0.8)], R)
    for s in (-1, 1):
        hoja(l, 36, 17 + s * 2, 180 + s * -28, 15, 6, V)
    elipse(l, 35, 17, 4, 5, V)
    ojo(l, 14, 15, 4)
    l.rect(17, 20, 3, 1, "e484a4")
    l = contornear(l, X)
    return recortar(l)


@m("locha_totora", "Cattail loach", 1, (8, 16), 0.24, "pesado")
def _():
    l = Lienzo(74, 30)
    V = r("3c6c2c 74a444 b8dc74")
    for g, L in ((-20, 24), (16, 22), (-4, 28)):
        hoja(l, 42, 15, g, L, 5, V)
    l.linea([(2, 15), (10, 15)], "b8dc74", 2)
    tubo(l, [(10, 15, 4.6), (18, 15, 5.6), (34, 15, 5.6), (42, 15, 4)], r("3c2018 6c3c24 94583a b87c50 dca878".replace("94583a", "945838")), lambda u, v, s, t: "4c2c1c" if ruido(s, v * 6, 6, 1.4) > 0.74 else None)
    tubo(l, [(42, 15, 2.4), (52, 15, 2)], V, borde=False)
    for s in (-1, 1):
        hoja(l, 26, 15 + s * 4, s * 52, 10, 4, V)
    ojo(l, 12, 12, 4)
    l = contornear(l, X)
    return recortar(l)


@m("brote_bambu", "Bamboo-shoot fish", 1, (6, 14), 0.2, "tranquilo", "Lin'an's favorite spring dinner", estacion="primavera")
def _():
    def capas(t, v, x, y):
        q = (t * 5 - abs(v - 0.5) * 1.5) % 1
        return "6c4c34" if q < 0.14 else "f0dca4" if q > 0.78 else "a4c070" if t < 0.14 else None
    return pez(37, 15, "huso", r("d8b47c c49c64 ac8450 947040"), r("6c8c3c a4c060 dce8a0"), ("lira", 0.24, 0.9), None, (0.64, 0.8, 0.18), 0.16, 0.14, capas)


@m("nuez_linan", "Hickory-nut fish", 1, (3, 6), 0.2, "nervioso", "Lin'an hickory nuts: impossible to eat just one", estacion="otono")
def _():
    return pez(25, 16, "redondo", r("d49c64 b87c48 9c6438 7c4c2c"), r("7c4c2c b87c48 e8bc84"), ("abanico", 0.26, 0.75), None, (0.62, 0.8, 0.18), 0.16, 0.17, lambda t, v, x, y: "6c4024" if t > 0.22 and (abs(v - 0.5 - 0.06 * math.sin(t * 16)) < 0.05 or abs(v - 0.24 - 0.04 * math.sin(t * 19)) < 0.03 or abs(v - 0.77) < 0.03) else None)


@m("hoja_ginkgo", "Ginkgo-leaf fish", 1, (4, 8), 0.16, "tranquilo", "The oldest wild ginkgos grow on Tianmu", estacion="otono")
def _():
    return pez(27, 11, "huso", r("e0a82c f4c844 fce07c fff4c0"), r("d49824 f8cc44 fff0a0"), ("luna", 0.62, 2.1), (0.34, 0.6, 0.34, "alta"), (0.62, 0.8, 0.24), 0.2, 0.15, orla_cola=("b4c44c", 0.9), raya_cola=14)


@m("oreja_bosque", "Wood-ear fish", 1, (4, 9), 0.14, "tranquilo", "Goes great with scrambled eggs", lluvia=True)
def _():
    def pliegues(t, v, x, y):
        q = math.sin(x * 0.5 + math.sin(y * 0.7) * 2)
        return "b8846c" if q > 0.8 else "3c2424" if q < -0.8 else None
    return pez(29, 14, "jorobado", r("94685c 7c5048 643c3c 4c2c30"), r("4c2c30 845448 c0907c"), ("velo", 0.36, 1.3), (0.24, 0.84, 0.4, "cresta"), (0.5, 0.86, 0.34, "velo"), 0.22, 0.18, pliegues, orla=("d4a890", 0.88))


# ---------------------------------------------------------------- el café de la orilla
@m("polvo_matcha", "Matcha-powder minnow", 1, (2, 5), 0.13, "nervioso", "Sift before serving")
def _():
    def polvo(t, v, x, y):
        return "d8f098" if ruido(x, y, 8, 1.2) > 0.74 else "5c9430" if ruido(x, y, 2, 1.2) > 0.78 else None

    def nube(l, F):
        for a, b, c in ((4, -7, "a4cc54"), (8, -4, "7cb03c"), (11, -8, "c4e07c"), (7, 6, "a4cc54"), (12, 5, "7cb03c"), (14, 0, "c4e07c")):
            l.rect(int(F.px(1)) + a, int(F.cy) + b, 2, 2, c)
    return pez(27, 9, "huso", r("a4cc54 8cbc44 9cc850 c0dc78"), r("5c9430 94c44c d0ec8c"), ("suave", 0.24, 1.1), (0.38, 0.62, 0.36, "alta"), (0.62, 0.8, 0.26), 0.2, 0.14, polvo, detras=nube)


@m("espuma_matcha", "Matcha-foam puffer", 1, (4, 9), 0.12, "tranquilo")
def _():
    def espuma(t, v, x, y):
        b = 0.4 + 0.07 * math.sin(x * 0.9)
        if v < b:
            return "ffffff" if ruido(x, y, 7, 1.7) > 0.6 else "e4f0bc" if ruido(x, y, 3, 1.7) > 0.6 else "f4f8dc"
    return pez(27, 21, "globo", r("f4f8dc f4f8dc 9cc450 84b040 6c9834"), r("6c9834 a4cc5c dcecac"), ("redonda", 0.26, 0.6), None, (0.62, 0.78, 0.16), 0.13, 0.16, espuma)


@m("hoja_tencha", "Tencha-leaf fish", 1, (4, 8), 0.14, "tranquilo", "Matcha, before the stone mill")
def _():
    def nervio(t, v, x, y):
        if abs(v - 0.5) < 0.05 and t > 0.18:
            return "c4e088"
        if t > 0.24 and abs((t * 5.5 + abs(v - 0.5) * 2.4) % 1) < 0.13:
            return "a4cc68"
    return pez(36, 13, "disco", r("5c9844 4c883c 407834 346c30"), r("2c5c2c 5c9440 a4cc68"), ("punta", 0.18, 0.5), None, None, 0, 0.14, nervio)


@m("galleta_matcha", "Matcha-cookie fish", 1, (5, 9), 0.14, "tranquilo", "Crunchy outside, fishy inside")
def _():
    def chispas(l, F):
        for t, v in ((0.38, 0.24), (0.56, 0.6), (0.72, 0.3), (0.44, 0.78), (0.8, 0.62)):
            l.rect(*en(F, t, v), 3, 2, "fcf4dc")
            l.rect(*en(F, t, v), 1, 1, "ffffff")
    return pez(27, 20, "disco", r("b4c874 a4b864 90a450 7c9044"), r("6c8038 a4b864 d4dc9c"), ("abanico", 0.24, 0.6), None, None, 0, 0.14, lambda t, v, x, y: "7c9044" if ruido(x, y, 4, 1.6) > 0.76 else None, delante=sobre_cuerpo(chispas))


@m("mochi_matcha", "Matcha-mochi puffer", 1, (5, 10), 0.14, "tranquilo", "Dusted, soft, slightly offended")
def _():
    return pez(28, 19, "globo", r("dcecb4 c4dc94 b0cc7c 98b864"), r("98b864 c4dc94 f0f8d4"), ("redonda", 0.2, 0.5), None, None, 0.12, 0.14, lambda t, v, x, y: "f8fce8" if v < 0.34 and ruido(x, y, 6, 1.8) > 0.5 else "f4a8a8" if 0.24 < t < 0.33 and 0.56 < v < 0.68 else None)


@m("palito_matcha", "Matcha-stick loach", 1, (9, 16), 0.2, "nervioso")
def _():
    return pez(45, 6, "cinta", r("b4d468 9cc050 84ac44"), r("a4743c d8a860 f4d89c"), ("horquilla", 0.14, 1.5), (0.5, 0.62, 0.5, "triangulo"), (0.68, 0.78, 0.4), 0.3, 0.08, lambda t, v, x, y: ("f0cc8c", "dcb06c", "c0904c")[min(2, int(v * 3))] if t > 0.72 + 0.02 * math.sin(v * 9) else "dcf0a0" if v < 0.3 and x % 9 < 4 else None)


@m("perla_boba", "Tapioca-pearl fish", 1, (2, 4), 0.16, "saltarin", "Chewy")
def _():
    return pez(21, 18, "globo", r("7c5044 5c3830 442824 30201f"), r("442824 7c5044 b8887c"), ("redonda", 0.26, 0.55), None, None, 0.12, 0.17, lambda t, v, x, y: "e8c8b8" if 0.34 < t < 0.5 and 0.1 < v < 0.24 else None, ojo="f8e0c0")


@m("cubo_hielo", "Ice-cube fish", 1, (3, 6), 0.12, "tranquilo", "Catch of the day, for about four minutes", estacion="verano")
def _():
    l = Lienzo(40, 30)
    colita(l, 24, 15, 11, 7, r("84bcd0 b8e0ec ecfcff"))
    for y in range(5, 26):
        for x in range(5, 26):
            if min(x - 5, 25 - x) + min(y - 5, 25 - y) < 2:
                continue
            c = "ecfcff" if y < 8 or x < 7 else "94c8dc" if y > 22 or x > 22 else "c4e8f0"
            if (x + y) in (33, 34, 39):
                c = "ffffff"
            l.punto(x, y, c)
    aletita(l, 15, 19, 7, 5, r("84bcd0 b8e0ec ecfcff"))
    cara(l, 8, 12, 4, "f4b8c4")
    l.contorno("2c4c64")
    return recortar(l)


@m("pez_pajilla", "Paper-straw fish", 1, (8, 15), 0.16, "nervioso", "Gets a bit soggy")
def _():
    return pez(42, 7, "cinta", r("ffffff f4f4e8 dce0d0"), r("4c8c3c 84bc54 c8e49c"), ("horquilla", 0.17, 1.4), (0.44, 0.56, 0.5, "triangulo"), (0.66, 0.76, 0.36), 0.3, 0.09, lambda t, v, x, y: "6cac44" if t > 0.13 and (x + int(round(y))) % 8 < 4 else None)


@m("pez_avena", "Oat-milk minnow", 1, (4, 8), 0.14, "tranquilo", "Barista edition")
def _():
    return pez(30, 11, "huso", r("d8c49c ecdcbc f8f0dc fffcf4"), r("c4a470 e4cc9c f8ecd0"), ("suave", 0.28, 1.1), (0.36, 0.62, 0.38, "alta"), (0.62, 0.8, 0.26), 0.22, 0.16, lambda t, v, x, y: "c4a06c" if t > 0.26 and ((x % 7 in (1, 2)) and int(round(y)) % 4 == (x // 7) % 2 * 2) else None)


@m("oblea_te", "Green-tea wafer fish", 1, (5, 10), 0.16, "tranquilo")
def _():
    return pez(34, 12, "torpedo", r("e4c48c e4c48c d4b074 c49c60"), r("9c7440 d4b074 f4e0b0"), ("doble", 0.22, 1), (0.4, 0.62, 0.3, "baja"), (0.64, 0.8, 0.22), 0.2, 0.14, lambda t, v, x, y: None if t < 0.2 else ("94bc4c" if int(round(y)) % 4 == 0 else "b88c50" if x % 4 == 0 else None))


# ---------------------------------------------------------------- lo que pasa en el lago
@m("pez_onda", "Ripple fish", 1, (4, 8), 0.14, "tranquilo", "Drop a pebble. There it is.")
def _():
    def ondas(t, v, x, y):
        q = math.hypot((t - 0.55) * 30, (v - 0.5) * 20)
        return "e4f8ec" if int(q) % 4 == 0 and t > 0.22 else None
    return pez(30, 15, "disco", r("54a494 6cb8a4 84c8b0 acdcc4"), r("3c8c80 74c0ac c4ecdc"), ("redonda", 0.28, 0.9), (0.32, 0.72, 0.26, "baja"), (0.56, 0.8, 0.22), 0.18, 0.15, ondas)


@m("pez_reflejo", "Reflection fish", 1, (5, 10), 0.18, "tranquilo", "Which way is up?")
def _():
    def espejo(t, v, x, y):
        y = int(round(y))
        if v > 0.52:
            return "b4d8c8" if y % 2 else "5c9888" if (x // 4) % 2 else "74ac9c"
        if v > 0.45:
            return "f4fce0"
        if t > 0.24 and (x % 6) in (0, 1) and v > 0.12:
            return "7c5440"
    return pez(34, 14, "huso", r("3c7c3c 5ca04c 7cb85c 74ac9c 5c9888"), r("4c8c6c 84bc8c c4e4b4"), ("horquilla", 0.26, 1.1), (0.34, 0.66, 0.34, "cresta"), (0.34, 0.66, 0.34, "larga"), 0, 0.14, espejo)


@m("rayo_sol", "Sunbeam minnow", 1, (3, 7), 0.15, "nervioso", "Falls through the branches at noon", hora="dia")
def _():
    return pez(28, 10, "huso", r("94bc54 b4d068 dce48c f8f8c8"), r("d4a82c f8d850 fff4b0"), ("horquilla", 0.28, 1.2), (0.38, 0.62, 0.42, "alta"), (0.62, 0.8, 0.28), 0.22, 0.15, lambda t, v, x, y: "fff0a0" if t > 0.22 and (x + int(round(y))) % 7 < 2 else None)


@m("pez_sombra", "Dappled-shade fish", 1, (5, 11), 0.18, "tranquilo")
def _():
    def luz(l, F):
        # manchas de sol con forma de hojita, como las que pasan entre las ramas
        for t, v, g in ((0.34, 0.3, -30), (0.48, 0.62, 20), (0.6, 0.26, -10), (0.74, 0.56, -40), (0.88, 0.4, 10)):
            x, y = en(F, t, v)
            a = math.radians(g)
            l.linea([(x - math.cos(a) * 2, y - math.sin(a) * 2), (x + math.cos(a) * 2, y + math.sin(a) * 2)], "b4d870", 2)
            l.punto(x, y, "f4fcb4")
    return pez(35, 15, "carpa", r("1c4434 2c5c44 44785c 84b090"), r("1c4434 44806c 94c0a0"), ("velo", 0.3, 1.1), (0.34, 0.66, 0.36, "vela"), (0.62, 0.8, 0.26), 0.2, 0.15, None, delante=sobre_cuerpo(luz))


@m("lluvia_verde", "Green-rain fish", 1, (3, 7), 0.14, "nervioso", "It only falls here", lluvia=True)
def _():
    l = Lienzo(46, 32)
    G = r("2c6c5c 54a47c 84cc94 bcecb0 f0ffe0")
    colita(l, 33, 12, 9, 6, r("3c8c64 84cc94 dcfcc8"))
    forma(l, [(5, 20), (7, 13), (13, 10), (22, 10), (36, 11), (26, 20), (21, 26), (14, 28), (8, 26)], G)
    l.linea([(10, 14), (14, 12)], "ffffff", 2)
    for x, y in ((20, 15), (24, 17), (19, 21), (15, 24)):
        l.linea([(x, y), (x + 2, y - 2)], G[3])
    cara(l, 9, 17, 4, "f0b098")
    aletita(l, 18, 20, 7, 5, r("3c8c64 84cc94 dcfcc8"))
    l = contornear(l, X)
    for x, y in ((8, 3), (40, 24), (30, 29)):
        l.linea([(x + 2, y), (x, y + 3)], "84cc94")
    return recortar(l)


@m("pluma_garceta", "Egret-feather fish", 1, (5, 10), 0.13, "tranquilo", "Light as it looks")
def _():
    l = Lienzo(62, 30)
    B = r("8c9cb4 ccd8e4 f0f4fa ffffff")
    forma(l, [(5, 17), (10, 11), (20, 7), (32, 5), (36, 8), (39, 4), (50, 4), (57, 8), (50, 13), (46, 12), (44, 17), (34, 20), (30, 17), (26, 22), (14, 22)], B)
    for i in range(9):
        x, y = 15 + i * 4, 16.4 - i * 0.9
        l.linea([(x, y), (x + 4, y - 5)], B[1])
        l.linea([(x, y), (x + 4, y + 4)], B[1])
    l.linea([(12, 17), (30, 14), (56, 8)], "8c9cb4")
    l.rect(4, 17, 3, 2, "f0b03c")
    _ojito(l, 9, 14)
    for a, b in ((16, 24), (20, 25)):
        l.linea([(14, 21), (a, b)], B[1])
    l = contornear(l, X)
    return recortar(l)


@m("pez_patito", "Duckling fish", 1, (5, 9), 0.16, "saltarin", "It followed us back to the dock", estacion="primavera")
def _():
    def pico(l, F):
        x, y = F.px(0), int(F.cy)
        tubo(l, [(x - 4, y + 1, 1.5), (x + 2, y + 1, 2.2)], r("b85c1c f08c2c fcb854"), recta=True)
    return pez(27, 17, "globo", r("fce47c fcd85c f4c444 dca834"), r("dca02c f8cc4c fff0a4"), ("punta", 0.22, 0.7), None, None, 0.14, 0.2, lambda t, v, x, y: "a47c34" if v < 0.24 and t > 0.3 and ruido(x, y, 3, 2) > 0.5 else None, detras=pico)


@m("pez_cigarra", "Cicada fish", 1, (3, 6), 0.2, "nervioso", "The whole forest heard it", estacion="verano", hora="dia atardecer")
def _():
    def alas(l, F):
        for dy, g in ((-3, 10), (1, 20)):
            tubo(l, [(F.px(0.34), F.top(0.34) + 3, 1.5), (F.px(0.7), F.top(0.5) + dy, 4), (F.px(1.1), F.top(0.6) + dy + 3, 1)], r("6c8c7c c4e0d0 dcf4e4 f4fff4"), lambda u, v, s, t: "84a894" if abs(v) < 0.16 or int(s) % 7 == 0 else None)
    return pez(29, 11, "torpedo", r("3c4c34 4c6440 647c4c 8c9c64"), r("3c4c34 647c4c acb87c"), ("redonda", 0.14, 0.6), None, None, 0.16, 0, barras("2c3828", (0.5, 0.62, 0.74, 0.86), 0.025), ojo="e0644c", delante=alas, tam_ojo=2)


@m("pez_guijarro", "Pebble fish", 1, (3, 7), 0.2, "pesado", "Skips seven times")
def _():
    return pez(27, 14, "disco", r("b4b8b0 a0a49c 888c88 707470"), r("5c605c 8c908c c0c4bc"), ("redonda", 0.2, 0.7), None, None, 0.12, 0.14, lambda t, v, x, y: "f0f0e8" if abs(v - 0.3 - t * 0.5) < 0.05 and t > 0.25 else "7c807c" if ruido(x, y, 12, 1.5) > 0.76 else None)


@m("pez_mariquita", "Ladybird fish", 1, (2, 4), 0.14, "nervioso")
def _():
    def lunares(l, F):
        for t, v in ((0.42, 0.28), (0.44, 0.72), (0.66, 0.24), (0.68, 0.68), (0.86, 0.46)):
            l.disco(*en(F, t, v), 1.5, "2c1c24")
        l.linea([(F.px(0.3), F.cy), (F.px(0.95), F.cy)], "8c1c20")
    return pez(24, 16, "disco", r("f06048 dc4038 c42c30 a42028"), r("2c1c24 54384c 8c6c84"), ("redonda", 0.24, 0.6), None, None, 0.14, 0.15, cabeza("2c1c24", 0.24), ojo="ffffff", delante=sobre_cuerpo(lunares))


# ================================================================ Poco comunes (2)
@m("anguila_espinosa", "Spiny eel", 2, (15, 30), 0.38, "tirones", hora="atardecer noche")
def _():
    l = Lienzo(74, 34)
    R = r("4c3c28 84683c b4945c dcc48c f4e8c4")
    for i in range(12):
        x = 22 + i * 3
        l.linea([(x, 15), (x + 1, 7 + (i % 2) + abs(i - 6) * 0.5)], "84683c")
    tubo(l, [(3, 20, 0.8), (10, 19, 2.6), (22, 15, 4), (38, 17, 4), (54, 20, 3), (68, 15, 1.2)], R, lambda u, v, s, t: "4c3c28" if int(s) % 7 < 2 and v > -0.4 else None)
    aleta(l, [(54, 18), (68, 9), (72, 15), (66, 21), (54, 24)], (54, 20), R[1:4], 8)
    _ojito(l, 11, 16)
    l.contorno(X)
    return recortar(l)


@m("culter_mongol", "Mongolian redfin", 2, (25, 55), 0.5, "tirones")
def _():
    return pez(53, 14, "arawana", r("4c6c5c 8ca894 d8dcc8 fcf4e4"), r("b83424 ec5c34 fcac74"), ("horquilla", 0.28, 1.5), (0.5, 0.64, 0.56, "triangulo"), (0.66, 0.9, 0.32, "larga"), 0.3, 0.18, junta(cabeza("a8b494", 0.17, 0.5), linea("f0c87c", 0.6, 0.72, 0.24)), 0.18, boca="arriba")


@m("barbo_acero", "Barbel steed", 2, (20, 42), 0.44, "pesado")
def _():
    return pez(50, 14, "huso", r("5c6c80 94a4b0 ccd4d8 f0f4f4"), r("6c7c90 a8b4c0 dce4e8"), ("horquilla", 0.24, 1.3), (0.34, 0.54, 0.6, "triangulo"), (0.7, 0.82, 0.3), 0.3, 0.18, motas("4c5c70", 5, 0.24, 0.05, 0.5, 2), 0.14, bigotes=1)


@m("bagre_ussuri", "Ussuri catfish", 2, (20, 45), 0.5, "pesado", hora="noche")
def _():
    return pez(52, 14, "bagre", r("5c5444 847858 b0a47c dcd4b0"), r("544c3c 7c7054 b0a480"), ("horquilla", 0.2, 1.2), (0.3, 0.4, 0.66, "triangulo"), (0.6, 0.78, 0.26, "larga"), 0.24, 0.19, linea("6c6448", 0.48, 0.54, 0.3), bigotes=4)


@m("carpa_lucio", "Pike-headed carp", 2, (40, 90), 0.58, "tirones", "All appetite, no manners")
def _():
    return pez(60, 12, "aguja", r("5c6c50 8ca078 ccd4ac f4f0dc"), r("6c7c54 a4b480 dce0b8"), ("horquilla", 0.22, 1.5), (0.56, 0.68, 0.6, "triangulo"), (0.74, 0.88, 0.36), 0.28, 0.14, None, 0.22, "f0c850", boca="arriba")


@m("cangrejo_bosque", "Forest crab", 2, (3, 7), 0.34, "pesado", "It walked here. Sideways.", lluvia=True)
def _():
    return cangrejo(34, r("7c2c1c b84c28 e8783c fca860"), r("a84420 e87c3c fcb870 ffe0b0"))


@m("rana_dorada_raya", "Gold-striped pond frog", 2, (5, 9), 0.36, "saltarin", hora="amanecer noche")
def _():
    return rana(33, r("2c5c2c 4c8c3c 7cb84c b4dc74"), r("fcf8dc e4dcac"), lambda a, b, t: "f0c84c" if abs(b + 0.3 + a * 0.1) < 0.1 else "34542c" if ruido(a * 14, b * 10, 3, 3) > 0.72 else None)


@m("ninfa_libelula", "Dragonfly nymph", 2, (3, 6), 0.34, "tirones", "One summer away from flying")
def _():
    l = Lienzo(56, 34)
    R = r("3c4424 64702c 94a044 c4cc74 e8ecac")
    for s in (-1, 1):
        for x in (16, 21, 26):
            l.linea([(x, 17), (x - 1, 17 + s * 9), (x - 6 + (x - 16), 17 + s * 14)], "64702c")
    for dy in (-4, 0, 4):
        l.linea([(44, 17), (52, 17 + dy)], "64702c", 2)
    tubo(l, [(14, 17, 4), (22, 17, 4.4), (34, 17, 5), (46, 17, 2)], R, lambda u, v, s, t: R[0] if int(s) % 5 == 0 and u > 0.34 else R[4] if abs(v) < 0.14 and u > 0.3 else None)
    for s in (-1, 1):
        tubo(l, [(18, 17 + s * 2, 1.4), (30, 17 + s * 4, 1.8)], (R[0], R[1], R[3]), recta=True)
    elipse(l, 10, 17, 5, 5.4, R)
    for s in (-1, 1):
        elipse(l, 8, 17 + s * 4, 2.6, 2.4, r("1c3c3c 3c8c84 8ce0cc"))
    l.contorno(X)
    return recortar(l)


@m("gamba_abeja", "Matcha bee shrimp", 2, (2, 4), 0.26, "nervioso")
def _():
    return camaron(33, r("4c7c34 84b450 ffffff f8fcf0 ffffff"), ("5c9c3c", "94cc5c"))


@m("locha_leopardo", "Leopard loach", 2, (8, 16), 0.34, "nervioso")
def _():
    return pez(45, 10, "torpedo", r("c89c50 e0bc6c f0d898 fcf4d8"), r("b88438 e8bc64 fce8ac"), ("horquilla", 0.24, 1.4), (0.42, 0.58, 0.5, "triangulo"), (0.7, 0.8, 0.3), 0.26, 0.15, lambda t, v, x, y: "4c3020" if ruido(x, y, 19, 2.7) > 0.62 else None, bigotes=2)


@m("caracol_jade", "Jade snail", 2, (3, 6), 0.16, "tranquilo", "Carved by absolutely nobody")
def _():
    return caracol(31, r("2c6c54 4c9c74 7cc898 b4e8bc e8fce4"), r("8c9c7c c4d0a8 ecf0d4"), "dcf8d4")


@m("macaron_matcha", "Matcha-macaron puffer", 2, (5, 9), 0.28, "tranquilo")
def _():
    l = Lienzo(44, 36)
    colita(l, 30, 17, 11, 7, r("84a440 b4cc6c e4f0b4"))
    V = r("6c9038 94b854 b4d470 d8ec9c f4fcd0")
    elipse(l, 19, 22, 14, 8, V)
    l.rect(6, 15, 26, 5, "fcf4dc")
    for x in range(5, 33):
        l.punto(x, 14, V[1] if x % 3 else V[3])
        l.punto(x, 20, V[1] if x % 3 else V[3])
    forma(l, [(5, 14), (7, 8), (13, 4), (20, 3), (27, 5), (32, 10), (33, 14)], V)
    cara(l, 9, 9, 4)
    l.rect(15, 23, 3, 2, "f0a0a0")
    aletita(l, 21, 22, 8, 7, r("84a440 b4cc6c e4f0b4"))
    l.contorno(X)
    return recortar(l)


@m("rollo_suizo", "Swiss-roll fish", 2, (8, 15), 0.32, "pesado", "The swirl is the good part")
def _():
    l = Lienzo(58, 38)
    colita(l, 41, 19, 13, 10, r("6c9038 a4c85c dcecac"))
    tubo(l, [(18, 19, 12), (40, 19, 11)], r("4c7028 74a03c 90bc4c b4d470 d8ec9c"), lambda u, v, s, t: "64903a" if ruido(s, v * 9, 4, 1.6) > 0.76 else None, recta=True)

    def espiral(a, b, t):
        q = (math.hypot(a, b) * 2.1 - math.atan2(b, a) / (2 * math.pi)) % 1
        return "fffaec" if q < 0.42 else "a8cc5c"
    elipse(l, 16, 19, 11.5, 12, r("64903a 90bc4c b4d470"), dibujo=espiral)
    cara(l, 9, 11, 5)
    aletita(l, 29, 22, 9, 8, r("4c7028 84b048 c4e084"))
    l.contorno(X)
    return recortar(l)


@m("helado_matcha", "Matcha soft-serve fish", 2, (7, 13), 0.28, "tranquilo", "Eat it before it swims away", estacion="verano")
def _():
    l = Lienzo(66, 34)
    V = r("5c8434 84ac48 a4c860 c8e088 ecf8c4")
    colita(l, 51, 17, 12, 8, r("a4743c d8a860 f4d89c"))
    tubo(l, [(28, 17, 10), (53, 17, 3)], r("8c5c2c c08c48 dcac68 f0cc90"), lambda u, v, s, t: "a4743c" if (int(s) + int(v * 8 + 20)) % 5 == 0 or (int(s) - int(v * 8 - 20)) % 5 == 0 else None, recta=True)
    for x, a, b in ((27, 5, 11), (20, 5, 9.4), (13.5, 4.4, 7), (8, 4, 4.4)):
        elipse(l, x, 17, a, b, V)
    l.linea([(3, 16), (6, 17)], V[3], 2)
    cara(l, 15, 11, 5)
    l.rect(21, 19, 3, 2, "f4a8a0")
    l.contorno(X)
    return recortar(l)


@m("mil_crepes", "Mille-crêpe fish", 2, (8, 15), 0.3, "pesado", "Twenty layers, we counted")
def _():
    l = Lienzo(52, 34)
    colita(l, 35, 18, 13, 9, r("84a440 b4cc6c e4f0b4"))
    for y in range(8, 29):
        x0 = 5 + (28 - y) * 0.12 + abs(y - 18) * 0.25
        for x in range(int(x0), 38):
            k = y % 3
            l.punto(x, y, "fff8e0" if k == 0 else "a8c864" if k == 1 else "94b450")
    for x in range(6, 38):
        for y in range(5, 9):
            if not (y == 5 and (x < 9 or x > 35)):
                l.punto(x, y, "84ac40" if ruido(x, y, 3, 1.3) < 0.6 else "a8cc58")
    cara(l, 9, 13, 5, "f4b0a0")
    aletita(l, 22, 19, 9, 7, r("84a440 b4cc6c e4f0b4"))
    l.contorno(X)
    return recortar(l)


@m("tiramisu_matcha", "Matcha-tiramisu fish", 2, (7, 13), 0.3, "pesado")
def _():
    l = Lienzo(50, 34)
    colita(l, 33, 18, 12, 8, r("7c5030 b8845c ecc8a0"))
    aleta(l, [(14, 7), (18, 2), (27, 3), (28, 7)], (20, 8), r("5c8434 94bc4c d0e88c"), 6)
    for y in range(6, 30):
        for x in range(6, 36):
            if min(x - 6, 35 - x) + min(y - 6, 29 - y) < 1:
                continue
            c = "6c9c38" if y < 9 else "fff6e0" if y < 14 else "c89460" if y < 18 else "fff6e0" if y < 23 else "b07c4c"
            if y < 9 and ruido(x, y, 5, 1.3) > 0.64:
                c = "94c050"
            if c in ("c89460", "b07c4c") and (x + y) % 4 == 0:
                c = "9c6c40"
            l.punto(x, y, c)
    cara(l, 9, 12, 5, "f0a890")
    aletita(l, 21, 19, 9, 7, r("7c5030 b8845c ecc8a0"))
    l.contorno(X)
    return recortar(l)


@m("dorayaki_pez", "Dorayaki fish", 2, (7, 12), 0.28, "tranquilo")
def _():
    l = Lienzo(52, 36)
    colita(l, 36, 18, 12, 8, r("7c4420 b8743c f0bc7c"))
    D = r("6c3c1c a4602c c8844c e4b078 f8dca8")
    elipse(l, 21, 22, 17, 9, D)
    tubo(l, [(6, 18, 2), (20, 19, 3), (36, 18, 2)], r("5c8434 84ac48 b4d468"), borde=False)
    forma(l, [(4, 17), (7, 10), (14, 5), (22, 4), (30, 6), (36, 11), (38, 17), (21, 16)], D)
    l.disco(25, 10, 3, "8c5028")
    l.disco(25, 10, 1.6, "c8844c")
    cara(l, 10, 10, 5)
    aletita(l, 21, 23, 9, 7, D[1:4])
    l.contorno(X)
    return recortar(l)


@m("pudin_matcha", "Matcha-pudding puffer", 2, (6, 11), 0.26, "saltarin", "It won't stop wobbling")
def _():
    l = Lienzo(46, 36)
    colita(l, 30, 20, 12, 8, r("5c8434 94bc54 d4ec9c"))
    for y in range(6, 31):
        a = 8.5 + (y - 6) * 0.22
        for x in range(int(19 - a), int(19 + a) + 1):
            if y in (6, 30) and (x < 19 - a + 2 or x > 19 + a - 2):
                continue
            goteo = 11 + (3 if x % 7 in (2, 3) else 1 if x % 7 in (1, 4) else 0)
            c = ("6c3c20" if y > 8 else "a4643c") if y < goteo else "c8e08c" if x < 19 - a + 5 else "94b854" if x > 19 + a - 5 or y > 28 else "b0d070"
            l.punto(x, y, c)
    l.rect(12, 7, 6, 1, "e0a878")
    cara(l, 11, 17, 5, "f4a8a0")
    aletita(l, 22, 22, 9, 6, r("5c8434 94bc54 d4ec9c"))
    l.contorno(X)
    return recortar(l)


@m("raya_dona", "Matcha-doughnut ray", 2, (12, 24), 0.36, "tranquilo", "A hole in one")
def _():
    l = Lienzo(74, 46)
    tubo(l, [(40, 22, 2), (52, 25, 1.5), (62, 20, 1.2), (70, 23, 0.8)], r("7c4c24 c08c4c e4b87c"), borde=False)
    M = r("7c4c24 c08c4c dcac6c f0d09c")
    V = r("5c8434 84ac48 a8cc60 d0e890 f0fcc8")
    elipse(l, 24, 22, 20, 17, M)
    elipse(l, 23, 21, 17.4, 14.6, V, dibujo=lambda a, b, t: V[2] if a * a + b * b > 0.86 else None)
    chis = ("fc7c8c", "fce06c", "ffffff", "7cc8e8")
    for i in range(15):
        g, k = i * 2.4, 9.4 + i % 3 * 1.8
        l.rect(int(24 + math.cos(g) * k * 1.16), int(21 + math.sin(g) * k * 0.98), 2, 1, chis[i % 4])
    elipse(l, 25, 22, 5.4, 4.6, M)
    l.contorno(X)
    for y in range(17, 27):
        for x in range(19, 32):
            if ((x + 0.5 - 25) / 4) ** 2 + ((y + 0.5 - 22) / 3.3) ** 2 < 1:
                l.punto(x, y, (0, 0, 0, 0))
            elif ((x + 0.5 - 25) / 5) ** 2 + ((y + 0.5 - 22) / 4.3) ** 2 < 1:
                l.punto(x, y, X)
    for y in (14, 27):
        l.rect(8, y, 4, 4, V[4])
        _ojito(l, 9, y + 1)
    return recortar(l)


@m("taiyaki_matcha", "Matcha taiyaki", 2, (9, 15), 0.3, "tranquilo", "Technically, it is a fish")
def _():
    def molde(t, v, x, y):
        y = int(round(y))
        if t > 0.28 and v < 0.94:
            a, b = (x + (y // 4 % 2) * 3) % 6, y % 4
            if (a in (0, 5) and b == 0) or (a in (1, 4) and b == 1) or (a in (2, 3) and b == 2):
                return "64883a"
        if 0.24 < t < 0.28:
            return "64883a"
    return pez(41, 21, "redondo", r("c4dc80 a8c864 94b450 7c9c40"), r("5c8034 8cb04c c8e08c"), ("doble", 0.26, 0.95), (0.4, 0.7, 0.24, "baja"), (0.56, 0.78, 0.16), 0.12, 0.15, molde, ojo="f4f8d0", tam_ojo=2)


@m("tarta_vasca", "Basque-cheesecake fish", 2, (7, 13), 0.3, "pesado", "Burnt on purpose")
def _():
    def tarta(t, v, x, y):
        if v < 0.2 or t > 0.94:
            return "5c3420" if ruido(x, y, 4, 2) > 0.4 else "7c4c28"
        if v < 0.28:
            return "a4743c"
    return pez(36, 21, "torpedo", r("dce4a0 c8d888 b8cc78 a4bc64"), r("5c3420 94602c d09c5c"), ("abanico", 0.22, 0.8), (0.36, 0.66, 0.2, "baja"), (0.6, 0.78, 0.16), 0.14, 0.14, tarta)


@m("te_burbujas", "Bubble-tea fish", 2, (7, 12), 0.3, "saltarin", "Less sugar, extra fins")
def _():
    l = Lienzo(58, 40)
    colita(l, 42, 23, 13, 9, r("5c8434 94bc54 d4ec9c"))
    l.linea([(11, 16), (5, 3)], "f07c94", 3)
    for y in range(12, 35):
        a = 1.4 * math.cos((y - 23) / 12)
        for x in range(8, 45):
            h = 11 - (x - 8) * 0.06
            if abs(y - 23) > h:
                continue
            c = "fffaf0" if x < 14 + 1.5 * math.sin(y * 0.8) else "d4e4a4" if x < 20 + 2 * math.sin(y * 0.6) else "a8cc68" if y < 30 else "8cb450"
            l.punto(x, y, "ffffff" if y == 15 and x < 36 else c)
    for x, y in ((38, 17), (41, 21), (37, 23), (41, 27), (36, 29), (33, 19), (33, 26), (29, 30)):
        l.disco(x, y, 1.7, "3c2420")
        l.punto(x - 1, y - 1, "a47c70")
    l.rect(6, 12, 3, 23, "e4ecec")
    cara(l, 15, 18, 5, "f4a8b0")
    aletita(l, 24, 24, 8, 7, r("5c8434 94bc54 d4ec9c"))
    l.contorno(X)
    return recortar(l)


@m("daifuku_fresa", "Strawberry-daifuku fish", 2, (5, 10), 0.26, "tranquilo")
def _():
    def fresa(l, F):
        x, y = F.px(0.52), F.top(0.5) - 2
        elipse(l, x, y, 6, 6, r("a42430 dc3c44 f0645c fc9c8c"), dibujo=lambda a, b, t: "fce4a0" if (int(a * 6) + int(b * 6) * 2) % 4 == 0 else None)
        for d in (-3, 0, 3):
            l.linea([(x, y - 5), (x + d, y - 8)], "5ca044", 2)
    return pez(34, 21, "globo", r("dcf0b0 c8e094 b4d07c 9cbc64"), r("84a84c b8d47c ecf8c8"), ("redonda", 0.24, 0.6), None, None, 0.12, 0.14, lambda t, v, x, y: "f8fcec" if ruido(x, y, 2, 1.8) > 0.66 and v < 0.5 else None, detras=fresa, aire=4)


# ---------------------------------------------------------------- la mesa de té
@m("pez_batidor", "Tea-whisk fish", 2, (8, 15), 0.34, "nervioso", "W, W, W, never in circles")
def _():
    B = r("84602c b89048 dcbc74 f4e0a4")

    def puas(l, F):
        x, y = F.px(0.96), F.cy
        for i in range(-5, 6):
            l.linea([(x - 1, y + i * 0.5), (x + 8, y + i * 1.9), (x + 15, y + i * 1.3)], B[3] if i % 2 else B[2])
            l.rect(int(x + 13), int(y + i * 1.35), 3, 1, "a4cc54")
    return pez(33, 12, "torpedo", r("e8cc88 d4b068 bc9450 a47c3c"), r("84602c c49c54 ecd498"), ("punta", 0.1, 0.5), (0.3, 0.56, 0.4, "alta"), (0.5, 0.68, 0.3), 0.2, 0.17, lambda t, v, x, y: "3c5a24" if t > 0.9 or 0.74 < t < 0.78 else "a47c3c" if 0.48 < t < 0.52 else None, detras=puas)


@m("cucharita_te", "Tea-scoop fish", 2, (10, 18), 0.32, "tranquilo", "Two scoops, 70 degrees")
def _():
    l = Lienzo(66, 26)
    B = r("6c4420 a87838 d0a458 ecd088 fcf0c0")
    colita(l, 51, 14, 11, 7, r("84602c c49c54 ecd498"))
    tubo(l, [(6, 7, 2), (10, 12, 4.4), (18, 14, 4), (30, 13, 3.4), (52, 14, 2.4)], B, lambda u, v, s, t: B[1] if 27 < s < 30 else None)
    elipse(l, 8, 6, 5, 3, r("5c9430 84b840 b4dc64 dcf490"), giro=-20)
    _ojito(l, 14, 11)
    aletita(l, 26, 15, 8, 7, r("84602c c49c54 ecd498"))
    aletita(l, 28, 11, 8, 6, r("84602c c49c54 ecd498"), -1)
    l.contorno(X)
    return recortar(l)


@m("cuenco_matcha", "Tea-bowl puffer", 2, (7, 13), 0.34, "pesado", "Turn it twice before you sip")
def _():
    l = Lienzo(54, 38)
    C = r("3c2c34 64505c 8c7884 bcaab0 e8dce0")
    colita(l, 36, 20, 13, 9, C[1:4])
    forma(l, [(4, 10), (36, 10), (35, 20), (30, 28), (24, 31), (16, 31), (10, 28), (5, 20)], C)
    l.rect(14, 31, 12, 3, C[1])
    elipse(l, 20, 10, 16.5, 5, r("8c7884 7cac3c 94c44c b4dc64"), dibujo=lambda a, b, t: "e4f4ac" if ruido(a * 14, b * 8, 3, 1.7) > 0.62 else None)
    for x in range(6, 35):
        h = 15 + int(3 * math.sin(x * 0.5) + 2)
        l.rect(x, 14, 1, max(0, h - 14), "dcd0c4")
    cara(l, 9, 18, 5, "e89c98")
    aletita(l, 22, 22, 9, 7, C[1:4])
    l.contorno(X)
    return recortar(l)


@m("natsume", "Tea-caddy fish", 2, (6, 12), 0.34, "pesado", "Lacquered forty times")
def _():
    def laca(l, F):
        for t, v in ((0.44, 0.24), (0.62, 0.66), (0.82, 0.3)):
            flor5(l, *en(F, t, v), "f0c04c", "fff0b0", "c8902c")
        l.linea([(F.px(0.34), F.cy + 4), (F.px(0.6), F.cy), (F.px(0.9), F.cy - 3)], "c8902c")
    return pez(33, 20, "torpedo", r("6c3438 3c1c24 2c141c 200c14"), r("7c1c24 c43434 f0786c"), ("abanico", 0.28, 0.85), (0.36, 0.62, 0.22, "baja"), (0.6, 0.78, 0.2), 0.16, 0.15, lambda t, v, x, y: "a82c30" if 0.28 < t < 0.32 else None, ojo="f0c04c", delante=sobre_cuerpo(laca))


@m("recolectora", "Tea-picker fish", 2, (8, 15), 0.34, "tranquilo", "Two leaves and a bud", estacion="primavera")
def _():
    def sombrero(l, F):
        x, y = F.px(0.22), F.top(0.22) + 2
        forma(l, [(x - 11, y), (x, y - 9), (x + 12, y + 1)], r("8c6428 c89c48 e8c878 fcecb0"))
        l.rect(int(x) - 6, int(y) - 3, 13, 1, "c84038")

    def cesta(l, F):
        x, y = F.px(0.58), F.top(0.58) + 1
        for k in (-4, 0, 4):
            hoja(l, x + k, y - 4, -90 + k * 8, 7, 4, r("3c6c2c 64a03c a8d468"))
        caja(l, int(x) - 7, int(y) - 6, 14, 9, r("7c5428 b88848 e0b878"), 1)
        for i in range(-6, 7, 3):
            l.rect(int(x) + i, int(y) - 5, 1, 7, "94683a")
    return pez(38, 15, "huso", r("4c7ca4 74a4c4 b0d0e0 f0f8f8"), r("3c6c94 7cacc8 d0e8f0"), ("suave", 0.26, 1.15), None, (0.64, 0.8, 0.24), 0.22, 0.17, lambda t, v, x, y: "f0f8f8" if t > 0.3 and x % 5 == 0 and int(round(y)) % 4 == 0 else None, detras=cesta, delante=sombrero, aire=8)


# ---------------------------------------------------------------- vecinos del bosque
@m("pez_ardilla", "Squirrel fish", 2, (8, 15), 0.38, "saltarin", "It has hickory nuts everywhere")
def _():
    R = r("7c3c1c b4642c dc8c44 f4b874 fce0b0")

    def cola(l, F):
        x, y = F.px(0.92), F.cy
        tubo(l, [(x, y, 3), (x + 7, y - 3, 5), (x + 8, y - 13, 5.4), (x + 2, y - 18, 4)], R, lambda u, v, s, t: R[4] if abs(v) < 0.26 and int(s) % 3 else None)

    def orejas(l, F):
        for t in (0.14, 0.24):
            x, y = F.px(t), F.top(t) + 1
            l.linea([(x, y), (x + 1, y - 5)], R[1], 3)
            l.punto(x + 1, y - 6, R[0])
        elipse(l, F.px(0.1), F.bot(0.16) + 1, 3.4, 3, r("5c3418 9c6438 cc9860"))
    return pez(33, 15, "carpa", r("dc8c44 e49c54 f0b874 fff0d8"), R[1:4], ("punta", 0.1, 0.4), None, (0.6, 0.78, 0.2), 0.2, 0.18, detras=cola, delante=orejas, aire=8)


@m("locha_carpintera", "Woodpecker loach", 2, (9, 18), 0.38, "tirones", "Knock knock", hora="amanecer dia")
def _():
    def pico(l, F):
        l.linea([(F.px(-0.2), F.cy + 1), (F.px(0.05), F.cy)], "8c8474", 2)

    def cresta(l, F):
        aleta(l, [(F.px(0.06), F.top(0.1) + 2), (F.px(0.14), F.top(0.1) - 5), (F.px(0.34), F.top(0.3) - 5), (F.px(0.28), F.top(0.28) + 1)], (F.px(0.08), F.cy), r("a41c24 dc3434 fc7c64"), 6)
    return pez(43, 11, "torpedo", r("3c4838 54644c 6c8060 a4ac84"), r("2c3028 5c6850 dce4cc"), ("lira", 0.22, 1.2), None, (0.66, 0.8, 0.24), 0.2, 0.17, junta(barras("f0f4e4", (0.46, 0.58, 0.7, 0.82), 0.022), lambda t, v, x, y: "f4f0d8" if t < 0.3 and v > 0.5 else None), detras=pico, delante=cresta)


@m("rana_lenteja", "Duckweed frog", 2, (5, 10), 0.34, "saltarin", "Nobody can see me")
def _():
    def gorrito(l, x, y):
        for a, b in ((-12, -13), (-7, -15), (-2, -13), (3, -14), (7, -10), (11, -6), (14, -2), (0, -9), (6, -5)):
            l.rect(int(x + a), int(y + b), 4, 3, "84bc3c")
            l.rect(int(x + a), int(y + b), 3, 1, "c8ec7c")
    return rana(32, r("4c5c3c 74844c a0ac6c ccd09c"), r("f4ecd0 dccca4"), lambda a, b, t: "5c6c3c" if ruido(a * 12, b * 9, 6, 3) > 0.66 else None, gorrito)


@m("oruga_te", "Caterpillar loach", 2, (6, 13), 0.3, "pesado", "It's eating the tea menu")
def _():
    l = Lienzo(64, 32)
    R = r("3c7024 64a434 90cc4c c0ec7c e8fcb4")
    colita(l, 51, 19, 11, 7, R[1:4])
    for i, (x, y) in enumerate(((48, 19), (41, 17), (34, 15), (27, 16), (20, 18))):
        elipse(l, x, y, 6, 6.4, R)
        l.disco(x, y + 1, 1.3, "f0d044" if i % 2 else "e8704c")
        l.rect(x - 1, int(y) + 6, 3, 3, "4c7c2c")
        l.linea([(x, y - 6), (x + 1, y - 9)], "3c7024")
    elipse(l, 12, 18, 8, 8, R)
    for d in (0, 5):
        l.linea([(10 + d, 11), (7 + d * 1.6, 5)], "3c5424")
        l.disco(7 + d * 1.6, 5, 1.2, "f07c5c")
    cara(l, 7, 14, 5, "f4a48c")
    l.contorno(X)
    return recortar(l)


@m("escarabajo_joya", "Jewel-beetle fish", 2, (4, 8), 0.34, "nervioso", estacion="verano")
def _():
    def elitros(t, v, x, y):
        if t < 0.24:
            return "2c5c84" if v < 0.5 else "3c84a4"
        if abs(v - 0.34) < 0.06:
            return "e85c4c"
        if abs(v - 0.44) < 0.04:
            return "f8cc54"
    return pez(33, 15, "disco", r("34a46c 54c474 84e07c 3c9c8c 2c7474"), r("2c6c7c 4cb48c b4f0a4"), ("doble", 0.24, 0.9), (0.34, 0.68, 0.22, "baja"), (0.58, 0.8, 0.2), 0.18, 0.16, elitros, ojo="fce88c")


# ---------------------------------------------------------------- un día en el lago
@m("pez_kayak", "Kayak fish", 2, (14, 26), 0.4, "tirones", "Keep left of the cypresses")
def _():
    def remo(l, F):
        x, y = F.px(0.5), F.cy
        l.linea([(x - 9, y + 12), (x + 7, y - 13)], "3c4454", 2)
        elipse(l, x - 10, y + 13, 3.2, 4.6, r("2c6c9c 4ca4cc 9ce0f0"), giro=30)
        elipse(l, x + 8, y - 14, 3.2, 4.6, r("2c6c9c 4ca4cc 9ce0f0"), giro=30)
    return pez(55, 12, "aguja", r("fcb45c f48c34 e06c24 b84c1c"), r("b84c1c f08434 fcc88c"), ("punta", 0.14, 1.2), None, (0.7, 0.82, 0.2), 0, 0, lambda t, v, x, y: "3c3040" if 0.4 < t < 0.62 and v < 0.34 else "fff4dc" if 0.62 < v < 0.74 and t > 0.2 else None, delante=remo, aire=10)


@m("timbre_bici", "Bike-bell fish", 2, (6, 11), 0.34, "nervioso", "Ring ring! On your left!")
def _():
    l = Lienzo(48, 34)
    S = r("4c5c70 8494a8 b4c4d0 dce8ec ffffff")
    colita(l, 32, 20, 12, 8, S[1:4])
    forma(l, [(5, 21), (6, 13), (12, 6), (20, 4), (28, 7), (33, 14), (34, 21)], S)
    l.rect(4, 21, 32, 3, S[1])
    l.rect(4, 21, 32, 1, S[3])
    tubo(l, [(12, 25, 2.4), (28, 25, 2.4)], r("2c2c38 54586c 8c94a4"), recta=True)
    l.linea([(28, 10), (37, 6)], S[1], 2)
    l.disco(20, 4, 2, "e8604c")
    cara(l, 10, 13, 5, "f4b0a8")
    l.contorno(X)
    return recortar(l)


@m("carpa_tienda", "Camping-tent fish", 2, (9, 17), 0.36, "pesado", "Yes, it's a carp", estacion="otono")
def _():
    l = Lienzo(56, 38)
    T = r("a86c1c e09c2c f8c44c fce08c")
    colita(l, 41, 24, 12, 9, T[:3])
    forma(l, [(4, 31), (21, 5), (25, 5), (44, 31)], T)
    for y in range(8, 31):
        a = (y - 6) * 0.3
        l.linea([(23 + a * 0.4, y), (23 + a * 1.5, y)], "5c3c2c")
    l.linea([(23, 6), (30, 30)], "fff0b8")
    l.linea([(23, 5), (23, 2)], "5c3c2c", 2)
    l.rect(3, 30, 42, 2, "84a444")
    cara(l, 13, 20, 5, "f08c6c")
    l.contorno(X)
    return recortar(l)


@m("pez_camara", "Camera fish", 2, (7, 13), 0.34, "nervioso", "Everyone stops here for the photo")
def _():
    l = Lienzo(54, 36)
    colita(l, 36, 20, 13, 9, r("5c4438 94705c d0ac8c"))
    caja(l, 5, 9, 33, 22, r("9ca4a4 d4dcd8 f8fcf8"), 1)
    l.rect(5, 15, 33, 11, "7c5440")
    for x in range(6, 38, 3):
        l.punto(x, 17 + x % 2 * 5, "94705c")
    caja(l, 12, 5, 11, 5, r("848c8c c0c8c4 ecf0ec"), 1)
    l.rect(28, 7, 5, 2, "e0604c")
    l.disco(17, 20, 8, "3c3c48")
    l.disco(17, 20, 6, "94a4ac")
    l.disco(17, 20, 4.6, "1c2c44")
    l.disco(16, 19, 2, "4c8cb4")
    l.rect(14, 16, 2, 2, "ffffff")
    l.rect(31, 11, 4, 3, "fce88c")
    l.contorno(X)
    return recortar(l)


@m("pez_termo", "Thermos fish", 2, (9, 16), 0.34, "pesado", "Still hot", estacion="invierno")
def _():
    l = Lienzo(62, 32)
    colita(l, 47, 16, 11, 9, r("2c5c4c 4c9474 9cd4ac"))
    caja(l, 12, 6, 36, 20, r("2c5c4c 3c7c64 64ac8c"), 2)
    caja(l, 4, 8, 10, 16, r("a8b0b0 d8e0dc ffffff"), 2)
    l.rect(14, 6, 2, 20, "e4dcc4")
    l.rect(40, 6, 2, 20, "e4dcc4")
    hoja(l, 30, 21, -60, 11, 6, r("94c46c bce08c ecfcc4"))
    cara(l, 18, 11, 5, "f0a08c")
    aletita(l, 27, 20, 9, 8, r("2c5c4c 4c9474 9cd4ac"))
    l.contorno(X)
    for d in (0, 5):
        for i in range(5):
            l.punto(6 + d + (i % 2), 5 - i, "ffffff")
    return recortar(l)


@m("tabla_remo", "Paddleboard fish", 2, (15, 28), 0.38, "tranquilo", "Balance first, selfie later", estacion="verano")
def _():
    l = Lienzo(84, 38)
    colita(l, 62, 20, 13, 9, r("1c6c84 4cb4bc c0f0e4"))

    def tabla(u, v, s, t):
        if 0.3 < u < 0.74 and abs(v) < 0.56:
            return "4ca8ac" if (int(s) + int((v + 2) * 5)) % 4 == 0 else "6cc4c0"
        if 0.14 < u < 0.18:
            return "f0845c"
        if 0.19 < u < 0.22 or 0.82 < u < 0.86:
            return "2c8c9c"
    tubo(l, [(5, 20, 2), (14, 20, 7), (34, 20, 9), (54, 20, 8), (66, 20, 4)], r("8c7c64 dcccac f4ead0 fffaec ffffff"), tabla)
    l.linea([(26, 31), (56, 7)], "3c3440", 2)
    l.linea([(26, 30), (56, 6)], "84748c")
    elipse(l, 59, 5, 5, 3, r("a83c1c e8642c fc9448 ffc88c"), giro=-40)
    l.rect(23, 31, 4, 3, "e8642c")
    ojo(l, 12, 16, 5)
    l.rect(15, 23, 3, 2, "f4a48c")
    l = contornear(l, X)
    return recortar(l)


@m("sombrero_bambu", "Bamboo-hat fish", 2, (8, 14), 0.34, "tranquilo", "The boatman lent it", lluvia=True)
def _():
    def sombrero(l, F):
        x, y = F.px(0.3), F.top(0.3) + 3
        S = r("7c5828 b88c44 dcb86c f8e4a8")
        forma(l, [(x - 15, y + 1), (x - 1, y - 11), (x + 2, y - 11), (x + 16, y + 1)], S)
        for k in range(-12, 14, 4):
            l.linea([(x + k * 0.14, y - 9), (x + k, y)], S[1])
    return pez(38, 17, "redondo", r("5c7474 84a09c b4c8c0 e4ece0"), r("4c6464 84a09c c8dcd4"), ("suave", 0.28, 1), None, (0.62, 0.8, 0.22), 0.2, 0.17, None, 0.2, delante=sombrero, aire=6)


@m("caqui", "Persimmon fish", 2, (6, 11), 0.3, "tranquilo", "Sweet after the first frost", estacion="otono")
def _():
    def hojas(l, F):
        x, y = F.px(0.9), F.cy
        for g in (-70, -25, 25, 70):
            hoja(l, x, y, g + 180 if abs(g) > 90 else g, 9, 5, r("4c6024 7c9438 b4c464"))
    return pez(31, 22, "globo", r("fcac54 f88c34 e87024 cc5818"), r("4c6024 84983c c4cc70"), ("redonda", 0.16, 0.5), None, None, 0.12, 0.16, lambda t, v, x, y: "fcd49c" if 0.34 < t < 0.5 and 0.12 < v < 0.24 else None, delante=hojas)


@m("yangmei", "Bayberry puffer", 2, (3, 6), 0.28, "nervioso", "Zhejiang's June sweetheart", estacion="verano")
def _():
    def bolitas(t, v, x, y):
        y = int(round(y))
        a, b = (x + y // 2 % 2) % 3, y % 2
        return "5c1030" if a == 0 and b == 0 else "f06c84" if a == 1 and b == 1 and v < 0.6 else None

    def hojita(l, F):
        hoja(l, F.px(0.5), F.top(0.5) + 2, -40, 12, 6, r("2c6430 4c9440 8ccc64"))
    return pez(26, 22, "globo", r("d83c5c c02c50 a02044 7c1838"), r("7c1838 c03454 f08c9c"), ("redonda", 0.24, 0.6), None, None, 0.12, 0.17, bolitas, detras=hojita, aire=4)


@m("bosque_rojizo", "Autumn-cypress fish", 2, (10, 20), 0.38, "tranquilo", "When the whole forest turns to copper", estacion="otono")
def _():
    def copas(l, F):
        for t, h in ((0.32, 11), (0.5, 15), (0.68, 11)):
            x, y = F.px(t), F.top(t) + 2
            cipres(l, x, y, h, r("c0502c e87c34 fcb454"))
    return pez(44, 13, "carpa", r("c87c3c 9c5c34 7c4430 acb454"), r("a44424 e08040 fcc874"), ("suave", 0.28, 1.25), None, (0.62, 0.82, 0.26), 0.22, 0.17, lambda t, v, x, y: "5c3428" if t > 0.26 and x % 5 == 0 and v > 0.1 and v < 0.74 else None, detras=copas, aire=6)


@m("bosque_niebla", "Misty-forest fish", 2, (10, 20), 0.34, "tranquilo", "Gone by eight", hora="amanecer")
def _():
    def pinos(t, v, x, y):
        if t < 0.24:
            return None
        k = (x % 9) - 4
        alto = 0.16 + (x // 9 % 3) * 0.07
        if v > alto + abs(k) * 0.1 and v < 0.72 and abs(k) < 4:
            return "5c7c84" if v < 0.5 else "84a0a4"
        if v >= 0.72:
            return "dcecc4" if (x + int(y)) % 3 else "b4d08c"
    return pez(44, 17, "redondo", r("c4cce0 d4dce8 e4e8ec f0f4ec"), r("94a8b8 c8d4dc f4f8f8"), ("velo", 0.34, 1.3), (0.3, 0.72, 0.3, "vela"), (0.58, 0.84, 0.24, "velo"), 0.2, 0.16, pinos)


@m("cipres_nevado", "Snowy-cypress fish", 2, (9, 18), 0.34, "tranquilo", "The matcha lake, in white", estacion="invierno")
def _():
    def nieve(l, F):
        for t, h in ((0.34, 9), (0.52, 14), (0.7, 10)):
            x, y = F.px(t), F.top(t) + 2
            cipres(l, x, y, h, r("3c6458 5c8c7c ffffff"))
    return pez(41, 13, "carpa", r("ffffff e8f0f8 a8bccc 7c98b0"), r("7c98b0 b8d0e0 f4fcff"), ("abanico", 0.24, 1.2), None, (0.62, 0.8, 0.24), 0.2, 0.17, lambda t, v, x, y: "ffffff" if ruido(x, y, 5, 1.5) > 0.7 else None, detras=nieve, aire=6)


@m("corazon_lenteja", "Heart-duckweed fish", 2, (4, 9), 0.28, "tranquilo", "It was heart-shaped when we got here ♥")
def _():
    def corazon(l, F):
        x, y = en(F, 0.56, 0.5)
        for j, fila in enumerate(("0110110", "1111111", "1111111", "0111110", "0011100", "0001000")):
            for i, c in enumerate(fila):
                if c == "1":
                    l.punto(x - 3 + i, y - 3 + j, "fc7c8c" if j < 2 else "e84c6c")
    return pez(33, 18, "redondo", r("b4dc6c 98c854 80b044 689838"), r("5c8c34 94c450 d8f09c"), ("doble", 0.3, 1), (0.34, 0.66, 0.28, "alta"), (0.6, 0.8, 0.2), 0.18, 0.15, lambda t, v, x, y: "d8f498" if ruido(x, y, 9, 1.8) > 0.7 else None, delante=corazon)


if __name__ == "__main__":
    print(len(MATCHA))
