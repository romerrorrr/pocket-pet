"""Arte de la pestaña Together: el lago compartido, el hilo rojo, los objetos de las tarjetas y la laca.

    python3 herramientas/arte/together.py        (SALIDA=/otra/carpeta para dibujar fuera del repo)

El paisaje mide 600x96 y se muestra al doble, centrado: a los lados se recorta según la pantalla. A la izquierda la
orilla del Lago del Oeste y a la derecha la de Colombia, con la misma luna en medio. Las mascotas las pone la app en
x 208 y x 392; el centro (300) queda libre para el corazón del hilo.
"""

import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "cuartos" / "taller"))
from paisaje import encender, palmera  # noqa: E402
from texturas import MO, Lienzo, color, follaje, trama  # noqa: E402

W, H, CX = 600, 96, 300
HOR = 57
X = "2a1418"

CIELO = dict(
    amanecer=("8a8fc8", "b7a3d0", "e6b4c4", "fbcdb8", "ffe6c2"),
    dia=("6aa6d8", "86bae0", "a6d0e8", "c6e3ec", "e4f0e6"),
    atardecer=("5a4c8c", "93588f", "d06a80", "f09470", "ffc983"),
    noche=("1c2350", "273067", "35407c", "485390", "5d68a2"),
)
TIERRA = dict(
    # (lejos, medio, medio luz, cerca)
    amanecer=("b6a4c6", "8f86ac", "a898b8", "66789a"),
    dia=("a6c8d6", "7fb0ae", "95c2b4", "5f9a88"),
    atardecer=("a8648c", "7f4f80", "985e88", "5c4474"),
    noche=("3b4680", "2e3969", "38457a", "232c56"),
)
AGUA = dict(
    amanecer=("8f8fbe", "c3a4c2", "eec2bf", "fff0d4"),
    dia=("4f94b8", "6fb0cc", "98cede", "eefaf6"),
    atardecer=("6a4a86", "a85f88", "e8896f", "ffdc9a"),
    noche=("1d2654", "2a356c", "44528f", "e8e2c0"),
)
PASTO = dict(
    # contorno, sombra, base, luz, brillo
    amanecer=("3a4a50", "527060", "6f9070", "93ac7c", "c8c890"),
    dia=("2f5640", "4a8450", "68a458", "8cc066", "bcdc84"),
    atardecer=("3e3650", "5c5058", "80685c", "a88462", "dcaa70"),
    noche=("161c3c", "223052", "2e4262", "3f5872", "5c7c8a"),
)
PASO = dict(amanecer=(0.95, 0.86, 0.94), dia=(1, 1, 1), atardecer=(0.86, 0.66, 0.70), noche=(0.40, 0.44, 0.68))


def tono(c, m):
    k = PASO[m]
    r = color(c)
    return tuple(min(255, int(r[i] * k[i])) for i in range(3)) + (255,)


def bandas(l, m):
    g = CIELO[m]
    n = len(g)
    for y in range(HOR + 1):
        for x in range(W):
            t = min(0.999, y / HOR) * (n - 1)
            k = int(t)
            fr = max(0, min(1, (t - k - 0.5) * 2.2 + 0.5))
            l.punto(x, y, g[min(n - 1, k + (1 if fr > trama(x, y) else 0))])


def nube(l, x, y, w, m, chica=False):
    b, o = dict(amanecer=("fff0e4", "e8bcc8"), dia=("ffffff", "d4e6ee"), atardecer=("ffc4a0", "c0708a"), noche=("5a66a4", "414c86"))[m]
    # Nube china: lomos redondos y base recta.
    lomos = [(0.2, 3), (0.42, 5), (0.66, 4), (0.85, 2)] if not chica else [(0.3, 2), (0.62, 3)]
    for p, r in lomos:
        cx = x + int(w * p)
        for j in range(-r, 1):
            for i in range(-r - 1, r + 2):
                if (i * i) / ((r + 1) ** 2) + (j * j) / (r * r) <= 1.05:
                    l.punto(cx + i, y + j, b)
    l.rect(x, y, w, 2, b)
    l.rect(x + 2, y + 2, w - 5, 1, o)
    for p, r in lomos:
        l.rect(x + int(w * p) - r + 2, y + 1, r, 1, o)


