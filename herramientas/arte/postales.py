"""Las postales de Longjing, West Lake y Lingyin: assets/lugares/lugar_<id>.png, de 160x120.

    python3 herramientas/arte/postales.py [longjing] [westlake] [lingyin]
"""

import math
import random
import sys

from formas import Lienzo, elipse, letras, poli, trama

W, H = 160, 120
CIELO = ("8fc4d6", "a9d6dc", "c9e6de", "f0ecd2")


def cielo(l, alto, rampa=CIELO):
    for y in range(alto):
        for x in range(W):
            v = y / alto * (len(rampa) - 1) + trama(x, y) * 0.5
            l.punto(x, y, rampa[max(0, min(len(rampa) - 1, int(v)))])


def nube(l, x, y, w, luz="fdf8ea", sombra="dfe9e2"):
    for dx, dy, r in ((0.2, 0, 0.13), (0.42, -0.08, 0.2), (0.68, -0.01, 0.15), (0.86, 0.03, 0.08)):
        l.disco(x + w * dx, y + w * dy, w * r, luz)
    l.rect(x, y + int(w * 0.04), w, max(2, int(w * 0.09)), luz)
    l.rect(x + 3, y + int(w * 0.04) + max(2, int(w * 0.09)) - 1, w - 7, 1, sombra)


def loma(l, alto, c, luz=None, hasta=H):
    """Una montaña lejana: alto(x) da su filo. La luz va pegada al filo, con trama."""
    for x in range(W):
        y0 = int(alto(x))
        for y in range(y0, hasta):
            l.punto(x, y, luz if luz and trama(x, y) > (y - y0) / 9 else c)


def follaje(l, cx, cy, rx, ry, rampa, sem, n=None):
    """Una copa hecha de motas: abajo oscuras y arriba a la izquierda claras."""
    r = random.Random(sem)
    n = n or int(rx * ry / 3.2)
    puntos = []
    for _ in range(n):
        a, d = r.random() * math.tau, math.sqrt(r.random())
        puntos.append((math.cos(a) * d, math.sin(a) * d))
    for k, c in enumerate(rampa):
        # Cada tono más claro cubre menos y se corre hacia la luz.
        f = 1 - 0.23 * k
        for a, b in puntos:
            x, y = cx + a * rx * f - k * rx * 0.13, cy + b * ry * f - k * ry * 0.17
            t = 2 if k < 2 else 1
            l.rect(round(x) - 1, round(y), t + 1, t, c)


# ---------------------------------------------------------------- Longjing: el pozo del dragón entre el té

TE = ("2f5a3c", "4a7d43", "6ea34e", "9cc65f", "c6de7e")


def surcos(l, borde, fondo, paso, curva, tonos, crece=0.0):
    """Terrazas de té: hileras redondas de arbustos que siguen la forma de la loma."""
    osc, som, medio, luz, brillo = tonos
    for x in range(W):
        y0 = borde(x)
        for y in range(int(y0), fondo):
            d = y - y0 + 12 + curva(x)
            # Las hileras se abren al acercarse.
            z = math.log1p(max(0, d) * crece) / crece if crece else d
            f = (z / paso) % 1
            bulto = 0.12 * math.sin(x * 1.35 + int(z / paso) * 2.1)
            f = (f + bulto) % 1
            c = osc if f < 0.2 else brillo if f < 0.32 and (x + int(z / paso)) % 3 else luz if f < 0.52 else medio if f < 0.8 else som
            l.punto(x, y, c)


