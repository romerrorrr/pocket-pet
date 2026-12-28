"""Piezas comunes para dibujar accesorios sobre Baozi y Mantou (cuerpo de 96x96).

Medidas: el centro de la cabeza es x 47. La línea donde apoya un gorro es y 21 en Baozi y 23 en Mantou. El cuello
va centrado en x 46 (Baozi) y 47 (Mantou), desde y 43. Los ojos están en (40, 33) y (54, 33) en Baozi, y en (38, 34)
y (52, 34) en Mantou.
"""

import math

from formas import Lienzo, elipse, letras, tubo
from lib import ASSETS, color
from mercado_flores import detras_del_pie
from pez import _poli, aleta, mezcla, ruido


def r(s):
    return tuple(s.split())


ORO = r("7a4a14 b87c1c e8b030 ffd860 fff4b0")
PAJA = r("7a5020 b88438 dcb05c f0d088 fff0c0")
CREMA = r("8c7a64 cdbb9c ece0c4 fbf4e0 ffffff")
ROJO = r("5c1420 98202c d03838 ec6050 ffa088")
VERDE = r("1f4a30 2f7046 4c9c56 7cc468 b8e48c")
AZUL = r("1c2c54 2c4c84 4878b8 78a8dc b8d8f4")
ROSA = r("7c2448 b84470 e4749c f8a8c0 ffdce4")
MADERA = r("4a2a18 7a4a28 a8703c d09c5c ecc890")

CENTRO = {"baozi": 46, "mantou": 47}
FRENTE = {"baozi": 21, "mantou": 23}
OJOS = {"baozi": ((40, 33), (54, 33)), "mantou": ((38, 34), (52, 34))}


# ------------------------------------------------------------------ cabeza


def pinta(l, P, f):
    """Pinta un conjunto de píxeles con borde: f(x, y, orilla) devuelve el color."""
    for x, y in P:
        l.punto(x, y, f(x, y, any((x + a, y + b) not in P for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)))))


def forma(l, pts, R, dibujo=None, luz=0.36):
    """Un polígono con volumen: claro hacia la izquierda y arriba, oscuro a la derecha y abajo."""
    P = _poli(pts)
    if not P:
        return P
    filas = {}
    for x, y in P:
        a, b = filas.get(y, (x, x))
        filas[y] = (min(a, x), max(b, x))
    y0, y1 = min(filas), max(filas)

    def f(x, y, orilla):
        a, b = filas[y]
        u, v = (x - a) / max(1, b - a), (y - y0) / max(1, y1 - y0)
        q = 1 - abs(u - luz) * 1.35 - v * 0.3
        k = 1 + max(0, min(len(R) - 2, int(q * (len(R) - 1))))
        c = dibujo(u, v, x, y, k) if dibujo and not orilla else None
        return c or (R[0] if orilla else R[k])

    pinta(l, P, f)
    return P


def ala(l, x, y, w, h, R, dibujo=None):
    """El ala de un sombrero vista de frente. w y h son el medio ancho y el medio alto."""
    return elipse(l, x + 0.5, y, w, h, R, dibujo=dibujo)


def copa(l, x, y, w, h, R, arriba=0.8, dibujo=None, redonda=2):
    """La copa: base en y, medio ancho w, alto h. arriba es cuánto se angosta."""
    a = w * arriba
    return forma(l, [(x - w, y), (x - a, y - h + redonda), (x - a + redonda, y - h), (x + a + 1 - redonda, y - h), (x + a + 1, y - h + redonda), (x + w + 1, y)], R, dibujo)


def corona(x, y, n, w=15, sube=6):
    """n lugares sobre la frente, de afuera hacia el centro, en curva."""
    s = [(x + t * w, y - t * t * sube) for t in [(2 * i / (n - 1) - 1) for i in range(n)]]
    return sorted(s, key=lambda p: -abs(p[0] - x))


