"""Piezas comunes para dibujar decoraciones del cuarto: vasijas, cajas, plantas y su lugar en el cuarto.

Cada decoración se registra con @deco(id, espacio, ancho, alto, cuadros). La función recibe un lienzo y el número de
cuadro. El contorno y la tira de la animación se hacen solos.
"""

import math

from formas import Lienzo, elipse, letras, tubo
from pez import _poli, mezcla
from ropa import AZUL, CREMA, MADERA, ORO, PAJA, ROJO, ROSA, VERDE, forma, r

X = "2a1712"
BARRO = r("6c2c1c a04c2c c8703c e49858 f8c48c")
HIERRO = r("241c28 3c3444 5c5468 8c849c c4bcd0")
METAL = r("3c4858 64748c 94a8bc c4d4e0 f4faff")
BLANCO = r("8c88a0 c0c0d4 e0e4ee f4f6fa ffffff")
LILA = r("3c2860 64449c 9068cc b894ec e4ccff")
MENTA = r("1c5c54 38907c 68c4a4 9ce8c4 dcfff0")
VIDRIO = r("5c8ca4 94c4d4 bce0e8 dcf4f4 ffffff")
NARANJA = r("7c3010 b85018 e87c28 fcaa50 ffd898")
MIEL = r("7c4408 b8700c e8a020 fcc848 fff0a0")
PIEDRA = r("54505c 7c7884 a4a0a8 c8c4c8 e8e4e0")

# Cada espacio: (x del centro, y de la base, lo más ancho, lo más alto). Dos decoraciones nuevas del mismo espacio se
# turnan. Los de techo se miden desde arriba. Los dos personajes ocupan de x 170 a 280 hasta el piso (y 135): ahí no va nada.
# Después de agregar o mover algo: node herramientas/cuartos/choques.cjs --escribir
ESPACIOS = {
    "izquierda": (51, 150, 42, 50),
    "derecha": (308, 151, 36, 42),
    "frente": (103, 151, 40, 20),
    "rincon": (306, 151, 44, 28),
    "estante": (198, 57, 23, 18),
    "repisa": (223, 57, 23, 18),
    "mesa": (96, 117, 25, 22),
    "techo": (157, 0, 19, 40),
    "colgante": (70, 8, 16, 52),
}
BAJA = 10
D = {}


def deco(id, espacio, w, h, n=1):
    def g(f):
        assert id not in D, id
        W, H = ESPACIOS[espacio][2:]
        assert w <= W and h <= H, (id, w, h, "no cabe en", espacio)
        D[id] = (espacio, w, h, n, f)
        return f

    return g


def cuadro(id, k=0):
    e, w, h, n, f = D[id]
    l = Lienzo(w, h)
    f(l, k)
    l.contorno(getattr(l, "borde", X))
    for g in getattr(l, "luz", []):
        g(l)
    if e == "techo":
        # En el celular no se ven las primeras filas del cuarto: los hilos bajan 10 px antes de empezar.
        m = Lienzo(w, h + BAJA)
        m.pegar(l, 0, BAJA)
        for x in range(w):
            if l.hay(x, 0):
                m.rect(x, 0, 1, BAJA, l.p[x, 0])
        return m
    return l


