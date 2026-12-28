"""Urumqi bazaar house: yeso marfil con azul turquesa, alfombra granate en la pared y parra en el patio."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "1e1620"
Y = ("dcc8a0", "ecdcb8", "f4e8cc", "fbf4e0")  # yeso marfil
A = ("1c5078", "2c78a4", "4ca4c4", "88ccd8", "c8ecec")  # azul turquesa
M = ("5a3018", "8a4e28", "b4743c", "d49c5c", "f0c888")  # álamo
R = ("641828", "922438", "bc3848", "e06868")  # granate
O = ("8c601c", "d8a030", "f8d470")
V = ("3c6838", "5c9048", "8cb85c", "c0d884")
U = ("5c3478", "8450a4", "ac7cc8")  # uvas
C = ("8c4420", "c8743c", "f0a868", "fcd8a8")  # cobre
S = ("6c9cb8", "a4c4d4", "d4e8ec", "f8ffff")  # nieve
ATL = ("e03c68", "f0b41c", "2c9c94", "fff4dc", "6c3ca0")


def atlas(l, x, y, w, h, sem=0):
    """Seda atlas: puntas de colores que suben y bajan."""
    for i in range(w):
        q = (i + sem * 3) % 10
        s = abs(q - 5) * 1.4
        for j in range(h):
            l.punto(x + i, y + j, ATL[int((j + s + (i + sem * 3) // 10 * 5 + sem * 4) // 3) % 5])


def rosa8(l, x, y, r, a, b, c=None):
    """Estrella de ocho puntas."""
    for j in range(-r, r + 1):
        for i in range(-r, r + 1):
            if max(abs(i), abs(j)) <= r * 0.72 or abs(i) + abs(j) <= r:
                k = abs(i) + abs(j)
                l.punto(x + i, y + j, b if k < r * 0.55 else a)
    if c:
        l.rect(x - 1, y - 1, 2, 2, c)


def uvas(l, x, y, n=5, r=U):
    for j in range(n):
        w = (3, 4, 3, 2, 1, 1)[min(j, 5)]
        for i in range(w):
            a, b = x - w + 1 + i * 2, y + j * 2
            l.rect(a, b, 2, 2, r[1])
            l.punto(a, b, r[2])
            if i == w - 1:
                l.punto(a + 1, b + 1, r[0])


def parra(l, x, y, sem=1, k=1):
    """Hoja de parra."""
    r = V if sem % 3 else (V[1], V[2], V[3], V[3])
    for j, w in enumerate((3, 7, 9, 7, 5, 1)):
        l.rect(x - w // 2, y + j, w, 1, r[2] if j < 2 else r[1])
    l.punto(x - 4, y + 1, r[1])
    l.punto(x + 4, y + 1, r[1])
    l.rect(x, y + 1, 1, 4, r[3])
    l.punto(x + 3, y + 4, r[0])
    l.punto(x - 2, y + 4, r[0])


def ojiva(cx, y0, base, a):
    """Arco apuntado: medio ancho `a`, punta en y0."""

    def f(x, y):
        if not y0 <= y < base:
            return False
        t = y - y0
        w = a * min(1, (t / (a * 1.05)) ** 0.55) if t < a * 1.05 else a
        return abs(x - cx) <= w

    return f


class Urumqi(Cuarto):
    id = "urumqi"
    X = X
    foco = 94
    horizonte = 46
    sol = (156, 13)
    cielos = dict(dia=("4c9cd4", "80bce4", "b4dcec", "e4f0e8"))
    nubes = ((98, 20, 22), (152, 25, 20), (22, 17, 24), (208, 21, 26))
    muro_id = ("alfombra", "Hand-knotted carpet", "Wall", "pared")
    esquina_id = ("baul", "Quilt chest", "Furniture", "piso")
    ventana_nombre = "Blue arch window & carved chest"
    marco_capas = ((A[3], A[2], A[1]), (Y[3], Y[2], Y[0]), (A[3], A[1], A[0]))
    marco_borde = A[0]
    nevera_marco = (A[2], O[1])
    pared = staticmethod(pintada(Y, 6))

    def zocalo(self, l, x, y, w, h):
        l.rect(x, y, w, h, A[2])
        for q in range(x - x % 24, x + w, 24):  # arquitos tallados
            for j in range(4, h - 3):
                for i in range(24):
                    px = q + i
                    if not x <= px < x + w:
                        continue
                    t = j - 5
                    a = 8 * min(1, (t / 7) ** 0.6) if t >= 0 else -1
                    d = abs(i - 11.5)
                    if t >= 0 and d <= a:
                        borde = d > a - 1.2 or j > h - 6
                        l.punto(px, y + j, A[4] if borde and i < 12 else A[3] if borde else A[1])
                    if i in (11, 12) and j in (12, 13) or (i in (10, 13) and j == 14) or (i in (11, 12) and j == 16):
                        l.punto(px, y + j, O[2])
        l.rect(x, y, w, 1, Y[3])
        l.rect(x, y + 1, w, 2, A[3])
        l.rect(x, y + 3, w, 1, A[0])
        l.rect(x, y + h - 2, w, 1, A[1])
        l.rect(x, y + h - 1, w, 1, A[0])

    def piso(self, l, x, y, w, h, plano=False):
        # ladrillo tejido: un par acostado y uno parado
        c, luz, junta = ("c8986a", "d0a272", "c29062"), "dcb484", "a87850"
        for j, (yy, hh) in enumerate(filas(l, y, h, plano)):
            t = 16
            for k in range(x // t - 1, (x + w) // t + 2):
                q, parado = k * t + (0 if plano else (j % 2) * 5), (k + j) % 2
                for i in range(t):
                    for v in range(hh):
                        if not (x <= q + i < x + w and yy + v < y + h):
                            continue
                        if parado:
                            col = junta if i % 8 == 0 or v == hh - 1 else luz if v == 0 else c[(k + i // 8) % 3]
                        else:
                            m = hh // 2
                            col = junta if i == 0 or v in (m, hh - 1) else luz if v in (0, m + 1) else c[(k * 2 + v // (m + 1)) % 3]
                        l.punto(q + i, yy + v, col)

    def techo(self, l, w):
        # vigas de álamo sobre yeso, con friso tallado
        veta(l, 0, 0, w, 8, (M[1], M[2], M[2]), False, 3)
        l.rect(0, 0, w, 1, M[3])
        for x in range(6, w, 22):
            l.disco(x, 4, 3, M[0])
            l.disco(x, 4, 2, M[3])
            l.punto(x, 4, M[1])
        l.rect(0, 8, w, 4, A[2])
        l.rect(0, 8, w, 1, A[4])
        for x in range(w):
            q = x % 8
            l.rect(x, 9, 1, (1, 2, 3, 3, 3, 2, 1, 0)[q], Y[3])
        l.rect(0, 12, w, 1, A[0])

    def izquierda(self, l):
        # puerta azul tallada con arco
        f = ojiva(14, 18, 118, 14)
        for y in range(14, 118):
            for x in range(0, 30):
                if f(x, y):
                    l.punto(x, y, A[1])
                elif x < 30:
                    l.punto(x, y, Y[2] if (x + y) % 6 == 0 else Y[3])
        l.rect(29, 14, 1, 104, A[2])
        for x in (1, 16):
            for y, h in ((44, 24), (72, 40)):
                caja(l, x, y, 12, h, (A[3], A[1], A[0]))
                for k in range(h // 11):
                    rosa8(l, x + 6, y + 6 + k * 11, 4, A[3], O[1])
        l.rect(14, 22, 1, 96, A[0])
        l.rect(15, 24, 1, 94, A[3])
        for y in (31, 38):
            l.rect(8, y, 13, 1, A[3])
        for x in (12, 17):
            l.disco(x, 70, 1, O[2])

    def muro(self, l):
        # gran alfombra anudada entre dos columnas de álamo talladas
        for x in (153, 241):
            caja(l, x, 14, 7, 104, (M[0], M[2], M[4]))
            for y, w in ((14, 13), (17, 11), (20, 9), (110, 9), (114, 11)):
                caja(l, x + 3 - w // 2, y, w, 3, (M[1], M[3], M[4]))
            for y in range(28, 108, 10):
                rosa8(l, x + 3, y, 2, M[3], M[1])
        l.rect(162, 15, 77, 2, O[1])
        l.rect(162, 15, 77, 1, O[2])
        x0, y0, w, h = 164, 18, 73, 86
        for j in range(h):
            for i in range(w):
                d = min(i, j, w - 1 - i, h - 1 - j)
                x, y = x0 + i, y0 + j
                if d < 1:
                    c = R[0]
                elif d < 3:
                    c = O[1]
                elif d < 10:
                    q = (i if d == j or d == h - 1 - j else j) % 10
                    k = abs(q - 5) + abs(d - 6)
                    c = Y[3] if k < 2 else R[2] if k < 4 else A[0] if d in (3, 9) else A[1]
                elif d < 12:
                    c = O[1]
                else:
                    a, b = abs(i - 36) / 24, abs(j - 43) / 31
                    k = a + b
                    c = R[1] if trama(x, y) < 0.18 else R[2]
                    if k > 1.12:
                        c = A[2] if k > 1.2 else O[2]
                        if k > 1.42 and trama(x, y) < 0.25:
                            c = A[3]
                    elif (i * 3 + j * 5) % 23 == 0 and k > 0.4:
                        c = O[2]
                l.punto(x, y, c)
        for y, r in ((40, 7), (61, 11), (82, 7)):
            rosa8(l, 200, y, r + 2, O[2], A[0])
            rosa8(l, 200, y, r, A[2], Y[3])
            rosa8(l, 200, y, r // 2, R[1], O[2], Y[3])
        for y in (51, 71):
            for a in (-9, 9):
                rosa8(l, 200 + a, y, 3, Y[3], R[1])
        for x in range(165, 237, 3):
            l.rect(x, 104, 2, 4, Y[1])

        # repisa de álamo entre las columnas, con su filo tallado
        co.repisa(l, 160, 56, 81, (M[0], M[3], M[4]), False)
        for x in range(161, 240, 6):
            l.rect(x, 60, 5, 1, M[2])
            l.rect(x + 1, 61, 3, 1, M[2])
            l.punto(x + 2, 62, M[1])

    hueco = staticmethod(lambda x, y: ojiva(113, 18, 79, 33)(x, y))

    def hueco_visita(self, x, y):
        return any(ojiva(cx, 12, 77, 30)(x, y) for cx in (63, 130, 197))

    def barrotes(self, l, h):
        for y in range(18, 79):
            for x in range(80, 147):
                if not h[y, x]:
                    continue
                if y in (37, 38):
                    l.punto(x, y, A[3] if y == 37 else A[1])
                elif y < 37:
                    d = abs(x - 113)
                    r = math.hypot(x - 113, y - 37)
                    if abs(r - 12) < 0.6 or (d < 0.6 and r > 12) or abs(d - (37 - y) * 1.0) < 0.6 and r > 12:
                        l.punto(x, y, A[2])
                elif x in (90, 91, 135, 136):
                    l.punto(x, y, A[3] if x in (90, 135) else A[1])
                elif (x < 90 or x > 136) and (y - 38) % 10 == 0:
                    l.punto(x, y, A[2])

    def barrotes_visita(self, l, h):
        for y in range(12, 77):
            for x in range(32, 228):
                if not h[y, x]:
                    continue
                for cx in (63, 130, 197):
                    d = abs(x - cx)
                    if d > 30:
                        continue
                    r = math.hypot(x - cx, y - 30)
                    if y in (30, 31):
                        l.punto(x, y, A[3] if y == 30 else A[1])
                    elif y < 30 and (abs(r - 10) < 0.6 or d < 0.6 and r > 10 or abs(d - (30 - y)) < 0.6 and r > 10):
                        l.punto(x, y, A[2])
                    elif y > 31 and d in (21, 22):
                        l.punto(x, y, A[2])

    def mueble(self, l):
        # arcón de álamo tallado, con paño de seda atlas
        caja(l, 66, 85, 94, 4, (M[1], M[3], M[4]))
        caja(l, 69, 89, 88, 25, (M[0], M[2], M[3]))
        for x in (72, 101, 130):
            caja(l, x, 92, 24, 19, (M[4], M[1], M[0]))
            rosa8(l, x + 12, 101, 8, M[3], M[2])
            rosa8(l, x + 12, 101, 4, A[2], O[2], Y[3])
            for a, b in ((3, 3), (20, 3), (3, 15), (20, 15)):
                l.rect(x + a, 92 + b, 2, 2, O[1])
        for x in (70, 109, 149):
            caja(l, x, 114, 7, 4, (M[0], M[1], M[3]))
        atlas(l, 96, 85, 18, 14, 1)
        l.rect(96, 85, 18, 1, Y[3])
        for x in range(96, 114, 2):
            l.rect(x, 99, 1, 2, O[2])
        co.velador(l, (O[1], "f8dca0", "fff0c8"), (C[0], C[1], C[3]), 5, (3, 6, 10, 13, 15, 15, 15, 14, 12), C[1])
        # frutero con uvas y duraznos
        l.rect(99, 81, 14, 2, C[2])
        l.rect(103, 83, 6, 2, C[1])
        uvas(l, 103, 74, 3)
        l.disco(109, 78, 2, "f0a060")
        l.punto(108, 77, "fcd0a0")
        l.disco(111, 80, 1, "e87c50")

    def esquina(self, l):
        # baúl con herrajes y una pila de colchas de seda
        caja(l, 328, 96, 34, 22, (A[0], A[1], A[3]))
        l.rect(328, 101, 34, 1, A[0])
        for x in (331, 342, 353):
            l.rect(x, 96, 3, 22, O[1])
            l.rect(x, 96, 1, 22, O[2])
        l.rect(341, 100, 5, 6, O[0])
        l.rect(342, 101, 3, 3, O[2])
        for k, (y, s) in enumerate(((90, 0), (84, 2), (78, 1), (72, 3), (66, 4))):
            x, w = 330 + k % 2, 30 - k % 2 * 2
            if k % 2:
                l.rect(x, y, w, 6, (R[2], O[1], U[1])[k // 2])
                l.rect(x, y, w, 1, (R[3], O[2], U[2])[k // 2])
            else:
                atlas(l, x, y, w, 6, s)
            l.rect(x, y + 5, w, 1, X if k == 9 else mezclar(k))
        # jarra de cobre
        perfil(l, 346, 51, (3, 5, 3, 3, 4, 6, 9, 11, 12, 12, 11, 9, 6, 7, 8), (C[0], C[1], C[3]))
        l.linea([(341, 60), (337, 54), (335, 53)], C[1], 1)
        l.linea([(348, 53), (353, 56), (352, 61)], C[0], 1)

    def adornos(self, l):
        # platos pintados en la pared
        for x, y, c in ((334, 24, A[1]), (350, 24, R[2]), (342, 40, V[1])):
            l.disco(x, y, 7, c)
            l.disco(x, y, 6, Y[3])
            rosa8(l, x, y, 4, c, O[2], R[1])
        for x, y in ((317, 73),):
            l.punto(x, y, Y[2])

    def tapete(self, l):
        def centro(x, y):
            i, j = (x - 158) % 30, y - 138
            i = min(i, 30 - i)
            k = i / 13 + abs(j) / 8
            if k < 0.35:
                return O[2]
            if k < 0.7:
                return R[2]
            if k < 0.9:
                return Y[3]
            return A[0] if trama(x, y) < 0.18 else A[1]

        tapete_marco(l, [(1, O[2]), (1.4, R[1]), (0.8, Y[2])], centro, X, Y[2])
        cojin(l, (R[0], R[1], R[2], X))

    # --- la montaña nevada y el bazar
    def lejos(self, l, luces):
        pa.picos(l, 52, ((18, 26, 62), (60, 32, 66), (100, 25, 52), (132, 36, 70), (176, 28, 60), (214, 33, 66), (250, 25, 54)), "6c94b4", "94b8cc", ("f8ffff", "c4dcec"))
        pa.cerros(l, 48, 2, "a0bc98", 24, 0.5, 1, "b8d0a4")

    def _bazar(self, l, x, base, w, luces, sem=0):
        """Pabellón de ladrillo con tres arcos y cúpula turquesa."""
        T = ("a87044", "cc9864", "e4b884", "f4d4a4")
        l.rect(x, base - 14, w, 14, T[1])
        for y in range(base - 14, base, 3):
            l.rect(x, y, w, 1, T[2])
        l.rect(x - 1, base - 16, w + 2, 2, T[3])
        for i in range(x, x + w, 4):
            l.rect(i, base - 17, 2, 1, T[2])
        n = w // 9
        o = (w - n * 9) // 2 + 1
        for k in range(n):
            a = x + o + k * 9
            l.rect(a, base - 9, 7, 9, A[0])
            l.rect(a + 1, base - 11, 5, 2, A[0])
            l.rect(a + 3, base - 12, 1, 1, A[0])
            l.rect(a + 1, base - 8, 5, 5, "f4c878")
            luces.append((a + 1, base - 8, 5, 5, 0.1))
            for i in range(7):
                l.rect(a + i, base - 8 + (i % 2), 1, 2, ATL[(i // 2 + k + sem) % 4])
            l.rect(a, base - 3, 7, 3, (M[2], C[1], M[1])[k % 3])
            for i in range(3):
                l.punto(a + 1 + i * 2, base - 4, (O[1], R[2], U[1], V[2])[(i + k) % 4])
        cx = x + w // 2
        l.rect(cx - 6, base - 20, 13, 4, T[2])
        l.rect(cx - 6, base - 20, 13, 1, A[2])
        for j in range(7):
            a = round(6.4 * math.sqrt(1 - ((6 - j) / 7) ** 2))
            l.rect(cx - a, base - 27 + j, a * 2 + 1, 1, A[2])
            l.rect(cx - a, base - 27 + j, max(1, a // 2), 1, A[3])
            l.rect(cx + a - a // 3, base - 27 + j, a // 3, 1, A[1])
        l.rect(cx, base - 29, 1, 2, O[1])

    def medio(self, l, luces):
        for x, a in ((4, 24), (12, 21), (62, 22), (70, 26), (103, 24), (110, 20), (166, 25), (173, 21), (198, 23), (252, 25)):  # álamos
            for j in range(a):
                w = round(2.4 * math.sin(math.pi * (j + 1) / (a + 2)) ** 0.7) + 1
                for i in range(-w, w + 1):
                    l.punto(x + i, 58 - a + j, V[3] if i < -w * 0.4 and trama(x + i, j) < 0.6 else V[0] if i > w * 0.4 else V[2] if (i + j) % 3 else V[1])
            l.rect(x, 58, 1, 3, M[1])
        self._bazar(l, 118, 61, 38, luces)
        self._bazar(l, 20, 61, 38, luces, 1)
        self._bazar(l, 206, 61, 38, luces, 2)
        self._bazar(l, 74, 62, 20, luces, 3)
        self._bazar(l, 178, 62, 20, luces, 2)
        pa.suelo(l, 61, ("dcc090", "ccac78"), ("ecd8b0", "b89464"), 80)
        for x, c in ((98, 0), (160, 2), (58, 1), (246, 0)):  # carretas de melones
            l.rect(x, 62, 12, 3, M[2])
            l.rect(x, 62, 12, 1, M[4])
            l.disco(x + 3, 66, 1, M[0])
            l.disco(x + 9, 66, 1, M[0])
            for i in range(4):
                l.disco(x + 2 + i * 3, 60, 1, (O[2], V[2], C[2])[(i + c) % 3])

    def cerca(self, l, luces):
        # parra: postes y emparrado con racimos
        for x0 in range(-6, 262, 44):
            l.linea([(x0, 3), (x0 + 22, 8), (x0 + 44, 3)], M[1], 1)
        for k, x in enumerate(range(0, 262, 7)):
            y = 1 + (k * 5) % 7
            parra(l, x, y, k)
        for x, n in ((10, 5), (32, 4), (54, 5), (76, 4), (102, 5), (150, 5), (176, 4), (198, 5), (222, 4), (246, 5)):
            uvas(l, x, 9 + x % 4, n, U if x % 3 else (V[1], V[2], V[3]))
        # flores del patio
        for x in range(0, 260, 9):
            follaje(l, x + 4, 72, 5, 3, V, x, 0.3)
            if x % 2:
                l.rect(x + 3, 70, 2, 2, (R[3], O[2], "f4a0b8")[x % 3])

    def porche(self):
        def techo(l, c):
            l.rect(0, 0, 260, 5, M[2])
            l.rect(0, 0, 260, 1, M[4])
            for x in range(3, 260, 14):
                l.disco(x, 3, 2, M[1])
                l.punto(x, 3, M[4])
            l.rect(0, 5, 260, 3, A[2])
            l.rect(0, 5, 260, 1, A[4])
            for x in range(260):
                q = x % 12
                h = (0, 1, 2, 3, 4, 5, 5, 4, 3, 2, 1, 0)[q]
                l.rect(x, 8, 1, h, A[2] if q < 6 else A[1])
                if h > 2:
                    l.punto(x, 8, Y[3])
                l.punto(x, 8 + h, X)

        def tallada(l, x, y):
            l.rect(x + 9, y, 2, 62, A[0])
            for a in (2, 12):
                for b in (4, 20, 36, 48):
                    caja(l, x + a, y + b, 6, 11 if b < 48 else 10, (A[3], A[1], A[0]))
                    rosa8(l, x + a + 3, y + b + 5, 2, O[2], Y[3])
            for a in (7, 12):
                l.rect(x + a, y + 33, 1, 3, O[2])

        def fardo(l, c):
            # sandías y melones en un cesto
            perfil(l, 239, 96, (28, 28, 27, 27, 26, 26, 25, 25, 24, 24, 23), (M[0], M[2], M[4]), X)
            for j in range(97, 106, 2):
                for x in range(228, 251, 3):
                    l.rect(x + j % 4 // 2, j, 1, 1, M[1])
            for x, y, r, a, b in ((231, 90, 6, V[1], V[3]), (246, 90, 6, O[1], O[2]), (239, 84, 6, "c4c458", "ece89c")):
                l.disco(x, y, r + 1, X)
                l.disco(x, y, r, a)
                for k in (-3, 0, 3):
                    for j in range(-r + 1, r):
                        if (k * k) + j * j < r * r:
                            l.punto(x + k + (1 if abs(j) < 3 else 0) * (k > 0) - (1 if abs(j) < 3 else 0) * (k < 0), y + j, b)

        return dict(
            borde=X, pared=Y, piso=("a87448", "c08c5c", "d0a06c", "dcb080", "ecc89c"), madera=M, poste=(A[0], A[2], A[4]), banca=M,
            jardinera=(C[0], C[1], C[2]), cortina=(R[1], R[2], R[3]), hojas=V, flores=(R[3], O[2], "f4a0b8"), tapete=(R[2], R[0], O[2]),
            farol=self._farol, cubierta=techo, hoja=co.puerta(X, (A[0], A[2], A[4]), None, O[1], None, detalle=tallada),
            baranda=self._baranda, objeto=fardo,
        )

    def _baranda(self, l, c):
        for y, h in ((60, 4), (76, 3)):
            l.rect(41, y, 178, h, X)
            l.rect(41, y, 178, h - 1, A[2])
            l.rect(41, y, 178, 1, A[4])
        for x in range(42, 218, 11):  # arquitos calados
            for i in range(11):
                d = abs(i - 5)
                h = 12 if d == 5 else (0, 0, 1, 2, 4)[d]
                l.rect(x + i, 64, 1, h, A[2] if d < 5 else A[3])
                l.punto(x + i, 64 + h, A[1])
            l.rect(x + 5, 69, 1, 7, A[3])
            l.punto(x + 5, 68, O[2])

    def _farol(self, l, x, luz):
        # farol de cobre calado, en forma de cebolla
        l.rect(x, 9, 1, 4, X)
        for j, w in enumerate((1, 3, 5, 9, 13, 15, 15, 15, 13, 9, 5, 3)):
            l.rect(x - w // 2 - 1, 13 + j, w + 2, 1, X)
            for i in range(w):
                l.punto(x - w // 2 + i, 13 + j, luz[1] if 3 < j < 10 and (i + j) % 3 else C[1] if i > w // 3 else C[2])
        l.rect(x - 1, 18, 3, 3, luz[2])
        l.rect(x, 25, 1, 3, C[2])

    def visita(self, l):
        co.alfeizar(l, (M[1], M[3], M[4]))
        for x, c in ((14, A[1]), (246, R[2])):
            for y in (24, 46):
                l.disco(x, y, 8, c)
                l.disco(x, y, 7, Y[3])
                rosa8(l, x, y, 5, c, O[2], R[1])
        perfil(l, 47, 66, (3, 5, 3, 4, 7, 9, 10, 10, 8, 6, 7), (C[0], C[1], C[3]), X)
        l.linea([(42, 72), (38, 67)], X, 2)
        l.linea([(42, 71), (39, 68)], C[2], 1)
        l.rect(200, 74, 17, 3, X)
        l.rect(201, 75, 15, 1, C[2])
        l.rect(203, 68, 11, 7, X)
        uvas(l, 206, 69, 3)
        uvas(l, 211, 69, 3, (V[1], V[2], V[3]))

    def objetos(self):
        def nev(l):
            # nevera azul con arco calado, dos puertas y rosetas
            f = ojiva(14, 6, 26, 10)
            for y in range(5, 26):
                for x in range(3, 26):
                    if f(x, y):
                        l.punto(x, y, X if not (f(x - 1, y) and f(x + 1, y) and f(x, y - 1) and f(x, y + 1)) else Y[3])
            rosa8(l, 14, 18, 5, A[1], O[2], R[1])
            for y in (39, 58):
                l.rect(4, y, 18, 15, A[0])
                caja(l, 4, y, 18, 14, (A[4], A[1], A[0]))
                rosa8(l, 13, y + 7, 5, O[2], A[2], Y[3])

        def frutos(l, x, y, w, h):
            for k, c in enumerate((U[1], O[1], "8c4c2c", V[2], R[2])):
                xx = x + k * 5 if k < 5 else x
                l.rect(xx, y + 5, 5, 3, M[3])
                l.rect(xx + 1, y + 3, 3, 2, c)
                l.punto(xx + 2, y + 2, c)
            atlas(l, x + 30, y + 1, 21, 7, 2)

        def mesa(l):
            # nan, tetera de cobre y tazón pintado
            l.rect(3, 4, 20, 3, X)
            l.rect(4, 4, 18, 2, "e8b060")
            l.rect(5, 2, 16, 3, X)
            l.rect(6, 3, 14, 2, "f4cc84")
            for x in (8, 11, 14, 17):
                l.punto(x, 3, "a86830")
            l.rect(32, 1, 9, 6, X)
            l.rect(33, 2, 7, 4, C[1])
            l.rect(33, 2, 3, 4, C[2])
            l.rect(35, 0, 3, 2, X)
            l.rect(41, 1, 3, 3, X)
            for x in (47, 53):
                l.rect(x, 3, 5, 4, X)
                l.rect(x + 1, 4, 3, 2, Y[3])
                l.punto(x + 2, 5, A[1])

        def alt(l, on):
            # farol de cobre calado
            f = (1, 3, 5, 9, 13, 16, 17, 17, 17, 17, 16, 13, 9, 5, 3)
            for j, w in enumerate(f):
                l.rect(10 - w // 2 - 1, 13 + j, w + 2, 1, X)
                for i in range(w):
                    a, b = (i - w // 2) % 4, j % 4
                    vidrio = 3 < j < 12 and 0 < i < w - 1 and (a, b) not in ((0, 0), (2, 2)) and a != b
                    c = C[2] if i < w // 3 else C[1]
                    if vidrio:
                        c = ATL[(i // 3 + j // 3) % 3] if (i + j) % 5 == 0 else ("fff0b8" if abs(i - w // 2) < 4 else "f8c868") if on else ("d8ccb0" if i < w // 2 else "bcb094")
                    l.punto(10 - w // 2 + i, 13 + j, c)
            l.rect(9, 28, 3, 2, X)
            l.rect(10, 30, 1, 3, C[1])
            l.disco(10, 34, 1, C[2])

        f, fa = ob.lampara(X, C[1], (C[2],) * 3, (C[1],) * 3, (3,), 14, None, None, False, alt)
        return dict(
            heladera=ob.nevera(X, (A[1], A[2], A[3]), O, corte=30, redonda=5, manija="pomo", detalle=nev),
            tele=ob.tele(X, (M[1], M[2], M[4]), mando=(M[0], M[1], M[3]), mueble=ob.repisa(X, (A[0], A[2], A[3]), frutos), redonda=1, marco=O[0], perilla=O),
            mesita=ob.mesita(X, (M[1], M[3], M[4]), mesa, "torneada", (A[1], R[2], R[3])),
            balde=ob.balde(X, (M[1], M[3], M[4]), "cesta", [(3, 2, 6, 6, ATL[0]), (9, 4, 6, 4, ATL[2])], banda=(R[1], R[2], O[2])),
            radio=ob.tocadiscos(X, (M[1], M[3], M[4]), True, tipo="radio", metal=O),
            radio_apagada=ob.tocadiscos(X, (M[1], M[3], M[4]), False, tipo="radio", metal=O),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (A[1], A[2], A[4]), (Y[1], Y[3]), (A[1], A[2]), "seda", (R[1], R[2], R[3]), detalle=lambda l: [rosa8(l, x, y, 2, O[2], Y[3]) for x in (6, 19, 31, 43, 56) for y in (6, 46)]),
            calendario=ob.calendario(X, (R[1], R[2], R[3]), (Y[1], Y[3]), O, "clip", lambda l: [l.rect(x, 6, 1, 1, O[2]) for x in (3, 6, 10, 13)]),
            botiquin=ob.botiquin(X, (C[0], C[1], C[2]), (C[0], C[2], C[3]), cruz=R[2], placa=Y[3], tipo="maletin", metal=O[1]),
            camara=ob.camara(X, (A[0], A[1], A[2]), O, "reflex"),
            reloj=ob.reloj(X, (A[1], A[2], A[4]), (Y[1], Y[3]), R[0], O[1], "redondo"),
        )


def mezclar(k):
    return (R[0], "7c1828", O[0], "7c1828", U[0])[k]


CUARTO = Urumqi
