"""Paisajes de los cuartos de 2027.

Cada paisaje se dibuja una sola vez, de 260x74 y con los colores del día, en capas. `pasar_a` lo lleva al
amanecer, al atardecer y a la noche, y las luces se encienden después. La ventana del cuarto, el balcón y las
visitas son recortes del mismo dibujo: por eso siempre se ve el mismo lugar."""

import math
import random

import numpy as np
from PIL import Image
from texturas import Lienzo, color, trama

W, H = 260, 74

CIELO = dict(
    dia=("6fa7d6", "93c0e2", "b7d8ea", "dcebe6"),
    amanecer=("8f93c6", "bfa9cb", "ecbfbd", "ffe0bd"),
    atardecer=("5b5590", "a2648f", "e57f73", "ffc07a"),
    noche=("10142f", "1a2145", "262f5c", "364273"),
)
NUBE = dict(
    dia=("ffffff", "d6e4ee"),
    amanecer=("ffe9dc", "e2b9c0"),
    atardecer=("ffc9a0", "c77c86"),
    noche=("4a5488", "353e6c"),
)
PASO = dict(
    amanecer=((0.96, 0.86, 0.92), (8, 2, 6)),
    atardecer=((0.9, 0.67, 0.64), (8, 3, 14)),
    noche=((0.25, 0.3, 0.47), (5, 7, 20)),
)
LUZ = dict(dia=None, amanecer="ffe2a0", atardecer="ffd98c", noche="ffcf73")


def pasar_a(img, momento):
    if momento == "dia":
        return img
    k, s = PASO[momento]
    a = np.array(img).astype(float)
    a[..., :3] = np.clip(a[..., :3] * k + s, 0, 255)
    return Image.fromarray(a.astype("uint8"), "RGBA")


def cielo(momento, horizonte=48, colores=None, sol=(150, 18), nubes=((84, 14, 30), (150, 21, 24), (26, 25, 20), (206, 12, 26))):
    s = Lienzo(W, H)
    g = (colores or {}).get(momento, CIELO[momento])
    n = len(g)
    for y in range(H):
        for x in range(W):
            t = min(0.999, y / horizonte) * (n - 1)
            k = int(t)
            fr = max(0, min(1, (t - k - 0.5) * 2.4 + 0.5))
            s.punto(x, y, g[min(n - 1, k + (1 if fr > trama(x, y) else 0))])
    if momento == "noche":
        r = random.Random(3)
        for _ in range(95):
            s.punto(r.randrange(W), r.randrange(horizonte - 10), r.choice(["c8d2f4", "8792c4"]))
        for x, y in ((58, 13), (108, 19), (150, 11), (124, 8), (201, 20)):
            s.estrella(x, y, "8792c4", "ffffff")
    x, y = sol
    if momento != "dia":
        x, y, r, c, halo = dict(
            amanecer=(x - 22, horizonte - 13, 5, "fff1c8", "fff1c8"),
            atardecer=(x - 18, horizonte - 13, 6, "fff0b0", "ffd890"),
            noche=(x, y - 3, 4, "fbf3d2", "7f88b8"),
        )[momento]
        for j in range(-r - 5, r + 6):
            for i in range(-r - 5, r + 6):
                d = math.hypot(i, j)
                if r < d < r + 5 and trama(x + i, y + j) < 0.5 * (1 - (d - r) / 5):
                    s.punto(x + i, y + j, halo)
        s.disco(x, y, r, c)
        if momento == "noche":
            s.punto(x + 1, y - 1, "dcd3ae")
            s.punto(x - 1, y + 1, "dcd3ae")
    b, o = NUBE[momento]
    for x, y, w in nubes:
        s.rect(x + 2, y + 3, w - 3, 1, o)
        s.rect(x, y + 1, w, 2, b)
        s.rect(x + 4, y, w - 12, 1, b)
        s.rect(x + 8, y - 1, w - 19, 1, b)
    return s


def cerros(l, y, amp, c, periodo=19, fase=0, detalle=1.5, luz=None):
    """Línea de cerros hasta abajo; `luz` pinta el filo."""
    for x in range(l.w):
        a = round(y + amp * math.sin(x / periodo + fase) + detalle * math.sin(x / (periodo / 2.7) + fase * 2))
        l.rect(x, a, 1, l.h - a, c)
        if luz:
            l.punto(x, a, luz)


