"""Dibuja el cuarto: fondo.png, cortinas.png y las cuatro capas de la ventana en cada momento.

Uso: python3 cuarto.py"""

from paleta import *


def rombo(f, cx, cy, r, cs):
    for i, c in enumerate(cs):
        R = r - i * 2
        for y in range(-R, R + 1):
            for x in range(-R * 2, R * 2 + 1):
                if abs(x) / 2 + abs(y) <= R:
                    f.punto(cx + x, cy + y, c)


def fichero(f):
    """Esquina derecha: fichero de biblioteca con un ginkgo. También es una pieza de Our Room."""
    f.rect(328, 82, 32, 36, "n1")
    veta(f, 329, 83, 31, 34, ("a1", "a2", "a3"), False, 9)
    f.rect(327, 80, 33, 1, "a5")
    f.rect(327, 81, 33, 1, "a3")
    f.rect(327, 82, 33, 1, "a0")
    for r_ in range(4):
        for c_ in range(3):
            x = 331 + c_ * 10
            y = 85 + r_ * 8
            f.rect(x, y, 9, 7, "n2")
            f.rect(x + 1, y + 1, 7, 5, "a3")
            f.rect(x + 1, y + 1, 7, 1, "a4")
            f.rect(x + 2, y + 2, 5, 2, "c1")
            f.punto(x + 4, y + 4, "m3")
            f.punto(x + 4, y + 5, "m0")
    for j, w in enumerate((18, 18, 16, 16, 15, 14, 14, 13, 12)):
        f.rect(346 - w // 2, 71 + j, w, 1, "b2")
        f.rect(346 - w // 2, 71 + j, 2, 1, "b3")
        f.rect(346 - w // 2 + w - 3, 71 + j, 3, 1, "b1")
    f.rect(336, 70, 20, 2, "b3")
    f.rect(337, 72, 18, 1, "b0")
    f.linea([(346, 70), (345, 58), (348, 44), (345, 32)], "n3", 2)
    f.linea([(345, 58), (337, 47), (334, 40)], "n3", 1)
    f.linea([(347, 50), (355, 42), (357, 36)], "n3", 1)
    f.linea([(346, 62), (354, 56)], "n3", 1)
    r = random.Random(9)
    hj = []
    for cx, cy, R in ((345, 30, 9), (335, 39, 7), (355, 34, 7), (339, 49, 5), (353, 51, 6), (346, 40, 7)):
        for _ in range(int(R * R * 0.55)):
            a = r.random() * 6.28
            q = R * math.sqrt(r.random())
            hj.append((round(cx + q * math.cos(a) * 1.1), round(cy + q * math.sin(a) * 0.9), cy))
    hj.sort(key=lambda t: -t[1])
    for x, y, cy in hj:
        k = r.random()
        c = (
            ("m1", "m0")
            if y > cy + 3
            else ("m3", "m2") if k < 0.55 else ("m2", "m1") if k < 0.9 else ("m4", "m2")
        )
        f.rect(x - 1, y, 3, 1, c[0])
        f.punto(x, y + 1, c[1])
        f.punto(x - 1, y - 1 if k < 0.5 else y + 1, c[0])
    for x, y in ((331, 79), (338, 79), (358, 116), (330, 116)):
        f.rect(x, y, 3, 1, "m2")
        f.punto(x + 1, y - 1, "m3")


def fondo():
    f = Lienzo(360, 160)
    rn = random.Random(12)
    # --- pared
    for y in range(10, 94):
        for x in range(360):
            f.punto(x, y, "p1")
    for _ in range(1500):
        x, y = rn.randrange(360), rn.randrange(10, 94)
        c = rn.choice(["p0", "p2", "p2", "p3", "p0"])
        f.rect(x, y, rn.choice([1, 1, 2]), 1, c)
    for y in range(10, 20):
        for x in range(360):
            if trama(x, y) < 0.8 - (y - 10) * 0.09:
                f.punto(x, y, "p0" if y > 12 else "86a0a6")
    # --- techo de vigas
    veta(f, 0, 0, 360, 10, ("a0", "a1", "a2"), False, 1)
    f.rect(0, 7, 360, 1, "a3")
    f.rect(0, 8, 360, 2, "n1")
    f.rect(0, 0, 360, 1, "n1")
    for x in range(8, 360, 44):
        veta(f, x, 0, 12, 12, ("a1", "a2", "a3"), True, x)
        f.rect(x, 0, 1, 12, "a4")
        f.rect(x + 11, 0, 1, 12, "n1")
        f.rect(x, 11, 12, 1, "n2")
        f.rect(x + 1, 12, 11, 1, "86a0a6")
    # --- friso de madera
    veta(f, 0, 93, 360, 25, ("a1", "a2", "a3"), True, 2, 0.28)
    f.rect(0, 92, 360, 1, "a5")
    f.rect(0, 93, 360, 2, "a3")
    f.rect(0, 95, 360, 1, "a0")
    f.rect(0, 114, 360, 1, "a4")
    f.rect(0, 115, 360, 2, "a1")
    f.rect(0, 117, 360, 1, "n1")
    for x in range(-4, 360, 26):
        f.rect(x, 96, 1, 18, "a0")
        f.rect(x + 1, 96, 1, 18, "a4")
        f.rect(x + 5, 99, 17, 12, "a1")
        veta(f, x + 6, 100, 15, 10, ("a2", "a3", "a4"), True, x + 9, 0.3)
        f.rect(x + 6, 100, 15, 1, "a1")
        f.rect(x + 5, 110, 17, 1, "a4")
    # --- piso: duela
    y = 118
    for j, hh in enumerate((5, 6, 7, 8, 8, 9)):
        largo = 62 + j * 5
        for i in range(8):
            x = -30 + (j * 53) % 70 + (i - 1) * largo
            izq, der = max(0, x), min(360, x + largo)
            if der <= izq:
                continue
            rampa = [("a1", "a2", "a3"), ("a1", "a2", "a2"), ("a1", "a3", "a3")][(i * 2 + j) % 3]
            veta(f, izq, y, der - izq, min(hh, 160 - y), rampa, False, j * 9 + i, 0.3)
            if x >= 0:
                f.rect(x, y, 1, hh, "a0")
        f.rect(0, y, 360, 1, "a3")
        f.rect(0, y + hh - 1, 360, 1, "a0")
        y += hh
    for x in range(360):
        f.punto(x, 118, "n1")
        for y in range(119, 123):
            if trama(x, y) < 0.75 - (y - 119) * 0.2:
                f.punto(x, y, "a0")
    # --- tapete persa
    top, bot = 125, 152
    for y in range(top, bot):
        t = (y - top) / (bot - top - 1)
        x0 = round(81 - 12 * t)
        x1 = round(236 + 12 * t)
        e = min(y - top, bot - 1 - y)
        for x in range(x0, x1 + 1):
            d = min(x - x0, x1 - x)
            k = min(d / 1.6, e)
            if d == 0 or e == 0:
                c = "n0"
            elif k < 2:
                c = "b0"
            elif k < 3:
                c = "m2"
            elif k < 6:
                c = "t0"
                q = (x - 158) // 1
                if k >= 3.5 and k < 5.5 and (x + y) % 6 in (0, 1):
                    c = "m2" if (x + y) % 6 == 0 else "b3"
            elif k < 7:
                c = "m2"
            else:
                c = "b1" if trama(x, y) < 0.75 else "b2"
            f.punto(x, y, c)

    for cx in (105, 132, 159, 186, 213):
        rombo(f, cx, 139, 5, ("m2", "t1", "c1"))
    for cx in (118, 146, 173, 200):
        for a, b, c in (
            (0, 0, "m3"),
            (-1, -1, "b3"),
            (1, -1, "b3"),
            (-1, 1, "b3"),
            (1, 1, "b3"),
            (0, -3, "t2"),
            (0, 3, "t2"),
        ):
            f.punto(cx + a, 139 + b, c)
    for x in range(70, 249, 3):
        f.rect(x, 152, 1, 2, "c1")
    # cojín horneado (misma forma que los cuartos viejos)
    B = 196
    f.rect(B - 26, 136, 53, 1, "b0")
    for y in range(124, 136):
        a = 21 + (y - 124) * 0.5 if y <= 133 else 26 if y == 134 else 25
        l_, r_ = math.floor(B - a), math.ceil(B + a) if y <= 133 else B + int(a)
        for x in range(l_, r_ + 1):
            f.punto(x, y, "m2" if y < 129 else "m1" if y < 133 else "m0")
        if y < 133:
            f.punto(l_, y, "m1")
            f.punto(r_, y, "m1")
    f.rect(B - 20, 124, 41, 1, "m3")
    f.rect(B - 23, 129, 47, 1, "m3")
    f.rect(B - 21, 123, 1, 1, "b2")
    f.rect(B + 21, 123, 1, 1, "b2")
    f.punto(B - 27, 134, "b2")
    f.punto(B + 26, 134, "b2")
    for x in range(B - 18, B + 19, 6):
        f.punto(x, 127, "m4")
        f.punto(x + 3, 126, "m1")
    # --- puerta de la librería (izquierda)
    f.rect(0, 12, 29, 106, "n1")
    veta(f, 0, 13, 27, 105, ("b0", "b1", "b2"), True, 5, 0.25)
    f.rect(27, 12, 2, 106, "a3")
    f.rect(26, 12, 1, 106, "a0")
    f.rect(0, 12, 28, 1, "a4")
    f.rect(2, 19, 21, 56, "n1")
    for y in range(20, 74):
        for x in range(3, 22):
            f.punto(x, y, "7f9ea3" if trama(x, y) < 0.4 + (y - 20) / 110 else "93b1b2")
    for k in range(17):
        f.punto(5 + k, 45 - k, "c6d8d4")
        f.punto(6 + k, 45 - k, "aec6c5")
    f.rect(12, 20, 1, 54, "b1")
    f.rect(3, 38, 19, 1, "b1")
    f.rect(4, 50, 15, 9, "n1")
    f.rect(5, 51, 13, 7, "c2")
    f.rect(7, 53, 9, 1, "b2")
    f.rect(8, 55, 7, 1, "n4")
    f.punto(8, 48, "n1")
    f.punto(14, 48, "n1")
    f.punto(9, 47, "n1")
    f.punto(13, 47, "n1")
    f.punto(11, 46, "n1")
    f.rect(3, 80, 20, 30, "b0")
    f.rect(4, 81, 18, 28, "b1")
    f.rect(4, 81, 18, 1, "b0")
    f.rect(4, 108, 18, 1, "b3")
    f.rect(23, 82, 2, 5, "m2")
    f.punto(23, 82, "m4")
    f.rect(20, 14, 5, 1, "m1")
    f.rect(21, 15, 3, 2, "m2")
    f.rect(20, 17, 5, 1, "m3")
    f.punto(22, 18, "m0")
    # --- muro de madera y librero central
    veta(f, 155, 11, 90, 107, ("n1", "n2", "n3"), True, 8, 0.42)
    for x in range(158, 243, 12):
        f.rect(x, 12, 1, 44, "n1")
        f.rect(x + 1, 12, 1, 44, "n4")
    f.rect(154, 10, 92, 2, "n1")
    f.rect(154, 12, 92, 2, "a2")
    f.rect(154, 12, 92, 1, "a4")
    for x in (154, 242):
        veta(f, x, 12, 4, 106, ("a1", "a2", "a3"), True, x)
        f.rect(x, 12, 1, 106, "a4")
        f.rect(x + 3, 12, 1, 106, "n1")
    for y in (14, 15):
        for x in range(158, 242):
            if trama(x, y) < 0.8 - (y - 14) * 0.4:
                f.punto(x, y, "n1")
    f.rect(158, 60, 84, 58, "n0")
    f.rect(158, 55, 84, 1, "n1")
    f.rect(158, 56, 84, 1, "a5")
    veta(f, 158, 57, 84, 2, ("a2", "a3", "a4"), False, 4)
    f.rect(158, 59, 84, 1, "a0")
    f.rect(158, 60, 84, 1, "n0")
    for b, s in ((78, 31), (97, 77), (116, 45)):
        libros(f, 160, 241, b, 14 if b < 116 else 15, s, ((196, 199),))
        f.rect(158, b, 84, 1, "a4")
        f.rect(158, b + 1, 84, 1, "a2")
        f.rect(158, b + 2, 84, 1, "n1")
    f.rect(196, 60, 1, 57, "a3")
    f.rect(197, 60, 1, 57, "a2")
    f.rect(198, 60, 1, 57, "n1")
    for x, y in ((163, 79), (176, 79), (204, 79), (222, 79), (163, 98), (180, 98), (206, 98), (226, 98)):
        f.rect(x, y - 1, 6, 2, "c1")
        f.rect(x + 1, y, 4, 1, "n3")
    # escalera corrediza apoyada
    f.rect(158, 17, 84, 1, "m2")
    f.rect(158, 18, 84, 1, "m0")
    for y in range(16, 118):
        a = 228 - (y - 16) * 0.09
        b_ = 239 - (y - 16) * 0.02
        for q, (c1, c2) in ((a, ("a5", "a2")), (b_, ("a4", "a1"))):
            f.punto(round(q), y, c1)
            f.punto(round(q) + 1, y, c2)
        if y % 10 == 4:
            f.rect(round(a) + 2, y, round(b_) - round(a) - 2, 1, "a5")
            f.rect(round(a) + 2, y + 1, round(b_) - round(a) - 2, 1, "a2")
    f.rect(227, 15, 4, 2, "m2")
    f.rect(238, 15, 4, 2, "m2")
    # --- ventana
    f.rect(72, 12, 83, 76, "a0")
    veta(f, 73, 13, 81, 74, ("a2", "a3", "a4"), True, 3, 0.3)
    f.rect(73, 13, 81, 1, "a5")
    f.rect(73, 14, 1, 72, "a5")
    f.rect(78, 16, 71, 64, "a0")
    f.rect(79, 17, 69, 62, "a2")

    for y in range(18, 79):  # hueco del vidrio: transparente, la app pinta la vista detrás
        for x in range(80, 147):
            f.p[x, y] = VACIO
    # travesaño con vitral
    f.rect(80, 29, 67, 1, "a0")
    f.rect(80, 30, 67, 1, "a4")
    f.rect(80, 31, 67, 1, "a1")
    vit = ["dda544", "b95148", "6ba59a", "f0c765", "8ca35f"]
    for i in range(67):
        for j in range(11):
            X = 80 + i
            Y = 18 + j
            u = i % 22 - 11
            d = abs(u) + abs(j - 5) * 1.6
            if i % 22 == 0:
                c = color("n2")
            elif abs(d - 8.4) < 0.75:
                c = color("n2")
            elif d < 8.4:
                c = color(vit[3] if d < 3.4 else vit[0], 205)
                if abs(d - 3.6) < 0.6:
                    c = color("n3")
            else:
                c = color(vit[2] if u * (j - 5) > 0 else vit[1], 190)
            f.p[X, Y] = c
    for x in (102, 124):
        f.rect(x, 32, 1, 47, "a4")
        f.rect(x + 1, 32, 1, 47, "a1")
    f.rect(80, 55, 67, 1, "a4")
    f.rect(80, 56, 67, 1, "a1")
    # --- mueble bajo la ventana
    f.rect(69, 86, 88, 2, "a5")
    f.rect(69, 88, 88, 1, "a3")
    f.rect(69, 89, 88, 1, "a0")
    veta(f, 70, 90, 86, 28, ("a1", "a2", "a3"), False, 6)
    f.rect(70, 90, 1, 28, "a4")
    f.rect(155, 90, 1, 28, "a0")
    for x in (74, 115):
        f.rect(x, 92, 37, 23, "n0")
        libros(f, x + 1, x + 36, 102, 8, x + 3)
        f.rect(x, 102, 37, 1, "a4")
        f.rect(x, 103, 37, 1, "a1")
        libros(f, x + 1, x + 36, 115, 9, x + 8)
        for i in range(37):
            if i % 2 == 0:
                f.punto(x + i, 92, "n1")
    f.rect(70, 115, 86, 1, "a4")
    f.rect(70, 116, 86, 2, "n1")
    # lámpara de lectura (pantalla clara: la app la hace brillar)
    f.rect(80, 85, 13, 1, "n1")
    f.rect(81, 84, 11, 1, "m2")
    f.rect(83, 83, 7, 1, "m3")
    f.rect(86, 75, 1, 8, "m2")
    f.rect(87, 75, 1, 8, "m0")
    for j, (w) in enumerate((7, 9, 11, 12, 13, 14, 15, 15)):
        f.rect(86 - w // 2, 67 + j, w, 1, "f3e2b4")
        f.rect(86 - w // 2, 67 + j, 1, 1, "fff6d6")
        f.rect(86 - w // 2 + w - 2, 67 + j, 2, 1, "d9bd84")
    f.rect(79, 74, 15, 1, "c98f58")
    f.punto(90, 76, "m3")
    f.punto(90, 77, "m2")
    # florero con rama de ginkgo
    for j, w in enumerate((3, 3, 5, 7, 8, 9, 9, 8, 7, 6, 5)):
        f.rect(105 - w // 2, 75 + j, w, 1, "t1")
        f.punto(105 - w // 2, 75 + j, "t3")
        f.punto(105 - w // 2 + w - 1, 75 + j, "t0")
    f.rect(101, 80, 3, 1, "t3")
    f.linea([(105, 75), (104, 68), (107, 60), (105, 52)], "n3", 1)
    f.linea([(104, 68), (99, 62), (97, 57)], "n3", 1)
    f.linea([(106, 63), (112, 58), (114, 53)], "n3", 1)
    for x, y in (
        (97, 56),
        (100, 61),
        (96, 60),
        (105, 50),
        (102, 54),
        (108, 55),
        (114, 51),
        (112, 56),
        (116, 55),
        (109, 60),
        (103, 65),
    ):
        f.rect(x - 1, y, 4, 1, "m2")
        f.rect(x, y - 1, 2, 1, "m3")
        f.rect(x - 1, y - 1, 1, 1, "m1")
        f.rect(x, y + 1, 2, 1, "m1")
        f.punto(x + 1, y, "m3")
    # --- esquina derecha
    fichero(f)
    # guirnalda de hojas sobre la pared derecha
    for x in range(246, 328):
        y = 14 + round(5 * math.sin(math.pi * ((x - 246) % 41) / 41))
        f.punto(x, y, "n3")
        if (x - 246) % 7 == 3:
            c = [("b3", "b2"), ("m2", "m1"), ("m3", "m2"), ("a4", "a3")][((x - 246) // 7) % 4]
            if not 233 < x < 260:
                f.rect(x - 1, y + 1, 3, 2, c[0])
                f.punto(x, y + 3, c[1])
                f.punto(x - 1, y + 2, c[1])
    # hojas en el piso
    for x, y in ((40, 128), (52, 141), (262, 126), (300, 146), (318, 133), (280, 152), (20, 150)):
        f.rect(x, y, 3, 1, "m2")
        f.punto(x + 1, y - 1, "m3")
        f.punto(x + 1, y + 1, "a0")
    return f


def cortinas():
    c = Lienzo(360, 160)
    for lado in (0, 1):
        for y in range(13, 90):
            t = (y - 13) / 76
            if y < 62:
                w = 13 - 7 * math.sin(min(1, (y - 13) / 49) * math.pi / 2) ** 2
            else:
                w = 6 + 4.5 * ((y - 62) / 27) ** 0.7
            for i in range(round(w) + 1):
                u = i / max(1, w)
                g = math.sin(u * 9 + (0.6 if lado else 0))
                col = "b3" if g > 0.55 else "b2" if g > -0.25 else "b1"
                if u > 0.93:
                    col = "b0"
                if y >= 87:
                    col = "m2" if y == 87 else "b1"
                x = 70 + i if not lado else 156 - i
                c.punto(x, y, col)
        x = 70 if not lado else 149
        c.rect(x, 60, 8, 1, "m3")
        c.rect(x, 61, 8, 2, "m2")
        c.rect(x, 63, 8, 1, "m0")
        q = x + 6 if not lado else x + 1
        c.rect(q, 64, 1, 5, "m2")
        c.punto(q, 69, "m3")
    c.rect(66, 11, 95, 1, "m3")
    c.rect(66, 12, 95, 1, "m1")
    c.rect(66, 13, 95, 1, "m0")
    c.rect(64, 10, 3, 4, "m2")
    c.rect(160, 10, 3, 4, "m2")
    c.punto(64, 10, "m4")
    c.punto(160, 10, "m4")
    for x in (71, 75, 79, 82, 144, 147, 151, 155):
        c.punto(x, 13, "m4")
    return c


def ventana():
    """Capas de 75x69: 4 px de margen por lado para que la vista se mueva detrás del vidrio."""
    WW, HH = 75, 69
    for mo, m in M.items():
        capas = []
        s = Lienzo(WW, HH)
        g = m["g"]
        n = len(g)
        for y in range(HH):
            for x in range(WW):
                t = min(0.999, y / 40) * (n - 1)
                k = int(t)
                fr = max(0, min(1, (t - k - 0.5) * 2.4 + 0.5))
                s.punto(x, y, g[min(n - 1, k + (1 if fr > trama(x, y) else 0))])
        if mo == "noche":
            r = random.Random(3)
            for _ in range(24):
                s.punto(r.randrange(WW), r.randrange(30), r.choice(["c8d2f4", "8792c4"]))
        ax, ay, ar, ac = dict(
            dia=(41, 21, 0, ""),
            amanecer=(37, 30, 5, "fff1c8"),
            atardecer=(37, 31, 6, "fff0b0"),
            noche=(37, 21, 4, "fbf3d2"),
        )[mo]
        if ar:
            for y in range(HH):
                for x in range(WW):
                    d = math.hypot(x - ax, y - ay)
                    if ar < d < ar + 5 and trama(x, y) < 0.5 * (1 - (d - ar) / 5):
                        s.punto(x, y, ac if mo != "noche" else "7f88b8")
            s.disco(ax, ay, ar, ac)
        s.guardar(f"pieza/{ID}/ventana/cielo_{mo}.png")
        capas.append(s)
        s = Lienzo(WW, HH)  # colinas y pagoda
        for x in range(WW):
            a = round(36 + 2.5 * math.sin(x / 9 + 1) + 1.5 * math.sin(x / 4))
            b = round(40 + 2 * math.sin(x / 7 + 3))
            s.rect(x, a, 1, HH - a, m["hl"][0])
            s.rect(x, b, 1, HH - b, m["hl"][1])
        px_ = 44
        for j, (w) in enumerate((1, 1, 5, 3, 7, 5, 9, 7, 11)):
            s.rect(px_ - w // 2, 26 + j, w, 1, m["hl"][1])
        s.rect(px_ - 3, 35, 7, 4, m["hl"][1])
        s.guardar(f"pieza/{ID}/ventana/lejos_{mo}.png")
        capas.append(s)
        s = Lienzo(WW, HH)  # casas y calle en perspectiva
        vent = []

        def casa(x, y, w, c, sem):
            r = random.Random(sem)
            s.rect(x, y, w, 56 - y, c[0])
            s.rect(x + w - 2, y, 2, 56 - y, c[1])
            s.rect(x - 1, y - 1, w + 2, 1, m["tj"][1])
            s.rect(x, y - 2, w, 1, m["tj"][0])
            s.rect(x + 1, y - 3, w - 2, 1, m["tj"][0])
            for yy in range(y + 3, 48, 6):
                for xx in range(x + 2, x + w - 3, 5):
                    on = m["lu"] and r.random() < (0.75 if mo == "noche" else 0.5)
                    s.rect(xx, yy, 2, 3, m["v"] if (on or not m["lu"]) else c[1])
            s.rect(x + 1, 49, w - 3, 1, m["pi"] if sem % 2 else m["tj"][0])
            s.rect(x + 1, 50, w - 3, 1, c[1])
            s.rect(x + 2, 51, w - 5, 4, m["v"])

        casa(0, 30, 13, m["cs"][0], 1)
        casa(13, 34, 11, m["cs"][1], 2)
        casa(24, 38, 8, m["cs"][2], 4)
        casa(62, 29, 13, m["cs"][2], 5)
        casa(52, 34, 10, m["cs"][0], 6)
        casa(46, 38, 6, m["cs"][1], 8)
        s.rect(0, 56, WW, 1, m["ac"])
        for y in range(56, HH):
            for x in range(WW):
                t = (y - 56) / 12
                L0, L1 = 32 - 22 * t, 45 + 22 * t
                if y == 56 and not L0 < x < L1:
                    continue
                s.punto(
                    x,
                    y,
                    (
                        m["cl"][1]
                        if L0 < x < L1 and trama(x, y) < 0.4
                        else (
                            m["cl"][0]
                            if L0 < x < L1
                            else m["ac"] if abs(x - L0) > 1 and abs(x - L1) > 1 else m["tr"][1]
                        )
                    ),
                )
        r = random.Random(6)
        for _ in range(40):
            x, y = r.randrange(WW), r.randrange(57, HH)
            s.rect(x, y, r.choice([1, 2, 2]), 1, r.choice(m["hj"][:3]))
        # hilera lejana de copas
        for cx, cy, R in ((20, 40, 6), (29, 43, 4), (55, 40, 6), (47, 43, 4)):
            s.rect(cx, cy, 1, 56 - cy, m["tr"][0])
            q = random.Random(cx)
            for y in range(-R, R + 1):
                for x in range(-R, R + 1):
                    if x * x + y * y * 1.3 <= R * R + q.random() * 3:
                        v = (y + R) / (2 * R) + (trama(cx + x, cy + y) - 0.5) * 0.6 + x * 0.02
                        s.punto(
                            cx + x,
                            cy + y - 2,
                            m["hj"][2] if v < 0.3 else m["hj"][1] if v < 0.72 else m["hj"][0],
                        )
        s.guardar(f"pieza/{ID}/ventana/medio_{mo}.png")
        capas.append(s)
        s = Lienzo(WW, HH)  # plátanos cercanos, farola, bici

        def tronco(x0, w, ram):
            for y in range(8, 64):
                ww = w + (2 if y > 60 else 1 if y > 56 else 0)
                for i in range(ww):
                    c = m["tr"][1] if i < ww * 0.35 else m["tr"][0] if i < ww * 0.75 else m["tr"][2]
                    if ((x0 + i) * 5 + y // 3 * 7) % 11 < 3:
                        c = m["tr"][1] if c != m["tr"][1] else m["ac"]
                    s.punto(x0 + i - (ww - w) // 2, y, c)
            for pts in ram:
                s.linea(pts, m["tr"][2], 2)

        tronco(9, 5, [[(12, 30), (20, 20), (25, 14)], [(10, 26), (3, 16)]])
        tronco(63, 5, [[(64, 32), (56, 22), (51, 15)], [(66, 26), (72, 18)]])
        q = random.Random(2)
        man = []
        for cx, cy, R in (
            (4, 14, 8),
            (14, 10, 9),
            (24, 11, 7),
            (20, 19, 5),
            (72, 14, 8),
            (62, 10, 9),
            (52, 11, 7),
            (56, 19, 5),
            (38, 6, 6),
            (30, 5, 6),
            (46, 5, 6),
            (3, 24, 5),
            (73, 25, 5),
        ):
            for y in range(-R, R + 1):
                for x in range(-R, R + 1):
                    d = (x * x + y * y * 1.25) / (R * R)
                    if d <= 1 + q.uniform(-0.35, 0.18):
                        v = (
                            (y + R) / (2 * R)
                            + (trama(cx + x, cy + y) - 0.5) * 0.5
                            + q.uniform(-0.16, 0.16)
                            + (0.1 if x > R * 0.3 else 0)
                        )
                        s.punto(
                            cx + x,
                            cy + y,
                            (
                                m["hj"][3]
                                if v < 0.12
                                else m["hj"][2] if v < 0.42 else m["hj"][1] if v < 0.75 else m["hj"][0]
                            ),
                        )
        po = m["po"]
        s.rect(54, 34, 1, 28, po)
        s.rect(53, 60, 3, 3, po)
        s.rect(53, 28, 3, 5, m["lu"] or m["ac"])
        s.rect(52, 27, 5, 1, po)
        s.rect(53, 26, 3, 1, po)
        s.rect(52, 33, 5, 1, po)
        for cx, w in ((12, 15), (66, 15)):
            for i in range(w):
                a = 1 + round(1.6 * math.sin(math.pi * i / w))
                for j in range(a):
                    s.punto(cx - w // 2 + i, 63 - j, m["hj"][(i * 5 + j * 3) % 3])
        s.rect(0, 64, WW, 1, m["tr"][1])
        s.rect(0, 65, WW, 4, m["ac"])
        for x in range(3, WW, 9):
            s.rect(x, 65, 1, 4, m["tr"][1])
        r = random.Random(8)
        for _ in range(18):
            s.rect(r.randrange(WW), r.randrange(64, HH), 2, 1, r.choice(m["hj"][:3]))
        s.guardar(f"pieza/{ID}/ventana/cerca_{mo}.png")
        capas.append(s)
        z = Lienzo(WW, HH)
        for capa in capas:
            z.pegar(capa, 0, 0)
        z.img.crop((4, 4, 71, 65)).save(SALIDA / f"pieza/{ID}/cielo_{mo}.png")


if __name__ == "__main__":
    fondo().guardar(f"pieza/{ID}/fondo.png")
    cortinas().guardar(f"pieza/{ID}/cortinas.png")
    ventana()
