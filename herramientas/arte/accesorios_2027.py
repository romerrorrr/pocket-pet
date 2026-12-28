"""Los 102 accesorios de los lunes de 2027. Uso: python3 herramientas/arte/accesorios_2027.py [id ...]

Cada función dibuja en un lienzo de 96x96 ya puesto en su lugar. q es "baozi" o "mantou".
Las prendas con mangas usan ropa.prenda, que las hace en las cuatro figuras.
"""

import math
import sys

from formas import Lienzo, elipse, letras, tubo
from pez import _poli, aleta, mezcla, ruido
from ropa import (
    AZUL, CENTRO, CREMA, FRENTE, MADERA, OJOS, ORO, PAJA, ROJO, ROSA, VERDE, ala, bolso, bufanda, con_borde, copa, cordel,
    corona, curva_cuello, detras_del_pie, florecita, forma, hojita, moño, pinta, prenda, r,
)

A = {}  # id: (zona, función)


def cabeza(id):
    def f(fn):
        A[id] = ("cabeza", lambda l, q: fn(l, 47, FRENTE[q], q))
        return fn
    return f


def cuello(id):
    def f(fn):
        A[id] = ("cuello", lambda l, q: fn(l, CENTRO[q.split("_")[0]], q))
        return fn
    return f


def cara(id):
    def f(fn):
        A[id] = ("cara", lambda l, q: fn(l, *OJOS[q], q))
        return fn
    return f


def cuerpo(id):
    def f(fn):
        A[id] = ("cuerpo", fn)
        return fn
    return f


# ---------------------------------------------------------------- 1. Panadería de barrio
@cabeza("gorro_panadero")
def _(l, x, y, q):
    for a, b, k in ((-10, -10, 7), (11, -10, 7), (0, -13, 8.6)):
        elipse(l, x + a, y + b, k, k * 0.86, CREMA)
    elipse(l, x + 0.5, y - 8, 15, 6, CREMA, borde=False)
    copa(l, x, y + 1, 14, 6, r("8c4a28 b8683c dc9058 f0b480"), 1, lambda u, v, a, b, k: "fff4dc" if a % 4 == 0 and 0.2 < v < 0.8 else None, 1)


@cuerpo("delantal_pan")
def _():
    def f(p):
        if p.dy < 9 and abs(p.dx) > 5:
            return "fff8ea"
        if (p.x + p.y) % 6 == 0 and p.dy > 8:
            return "f0c890"
        return None
    def bolsillo(l, cx, q, pose):
        if not pose:
            l.rect(cx - 3, 55, 7, 5, "e0a868")
            l.rect(cx - 3, 55, 7, 1, "a86c38")
            l.rect(cx - 1, 53, 2, 2, "d08840")
            l.rect(cx + 1, 52, 2, 3, "e8a850")
    prenda("delantal_pan", "delantal", r("94643c d8a870 f4dcb0 fff4dc"), f, bolsillo)


@cuello("collar_pretzel")
def _(l, x, q):
    cordel(l, x, "a83c38", 8, 43.5, 3)
    B = {"a": "8c4c1c", "b": "cc8438", "c": "f0b868", "s": "ffffff"}
    con_borde(l, lambda m: letras(m, x - 6, 47, (
        "..ccc...ccc..", ".cbbbc.cbsbc.", "cbb.bbcbb.bbc", "cb...bbb...bb", "bs...cbb...ba", "bb..cbabb..ba", ".bbcbs.abbba.", "..cbba.abba..", ".cbbabbbabba.", ".bba.....abba",
    ), B), "4c2410")


# ---------------------------------------------------------------- 2. Día de nieve
@cabeza("orejeras_pompon")
def _(l, x, y, q):
    y += 2
    tubo(l, [(x - 17, y, 1.4), (x - 12, y - 9, 1.6), (x + 0.5, y - 12, 1.7), (x + 13, y - 9, 1.6), (x + 18, y, 1.4)], r("3c5c8c 5c88bc 88b4e0 c0e0fc"))
    for s in (-1, 1):
        a = x + 0.5 + s * 17
        elipse(l, a, y + 2, 6.4, 6.4, r("7c94b8 c4d4ec e8f0fc ffffff"), dibujo=lambda u, v, t: "c4d4ec" if ruido(u * 9 + 30, v * 9 + 30, 4, 2) > 0.68 else None)


@cabeza("gorro_copo")
def _(l, x, y, q):
    N = r("1c3c6c 2c64a4 4c94d0 88c4ec c8ecff")
    elipse(l, x + 0.5, y - 16, 4, 4, r("7c94b8 c4d4ec eef6ff ffffff"))
    copa(l, x, y - 2, 15, 13, N, 0.62, lambda u, v, a, b, k: "ffffff" if (abs(a - x) + abs(b - y + 8)) in (0, 2) or (abs(a - x) == 2 and b == y - 8) or (abs(b - y + 8) == 3 and a == x) else None, 5)
    copa(l, x, y + 1, 16, 5, r("7c94b8 c4d4ec e4f0fc ffffff"), 1, lambda u, v, a, b, k: "a8c4e4" if a % 3 == 0 else None, 1)


@cuello("bufanda_nieve")
def _(l, x, q):
    bufanda(l, x, r("2c4c7c 5c8cc0 94c4e8 d0ecfc ffffff"), lambda u, v, a, b, k: "ffffff" if a % 6 in (0, 1) else None, flecos="d0ecfc")


