"""Piezas de porche y de adorno que se repiten entre los cuartos de 2027, siempre con los materiales de cada uno."""

import math
import random

from texturas import caja, color, follaje, mata, perfil, trama, veta

# ---------------------------------------------------------------- techos del porche


def techo_liso(X, r, canto, puntas=None):
    """Alero de tabla o de lámina: r = (sombra, base, luz); canto = filete; puntas = festón de abajo."""

    def pinta(l, c):
        l.rect(0, 0, 260, 8, r[1])
        l.rect(0, 0, 260, 1, r[2])
        for x in range(0, 260, 13):
            l.rect(x, 1, 1, 5, r[0])
            l.rect(x + 1, 1, 1, 5, r[2])
        l.rect(0, 5, 260, 1, r[0])
        l.rect(0, 6, 260, 2, canto)
        l.rect(0, 8, 260, 1, X)
        if puntas:
            for x in range(260):
                q = x % 8
                h = 3 if q in (3, 4) else 2 if q in (2, 5) else 1 if q in (1, 6) else 0
                l.rect(x, 8, 1, h, puntas)
                l.punto(x, 8 + h, X)

    return pinta


def techo_paja(X, r, sem=3):
    """Alero de palma o de paja."""

    def pinta(l, c):
        q = random.Random(sem)
        veta(l, 0, 0, 260, 7, r, True, 3, 0.6)
        for x in range(260):
            h = 7 + q.randint(0, 4)
            l.rect(x, 6, 1, h - 6, r[1 + x % 2])
            l.punto(x, h, r[0])
            l.punto(x, h + 1, X)
        l.rect(0, 0, 260, 1, r[2])
        for x in range(0, 260, 17):
            l.rect(x, 3, 9, 1, r[0])

    return pinta


def techo_tejas(X, r, canal=8):
    """Tejas redondas de barro. r = 4 tonos."""

    def pinta(l, c):
        for x in range(260):
            q = x % canal
            for y in range(8):
                l.punto(x, y, r[3] if q in (2, 3) and y > 1 else r[1] if q >= canal - 2 else r[2])
            l.punto(x, 0, r[3])
            f = 2 if 1 <= q <= canal - 3 else 1
            l.rect(x, 7, 1, f, r[1])
            l.punto(x, 7 + f, X)
            if q == canal - 1:
                l.rect(x, 1, 1, 7, r[0])

    return pinta


def toldo(X, a, b, ancho=10):
    """Lona a rayas con ondas. a y b = (sombra, base, luz)."""

    def pinta(l, c):
        for x in range(260):
            r = b if (x + 4) // ancho % 2 else a
            q = (x + 4) % ancho
            f = 1 if q in (0, ancho - 1) else 2 if q in (1, ancho - 2) else 3
            l.rect(x, 0, 1, 7 + f, r[1])
            l.punto(x, 0, r[2])
            l.punto(x, 5, r[0])
            l.punto(x, 6 + f, r[0])
            l.punto(x, 7 + f, X)

    return pinta


# ---------------------------------------------------------------- puertas (12,16 de 20x62) y barandas