def casa(l, x, y, w, h, techo=7, puerta=None, faroles=False):
    """Casa blanca de Jiangnan con techo de teja gris. (x, y) es la esquina de arriba de la pared."""
    l.rect(x, y, w, h, "f3ecd9")
    l.rect(x, y, w, 2, "c9bfae")
    l.rect(x + w - 3, y + 2, 3, h - 2, "ddd2bd")
    l.rect(x, y + h - 2, w, 2, "a9a093")
    for j in range(techo):
        a = 3 - j * 3 // techo
        # El techo es más ancho abajo y su punta se levanta.
        ini, fin = x - 4 + (techo - 1 - j), x + w + 4 - (techo - 1 - j)
        for i in range(ini, fin):
            l.punto(i, y - techo + j, "4d5058" if (i + j // 3) % 3 == 0 else "6e727a" if a > 1 else "5f636b")
    l.rect(x - 5, y - 1, w + 10, 1, "3a3b43")
    l.rect(x + techo - 5, y - techo - 1, w - 2 * techo + 10, 1, "3a3b43")
    for i in (x + techo - 6, x + w - techo + 5):
        l.punto(i, y - techo - 2, "3a3b43")
    l.punto(x - 6, y - 2, "3a3b43")
    l.punto(x + w + 5, y - 2, "3a3b43")
    if puerta is not None:
        l.rect(x + puerta, y + h - 11, 8, 11, "6b4430")
        l.rect(x + puerta + 1, y + h - 10, 3, 10, "8d5c3c")
        l.rect(x + puerta + 5, y + h - 10, 2, 10, "8d5c3c")
    if faroles:
        for i in (x + puerta - 4, x + puerta + 10):
            l.rect(i, y + 2, 1, 2, "5b3727")
            l.rect(i - 1, y + 4, 3, 4, "c8433a")
            l.punto(i - 1, y + 5, "ee7a58")


def ventana(l, x, y):
    l.rect(x, y, 7, 6, "6b4430")
    l.rect(x + 1, y + 1, 5, 4, "a8c9bd")
    l.rect(x + 3, y, 1, 6, "6b4430")
    l.rect(x, y + 3, 7, 1, "6b4430")


def longjing():
    l = Lienzo(W, H)
    cielo(l, 50)
    nube(l, 14, 14, 34)
    nube(l, 104, 9, 40)
    nube(l, 70, 24, 20)
    loma(l, lambda x: 27 + 8 * math.sin(x / 21 + 1.2) + 3 * math.sin(x / 8), "8fb8a4", "a8cbb0")
    loma(l, lambda x: 36 + 8 * math.sin(x / 26 + 3.6) + 2 * math.sin(x / 7 + 1), "6b9c7e", "86b18a")
    # Bosque detrás del pueblo
    for i in range(22):
        follaje(l, i * 8, 46 + 4 * math.sin(i * 1.7), 6, 6, ("396a4c", "4c8255", "6b9f5f"), i, 16)
    # Loma de té a la izquierda y a la derecha, con el pueblo en medio
    surcos(l, lambda x: 36 + (x / 9.5) ** 2 * 0.42 if x < 80 else 200, 82, 5, lambda x: -x * 0.05, TE)
    casa(l, 112, 48, 34, 15, 8, None)
    ventana(l, 119, 53)
    ventana(l, 133, 53)
    casa(l, 74, 55, 40, 20, 9, 16, True)
    ventana(l, 78, 61)
    ventana(l, 103, 61)
    casa(l, 128, 60, 40, 17, 9, None)
    ventana(l, 136, 65)
    ventana(l, 150, 65)
    follaje(l, 121, 66, 8, 9, ("33613f", "4a8048", "74a651", "a5c863"), 5, 60)
    follaje(l, 66, 68, 8, 8, ("33613f", "4a8048", "74a651", "a5c863"), 6, 60)
    # Té en primer plano
    surcos(l, lambda x: 76 + 3 * math.sin(x / 24 + 0.6), H, 7, lambda x: 7 * math.sin(x / 24 + 0.6) + abs(x - 92) * 0.11, TE, 0.012)
    # Camino de piedra hasta la puerta
    r = random.Random(4)
    for y in range(75, H):
        k = (y - 75) / 45
        cx = 94 + 7 * math.sin(k * 3.4) - 5 * k
        an = 4 + 13 * k
        for x in range(int(cx - an), int(cx + an)):
            b = abs(x - cx) / an
            l.punto(x, y, "a68e6c" if b > 0.86 else "d9c8a2" if trama(x, y) > 0.2 else "cbb790")
    for _ in range(26):
        k = r.random()
        y, cx, an = 77 + int(k * 41), 94 + 7 * math.sin(k * 3.4) - 5 * k, 3 + 11 * k
        t = 2 + int(k * 4)
        x = int(cx + r.uniform(-an, an - t))
        l.rect(x, y, t, 1 + int(k * 2), "efe2c1")
        l.rect(x, y + 1 + int(k * 2), t, 1, "b39c78")
    # Cosechadora con sombrero de paja
    x, y = 41, 72
    l.rect(x - 4, y + 5, 9, 9, "3f6f94")
    l.rect(x - 4, y + 5, 3, 9, "5b8fb0")
    l.rect(x - 2, y + 2, 5, 4, "e9bf98")
    for j, a in enumerate((1, 3, 5, 7)):
        l.rect(x - a, y - 2 + j, a * 2 + 1, 1, ("f3dc9a", "e6c678", "d8b05c", "a87a3a")[j])
    l.rect(x + 5, y + 7, 8, 6, "a8733c")
    l.rect(x + 5, y + 9, 8, 1, "cf9a56")
    l.rect(x + 5, y + 6, 8, 2, "7fb14f")
    l.rect(x + 4, y + 8, 2, 2, "e9bf98")
    surcos(l, lambda x: 85 if 30 <= x <= 58 else 200, 91, 7, lambda x: 0, TE)
    # El pozo del dragón, que le da nombre al lugar
    cx, cy = 136, 100
    elipse(l, cx, cy + 9, 20, 7, ("6f6a60", "857f72", "857f72"), suave=0)
    l.rect(cx - 17, cy - 3, 34, 13, "9c968a")
    for j in range(13):
        for x in range(cx - 17, cx + 17):
            b = (x - cx + 17) / 34
            junta = j % 5 == 4 or (x + (j // 5) * 4) % 9 == 0
            l.punto(x, cy - 3 + j, "7a7468" if junta else "c9c3b2" if b < 0.35 else "b0a99a" if b < 0.7 else "958e80")
    elipse(l, cx, cy - 3, 18, 6, ("6b655b", "ddd7c5", "ddd7c5"), suave=0)
    elipse(l, cx, cy - 3, 13, 4, ("6b655b", "2c4a4c", "3b6a68"), suave=0)
    l.rect(cx - 6, cy - 3, 6, 1, "8fc4bd")
    for px in (cx - 18, cx + 15):
        l.rect(px, cy - 26, 4, 31, "7a4a30")
        l.rect(px, cy - 26, 1, 31, "a46a42")
    l.rect(cx - 21, cy - 27, 43, 3, "8d5836")
    l.rect(cx - 21, cy - 27, 43, 1, "b97d4e")
    l.rect(cx, cy - 24, 1, 9, "d8c08c")
    l.rect(cx - 4, cy - 15, 9, 8, "a46a42")
    l.rect(cx - 4, cy - 15, 3, 8, "c68a58")
    l.rect(cx - 4, cy - 13, 9, 1, "5b3727")
    l.rect(cx - 4, cy - 9, 9, 1, "5b3727")
    l.rect(cx - 3, cy - 16, 7, 1, "8fc4bd")
    # Cesto de hojas recién cortadas
    for j in range(11):
        a = 11 - j // 4
        for x in range(12 - a, 12 + a):
            l.punto(x + 4, 104 + j, ("8a5a2c", "c28c48", "dcae68")[(x // 2 + j // 2) % 2 + (x < 10)] if j else "e8c17c")
    follaje(l, 16, 101, 10, 4, ("3f7341", "5f9a4a", "93c25a", "cde386"), 9, 50)
    follaje(l, 156, 118, 12, 6, ("2f5a3c", "4a7d43", "7fb14f", "b5d56b"), 12, 50)
    return l


# ---------------------------------------------------------------- West Lake: el pabellón y el puente


def techo_curvo(l, cx, y, media, alto, cima):
    """Techo de pagoda con las puntas hacia arriba. `media` es la mitad de su ancho y `cima` la de su remate."""
    for x in range(-media, media + 1):
        a = abs(x) / media
        sube = round(max(0, a - 0.62) ** 1.6 * 24)
        ini = y + (0 if abs(x) <= cima else round(alto * ((abs(x) - cima) / (media - cima)) ** 0.62)) - sube
        fin = y + alto - sube
        for j in range(ini, fin + 1):
            fila = (abs(x) + (j - y) // 2) % 4 == 0
            c = "3f4a5c" if fila else "7d8ea0" if x < -media * 0.15 and j < y + alto * 0.7 else "5f7086"
            l.punto(cx + x, j, c)
        l.punto(cx + x, fin + 1, "2f3646")
        l.punto(cx + x, fin + 2, "c9804a" if a < 0.86 else "2f3646")
    for s in (-1, 1):
        l.punto(cx + s * (media + 1), y + alto - 6, "2f3646")
        l.punto(cx + s * (media + 1), y + alto - 7, "2f3646")


def sauce(l, x0, largos, sem, tonos=("4a7f4c", "6ea653", "9fc862")):
    r = random.Random(sem)
    for i, largo in enumerate(largos):
        x, fase = x0 + i * 4, r.random() * 6
        for y in range(largo):
            px = x + round(1.6 * math.sin(y / 11 + fase))
            l.punto(px, y, tonos[0])
            if y % 3 == i % 3:
                l.rect(px - 2, y, 2, 1, tonos[1 + (i + y) % 2])
                l.rect(px + 1, y + 1, 2, 1, tonos[1 + (i + y // 3) % 2])


def loto(l, cx, cy, rx, ry, flor=False):
    elipse(l, cx, cy, rx, ry, ("2f6b4a", "4b8f58", "62a862", "8cc673"), suave=0.2)
    l.rect(round(cx), round(cy), max(1, round(rx * 0.7)), 1, "2f6b4a")
    if flor:
        x, y = round(cx), round(cy - 6)
        for dx, dy, c in ((-4, 1, "e48aa0"), (4, 1, "d8728c"), (-2, -1, "f4afbd"), (2, -1, "e48aa0"), (0, -2, "fad3d8"), (0, 1, "f4afbd")):
            l.rect(x + dx - 1, y + dy, 3, 4, c)
        l.rect(x, y + 1, 2, 2, "f3cf6a")


def westlake():
    l = Lienzo(W, H)
    cielo(l, 60, ("93c9dc", "aedbe0", "cfeae0", "f6eccf"))
    nube(l, 4, 22, 40)
    nube(l, 120, 13, 34)
    loma(l, lambda x: 40 + 7 * math.sin(x / 24 + 2.4) + 2 * math.sin(x / 9), "9cbfb8", "b3d0c2", 61)
    loma(l, lambda x: 48 + 5 * math.sin(x / 19 + 0.4) + 2 * math.sin(x / 6), "76a596", "8fb9a0", 61)
    # La pagoda Leifeng en su loma
    cx = 31
    l.rect(cx, 23, 1, 5, "a8733c")
    for k in range(5):
        a, y = 4 + k, 28 + k * 5
        l.rect(cx - a + 1, y + 2, a * 2 - 1, 3, "d99a62")
        l.rect(cx - a + 1, y + 2, 2, 3, "eebd84")
        for x in range(cx - a + 3, cx + a - 1, 3):
            l.punto(x, y + 3, "8d4f3c")
        l.rect(cx - a, y + 1, a * 2 + 1, 1, "7d5146")
        l.rect(cx - a - 1, y, 1, 1, "7d5146")
        l.rect(cx + a + 1, y, 1, 1, "7d5146")
    for i in range(27):
        follaje(l, i * 6.4, 57 + 1.5 * math.sin(i * 2.3), 5, 5 + i % 3, ("3f7355", "578f5c", "83b566"), 40 + i, 14)
    # Agua
    for y in range(61, H):
        for x in range(W):
            k = (y - 61) / (H - 61)
            onda = math.sin(x / (5 + 9 * k) + y * 1.9 + 2 * math.sin(y * 0.7))
            c = "63b0ab" if k + (trama(x, y) - 0.5) * 0.35 < 0.42 else "4d9ba0"
            if y < 68 and onda > -0.5:
                c = "578f78" if y % 2 else "63b0ab"
            elif onda > 0.955:
                c = "a5dbcb"
            elif onda < -0.96:
                c = "3c858f"
            l.punto(x, y, c)
    l.rect(0, 61, W, 1, "3b6c58")
    # Reflejo del pabellón
    for y in range(86, 113):
        for x in range(76, 142):
            d = abs(x - 109 + 1.5 * math.sin(y * 1.3))
            if y % 3 and d < 33 - (y - 86) * 0.55 and trama(x, y) > 0.3:
                l.punto(x, y, "3f7f86" if d > 5 else "4a8a8c")
    # Pabellón
    cx = 109
    l.rect(cx - 26, 82, 53, 6, "b8ad9c")
    l.rect(cx - 26, 82, 53, 1, "e6dcc6")
    l.rect(cx - 26, 87, 53, 1, "7f776c")
    for x in range(cx - 22, cx + 24, 8):
        l.rect(x, 83, 1, 4, "958c7e")
    l.rect(cx - 20, 58, 41, 24, "86b7a4")
    for x in range(cx - 20, cx + 21):
        for y in range(58, 62):
            l.punto(x, y, "578f5c")
        for y in range(62, 74):
            l.punto(x, y, "7dc0b6" if (y + x // 5) % 4 else "a5dbcb")
    for x in (cx - 22, cx - 9, cx + 7, cx + 20):
        l.rect(x, 57, 3, 26, "a8433a")
        l.rect(x, 57, 1, 26, "d06a4c")
    l.rect(cx - 21, 73, 42, 1, "d06a4c")
    l.rect(cx - 21, 78, 42, 1, "a8433a")
    for x in range(cx - 18, cx + 20, 3):
        l.rect(x, 74, 1, 8, "a8433a")
    l.rect(cx - 21, 57, 43, 3, "7d3a36")
    for x in range(cx - 19, cx + 20, 4):
        l.rect(x, 58, 2, 1, "e0a85c")
    techo_curvo(l, cx, 42, 32, 12, 13)
    l.rect(cx - 13, 34, 27, 8, "a8433a")
    l.rect(cx - 13, 34, 27, 1, "7d3a36")
    for x in range(cx - 11, cx + 12, 6):
        l.rect(x, 36, 4, 4, "f0cf86")
        l.rect(x + 1, 36, 1, 4, "7d3a36")
    techo_curvo(l, cx, 19, 24, 12, 2)
    l.rect(cx - 1, 13, 3, 6, "d9a04e")
    l.rect(cx - 2, 15, 5, 2, "d9a04e")
    l.rect(cx - 1, 13, 1, 5, "f6d68c")
    l.rect(cx, 11, 1, 2, "8a5a2c")
    for s in (-1, 1):
        l.rect(cx + s * 29, 55, 1, 2, "5b3727")
        l.rect(cx + s * 29 - 1, 57, 3, 4, "d8493f")
        l.punto(cx + s * 29 - 1, 58, "f58c64")
    # Puente en zigzag, de piedra
    tramos = [((-6, 112), (34, 104), 7), ((34, 104), (52, 92), 6), ((52, 92), (84, 86), 5)]
    for (x0, y0), (x1, y1), an in tramos:
        poli(l, [(x0, y0), (x1, y1), (x1, y1 + an), (x0, y0 + an)], "a89e90")
        poli(l, [(x0, y0 - 2), (x1, y1 - 2), (x1, y1 + 2), (x0, y0 + 2)], "e2d8c4")
        l.linea([(x0, y0 + an), (x1, y1 + an)], "6f685f")
        n = max(2, (x1 - x0) // 8)
        for k in range(n + 1):
            x, y = x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n
            l.rect(round(x), round(y) + an, 2, 6, "7f776c")
            l.rect(round(x), round(y) - 10, 2, 9, "8b8277")
            l.rect(round(x), round(y) - 11, 2, 2, "d9cfbb")
        for d, c in ((-9, "d9cfbb"), (-8, "8b8277"), (-5, "a89e90")):
            l.linea([(x0, y0 + d), (x1, y1 + d)], c)
    for cx, cy, rx, ry, f in ((92, 112, 11, 4, True), (112, 117, 12, 4, False), (72, 117, 9, 3, False), (134, 108, 9, 3, False), (149, 115, 12, 4, True), (60, 109, 6, 2, False)):
        loto(l, cx, cy, rx, ry, f)
    sauce(l, 144, (30, 52, 40, 64, 46), 3)
    sauce(l, 0, (22, 14, 9), 8)
    return l


# ---------------------------------------------------------------- Lingyin: el buda que ríe, en la gruta

ROCA = ("4a4640", "6a6358", "8b8272", "aaa089", "c8bfa3")
PIEDRA = ("5c5146", "8d7f6c", "b3a48a", "d2c4a5", "ebe0c4")


def roca(l, pts, sem, rampa=ROCA):
    """Un bloque de roca: plano de luz arriba, sombra abajo a la derecha y unas grietas."""
    from PIL import Image, ImageDraw

    m = Image.new("L", (W, H))
    ImageDraw.Draw(m).polygon([(round(x), round(y)) for x, y in pts], fill=255)
    p, r = m.load(), random.Random(sem)
    x0, y0, x1, y1 = m.getbbox()
    f = [r.random() * 6 for _ in range(3)]
    for y in range(y0, y1):
        for x in range(x0, x1):
            if not p[x, y]:
                continue
            orilla = any(not (0 <= x + a < W and 0 <= y + b < H) or not p[x + a, y + b] for a, b in ((1, 0), (0, 1)))
            arriba = y == 0 or not p[x, y - 1] or not p[x, max(0, y - 2)]
            a, b = (x - x0) / (x1 - x0), (y - y0) / (y1 - y0)
            v = 0.78 - 0.34 * b - 0.3 * a + 0.16 * math.sin(x / 5 + y / 7 + f[0]) + 0.1 * math.sin(x / 3 - y / 4 + f[1])
            v += (trama(x, y) - 0.5) * 0.14
            l.punto(x, y, rampa[0] if orilla else rampa[4] if arriba else rampa[1 + max(0, min(2, int(v * 3.6)))])


def monje(l, x, y, manto, sem):
    """Un arhat tallado, sentado: cabeza, orejas y manto. (x, y) es el centro de su base."""
    osc, base, luz = manto
    elipse(l, x, y - 2, 6.5, 3.4, (PIEDRA[0], osc, base, luz), suave=0.2)
    elipse(l, x, y - 7, 5, 6, (PIEDRA[0], osc, base, luz), suave=0.2)
    l.linea([(x - 3, y - 11), (x + 2, y - 4)], osc)
    elipse(l, x, y - 15, 3.6, 4, PIEDRA, suave=0.1)
    l.rect(x - 2, y - 15, 2, 1, PIEDRA[1])
    l.rect(x + 1, y - 15, 2, 1, PIEDRA[1])
    l.rect(x - 2, y - 5, 4, 2, PIEDRA[3])


def hiedra(l, x, y, largo, sem):
    r, px = random.Random(sem), x
    for j in range(largo):
        if j % 3 == 0:
            px += r.choice((-1, 0, 0, 1))
        l.punto(px, y + j, "2f5a3c")
        if j % 2 == 0:
            s = r.choice((-1, 1))
            l.rect(px + (1 if s > 0 else -2), y + j, 2, 2, r.choice(("4a7d43", "6ea34e", "6ea34e")))
            l.punto(px + (1 if s > 0 else -2), y + j, "a5cc68")


def lingyin():
    l = Lienzo(W, H)
    l.rect(0, 0, W, H, ROCA[2])
    # Pared de roca alrededor de la gruta
    r = random.Random(11)
    for j, y in enumerate((-8, 10, 32, 54, 76)):
        for i in range(8):
            x = i * 23 - 12 + (j % 2) * 11 + r.randrange(-3, 4)
            pts = [(x + 11 + 15 * math.cos(a) * r.uniform(0.85, 1.1), y + 12 + 14 * math.sin(a) * r.uniform(0.85, 1.1)) for a in [k * math.tau / 8 for k in range(8)]]
            roca(l, pts, r.randrange(999))
    # La gruta
    borde = [(18, 92), (14, 66), (20, 42), (32, 26), (50, 16), (74, 10), (98, 13), (120, 22), (138, 38), (148, 60), (146, 92)]
    poli(l, [(x + (-3 if x < 80 else 3), y - 3) for x, y in borde], "3a3632")
    poli(l, borde, "2e2a2c")
    for y in range(12, 90):
        for x in range(14, 148):
            d = math.hypot((x - 74) / 50, (y - 58) / 42)
            if l.p[x, y][:3] == (0x2E, 0x2A, 0x2C) and d + trama(x, y) * 0.3 < 1.05:
                l.punto(x, y, "443d3b")
    # Halo tallado
    for a, c in ((27, "5c5146"), (25, "544a42"), (22, "5f5449"), (20, "4d443d")):
        elipse(l, 66, 44, a, a, (c, c), suave=0)
    # Arhats
    manto = [("7a5a50", "a87c66", "c9a084"), ("5f6a5c", "84917a", "a9b598"), ("7a6a4c", "a89468", "cbb98a")]
    for k, (x, y) in enumerate(((112, 64), (128, 72), (29, 70))):
        roca(l, [(x - 11, y), (x + 10, y - 1), (x + 12, 92), (x - 12, 92)], 50 + k)
        monje(l, x, y, manto[k % 3], k)
    # Repisa
    roca(l, [(8, 88), (40, 85), (90, 86), (154, 85), (164, 100), (150, 108), (4, 108), (-4, 98)], 21)
    monje(l, 121, 90, manto[2], 7)
    monje(l, 138, 92, manto[0], 8)
    # El buda que ríe, recostado sobre su bolsa
    M = ("54302c", "81463b", "a35c49", "bf7a5e", "d89a78")
    elipse(l, 38, 75, 15, 14, M, giro=-14)
    elipse(l, 66, 80, 35, 11, M)
    elipse(l, 47, 81, 17, 9, M, giro=-10)
    elipse(l, 87, 81, 17, 9, M, giro=8)
    elipse(l, 66, 61, 24, 20, M)
    elipse(l, 66, 64, 18.5, 17, PIEDRA)
    l.rect(65, 70, 3, 2, PIEDRA[0])
    l.punto(66, 69, PIEDRA[1])
    for s in (-1, 1):
        l.rect(66 + s * 9 - 2, 55, 4, 1, PIEDRA[1])
        l.punto(66 + s * 9, 54, "b06a52")
    elipse(l, 41, 62, 7, 12, M, giro=18)
    elipse(l, 91, 62, 7, 12, M, giro=-18)
    elipse(l, 41, 76, 6, 5, PIEDRA)
    elipse(l, 90, 76, 6, 5, PIEDRA)
    for x in (39, 41, 43, 88, 90, 92):
        l.rect(x, 77, 1, 3, PIEDRA[1])
    # Cuentas
    for k in range(13):
        a = math.pi * (0.08 + 0.84 * k / 12)
        l.rect(round(66 + 15 * math.cos(a)), round(47 + 11 * math.sin(a)), 2, 2, "8d4f3c" if k % 2 else "b06a52")
    # Cabeza
    for s in (-1, 1):
        elipse(l, 66 + s * 13.5, 41, 3.4, 7, PIEDRA, suave=0.1)
    elipse(l, 66, 37, 14, 14, PIEDRA)
    l.rect(56, 44, 3, 2, "dba487")
    l.rect(74, 44, 3, 2, "c98f74")
    for x in (57, 70):
        letras(l, x, 35, (".####.", "#....#"), PIEDRA[0])
        l.rect(x, 32, 5, 1, PIEDRA[1])
    l.rect(64, 39, 5, 2, PIEDRA[2])
    l.rect(64, 41, 5, 1, PIEDRA[1])
    letras(l, 59, 43, ("#............#", ".############.", "..##########..", "...########..."), "7a3b34")
    l.rect(61, 44, 10, 1, "f6eedb")
    l.rect(63, 46, 6, 1, "c9695c")
    l.rect(63, 49, 7, 1, PIEDRA[1])
    # Ofrendas y piedras de adelante
    for x in (56, 60, 64):
        l.rect(x, 90, 1, 8, "c8433a")
        l.punto(x, 89, "f6c46a")
    l.rect(52, 97, 17, 7, "7d6a48")
    l.rect(52, 97, 17, 1, "c9ad72")
    l.rect(52, 99, 5, 4, "a08a5c")
    l.rect(54, 104, 3, 2, "5a4a34")
    l.rect(64, 104, 3, 2, "5a4a34")
    for x, c in ((78, "e8964a"), (84, "e8964a"), (81, "f0ab5c")):
        l.disco(x, 101 if x != 81 else 97, 2.6, c)
        l.punto(x - 1, 100 if x != 81 else 96, "fbd696")
    for k, (x, y, a, b) in enumerate(((2, 112, 24, 15), (40, 117, 24, 12), (82, 117, 26, 11), (122, 116, 24, 13), (154, 110, 20, 17))):
        rr = random.Random(k + 70)
        roca(l, [(x + a * 0.6 * math.cos(q) * rr.uniform(0.85, 1.1), y + b * 0.7 * math.sin(q) * rr.uniform(0.85, 1.1)) for q in [i * math.tau / 9 for i in range(9)]], k + 5)
    for k, (x, y, n) in enumerate(((4, 0, 58), (11, 0, 34), (20, 0, 22), (28, 0, 14), (44, 0, 11), (104, 0, 9), (118, 0, 17), (130, 0, 24), (141, 0, 36), (149, 0, 50), (156, 0, 68))):
        hiedra(l, x, y, n, k)
    V = ("2f5a3c", "4a7d43", "6ea34e", "a5cc68")
    for x, y, a, b, s in ((4, 3, 16, 8, 1), (152, 4, 18, 9, 2), (0, 104, 12, 8, 3), (158, 100, 9, 9, 4), (104, 113, 9, 5, 6), (62, 118, 8, 4, 7)):
        follaje(l, x, y, a, b, V, s, int(a * b / 1.6))
    return l


if __name__ == "__main__":
    todas = {"longjing": longjing, "westlake": westlake, "lingyin": lingyin}
    for n in sys.argv[1:] or todas:
        l = todas[n]()
        l.guardar(f"lugares/lugar_{n}.png")
        print(n, len(l.img.getcolors(99999)), "colores")