def astro(l, m):
    """El mismo sol o la misma luna para las dos orillas."""
    y, r, c, borde, halo = dict(
        amanecer=(43, 11, "fff3cc", "ffdca4", "ffe9c0"),
        dia=(19, 9, "fffbe0", "ffeea6", "e8f4ea"),
        atardecer=(42, 13, "ffe89a", "ffb866", "ffbe80"),
        noche=(22, 13, "fbf4d8", "e4d8b0", "7480ba"),
    )[m]
    for j in range(-r - 13, r + 14):
        for i in range(-r - 13, r + 14):
            d = math.hypot(i, j)
            if r < d < r + 12 and y + j <= HOR and trama(CX + i, y + j) < 0.62 * (1 - (d - r) / 12) ** 1.3:
                l.punto(CX + i, y + j, halo)
    l.disco(CX, y, r, borde)
    l.disco(CX - 1, y - 1, r - 1.6, c)
    if m == "noche":
        for a, b, w, h in ((-7, -3, 4, 3), (-4, 3, 6, 3), (3, -7, 4, 2), (4, 1, 3, 4), (-2, -6, 2, 2)):
            for j in range(h):
                for i in range(w):
                    if not ((i in (0, w - 1)) and (j in (0, h - 1))):
                        l.punto(CX + a + i, y + b + j, "e9dfbc")
    return y, r


def lomas(l, f, c, luz=None, x0=0, x1=W, tr=None):
    for x in range(x0, x1):
        y = round(f(x))
        if y > HOR:
            continue
        l.rect(x, y, 1, HOR + 1 - y, c)
        if luz:
            l.punto(x, y, luz)
        if tr:
            for yy in range(y + 1, HOR + 1):
                if trama(x, yy) < (yy - y) / 26:
                    l.punto(x, yy, tr)


