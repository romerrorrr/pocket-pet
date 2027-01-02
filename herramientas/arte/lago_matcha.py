"""Los cuatro fondos de pesca de Matcha Lake: el bosque de cipreses de Qingshan, en Hangzhou.

El agua es verde porque la cubre la lenteja de agua. El muelle queda donde lo esperan los personajes (js/pesca.js)
y el centro queda libre, que es donde cae el corcho. La luna va en (238, 27): ahí pinta el juego la luna roja.

Uso: python3 herramientas/arte/lago_matcha.py
"""

import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "cuartos"))
from lib import Lienzo, color, trama  # noqa: E402

W, H, HZ = 360, 160, 66  # HZ: dónde empieza el agua

P = {
    "amanecer": dict(
        cielo="8f9fd4 a9a8d8 c8b2d6 e6bfcb f6cfba fbdfb8", nube="fff4ea f3cfd0 dba9bf", monte=("a9a3c8", "8f9cb8"),
        fondo="5f8a86 76a08e 93b698", medio="3f6a58 5a8a62 7fab6c a9c97f", cerca="2c4c46 43704f 64935a 93ba68",
        tronco="4c3f4c 7b5f5c a8806f cda588", agua="7f9f62 93b36a aac576 c4d68a dce6a8", hondo="6a8490 92a6ae",
        brillo="fff0c8", muelle="5a3a3c 8d5c4c b07a5c d29c74", sol=(238, 38, "fff3cc", "fbd9b0"), flor="ffe2e8"),
    "dia": dict(
        cielo="4f9ade 68ade6 84c0ec a2d2f0 c2e3f2 dcf0ee", nube="ffffff dfeef6 b9d6e8", monte=("9cc4cc", "7fb0aa"),
        fondo="4f9478 68aa7c 8ac286", medio="2c6c48 43904e 6cb457 a0d268", cerca="1f4c3a 2f7043 4f9a4a 86c455",
        tronco="4a3630 7c5a46 aa8060 d4ac80", agua="6a9e3c 7fb444 96c84e b0da62 cdec84", hondo="2f7668 4a9a88",
        brillo="f4ffd0", muelle="5c3a28 8f5e3c b67e50 dca66c", sol=None, flor="ffffff"),
    "atardecer": dict(
        cielo="5b4b94 85579c b7659a dc7a88 f29a74 fbc078", nube="ffdfae f4a586 c46f86", monte=("a0668c", "84597c"),
        fondo="6c5a68 86705f a48a5e", medio="42484a 666448 8f8448 c0a852", cerca="302f3c 4b4b3c 747043 a8954a",
        tronco="3c2838 6c4244 9a6450 cc8e62", agua="5f7440 78883f 969c48 b9b258 e2cc74", hondo="5c4a5e 9a6a66",
        brillo="ffe6a0", muelle="4a2a30 7c463c a8644a d08a5c", sol=(238, 52, "fff0bc", "fcb274"), flor="ffd9c4"),
    "noche": dict(
        cielo="0d1030 12163c 181f4a 1f2a58 283764 32466e", nube="46548a 333f72 262f5c", monte=("2b3a62", "233255"),
        fondo="1f3a4c 274a54 31595a", medio="142c3a 1c3e44 2a544c 3f6e56", cerca="0e1e2c 152e36 1f4440 32604a",
        tronco="141526 232338 36344c 504a60", agua="1f4442 27534a 316452 3f775a 548c66", hondo="162f40 20405a",
        brillo="e6f2c0", muelle="241c2c 3a2c3a 54404a 70565a", sol=(238, 27, "fff8dc", "cfd6c0"), flor="c8d8e8"),
}


def ramp(s):
    return s.split()


def ruido1(x, sem, esc):
    def h(i):
        n = math.sin(i * 127.1 + sem * 311.7) * 43758.5453
        return n - math.floor(n)
    u = x / esc
    i = math.floor(u)
    a = u - i
    a = a * a * (3 - 2 * a)
    return h(i) * (1 - a) + h(i + 1) * a