def florecita(l, x, y, R, centro="ffd85c", rad=3):
    """Una flor de cinco pétalos con borde. rad 2 mide 5x5 y rad 3 mide 7x7."""
    x, y = int(round(x)), int(round(y))
    m = Lienzo(96, 96)
    if rad <= 2:
        letras(m, x - 2, y - 2, (".##..", "####.", "#####", ".####", "..##."), R[2])
        m.punto(x - 1, y - 1, R[3])
        m.punto(x + 1, y + 1, R[1])
        m.rect(x, y, 1, 1, centro)
    else:
        for i in range(5):
            a = -math.pi / 2 + i * 2 * math.pi / 5
            m.disco(x + math.cos(a) * 2.2, y + math.sin(a) * 2.2, 1.2, R[3] if i in (0, 4) else R[2] if i in (3, 1) else R[1])
        m.rect(x - 1, y - 1, 2, 2, centro)
        m.punto(x, y, mezcla(centro, "8a4a14", 0.4))
    m.contorno(R[0])
    l.pegar(m, 0, 0)


def hojita(l, x, y, ang, L=6, w=3.4, R=VERDE):
    a = math.radians(ang)
    dx, dy = math.cos(a), math.sin(a)
    tubo(l, [(x, y, 0.8), (x + dx * L * 0.5, y + dy * L * 0.5, w / 2), (x + dx * L, y + dy * L, 0.6)], R, lambda u, v, s, t: R[-1] if abs(v) < 0.3 and u < 0.8 else None)


def con_borde(l, f, c):
    """Dibuja aparte y le pone contorno antes de pegarlo."""
    m = Lienzo(96, 96)
    f(m)
    m.contorno(c)
    l.pegar(m, 0, 0)


def moño(l, x, y, w, h, R, nudo=None, motas=None):
    for s in (-1, 1):
        forma(l, [(x + 0.5, y - 1.5), (x + 0.5 + s * w * 0.8, y - h), (x + 0.5 + s * w, y - h * 0.4), (x + 0.5 + s * w, y + h * 0.5), (x + 0.5 + s * w * 0.8, y + h), (x + 0.5, y + 1.5)], R, (lambda u, v, a, b, k: motas if (a + b * 2) % 5 == 0 else None) if motas else None)
    elipse(l, x + 0.5, y, 2, 2.2, nudo or R)


# ------------------------------------------------------------------ cuello


def curva_cuello(x, n, w=8.5, y=44, cae=5):
    return [(x + 0.5 + t * w, y + (1 - t * t) * cae) for t in [(2 * i / (n - 1) - 1) for i in range(n)]]


def cordel(l, x, c, w=8.5, y=43.5, cae=5):
    for a, b in curva_cuello(x, 40, w, y, cae):
        l.punto(a, b, c)


def bufanda(l, x, R, dibujo=None, cola=True, flecos=None, lado=1):
    """Vuelta alrededor del cuello y una punta que cae."""
    if cola:
        a = x + lado * 5
        P = forma(l, [(a - 3, 47), (a + 3, 47), (a + 4 + lado, 58), (a - 2 + lado, 58)], R, dibujo)
        if flecos:
            for i in range(a - 2 + lado, a + 4 + lado, 2):
                l.rect(i, 57, 1, 3, flecos)
    tubo(l, [(x - 8.5, 43.6, 2.4), (x - 4, 46, 2.9), (x + 0.5, 46.8, 3), (x + 5, 46, 2.9), (x + 9.5, 43.6, 2.4)], R, (lambda u, v, s, t: dibujo(u, v, int(s), 0, t)) if dibujo else None)


def bolso(l, x, correa, dibuja, q="baozi"):
    """Correa cruzada y el bolso a la derecha; dibuja(l, x, y) recibe la esquina de arriba del bolso."""
    dx, dy = (27, 7) if q == "baozi_sentado" else (20, 12)
    for i in range(50):
        t = i / 49
        a, b = x - 7 + t * dx, 43 + t * dy
        l.punto(a, b, correa[1])
        l.punto(a, b + 1, correa[0])
    dibuja(l, x + dx - 12 + (1 if dx > 20 else 0), 42 + dy)


