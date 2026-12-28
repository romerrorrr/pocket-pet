"""Formas con volumen para dibujar accesorios y decoraciones en pixel art, con pocos tonos.

Todo se dibuja a tamaño real. Cada forma recibe una rampa de colores, del más oscuro al más claro: el primero
es su borde y los demás son la luz, que siempre viene de arriba a la izquierda. Se apoya en cuartos/lib.py.
"""

import math
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "cuartos"))
from lib import Lienzo, color, trama  # noqa: E402

LUZ = (-0.5, -0.62, 0.6)


class Escalado(Lienzo):
    """Un lienzo donde todo se dibuja con las medidas multiplicadas por k.

    Sirve para volver a dibujar la misma criatura más chica o más grande, con píxeles del mismo tamaño y borde de
    1 px. No es lo mismo que achicar la imagen, que la deja borrosa.
    """

    def __init__(self, w, h, k=1.0):
        super().__init__(round(w * k), round(h * k))
        self.k = k

    def rect(self, x, y, w, h, c):
        k = self.k
        super().rect(math.floor(x * k), math.floor(y * k), max(1, round(w * k)), max(1, round(h * k)), c)

    def punto(self, x, y, c):
        super().punto(math.floor(x * self.k), math.floor(y * self.k), c)

    def linea(self, pts, c, w=1):
        super().linea([(round(x * self.k), round(y * self.k)) for x, y in pts], c, max(1, round(w * self.k)))

    def estrella(self, x, y, c, centro):
        x, y = math.floor(x * self.k), math.floor(y * self.k)
        for a, b, t in ((0, 0, centro), (1, 0, c), (-1, 0, c), (0, 1, c), (0, -1, c)):
            Lienzo.punto(self, x + a, y + b, t)

    def disco(self, cx, cy, r, c):
        cx, cy, r = round(cx * self.k), round(cy * self.k), max(0.5, r * self.k)
        for y in range(int(cy - r) - 1, int(cy + r) + 2):
            for x in range(int(cx - r) - 1, int(cx + r) + 2):
                if (x - cx) ** 2 + (y - cy) ** 2 <= r * r + 0.3:
                    Lienzo.punto(self, x, y, c)


def curva(pts, pasos=14):
    """Catmull-Rom: una curva suave que pasa por todos los puntos (también interpola el radio)."""
    p = [np.array(q, float) for q in pts]
    p = [2 * p[0] - p[1]] + p + [2 * p[-1] - p[-2]]
    s = []
    for i in range(1, len(p) - 2):
        a, b, c, d = p[i - 1 : i + 3]
        for k in range(pasos):
            t = k / pasos
            s.append(0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t**3))
    s.append(p[-2])
    return np.array(s)


def _tono(luz, n, x, y, suave):
    """Pasa la luz (0..1) a un tono. `suave` es cuánta trama hay entre un tono y el siguiente."""
    v = luz * n + (trama(x, y) - 0.5) * suave
    return max(0, min(n - 1, int(v)))


def _luz(nx, ny):
    nz = math.sqrt(max(0.0, 1 - nx * nx - ny * ny))
    d = nx * LUZ[0] + ny * LUZ[1] + nz * LUZ[2]
    return max(0.0, min(0.999, 0.3 + 0.62 * d))