def pagoda(l, x, base, m, luces):
    """Pagoda de cinco techos en su islita."""
    teja, tejal, muro, col = (tono(c, m) for c in ("4a5a6a", "7c93a0", "e8d2a4", "a8443c"))
    y = base
    for k in range(5):
        w = 13 - k * 2
        l.rect(x - w // 2, y - 4, w, 4, muro)
        for i in range(-(w // 2), w // 2 + 1, 3):
            l.rect(x + i, y - 4, 1, 4, col)
        luces.append((x - w // 2 + 1, y - 3, 2, 2, 0))
        luces.append((x + w // 2 - 2, y - 3, 2, 2, 0))
        if w > 7:
            luces.append((x - 1, y - 3, 2, 2, 0))
        l.rect(x - w // 2 - 2, y - 5, w + 4, 1, teja)
        l.rect(x - w // 2 - 1, y - 6, w + 2, 1, tejal)
        l.punto(x - w // 2 - 3, y - 6, teja)
        l.punto(x + w // 2 + 3, y - 6, teja)
        y -= 6
    l.rect(x - 1, y - 2, 3, 2, teja)
    l.rect(x, y - 6, 1, 4, tono("d8a84c", m))


def casita(l, x, base, m, luces):
    """Casa cafetera: cal blanca, zócalo y balcón de color, teja de barro."""
    cal, som, zoc, teja, tejal, azul = (tono(c, m) for c in ("fdf3dc", "dcc8a8", "d2483c", "b05838", "dc8a58", "2f7fa8"))
    l.rect(x, base - 11, 25, 11, cal)
    l.rect(x + 23, base - 11, 2, 11, som)
    l.rect(x, base - 3, 25, 3, zoc)
    for i in range(4):
        l.rect(x - 2 + i, base - 12 - i, 29 - 2 * i, 1, teja if i % 2 == 0 else tejal)
    for i in range(0, 28, 3):
        l.punto(x - 1 + i, base - 11, teja)
    l.rect(x + 10, base - 8, 4, 8, azul)
    for q in (3, 18):
        l.rect(x + q - 1, base - 9, 5, 5, azul)
        l.rect(x + q, base - 8, 3, 3, tono("5c6f7a", m))
        luces.append((x + q, base - 8, 3, 3, 0))


def palma_cera(l, x, base, alto, m):
    """Palma de cera del Cocora: tronco finito, claro y con anillos."""
    a, b = tono("e8dcc0", m), tono("b8a888", m)
    for j in range(alto):
        l.punto(x, base - j, b if j % 4 == 0 else a)
    v = [tono(c, m) for c in ("2f6448", "4c8c58", "80b868")]
    cy = base - alto
    for dx, dy in ((-6, 3), (-7, 0), (-5, -3), (-2, -4), (2, -4), (5, -3), (7, 0), (6, 3), (0, -4)):
        n = max(abs(dx), abs(dy))
        for t in range(n + 1):
            px, py = x + dx * t / n, cy + dy * t / n + (t / n) ** 2 * 2.5
            l.punto(round(px), round(py), v[2] if dy < 0 else v[1])
            l.punto(round(px), round(py) + 1, v[0] if dy >= 0 else v[1])


def orilla(l, m, lado, r):
    """Loma de pasto donde se sientan. lado -1 = izquierda, 1 = derecha."""
    X0, s, b, luz, br = PASTO[m]
    fin = 84

    def alto(x):
        d = (x - CX) * lado  # distancia al centro
        if d < fin - 34:
            return None
        u = min(1, (d - (fin - 34)) / 40)
        return round(H - 1 - 15 * math.sin(u * math.pi / 2) - 1.6 * math.sin(d / 23 + lado) * u)

    for x in range(W):
        y = alto(x)
        if y is None:
            continue
        l.punto(x, y - 1, X0)
        for yy in range(y, H):
            t = (yy - y) / 15 + (trama(x, yy) - 0.5) * 0.45
            l.punto(x, yy, luz if t < 0.16 else b if t < 0.66 else s)
        if y < H:
            l.punto(x, y, br if (x * 7) % 5 else luz)
    for _ in range(420):
        x = r.randrange(W)
        y = alto(x)
        if y is None or y + 3 >= H:
            continue
        yy = r.randrange(y + 2, H)
        c = r.choice([s, luz, luz])
        l.punto(x, yy, c)
        l.punto(x, yy - 1, c)
        if r.random() < 0.4:
            l.punto(x + 1, yy, c)
    return alto


def flor(l, x, y, m, petalos, centro, tallo=4):
    v = tono("4a8450", m)
    l.rect(x, y - tallo, 1, tallo, v)
    l.punto(x + 1, y - 1, v)
    c = tono(petalos, m)
    for i, j in ((-1, 0), (1, 0), (0, -1), (0, 1)):
        l.punto(x + i, y - tallo - 1 + j, c)
    l.punto(x, y - tallo - 1, tono(centro, m))


def peonia(l, x, y, m, sem):
    p = [tono(c, m) for c in ("a83858", "d86080", "f090a4", "ffc8cc")]
    v = [tono(c, m) for c in ("2f6448", "4a8450", "78a858")]
    follaje(l, x, y + 3, 8, 4, v, sem, 0.3)
    for dx, dy in ((-4, 0), (3, -2), (5, 3)):
        for j in range(-2, 3):
            for i in range(-3, 4):
                if i * i / 9 + j * j / 5 <= 1:
                    l.punto(x + dx + i, y + dy + j, p[3 if j < -1 else 2 if i + j < 1 else 1])
        l.punto(x + dx, y + dy, p[0])
        l.punto(x + dx + 1, y + dy, p[1])


def cafeto(l, x, y, m, sem):
    v = [tono(c, m) for c in ("24583c", "3f8048", "68a854", "98cc68")]
    q = random.Random(sem)
    follaje(l, x, y, 9, 7, v, sem, 0.35)
    for _ in range(13):
        a, b = x + q.randint(-7, 6), y + q.randint(-4, 5)
        l.rect(a, b, 2, 2, tono("c83838", m))
        l.punto(a, b, tono("f47c64", m))


def sauce(l, x, base, m, sem=5):
    """Sauce llorón de la orilla del lago."""
    t = [tono(c, m) for c in ("4a3430", "7a5640")]
    for j in range(50):
        a = round(3 * math.sin(j / 17))
        w = 5 if j < 6 else 4 if j < 26 else 3
        l.rect(x + a, base - j, w, 1, t[1])
        l.rect(x + a + w - 1, base - j, 1, 1, t[0])
        if j % 5 == 1:
            l.punto(x + a + 1, base - j, t[0])
    v = [tono(c, m) for c in ("37694a", "5a9450", "88bc58", "b4d870")]
    follaje(l, x + 4, base - 55, 25, 11, v, sem, 0.35)
    q = random.Random(sem)
    for i in range(-26, 34, 2):
        n = q.randint(16, 40)
        y0 = base - 55 + round(abs(i - 4) * 0.22)
        for j in range(n):
            a = x + i + round(1.4 * math.sin(j / 7 + i))
            l.punto(a, y0 + j, v[3] if j % 5 == 0 else v[2] if j < n * 0.45 else v[1])
            if j % 3 == 1:
                l.punto(a + 1, y0 + j, v[1])


def farol(l, x, y, m, cuerda=4):
    """Farol rojo de papel. y = el gancho."""
    l.rect(x, y, 1, cuerda, tono("3a2420", m))
    enc = m in ("noche", "atardecer")
    c = ("a82830", "e04c3c", "ffb060") if enc else [tono(k, m) for k in ("982c34", "cc4440", "ec7c60")]
    o = "f0c45c" if enc else tono("dca848", m)
    y += cuerda
    l.rect(x - 2, y, 5, 1, o)
    for j, w in enumerate((3, 4, 4, 4, 3)):
        l.rect(x - w, y + 1 + j, w * 2 + 1, 1, c[1])
        l.punto(x - w, y + 1 + j, c[0])
        l.punto(x + w, y + 1 + j, c[0])
    l.rect(x - 1, y + 1, 2, 5, c[2])
    l.rect(x - 2, y + 6, 5, 1, o)
    l.rect(x, y + 7, 1, 3, c[1])


def paisaje(m):
    l = Lienzo(W, H)
    r = random.Random(11)
    luces = []
    bandas(l, m)
    if m == "noche":
        for _ in range(190):
            l.punto(r.randrange(W), r.randrange(HOR - 14), r.choice(["7c88c4", "a8b4e4", "d8e0ff"]))
        for x, y in ((190, 9), (238, 14), (352, 8), (405, 16), (120, 12), (474, 10), (262, 5)):
            l.estrella(x, y, "7c88c4", "ffffff")
    ay, ar = astro(l, m)
    for x, y, w, ch in ((232, 17, 34, False), (334, 29, 26, True), (118, 25, 30, True), (446, 16, 40, False), (30, 14, 36, False)):
        nube(l, x, y, w, m, ch)

    lejos, medio, mluz, cerca = TIERRA[m]
    # Izquierda: cerros suaves del lago. Derecha: la cordillera.
    niebla = CIELO[m][-1]
    lomas(l, lambda x: 47 - 8 * math.sin(x / 37) - 3 * math.sin(x / 13 + 1) + max(0, x - 205) ** 1.5 * 0.022, lejos, None, 0, 300, niebla)
    lomas(l, lambda x: 37 - 9 * abs(math.sin(x / 29 + 0.6)) - 5 * abs(math.sin(x / 11)) + max(0, 395 - x) ** 1.5 * 0.039, lejos, None, 300, W, niebla)
    lomas(l, lambda x: 52 - 6 * math.sin(x / 26 + 2) + max(0, x - 200) * 0.11, medio, mluz, 0, 268)
    lomas(l, lambda x: 47 - 6 * math.sin(x / 31 + 0.7) - 2 * math.sin(x / 9) + max(0, 372 - x) * 0.17, medio, mluz, 322, W)

    # Agua con el reflejo del astro.
    a = AGUA[m]
    for y in range(HOR + 1, H):
        t = (y - HOR) / (H - HOR)
        for x in range(W):
            l.punto(x, y, a[0] if trama(x, y) < t * 0.95 else a[1])
    l.rect(0, HOR + 1, W, 1, a[2])
    q = random.Random(8)
    for _ in range(330):
        y = q.randrange(HOR + 2, H)
        l.rect(q.randrange(W), y, q.choice([2, 3, 4, 6]) + (y - HOR) // 12, 1, a[2])
    for y in range(HOR + 1, H):
        w = ar * (0.95 - 0.35 * (y - HOR) / (H - HOR)) + 2.2 * math.sin(y * 1.9)
        if (y - HOR) % 3 != 2:
            l.rect(round(CX - w + 1.5 * math.sin(y * 2.3)), y, round(w * 2), 1, a[3] if y % 2 else a[2])

    # Islita con la pagoda y casa cafetera al borde del agua.
    pst = PASTO[m]
    for cx, w in ((246, 22), (350, 27)):
        for i in range(-w, w + 1):
            h = round(5 * math.sqrt(max(0, 1 - (i / w) ** 2)))
            l.rect(cx + i, HOR + 1 - h, 1, h + 1, pst[2])
            l.punto(cx + i, HOR + 1 - h, pst[3])
            l.punto(cx + i, HOR + 2, pst[1])
        for i in range(-w + 3, w - 3, 2):
            l.rect(cx + i, HOR + 4, 1, 2, pst[1])
    pagoda(l, 247, HOR - 3, m, luces)
    v = [tono(c, m) for c in ("2f6448", "4a8450", "78a858", "a8cc70")]
    follaje(l, 233, HOR - 5, 6, 4, v, 3, 0.3)
    follaje(l, 259, HOR - 4, 5, 3, v, 4, 0.3)
    casita(l, 338, HOR - 3, m, luces)
    palma_cera(l, 333, HOR - 3, 24, m)
    palma_cera(l, 326, HOR - 2, 35, m)
    palma_cera(l, 368, HOR - 1, 18, m)
    encender(l, luces, m)
    if m in ("noche", "atardecer"):
        for x, w in ((247, 6), (344, 4), (358, 4)):
            for y in range(HOR + 4, HOR + 14, 2):
                l.rect(x - w // 2 + (y % 3) - 1, y, max(1, w - (y - HOR) // 3), 1, "f0b860" if m == "noche" else "ffd890")

    iz = orilla(l, m, -1, r)
    de = orilla(l, m, 1, r)
    # Orilla izquierda: sauce, faroles y peonías. A la derecha: cafeto, palma y flores.
    sauce(l, 136, 86, m)
    farol(l, 118, 42, m, 6)
    farol(l, 158, 38, m, 6)
    peonia(l, 100, 84, m, 2)
    peonia(l, 160, 88, m, 4)
    for x in (236, 243):
        flor(l, x, iz(x) + 4 if iz(x) else 95, m, "ffd0d8", "e8a040", 3)
    follaje(l, 60, 84, 16, 9, v, 6, 0.3)
    follaje(l, 20, 80, 22, 13, v, 7, 0.3)
    l.rect(78, 50, 2, 36, tono("4a3430", m))
    l.rect(70, 52, 10, 1, tono("4a3430", m))
    l.rect(69, 51, 12, 1, tono("7a5640", m))
    farol(l, 72, 53, m, 4)

    vp = [tono(c, m) for c in ("2f6448", "4c9450", "8ccc68")]
    palmera(l, 462, 86, 56, vp, (tono("6e5038", m), tono("a5825a", m)), -7, 1, tono("8a5a30", m))
    palmera(l, 463, 86, 56, vp, (tono("6e5038", m), tono("a5825a", m)), -7, 1, tono("8a5a30", m))
    cafeto(l, 444, 82, m, 3)
    cafeto(l, 484, 82, m, 9)
    follaje(l, 535, 84, 18, 10, v, 9, 0.3)
    follaje(l, 580, 80, 22, 14, v, 10, 0.3)
    for x, c in ((357, "ffe078"), (364, "f49cc4"), (431, "ffe078"), (425, "f49cc4"), (505, "ffe078"), (512, "f49cc4")):
        flor(l, x, (de(x) or 90) + 6, m, c, "c05830", 4)
    return l


# ---------------------------------------------------------------- hilo rojo


def hilo(suelto=False):
    """Va de mano a mano, con un lazo a cada lado del corazón. 128x34, centrado en x=300 e y=58."""
    l = Lienzo(148, 40)
    R, O, L = "d8303c", "8c1828", "ff7468"
    ant = None
    for x in range(148):
        u = (x - 74) / 74
        if suelto and x > 66:
            # El cabo cae al agua y espera.
            break
        y = 4 + 21 * (1 - u * u) + 0.9 * math.sin(x / 6)
        y = round(y)
        rng = range(min(y, ant), max(y, ant) + 1) if ant is not None else (y,)
        for yy in rng:
            l.punto(x, yy, R)
            l.punto(x, yy + 1, O)
        if x % 5 == 0:
            l.punto(x, y, L)
        ant = y
    if suelto:
        for j in range(ant, 38):
            a = 66 + round(1.6 * math.sin(j / 3))
            l.punto(a, j, R)
            l.punto(a + 1, j, O)
    return l


CORAZON = """
...ooooo...ooooo...
..orrrrro.orrrrro..
.orwwrrrrorrrrrrdo.
orwwrrrrrrrrrrrrrdo
orwrrrrrrrrrrrrrrdo
orrrrrrrrrrrrrrrrdo
orrrrrrrrrrrrrrrrdo
.orrrrrrrrrrrrrrdo.
..orrrrrrrrrrrrdo..
...orrrrrrrrrrdo...
....orrrrrrrrdo....
.....orrrrrrdo.....
......orrrrdo......
.......orrdo.......
........odo........
.........o.........
"""
SOBRE = """
oooooooooooooo
opwwwwwwwwwwpo
owpwwwwwwwwpwo
owwpwwrrwwpwwo
owwwprrrrpwwwo
owwwwprrpwwwwo
owwwwwppwwwwwo
owwwwwwwwwwwwo
oddddddddddddo
oooooooooooooo
"""


def letras(texto, col):
    f = [q for q in texto.strip("\n").split("\n")]
    l = Lienzo(max(map(len, f)), len(f))
    for y, q in enumerate(f):
        for x, c in enumerate(q):
            if c in col:
                l.punto(x, y, col[c])
    return l


ROJOS = dict(o="4c1018", r="e23c48", w="ffb8b0", d="a82034")


# ---------------------------------------------------------------- objetos de las tarjetas (44x36)


def nuevo():
    return Lienzo(46, 38)


def corazoncito(l, x, y, r="d8404c", w="ff9c94"):
    for j, q in enumerate(("0110110", "1111111", "1111111", "0111110", "0011100", "0001000")):
        for i, c in enumerate(q):
            if c == "1":
                l.punto(x + i, y + j, w if (i, j) in ((1, 1), (2, 1), (1, 2)) else r)


def o_mail():
    """Buzón rojo con la banderita arriba y cartas asomadas."""
    l = nuevo()
    l.rect(20, 25, 6, 12, "9a6844"); l.rect(24, 25, 2, 12, "6e4530"); l.rect(20, 25, 1, 12, "c08c5c")
    l.rect(9, 11, 28, 16, "cc3c40")
    for j, a in enumerate((5, 3, 2, 1, 1)):
        l.rect(9 + a, 6 + j, 28 - a * 2, 1, "e85c50")
    l.rect(9, 11, 28, 3, "e85c50"); l.rect(12, 7, 14, 1, "ff9c80"); l.rect(9, 24, 28, 3, "982834")
    l.rect(33, 11, 4, 14, "ac3038")
    # boca
    l.rect(8, 14, 21, 11, "5a1820")
    l.rect(10, 9, 15, 13, "fff6e0"); l.rect(10, 9, 15, 1, "ffffff"); l.rect(24, 10, 1, 12, "dcc498")
    l.linea([(10, 9), (17, 15), (24, 9)], "dcc498")
    corazoncito(l, 14, 13)
    l.rect(8, 21, 21, 6, "e85c50"); l.rect(8, 21, 21, 1, "ff9c80"); l.rect(8, 26, 21, 1, "982834")
    l.rect(17, 23, 4, 2, "f4c85c")
    # bandera
    l.rect(34, 3, 1, 13, "8a5a24"); l.rect(35, 3, 7, 5, "f4c85c"); l.rect(35, 7, 7, 1, "c8902c"); l.rect(35, 3, 6, 1, "ffeaa0")
    l.contorno(X)
    # pastito
    for x, h in ((14, 2), (16, 3), (18, 2), (28, 3), (30, 2), (32, 3)):
        l.rect(x, 37 - h, 1, h + 1, "68a458")
    return l


def o_today():
    """Calendario de pared con un corazón en el día y una taza al lado."""
    l = nuevo()
    l.rect(8, 6, 27, 28, "fff8e6"); l.rect(8, 6, 27, 8, "d8484c"); l.rect(8, 6, 27, 1, "ff8878"); l.rect(8, 13, 27, 1, "a02c3c")
    l.rect(33, 14, 2, 20, "e4d0ac"); l.rect(8, 32, 27, 2, "e4d0ac")
    for x in (13, 21, 29):
        l.rect(x, 3, 2, 6, "e8c060"); l.punto(x, 3, "fff0b0")
    for j in range(4):
        for i in range(5):
            l.rect(11 + i * 5, 17 + j * 4, 2, 2, "c8b898")
    l.rect(18, 19, 11, 10, "fff8e6")
    corazoncito(l, 20, 21)
    l.contorno(X)
    t = Lienzo(46, 38)
    t.rect(28, 25, 13, 10, "7cb0a0"); t.rect(28, 25, 13, 1, "b4dccc"); t.rect(39, 26, 2, 9, "548878"); t.rect(30, 26, 9, 2, "8a5230")
    t.rect(41, 27, 3, 1, "7cb0a0"); t.rect(43, 28, 1, 4, "7cb0a0"); t.rect(41, 32, 3, 1, "548878")
    t.rect(32, 30, 4, 2, "fff8e6")
    t.contorno(X)
    l.pegar(t, 0, 0)
    for x, y in ((32, 21), (33, 20), (32, 19), (36, 21), (37, 20), (36, 19), (37, 18)):
        l.punto(x, y, "ffffff")
    return l


def o_memories():
    """Dos polaroids de los dos mundos sobre un álbum."""
    l = nuevo()
    l.rect(5, 12, 36, 23, "8c3040"); l.rect(5, 12, 36, 2, "b84c54"); l.rect(5, 12, 4, 23, "6a2030"); l.rect(5, 33, 36, 2, "5c1a28")
    l.rect(35, 30, 5, 4, "e8c060"); l.rect(35, 13, 5, 3, "e8c060")
    l.contorno(X)

    def foto(noche):
        f = Lienzo(19, 22)
        f.rect(1, 1, 17, 20, "fffaf0"); f.rect(1, 19, 17, 2, "e4d4b8")
        if noche:
            f.rect(3, 3, 13, 12, "38427e"); f.disco(12, 6, 2, "fbf4d8"); f.punto(5, 5, "ffffff"); f.punto(8, 7, "a8b4e4")
            f.rect(3, 11, 13, 4, "2a356c"); f.rect(5, 8, 3, 4, "d86050"); f.rect(4, 8, 5, 1, "7c93a0"); f.rect(5, 6, 3, 1, "7c93a0"); f.rect(6, 5, 1, 1, "e8c060"); f.rect(5, 13, 4, 1, "f0b860")
        else:
            f.rect(3, 3, 13, 12, "9cd0e8"); f.disco(5, 5, 1, "fff4b0")
            for i in range(13):
                h = 4 + round(2 * math.sin(i / 2.2))
                f.rect(3 + i, 15 - h, 1, h, "58985c")
            f.rect(9, 5, 1, 8, "f0e4c8"); f.rect(7, 5, 5, 1, "3f8048"); f.punto(6, 6, "3f8048"); f.punto(12, 6, "3f8048"); f.rect(8, 4, 3, 1, "68a854")
        f.contorno(X)
        return f

    a = foto(True).img
    l.pegar(a, 5, 1)
    l.pegar(foto(False).img, 21, 6)
    corazoncito(l, 27, 22 - 1)
    return l


def o_games():
    """Copa con lazo rojo y dos fichas."""
    l = nuevo()
    g = ("a8702c", "e0a83c", "f8d468", "fff4b8")
    for j, w in enumerate((10, 10, 10, 10, 9, 9, 8, 7, 5, 3, 2, 2, 2)):
        l.rect(23 - w, 4 + j, w * 2, 1, g[1]); l.rect(23 - w + 1, 4 + j, max(1, w // 2), 1, g[2]); l.rect(23 + w - max(1, w // 3), 4 + j, max(1, w // 3), 1, g[0])
    l.rect(13, 4, 20, 1, g[3])
    for s in (-1, 1):
        for i, j in ((11, 6), (12, 6), (13, 6), (14, 7), (14, 8), (14, 9), (13, 10), (12, 11), (11, 12), (10, 13), (9, 13)):
            l.punto(22 + i * s + (1 if s < 0 else 0), j, g[1] if s < 0 else g[0])
    l.rect(18, 17, 10, 2, g[1]); l.rect(15, 19, 16, 8, "7a3a2c"); l.rect(15, 19, 16, 1, "b06844"); l.rect(18, 21, 10, 3, g[2])
    corazoncito(l, 20, 7)
    l.contorno(X)
    for x, c, d in ((4, "5c9cc8", "346c98"), (33, "e87c98", "b04868")):
        t = Lienzo(46, 38)
        t.disco(x + 4, 29, 4.4, c); t.rect(x + 1, 32, 7, 2, d); t.disco(x + 4, 29, 1.5, "fff8e6"); t.contorno(X)
        l.pegar(t, 0, 0)
    return l


def llave():
    l = Lienzo(16, 16)
    l.disco(5, 5, 3.6, "f0c050"); l.disco(5, 5, 1.3, (0, 0, 0, 0))
    l.d.line([(8, 8), (13, 13)], fill=color("f0c050"), width=2)
    l.rect(12, 9, 2, 2, "f0c050"); l.rect(10, 12, 1, 1, "f0c050")
    l.punto(3, 3, "fff0b0"); l.punto(4, 2, "fff0b0")
    l.contorno(X)
    return l


def pinza():
    """Gancho dorado que cuelga cada tarjeta del hilo."""
    l = Lienzo(9, 13)
    l.rect(2, 1, 5, 11, "e8b850"); l.rect(2, 1, 1, 11, "fff0b0"); l.rect(6, 1, 1, 11, "a87028"); l.rect(2, 5, 5, 1, "a87028"); l.rect(4, 7, 1, 5, "a87028")
    l.contorno(X)
    return l


def laca():
    """Laca roja con celosía apenas más clara: el fondo de toda la pestaña. 32x32 y se repite."""
    l = Lienzo(32, 32)
    q = random.Random(4)
    l.rect(0, 0, 32, 32, "8a2a38")
    for y in range(32):
        for x in range(32):
            if q.random() < 0.05:
                l.punto(x, y, "842634")
    c, d = "983444", "7a2230"
    for a in (0, 16):
        for i in range(16):
            l.punto((a + i) % 32, i if i < 8 else 15 - i, c)
            l.punto((a + i) % 32, 16 + (i if i < 8 else 15 - i), d)
            l.punto((a + i) % 32, (31 - i if i < 8 else 16 + i) % 32, c)
            l.punto((a + i) % 32, (15 - i if i < 8 else i) % 32, d)
    return l


def esquina():
    """Cantonera dorada, 14x14, para la esquina de arriba a la izquierda. Las demás se voltean."""
    l = Lienzo(14, 14)
    for j in range(14):
        for i in range(14 - j):
            borde = i == 0 or j == 0 or i + j == 13
            l.punto(i, j, "8a5a20" if borde else "fff0b0" if i == 1 or j == 1 else "e0a840")
    for x, y in ((4, 4), (5, 4), (4, 5), (5, 5)):
        l.punto(x, y, "a83040")
    return l


def lampara():
    l = Lienzo(11, 12)
    l.rect(2, 1, 7, 7, "f86c50"); l.rect(4, 1, 3, 7, "ffd080"); l.rect(1, 8, 9, 2, "8a4a30"); l.rect(2, 1, 7, 1, "ffe8a8")
    return l


def sombra():
    """Sombra de apoyo, pegada al pasto y debajo del cuerpo."""
    l = Lienzo(52, 9)
    for y in range(9):
        for x in range(52):
            d = ((x - 25.5) / 26) ** 2 + ((y - 4) / 4.5) ** 2
            if d < 0.5 or (d < 1 and trama(x, y) < 0.5):
                l.punto(x, y, "1c2438")
    return l


def pestanas():
    """Icono de la pestaña, 10x10 como los demás."""
    l = Lienzo(10, 10)
    for j, q in enumerate((".oo....oo.", "orro..orro", "owrrooprro", "orrrppprro", ".orrppprro", "..orrppro.", "...orrro..", "....oro...", ".....o....", "..........")):
        for i, c in enumerate(q):
            if c != ".":
                l.punto(i, j, dict(o="2a1418", r="e0444c", w="ffd0c8", p="f88c98")[c])
    return l


def main():
    for m in MO:
        paisaje(m).guardar(f"ui/together/lago_{m}.png")
    hilo().guardar("ui/together/hilo.png")
    hilo(True).guardar("ui/together/hilo_suelto.png")
    letras(CORAZON, ROJOS).guardar("ui/together/corazon.png")
    letras(CORAZON, dict(o="4c1018", r="c8a0a0", w="ecd8d0", d="a47c80")).guardar("ui/together/corazon_gris.png")
    letras(SOBRE, dict(o=X, w="fff6e0", p="dcc498", r="d8404c", d="ecd8b0")).guardar("ui/together/sobre.png")
    for n, f in dict(mail=o_mail, today=o_today, memories=o_memories, games=o_games, llave=llave, pinza=pinza, laca=laca, esquina=esquina, farolito=lampara, pestana=pestanas, sombra=sombra).items():
        f().guardar(f"ui/together/{n}.png")


if __name__ == "__main__":
    main()