def picos(l, y, puntas, c, luz, nieve=None):
    """Montañas con cara de luz y de sombra. puntas = [(x, alto, ancho)]."""
    for x, a, w in puntas:
        for j in range(a):
            m = (w / 2) * (j + 1) / a
            q = round(1.4 * math.sin(j * 1.1 + x))
            for i in range(-round(m), round(m) + 1):
                cl = luz if i < q - m * 0.05 else c
                if nieve and j < a * 0.28 + 2 * math.sin(i * 1.3 + x):
                    cl = nieve[0] if i < q else nieve[1]
                l.punto(x + i, y - a + j, cl)


def suelo(l, y, colores, motitas=(), n=0, sem=2):
    l.rect(0, y, l.w, l.h - y, colores[0])
    if len(colores) > 1:
        for yy in range(y, l.h):
            for x in range(l.w):
                if trama(x, yy) < (yy - y) / max(1, l.h - y) * 0.9:
                    l.punto(x, yy, colores[1])
    r = random.Random(sem)
    for _ in range(n):
        yy = r.randrange(y + 1, l.h)
        l.rect(r.randrange(l.w), yy, r.choice([1, 2, 2]), 1, r.choice(motitas))


def agua(l, y0, y1, r, sem=4, n=90):
    """Mar, río o canal: r = (hondo, base, claro, brillo)."""
    for y in range(y0, y1):
        t = (y - y0) / max(1, y1 - y0)
        for x in range(l.w):
            l.punto(x, y, r[0] if trama(x, y) < t * 0.8 else r[1])
    q = random.Random(sem)
    for _ in range(n):
        y = q.randrange(y0, y1)
        l.rect(q.randrange(l.w), y, q.choice([2, 3, 4, 5]), 1, q.choice([r[2], r[2], r[3]]))


