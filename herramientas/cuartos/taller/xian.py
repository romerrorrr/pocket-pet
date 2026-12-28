"""Xi'an courtyard inn: ladrillo claro, madera cinabrio y una ventana de arco con papel picado rojo."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "24140f"
L = ("c8a884", "dcc09a", "e8d0ac", "f2e0c0")  # ladrillo claro
G = ("5c6468", "747e82", "8e989a", "a8b2b2", "c4ccc8")  # ladrillo gris
R = ("6e1c18", "9c2c22", "c8402e", "e4684a", "f49a76")  # cinabrio
M = ("3c2016", "5c3422", "804a30", "a86a44", "cc9464")  # nogal
O = ("8a5e1c", "d49c34", "f8d878")
N = ("b85018", "e87c28", "fcae58")  # caqui
P = ("e4d4b4", "f6ecd4", "fffaea")  # papel
V = ("44643c", "648850", "8cac68", "b4cc88")
A = ("24525c", "38808a", "68b0b0", "a4d8d0")  # verde azulado de las vigas pintadas


def corte(l, x, y, c=R[2], t=0):
    """Papel recortado de 11x11."""
    F = (
        ("..#..#..#..", ".###.#.###.", "#..#####..#", ".#..###..#.", "..#######..", "#####.#####", "..#######..", ".#..###..#.", "#..#####..#", ".###.#.###.", "..#..#..#.."),
        ("....###....", "..#######..", ".##.#.#.##.", ".#.#####.#.", "###.#.#.###", "#.###.###.#", "###.#.#.###", ".#.#####.#.", ".##.#.#.##.", "..#######..", "....###...."),
        (".#.......#.", "###.....###", "####...####", ".####.####.", "..#######..", "...#.#.#...", "..#######..", ".##.###.##.", "#...###...#", "...##.##...", "..##...##.."),
    )[t]
    for j, f in enumerate(F):
        for i, q in enumerate(f):
            if q == "#":
                l.punto(x + i, y + j, c)


def caqui(l, x, y, r=3):
    l.disco(x, y, r, N[1])
    l.rect(x - 1, y - r + 1, 2, 1, N[2])
    l.punto(x - 1, y - r + 2, N[2])
    l.rect(x - r + 1, y + r - 1, r * 2 - 1, 1, N[0])
    l.rect(x - 1, y - r - 1, 3, 1, V[0])


def ristra(l, x, y, n, tipo):
    l.rect(x, y, 1, n * 5, O[0])
    for k in range(n):
        yy = y + 3 + k * 5
        if tipo == "chile":
            for a in (-2, 0, 2):
                l.rect(x + a, yy + abs(a) // 2, 1, 4, R[2] if a < 2 else R[1])
                l.punto(x + a, yy + abs(a) // 2, V[2])
        elif tipo == "maiz":
            for a, c in ((-3, O[1]), (0, O[2]), (2, O[1])):
                l.rect(x + a, yy, 2, 4, c)
                l.punto(x + a, yy + 1, "fff4b8")
                l.punto(x + a + 1, yy + 3, O[0])
        else:
            caqui(l, x, yy + 1, 2)


class Xian(Cuarto):
    id = "xian"
    X = X
    foco = 92
    horizonte = 46
    sol = (162, 13)
    cielos = dict(dia=("7cb0d0", "a4c8d4", "d0dccc", "f4e4c0"))
    nubes = ((96, 12, 24), (150, 19, 20), (20, 18, 24), (206, 13, 26))
    muro_id = ("arco", "Paper-cut arch window", "Wall", "pared")
    esquina_id = ("tambor", "Drum tower drum", "Decor", "piso")
    ventana_nombre = "Red lattice window & cabinet"
    marco_capas = ((R[4], R[2], R[1]), (R[3], R[2], R[0]), (G[3], G[2], G[1]))
    marco_borde = G[0]
    nevera_marco = (A[2], O[1])
    pared = staticmethod(ladrillos((L[0], L[1], L[2], L[2]), "d0b48e", 14, 6, 4))

    def zocalo(self, l, x, y, w, h):
        ladrillos((G[0], G[1], G[2], G[2]), G[0], 16, 6, 8)(l, x, y + 4, w, h - 4)
        l.rect(x, y, w, 1, G[4])
        l.rect(x, y + 1, w, 2, G[3])
        l.rect(x, y + 3, w, 1, G[0])
        l.rect(x, y + h - 2, w, 1, G[1])
        l.rect(x, y + h - 1, w, 1, "444c50")

    piso = staticmethod(duela((M[2], M[3], "946040"), M[1], "bc8052", 58))

    def techo(self, l, w):
        # viga pintada como las del campanario
        l.rect(0, 0, w, 11, A[1])
        l.rect(0, 0, w, 1, A[0])
        for x in range(0, w, 48):
            caja(l, x, 0, 9, 13, (R[0], R[2], R[3]))
            l.rect(x + 3, 3, 3, 6, O[1])
            l.punto(x + 3, 3, O[2])
            for a, s in ((x + 11, 1), (x + 46, -1)):
                for k in range(3):
                    l.rect(a + s * k * 2, 1 + k, 1, 8 - k * 2, (O[1], A[3], P[1])[k])
            l.rect(x + 20, 2, 17, 6, A[0])
            for i in range(17):
                yy = 5 + round(1.6 * math.sin(i * 0.8))
                l.punto(x + 20 + i, yy, O[2])
                l.punto(x + 20 + i, yy + 1 if yy < 6 else 4, A[3] if i % 3 else R[3])
        l.rect(0, 9, w, 1, O[1])
        l.rect(0, 10, w, 2, R[1])
        l.rect(0, 12, w, 1, L[0])

    def izquierda(self, l):
        # puerta roja con clavos dorados y ristras
        for x in (0, 15):
            caja(l, x, 16, 15, 102, (R[0], R[2], R[3]))
            for yy in range(22, 112, 13):
                for xx in (x + 4, x + 10):
                    l.disco(xx, yy, 1, O[1])
                    l.punto(xx - 1, yy - 1, O[2])
        l.rect(14, 16, 2, 102, R[0])
        for x in (11, 18):
            l.disco(x, 66, 3, O[0])
            l.disco(x, 66, 2, O[1])
            l.disco(x, 70, 2, O[2])
            l.disco(x, 70, 1, R[1])

    def muro(self, l):
        # ventana de arco de las casas-cueva: papel blanco, reja roja y papel picado
        cx, cy, q = 200, 60, 38
        for y in range(18, 118):
            for x in range(154, 248):
                d = math.hypot(x - cx, y - cy) if y < cy else abs(x - cx)
                if d <= q + 7:
                    if d > q + 1.5:  # arco de ladrillo gris
                        k = int(math.atan2(y - cy, x - cx) * 12) if y < cy else y // 6
                        o = d > q + 6
                        c = G[0] if o else (G[3], G[2], G[4])[k % 3]
                        if y >= cy and y % 6 == 0:
                            c = G[1]
                        l.punto(x, y, c)
                    elif d > q - 2:
                        l.punto(x, y, R[3] if x < cx else R[1])
                    else:
                        c = P[2] if trama(x, y) < 0.75 - abs(x - cx) * 0.012 else P[1]
                        l.punto(x, y, c)

        def dentro(x, y):
            return (math.hypot(x - cx, y - cy) if y < cy else abs(x - cx)) <= q - 2

        t = Lienzo(360, 160)
        t.rect(160, 58, 82, 3, R[2])
        t.rect(160, 58, 82, 1, R[4])
        t.rect(160, 60, 82, 1, R[1])
        for x in (180, 219):
            t.rect(x, 20, 2, 98, R[2])
            t.rect(x, 20, 1, 98, R[3])
        for x in (170, 190, 210, 230):
            t.rect(x, 61, 1, 50, R[3])
        for x in (175, 200, 225):
            t.rect(x, 24, 1, 34, R[3])
        for y in (74, 90, 106):
            t.rect(160, y, 82, 1, R[3])
        t.rect(160, 42, 82, 1, R[3])
        t.rect(160, 108, 82, 10, R[2])
        t.rect(160, 108, 82, 1, R[4])
        for x in range(163, 240, 13):
            caja(t, x, 111, 11, 5, (R[3], R[1], R[0]))
        for x, y, k in ((195, 27, 1), (195, 45, 0), (165, 46, 2), (183, 46, 0), (207, 46, 1), (225, 46, 2)):
            if k == 0 and x != 195:
                continue
            corte(t, x, y, R[2], k)
        for x, y, k in ((165, 63, 1), (225, 63, 1), (165, 79, 0), (225, 79, 0), (184, 63, 2), (206, 63, 2)):
            corte(t, x, y, R[2], k)
        for y in range(18, 118):
            for x in range(154, 248):
                if t.hay(x, y) and dentro(x, y):
                    l.p[x, y] = t.p[x, y]
        for x, n, k in ((158, 6, "chile"), (243, 7, "maiz")):
            ristra(l, x, 34, n, k)

        # repisa de nogal con ménsulas rojas
        co.repisa(l, 157, 56, 86, (M[0], M[3], M[4]), False)
        for x in (166, 229):
            caja(l, x, 60, 5, 3, (R[0], R[2], R[4]))
            caja(l, x + 1, 63, 3, 2, (R[0], R[1], R[3]))

    def hueco(self, x, y):
        # esquinas recortadas
        a, b = min(x - 80, 146 - x), min(y - 18, 78 - y)
        return a + b >= 8

    def barrotes(self, l, h):
        for x, y, w, a in ((80, 29, 67, 2), (91, 18, 2, 61), (134, 18, 2, 61)):
            for j in range(a):
                for i in range(w):
                    if h[y + j, x + i]:
                        l.punto(x + i, y + j, R[3] if (i == 0 or j == 0) else R[1])
        for y in range(18, 79):
            for x in range(80, 147):
                if h[y, x] and (y < 29 and 93 <= x < 134 and ((x - 93) % 8 == 7 or y == 24) or y > 31 and (x < 91 or x > 135) and ((y - 31) % 9 == 0)):
                    l.punto(x, y, R[2])
        for x in range(93, 134):
            for q in (0, 1):
                if (x - 93) in (q * 40 + (3 if q == 0 else -3), q * 40):
                    l.rect(x, 31, 1, 3, R[2])

    def barrotes_visita(self, l, h):
        for q in range(3):
            x = 32 + q * 65
            for y in range(12, 77):
                for i in range(66):
                    k = (i % 65)
                    if x + i < 228 and h[y, x + i]:
                        if k in (0, 1) and q or y in (24, 25):
                            l.punto(x + i, y, R[2] if (k == 1 or y == 25) else R[4])
                        elif y < 24 and (k % 8 == 7 or y == 18):
                            l.punto(x + i, y, R[2])
                        elif k in (11, 55) or ((k < 11 or k > 55) and y % 9 == 0):
                            l.punto(x + i, y, R[3])

    def hueco_visita(self, x, y):
        a, b = min(x - 32, 227 - x), min(y - 12, 76 - y)
        return a + b >= 9

    def mueble(self, l):
        # alacena de nogal con herrajes y panes, sobre patas
        caja(l, 67, 85, 92, 4, (M[0], M[3], M[4]))
        caja(l, 69, 89, 88, 26, (M[0], M[2], M[3]))
        l.rect(69, 115, 7, 3, M[1])
        l.rect(150, 115, 7, 3, M[1])
        for x in (72, 128):
            caja(l, x, 92, 26, 20, (M[4], M[1], M[0]))
            l.rect(x + 12, 93, 2, 18, M[0])
            l.disco(x + 13, 102, 4, O[0])
            l.disco(x + 13, 102, 3, O[1])
            l.rect(x + 13, 98, 1, 8, O[0])
        l.rect(101, 92, 24, 20, M[0])
        l.rect(101, 102, 24, 1, M[3])
        for x in (103, 110, 117):  # tazones de fideos apilados
            for k in range(2):
                l.rect(x, 97 + k * 3, 6, 1, P[2])
                l.rect(x + 1, 98 + k * 3, 4, 1, A[1])
        for x, c in ((102, R[2]), (110, N[1]), (118, R[2])):  # vinagre y chile
            l.rect(x, 105, 6, 7, c)
            l.rect(x + 1, 104, 4, 1, M[4])
            l.rect(x + 1, 107, 4, 3, P[1])
        co.velador(l, (O[1], "fbe4b0", "fff4d4"), (A[0], A[1], A[2]), 5, (11, 12, 13, 14, 15, 15, 15, 14), R[2])
        # plato de caquis
        l.rect(99, 82, 15, 2, A[2])
        l.rect(101, 84, 11, 1, A[1])
        for x, y in ((102, 79), (110, 79), (106, 75)):
            caqui(l, x, y, 3)

    def esquina(self, l):
        # tambor de la Torre del Tambor en su soporte rojo
        for x in (330, 355):
            caja(l, x, 74, 4, 44, (R[0], R[2], R[3]))
            l.rect(x - 1, 72, 6, 2, O[1])
        caja(l, 326, 112, 36, 6, (R[0], R[1], R[3]))
        l.disco(344, 90, 17, X)
        l.disco(344, 90, 16, R[1])
        for k in range(20):
            a = k * math.tau / 20
            l.rect(round(344 + 14 * math.cos(a)), round(90 + 14 * math.sin(a)), 2, 2, O[1])
        l.disco(344, 90, 12, "ecd8b0")
        for y in range(78, 103):
            for x in range(332, 357):
                d = math.hypot(x - 344, y - 90)
                if d < 12 and trama(x, y) < (x - 344 + y - 90) / 30:
                    l.punto(x, y, "d4b888")
        corte(l, 339, 85, R[2], 1)
        for x, y in ((350, 62), (353, 60)):  # baquetas
            l.linea([(x - 12, y + 9), (x, y)], M[3], 2)
            l.disco(x + 1, y, 2, R[2])

    def adornos(self, l):
        for x, t in ((334, "caqui"), (343, "maiz"), (352, "chile")):
            l.rect(x - 1, 13, 3, 2, M[2])
            ristra(l, x, 14, 7, t)

    def tapete(self, l):
        def centro(x, y):
            i = x % 24
            j = y - 132
            a = abs(i - 12) / 12 + abs(j - 6) / 7
            if 0.72 < a < 0.95:
                return O[1]
            if a < 0.3:
                return P[1]
            return R[1] if trama(x, y) < 0.15 else R[2]

        tapete_marco(l, [(1.2, O[1]), (1.5, A[0]), (0.8, O[2])], centro, X, O[1])
        cojin(l, (A[0], A[1], A[2], X))

    # --- la muralla y el campanario
    def lejos(self, l, luces):
        pa.picos(l, 50, ((20, 14, 60), (70, 18, 66), (128, 13, 60), (182, 19, 70), (238, 15, 60)), "9cb0b0", "b4c4bc")
        r = random.Random(4)
        x = -3
        while x < 262:
            w = r.randint(10, 17)
            h = r.randint(6, 11)
            l.rect(x, 50 - h, w, h, "d8c8a4")
            for j in range(3):
                l.rect(x - 1 + j, 50 - h - 3 + j, w + 2 - j * 2 if j < 1 else w + 2 - (2 - j) * 2, 1, "8c989a" if j % 2 else "a4b0ae")
            for q in range(x + 2, x + w - 3, 5):
                l.rect(q, 50 - h + 3, 2, 3, "8c6448")
                luces.append((q, 50 - h + 3, 2, 3, r.random()))
            x += w

    def _torre(self, l, cx, base, luces):
        """Campanario: base de ladrillo con arco, dos pisos rojos y tejado verde de cuatro aguas."""
        l.rect(cx - 17, base - 14, 35, 14, G[2])
        for y in range(base - 14, base, 3):
            l.rect(cx - 17, y, 35, 1, G[1])
        l.rect(cx - 18, base - 15, 37, 2, G[4])
        l.rect(cx - 4, base - 8, 9, 8, "3c3430")
        l.rect(cx - 3, base - 10, 7, 2, "3c3430")
        for k, (w, y) in enumerate(((13, base - 24), (10, base - 35))):
            l.rect(cx - w, y, w * 2 + 1, 9, R[1])
            for x in range(cx - w, cx + w + 1, 4):
                l.rect(x, y, 1, 9, R[3])
            for x in range(cx - w + 2, cx + w - 1, 4):
                l.rect(x, y + 3, 1, 4, "f4c870")
                luces.append((x - 1, y + 3, 2, 4, 0.1))
            for j in range(4):  # aleros
                a = w - 1 + j * 2
                l.rect(cx - a, y - 4 + j, a * 2 + 1, 1, ("5c9c84", "3c7c68", "5c9c84", "2c5c50")[j])
            for s in (-1, 1):
                l.punto(cx + s * (w + 6), y - 2, "3c7c68")
                l.punto(cx + s * (w + 7), y - 3, "2c5c50")
        for j in range(6):
            a = 2 + j * 1.4
            l.rect(round(cx - a), base - 45 + j, round(a * 2) + 1, 1, "3c7c68" if j % 2 else "5c9c84")
        l.rect(cx, base - 49, 1, 4, O[1])
        l.disco(cx, base - 47, 1, O[2])

    def medio(self, l, luces):
        self._torre(l, 130, 56, luces)
        self._torre(l, 30, 56, luces)
        for x, s in ((84, 1), (98, 2), (164, 3), (178, 4), (208, 5), (246, 6), (62, 7)):
            pa.copa(l, x, 47, 7, (V[0], V[1], V[2], V[3]), s, (M[1], M[2]), 58)
        # la muralla con almenas
        l.rect(0, 56, 260, 12, G[2])
        for y in range(56, 68, 3):
            for x in range(-(y % 2) * 3, 260, 7):
                l.rect(x, y, 6, 2, G[3] if (x * 3 + y) % 5 == 0 else G[2])
                l.rect(x, y + 2, 7, 1, G[1])
        for x in range(0, 260, 7):
            l.rect(x, 52, 4, 4, G[3])
            l.rect(x, 52, 4, 1, G[4])
            l.rect(x + 3, 53, 1, 3, G[1])
        l.rect(0, 56, 260, 1, G[4])
        for x in (90, 112, 150, 170, 12, 52, 200, 232):  # faroles y banderas
            l.rect(x, 46, 1, 10, M[1])
            l.disco(x + 2, 50, 2, R[2])
            l.punto(x + 1, 49, R[4])
            luces.append((x + 1, 49, 3, 3, 0.05))

    def cerca(self, l, luces):
        pa.suelo(l, 67, ("b8a078", "a88c64"), ("d0bc94",), 50)
        # caquis en rama, muy cerca de la ventana
        for x0, s in ((82, 1), (176, -1), (0, 1), (262, -1)):
            l.linea([(x0, 72), (x0 + s * 6, 56), (x0 + s * 16, 47), (x0 + s * 28, 45)], M[1], 2)
            l.linea([(x0 + s * 6, 56), (x0 + s * 10, 64)], M[1], 1)
            for a, b in ((13, 54), (21, 52), (28, 50), (9, 67)):
                caqui(l, x0 + s * a, b, 2)
            for a, b in ((17, 46), (25, 43), (10, 50), (31, 45)):
                l.rect(x0 + s * a, b, 3, 1, V[2])
                l.rect(x0 + s * a, b + 1, 2, 1, V[1])

    def porche(self):
        def techo(l, c):
            for x in range(260):
                q = x % 9
                l.rect(x, 0, 1, 8, G[2] if q < 5 else G[0])
                if q in (1, 2):
                    l.rect(x, 1, 1, 6, G[3])
                l.rect(x, 6, 1, 3 if q < 5 else 2, G[1])
                l.punto(x, 9 if q < 5 else 8, X)
                if q == 2:
                    l.rect(x - 1, 7, 3, 2, G[4])

        def clavos(l, x, y):
            l.rect(x + 9, y, 2, 62, R[0])
            for yy in range(y + 5, y + 58, 8):
                for a in (3, 6, 13, 16):
                    l.punto(x + a, yy, O[2])
                    l.punto(x + a, yy + 1, O[0])
            for a in (6, 13):
                l.disco(x + a, y + 33, 2, X)
                l.disco(x + a, y + 33, 1, O[1])
            corte(l, x + 5, y + 15, O[1], 1)

        def tinaja(l, c):
            # guerrero de barro en miniatura, de guardia
            C = ("7c4c34", "b07a54", "d8a47c")
            for x, y, w, h in ((230, 100, 7, 7), (239, 100, 7, 7)):
                l.rect(x - 1, y, w + 2, h + 1, X)
                l.rect(x, y, w, h, C[1])
                l.rect(x, y, 2, h, C[2])
            perfil(l, 238, 84, (12, 16, 18, 18, 17, 16, 16, 17, 18, 19, 20, 20, 21, 21, 21, 20), C, X)
            for y in range(86, 98, 3):
                l.rect(231, y, 14, 1, C[0])
            for x in range(232, 246, 4):
                l.rect(x, 86, 1, 12, C[0])
            l.rect(232, 83, 12, 2, R[2])
            perfil(l, 238, 71, (8, 10, 11, 11, 11, 11, 11, 11, 10, 9, 7), C, X)
            l.rect(233, 71, 11, 3, C[0])
            l.disco(240, 69, 2, X)
            l.disco(240, 69, 1, C[0])
            for x in (235, 240):
                l.rect(x, 76, 2, 2, X)
            l.rect(236, 80, 4, 1, C[0])

        return dict(
            borde=X, pared=L, piso=(M[1], "946040", M[2], M[3], "bc8052"), madera=M, poste=(R[0], R[2], R[4]), banca=M,
            jardinera=(A[0], A[1], A[2]), cortina=(P[0], P[1], P[2]), hojas=V, flores=(N[1], N[2], R[2]), tapete=(R[2], R[0], O[1]),
            farol=self._farol, cubierta=techo, hoja=co.puerta(X, (R[0], R[2], R[3]), None, O[1], None, detalle=clavos),
            baranda=self._baranda, objeto=tinaja,
        )

    def _baranda(self, l, c):
        # murete de ladrillo calado
        l.rect(41, 60, 178, 20, X)
        l.rect(41, 61, 178, 3, G[3])
        l.rect(41, 61, 178, 1, G[4])
        for x in range(42, 218, 16):
            l.rect(x, 64, 15, 12, G[2])
            l.rect(x + 14, 64, 1, 12, G[1])
            l.rect(x, 64, 15, 1, G[0])
            for a, b, w, h in ((3, 67, 3, 3), (9, 67, 3, 3), (6, 70, 3, 3), (3, 73, 3, 2), (9, 73, 3, 2)):
                l.rect(x + a, b, w, h, "4c4844")
        l.rect(41, 76, 178, 3, G[2])
        l.rect(41, 76, 178, 1, G[4])

    def _farol(self, l, x, luz):
        l.rect(x, 9, 1, 4, X)
        l.rect(x - 3, 12, 7, 3, X)
        l.rect(x - 2, 13, 5, 1, O[1])
        for j, w in enumerate((9, 13, 15, 15, 15, 15, 15, 13, 9)):
            l.rect(x - w // 2 - 1, 15 + j, w + 2, 1, X)
            for i in range(w):
                l.punto(x - w // 2 + i, 15 + j, R[1] if i % 4 == 3 else R[4] if i < 4 else luz[1] if abs(i - w // 2) < 2 else R[2])
        l.rect(x - 2, 24, 5, 1, O[1])
        for a in (-2, 0, 2):
            l.rect(x + a, 25, 1, 5, O[1])

    def visita(self, l):
        co.alfeizar(l, (M[0], M[3], M[4]))
        for x, t in ((7, "caqui"), (16, "chile"), (25, "maiz"), (236, "maiz"), (245, "chile"), (254, "caqui")):
            ristra(l, x, 6, 9, t)
        l.rect(41, 75, 15, 3, X)
        l.rect(42, 76, 13, 1, A[2])
        for x, y in ((45, 72), (52, 72)):
            l.disco(x, y, 4, X)
            caqui(l, x, y, 3)
        perfil(l, 209, 71, (12, 12, 10, 8, 6), (A[1], P[1], P[2]), X)
        l.rect(204, 70, 10, 1, "f0d090")

    def objetos(self):
        def nev(l):
            # armario pintado de verde azulado: medallón dorado y dos puertas
            l.rect(14, 1, 2, 78, X)
            for y, h in ((5, 40), (50, 23)):
                for x in (4, 17):
                    l.rect(x, y, 9, h, A[0])
                    caja(l, x + 1, y + 1, 7, h - 2, (A[3], A[1], A[0]))
            l.disco(14, 25, 7, X)
            l.disco(14, 25, 6, O[1])
            corte(l, 9, 20, R[1], 1)
            l.rect(14, 18, 1, 14, O[0])
            for x in (7, 20):
                for yy in (8, 39, 54, 68):
                    l.rect(x, yy, 3, 2, O[1])
                    l.punto(x, yy, O[2])
            l.rect(12, 58, 2, 4, O[1])
            l.rect(16, 58, 2, 4, O[1])

        def tazones(l, x, y, w, h):
            for k in range(3):
                l.rect(x + k * 8, y + 2, 7, 1, P[2])
                l.rect(x + 1 + k * 8, y + 3, 5, 2, A[2])
                l.rect(x + k * 8, y + 5, 7, 1, P[1])
                l.rect(x + 1 + k * 8, y + 6, 5, 2, A[1])
            for k, c in enumerate((R[2], O[1], R[2])):
                l.rect(x + 30 + k * 7, y + 2, 5, 6, c)
                l.rect(x + 31 + k * 7, y + 1, 3, 1, M[4])

        def mesa(l):
            # tetera, roujiamo y tazón
            l.rect(4, 1, 10, 6, X)
            l.rect(5, 2, 8, 4, A[1])
            l.rect(5, 2, 8, 1, A[3])
            l.rect(14, 2, 3, 2, X)
            l.rect(8, 0, 3, 1, X)
            for x in (24, 34):
                l.rect(x, 2, 9, 5, X)
                l.rect(x + 1, 3, 7, 1, "f4d49c")
                l.rect(x + 1, 4, 7, 1, "8c4028")
                l.rect(x + 1, 5, 7, 1, "dcb070")
            l.rect(46, 3, 10, 4, X)
            l.rect(47, 4, 8, 2, P[2])
            l.rect(48, 3, 6, 1, "e8b050")

        def alt(l, on):
            # farol rojo redondo
            for j, w in enumerate((9, 13, 15, 17, 17, 17, 17, 17, 15, 13, 9)):
                l.rect(10 - w // 2 - 1, 16 + j, w + 2, 1, X)
                for i in range(w):
                    k = abs(i - w // 2)
                    c = (("ffd890" if k < 3 and 2 < j < 8 else R[3]) if on else R[2]) if k % 4 != 3 else R[1]
                    l.punto(10 - w // 2 + i, 16 + j, R[4] if on and i in (2, 3) and 2 < j < 7 else c)
            l.rect(6, 13, 9, 3, X)
            l.rect(7, 14, 7, 1, O[1])
            l.rect(6, 27, 9, 3, X)
            l.rect(7, 28, 7, 1, O[1])
            for x in (7, 9, 11, 13):
                l.rect(x, 30, 1, 7, O[1] if x % 4 == 3 else N[2])

        f, fa = ob.lampara(X, O[1], (R[3],) * 3, (R[2],) * 3, (3,), 17, None, None, False, alt)
        return dict(
            heladera=ob.nevera(X, (A[0], A[1], A[2]), O, corte=0, redonda=0, manija="", detalle=nev),
            tele=ob.tele(X, (M[1], M[3], M[4]), mando=(R[1], R[2], R[3]), mueble=ob.repisa(X, (M[1], M[3], M[4]), tazones), redonda=2, marco=M[0], perilla=O),
            mesita=ob.mesita(X, (M[1], M[3], M[4]), mesa, "torneada", None),
            balde=ob.balde(X, (G[0], G[2], G[4]), "metal", [(3, 3, 7, 5, R[2]), (10, 2, 5, 6, P[1])], asa=True),
            radio=ob.tocadiscos(X, (R[1], R[2], R[3]), True, tipo="plato", sello=O[1], metal=O),
            radio_apagada=ob.tocadiscos(X, (R[1], R[2], R[3]), False, tipo="plato", sello=O[1], metal=O),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (M[1], M[3], M[4]), ("e4d0a4", "f4e6c4"), (A[1], A[2]), "mapa", (R[1], R[2], R[3]), clavos=((8, 8), (54, 8), (8, 44), (54, 44))),
            calendario=ob.calendario(X, (A[0], A[1], A[2]), (P[0], P[2]), O, "anillos"),
            botiquin=ob.botiquin(X, (G[1], G[2], G[4]), (P[0], P[1], P[2]), cruz=R[2], placa=P[2], tipo="gabinete", metal=O[1]),
            camara=ob.camara(X, (M[1], M[2], M[3]), O, "caja"),
            reloj=ob.reloj(X, (R[1], R[2], R[4]), (P[0], P[2]), M[1], R[2], "octagono"),
        )


CUARTO = Xian