def tubo(l, pts, rampa, dibujo=None, borde=True, suave=0.35, recta=False, tramos=((0, 1),), pasos=14):
    """Un cuerpo a lo largo de una curva. pts son (x, y, radio).

    dibujo(u, v, s, tono) puede cambiar el color: u va de 0 a 1 a lo largo, v de -1 a 1 a lo ancho y s es el
    largo recorrido en píxeles. Devuelve un color o None para dejar el tono.
    tramos lo dibuja por partes, en orden: donde el cuerpo se cruza, la última parte queda por encima.
    """
    k = getattr(l, "k", 1)
    pts = [tuple(v * k for v in p) for p in pts]
    c = np.array(pts, float) if recta else curva(pts, pasos)
    if recta:
        c = np.concatenate([np.linspace(c[i], c[i + 1], 16, endpoint=False) for i in range(len(c) - 1)] + [c[-1:]])
    largo = np.concatenate([[0], np.cumsum(np.hypot(*np.diff(c[:, :2], axis=0).T))])
    dirs = np.gradient(c[:, :2], axis=0)
    dirs /= np.maximum(np.hypot(dirs[:, 0], dirs[:, 1])[:, None], 1e-6)
    R = c[:, 2].max() + 1
    x0, y0 = int(c[:, 0].min() - R), int(c[:, 1].min() - R)
    x1, y1 = int(c[:, 0].max() + R) + 1, int(c[:, 1].max() + R) + 1
    todo, partes = {}, []
    for u0, u1 in tramos:
        i0, i1 = round(u0 * (len(c) - 1)), round(u1 * (len(c) - 1)) + 1
        parte, corte = {}, set()
        for y in range(max(0, y0), min(l.h, y1 + 1)):
            for x in range(max(0, x0), min(l.w, x1 + 1)):
                dx, dy = x + 0.5 - c[i0:i1, 0], y + 0.5 - c[i0:i1, 1]
                q = np.hypot(dx, dy) / np.maximum(c[i0:i1, 2], 0.3)
                k = int(q.argmin())
                if q[k] > 1:
                    continue
                i, sigue = i0 + k, dx[k] * dirs[i0 + k, 0] + dy[k] * dirs[i0 + k, 1]
                # Un corte entre dos partes es plano y sin borde: la otra parte lo continúa.
                if (i == i0 > 0 and sigue < -0.7) or (i == i1 - 1 < len(c) - 1 and sigue > 0.7):
                    corte.add((x, y))
                else:
                    parte[x, y] = todo[x, y] = (i, dx[k], dy[k])
        partes.append((parte, corte))
    for parte, corte in partes:
        _pintar(l, parte, corte, c, dirs, largo, rampa, dibujo, borde, suave)
    return todo


def _pintar(l, dentro, corte, c, dirs, largo, rampa, dibujo, borde, suave):
    n = len(rampa) - 1
    for (x, y), (i, dx, dy) in dentro.items():
        r = max(c[i, 2], 0.3)
        nx, ny = dx / r, dy / r
        vecinos = [(x + a, y + b) for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))]
        orilla = borde and any(v not in dentro and v not in corte for v in vecinos)
        tono = _tono(_luz(nx, ny), n, x, y, suave)
        v = nx * -dirs[i, 1] + ny * dirs[i, 0]
        col = dibujo(largo[i] / largo[-1], v, largo[i], tono) if dibujo and not orilla else None
        l.p[x, y] = color(col if col is not None else rampa[0] if orilla and r > 1.6 else rampa[1 + tono])


def elipse(l, cx, cy, rx, ry, rampa, giro=0, borde=True, suave=0.35, dibujo=None):
    """Una bola aplastada. dibujo(a, b, tono) recibe la posición dentro de la elipse, de -1 a 1."""
    cx, cy, rx, ry = (v * getattr(l, "k", 1) for v in (cx, cy, rx, ry))
    co, se = math.cos(math.radians(giro)), math.sin(math.radians(giro))
    R = max(rx, ry) + 1
    dentro = {}
    for y in range(max(0, int(cy - R)), min(l.h, int(cy + R) + 2)):
        for x in range(max(0, int(cx - R)), min(l.w, int(cx + R) + 2)):
            dx, dy = x + 0.5 - cx, y + 0.5 - cy
            a, b = (dx * co + dy * se) / rx, (-dx * se + dy * co) / ry
            if a * a + b * b <= 1:
                dentro[x, y] = (a, b)
    n = len(rampa) - 1
    for (x, y), (a, b) in dentro.items():
        orilla = borde and any((x + i, y + j) not in dentro for i, j in ((1, 0), (-1, 0), (0, 1), (0, -1)))
        tono = _tono(_luz(a * co - b * se, a * se + b * co), n, x, y, suave)
        col = dibujo(a, b, tono) if dibujo and not orilla else None
        l.p[x, y] = color(col if col is not None else rampa[0] if orilla else rampa[1 + tono])
    return dentro


def poli(l, pts, c, borde=None):
    k = getattr(l, "k", 1)
    l.d.polygon([(round(x * k), round(y * k)) for x, y in pts], fill=color(c), outline=color(borde or c))


def letras(l, x, y, filas, c):
    """Un dibujo chico escrito con texto: '#' pinta, lo demás queda como estaba."""
    for j, f in enumerate(filas):
        for i, ch in enumerate(f):
            if ch == "#":
                l.punto(x + i, y + j, c)
            elif ch in (c if isinstance(c, dict) else {}):
                l.punto(x + i, y + j, c[ch])