def copa(l, cx, cy, R, r, sem=1, tronco=None, base=None, ancho=1.1):
    """Árbol redondo. r = 4 tonos de sombra a luz."""
    if tronco:
        w = max(1, R // 3)
        for y in range(cy, base):
            for i in range(w):
                l.punto(cx - w // 2 + i, y, tronco[1] if i == 0 else tronco[0])
    q = random.Random(sem)
    for y in range(-R, R + 1):
        for x in range(-R - 2, R + 3):
            d = (x * x / (ancho * ancho) + y * y * 1.15) / (R * R)
            if d <= 1 + q.uniform(-0.3, 0.15):
                v = (y + R) / (2 * R) + (trama(cx + x, cy + y) - 0.5) * 0.5 + q.uniform(-0.14, 0.14) + (0.1 if x > R * 0.3 else 0)
                l.punto(cx + x, cy + y, r[3] if v < 0.13 else r[2] if v < 0.42 else r[1] if v < 0.75 else r[0])


def pino(l, x, base, alto, r, tronco="5a4634"):
    """Pino por pisos. r = (sombra, base, luz)."""
    l.rect(x, base - 2, 1, 2, tronco)
    n = max(2, alto // 5)
    for k in range(n):
        y0 = base - 2 - alto + k * (alto // n)
        h = alto // n + 2
        for j in range(h):
            w = round((j + 1) * (0.55 + k * 0.16)) + (1 if k else 0)
            for i in range(-w, w + 1):
                l.punto(x + i, y0 + j, r[2] if i < -w * 0.3 and j < h - 1 else r[0] if i > w * 0.4 or j == h - 1 else r[1])


def palmera(l, x, base, alto, r, tronco=("7a5a3c", "a5825a"), inclina=4, sem=1, coco=None):
    """Palmera. r = 3 tonos de sombra a luz."""
    pts = []
    for j in range(alto):
        t = j / alto
        q = round(x + inclina * t * t)
        l.punto(q, base - j, tronco[1])
        l.punto(q + 1, base - j, tronco[0])
        if j % 3 == 0:
            l.punto(q, base - j, tronco[0])
        pts.append(q)
    cx, cy = pts[-1], base - alto
    R = max(5, alto // 3)
    for k, (a, b) in enumerate(((-1, -0.35), (1, -0.35), (-0.95, 0.35), (0.95, 0.35), (-0.45, -0.75), (0.45, -0.75), (-0.5, 0.75), (0.55, 0.7))):
        for t in range(R + 1):
            u = t / R
            px, py = cx + a * t, cy + b * t * 0.7 + 2.6 * u * u * (1 if b < 0.5 else 0.4)
            c = r[2] if b < 0 and k % 2 == 0 else r[1] if b < 0.5 else r[0]
            l.punto(round(px), round(py), c)
            if 0 < t < R:
                l.punto(round(px), round(py) + 1, r[0] if k % 2 else r[1])
                if t % 2:
                    l.punto(round(px), round(py) + 2, r[0])
    if coco:
        for a, b in ((-1, 1), (1, 1), (0, 2)):
            l.punto(cx + a, cy + b, coco)


def casa(l, x, y, w, base, pared, tejado, luces, sem=1, vidrio="5c6f7a", alero=1, ventanas=True, puerta=None, forma="plano", pv=(5, 6)):
    """Casa con ventanas que se encienden. pared = (base, sombra); tejado = (base, sombra, luz)."""
    r = random.Random(sem)
    l.rect(x, y, w, base - y, pared[0])
    l.rect(x + w - 2, y, 2, base - y, pared[1])
    if forma == "plano":
        l.rect(x - alero, y - 1, w + alero * 2, 1, tejado[1])
        l.rect(x - alero + 1, y - 2, w + alero * 2 - 2, 1, tejado[0])
        l.rect(x, y - 3, w, 1, tejado[2])
    else:  # a dos aguas, de frente
        alto = w // 2 + 1 if forma == "aguja" else w // 3 + 1
        for j in range(alto + 1):
            a = round((w / 2 + alero) * (j + 1) / (alto + 1))
            cx = x + w // 2
            l.rect(cx - a, y - alto + j, a * 2 + 1, 1, tejado[0])
            l.punto(cx - a, y - alto + j, tejado[2])
            l.punto(cx + a, y - alto + j, tejado[1])
            if j > 1 and forma == "frente":
                l.rect(cx - a + 2, y - alto + j, max(0, a * 2 - 3), 1, pared[0])
        l.rect(x - alero, y, w + alero * 2, 1, tejado[1])
    if not ventanas:
        return
    dx, dy = pv
    n = (w - 2) // dx
    o = (w - (n * dx - (dx - 2))) // 2
    for yy in range(y + 3, base - 6, dy):
        for i in range(n):
            xx = x + o + i * dx
            l.rect(xx, yy, 2, 3, vidrio)
            l.rect(xx, yy + 3, 2, 1, pared[1])
            luces.append((xx, yy, 2, 3, r.random()))
    if puerta:
        l.rect(x + w // 2 - 1, base - 5, 3, 5, puerta)


def encender(l, luces, momento):
    c = LUZ[momento]
    if not c:
        return
    tope = dict(noche=0.75, atardecer=0.5, amanecer=0.35)[momento]
    for x, y, w, h, p in luces:
        if p < tope:
            l.rect(x, y, w, h, c)


def farol_calle(l, x, base, alto, luces, metal="38403f", vidrio="efe8d2"):
    l.rect(x, base - alto, 1, alto, metal)
    l.rect(x - 1, base - 1, 3, 1, metal)
    l.rect(x - 1, base - alto - 3, 3, 4, vidrio)
    l.rect(x - 2, base - alto - 4, 5, 1, metal)
    l.rect(x - 1, base - alto - 5, 3, 1, metal)
    luces.append((x - 1, base - alto - 3, 3, 4, 0))


def velero(l, x, y, casco, vela, mastil="6a5140"):
    l.rect(x, y, 11, 1, casco)
    l.rect(x + 1, y + 1, 9, 1, casco)
    l.rect(x + 5, y - 9, 1, 9, mastil)
    for j in range(8):
        l.rect(x + 6, y - 9 + j, (j + 2) // 2, 1, vela[0])
        l.rect(x + 5 - (j + 1) // 3 - 1, y - 8 + j, (j + 1) // 3 + 1, 1, vela[1])


def arbusto(l, x, y, w, r, sem=1, flor=None):
    q = random.Random(sem)
    for i in range(w):
        a = 2 + round(2.4 * math.sin(math.pi * (i + 0.5) / w) + q.random())
        for j in range(a):
            l.punto(x + i, y - j, r[2] if j > a - 2 else r[1] if j else r[0])
        if flor and q.random() < 0.35:
            l.punto(x + i, y - q.randint(1, a), flor)


def cerca_madera(l, x0, x1, y, c):
    """Cerca de estacas. c = (sombra, base, luz)."""
    l.rect(x0, y - 5, x1 - x0, 1, c[1])
    l.rect(x0, y - 2, x1 - x0, 1, c[1])
    for x in range(x0, x1, 4):
        l.rect(x, y - 7, 2, 7, c[1])
        l.rect(x, y - 7, 1, 7, c[2])
        l.punto(x + 1, y - 1, c[0])