def ruido2(x, y, sem, ex, ey):
    v = y / ey
    j = math.floor(v)
    b = v - j
    b = b * b * (3 - 2 * b)
    return ruido1(x, sem + j * 7.3, ex) * (1 - b) + ruido1(x, sem + (j + 1) * 7.3, ex) * b


def cielo(l, p, noche):
    C = ramp(p["cielo"])
    for y in range(HZ + 2):
        for x in range(W):
            k = y / (HZ + 2) * (len(C) - 1) + (trama(x, y) - 0.5) * 0.9
            l.punto(x, y, C[max(0, min(len(C) - 1, round(k)))])
    if noche:
        r = random.Random(8)
        for _ in range(95):
            x, y = r.randrange(W), r.randrange(44)
            l.punto(x, y, r.choice(["8c9ac8", "c8d4f0", "fffbe6"]))
        for x, y in ((150, 9), (306, 14), (196, 30)):
            l.estrella(x, y, "a8b8e0", "ffffff")
    if p["sol"]:
        x, y, c, halo = p["sol"]
        for yy in range(y - 18, y + 19):
            for xx in range(x - 18, x + 19):
                d = math.hypot(xx - x, yy - y)
                if d < 17 and 0 <= yy < HZ:
                    a, b, k = l.p[xx, yy], color(halo), 0.42 if d < 11 else 0.2
                    l.p[xx, yy] = tuple(round(a[i] + (b[i] - a[i]) * k) for i in range(3)) + (255,)
        l.disco(x, y, 6, c)
        if noche:
            for a, b in ((-2, -1), (1, 2), (2, -3), (-1, 3)):
                l.punto(x + a, y + b, halo)
    luz, base, somb = ramp(p["nube"])
    for cx, cy, bultos in ((168, 17, (3, 5, 6, 4, 5, 3)), (262, 31, (2, 4, 3, 2)), (262, 10, (3, 4, 2)), (132, 33, (2, 3, 2))):
        x = cx
        for k, b in enumerate(bultos):
            for yy in range(cy - b, cy + 1):
                for xx in range(x - b, x + b + 1):
                    if (xx - x) ** 2 + (yy - cy) ** 2 * 1.3 <= b * b + 1:
                        l.punto(xx, yy, luz if yy - (cy - b) < b * 0.62 and xx < x + b * 0.5 else base)
            l.rect(x - b + 1, cy + 1, b * 2, 1, somb if 0 < k < len(bultos) - 1 else base)
            x += b + 2


def montes(l, p):
    """Las dos cumbres del Tianmu, a lo lejos."""
    for k, (c, alto, esc, sem) in enumerate(((p["monte"][0], 30, 46, 3), (p["monte"][1], 20, 30, 9))):
        for x in range(W):
            pico = 9 * math.exp(-((x - 212) / 20) ** 2) + 8 * math.exp(-((x - 256) / 17) ** 2) if not k else 0
            y0 = HZ - int(alto * (0.45 + 0.55 * ruido1(x, sem, esc)) + pico + 1.6 * ruido1(x, sem + 2, 3))
            for y in range(y0, HZ + 1):
                niebla = (y - y0) / max(1, HZ - y0)
                l.punto(x, y, p["cielo"].split()[-1] if trama(x, y) < niebla * 0.42 - 0.1 else c)