# ------------------------------------------------------------------ prendas con mangas

FIGURA = {
    ("baozi", ""): "caras/cuerpo.png",
    ("baozi", "_sentado"): "caras/cuerpo_sentado.png",
    ("mantou", ""): "mantou/cuerpo.png",
    ("mantou", "_sentado"): "mantou/cuerpo_sentado.png",
}


class Tela:
    """Dónde cae cada píxel de una prenda: con eso cada dibujo decide su color."""

    def __init__(self, x, y, u, dy, cx, orilla, manga, puno, ruedo, pliegue, k):
        self.x, self.y, self.u, self.dy, self.cx, self.dx = x, y, u, dy, cx, x - cx
        self.orilla, self.manga, self.puno, self.ruedo, self.pliegue, self.k = orilla, manga, puno, ruedo, pliegue, k


def prenda(id, molde, R, dibujo=None, encima=None, corte=None, nombre=None):
    """Una prenda en las cuatro figuras. El molde es la silueta de una prenda que ya respeta brazos, manos y pies.

    dibujo(p) devuelve un color o None. encima(l, cx, quien, pose) agrega cuellos y adornos dentro de la prenda.
    corte(x, y, cx, quien, pose) devuelve False donde la prenda no llega.
    """
    for (quien, pose), cuerpo in FIGURA.items():
        m = Lienzo.abrir(ASSETS / f"tienda/acc_{molde}{'_mantou' if quien == 'mantou' else ''}{pose}.png")
        c = Lienzo.abrir(ASSETS / cuerpo)
        cx = CENTRO[quien]
        # el borde del pie estirado de Baozi viene en el molde y se conserva tal cual
        pie = {(x, y) for x in range(96) for y in range(96) if m.hay(x, y) and quien == "baozi" and pose and m.p[x, y][:3] in ((0x3E, 0x40, 0x64), (0x0D, 0x0C, 0x16))}
        P = {(x, y) for x in range(96) for y in range(96) if m.hay(x, y) and (x, y) not in pie and (not corte or corte(x, y, cx, quien, pose))}
        l = Lienzo(96, 96)
        fila, col = {}, {}
        for x, y in P:
            a, b = fila.get(y, (x, x))
            fila[y] = (min(a, x), max(b, x))
            col[x] = max(col.get(x, 0), y)
        izq, der = (cx - 6, cx + 7) if not pose else (cx - 7, cx + 8) if quien == "baozi" else (cx - 6, cx + 5)
        for x, y in P:
            a, b = fila[y]
            orilla = any((x + i, y + j) not in P for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1)))
            manga = x <= izq or x >= der
            z = c.p[x, y]
            pliegue = not orilla and y > 45 and (
                (quien == "mantou" and z[3] and sum(z[:3]) < 600) or (quien == "baozi" and not pose and x in (40, 53))
            )
            u = (x - a) / max(1, b - a)
            k = 3 if u < 0.3 else 1 if u > 0.8 else 2
            p = Tela(x, y, u, y - 43, cx, orilla, manga, manga and col[x] - y <= 2, not manga and col[x] - y <= 2, pliegue, k)
            t = dibujo(p) if dibujo else None
            if t is None:
                t = R[p.k]
            if pliegue:
                t = mezcla(t, R[0], 0.5)
            elif orilla:
                t = mezcla(t, R[0], 0.78)
            l.punto(x, y, t)
        if encima:
            antes = l.img.copy().load()
            encima(l, cx, quien, pose)
            for y in range(96):
                for x in range(96):
                    if not antes[x, y][3] and (x, y) not in P and y > 45:
                        l.p[x, y] = (0, 0, 0, 0)
        for x, y in pie:
            l.punto(x, y, m.p[x, y])
        l.guardar(f"tienda/acc_{nombre or id}{'_mantou' if quien == 'mantou' else ''}{pose}.png")