# ---------------------------------------------------------------- 3. Visita del ovni
@cabeza("gorro_ovni")
def _(l, x, y, q):
    y -= 3
    elipse(l, x + 0.5, y - 8, 9, 9, r("4c9c90 9ce8d0 c8fce4 f0fff8"))
    elipse(l, x + 0.5, y - 7, 5.4, 5.6, r("2f7a4c 5cc478 8cec98 c0ffb8"))
    for s in (-3, 2):
        l.rect(x + s, y - 9, 2, 3, "1c1428")
        l.punto(x + s, y - 9, "ffffff")
    l.rect(x, y - 5, 2, 1, "2f7a4c")
    elipse(l, x + 0.5, y, 19, 5.4, r("4c3c7c 8070b8 aca0dc d8d0f8 f8f4ff"))
    for i, a in enumerate((-14, -7, 0, 7, 14)):
        l.rect(x + a, y + 1 - abs(a) // 8, 2, 2, ("ffe066", "ff8ccc", "7ef0a8")[i % 3])


@cabeza("ojos_marcianos")
def _(l, x, y, q):
    tubo(l, [(x - 14, y - 3, 1.3), (x - 8, y - 8, 1.4), (x + 0.5, y - 9.5, 1.5), (x + 9, y - 8, 1.4), (x + 15, y - 3, 1.3)], r("2f6a44 4ca464 7cdc88 b8ffb0"))
    for a, b, c in ((-7, -10, -9), (1, -9, 0), (8, -10, 10)):
        l.linea([(x + a, y + b), (x + c, y + b - 4)], "4ca464", 2)
        elipse(l, x + c + 0.5, y + b - 6, 4, 4, r("2f6a44 d8f0d0 f8fff4 ffffff"))
        l.rect(x + c, y + b - 7, 2, 3, "7c3cb0")
        l.punto(x + c, y + b - 7, "e0b0ff")


@cuerpo("sudadera_marciana")
def _():
    def f(p):
        if p.puno or p.ruedo:
            return "f490d0" if p.y % 2 else "d868b4"
        if ruido(p.x, p.y, 7, 4.2) > 0.7:
            return "b088f0"
    def cara(l, cx, q, pose):
        x = cx if not pose else cx - (1 if q == "baozi" else 0)
        for s in (-3, 2):
            l.rect(x + s, 47, 2, 2, "1c1428")
        l.rect(x - 1, 50, 3, 1, "2f7a4c")
        for a, b in ((-7, 43), (-5, 44), (-2, 45), (0, 45), (2, 45), (5, 44), (7, 43)):
            l.rect(x + a, b, 2, 1, "f490d0")
    prenda("sudadera_marciana", "sueter", r("245c3c 54b470 80e494 b4ffb4"), f, cara)


# ---------------------------------------------------------------- 4. Carnaval de Barranquilla
@cabeza("corona_carnaval")
def _(l, x, y, q):
    for i, (a, b) in enumerate(corona(x, y - 5, 7, 15, 3)):
        hojita(l, a, b - 2, -90 + (a - x) * 2.6, 7, 3.6)
    C = (r("8c1c2c c83040 f05c5c ff9c8c"), r("8c5c10 d89c1c fccc3c fff08c"), r("1c5c8c 2c94c8 5cc8ec b0f0ff"), r("8c2060 cc3c90 f474b8 ffb8dc"))
    for i, (a, b) in enumerate(corona(x, y - 3, 7, 15, 4)):
        florecita(l, a, b, C[int(round((a - x + 15) / 5)) % 4], "fff4c0" if i % 2 else "ffd040", 3)


@cara("antifaz_carnaval")
def _(l, a, b, q):
    M = r("5c1450 a42c80 d850a8 f88cd0 ffc8ec")
    x = (a[0] + b[0]) / 2
    for i, s in ((0, -1), (1, 1)):
        for k, c in ((0, r("1c5c8c 2c94c8 5cc8ec b0f0ff")), (1, r("8c5c10 d89c1c fccc3c fff08c")), (2, r("1f5c34 3c9c50 78d470 c0f8a0"))):
            px, py = x + s * (11 + k * 2.4), a[1] - 4 + k * 1.5
            tubo(l, [(px, py, 1), (px + s * (2 + k), py - 5 + k, 2), (px + s * (4 + k * 2), py - 8 + k * 2.4, 0.8)], c)
    P = _poli([(x - 14, a[1] - 5), (x - 7, a[1] - 6), (x, a[1] - 3), (x + 7, a[1] - 6), (x + 14, a[1] - 5), (x + 13, a[1] + 2), (x + 8, a[1] + 4), (x + 2, a[1] + 2), (x - 2, a[1] + 2), (x - 8, a[1] + 4), (x - 13, a[1] + 2)])
    P = {(u, v) for u, v in P if not any(((u - ex) / 5.4) ** 2 + ((v - ey - 0.5) / 3.4) ** 2 < 1 for ex, ey in (a, b))}
    pinta(l, P, lambda u, v, o: "ffd85c" if o else M[3] if v < a[1] - 3 else M[2])


@cuerpo("capa_garabato")
def _():
    F = ("d83840", "f8c83c", "2f9450", "f8c83c")
    def f(p):
        if p.dy < 5:
            return "2a2438" if p.dy > 2 else "f8c83c"
        if p.ruedo or p.puno:
            return F[(p.x // 2) % 4]
        k = p.dx + (p.dy // 6) * 3
        if k % 8 == 0 and p.dy % 6 in (2, 4) or k % 8 in (1, 7) and p.dy % 6 == 3:
            return "f8c83c"
    prenda("capa_garabato", "capa_estrellas", r("4c0c18 a82030 d83840 f0605c"), f)


# ---------------------------------------------------------------- 5. Año Nuevo chino
@cabeza("gorro_leon")
def _(l, x, y, q):
    for s in (-1, 1):
        elipse(l, x + 0.5 + s * 14, y - 9, 4.4, 4.4, r("8c1c20 f8c840 ffe07c fff4b8"))
        elipse(l, x + 0.5 + s * 14, y - 9, 2, 2, r("d03838 d03838 ec6050"), borde=False)
    copa(l, x, y - 1, 15, 15, ROJO, 0.7, None, 5)
    for a in range(-14, 16, 4):
        elipse(l, x + a, y, 2.8, 2.6, r("b89c6c f4e8cc ffffff"))
    for s in (-1, 1):
        elipse(l, x + 0.5 + s * 6.5, y - 6, 4, 3.6, r("8c5c10 ffffff ffffff"))
        l.rect(int(x + s * 6.5), y - 7, 2, 3, "1c1428")
        tubo(l, [(x + 0.5 + s * 3, y - 11, 1.2), (x + 0.5 + s * 10, y - 12, 1.4)], r("8c5c10 fccc3c fff08c"))
    elipse(l, x + 0.5, y - 14, 3, 3, r("8c5c10 fccc3c ffe88c ffffff"))
    l.rect(x - 1, y - 4, 4, 2, "f8c840")


@cuello("collar_moneda")
def _(l, x, q):
    cordel(l, x, "d03838", 8, 43.5, 3.4)
    elipse(l, x + 0.5, 50, 4.4, 4.4, ORO)
    l.rect(x - 1, 49, 3, 3, "7a1c24")
    for i in (-2, 0, 2):
        l.linea([(x + i, 55), (x + i, 60)], "d03838" if i else "ec6050")
    l.rect(x - 1, 54, 3, 2, "fccc3c")


@cabeza("pinza_durazno")
def _(l, x, y, q):
    dx = 12
    tubo(l, [(x + dx - 9, y - 4, 1), (x + dx - 2, y - 7, 1.1), (x + dx + 6, y - 5, 0.8)], MADERA)
    florecita(l, x + dx - 1, y - 7, ROSA)
    florecita(l, x + dx + 5, y - 3, r("7c2448 d86c94 fcb8cc ffe4ec"), "ffd85c", 2)
    hojita(l, x + dx - 6, y - 5, 200, 5, 3)
    florecita(l, x + dx - 7, y - 9, r("7c2448 d86c94 fcb8cc ffe4ec"), "ffd85c", 2)


# ---------------------------------------------------------------- 6. Correo y cartas de amor
@cabeza("gorra_cartero")
def _(l, x, y, q):
    N = r("1c2850 2c4480 4468ac 6c94d0 a8c8f0")
    forma(l, [(x - 14, y - 4), (x - 18, y - 11), (x - 12, y - 16), (x + 13, y - 16), (x + 19, y - 11), (x + 15, y - 4)], N)
    copa(l, x, y - 1, 14, 5, r("1c2850 98202c d03838 ec6050"), 1, None, 1)
    elipse(l, x + 0.5, y, 13, 3, r("14182c 28304c 445078 7c8cb4"))
    elipse(l, x + 0.5, y - 8, 4, 3.4, ORO)
    letras(l, x - 1, y - 9, ("#.#", "###", ".#."), "c02838")


@cuello("bolso_cartero")
def _(l, x, q):
    def b(l, x, y):
        forma(l, [(x, y), (x + 14, y), (x + 14, y + 11), (x, y + 11)], MADERA)
        forma(l, [(x, y), (x + 14, y), (x + 13, y + 6), (x + 1, y + 6)], r("4a2a18 a8703c d09c5c ecc890"))
        l.rect(x + 5, y - 3, 7, 4, "fffaf0")
        l.linea([(x + 5, y - 3), (x + 8, y - 1), (x + 11, y - 3)], "c8a888")
        letras(l, x + 5, y + 4, ("#.#", "###", ".#."), "d83848")
    bolso(l, x, ("7a4a28", "d09c5c"), b, q)


@cabeza("clip_carta")
def _(l, x, y, q):
    a, b = x + 11, y - 6
    forma(l, [(a - 7, b - 4), (a + 6, b - 6), (a + 7, b + 2), (a - 6, b + 4)], r("8c6c5c ecd8c8 fff4ec ffffff"))
    l.linea([(a - 6, b - 3), (a + 1, b), (a + 5, b - 5)], "c8a090")
    letras(l, a - 2, b - 2, ("##.##", "#####", ".###.", "..#.."), "e83c58")
    l.punto(a - 1, b - 1, "ffb0bc")


# ---------------------------------------------------------------- 7. Faroles de papel
@cabeza("diadema_faroles")
def _(l, x, y, q):
    tubo(l, [(x - 16, y - 2, 1.2), (x - 9, y - 9, 1.4), (x + 0.5, y - 11, 1.5), (x + 10, y - 9, 1.4), (x + 17, y - 2, 1.2)], r("5c1420 98202c d03838 ec6050"))
    for a, b, k in ((-14, -4, 0), (-6, -8, 0), (15, -4, 0), (7, -8, 0)):
        l.rect(x + a, y + b, 1, 3, "e8b030")
        elipse(l, x + a + 0.5, y + b + 5, 3.8, 3.4, r("8c2c14 f07030 ffa83c ffe07c fff8c0"), dibujo=lambda u, v, t: "f07030" if abs(abs(u) - 0.5) < 0.14 else None)
        l.rect(x + a - 1, y + b + 8, 3, 2, "e8b030")


@cuello("collar_borla")
def _(l, x, q):
    cordel(l, x, "d8a030", 8, 43.5, 3)
    elipse(l, x + 0.5, 49, 3.4, 3.2, r("1f5a44 4ca880 80d8a8 c8fce0"))
    l.rect(x, 48, 1, 3, "1f5a44")
    l.rect(x - 1, 52, 3, 2, "fccc3c")
    forma(l, [(x - 2, 54), (x + 3, 54), (x + 4, 62), (x - 3, 62)], ROJO, lambda u, v, a, b, k: "98202c" if a % 2 else None)


@cabeza("sombrero_farol")
def _(l, x, y, q):
    l.rect(x - 1, y - 20, 3, 3, "e8b030")
    elipse(l, x + 0.5, y - 9, 15, 9, r("6c1420 b02430 e03c38 f87050 ffb07c"), dibujo=lambda u, v, t: "a01c2c" if min(abs(abs(u) - k) for k in (0.25, 0.62)) < 0.05 else "ffd85c" if abs(v) < 0.4 and abs(u) < 0.18 and (abs(u) < 0.06 or abs(v) < 0.1 or abs(v) > 0.3) else None)
    copa(l, x, y - 15, 8, 3, ORO, 0.9, None, 1)
    copa(l, x, y + 1, 13, 4, ORO, 1, None, 1)


# ---------------------------------------------------------------- 8. Tienda de discos
@cabeza("audifonos")
def _(l, x, y, q):
    y += 4
    tubo(l, [(x - 17, y, 1.6), (x - 14, y - 11, 1.8), (x + 0.5, y - 16, 2), (x + 15, y - 11, 1.8), (x + 18, y, 1.6)], r("1c1830 3c3858 645c84 a098c0"))
    for s in (-1, 1):
        a = x + 0.5 + s * 17
        elipse(l, a, y + 2, 4.6, 6.4, r("8c3414 d86428 f88c3c ffc070"))
        elipse(l, a + s, y + 2, 2.4, 3.6, r("5c2010 fff0d0 ffffff"))


@cara("gafas_disco")
def _(l, a, b, q):
    l.rect(a[0] + 4, a[1] - 2, b[0] - a[0] - 8, 2, "e8b030")
    for i, (x, y) in enumerate((a, b)):
        P = _poli([(x - 5.5, y - 4), (x + 6.5, y - 4), (x + 5, y + 4), (x - 3, y + 4)] if i else [(x - 5.5, y - 4), (x + 6.5, y - 4), (x + 4, y + 4), (x - 4, y + 4)])
        pinta(l, P, lambda u, v, o: "e8b030" if o else ("f06090", "f8a048", "f8dc60", "60d0b0", "6098f0", "a878e8")[(u - x + 6) // 2 % 6] if (u + v) % 5 else "ffffff")


@cuerpo("chaqueta_vinilo")
def _():
    def f(p):
        if p.puno or p.ruedo:
            return "f8c050" if p.y % 2 else "e07838"
        if p.manga:
            return ("d8c8b0", "e8dcc4", "f8f0dc", "fffaf0")[p.k]
        if p.dx in (0, 1):
            return "f0e8d8" if p.dx == 0 else "14121c"
    def disco(l, cx, q, pose):
        x = cx + 4
        l.disco(x, 49, 2.2, "f8c050")
        l.punto(x, 49, "8c2c14")
        l.rect(cx - 5, 43, 4, 2, "f8c050")
        l.rect(cx + 2, 43, 4, 2, "f8c050")
    prenda("chaqueta_vinilo", "tangzhuang", r("3c1420 7c2438 a83c50 d05c6c"), f, disco)


# ---------------------------------------------------------------- 9. Invernadero
@cabeza("sombrero_jardinera")
def _(l, x, y, q):
    tejido = lambda u, v, t: PAJA[2] if (int(u * 22) + int(v * 6)) % 3 == 0 else None
    ala(l, x, y - 1, 22, 5.6, PAJA, tejido)
    copa(l, x, y - 2, 13, 13, PAJA, 0.8, lambda u, v, a, b, k: PAJA[max(1, k - 1)] if (a + b) % 3 == 0 else None, 4)
    copa(l, x, y - 2, 13, 4, VERDE, 1, None, 0)
    florecita(l, x + 8, y - 5, r("8c5c10 e8a020 fcd040 fff49c"), "8c4a1c")
    florecita(l, x + 1, y - 4, r("5c6c8c d0d8ec ffffff ffffff"), "ffd040", 2)
    hojita(l, x + 12, y - 5, -20, 6, 3.6)


@cuello("guirnalda_hiedra")
def _(l, x, q):
    cordel(l, x, "2f7046", 9.5, 43.5, 5)
    for i, (a, b) in enumerate(curva_cuello(x, 7, 10, 44, 5)):
        hojita(l, a, b - 1, 90 - (a - x) * 2.6 + (14 if i % 2 else -14), 6.4 if i % 2 else 8, 4.6, VERDE if i % 2 else r("1f4a30 3c8c4c 68b85c a0d880 d8f4ac"))


@cabeza("brote")
def _(l, x, y, q):
    b = y - 7
    elipse(l, x + 0.5, b, 6, 3, r("4a2a18 7a4a28 a8703c c88c54"))
    tubo(l, [(x + 0.5, b - 1, 1.3), (x + 1, b - 6, 1.1), (x + 0.5, b - 9, 1)], VERDE)
    for s in (-1, 1):
        tubo(l, [(x + 0.5, b - 8, 0.9), (x + 0.5 + s * 5, b - 11.5, 2.9), (x + 0.5 + s * 11, b - 11, 0.8)], VERDE, lambda u, v, d, t: "e0fcb0" if abs(v) < 0.26 else None)


# ---------------------------------------------------------------- 10. Cerezos en flor
@cabeza("corona_petalos")
def _(l, x, y, q):
    tubo(l, [(x - 15, y - 5, 1.2), (x - 7, y - 2, 1.4), (x + 0.5, y - 1, 1.4), (x + 8, y - 2, 1.4), (x + 16, y - 5, 1.2)], MADERA)
    for i, (a, b) in enumerate(corona(x, y - 3, 5, 14, 4)):
        florecita(l, a, b, ROSA if i % 2 else r("a8486c f0a0b8 ffd0dc ffffff"), "ffd85c" if i % 2 else "e4749c")
    for a, b in ((-11, -8), (5, -7), (11, -9)):
        l.rect(x + a, y + b, 2, 2, "f8a8c0")
        l.punto(x + a, y + b, "ffdce4")


@cuerpo("kimono_sakura")
def _():
    def f(p):
        if p.dy < 11 and not p.manga:
            k = p.dx - (p.dy - 4)
            if k in (0, 1):
                return "fff8f8"
            if -p.dx - p.dy in (0, -1) and p.dy < 7:
                return "fff8f8"
        if 10 <= p.dy <= 13 and not p.manga:
            return "7c3c74" if p.dy in (10, 13) else "a85c9c"
        if p.puno or p.ruedo:
            return "fff0f4"
        a, b = (p.x * 3 + p.y * 5) % 23, 0
        if (p.x % 7, p.y % 8) in ((2, 1), (1, 2), (3, 2), (2, 3)):
            return "e0608c"
        if (p.x % 7, p.y % 8) == (2, 2):
            return "fff0a0"
    prenda("kimono_sakura", "hanfu", r("8c3c60 e898b0 f8c0d0 ffe0e8"), f)


@cabeza("horquilla_abanico")
def _(l, x, y, q):
    a, b = x + 9, y - 3
    P = {}
    for v in range(b - 13, b + 1):
        for u in range(a - 13, a + 14):
            d, t = math.hypot(u - a, v - b), math.degrees(math.atan2(b - v, u - a))
            if d <= 12.4 and 25 <= t <= 160:
                P[u, v] = (d, t)
    def f(u, v, o):
        d, t = P[u, v]
        if o:
            return "7c2448"
        if d < 4.5:
            return "a8703c" if int(t / 9) % 2 else "ecc890"
        if d > 11:
            return "ffd85c"
        return "fff0f4" if int(t / 13.5) % 2 else "f8b4c8"
    pinta(l, set(P), f)
    l.disco(a + 1, b - 8, 1.2, "e4507c")
    l.rect(a - 1, b, 3, 3, "e8b030")
    l.linea([(a, b + 2), (a - 3, b + 7)], "d03860")
    l.linea([(a, b + 2), (a + 1, b + 8)], "f0608c")


# ---------------------------------------------------------------- 11. Día de lluvia
@cabeza("gorro_ranita")
def _(l, x, y, q):
    V = r("245c34 3c8c48 64b85c 98dc7c d0f8a8")
    copa(l, x, y - 1, 16, 13, V, 0.72, None, 6)
    for s in (-1, 1):
        elipse(l, x + 0.5 + s * 9, y - 13, 5.4, 5.4, V)
        elipse(l, x + 0.5 + s * 9, y - 13, 3.2, 3.4, r("ffffff ffffff ffffff"), borde=False)
        l.rect(int(x + s * 9), y - 14, 2, 3, "1c1428")
    ala(l, x, y, 18, 3, V)
    for i in range(-6, 8):
        l.punto(x + i, y - 5 + (1 if abs(i - 0.5) < 4.6 else 0), V[0])
    for s in (-9, 9):
        l.rect(x + s, y - 5, 2, 1, "f8a0a0")


@cabeza("sombrero_paraguas")
def _(l, x, y, q):
    C = ("f05c60", "f8c44c", "58b0d8", "78c878", "f08cb8", "a888e0")
    b = y - 5
    l.rect(x, b, 1, 6, "8c94a8")
    P = {(u, v) for u in range(x - 22, x + 24) for v in range(b - 13, b + 2) if ((u - x - 0.5) / 21) ** 2 + ((v - b) / 13) ** 2 < 1 and v <= b - 1 + (1 if (u - x + 21) % 7 not in (0, 6) else -1)}
    def f(u, v, o):
        k = (u - x - 0.5) / 21 / max(0.25, math.sqrt(max(0.01, 1 - ((v - b) / 13) ** 2)))
        c = C[max(0, min(5, int((k + 1) * 3)))]
        return mezcla(c, "1c1830", 0.55) if o else mezcla(c, "ffffff", 0.4) if v < b - 8 and k < 0.2 else c
    pinta(l, P, f)
    l.rect(x, b - 15, 1, 3, "8c94a8")
    copa(l, x, y + 1, 14, 3, r("3c4460 6c7898 a0acc8 d0d8ec"), 1, None, 0)


@cuello("collar_gotas")
def _(l, x, q):
    cordel(l, x, "8ca4c4", 9, 43.5, 4)
    N = r("7c94b8 c8d8ec f0f6ff ffffff")
    for i, (a, b) in enumerate(curva_cuello(x, 5, 9, 46, 5)):
        if i == 2:
            continue
        tubo(l, [(a, b - 2, 0.8), (a, b + 1.5, 2.5)], r("1c4c8c 3c84cc 70b8f0 c8ecff"))
    con_borde(l, lambda m: [elipse(m, x + u, 50 + v, k, k * 0.85, N, borde=False) for u, v, k in ((-3, 1, 3), (4, 1, 3), (0.5, -1, 3.6))], N[0])


# ---------------------------------------------------------------- 12. Estudio de pintura
@cabeza("boina_pincel")
def _(l, x, y, q):
    tubo(l, [(x + 4, y - 14, 1), (x + 14, y - 19, 1.1)], MADERA)
    tubo(l, [(x + 14, y - 19, 1.5), (x + 19, y - 20, 0.8)], r("1c4c8c 3c84cc 70b8f0 c8ecff"))
    elipse(l, x - 1, y - 7, 18, 7.4, r("3c1830 7c2c54 a84870 d0708c f0a0b0"), giro=-7)
    copa(l, x, y, 13, 3, r("3c1830 5c2040 7c2c54 a84870"), 1, None, 1)
    l.rect(x - 3, y - 16, 2, 3, "5c2040")
    for a, b, c in ((-9, -7, "f8c44c"), (-4, -10, "58b0d8"), (3, -6, "f8f0e0")):
        l.disco(x + a, y + b, 1.2, c)


@cuello("collar_crayones")
def _(l, x, q):
    cordel(l, x, "6c5c74", 9, 43.5, 4)
    for (a, b), c in zip(curva_cuello(x, 5, 8.6, 44, 4), ("e84848", "f8a838", "58b868", "3c94d8", "a868d0")):
        a, b = int(a), int(b)
        l.rect(a - 2, b, 4, 9, mezcla(c, "1c1428", 0.6))
        l.rect(a - 1, b + 1, 2, 6, c)
        l.rect(a - 1, b + 1, 1, 6, mezcla(c, "ffffff", 0.45))
        l.rect(a - 1, b + 2, 2, 1, "2a2030")
        l.rect(a - 1, b + 7, 2, 2, mezcla(c, "ffffff", 0.2))
        l.rect(a - 2, b + 8, 1, 1, (0, 0, 0, 0))
        l.rect(a + 1, b + 8, 1, 1, (0, 0, 0, 0))


@cara("gafas_pintor")
def _(l, a, b, q):
    l.rect(a[0] + 6, a[1] - 1, b[0] - a[0] - 11, 1, "3c84cc")
    for (x, y), c, d in ((a, "e84858", "ff98a0"), (b, "3c84cc", "90d0f8")):
        for v in range(y - 7, y + 8):
            for u in range(x - 7, x + 8):
                k = math.hypot(u - x, v - y)
                if 4.7 < k < 6.4:
                    l.punto(u, v, d if u + v < x + y - 4 else c)
    for u, v, c in ((-6, -4, "f8c44c"), (3, -6, "58b868")):
        l.rect(a[0] + u, a[1] + v, 2, 2, c)
    l.rect(b[0] + 4, b[1] - 5, 2, 2, "f8c44c")
    l.rect(b[0] - 5, b[1] + 3, 2, 2, "f08cb8")


# ---------------------------------------------------------------- 13. Cosecha de té Longjing
@cabeza("sombrero_bambu")
def _(l, x, y, q):
    forma(l, [(x - 25, y - 1), (x - 1, y - 19), (x + 2, y - 19), (x + 26, y - 1), (x + 20, y + 2), (x - 19, y + 2)], PAJA, lambda u, v, a, b, k: PAJA[1] if b % 4 == (y + 1) % 4 else PAJA[max(1, k - 1)] if (a * 2 + b) % 5 == 0 else None)
    l.linea([(x - 13, y - 9), (x + 14, y - 9)], "4c9c56")


@cuello("panuelo_te")
def _(l, x, q):
    f = lambda u, v, a, b, k: "f4fce4" if (a % 5, b % 5) in ((1, 1), (2, 0), (2, 1), (3, 2)) else None
    forma(l, [(x - 10, 43), (x + 11, 43), (x + 7, 49), (x + 1, 57), (x - 6, 49)], r("1c4c50 2c7c74 48a890 7cd0a8"), f)
    tubo(l, [(x - 9.5, 43.5, 1.8), (x + 0.5, 46, 2), (x + 10.5, 43.5, 1.8)], r("1c4c50 48a890 7cd0a8 b8f0cc"))


@cabeza("ramita_te")
def _(l, x, y, q):
    a, b = x + 9, y - 4
    tubo(l, [(a - 6, b + 2, 0.9), (a, b - 3, 1), (a + 6, b - 11, 0.8)], r("3c6c34 5c9448 88bc60"))
    for u, v, g in ((-3, 0, 200), (0, -3, -20), (2, -6, 200), (5, -9, -60), (4, -9, -130)):
        hojita(l, a + u, b + v, g, 7.5, 4, r("2c5c30 4c8c40 78b850 b4e078 e4fcb4"))
    florecita(l, a - 1, b - 1, r("8c8c6c e4e4d0 ffffff ffffff"), "f8c030")


# ---------------------------------------------------------------- 14. Picnic
@cuello("panuelo_cuadros")
def _(l, x, q):
    c = lambda a, b: "d03040" if a // 2 % 2 and b // 2 % 2 else "f48c90" if a // 2 % 2 or b // 2 % 2 else "fffaf4"
    forma(l, [(x - 10, 43), (x + 11, 43), (x + 6, 50), (x + 1, 58), (x - 5, 50)], r("7c1424 d03040 f48c90 fffaf4"), lambda u, v, a, b, k: c(a, b))
    tubo(l, [(x - 9.5, 43.5, 1.8), (x + 0.5, 46, 2), (x + 10.5, 43.5, 1.8)], r("7c1424 b02434 d03040 f06068"))


@cabeza("canotier")
def _(l, x, y, q):
    ala(l, x, y - 1, 20, 4, PAJA, lambda u, v, t: PAJA[1] if int((u * u + v * v) * 9) % 3 == 0 else None)
    copa(l, x, y - 2, 13, 10, PAJA, 0.96, lambda u, v, a, b, k: PAJA[max(1, k - 1)] if b % 2 and a % 3 else None, 1)
    copa(l, x, y - 2, 13, 5, r("7c1424 b02434 d83c48 f46c6c"), 1, lambda u, v, a, b, k: "fffaf4" if abs(v - 0.5) < 0.2 else None, 0)


@cabeza("lazo_sandia")
def _(l, x, y, q):
    b = y - 9
    for s in (-1, 1):
        P = _poli([(x + 0.5, b), (x + 0.5 + s * 10, b - 8), (x + 0.5 + s * 14, b), (x + 0.5 + s * 10, b + 8)])
        def f(u, v, o, s=s):
            d = abs(u - x - 0.5)
            if o:
                return "1f5c34"
            if d > 11.5:
                return "4ca054"
            if d > 10:
                return "e8fcd0"
            return "2a1420" if (int(d), v - b) in ((5, -1), (7, 2), (8, -3), (5, 2)) else "f86c70" if v < b else "e04858"
        pinta(l, P, f)
    elipse(l, x + 0.5, b, 2.6, 2.8, r("1f5c34 4ca054 78cc6c b8f090"))


# ---------------------------------------------------------------- 15. Patio en Barichara
@cabeza("sombrero_paja")
def _(l, x, y, q):
    ala(l, x, y - 1, 24, 5, PAJA, lambda u, v, t: PAJA[1] if abs(math.hypot(u, v) - 0.72) < 0.05 else None)
    copa(l, x, y - 2, 12, 14, PAJA, 0.74, lambda u, v, a, b, k: PAJA[1] if a in (x, x + 1) and v < 0.4 else PAJA[max(1, k - 1)] if (a + b) % 4 == 0 else None, 4)
    copa(l, x, y - 2, 12, 4, r("3c1c14 7c3820 a8502c d07c48"), 1, None, 0)


@cuello("mochila_fique")
def _(l, x, q):
    C = ("d8b070", "c85c34", "f0d8a0", "3c8c84")
    def b(l, x, y):
        forma(l, [(x + 1, y), (x + 13, y), (x + 15, y + 8), (x + 11, y + 13), (x + 3, y + 13), (x - 1, y + 8)], r("5c3c1c a87c40 d8b070 f0d8a0"), lambda u, v, a, bb, k: C[1] if (bb - y) in (4, 9) else C[3] if (bb - y) in (6, 7) and (a + bb) % 3 else None)
        l.rect(x + 1, y, 12, 1, "f0d8a0")
    bolso(l, x, ("a87c40", "f0d8a0"), b, q)


@cuello("collar_barro")
def _(l, x, q):
    C = (r("5c2414 a84c2c d07848 f0a878"), r("8c6c44 dcbc88 f4e0b4 fffae0"), r("1c4c50 3c8c84 68bcac b0ecd8"))
    for i, (a, b) in enumerate(curva_cuello(x, 9, 9.5, 44, 6)):
        elipse(l, a, b, 1.9, 1.9, C[i % 3 if i <= 4 else (8 - i) % 3])
    elipse(l, x + 0.5, 53.5, 3.6, 4, C[0])
    l.rect(x, 52, 1, 3, "f4e0b4")
    l.rect(x - 1, 53, 3, 1, "f4e0b4")


# ---------------------------------------------------------------- 16. Abejas y miel
@cabeza("antenas_abeja")
def _(l, x, y, q):
    tubo(l, [(x - 15, y - 3, 1.4), (x - 8, y - 9, 1.6), (x + 0.5, y - 11, 1.8), (x + 9, y - 9, 1.6), (x + 16, y - 3, 1.4)], r("5c3010 e8a020 fcc83c fff08c"), lambda u, v, s, t: "3c2420" if int(s) % 7 < 3 else None)
    for s in (-1, 1):
        l.linea([(x + s * 6, y - 11), (x + s * 9, y - 15), (x + s * 12, y - 16)], "8c6040", 1)
        elipse(l, x + 0.5 + s * 13, y - 17, 3, 3, r("5c3010 e8a020 fcc83c fff4b0"))


@cuerpo("sueter_abeja")
def _():
    def f(p):
        if p.dy < 3:
            return "5c4038"
        if (p.dy // 3) % 2 == 1:
            return ("3c2420", "3c2420", "503430", "6c4c40")[p.k]
    prenda("sueter_abeja", "sueter", r("5c3010 e09c20 f8c038 ffe070"), f)


@cuello("collar_panal")
def _(l, x, q):
    cordel(l, x, "e8a020", 8.5, 43.5, 3)
    for a, b in ((-4, 49), (5, 49), (0.5, 51.5), (-4, 54), (5, 54)):
        elipse(l, x + a, b, 3, 2.9, r("8c4c10 e89c1c fcc83c fff0a0"))
    tubo(l, [(x + 0.5, 55, 1.2), (x + 0.5, 60, 1.8)], r("8c4c10 f0a820 ffd860 fff8c8"))


# ---------------------------------------------------------------- 17. Canal de Wuzhen
@cabeza("horquilla_seda")
def _(l, x, y, q):
    a, b = x + 9, y - 6
    tubo(l, [(a - 14, b + 3, 0.9), (a + 9, b - 4, 1)], ORO)
    florecita(l, a, b - 1, r("2c3c74 5c78c4 98b4f0 dce8ff"), "fff0b0")
    florecita(l, a - 6, b + 1, r("2c3c74 7c98dc c0d4fc ffffff"), "fff0b0", 2)
    for u, L in ((3, 7), (6, 9), (9, 6)):
        for i in range(L):
            l.punto(a + u, b + i, "ffd860" if i % 3 else "ffffff")
        l.rect(a + u - 1, b + L, 2, 2, "98b4f0")


@cuerpo("chal_seda")
def _():
    def f(p):
        if p.orilla and p.dy > 6:
            return "ffd860"
        if p.dy < 3:
            return "ffe0a0"
        k = math.sin(p.x * 0.7) + (p.dy - 9) * 0.7
        if -0.4 < k < 0.5:
            return "c8ecf4"
        if ruido(p.x, p.y, 3, 3.4) > 0.76:
            return "ffffff"
    prenda("chal_seda", "sueter", r("24486c 4c88b0 78b4d0 b0dcec"), f, None, lambda x, y, cx, q, pose: y - 43 < 11 - abs(x - cx) * 0.1)


@cabeza("gorro_barquero")
def _(l, x, y, q):
    N = r("14141c 2c2c38 44444f 646470 8c8c98")
    forma(l, [(x - 15, y - 1), (x - 13, y - 9), (x - 5, y - 17), (x + 1, y - 19), (x + 7, y - 17), (x + 14, y - 9), (x + 16, y - 1)], N)
    copa(l, x, y + 1, 18, 5, N, 0.94, lambda u, v, a, b, k: N[4] if v < 0.4 and a % 5 else None, 2)
    l.linea([(x - 16, y + 1), (x + 17, y + 1)], "78a0b4")


# ---------------------------------------------------------------- 18. Huerta
@cabeza("gorro_fresa")
def _(l, x, y, q):
    F = r("6c1020 b82438 e84050 fc7878 ffb8b0")
    copa(l, x, y, 17, 16, F, 0.56, lambda u, v, a, b, k: "ffe88c" if (a - x + (b - y) // 4 % 2 * 3) % 6 == 0 and (b - y) % 4 == 0 else None, 6)
    for g in (-160, -125, -90, -55, -20):
        hojita(l, x + 0.5, y - 14, g + 180 if g not in (-90,) else 90, 8, 4)
    tubo(l, [(x + 0.5, y - 14, 1.4), (x + 2, y - 19, 1.2)], VERDE)


@cuerpo("overol_huerta")
def _():
    def f(p):
        tirante = abs(p.dx) in (4, 5) and p.dy < 9
        peto = abs(p.dx) < 6 and p.dy >= 7
        if tirante or peto or (not p.manga and p.dy > 12):
            if p.dy in (8, 9) and abs(p.dx) in (4, 5):
                return "ffd860"
            return ("2f6040", "3c7c50", "549c60", "74bc78")[p.k]
        if p.puno:
            return "fff4e0"
        return ("d88458", "e0a070", "f4bc88", "ffd8ac")[p.k] if (p.x + p.y) % 4 and (p.x - p.y) % 4 else "c05c3c"
    def zanahoria(l, cx, q, pose):
        x = cx if not pose else cx - 1
        if not pose or q == "mantou":
            l.rect(x - 1, 52, 3, 3, "f88c34")
            l.punto(x, 55, "f88c34")
            l.rect(x - 1, 50, 3, 2, "a8e080")
    prenda("overol_huerta", "overol", r("1f4028 3c7c50 549c60 74bc78"), f, zanahoria)


@cuello("collar_guisantes")
def _(l, x, q):
    cordel(l, x, "4c9c56", 9, 43.5, 3)
    tubo(l, [(x - 10, 47, 0.9), (x - 5, 51, 3.4), (x + 0.5, 52, 3.8), (x + 6, 51, 3.4), (x + 11, 47, 0.9)], VERDE)
    for a, b in ((-5, 50.6), (0.5, 51.6), (6, 50.6)):
        elipse(l, x + a, b, 2.3, 2.2, r("2f7046 8cd070 b8f090 e8ffc8"))
    l.linea([(x + 10, 47), (x + 13, 45)], "2f7046")


# ---------------------------------------------------------------- 19. Relojería antigua
@cara("monoculo")
def _(l, a, b, q):
    x, y = b
    for v in range(y - 8, y + 9):
        for u in range(x - 8, x + 9):
            k = math.hypot(u - x, v - y)
            if 5.2 < k < 7.2:
                l.punto(u, v, ORO[0] if k > 6.6 else ORO[4] if u + v < x + y - 5 else ORO[2])
    l.linea([(x - 3, y - 4), (x - 4, y - 3)], "ffffff")
    for i in range(15):
        t = i / 14
        l.punto(x + 6 - t * 6 + math.sin(t * 3.1) * 4, y + 4 + t * 12, ORO[3] if i % 2 else ORO[1])


@cabeza("sombrero_copa")
def _(l, x, y, q):
    N = r("241828 443048 644868 8c6c8c b898b4")
    ala(l, x, y - 1, 19, 4, N)
    copa(l, x, y - 2, 12, 18, N, 1.06, None, 1)
    copa(l, x, y - 2, 12, 5, r("5c2c14 98582c c88848 ecb878"), 1, None, 0)
    for a, b, k in ((6, -9, 4.4), (-1, -5, 3)):
        m = Lienzo(96, 96)
        for i in range(8):
            t = i * math.pi / 4
            m.rect(round(x + a + math.cos(t) * k - 0.5), round(y + b + math.sin(t) * k - 0.5), 2, 2, ORO[2])
        elipse(m, x + a + 0.5, y + b + 0.5, k, k, ORO)
        m.rect(x + a, y + b, 2, 2, ORO[0])
        l.pegar(m, 0, 0)


@cuello("reloj_cadena")
def _(l, x, q):
    for i, (a, b) in enumerate(curva_cuello(x, 24, 8.5, 43.5, 5)):
        l.punto(a, b, ORO[3] if i % 2 else ORO[1])
    l.rect(x, 48, 2, 3, ORO[2])
    elipse(l, x + 0.5, 55, 5.4, 5.4, ORO)
    elipse(l, x + 0.5, 55, 3.8, 3.8, r("fffaf0 fffaf0 fffaf0"), borde=False)
    l.rect(x, 52, 1, 4, "2a2030")
    l.rect(x, 55, 3, 1, "2a2030")


# ---------------------------------------------------------------- 20. Selva del Amazonas
@cabeza("corona_hojas")
def _(l, x, y, q):
    for i, t in enumerate((-1, 1, -0.68, 0.68, -0.34, 0.34, 0)):
        a = x + 0.5 + t * 15
        tubo(l, [(a, y - 1 - t * t * 4, 1), (a + t * 3, y - 8, 3), (a + t * 7, y - 16 + abs(t) * 5, 0.8)], VERDE if i % 2 else r("1c4c3c 2c7c5c 4cac78 88dc98 c8fcb8"), lambda u, v, s, k: "d8fcb0" if abs(v) < 0.22 else None)
    tubo(l, [(x - 15, y - 4, 1.4), (x - 7, y - 1, 1.6), (x + 0.5, y, 1.7), (x + 8, y - 1, 1.6), (x + 16, y - 4, 1.4)], r("5c2414 a84c2c d07848 f0a878"), lambda u, v, s, k: "fcd040" if int(s) % 5 == 0 else None)


@cuello("collar_plumas")
def _(l, x, q):
    C = (r("7c1424 c82c3c f05c54 ffa888"), r("7c5010 d8981c fcc83c fff09c"), r("1c4078 2c78c0 5cb0ec b8e4ff"), r("1f5c34 3c9c50 74cc6c c0f8a0"))
    for i, (a, b) in sorted(enumerate(curva_cuello(x, 7, 9.5, 45, 4)), key=lambda p: -abs(p[0] - 3)):
        tubo(l, [(a, b, 1), (a + (a - x) * 0.12, b + 4, 2.1), (a + (a - x) * 0.24, b + 9, 0.7)], C[(3, 2, 1, 0, 1, 2, 3)[i]])
    for i, (a, b) in enumerate(curva_cuello(x, 14, 9, 44, 4)):
        l.rect(int(a) - 1, int(b) - 1, 2, 2, "fff0d0" if i % 2 else "8c4c28")


@cabeza("gorro_tucan")
def _(l, x, y, q):
    N = r("0c0c18 24243c 3c3c5c 606088")
    elipse(l, x + 0.5, y - 6, 16, 7, N)
    elipse(l, x + 3, y - 12, 9.5, 8, N)
    elipse(l, x - 1, y - 9, 6.6, 6, r("c8a030 f8e0a0 fff8e0 ffffff"))
    tubo(l, [(x - 3, y - 13, 3.8), (x - 13, y - 13, 3.8), (x - 20, y - 8, 1.4)], r("7c2c10 f08420 fcb03c ffe07c"), lambda u, v, s, k: "3c1c1c" if u > 0.8 else "e04838" if v < -0.35 else None)
    l.disco(x + 2, y - 15, 2.3, "58c8e8")
    l.rect(x + 2, y - 15, 1, 1, "0c0c18")
    ala(l, x, y, 15, 2.4, N)


# ---------------------------------------------------------------- 21. Casa del árbol
@cabeza("gorro_buho")
def _(l, x, y, q):
    B = r("3c2418 6c4830 94683f b88c5c dcb888")
    for s in (-1, 1):
        forma(l, [(x + 0.5 + s * 8, y - 11), (x + 0.5 + s * 16, y - 20), (x + 0.5 + s * 15, y - 7)], B)
    copa(l, x, y + 1, 17, 15, B, 0.78, lambda u, v, a, b, k: B[4] if v > 0.6 and (a + b // 2 * 2) % 5 == 0 else None, 5)
    for s in (-1, 1):
        elipse(l, x + 0.5 + s * 6, y - 8, 5, 5, r("6c4830 fff0cc ffffff"))
        elipse(l, x + 0.5 + s * 6, y - 8, 3, 3, r("f0a020 f8b830 ffd860"), borde=False)
        l.rect(int(x + s * 6), y - 9, 2, 2, "140c18")
    forma(l, [(x - 1, y - 7), (x + 3, y - 7), (x + 1, y - 2)], r("a85810 f0941c fcc048"))


@cuello("collar_bellotas")
def _(l, x, q):
    cordel(l, x, "7a4a28", 9, 43.5, 4)
    for a, b in ((-7, 47), (0.5, 50), (8, 47)):
        elipse(l, x + a, b + 3, 2.7, 3.4, r("5c3010 b87430 dc9c50 f8cc88"))
        elipse(l, x + a, b, 3.3, 2, r("3c2418 6c4830 94683f"))
    hojita(l, x - 3, 48, 150, 5, 3)
    hojita(l, x + 4, 48, 30, 5, 3)


@cuerpo("capa_musgo")
def _():
    def f(p):
        if p.dy < 3:
            return "b89468"
        if (p.x % 11, p.y % 9) in ((3, 2), (2, 3), (3, 3), (4, 3)):
            return "e85848" if p.y % 9 == 3 else "f88c78"
        if (p.x % 11, p.y % 9) == (3, 4):
            return "fff0d8"
        q = ruido(p.x, p.y, 11, 2.4)
        return "8cbc58" if q > 0.62 else "3c6c38" if q < 0.32 else None
    prenda("capa_musgo", "capa_estrellas", r("243c20 4c8040 689c4c 8cbc60"), f)


# ---------------------------------------------------------------- 22. Botes de dragón
@cuello("collar_zongzi")
def _(l, x, q):
    C = ("d83c40", "f8c83c", "f8f8f0", "3c9c58", "3c6cc0")
    for i, (a, b) in enumerate(curva_cuello(x, 26, 9, 43.5, 3)):
        l.punto(a, b, C[i // 2 % 5])
        l.punto(a, b + 1, C[(i // 2 + 1) % 5])
    forma(l, [(x + 0.5, 47), (x + 9, 59), (x + 6, 61), (x - 5, 61), (x - 8, 59)], VERDE, lambda u, v, a, b, k: VERDE[1] if (a - x) * 1 == (b - 50) or (a + b) % 7 == 0 else None)
    for i in range(-6, 8):
        l.punto(x + i, 56 + (i % 2 == 0) * 0, C[i % 5])
    l.linea([(x + 1, 49), (x - 1, 60)], "f8c83c")


@cabeza("cinta_remero")
def _(l, x, y, q):
    tubo(l, [(x - 16, y - 4, 2.2), (x - 8, y - 1, 2.4), (x + 0.5, y, 2.5), (x + 9, y - 1, 2.4), (x + 17, y - 4, 2.2)], ROJO, lambda u, v, s, k: "ffe07c" if abs(v) < 0.24 and int(s) % 4 < 2 else None)
    elipse(l, x + 0.5, y - 1, 4, 3.6, ORO)
    letras(l, x - 1, y - 2, (".#.", "###", "#.#"), "98202c")
    for u, v in ((6, 5), (9, 1)):
        tubo(l, [(x + 16, y - 4, 1.6), (x + 16 + u * 0.6, y - 3 + v * 0.5, 1.6), (x + 16 + u, y - 3 + v, 1)], ROJO)


@cabeza("gorro_dragon")
def _(l, x, y, q):
    D = r("0c4438 1c7c64 38a884 70d4a4 c0fccc")
    for s in (-1, 1):
        tubo(l, [(x + 0.5 + s * 8, y - 12, 1.8), (x + 0.5 + s * 13, y - 17, 1.5), (x + 0.5 + s * 17, y - 18, 0.8)], ORO)
        forma(l, [(x + 0.5 + s * 13, y - 9), (x + 0.5 + s * 21, y - 11), (x + 0.5 + s * 14, y - 3)], r("8c2414 e85830 ff9c50 ffd08c"))
    copa(l, x, y, 16, 14, D, 0.72, lambda u, v, a, b, k: D[1] if v > 0.2 and (a + (b // 3 % 2) * 2) % 4 == 0 and b % 3 == 0 else None, 5)
    for i in range(3):
        forma(l, [(x - 3, y - 12 - i), (x + 0.5, y - 19 + i), (x + 4, y - 12 - i)], r("8c2414 e85830 ff9c50"))
    for s in (-1, 1):
        elipse(l, x + 0.5 + s * 6, y - 7, 3.4, 3.2, r("0c4438 ffffff ffffff"))
        l.rect(int(x + s * 6), y - 8, 2, 2, "140c18")
    for a in range(-12, 15, 5):
        forma(l, [(x + a - 2, y - 1), (x + a + 2, y - 1), (x + a, y + 3)], r("b8a47c ffffff ffffff"))


# ---------------------------------------------------------------- 23. Botica de hierbas
@cuerpo("delantal_boticaria")
def _():
    def f(p):
        if p.dy < 8:
            return None
        if (p.x % 6, p.y % 6) in ((1, 1), (2, 2), (1, 3)):
            return "88b468"
    def frasco(l, cx, q, pose):
        if not pose:
            l.rect(cx - 3, 55, 7, 5, "c8b088")
            l.rect(cx - 3, 55, 7, 1, "8c7448")
            l.rect(cx, 52, 3, 3, "78c0b8")
            l.rect(cx, 51, 3, 1, "a87040")
            l.rect(cx - 3, 53, 2, 2, "68a850")
    prenda("delantal_boticaria", "delantal", r("5c5438 c0ac7c e4d4a8 fcf4d4"), f, frasco)


@cara("gafas_boticaria")
def _(l, a, b, q):
    M = r("3c2c14 8c6c34 a87c34 f4dc9c")
    l.rect(a[0] + 5, a[1] + 1, b[0] - a[0] - 9, 1, M[2])
    for x, y in (a, b):
        y += 1
        P = {(u, v) for u in range(x - 6, x + 7) for v in range(y - 3, y + 6) if ((u - x) / 6.4) ** 2 + ((v - y + 2) / 6.4) ** 2 < 1 and v >= y - 2}
        for u, v in P:
            if any((u + i, v + j) not in P for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                l.punto(u, v, M[3] if v == y - 2 or u < x - 3 else M[2])


@cabeza("corona_hierbas")
def _(l, x, y, q):
    for i, (a, b) in enumerate(corona(x, y - 2, 9, 16, 5)):
        hojita(l, a, b, -90 + (a - x) * 4 + (30 if i % 2 else -30), 7, 3, r("2c4c34 5c8464 8cb08c c0dcb4") if i % 2 else VERDE)
    tubo(l, [(x - 16, y - 6, 1), (x - 7, y - 2, 1.2), (x + 0.5, y - 1, 1.2), (x + 8, y - 2, 1.2), (x + 17, y - 6, 1)], MADERA)
    for a, b in ((-10, -5), (4, -3), (12, -6)):
        for i in range(4):
            l.rect(x + a + i % 2, y + b - i * 2, 2, 2, "a884dc" if i % 2 else "7c58b4")
    florecita(l, x - 3, y - 3, r("8c8c6c e4e4d0 ffffff ffffff"), "f8c030", 2)


# ---------------------------------------------------------------- 24. Heladería
@cabeza("gorro_cono")
def _(l, x, y, q):
    W = r("7c4818 c08038 e4ac5c fcd48c fff0bc")
    forma(l, [(x - 1, y - 21), (x + 2, y - 21), (x + 11, y - 6), (x - 10, y - 6)], W, lambda u, v, a, b, k: W[1] if (a + b) % 4 == 0 or (a - b) % 4 == 0 else None)
    for a, k in ((-10, 5), (11, 5), (0.5, 6.4)):
        elipse(l, x + a, y - 3, k, k * 0.8, r("a84468 f090b0 ffb8cc ffe0e8"))
    for a, b, c in ((-10, -5, "58c4e0"), (-2, -5, "fff4a0"), (4, -3, "8cd870"), (11, -5, "ffffff"), (-6, -1, "a878e0"), (1, 0, "f05c60")):
        l.rect(x + a, y + b, 2, 1, c)


@cuello("pajarita_menta")
def _(l, x, q):
    moño(l, x, 47, 10, 5.5, r("1c5c54 48a894 80dcc0 c0fce4"), r("5c2c1c 8c4c30 b87850"), "6c3c28")


@cabeza("clip_cereza")
def _(l, x, y, q):
    a, b = x + 10, y - 4
    l.linea([(a - 3, b), (a + 3, b - 10), (a + 6, b)], "4c8c40")
    hojita(l, a + 3, b - 10, 200, 8, 4)
    for u in (-3.5, 6):
        elipse(l, a + u, b + 1, 3.8, 3.7, r("5c0c20 b01c38 e03850 fc8088 ffd0cc"))
        l.punto(a + u - 1, b - 1, "ffffff")


# ---------------------------------------------------------------- 25. Cine al aire libre
@cara("gafas_tresd")
def _(l, a, b, q):
    x0, x1, y = a[0] - 7, b[0] + 7, a[1] - 5
    P = {(u, v) for u in range(x0, x1 + 1) for v in range(y, y + 10) if not ((a[0] + b[0]) // 2 - 2 <= u <= (a[0] + b[0]) // 2 + 2 and v > y + 4)}
    pinta(l, P, lambda u, v, o: "8c8478" if o else "fffaf0")
    for (cx, cy), c, d in ((a, "e83c4c", "ff9098"), (b, "2ca4dc", "90e0fc")):
        l.rect(cx - 4, y + 2, 9, 6, c)
        l.linea([(cx - 3, y + 6), (cx, y + 2)], d)
        l.linea([(cx - 2, y + 6), (cx + 1, y + 2)], d)


@cabeza("gorro_palomitas")
def _(l, x, y, q):
    for a, b in ((-9, -13), (9, -13), (-4, -16), (4, -16), (0, -12), (-12, -10), (12, -10)):
        elipse(l, x + a + 0.5, y + b, 4, 3.6, r("a87c30 f4dc98 fff4d0 ffffff"))
        l.punto(x + a + 1, y + b + 1, "f0b840")
    copa(l, x, y + 1, 13, 12, r("7c1424 d03040 f05c5c"), 1.16, lambda u, v, a, b, k: "fffaf4" if (a - x + 40) // 4 % 2 else None, 0)


@cuello("collar_boleto")
def _(l, x, q):
    cordel(l, x, "c83c40", 8.5, 43.5, 3)
    P = {(u, v) for u in range(x - 8, x + 10) for v in range(48, 57)} - {(x - 8, 52), (x + 9, 52), (x - 8, 51), (x + 9, 51)}
    pinta(l, P, lambda u, v, o: "7c5010" if o else "d8981c" if u == x + 4 and v % 2 else "fcd860" if v < 54 else "f0bc3c")
    letras(l, x - 5, 50, ("..#..", "#####", ".###.", ".#.#."), "c83c40")


# ---------------------------------------------------------------- 26. Lotos de verano
@cabeza("sombrero_loto")
def _(l, x, y, q):
    P = {}
    for v in range(y - 14, y + 3):
        for u in range(x - 25, x + 27):
            a, b = (u - x - 0.5) / 23, (v - y + 5) / 7.4
            if a * a + b * b + 0.1 * math.sin(math.atan2(b, a) * 9) < 0.95:
                P[u, v] = (a, b)
    def f(u, v, o):
        a, b = P[u, v]
        if o:
            return VERDE[0]
        t = math.atan2(b + 0.35, a)
        return VERDE[4] if abs(math.sin(t * 5)) < 0.12 else VERDE[3] if a < 0 and b < 0.2 else VERDE[2]
    pinta(l, set(P), f)
    tubo(l, [(x + 0.5, y - 8, 1.5), (x + 3, y - 16, 1.2)], VERDE)
    elipse(l, x - 9, y - 6, 2, 1.4, r("a8e4f0 e8fcff ffffff"), borde=False)


@cuello("collar_perlas")
def _(l, x, q):
    for i, (a, b) in enumerate(curva_cuello(x, 9, 9.5, 44, 5)):
        elipse(l, a, b, 1.8, 1.8, r("8c7c94 dcd0e0 fcf8ff ffffff"))
    b = 53
    for s in (-1, 1):
        tubo(l, [(x + 0.5, b + 2, 1), (x + 0.5 + s * 4, b - 0.5, 2), (x + 0.5 + s * 6, b - 3, 0.7)], ROSA)
    tubo(l, [(x + 0.5, b + 2, 1.6), (x + 0.5, b - 1, 2.6), (x + 0.5, b - 5, 0.7)], r("7c2448 f090b0 ffc4d4 fff0f4"))


@cabeza("corona_loto")
def _(l, x, y, q):
    b = y - 3
    for s, k in ((-1, 0), (1, 0), (-1, 1), (1, 1)):
        w = (14, 8)[k]
        tubo(l, [(x + 0.5 + s * 2, b, 1.4), (x + 0.5 + s * w * 0.72, b - 3 - k * 3, 3.2), (x + 0.5 + s * w, b - 7 - k * 6, 0.7)], ROSA if not k else r("7c2448 e080a4 fcb4cc ffe0ea"))
    tubo(l, [(x + 0.5, b, 2.4), (x + 0.5, b - 7, 4), (x + 0.5, b - 16, 0.8)], r("7c2448 f4a4bc ffd0dc ffffff"))
    for s in (-1, 1):
        hojita(l, x + s * 4, b + 1, 0 if s > 0 else 180, 12, 4)
    elipse(l, x + 0.5, b, 3.4, 2.6, ORO)


# ---------------------------------------------------------------- 27. Playa del Tayrona
@cuello("collar_conchas")
def _(l, x, q):
    cordel(l, x, "b88c5c", 9.5, 43.5, 5)
    C = (r("a85c4c f0a088 ffd0b8 fff4e4"), r("8c7c6c e4d4bc fff8e8 ffffff"), r("5c6c94 a8bce0 d8e4fc ffffff"))
    for i, (a, b) in enumerate(curva_cuello(x, 5, 9.5, 45, 6)):
        k = 3.7 if i == 2 else 2.9
        elipse(l, a, b, k, k, C[(1, 2, 0, 2, 1)[i]], dibujo=lambda u, v, t, i=i: C[(1, 2, 0, 2, 1)[i]][1] if int((math.atan2(u, 1.4 - v)) * 9 + 20) % 2 else None)


@cara("gafas_sol")
def _(l, a, b, q):
    M = r("7c3010 e07028 fca050 ffd49c")
    l.rect(a[0] + 5, a[1] - 3, b[0] - a[0] - 9, 2, M[2])
    for x, y in (a, b):
        P = {(u, v) for u in range(x - 8, x + 9) for v in range(y - 6, y + 7) if ((u - x) / 7.2) ** 2 + ((v - y) / 5.6) ** 2 < 1}
        Q = {(u, v) for u, v in P if ((u - x) / 5.4) ** 2 + ((v - y) / 3.9) ** 2 < 1}
        for u, v in P:
            l.punto(u, v, ("2c5c8c" if v < y - 1 else "e07898" if v > y + 1 else "8c68a8") if (u, v) in Q else M[3] if v < y - 3 else M[1] if v > y + 3 else M[2])
        l.linea([(x - 3, y), (x - 1, y - 3)], "d0f0ff")


@cabeza("pamela_playa")
def _(l, x, y, q):
    R = r("8c6c54 dcc4a0 f8ecd4 ffffff ffffff")
    ala(l, x, y - 1, 26, 6, R, lambda u, v, t: "3c94b8" if abs(math.hypot(u, v) - 0.8) < 0.07 else None)
    copa(l, x, y - 3, 12, 11, R, 0.76, None, 4)
    copa(l, x, y - 3, 12, 4, r("1c5474 3c94b8 70c8dc b0f0f0"), 1, None, 0)
    for i in range(5):
        t = -math.pi / 2 + i * math.pi * 0.4
        tubo(l, [(x + 9, y - 5, 1), (x + 9 + math.cos(t) * 4.4, y - 5 + math.sin(t) * 4.4, 1)], r("a83c20 f07848 ffa070"))


# ---------------------------------------------------------------- 28. Frutas del trópico
@cabeza("gorro_pina")
def _(l, x, y, q):
    R = r("7c4810 c88420 f0b434 fcd860 fff4a0")
    for g, L in ((-150, 9), (-30, 9), (-125, 11), (-55, 11), (-90, 12)):
        a = math.radians(g)
        tubo(l, [(x + 0.5, y - 10, 1.8), (x + 0.5 + math.cos(a) * L * 0.6, y - 10 + math.sin(a) * L * 0.6, 1.8), (x + 0.5 + math.cos(a) * L, max(1, y - 10 + math.sin(a) * L), 0.7)], VERDE)
    copa(l, x, y + 1, 16, 13, R, 0.74, lambda u, v, a, b, k: R[1] if (a + b) % 5 == 0 or (a - b) % 5 == 0 else R[4] if (a + b) % 5 == 2 and (a - b) % 5 == 3 else None, 5)


@cuello("collar_frutas")
def _(l, x, q):
    cordel(l, x, "4c9c56", 9.5, 43.5, 5)
    p = curva_cuello(x, 5, 9.5, 46, 5)
    elipse(l, *p[0], 2.6, 2.6, r("5c1c4c 943c78 cc70a4 f4b0d0"))
    elipse(l, *p[4], 2.6, 2.6, r("8c3c08 e07818 fca03c ffd484"))
    elipse(l, *p[1], 3, 3, r("1f5c2c 4c9c48 84cc60 c8f898"))
    elipse(l, *p[3], 3, 3, r("7c1424 c82c3c f05c54 ffa888"))
    elipse(l, p[2][0], p[2][1] + 1, 4, 4.2, r("7c4810 e09020 f8bc40 ffe88c"), dibujo=lambda u, v, t: "f06c48" if u > 0.3 else None)
    hojita(l, p[2][0], p[2][1] - 2, -30, 5, 3)


@cabeza("turbante_frutas")
def _(l, x, y, q):
    for a, c in ((-8, r("7c5010 e8b424 fcdc54 fff8a8")), (-4, r("7c5010 e8b424 fcdc54 fff8a8"))):
        tubo(l, [(x + a - 3, y - 8, 1.4), (x + a - 5, y - 13, 2.2), (x + a - 1, y - 19, 1)], c)
    elipse(l, x + 3, y - 13, 4.6, 4.6, r("7c1424 c82c3c f05c54 ffa888"))
    elipse(l, x + 10, y - 11, 4, 4, r("8c3c08 e07818 fca03c ffd484"))
    for a, b in ((-1, -9), (2, -8), (5, -9), (3, -11)):
        elipse(l, x + a, y + b, 2.1, 2.1, r("3c1c5c 6c3c9c a070cc d8b0f4"))
    hojita(l, x + 5, y - 16, -40, 7, 4)
    tubo(l, [(x - 16, y - 5, 2.6), (x - 7, y - 3, 3.8), (x + 0.5, y - 2, 4), (x + 8, y - 3, 3.8), (x + 17, y - 5, 2.6)], r("7c2010 d04c28 f07840 ffac70"), lambda u, v, s, k: "fcd040" if (int(s) + int(v * 3)) % 7 == 0 else None)


# ---------------------------------------------------------------- 29. Cabina submarina
@cabeza("casco_buzo")
def _(l, x, y, q):
    cy = 25 if q == "baozi" else 25
    P = {(u, v): math.hypot((u - x - 0.5) / 21, (v - cy) / 19.5) for u in range(x - 22, x + 24) for v in range(4, 46)}
    P = {k: d for k, d in P.items() if d < 1}
    dentro = lambda u, v: ((u - x - 0.5) / 16) ** 2 + ((v - cy - 4) / 12.4) ** 2 < 1
    aro = lambda u, v: ((u - x - 0.5) / 18.4) ** 2 + ((v - cy - 4) / 14.8) ** 2 < 1
    for (u, v), d in P.items():
        if dentro(u, v):
            continue
        if aro(u, v):
            a = math.atan2(v - cy - 4, u - x - 0.5)
            l.punto(u, v, "fff0b0" if (a * 4 / math.pi + 8) % 1 < 0.2 else ORO[2] if u < x else ORO[1])
        else:
            k = 1 - math.hypot((u - x + 7) / 24, (v - cy + 10) / 24)
            l.punto(u, v, "5c2c14" if d > 0.955 else ("98582c", "c07c3c", "dca058", "f4c888")[max(0, min(3, int(k * 4.4)))])
    elipse(l, x + 0.5, 5, 4, 3, r("5c2c14 98582c c88848 f4c888"))
    for s in (-1, 1):
        elipse(l, x + 0.5 + s * 20, cy + 3, 2.8, 4.6, ORO)
    for i in range(6):
        l.punto(x - 9 + i, cy - 1 - i, "e8fcff")
        l.punto(x - 8 + i, cy - 1 - i, "e8fcff") if i < 4 else None


@cara("mascara_snorkel")
def _(l, a, b, q):
    x0, x1, y = a[0] - 8, b[0] + 8, a[1]
    M = r("1c3c5c 2c7ca8 48acd0 98e0f0")
    P = {(u, v) for u in range(x0, x1 + 1) for v in range(y - 7, y + 6) if (u - x0) + (v - y + 7) > 1 and (x1 - u) + (v - y + 7) > 1 and (u - x0) + (y + 5 - v) > 1 and (x1 - u) + (y + 5 - v) > 1}
    Q = {(u, v) for u, v in P if x0 + 2 < u < x1 - 2 and y - 5 < v < y + 4}
    for u, v in P - Q:
        o = any((u + i, v + j) not in P for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        l.punto(u, v, M[0] if o else M[3] if v < y - 4 else M[2])
    l.linea([(x0 + 4, y + 1), (x0 + 8, y - 4)], "e0fcff")
    l.linea([(x1 - 6, y + 2), (x1 - 3, y - 2)], "e0fcff")
    tubo(l, [(x1 + 1, y + 5, 1.6), (x1 + 3, y - 4, 1.7), (x1 + 3, y - 17, 1.7)], r("8c3c08 f07820 fca84c ffdc98"), lambda u, v, s, k: "fffaf0" if u > 0.8 else None)


@cuello("collar_ancla")
def _(l, x, q):
    for i, (a, b) in enumerate(curva_cuello(x, 24, 9, 43.5, 4)):
        l.punto(a, b, "fffaf0" if i % 3 else "b8a47c")
        l.punto(a, b + 1, "b8a47c")
    def f(m):
        m.rect(x, 50, 2, 10, "94bcdc")
        m.rect(x - 3, 52, 8, 2, "94bcdc")
        m.rect(x - 1, 47, 4, 3, "94bcdc")
        m.punto(x, 48, (0, 0, 0, 0))
        m.punto(x + 1, 48, (0, 0, 0, 0))
        for i, d in ((-5, 56), (-4, 58), (-2, 60), (3, 60), (5, 58), (6, 56)):
            m.rect(x + i, d, 2, 2, "7ca8cc")
        m.rect(x, 50, 1, 10, "dcf0fc")
        m.rect(x - 1, 60, 4, 2, "7ca8cc")
    con_borde(l, f, "1c2c54")


# ---------------------------------------------------------------- 30. Feria de las Flores
@cabeza("corona_orquideas")
def _(l, x, y, q):
    for i, (a, b) in enumerate(corona(x, y - 4, 6, 15, 4)):
        hojita(l, a, b - 1, -90 + (a - x) * 3, 8, 3.6)
    O = r("5c1c6c a044b0 d080dc f4c0f8")
    for i, (a, b) in enumerate(corona(x, y - 3, 5, 15, 5)):
        k = O if i % 2 else r("7c4470 dc9ccc f8d4ec ffffff")
        def f(m, a=int(a), b=int(b), k=k):
            letras(m, a - 3, b - 4, ("...#...", "..###..", "##.#.##", "#######", ".##.##.", "...#..."), k[2])
            m.rect(a - 1, b - 3, 2, 2, k[3])
            m.rect(a - 1, b, 3, 2, "e03c78")
            m.punto(a, b, "ffd85c")
        con_borde(l, f, k[0])


@cuello("ramillete")
def _(l, x, q):
    for i, (a, b) in enumerate(curva_cuello(x, 6, 10, 46, 5)):
        hojita(l, a, b, 90 - (a - x) * 5, 7, 3.6)
    C = (r("7c1424 c82c3c f05c54 ffa888"), r("7c5010 e8a020 fcd040 fff49c"), r("5c1c6c a044b0 d080dc f4c0f8"), r("7c5010 e8a020 fcd040 fff49c"), r("7c2448 b84470 f078a0 ffc0d0"))
    for i, (a, b) in enumerate(curva_cuello(x, 5, 9.5, 45, 4)):
        florecita(l, a, b, C[i], "fff4c0" if i % 2 == 0 else "8c4a1c", 3 if i in (1, 2, 3) else 2)


@cabeza("clip_girasol")
def _(l, x, y, q):
    a, b = x + 11, y - 6
    hojita(l, a - 5, b + 3, 160, 7, 4)
    m = Lienzo(96, 96)
    for i in range(10):
        t = i * math.pi / 5
        tubo(m, [(a + 0.5, b + 0.5, 1), (a + 0.5 + math.cos(t) * 5, b + 0.5 + math.sin(t) * 5, 1.5), (a + 0.5 + math.cos(t) * 7.4, b + 0.5 + math.sin(t) * 7.4, 0.6)], r("e09818 e8a81c fcd040 fff08c") if i % 2 else r("c87c10 e09818 f8bc2c ffe06c"), borde=False)
    m.contorno("7c4410")
    l.pegar(m, 0, 0)
    elipse(l, a + 0.5, b + 0.5, 3.4, 3.4, r("3c1c10 5c3018 8c5028 b87840"))


# ---------------------------------------------------------------- 31. Qixi
@cuerpo("capa_lactea")
def _():
    def f(p):
        if p.dy < 3:
            return "fff0b0"
        k = p.dx * 0.8 + p.dy - 12 + math.sin(p.x * 0.6) * 1.5
        if p.orilla and p.ruedo:
            return "ffd860"
        if abs(k) < 3.4:
            return "f0e0ff" if ruido(p.x, p.y, 4, 1.7) > 0.45 else "b89cec"
        if (p.x * 7 + p.y * 13) % 29 == 0:
            return "ffffff"
    prenda("capa_lactea", "capa_estrellas", r("181440 38307c 5048a4 7468cc"), f)


@cabeza("diadema_urraca")
def _(l, x, y, q):
    tubo(l, [(x - 16, y - 4, 1.1), (x - 8, y - 1, 1.3), (x + 0.5, y, 1.4), (x + 9, y - 1, 1.3), (x + 17, y - 4, 1.1)], ORO)
    N = r("10142c 242c54 3c4c84 6c88c4")
    for s in (-1, 1):
        tubo(l, [(x + 0.5 + s * 5, y - 6, 2.6), (x + 0.5 + s * 11, y - 8, 1.8), (x + 0.5 + s * 19, y - 14, 0.8)], N)
        elipse(l, x + 0.5 + s * 5, y - 5, 3.4, 3, r("6c7c9c e8ecf8 ffffff"))
        tubo(l, [(x + 0.5 + s * 6, y - 8, 1.6), (x + 0.5 + s * 11, y - 14, 2), (x + 0.5 + s * 9, y - 18, 0.8)], r("10142c 2c5ca0 5c9ce0 b0d8ff"))
        elipse(l, x + 0.5 + s * 3, y - 9, 2.8, 2.6, N)
        l.punto(x + s * 3, y - 9, "ffffff")
    letras(l, x - 2, y - 7, ("##.##", "#####", ".###.", "..#.."), "f0486c")


@cuello("nudo_rojo")
def _(l, x, q):
    cordel(l, x, "e03c48", 8.5, 43.5, 3)
    def f(m):
        for a, b in ((-4, 0), (4, 0), (0, -3), (0, 4)):
            for t in range(24):
                k = t * math.pi / 12
                m.punto(x + 0.5 + a + math.cos(k) * 2.7, 51.5 + b + math.sin(k) * 2.7, "f05c5c" if t > 12 else "d02c3c")
        m.rect(x - 1, 50, 3, 3, "ffd860")
        for i in (-2, 0, 2):
            m.linea([(x + i, 58), (x + i, 63)], "e03c48" if i else "ff8c80")
    con_borde(l, f, "5c1420")


# ---------------------------------------------------------------- 32. Casa del faro
@cabeza("gorro_capitan")
def _(l, x, y, q):
    B = r("6c7c94 c4d0e0 eef2f8 ffffff ffffff")
    forma(l, [(x - 14, y - 4), (x - 19, y - 11), (x - 12, y - 17), (x + 13, y - 17), (x + 20, y - 11), (x + 15, y - 4)], B)
    copa(l, x, y - 1, 14, 5, r("141c38 24345c 3c5484 6480b0"), 1, lambda u, v, a, b, k: "fcc840" if 0.5 < v < 0.75 else None, 1)
    elipse(l, x + 0.5, y, 13, 3, r("0c1020 1c2440 3c4870 7c8cb4"))
    con_borde(l, lambda m: letras(m, x - 2, y - 11, (".#.#.", "..#..", "#####", "#.#.#", ".###."), "fcc840"), "7c5010")


@cuerpo("sueter_marinero")
def _():
    def f(p):
        if p.dy < 5 and abs(p.dx) > p.dy:
            return "ffffff" if p.dy == 3 and abs(p.dx) > 3 else "2c4c84"
        if p.puno or p.ruedo:
            return "2c4c84"
        if p.dy % 4 < 2:
            return ("1c3464", "24407c", "2c5498", "4470b4")[p.k]
    def lazo(l, cx, q, pose):
        l.rect(cx - 3, 47, 3, 2, "e03c48")
        l.rect(cx + 2, 47, 3, 2, "e03c48")
        l.rect(cx, 47, 2, 5, "c02c3c")
    prenda("sueter_marinero", "sueter", r("1c2c54 c8d0dc f0f0ec ffffff"), f, lazo)


@cuello("bufanda_faro")
def _(l, x, q):
    bufanda(l, x, r("6c1420 b02838 e04848 fc7c70 ffb0a0"), lambda u, v, a, b, k: "fffaf4" if (a if b == 0 else b) % 6 < 3 else None, flecos="fffaf4", lado=-1)


# ---------------------------------------------------------------- 33. Camping bajo las estrellas
@cabeza("gorro_lana")
def _(l, x, y, q):
    R = r("5c2814 a8502c d8784c f4a878 ffd4ac")
    elipse(l, x + 0.5, y - 17, 3.6, 3.6, r("8c6c44 e4d0a8 fff4d8 ffffff"))
    def f(u, v, a, b, k):
        d = b - y
        if d in (-9, -5):
            return "fff4d8"
        if d in (-8, -7, -6):
            return "2c7c74" if (a - x + (d + 8)) % 6 in (0, 1) or (a - x - (d + 8)) % 6 in (0, 1) else "fff4d8"
    copa(l, x, y - 2, 15, 14, R, 0.6, f, 5)
    copa(l, x, y + 1, 16, 5, r("5c2814 c06438 e8906c ffc49c"), 1, lambda u, v, a, b, k: "a8502c" if a % 3 == 0 else None, 1)


@cabeza("linterna_frontal")
def _(l, x, y, q):
    y -= 1
    tubo(l, [(x - 16, y - 5, 1.9), (x - 8, y - 2, 2.1), (x + 0.5, y - 1, 2.2), (x + 9, y - 2, 2.1), (x + 17, y - 5, 1.9)], r("1c3c30 2c6c50 48a074 88d8a0"), lambda u, v, s, k: "f8a83c" if abs(v) < 0.3 else None)
    elipse(l, x + 0.5, y - 3, 5.4, 5.2, r("1c1c2c 3c3c54 5c5c7c 8c8cac"))
    elipse(l, x + 0.5, y - 3, 3.6, 3.4, r("f8c840 ffe88c fffce0 ffffff"))
    for a, b in ((-9, -8), (0, -12), (9, -8)):
        l.rect(x + a, y + b, 2 if a else 1, 1 if a else 2, "fff0a0")


@cuerpo("camisa_cuadros")
def _():
    def f(p):
        if p.dx == 0 and p.dy > 3:
            return "fff0d0" if p.dy % 4 == 0 else "5c1c20"
        if p.dy < 3:
            return "d84c44" if abs(p.dx) > 2 else "fff4e0"
        a, b = p.x % 6 in (0, 1, 2), p.y % 6 in (0, 1, 2)
        c = "3c2430" if a and b else "982c34" if a or b else "e05c4c"
        return mezcla(c, "ffffff", 0.15) if p.k == 3 else c
    prenda("camisa_cuadros", "sueter", r("3c1018 982c34 c84040 e05c4c"), f)


# ---------------------------------------------------------------- 34. Taller de costura
@cuello("collar_botones")
def _(l, x, q):
    cordel(l, x, "8c6c5c", 9.5, 43.5, 6)
    C = (r("7c2448 d8608c f898b4 ffd8e2"), r("7c5010 e0a028 fccc50 fff0a8"), r("1c5c74 3ca0bc 74d0e0 c8f8fc"), r("1f5c34 4ca460 84d480 ccf8b8"), r("4c2c7c 8c64c0 b898e4 e4d4fc"))
    for i, (a, b) in enumerate(curva_cuello(x, 5, 9.5, 45, 6)):
        k = 3.7 if i == 2 else 3
        elipse(l, a, b, k, k, C[i])
        a, b = int(a), int(b)
        for u, v in ((-1, -1), (1, -1), (-1, 1), (1, 1)) if i == 2 else ((-1, 0), (1, 0)):
            l.punto(a + u, b + v, C[i][0])


@cabeza("alfiletero")
def _(l, x, y, q):
    T = r("6c1418 b8302c e4503c fc8860 ffc09c")
    for a, b, c in ((-9, -17, "58c4e0"), (7, -19, "fcd040"), (13, -14, "f8f8ff"), (-3, -20, "a878e0")):
        l.linea([(x + a * 0.6, y - 9), (x + a, y + b + 1)], "b8bccc")
        l.rect(x + a - 1, y + b, 3, 3, mezcla(c, "1c1428", 0.4))
        l.rect(x + a - 1, y + b, 2, 2, c)
    elipse(l, x + 0.5, y - 6, 15.5, 8, T, dibujo=lambda u, v, t: T[1] if min(abs(u - k * math.sqrt(max(0, 1 - v * v))) for k in (-0.62, -0.22, 0.22, 0.62)) < 0.04 else None)
    for g in (180, 140, 90, 40, 0):
        hojita(l, x + 0.5, y - 12, g, 7, 3.4)


@cuerpo("chaleco_retazos")
def _():
    T = (("e0687c", "ffd0d4"), ("4c84b4", "c0e0f4"), ("f0bc4c", "fff0c0"), ("5ca47c", "d0f0d4"), ("9c70b8", "e8d0f4"))
    def f(p):
        if p.manga:
            return ("d8ccc0", "e4dcd0", "f8f4ec", "ffffff")[p.k]
        if p.dy < 5 and abs(p.dx) < 4 - p.dy * 0.6:
            return "ffffff"
        if p.dx == 0:
            return "fff4dc" if p.dy % 4 == 2 else "6c4c5c"
        a, b, i, j = (p.x + 1) // 4, p.y // 5, (p.x + 1) % 4, p.y % 5
        c = T[(a * 2 + b * 3) % 5]
        if i == 0 or j == 0:
            return "fffaf0" if (i + j) % 2 == 0 else c[0]
        return c[1] if (a + b) % 2 and (i, j) == (2, 2) else c[0]
    prenda("chaleco_retazos", "chaleco", r("4c3444 a87c8c c89cac e4c4d0"), f)


CON_PIE = []
BOLSOS = {"bolso_cartero", "mochila_fique"}


def dibujar(id):
    """Guarda las imágenes de un accesorio. Devuelve True si Baozi sentado necesita su propio dibujo."""
    zona, fn = A[id]
    if zona == "cuerpo":
        fn()
        return False
    con_pie = False
    for q in ("baozi", "mantou"):
        l = Lienzo(96, 96)
        fn(l, q)
        l.guardar(f"tienda/acc_{id}{'_mantou' if q == 'mantou' else ''}.png")
        if q == "baozi" and zona == "cuello":
            m = l
            if id in BOLSOS:  # sentado, el bolso se corre a un lado del pie estirado
                m = Lienzo(96, 96)
                fn(m, "baozi_sentado")
            s = detras_del_pie(m, borde=False)
            if s.img.tobytes() != l.img.tobytes():
                s.guardar(f"tienda/acc_{id}_sentado.png")
                con_pie = True
    return con_pie


if __name__ == "__main__":
    for id in sys.argv[1:] or A:
        if dibujar(id):
            CON_PIE.append(id)
    print(len(A), "accesorios")