def puerta(X, r, luz, metal, vidrio=(3, 3, 14, 30), cruz=True, zocalo=None, detalle=None, tablas=False):
    """Puerta con vidrio iluminado. vidrio = (x, y, w, h) dentro de la hoja, o None."""

    def pinta(l, c, x, y, w, h):
        caja(l, x, y, w, h, r)
        if tablas:
            for q in range(x + 4, x + w - 1, 5):
                l.rect(q, y + 1, 1, h - 2, r[0])
                l.rect(q + 1, y + 1, 1, h - 2, r[2])
        if vidrio:
            a, b, vw, vh = vidrio
            l.rect(x + a, y + b, vw, vh, X)
            for j in range(vh - 2):
                for i in range(vw - 2):
                    l.punto(x + a + 1 + i, y + b + 1 + j, luz[1] if trama(i, j) < 0.3 + j / vh * 0.6 else luz[0])
            if cruz:
                l.rect(x + a + vw // 2 - 1, y + b + 1, 1, vh - 2, r[1])
                l.rect(x + a + 1, y + b + vh // 2, vw - 2, 1, r[1])
        if zocalo:
            caja(l, x + 3, y + h - 22, w - 6, 18, (r[2], zocalo, r[0]))
        l.rect(x + w - 3, y + 35, 2, 5, metal)
        if detalle:
            detalle(l, x, y)

    return pinta


def baranda(X, r, paso=7, ancho=2, tipo="recta", metal=None):
    """Baranda de 41 a 219. tipo: recta, torneada, cruz, hierro, cuerda, tablas."""

    def pinta(l, c):
        if tipo == "cuerda":
            for x in range(41, 219):
                t = ((x - 41) % 36) / 36
                for y0 in (61, 70):
                    y = y0 + round(4 * math.sin(math.pi * t))
                    l.rect(x, y - 1, 1, 4, X)
                    l.rect(x, y, 1, 2, r[2] if x % 4 < 2 else r[1])
            for x in range(75, 219, 36):
                l.rect(x - 1, 58, 5, 23, X)
                caja(l, x, 59, 3, 21, metal or r)
            l.rect(41, 78, 178, 2, X)
            return
        for y, h in ((61, 3), (76, 3)):
            l.rect(41, y, 178, h + (y > 70), X)
            l.rect(41, y, 178, h - 1, r[1])
            l.rect(41, y, 178, 1, r[2])
        for x in range(44, 217, paso):
            if tipo == "recta":
                l.rect(x, 64, ancho, 12, r[1])
                l.rect(x, 64, 1, 12, r[2])
                l.rect(x + ancho - 1, 64, 1, 12, r[0])
            elif tipo == "torneada":
                for j, w in enumerate((3, 1, 1, 3, 3, 4, 4, 3, 3, 1, 1, 3)):
                    l.rect(x + 2 - w // 2, 64 + j, w, 1, r[1])
                    l.punto(x + 2 - w // 2, 64 + j, r[2])
                    if w > 2:
                        l.punto(x + 2 - w // 2 + w - 1, 64 + j, r[0])
            elif tipo == "cruz":
                for j in range(12):
                    q = round(j * (paso - 1) / 11)
                    l.punto(x + q, 64 + j, r[1])
                    l.punto(x + paso - 1 - q, 64 + j, r[2])
                l.rect(x - 1, 64, 2, 12, r[1])
                l.rect(x - 1, 64, 1, 12, r[2])
            elif tipo == "hierro":
                l.rect(x, 64, 1, 12, r[1])
                for a, b in ((1, 3), (2, 2), (3, 3), (3, 4), (2, 5), (-1, 8), (-2, 9), (-1, 10)):
                    l.punto(x + a, 64 + b, r[1])
            elif tipo == "tablas":
                l.rect(x, 63, paso - 1, 13, r[1])
                l.rect(x, 63, 1, 13, r[2])
                l.rect(x + paso - 2, 63, 1, 13, r[0])

    return pinta


def farol_colgante(X, r, forma, y=15, brillo=(3, 6)):
    """Farol del porche con pantalla por filas; brillo = (radio del bombillo, dónde)."""

    def pinta(l, x, luz):
        l.rect(x, 9, 1, y - 9, X)
        for j, w in enumerate(forma):
            l.rect(x - w // 2 - 1, y + j, w + 2, 1, X)
            l.rect(x - w // 2, y + j, w, 1, r[1])
            l.punto(x - w // 2, y + j, r[2])
            l.punto(x - w // 2 + w - 1, y + j, r[0])
        q = y + len(forma) + brillo[0] - 1
        l.disco(x, q, brillo[0] + 1, X)
        l.disco(x, q, brillo[0], luz[1])
        l.rect(x - 1, q - 1, 2, 2, luz[2])
        l.rect(x - forma[-1] // 2, y + len(forma) - 1, forma[-1], 1, r[0])

    return pinta


def farol_vidrio(X, r, w=9, h=12, y=14):
    """Farol de caja con vidrios."""

    def pinta(l, x, luz):
        l.rect(x, 9, 1, y - 9, X)
        a = w // 2
        l.rect(x - a + 1, y - 1, w - 2, 1, X)
        l.rect(x - a, y, w, h, X)
        l.rect(x - a + 1, y, w - 2, 1, r[1])
        l.rect(x - a + 1, y + 2, w - 2, h - 4, luz[1])
        l.rect(x - 1, y + 3, 3, h - 6, luz[2])
        l.rect(x - a + 1, y + 2, 1, h - 4, luz[0])
        l.rect(x - a + 1, y + h - 1, w - 2, 1, r[1])
        l.rect(x - 1, y + h, 3, 1, X)

    return pinta


# ---------------------------------------------------------------- adornos


def velador(l, pantalla, base, alto=7, forma=(6, 8, 10, 11, 12, 13, 14, 15), orla=None, y=85):
    """La lámpara de la mesa bajo la ventana, en x=86: la app la hace brillar."""
    l.rect(81, y - 1, 11, 1, base[0])
    l.rect(83, y - 2, 7, 1, base[1])
    l.rect(86, y - 2 - alto - 1, 2, alto, base[1])
    l.rect(86, y - 2 - alto - 1, 1, alto, base[2])
    perfil(l, 86, y - 2 - alto - len(forma), forma, pantalla)
    l.rect(86 - forma[-1] // 2, y - 3 - alto, forma[-1], 1, orla or pantalla[0])


def matera(l, cx, base, barro, alto=6, ancho=8, borde=None):
    """Matera apoyada en base. Devuelve la y de la tierra."""
    f = [ancho + 1, ancho + 1] + [max(3, ancho - j // 2) for j in range(alto - 2)]
    perfil(l, cx, base - alto, f, barro, borde)
    return base - alto


def planta(l, cx, base, barro, verde, alto=14, tipo="hojas", flor=None, ancho=8, m=6, borde=None, sem=2):
    y = matera(l, cx, base, barro, m, ancho, borde)
    if tipo == "hojas":
        t = [(-0.5, -0.55), (-0.3, -0.85), (0, -1), (0.28, -0.8), (0.5, -0.5), (-0.12, -0.6), (0.14, -0.65)]
        mata(l, cx, y, [(round(a * alto), round(b * alto)) for a, b in t], verde)
    elif tipo == "bola":
        l.rect(cx, y - alto // 2, 1, alto // 2, verde[0])
        follaje(l, cx, y - alto // 2 - 1, alto * 0.42, alto * 0.42, verde, sem)
    elif tipo == "mata":
        follaje(l, cx, y - alto // 2 + 1, ancho * 0.75, alto * 0.55, verde, sem)
    elif tipo == "cactus":
        for x, a, b in ((0, 0, alto), (-4, 3, alto * 0.55), (4, 4, alto * 0.7)):
            for j in range(int(a), int(b)):
                l.rect(cx + x - 1, y - j - 1, 3, 1, verde[1])
                l.punto(cx + x - 1, y - j - 1, verde[2])
                l.punto(cx + x + 1, y - j - 1, verde[0])
        l.rect(cx - 4, y - 4, 8, 2, verde[1])
    if flor:
        q = random.Random(sem)
        for _ in range(max(3, alto // 3)):
            x, yy = cx + q.randint(-ancho // 2, ancho // 2), y - q.randint(alto // 3, alto)
            l.estrella(x, yy, flor[0], flor[1])


def banderines(l, x0, x1, y, colores, cuerda, paso=9, cae=4, vano=39):
    for x in range(x0, x1):
        yy = y + round(cae * math.sin(math.pi * ((x - x0) % vano) / vano))
        l.punto(x, yy, cuerda)
        q = (x - x0) % paso
        if 1 <= q <= 6:
            l.rect(x, yy + 1, 1, 6 - abs(q - 3.5) * 1.6 // 1 + 0, colores[(x - x0) // paso % len(colores)])


def repisa(l, x, y, w, r, soportes=True, X=None):
    """Repisa de 4 px de alto (y a y+3)."""
    caja(l, x, y, w, 4, r)
    if soportes:
        for q in (x + 7, x + w - 10):
            caja(l, q, y + 4, 3, 5, r)


def alfeizar(l, r):
    caja(l, 22, 78, 216, 4, r)