def lugar(id):
    """Esquina de arriba a la izquierda en el cuarto de 360x160."""
    e, w, h, *_ = D[id]
    x, y, *_ = ESPACIOS[e]
    return [x - w // 2, y if e in ("techo", "colgante") else y - h]


# ------------------------------------------------------------------ formas


def tono(R, u, v=0.5, luz=0.3):
    q = 1 - abs(u - luz) * 1.45 - (v - 0.5) * 0.25
    return R[1 + max(0, min(len(R) - 2, int(q * (len(R) - 1))))]


def vasija(l, cx, puntos, R, dibujo=None, luz=0.3):
    """Un objeto redondo visto de frente. puntos = [(y, medio ancho), ...] de arriba hacia abajo."""
    y0, y1 = puntos[0][0], puntos[-1][0]
    for y in range(y0, y1 + 1):
        for (a, p), (b, q) in zip(puntos, puntos[1:]):
            if a <= y <= b:
                t = (y - a) / max(1, b - a)
                w = p + (q - p) * t
                break
        x0, x1 = round(cx - w), round(cx + w)
        for x in range(x0, x1 + 1):
            u, v = (x - x0) / max(1, x1 - x0), (y - y0) / max(1, y1 - y0)
            c = dibujo(u, v, x, y) if dibujo else None
            l.punto(x, y, c or tono(R, u, v, luz))


def caja(l, x, y, w, h, R, tablas=0, borde=True):
    """Una caja de frente con luz arriba y a la izquierda. tablas es el alto de cada tabla."""
    l.rect(x, y, w, h, R[2])
    if tablas:
        for j in range(tablas, h, tablas):
            l.rect(x, y + j - 1, w, 1, R[1])
            l.rect(x, y + j, w, 1, R[3])
        for i in range(w * h // 26):
            a, b = x + (i * 13 + 5) % max(1, w - 3), y + (i * 7 + 2) % h
            l.rect(a, b, 2, 1, R[1] if i % 2 else R[3])
    if borde:
        l.rect(x, y, w, 1, R[3])
        l.rect(x, y, 1, h, R[3])
        l.rect(x + w - 1, y, 1, h, R[1])
        l.rect(x, y + h - 1, w, 1, R[1])


def hoja(l, x, y, ang, L=6, w=3.2, R=VERDE, nervio=True):
    """Una hoja que sale de (x, y). El ángulo va en grados: 0 a la derecha, 90 hacia arriba."""
    a = math.radians(-ang)
    dx, dy = math.cos(a), math.sin(a)
    P = {}
    for v in range(int(y - L - 2), int(y + L + 3)):
        for u in range(int(x - L - 2), int(x + L + 3)):
            s, t = (u + 0.5 - x) * dx + (v + 0.5 - y) * dy, (u + 0.5 - x) * dy - (v + 0.5 - y) * dx
            q = s / L
            if 0 <= q <= 1 and abs(t) <= w / 2 * math.sin(math.pi * q**0.8) ** 0.7 + 0.35:
                P[u, v] = t
    for (u, v), t in P.items():
        orilla = (u + 1, v) not in P or (u, v + 1) not in P
        l.punto(u, v, R[4] if nervio and abs(t) < 0.5 and w > 2.6 else R[1] if orilla else R[3] if t * dx > 0 or (abs(dx) < 0.3 and t < 0) else R[2])


def flor(l, x, y, R, centro="ffd85c", rad=2):
    x, y = round(x), round(y)
    if rad == 1:
        for a, b, c in ((0, -1, 3), (-1, 0, 3), (1, 0, 2), (0, 1, 1)):
            l.punto(x + a, y + b, R[c])
        l.punto(x, y, centro)
        return
    f = (".33.", "3332", "3221", ".21.") if rad == 2 else (".33.3.", "333322", "332222", ".22221", "322211", ".2.11.")
    o = len(f) // 2
    letras(l, x - o, y - o, f, {str(i): R[i] for i in range(1, 5)})
    if rad == 2:
        l.punto(x, y, centro)
    else:
        l.rect(x - 1, y - 1, 2, 2, centro)


def vapor(l, x, y, k, c="ffffff", alto=6):
    for j in range(alto):
        if (j + k) % 4 != 3:
            l.punto(x + (1 if (j + k) % 6 < 3 else 0), y - j, c)


def tallo(l, pts, c):
    from formas import curva

    for x, y in curva(pts, 20):
        l.punto(x, y, c)


def sin_contorno(l, f):
    """Dibuja luces o humo: se pegan después del contorno. Se guardan en l.luz."""
    l.luz = getattr(l, "luz", []) + [f]