def cipres(l, x, base, alto, ancho, R, T, sem, copa=0.74):
    """Un ciprés de pantano: tronco derecho que se abre al tocar el agua y copa en punta, con ramas caídas."""
    r = random.Random(sem)
    g = max(1, alto * 0.028)
    for i in range(int(alto * 0.94)):
        y = base - i
        pie = max(0, 1 - i / (alto * 0.13)) ** 2 * alto * 0.035
        m = g * (1 - 0.72 * i / alto) + pie
        for xx in range(round(x - m), round(x + m) + 1):
            q = (xx - x) / (m + 0.5)
            c = T[3] if q < -0.55 and m > 1.4 else T[2] if q < 0 else T[1] if q < 0.6 else T[0]
            if m > 2 and (xx * 3 + i // 5) % 7 == 0:
                c = T[1] if q < 0.2 else T[0]
            l.punto(xx, y, c)
    top, fin = base - alto, base - alto * (1 - copa)
    y = top
    while y < fin:
        t = (y - top) / (fin - top)
        env = ancho / 2 * (0.1 + 0.9 * math.sin(min(1, t * 1.16) * math.pi * 0.62)) * (1 if t < 0.84 else 1 - (t - 0.84) * 2.6)
        for s in (-1, 1):
            L = env * r.uniform(0.66, 1.12)
            if t > 0.5 and r.random() < 0.2:
                continue
            for i in range(int(L) + 1):
                u = i / max(1, L)
                yy = y + u * u * (1.6 + alto * 0.02)
                gr = (1 - u) * (1.2 + alto * 0.018) + 0.6
                for k in range(-int(gr), int(gr) + 1):
                    luz = 0.52 - s * u * 0.34 - k / (gr + 1) * 0.34 + (trama(int(x + s * i), int(yy + k)) - 0.5) * 0.5
                    l.punto(x + s * i, yy + k, R[max(0, min(len(R) - 1, int(luz * len(R))))])
        y += 1.3 + alto * 0.018 + (r.random() * 1.2 if t > 0.4 else 0)


def fila_lejana(l, p):
    """El bosque del fondo, parejo y con neblina al pie."""
    R = ramp(p["fondo"])
    r = random.Random(4)
    T = [R[0]] * 4
    x = -3
    while x < W + 4:
        alto = r.randrange(15, 25) + (5 if x < 120 or x > 296 else -3)
        cipres(l, x, HZ, alto, r.randrange(7, 11), R, T, x + 50, 0.86)
        x += r.randrange(4, 8)
    for x in range(W):
        for y in range(HZ - 4, HZ + 1):
            if trama(x, y) < 0.16 + (y - HZ + 4) * 0.1:
                l.punto(x, y, ramp(p["cielo"])[-1] if y < HZ - 1 else ramp(p["agua"])[3])


def canal(y):
    """Por dónde va el agua abierta: serpentea desde la canoa hasta el frente. Devuelve (centro, medio ancho)."""
    q = (y - HZ) / (H - HZ)
    return 214 + 52 * math.sin(q ** 0.7 * 7.2 + 2.9) * (0.9 - 0.25 * q), 10 + 42 * q


def agua(l, p):
    """Lenteja de agua: casi no refleja. Se abre por donde pasan las canoas, y ahí se ve el agua."""
    A, hondo = ramp(p["agua"]), ramp(p["hondo"])
    r = random.Random(21)
    abierta = set()
    for y in range(HZ, H):
        q = (y - HZ) / (H - HZ)
        c, m = canal(y)
        hondura = math.log(0.12 + q) * 16  # filas más juntas a lo lejos
        for x in range(W):
            u = (x - 180) / (0.45 + 0.8 * q) + 400
            n = ruido2(u, hondura, 2, 44, 2.6)
            k = 3.5 - 2.6 * q + (n - 0.5) * 2.4 + (trama(x, y) - 0.5) * 0.8
            l.punto(x, y, A[max(0, min(4, round(k)))])
            d = abs(x - c) / m + (ruido2(u, hondura, 31, 15, 0.9) - 0.5) * 0.9
            lado = ruido2(u, hondura, 23, 24, 1.3)
            if y > HZ + 7 and (d < 0.62 or (lado > 0.85 and abs(x - c) > m * 1.5)):
                abierta.add((x, y))
    for x, y in abierta:
        n = ruido2(x, y, 44, 22, 2.2) + (trama(x, y) - 0.5) * 0.35
        l.punto(x, y, hondo[0] if n < 0.58 else hondo[1])
    for x, y in abierta:  # la orilla de la lenteja: luz abajo del hueco y sombra arriba
        if (x, y + 1) not in abierta and y + 1 < H:
            l.punto(x, y + 1, A[4])
        if (x, y - 1) not in abierta:
            l.punto(x, y - 1, A[0])
    # hojitas sueltas, más grandes cerca
    for _ in range(430):
        y = HZ + 3 + int((H - HZ - 4) * r.random() ** 0.8)
        x = r.randrange(W)
        q = (y - HZ) / (H - HZ)
        l.rect(x, y, 1 if q < 0.35 else 2, 1, r.choice([A[4], A[3], A[1], A[0]]) if (x, y) not in abierta else r.choice([A[3], A[2]]))
    for _ in range(46):  # brillos largos, como en los otros dos lugares
        x, y = r.choice(sorted(abierta))
        if all((x + i, y) in abierta for i in range(7)):
            l.rect(x, y, r.randrange(3, 7), 1, p["brillo"] if r.random() < 0.55 else A[4])
    if p["sol"]:
        x = p["sol"][0]
        for y in range(HZ + 2, 126):
            a = 3 + (y - HZ) * 0.12
            for i in range(-int(a), int(a) + 1):
                if y % 2 == 0 and (i + y * 3) % 7 < 4 and trama(x + i, y) < 0.8 - abs(i) / a * 0.5:
                    l.punto(x + i, y, p["brillo"])


def reflejo(l, x, base, alto, p, m=2, copa=0):
    """El árbol en el agua: franjas cortas, más abiertas mientras más lejos del tronco."""
    A, hondo = ramp(p["agua"]), ramp(p["hondo"])
    osc = {color(c)[:3]: color(A[max(0, i - 1)]) for i, c in enumerate(A)}
    for i in range(int(alto)):
        u = i / alto
        w = m + (copa * max(0, math.sin((u - 0.25) / 0.75 * math.pi)) if u > 0.25 else 0)
        if i % 3 == 2:
            w *= 0.55
        c = x + math.sin(i * 1.3) * (0.4 + u)
        for xx in range(round(c - w), round(c + w) + 1):
            if 0 <= xx < W and base + i < H:
                v = l.p[xx, base + i][:3]
                if abs(xx - c) < m and u < 0.5 and trama(xx, base + i) < 0.9 - u:
                    l.punto(xx, base + i, hondo[0])
                else:
                    l.p[xx, base + i] = osc.get(v, color(hondo[0]))
    for k in range(-m - 3, m + 4):
        l.punto(x + k, base + (1 if abs(k) < m + 1 else 0), A[4] if k < 0 else A[3])


def garza(l, x, y, p, noche):
    B = ("6f86a8", "a8bcd4") if noche else ("d4dce4", "ffffff")
    l.linea([(x + 1, y), (x + 1, y + 5)], "3c3038")
    l.linea([(x + 3, y), (x + 3, y + 5)], "3c3038")
    l.rect(x, y - 3, 6, 3, B[1])
    l.rect(x + 2, y - 1, 5, 1, B[0])
    l.rect(x - 1, y - 7, 2, 5, B[1])
    l.rect(x - 2, y - 9, 3, 2, B[1])
    l.rect(x - 5, y - 8, 3, 1, "e8a83c")


def canoa(l, x, y, p, noche):
    c = ("d8643c", "a84430", "f0905c") if not noche else ("6c3c44", "4a2a38", "8c5450")
    l.rect(x, y, 27, 3, c[0])
    l.rect(x + 2, y + 3, 23, 1, c[1])
    l.rect(x - 2, y - 1, 4, 2, c[0])
    l.rect(x + 25, y - 1, 4, 2, c[0])
    l.rect(x, y, 27, 1, c[2])
    for dx, t in ((8, "f6f0dc" if not noche else "8c94b0"), (17, "4f86b8" if not noche else "3c5484")):
        l.rect(x + dx, y - 5, 4, 5, t)
        l.rect(x + dx, y - 8, 4, 3, "f0c8a0" if not noche else "8a7484")
        l.rect(x + dx, y - 9, 4, 2, "3c2a30")
    l.rect(x + 16, y - 9, 6, 1, "e8c870" if not noche else "84745c")
    l.linea([(x + 2, y + 4), (x + 12, y - 6)], "7c5238" if not noche else "3c3040")
    l.rect(x, y + 3, 3, 2, "7c5238" if not noche else "3c3040")
    for i in range(-2, 30):
        if trama(x + i, y + 4) < 0.7:
            l.punto(x + i, y + 4, ramp(p["hondo"])[0])


def muelle(l, p, noche):
    """Mismo sitio y mismas medidas que los otros dos lugares: los personajes se paran en y = 124."""
    M = ramp(p["muelle"])
    for x in (9, 53, 101):
        l.rect(x, 131, 4, H - 131, M[1])
        l.rect(x, 131, 1, H - 131, M[2])
        l.rect(x + 3, 131, 1, H - 131, M[0])
        for k in range(-2, 6):
            l.punto(x + k, 150 + (k % 2), ramp(p["agua"])[4])
            l.punto(x + k, 151, ramp(p["agua"])[2])
    l.rect(0, 122, 119, 7, M[2])
    l.rect(0, 122, 119, 1, M[3])
    l.rect(0, 129, 119, 2, M[0])
    for x in range(0, 119, 10):
        l.rect(x, 122, 1, 7, M[0])
        for k in range(3):
            l.rect(x + 2 + (x * 3 + k * 4) % 5, 124 + k * 2, 3, 1, M[1])
    l.rect(118, 122, 1, 9, M[0])
    # farol de papel verde, al final del muelle
    l.rect(114, 101, 2, 21, M[0])
    l.rect(108, 101, 8, 1, M[0])
    F = ("b6d86a", "e6f6a8", "7ba648") if noche else ("a8c860", "d4e894", "78983e")
    if noche:
        for yy in range(94, 119):
            for xx in range(97, 122):
                d = math.hypot(xx - 109, yy - 107)
                if 4 < d < 12 and trama(xx, yy) < 0.32 - d * 0.018:
                    l.punto(xx, yy, "7ba35c")
    l.rect(107, 103, 5, 8, F[0])
    l.rect(106, 104, 7, 6, F[0])
    l.rect(107, 104, 2, 6, F[1])
    l.rect(112, 104, 1, 6, F[2])
    l.rect(107, 102, 5, 1, "3c2a30")
    l.rect(107, 111, 5, 1, "3c2a30")
    l.rect(109, 112, 1, 2, "c8503c")


def dibujar(momento):
    p, noche = P[momento], momento == "noche"
    l = Lienzo(W, H)
    cielo(l, p, noche)
    montes(l, p)
    fila_lejana(l, p)
    agua(l, p)
    M, C, T = ramp(p["medio"]), ramp(p["cerca"]), ramp(p["tronco"])
    medios = [(8, 75, 56, 17), (30, 72, 46, 14), (47, 78, 64, 19), (70, 73, 48, 14), (90, 76, 55, 17), (112, 72, 42, 13), (130, 75, 47, 14),
              (284, 73, 44, 13), (302, 77, 58, 18), (322, 73, 50, 15), (338, 79, 66, 20), (356, 75, 55, 17)]
    for x, b, a, w in sorted(medios, key=lambda q: q[1]):
        reflejo(l, x, b + 1, a * 0.36, p, 1, w * 0.42)
        cipres(l, x, b, a, w, M, T, x * 7 + 1, 0.7)
    canoa(l, 156, 78, p, noche)
    for x, b, a, w in ((22, 96, 112, 34), (318, 100, 118, 36), (352, 108, 132, 38)):
        reflejo(l, x, b + 1, 40, p, 4, w * 0.4)
        cipres(l, x, b, a, w, C, T, x * 3 + 2, 0.62)
    garza(l, 286, 91, p, noche)
    for x, y in ((288, 144), (150, 136), (206, 152), (344, 128), (262, 146)):
        c = ramp(p["cerca"])
        l.rect(x - 3, y, 8, 2, c[2])
        l.rect(x - 2, y - 1, 6, 1, c[3])
        l.rect(x - 2, y + 2, 6, 1, c[1])
        l.rect(x, y - 3, 3, 2, p["flor"])
        l.punto(x + 1, y - 2, "f4d060")
    if noche:
        r = random.Random(12)
        for _ in range(34):
            x, y = r.choice([r.randrange(0, 140), r.randrange(276, 358)]), r.randrange(44, 100)
            l.estrella(x, y, "6f9a4c", "eaffa0") if r.random() < 0.4 else l.punto(x, y, "d4f284")
    muelle(l, p, noche)
    l.img.putalpha(255)
    return l


if __name__ == "__main__":
    for m in P:
        dibujar(m).guardar(f"pesca/fondo_matcha_{m}.png")
