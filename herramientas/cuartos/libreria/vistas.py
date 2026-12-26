"""Dibuja lo que el cuarto necesita fuera de la pieza: balcón, ventana de las visitas y Our Room.

Uso: python3 vistas.py (después de cuarto.py)"""

from cuarto import cortinas, fichero, fondo
from paleta import *

W = 260


def paisaje(mo, H, suelo=58):
    m = M[mo]
    s = Lienzo(W, H)
    g = m["g"]
    n = len(g)
    cx = 130
    for y in range(H):
        for x in range(W):
            t = min(0.999, y / (suelo - 14)) * (n - 1)
            k = int(t)
            fr = max(0, min(1, (t - k - 0.5) * 2.4 + 0.5))
            s.punto(x, y, g[min(n - 1, k + (1 if fr > trama(x, y) else 0))])
    if mo == "noche":
        r = random.Random(3)
        for _ in range(95):
            s.punto(r.randrange(W), r.randrange(34), r.choice(["c8d2f4", "8792c4"]))
        for x, y in ((58, 13), (104, 19), (150, 11), (120, 8)):
            s.estrella(x, y, "8792c4", "ffffff")
    ax, ay, ar, ac = dict(
        dia=(62, 20, 5, "fff6cf"),
        amanecer=(118, 33, 6, "fff1c8"),
        atardecer=(140, 33, 7, "fff0b0"),
        noche=(186, 17, 5, "fbf3d2"),
    )[mo]
    for y in range(H):
        for x in range(W):
            d = math.hypot(x - ax, y - ay)
            if ar < d < ar + 5 and trama(x, y) < 0.5 * (1 - (d - ar) / 5):
                s.punto(x, y, ac if mo != "noche" else "7f88b8")
    s.disco(ax, ay, ar, ac)
    nb, ns = dict(
        dia=("ffffff", "d6e4ee"),
        amanecer=("ffe9dc", "e2b9c0"),
        atardecer=("ffc9a0", "c77c86"),
        noche=("4a5488", "353e6c"),
    )[mo]
    for x, y, w in ((84, 14, 30), (150, 21, 24), (26, 25, 20)):
        s.rect(x + 2, y + 3, w - 3, 1, ns)
        s.rect(x, y + 1, w, 2, nb)
        s.rect(x + 4, y, w - 12, 1, nb)
        s.rect(x + 8, y - 1, w - 19, 1, nb)
    for x in range(W):
        a = round(38 + 3 * math.sin(x / 19 + 1) + 1.5 * math.sin(x / 7))
        b = round(43 + 2 * math.sin(x / 13 + 3))
        s.rect(x, a, 1, H - a, m["hl"][0])
        s.rect(x, b, 1, H - b, m["hl"][1])
    for j, w in enumerate((1, 1, 1, 5, 3, 7, 5, 9, 7, 11, 9, 13, 11, 11)):
        s.rect(
            cx - w // 2,
            24 + j,
            w,
            1,
            m["hl"][1] if w % 4 != 1 or w == 1 else m["hl"][0] if mo != "dia" else "86a2ab",
        )

    # casas a ambos lados de la calle
    def casa(x, y, w, c, sem, toldo):
        r = random.Random(sem)
        b = suelo
        s.rect(x, y, w, b - y, c[0])
        s.rect(x + w - 2, y, 2, b - y, c[1])
        s.rect(x - 1, y, w + 2, 1, m["tj"][1])
        s.rect(x, y - 1, w, 1, m["tj"][0])
        s.rect(x + 1, y - 2, w - 2, 1, m["tj"][0])
        s.rect(x + 2, y - 3, w - 4, 1, m["tj"][0])
        if sem % 3 == 0:
            s.rect(x + w - 6, y - 6, 3, 4, m["tj"][1])
        nw = (w - 3) // 6
        o = (w - (nw * 6 - 3)) // 2
        for yy in range(y + 4, b - 13, 7):
            for i in range(nw):
                on = m["lu"] and r.random() < (0.7 if mo == "noche" else 0.5)
                xx = x + o + i * 6
                s.rect(xx, yy, 3, 4, m["v"] if on or not m["lu"] else c[1])
                s.rect(xx, yy + 4, 3, 1, c[1])
        for i in range(w - 2):
            s.rect(
                x + 1 + i,
                b - 10,
                1,
                2,
                (
                    toldo
                    if i // 2 % 2 == 0
                    else m["cs"][0][0] if mo == "noche" else "f3e7cc" if mo == "dia" else "e9c7ad"
                ),
            )
        s.rect(x + 1, b - 8, w - 2, 1, c[1])
        s.rect(x + 2, b - 7, w - 9, 5, m["v"])
        s.rect(x + w - 6, b - 7, 4, 7, m["tj"][1])
        for i in range(x + 3, x + w - 8, 3):
            s.rect(i, b - 4, 2, 2, m["pi"] if (i // 3) % 2 else m["tj"][0])

    r1, r2 = dict(
        dia=("b04a45", "4c8a7e"),
        amanecer=("a3505a", "6b8088"),
        atardecer=("8e3c4a", "5d6470"),
        noche=("4d2c48", "2c4358"),
    )[mo]
    L_ = [(0, 27, 24), (24, 32, 21), (45, 29, 22), (67, 35, 19), (86, 39, 16), (102, 43, 12)]
    for i, (x, y, w) in enumerate(L_):
        casa(x, y, w, m["cs"][i % 3], i + 1, (r1, r2)[i % 2])
        casa(W - x - w, y + (2 if i % 2 else 0), w, m["cs"][(i + 2) % 3], i + 11, (r2, r1)[i % 2])
    for y in range(suelo, H):
        for x in range(W):
            t = (y - suelo) / 18
            a = cx - 15 - 40 * t
            b = cx + 15 + 40 * t
            s.punto(
                x,
                y,
                (
                    m["cl"][1]
                    if a < x < b and trama(x, y) < 0.4
                    else (
                        m["cl"][0]
                        if a < x < b
                        else m["ac"] if abs(x - a) > 1 and abs(x - b) > 1 else m["tr"][1]
                    )
                ),
            )
    s.rect(0, suelo, cx - 16, 1, m["tr"][1])
    s.rect(cx + 16, suelo, W, 1, m["tr"][1])

    def copa(cx, cy, R, sem):
        q = random.Random(sem)
        for y in range(-R, R + 1):
            for x in range(-R - 2, R + 3):
                d = (x * x * 0.8 + y * y * 1.2) / (R * R)
                if d <= 1 + q.uniform(-0.3, 0.15):
                    v = (
                        (y + R) / (2 * R)
                        + (trama(cx + x, cy + y) - 0.5) * 0.5
                        + q.uniform(-0.14, 0.14)
                        + (0.1 if x > R * 0.3 else 0)
                    )
                    s.punto(
                        cx + x,
                        cy + y,
                        (
                            m["hj"][3]
                            if v < 0.13
                            else m["hj"][2] if v < 0.42 else m["hj"][1] if v < 0.75 else m["hj"][0]
                        ),
                    )

    r = random.Random(5)
    for x0, R, b in (
        (108, 4, 59),
        (153, 4, 59),
        (95, 6, 61),
        (166, 6, 61),
        (74, 8, 64),
        (187, 8, 64),
        (47, 10, 67),
        (214, 10, 67),
        (18, 11, 69),
        (243, 11, 69),
    ):
        tw = max(1, R // 3)
        for y in range(b - R * 3, b):
            for i in range(tw):
                s.punto(
                    x0 + i, y, m["tr"][1] if i == 0 else m["tr"][0] if i < tw - 1 or tw < 2 else m["tr"][2]
                )
        if R > 5:
            s.linea([(x0 + 1, b - R * 2), (x0 - R // 2, b - R * 3)], m["tr"][2], 1)
            s.linea([(x0 + 1, b - R * 2), (x0 + R // 2 + 1, b - R * 3)], m["tr"][2], 1)
        yy = b - int(R * 3.1)
        copa(x0 - R // 2, yy + R // 4, R * 3 // 4, x0)
        copa(x0 + R // 2 + 1, yy + R // 4, R * 3 // 4, x0 + 1)
        copa(x0, yy - R // 3, R, x0 + 2)
        for _ in range(R * 2):
            q = x0 + r.randint(-R, R)
            s.rect(q, b + r.choice([0, 0, 1]), 2, 1, r.choice(m["hj"][:3]))
    for x, b in ((84, 64), (176, 64), (60, 68), (200, 68)):
        hh = 22 if b < 66 else 27
        s.rect(x, b - hh, 1, hh, m["po"])
        s.rect(x - 1, b - 1, 3, 1, m["po"])
        s.rect(x - 1, b - hh - 3, 3, 4, m["lu"] or "efe8d2")
        s.rect(x - 2, b - hh - 4, 5, 1, m["po"])
        s.rect(x - 1, b - hh - 5, 3, 1, m["po"])
        s.rect(x - 1, b - hh + 1, 3, 1, m["po"])
        if mo in ("noche", "atardecer"):
            for y in range(-9, 10):
                for q in range(-9, 10):
                    d = math.hypot(q, y)
                    if 2.5 < d < 8 and trama(x + q, b + y) < 0.35 * (1 - d / 8) and 0 <= b - hh - 1 + y < H:
                        s.punto(x + q, b - hh - 1 + y, "ffd584" if mo == "atardecer" else "8f7a5c")
    r = random.Random(9)
    for _ in range(70):
        y = r.randrange(suelo + 1, H)
        s.rect(r.randrange(W), y, r.choice([1, 2, 2]), 1, r.choice(m["hj"][:3]))
    # bicicleta apoyada
    bx, by = 150, H - 7 if H < 72 else 66
    for q in (0, 9):
        for a, b in (
            (-2, -1),
            (-2, 0),
            (-2, 1),
            (2, -1),
            (2, 0),
            (2, 1),
            (-1, -2),
            (0, -2),
            (1, -2),
            (-1, 2),
            (0, 2),
            (1, 2),
        ):
            s.punto(bx + q + a, by + b, m["po"])
    s.linea([(bx, by), (bx + 3, by - 4), (bx + 8, by - 4), (bx + 9, by)], r1, 1)
    s.linea([(bx + 3, by - 4), (bx + 5, by), (bx + 8, by - 4)], r1, 1)
    s.rect(bx + 1, by - 6, 3, 1, m["po"])
    s.rect(bx + 8, by - 6, 3, 1, m["po"])
    s.rect(bx + 10, by - 5, 3, 2, m["pi"])
    return s


def friso(l, x, w, y0, y1, paso=20):
    veta(l, x, y0, w, y1 - y0, ("a1", "a2", "a3"), True, 2, 0.28)
    l.rect(x, y0, w, 1, "a5")
    l.rect(x, y0 + 1, w, 1, "a3")
    l.rect(x, y0 + 2, w, 1, "a0")
    l.rect(x, y1 - 1, w, 1, "n1")
    l.rect(x, y1 - 3, w, 2, "a1")


def ventlum(l, mo, x, y, w, hh):
    """vidrio encendido de noche"""
    c = dict(
        dia=("8fb0b6", "a9c4c6"),
        amanecer=("b9b3bd", "d9c8c0"),
        atardecer=("f0b46a", "ffd38c"),
        noche=("f6bd62", "ffe09a"),
    )[mo]
    for j in range(hh):
        for i in range(w):
            l.punto(x + i, y + j, c[1] if trama(x + i, y + j) < 0.25 + j / hh * 0.6 else c[0])


# ================= balcón: la entrada de la librería bajo su toldo
def balcon(mo):
    f = Lienzo(W, 112)
    T = VACIO
    # piso de duela en perspectiva
    ph = (80, 84, 89, 95, 103, 112)
    for j in range(5):
        y0, y1 = ph[j], ph[j + 1]
        for i in range(-3, 12):
            x = i * (30 + j * 4) + (j * 17) % 31
            w = 30 + j * 4
            xa = max(0, x)
            xb = min(W, x + w)
            if xb <= xa:
                continue
            veta(
                f,
                xa,
                y0,
                xb - xa,
                y1 - y0,
                [("a1", "a2", "a3"), ("a1", "a2", "a2"), ("a1", "a3", "a3")][(i * 2 + j) % 3],
                False,
                j * 9 + i + 40,
                0.3,
            )
            if x >= 0:
                f.rect(x, y0, 1, y1 - y0, "a0")
        f.rect(0, y0, W, 1, "a3")
        f.rect(0, y1 - 1, W, 1, "a0")
    f.rect(0, 80, W, 1, "n1")
    for x0, w in ((0, 38), (223, 37)):
        moteado(f, x0, 8, w, 72, PARED, x0 + 1)
        friso(f, x0, w, 57, 80)
        for x in range(x0 + 3, x0 + w - 8, 12):
            f.rect(x, 62, 10, 13, "a1")
            f.rect(x + 1, 63, 8, 11, "a3")
            f.rect(x + 1, 63, 8, 1, "a4")
    # puerta borgoña
    f.rect(7, 11, 30, 69, "X")
    f.rect(8, 12, 28, 68, "a2")
    f.rect(8, 12, 28, 1, "a4")
    f.rect(8, 12, 1, 68, "a4")
    f.rect(11, 15, 22, 65, "X")
    veta(f, 12, 16, 20, 64, ("b1", "b2", "b3"), True, 5, 0.22)
    f.rect(14, 19, 16, 33, "X")
    # letrero de la puerta y zócalo
    f.rect(14, 57, 16, 17, "b0")
    f.rect(15, 58, 14, 15, "b1")
    f.rect(15, 72, 14, 1, "b3")
    f.rect(12, 76, 20, 3, "m1")
    f.rect(12, 76, 20, 1, "m3")
    f.rect(29, 54, 2, 4, "m2")
    f.punto(29, 54, "m4")
    # postes
    for x in (36, 220):
        f.rect(x, 8, 5, 73, "X")
        veta(f, x + 1, 8, 3, 71, ("a1", "a2", "a3"), True, x, 0.3)
        f.rect(x + 1, 8, 1, 71, "a4")
        f.rect(x - 1, 77, 7, 5, "X")
        f.rect(x, 78, 5, 3, "a2")
        f.rect(x, 78, 5, 1, "a4")
    # baranda de hierro
    for y, hh in ((61, 2), (76, 2)):
        f.rect(41, y, 179, hh, "n0")
    f.rect(41, 61, 179, 1, "n3")
    for x in range(44, 220, 6):
        f.rect(x, 63, 1, 13, "n0")
    for x in range(47, 220, 12):
        for a, b in ((0, -2), (-1, -1), (1, -1), (-2, 0), (2, 0), (-1, 1), (1, 1), (0, 2)):
            f.punto(x + a, 69 + b, "n1")
        f.punto(x, 69, "m2")
    # ventana derecha con libros
    f.rect(229, 20, 26, 36, "X")
    f.rect(230, 21, 24, 34, "a3")
    f.rect(230, 21, 24, 1, "a5")
    f.rect(230, 21, 1, 34, "a5")
    f.rect(232, 23, 20, 28, "X")
    # banca
    f.rect(47, 102, 170, 4, "n1")
    for x in range(47, 217):
        if trama(x, 106) < 0.5:
            f.punto(x, 106, "a0")
    for x in (54, 126, 196):
        f.rect(x, 95, 6, 12, "X")
        f.rect(x + 1, 95, 4, 11, "a1")
        f.rect(x + 1, 95, 1, 11, "a3")
    f.rect(47, 88, 162, 8, "X")
    veta(f, 48, 89, 160, 3, ("a3", "a4", "a5"), False, 3, 0.3)
    f.rect(48, 92, 160, 1, "a1")
    veta(f, 48, 93, 160, 2, ("a1", "a2", "a2"), False, 4, 0.3)
    # tapete de entrada
    for j in range(7):
        x0 = 6 - j // 2 - 1
        f.rect(x0, 83 + j, 32, 1, "m2" if j in (0, 6) else "b2" if j % 2 else "b1")
        f.rect(x0, 83 + j, 1, 1, "m2")
        f.rect(x0 + 31, 83 + j, 1, 1, "m2")
    f.rect(3, 90, 32, 1, "n1")
    # caja de libros y calabaza
    f.rect(224, 95, 27, 13, "X")
    f.rect(225, 96, 25, 11, "a2")
    for y in (96, 100, 104):
        f.rect(225, y, 25, 3, "a3")
        f.rect(225, y, 25, 1, "a4")
    f.rect(226, 96, 2, 11, "a1")
    f.rect(247, 96, 2, 11, "a1")
    x = 226
    for w, hh, c in (
        (4, 9, LIB[0]),
        (3, 7, LIB[1]),
        (4, 10, LIB[2]),
        (3, 8, LIB[3]),
        (4, 7, LIB[4]),
        (4, 9, LIB[1 if len(LIB) < 6 else 5]),
    ):
        f.rect(x - 1, 95 - hh - 1, w + 2, hh + 1, "X")
        f.rect(x, 95 - hh, w, hh, c[2])
        f.rect(x, 95 - hh, 1, hh, c[3])
        f.rect(x, 95 - hh + 2, w, 1, "m3")
        x += w
    f.rect(212, 99, 11, 8, "X")
    f.disco(217, 103, 5, "X")
    f.disco(217, 103, 4, "dc7f32")
    f.rect(212, 101, 11, 4, "dc7f32")
    f.rect(213, 101, 2, 4, "f2a550")
    f.rect(217, 99, 1, 8, "b45f22")
    f.rect(220, 100, 1, 6, "b45f22")
    f.rect(217, 96, 1, 3, "t1")
    for x, y in ((70, 84), (112, 85), (180, 83), (243, 90), (33, 104), (150, 108), (88, 110)):
        f.rect(x, y, 3, 1, "m2")
        f.punto(x + 1, y - 1, "m3")
        f.punto(x + 1, y + 1, "a0")
    tinte(f, mo, [(207, 26, 86), (243, 38, 56), (22, 36, 52)])
    # vidrios encendidos (después del tinte)
    ventlum(f, mo, 15, 20, 14, 31)
    f.rect(22, 20, 1, 31, "b1" if mo != "noche" else "b0")
    f.rect(15, 35, 14, 1, "b1" if mo != "noche" else "b0")
    f.rect(16, 40, 12, 7, "X")
    f.rect(17, 41, 10, 5, "c2")
    f.rect(18, 42, 8, 1, "b2")
    f.rect(19, 44, 6, 1, "b2")
    ventlum(f, mo, 233, 24, 18, 26)
    for b, sem in ((36, 5), (50, 8)):
        libros(f, 234, 250, b, 9, sem)
        f.rect(233, b, 18, 1, "a2")
    f.rect(242, 24, 1, 26, "a3")
    cj = Lienzo(W, 112)
    r = random.Random(4)
    cj.rect(227, 55, 30, 8, "X")
    cj.rect(228, 56, 28, 6, "a2")
    cj.rect(228, 56, 28, 1, "a4")
    cj.rect(228, 61, 28, 1, "a1")
    for x in range(228, 255, 2):
        cj.rect(x, 52 + r.randint(0, 2), 2, 3, r.choice(["t1", "t2", "m1"]))
    for x in range(229, 255, 4):
        cj.rect(x, 51 + r.randint(0, 2), 2, 2, r.choice(["m3", "m2", "b3", "c2"]))
    tinte(cj, mo, [(243, 38, 56)])
    f.pegar(cj, 0, 0)
    # toldo a rayas con festón
    t = Lienzo(W, 112)
    for x in range(W):
        k = (x + 4) // 10 % 2
        cs = ("b1", "b2", "b3") if not k else ("c0", "c1", "c2")
        q = (x + 4) % 10
        fe = 1 if q in (0, 9) else 2 if q in (1, 8) else 3
        t.rect(x, 0, 1, 8, cs[1])
        if trama(x, 2) < 0.5:
            t.punto(x, 1, cs[2])
        t.rect(x, 0, 1, 1, cs[2])
        t.rect(x, 5, 1, 1, cs[0])
        t.rect(x, 6, 1, fe + 1, cs[1])
        t.punto(x, 6 + fe + 1, cs[0])
        t.punto(x, 6 + fe + 2, "X")
        if q in (0, 9):
            t.rect(x, 6, 1, fe + 1, cs[0])
    # farol
    t.rect(207, 8, 1, 6, "X")
    t.rect(204, 14, 7, 1, "X")
    t.rect(203, 15, 9, 2, "X")
    t.rect(204, 15, 7, 1, "m1")
    t.rect(203, 17, 9, 10, "X")
    lu = mo in ("noche", "atardecer")
    t.rect(204, 17, 7, 9, "ffe09a" if lu else "cdd6cb")
    t.rect(206, 19, 3, 6, "fff6d6" if lu else "e6eadf")
    t.rect(204, 17, 1, 9, "f0b45a" if lu else "aab9b2")
    t.rect(204, 27, 7, 1, "m1")
    t.rect(205, 28, 5, 1, "X")
    tt = Lienzo(W, 112)
    tt.pegar(t, 0, 0)
    for y in range(14, 30):
        for x in range(200, 215):
            tt.p[x, y] = T
    tinte(tt, mo, [(207, 26, 86)])
    f.pegar(tt, 0, 0)
    f.pegar(t.img.crop((200, 14, 215, 30)), 200, 14)
    return f


# ================= visitas: la ventana grande de la librería
def encuentro(mo):
    f = Lienzo(W, 130)
    moteado(f, 0, 0, W, 82, PARED, 7)
    veta(f, 0, 0, W, 5, ("a0", "a1", "a2"), False, 1)
    f.rect(0, 4, W, 1, "a4")
    f.rect(0, 5, W, 1, "n1")
    friso(f, 0, W, 80, 130)
    for x in range(-6, W, 30):
        f.rect(x, 87, 26, 35, "a1")
        veta(
            f,
            max(0, x + 1),
            88,
            min(24, W - max(0, x + 1)) if x + 1 >= 0 else 24 + x + 1,
            33,
            ("a2", "a3", "a4"),
            True,
            x + 31,
            0.3,
        )
        f.rect(x + 1, 88, 24, 1, "a0")
        f.rect(x + 1, 88, 1, 33, "a1")
        f.rect(x, 121, 26, 1, "a5")
    # repisas de libros a los lados
    for x0 in (2, 238):
        f.rect(x0, 18, 20, 60, "n0")
        f.rect(x0, 18, 1, 60, "a4")
        f.rect(x0 + 19, 18, 1, 60, "a1")
        f.rect(x0 - 1 if x0 > 2 else 1, 17, 22, 1, "a5")
        for b, sm in ((37, 3), (56, 9), (75, 14)):
            libros(f, x0 + 1, x0 + 19, b, 14, sm + x0)
            f.rect(x0, b, 20, 1, "a4")
            f.rect(x0, b + 1, 20, 1, "a1")
        f.rect(x0, 77, 20, 1, "n1")
    # marco
    f.rect(27, 8, 206, 70, "a0")
    veta(f, 28, 9, 204, 68, ("a2", "a3", "a4"), True, 3, 0.3)
    f.rect(28, 9, 204, 1, "a5")
    f.rect(28, 9, 1, 68, "a5")
    f.rect(31, 11, 198, 66, "a0")
    for y in range(12, 77):
        for x in range(32, 228):
            f.p[x, y] = VACIO
    vit = ["dda544", "b95148", "6ba59a", "f0c765"]
    for x in range(32, 228):
        for y in range(12, 23):
            i = x - 32
            u = i % 28 - 14
            d = abs(u) + abs(y - 17) * 1.9
            if i % 28 == 0 or abs(d - 10.4) < 0.8:
                c = "n2"
            elif d < 4.4:
                c = vit[3]
            elif d < 5.4:
                c = "n3"
            elif d < 10.4:
                c = vit[0]
            else:
                c = vit[2] if u * (y - 17) > 0 else vit[1]
            f.punto(x, y, c)
    f.rect(32, 23, 196, 1, "a4")
    f.rect(32, 24, 196, 1, "a1")
    for x in (97, 162):
        f.rect(x, 25, 1, 52, "a4")
        f.rect(x + 1, 25, 1, 52, "a1")
    # cortinas
    for lado in (0, 1):
        for y in range(9, 79):
            t = (y - 9) / 70
            w = (
                19 - 10 * math.sin(min(1, (y - 9) / 45) * math.pi / 2) ** 2
                if y < 54
                else 9 + 6 * ((y - 54) / 25) ** 0.7
            )
            for i in range(round(w) + 1):
                u = i / w
                g = math.sin(u * 11 + lado * 0.6)
                c = "b3" if g > 0.55 else "b2" if g > -0.25 else "b1"
                if u > 0.94:
                    c = "b0"
                if y >= 76:
                    c = "m2" if y == 76 else "b1"
                f.punto(26 + i if not lado else 233 - i, y, c)
        x = 26 if not lado else 223
        f.rect(x, 52, 11, 1, "m3")
        f.rect(x, 53, 11, 2, "m2")
        f.rect(x, 55, 11, 1, "m0")
    f.rect(22, 7, 216, 1, "m3")
    f.rect(22, 8, 216, 1, "m1")
    f.rect(20, 6, 3, 4, "m2")
    f.rect(237, 6, 3, 4, "m2")
    f.rect(22, 78, 216, 1, "a5")
    f.rect(22, 79, 216, 1, "a3")
    f.rect(22, 80, 216, 1, "a0")
    # tetera, libros y una hoja en el alféizar
    for q, (w, c) in enumerate(((17, LIB[1]), (15, LIB[0]), (13, LIB[2]))):
        f.rect(46 + q, 75 - q * 3, w, 3, c[2])
        f.rect(46 + q, 75 - q * 3, w, 1, c[3])
        f.rect(46 + q + w - 1, 75 - q * 3, 1, 2, "c2")
    f.rect(202, 71, 9, 7, "X")
    f.rect(203, 72, 7, 5, "t2")
    f.rect(203, 72, 2, 5, "t3")
    f.rect(204, 70, 5, 1, "X")
    f.rect(211, 72, 2, 1, "X")
    f.rect(212, 73, 1, 2, "X")
    f.rect(211, 75, 2, 1, "X")
    tinte(f, mo, [(36, 20, 80), (224, 20, 80)])
    return f


def mascara(g, H):
    v = Lienzo(W, H)
    for y in range(H):
        for x in range(W):
            if not g.hay(x, y):
                v.punto(x, y, "ffffff")
    return v


def pantallas():
    for mo in M:
        b, e, p = balcon(mo), encuentro(mo), paisaje(mo, 74)
        if mo == "dia":
            mascara(b, 112).guardar(f"jardin/vidrio_{ID}.png")
            mascara(e, 130).guardar(f"encuentro/{ID}_vidrio.png")
        z = Lienzo(W, 112)
        z.pegar(p, 0, 8)
        z.pegar(b, 0, 0)
        z.img.convert("RGB").save(SALIDA / f"jardin/balcon_{ID}_{mo}.png")
        z = Lienzo(W, 130)
        z.pegar(p, 0, 10)
        z.pegar(e, 0, 0)
        z.img.convert("RGB").save(SALIDA / f"encuentro/{ID}_{mo}.png")
        z.img.convert("RGB").crop((0, 0, 260, 108)).save(SALIDA / f"pieza/{ID}/vista_{mo}.png")


def our_room():
    """Muebles recortados del fondo y las tres texturas que se repiten: pared, zócalo y piso."""
    f, c = fondo(), cortinas()
    (SALIDA / "cuarto2").mkdir(parents=True, exist_ok=True)
    for mo in M:
        v = Lienzo(360, 160)
        v.pegar(Image.open(SALIDA / f"pieza/{ID}/cielo_{mo}.png").convert("RGBA"), 80, 18)
        v.pegar(f, 0, 0)
        v.pegar(c, 0, 0)
        for y in range(160):
            for x in range(360):
                if not (c.hay(x, y) or 72 <= x < 155 and 12 <= y < 88 or 69 <= x < 157 and 86 <= y < 118):
                    v.p[x, y] = VACIO
        sufijo = "" if mo == "dia" else "_" + mo
        v.img.crop((64, 10, 163, 118)).save(SALIDA / f"cuarto2/{ID}_ventana{sufijo}.png")
    librero = f.img.copy()
    librero.paste(librero.crop((154, 40, 158, 74)), (154, 84))
    librero.crop((154, 10, 246, 118)).save(SALIDA / f"cuarto2/{ID}_librero.png")
    t = Lienzo(372, 160)
    fichero(t)
    t.rect(361, 82, 1, 36, "n1")
    izq, arriba, der, _ = t.img.getbbox()
    t.img.crop((izq, arriba, der, 118)).save(SALIDA / f"cuarto2/{ID}_fichero.png")
    t = Lienzo(48, 40)
    moteado(t, 0, 0, 48, 40, PARED, 3)
    t.guardar(f"cuarto2/pared_{ID}.png")
    t = Lienzo(26, 26)
    veta(t, 0, 0, 26, 26, ("a1", "a2", "a3"), True, 2, 0.28)
    t.rect(0, 0, 26, 1, "a5")
    t.rect(0, 1, 26, 2, "a3")
    t.rect(0, 3, 26, 1, "a0")
    t.rect(4, 5, 18, 16, "a1")
    veta(t, 5, 6, 16, 14, ("a2", "a3", "a4"), True, 9, 0.3)
    t.rect(5, 6, 16, 1, "a1")
    t.rect(4, 20, 18, 1, "a4")
    t.rect(0, 6, 1, 16, "a0")
    t.rect(1, 6, 1, 16, "a4")
    t.rect(0, 22, 26, 1, "a4")
    t.rect(0, 23, 26, 2, "a1")
    t.rect(0, 25, 26, 1, "n1")
    t.guardar(f"cuarto2/zocalo_{ID}.png")
    t = Lienzo(64, 42)
    for j in range(6):
        y = j * 7
        for i, w0 in enumerate((0, 32)):
            x = (w0 + j * 13) % 64
            for d in (0, -64):
                for yy in range(7):
                    for xx in range(32):
                        X = x + xx + d
                        if 0 <= X < 64:
                            t.punto(X, y + yy, "a3" if (j + i * 2) % 3 == 0 and trama(X, yy) < 0.55 else "a2")
                if 0 <= x + d < 64:
                    t.rect(x + d, y, 1, 7, "a0")
            t.rect((x + 8) % 50, y + 2, 11, 1, "a1")
            t.rect((x + 19) % 50, y + 4, 9, 1, "a3")
        t.rect(0, y, 64, 1, "a3")
        t.rect(0, y + 6, 64, 1, "a0")
        for i in (0, 32):
            t.rect((i + j * 13) % 64, y, 1, 7, "a0")
    t.guardar(f"cuarto2/piso_{ID}.png")


def tienda():
    """Miniatura de la tienda: un recorte de la ventana a tamaño real, sin reducir."""
    v = Lienzo(360, 160)
    v.pegar(Image.open(SALIDA / f"pieza/{ID}/cielo_dia.png").convert("RGBA"), 80, 18)
    v.pegar(fondo(), 0, 0)
    v.pegar(cortinas(), 0, 0)
    (SALIDA / "tienda").mkdir(parents=True, exist_ok=True)
    v.img.crop((67, 23, 159, 75)).save(SALIDA / f"tienda/cuarto_{ID}.png")


if __name__ == "__main__":
    pantallas()
    our_room()
    tienda()
