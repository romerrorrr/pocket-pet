"""Piezas comunes para dibujar cuartos de Mochi en pixel art.

Todo se dibuja a tamaño real (el cuarto mide 360x160) y la app lo agranda sin suavizar.
Los colores se dan por nombre de paleta ("a3") o en hexadecimal ("a97143").
"""

import math
import os
import random
from pathlib import Path

from PIL import Image, ImageDraw

RAIZ = Path(__file__).resolve().parents[2]
ASSETS = RAIZ / "assets"
# Con SALIDA=/otra/carpeta se dibuja fuera del repo, por ejemplo para comparar.
SALIDA = Path(os.environ.get("SALIDA", ASSETS))

MOMENTOS = ("amanecer", "dia", "atardecer", "noche")
VACIO = (0, 0, 0, 0)

# X es el contorno de los objetos. Cada cuarto agrega aquí su paleta (ver libreria/paleta.py).
PALETA = {"X": "1a100c"}


def color(c, alfa=255):
    if isinstance(c, tuple):
        return c if len(c) == 4 else c + (alfa,)
    c = PALETA.get(c, c)
    return tuple(int(c[i : i + 2], 16) for i in (0, 2, 4)) + (alfa,)


_BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]]


def trama(x, y):
    """Umbral 0..1 de la trama 4x4. `if trama(x, y) < .3` pinta el 30% de los píxeles."""
    return (_BAYER[y % 4][x % 4] + 0.5) / 16


class Lienzo:
    def __init__(self, w, h):
        self._usar(Image.new("RGBA", (w, h)))

    def _usar(self, img):
        self.img = img
        self.w, self.h = img.size
        self.p = img.load()
        self.d = ImageDraw.Draw(img)

    @classmethod
    def abrir(cls, ruta):
        l = cls(1, 1)
        l._usar(Image.open(ruta).convert("RGBA"))
        return l

    def guardar(self, ruta):
        """Guarda en SALIDA, por ejemplo guardar("pieza/libreria/fondo.png")."""
        destino = SALIDA / ruta
        destino.parent.mkdir(parents=True, exist_ok=True)
        self.img.save(destino)

    def rect(self, x, y, w, h, c):
        if w > 0 and h > 0:
            self.d.rectangle([x, y, x + w - 1, y + h - 1], fill=color(c))

    def punto(self, x, y, c):
        x, y = int(x), int(y)
        if 0 <= x < self.w and 0 <= y < self.h:
            self.p[x, y] = color(c)

    def hay(self, x, y):
        return 0 <= x < self.w and 0 <= y < self.h and self.p[x, y][3] > 0

    def linea(self, pts, c, w=1):
        self.d.line(pts, fill=color(c), width=w)

    def disco(self, cx, cy, r, c):
        for y in range(int(cy - r) - 1, int(cy + r) + 2):
            for x in range(int(cx - r) - 1, int(cx + r) + 2):
                if (x - cx) ** 2 + (y - cy) ** 2 <= r * r + 0.3:
                    self.punto(x, y, c)

    def estrella(self, x, y, c, centro):
        self.punto(x, y, centro)
        for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
            self.punto(x + a, y + b, c)

    def contorno(self, c="X"):
        """Contorno de 1 px alrededor de lo dibujado. Es para objetos, nunca para el fondo."""
        borde = [
            (x, y)
            for y in range(self.h)
            for x in range(self.w)
            if not self.hay(x, y)
            and (self.hay(x + 1, y) or self.hay(x - 1, y) or self.hay(x, y + 1) or self.hay(x, y - 1))
        ]
        for x, y in borde:
            self.punto(x, y, c)

    def pegar(self, otro, x, y):
        self.img.alpha_composite(otro.img if isinstance(otro, Lienzo) else otro, (x, y))
        self.p = self.img.load()


# ---------------------------------------------------------------- texturas


def moteado(l, x, y, w, h, rampa, sem):
    """Pared pintada: color base con motas sueltas. rampa = (sombra, base, luz, brillo)."""
    r = random.Random(sem)
    sombra, base, luz, brillo = rampa
    l.rect(x, y, w, h, base)
    for _ in range(w * h // 17):
        l.rect(
            min(x + w - 2, x + r.randrange(w)),
            y + r.randrange(h),
            r.choice([1, 1, 2]),
            1,
            r.choice([sombra, luz, luz, brillo]),
        )


def veta(l, x, y, w, h, rampa, vert=True, sem=0, fuerza=0.35):
    """Madera con veta suave. rampa = (sombra, base, luz)."""
    r = random.Random(sem * 99 + x * 7 + y)
    f = [r.random() * 6 for _ in range(4)]
    for j in range(h):
        for i in range(w):
            u, v = (i, j) if vert else (j, i)
            g = math.sin(u * 1.7 + f[0] + math.sin(v / 9 + f[1]) * 1.1) + 0.6 * math.sin(
                u * 0.8 + v / 21 + f[2]
            )
            g = g * fuerza + (trama(x + i, y + j) - 0.5) * 0.5
            l.punto(x + i, y + j, rampa[0] if g < -0.42 else rampa[2] if g > 0.5 else rampa[1])


# ---------------------------------------------------------------- luz del momento

TINTE = {
    "dia": (1, 1, 1),
    "amanecer": (0.95, 0.86, 0.91),
    "atardecer": (0.94, 0.79, 0.75),
    "noche": (0.42, 0.44, 0.66),
}


def tinte(l, momento, luces):
    """Oscurece un dibujo de día para otro momento. luces = [(x, y, radio)] de luz cálida."""
    base = TINTE[momento]
    prendidas = {"noche": 1, "atardecer": 0.45}.get(momento, 0)
    calida = (1.04, 0.88, 0.7)
    for y in range(l.h):
        for x in range(l.w):
            r, g, b, a = l.p[x, y]
            if not a:
                continue
            z = (
                max([0] + [1 - math.hypot(x - u, (y - v) * 1.15) / radio for u, v, radio in luces])
                * prendidas
            )
            z = max(0, min(1, round((z * 1.5 + (trama(x, y) - 0.5) * 0.14) * 7) / 7))
            k = [base[i] + (calida[i] - base[i]) * z * 0.9 for i in range(3)]
            l.p[x, y] = (min(255, int(r * k[0])), min(255, int(g * k[1])), min(255, int(b * k[2])), a)
