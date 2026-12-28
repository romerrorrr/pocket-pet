"""Chengdu bamboo teahouse: cañas doradas, laca de ají y pizarra, con pandas en la ventana y té de tapa en la mesa."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "1c1c1a"
B = ("8c7438", "b4984c", "d4bc68", "ecd88c", "faeeb8")  # caña dorada
V = ("28583c", "44804c", "74ac5c", "b0d47c")  # hoja
T = ("34403c", "4a5a52", "64766a", "8c9c88")  # pizarra verde
R = ("7c1c1c", "b83428", "e05c40", "f8a078")  # ají
W = ("d8d0ac", "ece6c8", "f8f4e0", "ffffff")  # papel
N = ("1c1c24", "34343e", "565660")  # negro de panda
Q = ("8c4420", "c4703c", "e8a468", "fcd4a0")  # cobre
P = ("a8bcc8", "dce6e8", "f8faf8")  # porcelana
Z = "3c68a8"


def cana(l, x, y, h, w=3, c=B, sem=0, paso=17):
    """Una caña de pie con sus nudos."""
    for j in range(h):
        k = (y + j + sem * 7) % paso
        for i in range(w):
            t = c[0] if k == 0 else c[4] if k == 1 and i < w - 1 and len(c) > 4 else c[3] if i == 0 else c[1] if i == w - 1 else c[2]
            l.punto(x + i, y + j, t)


def hojas(l, x, y, n, sem=1, c=V, largo=6):
    """Ramito de hojas de bambú que caen en punta."""
    q = random.Random(sem)
    for k in range(n):
        s = 1 if k % 2 else -1
        a, b = x + q.randint(-3, 3), y + q.randint(-2, 4)
        d = q.randint(largo - 2, largo)
        l.linea([(a, b), (a + s * d, b + q.randint(1, 4))], c[1 + k % 3], 1)
        l.linea([(a + s, b + 1), (a + s * (d - 2), b + 3)], c[k % 3], 1)


def panda(l, x, y, X=None, bambu=True, s=1):
    """Panda sentado de 19x19, apoyado en y. s = hacia dónde mira."""
    F = (
        "..nn.......nn..",
        ".nnnnwwwwwnnnn.",
        ".nnwwwwwwwwwnn.",
        "..wwwwwwwwwww..",
        ".wwwnnwwwnnwww.",
        ".wwnonwwwnonww.",
        ".wwnnnwnwnnnww.",
        ".swwwwwnwwwwws.",
        "..swwwnwnwwws..",
        "...ssswwwsss...",
        ".nnnnnnnnnnnnn.",
        "nnnnnnnnnnnnnnn",
        "nnmwwwwwwwwwmnn",
        "nnwwwwwwwwwwwnn",
        ".nwwwwwwwwwwwn.",
        "nnnnwwwwwwwnnnn",
        "nmmnnwwwwwnnmmn",
        "nnnnnssssssnnnn",
    )
    C = dict(n=N[0] if X else N[1], m=N[2], w=W[2] if not X else "f8f8f4", s="c8ccc4", o="ffffff")
    h = len(F)
    if X:
        for j, f in enumerate(F):
            for i, ch in enumerate(f):
                if ch != ".":
                    l.rect(x + i - 8, y - h + j, 3, 3, X)
    for j, f in enumerate(F):
        for i, ch in enumerate(f):
            if ch != ".":
                l.punto(x + (i if s > 0 else 14 - i) - 7, y - h + 1 + j, C[ch])
    if bambu:
        l.linea([(x - 3 * s, y - 9), (x + 6 * s, y - 4)], V[0], 2)
        l.linea([(x - 3 * s, y - 9), (x + 6 * s, y - 5)], V[2], 1)
        for a, b in ((-6, -11), (-6, -8), (-4, -12)):
            l.linea([(x - 3 * s, y - 9), (x + a * s, y + b)], V[2], 1)


def gaiwan(l, x, y, X=None, c=Z):
    """Taza de tapa de 11x9, apoyada en y."""
    f = (("...ww...", 2), ("..wwww..", 1), (".wwwwww.", 1), ("wwwwwwww", 0), ("wwwwwwww", 0), (".wwwwww.", 1), ("..wwww..", 2), ("wwwwwwww", 0))
    for paso in ((1, 0) if X else (0,)):
        for j, (r, _) in enumerate(f):
            for i, ch in enumerate(r):
                if ch == "w":
                    if paso:
                        l.rect(x + i - 1, y - 9 + j, 3, 3, X)
                    else:
                        l.punto(x + i, y - 8 + j, P[2] if i < 4 else P[1])
    l.rect(x + 1, y - 5, 6, 1, c)
    l.punto(x + 2, y - 3, c)
    l.punto(x + 5, y - 3, c)
    l.rect(x, y - 1, 8, 1, c)


def tetera_larga(l, x, y, X=None, s=-1):
    """Tetera de cobre de pico larguísimo, la de los maestros de té."""
    pico = [(x + s * 5, y - 4), (x + s * 13, y - 9), (x + s * 27, y - 17)]
    if X:
        l.linea(pico, X, 3)
        l.disco(x, y - 5, 7, X)
        l.rect(x - 2, y - 15, 5, 4, X)
    l.linea(pico, Q[1], 2 if not X else 1)
    l.linea(pico, Q[2], 1)
    l.disco(x, y - 5, 6, Q[1])
    l.disco(x - 1, y - 6, 4, Q[2])
    l.rect(x - 3, y - 9, 2, 3, Q[3])
    l.rect(x - 3, y - 11, 7, 1, Q[0])
    l.rect(x - 1, y - 13, 3, 2, Q[2])
    l.linea([(x - s * 5, y - 8), (x - s * 10, y - 7), (x - s * 9, y - 2), (x - s * 5, y - 2)], Q[0], 1)


def mascara(l, x, y, X=None, c=R):
    """Máscara de ópera de Sichuan, de 17x21, centrada en x, y."""
    for j in range(-11, 11):
        w = round(8.4 * math.sqrt(max(0, 1 - (j / 11.5) ** 2)) + (0.6 if j < 2 else 0))
        if X:
            l.rect(x - w - 1, y + j, w * 2 + 3, 1, X)
        for i in range(-w, w + 1):
            a = abs(i)
            col = c[1] if i < 3 else c[0]
            if a < 2 and j < 3:
                col = W[2]
            if a <= 1 and j < -4:
                col = B[3]
            if abs(j + 6 + a * 0.45) < 1.1 and 1 < a < 8:
                col = W[2]
            if abs(j + 3.4 + (a - 2) * 0.35) < 1.1 and 1 < a < 8:
                col = N[0]
            if abs(j) < 2 and 2 < a < 6:
                col = W[3] if j else N[0] if a == 4 else W[3]
            if 3 < j < 6 and a > 4:
                col = B[2] if (a + j) % 2 else W[2]
            if 5 <= j <= 6 and a < 4:
                col = N[0]
            if j > 8:
                col = N[1]
            l.punto(x + i, y + j, col)


class Chengdu(Cuarto):
    id = "chengdu"
    X = X
    foco = 92
    horizonte = 46
    sol = (112, 14)
    cielos = dict(dia=("a4c8c4", "bcd8c8", "d4e6cc", "ecf0d0"))
    nubes = ((130, 12, 26), (96, 20, 22), (18, 17, 26), (206, 13, 26))
    muro_id = ("bambu", "Painted bamboo blind", "Wall", "pared")
    esquina_id = ("butaca", "Bamboo chair & copper kettle", "Decor", "piso")
    ventana_nombre = "Bamboo window & tea counter"
    marco_capas = ((B[4], B[2], B[1]), (B[3], B[2], B[0]), (B[3], B[1], B[0]))
    marco_borde = "5c4c20"
    nevera_marco = (T[2], R[1])

    def pared(self, l, x, y, w, h):
        # cañas partidas, una al lado de la otra
        for px in range(x, x + w):
            i, k = px % 6, px // 6
            for py in range(y, y + h):
                n = (py - y + k * 11) % 31
                c = ("b0964e", B[2], B[3], B[3], B[2], "c4a858")[i]
                if i == 0:
                    c = "b0964e"
                elif n == 0:
                    c = "c0a454"
                elif n == 1:
                    c = B[4]
                elif trama(px, py) < 0.12:
                    c = B[2]
                l.punto(px, py, c)

    def zocalo(self, l, x, y, w, h):
        # madera pizarra con rombos y un filete de ají
        veta(l, x, y, w, h, (T[1], T[2], T[2]), True, 3, 0.3)
        for q in range(x - x % 16, x + w, 16):
            if q >= x:
                l.rect(q, y + 5, 1, h - 7, T[0])
            if x <= q + 1 < x + w:
                l.rect(q + 1, y + 5, 1, h - 7, T[3])
            for py in range(y + 7, y + h - 4):
                for px in range(max(x, q + 4), min(x + w, q + 14)):
                    d = abs(px - q - 8.5) * 1.5 + abs(py - (y + 14))
                    if 5.4 < d < 7:
                        l.punto(px, py, T[3])
                    elif d < 2:
                        l.punto(px, py, R[2])
        l.rect(x, y, w, 1, R[2])
        l.rect(x, y + 1, w, 2, R[1])
        l.rect(x, y + 3, w, 1, R[0])
        l.rect(x, y + h - 2, w, 1, T[1])
        l.rect(x, y + h - 1, w, 1, T[0])

    piso = staticmethod(baldosas(("9c8c74", "a89880", "948468"), "746450", ("b4a48c", "beae96", "ac9c80"), 28, None, True))

    def techo(self, l, w):
        # vigas de bambú amarradas
        l.rect(0, 0, w, 12, T[1])
        for x in range(w):
            for y in range(7):
                k = x % 40
                l.punto(x, y + 1, B[0] if k == 0 or y == 6 else B[4] if k == 1 or y == 1 else B[3] if y < 3 else B[2] if y < 5 else B[1])
            l.punto(x, 9, B[2] if x % 23 else B[0])
            l.punto(x, 10, B[1])
        for x in range(20, w, 40):
            for i in range(5):
                l.rect(x + i, 0, 1, 11, R[1] if i % 2 else R[2])
        l.rect(0, 11, w, 1, T[0])

    def izquierda(self, l):
        # estera de bambú enrollable con ristras de ají
        caja(l, 0, 15, 30, 103, (T[0], T[1], T[2]))
        for y in range(18, 116):
            l.rect(2, y, 26, 1, (B[3], B[2], B[1])[y % 3])
        for x in (6, 23):
            l.rect(x, 18, 1, 98, B[0])
        for y in (18, 114):
            l.rect(1, y, 28, 2, R[1])
            l.rect(1, y, 28, 1, R[2])
        for x, y0, n in ((10, 20, 14), (19, 20, 19)):
            l.rect(x, y0, 1, n * 3, V[0])
            for k in range(n):
                s = 1 if k % 2 else -1
                l.linea([(x, y0 + 2 + k * 3), (x + s * 3, y0 + 5 + k * 3)], R[1 + k % 2], 2)
                l.punto(x + s, y0 + 3 + k * 3, R[3])

    def muro(self, l):
        # cortina de papel de bambú: bosque pintado con dos pandas
        l.rect(157, 14, 88, 5, "5c4c20")
        for x in range(157, 245):
            for y in range(14, 19):
                l.punto(x, y, B[0] if x % 29 == 0 else B[4] if y == 15 else B[3] if y < 17 else B[1])
        for x in (170, 201, 232):
            l.rect(x, 12, 2, 8, R[1])
        for y in range(19, 116):
            for x in range(160, 242):
                c = "e4e4b8" if y % 3 == 0 else "f0f0cc"
                if trama(x, y) < 0.1 + max(0, y - 80) * 0.012:
                    c = "d0dca4"
                l.punto(x, y, c)
        for x in (160, 241):
            l.rect(x, 19, 1, 97, B[1])
        # niebla de cerros en tinta aguada
        for x in range(161, 241):
            a = 62 + round(6 * math.sin(x / 9) + 3 * math.sin(x / 4.2))
            for y in range(a, a + 14):
                if trama(x, y) < 0.5 - (y - a) * 0.035:
                    l.punto(x, y, "c0d4a0")
        suave = ("84ac74", "9cc084", "b4d498", "cce4b0", "dcecc4")
        for k, x in enumerate((168, 187, 208, 222)):
            cana(l, x, 19, 92, 2, suave, k, 15)
        fuerte = ("5c9058", "6ca45c", "84b868", "a4d07c", "c8e498")
        for k, (x, w) in enumerate(((163, 4), (176, 3), (196, 3), (215, 3), (237, 3))):
            cana(l, x, 19, 95, w, fuerte, k + 2, 19)
        for x, y, n, q in ((166, 26, 5, 1), (178, 34, 6, 2), (197, 28, 5, 3), (217, 38, 6, 4), (236, 27, 6, 5), (170, 48, 5, 6), (232, 50, 5, 7), (166, 72, 6, 8), (185, 44, 5, 9), (208, 46, 5, 10), (178, 84, 5, 11), (238, 68, 5, 12), (165, 96, 5, 13)):
            hojas(l, x, y, n, q, ("4c8450", "64a058", "84b868", "a8d080"), 8)
        for x in range(161, 241):
            h = 3 + (x * 7) % 5
            l.rect(x, 115 - h, 1, h, V[1 + x % 3])
        panda(l, 230, 112, None, True, -1)
        panda(l, 170, 113, None, False)
        l.rect(158, 115, 86, 3, B[2])
        l.rect(158, 115, 86, 1, B[4])
        l.rect(158, 117, 86, 1, B[0])
        # repisa de caña con ménsulas
        co.repisa(l, 157, 56, 88, (B[0], B[2], B[4]), False)
        for x in range(162, 245, 21):
            l.rect(x, 56, 1, 4, B[0])
        for x, s in ((164, 1), (237, -1)):
            l.linea([(x, 60), (x + s * 5, 60)], B[0], 1)
            l.linea([(x, 65), (x + s * 5, 60)], B[1], 2)
            l.rect(x - (s < 0), 60, 2, 7, B[2])

    def hueco(self, x, y):
        a, b = min(x - 80, 146 - x), min(y - 18, 78 - y)
        return a + b >= 6

    def barrotes(self, l, h):
        for y in range(18, 30):  # persiana recogida
            for x in range(80, 147):
                if h[y, x]:
                    l.punto(x, y, B[0] if y == 29 or x in (92, 134) else (B[3], B[2], B[1])[y % 3] if y < 25 else B[4] if y == 25 else B[2])
        for x in (92, 134):
            l.rect(x, 30, 1, 6, R[1])
            l.rect(x - 1, 35, 3, 4, R[2])
        barrote(l, h, 98, 30, 2, 49, B[3])
        barrote(l, h, 99, 30, 1, 49, B[1])
        barrote(l, h, 98, 43, 49, 1, B[3])
        barrote(l, h, 98, 44, 49, 1, B[1])

    def hueco_visita(self, x, y):
        a, b = min(x - 32, 227 - x), min(y - 12, 76 - y)
        return a + b >= 8

    def barrotes_visita(self, l, h):
        for y in range(12, 21):
            for x in range(32, 228):
                if h[y, x]:
                    l.punto(x, y, B[0] if y == 20 or x % 40 == 32 else (B[3], B[2], B[1])[y % 3])
        for x in (96, 162):
            barrote(l, h, x, 21, 3, 56, B[3])
            barrote(l, h, x + 2, 21, 1, 56, B[1])
        for x in (72, 192):
            l.rect(x, 21, 1, 5, R[1])
            l.rect(x - 1, 25, 3, 5, R[2])

    def sobre_marco(self, l):
        for x, y in ((80, 15), (143, 15), (80, 78), (143, 78)):  # amarres
            for i in range(4):
                l.rect(x + i, y, 1, 4, R[1] if i % 2 else R[2])

    def mueble(self, l):
        # mostrador de casa de té: gaiwanes en fila y puertas de estera
        caja(l, 66, 85, 94, 4, (T[0], T[2], T[3]))
        caja(l, 69, 89, 88, 29, (T[0], T[1], T[2]))
        l.rect(72, 92, 82, 11, "5c6c60")
        for k, x in enumerate(range(74, 150, 11)):
            gaiwan(l, x, 102, None, (Z, R[1])[k % 2])
        l.rect(72, 103, 82, 1, B[3])
        for x in (72, 100, 128):
            for y in range(105, 115):
                for i in range(26):
                    a, b = (i // 3 + (y - 105) // 2) % 2, i % 3
                    l.punto(x + i, y, (B[3] if a else B[2]) if b else B[1])
            l.rect(x + 11, 108, 4, 3, R[1])
        l.rect(69, 116, 88, 2, T[0])
        co.velador(l, (B[1], "fff0b0", "fffbe0"), (R[0], R[1], R[3]), 4, (9, 11, 13, 15, 15, 15, 13, 11, 9), R[1])
        # latas de té
        for x, c, h in ((99, R[1], 11), (107, V[1], 8)):
            l.rect(x, 85 - h, 7, h, c)
            l.rect(x, 85 - h, 1, h, W[0])
            l.rect(x + 1, 84 - h, 5, 1, B[3])
            l.rect(x + 1, 88 - h, 5, 3, W[1])

    def esquina(self, l):
        l.rect(332, 70, 24, 26, "7c6430")
        # butaca de bambú y fogón con la tetera de pico largo
        for x in (330, 354):
            cana(l, x, 68, 50, 3, B, x, 14)
        for y in (68, 76, 84):
            l.rect(330, y, 27, 2, B[3])
            l.rect(330, y + 1, 27, 1, B[1])
        for x in range(334, 354, 3):
            l.rect(x, 70, 2, 24, B[2])
            l.rect(x, 70, 1, 24, B[4])
        l.rect(327, 94, 33, 5, B[2])
        l.rect(327, 94, 33, 1, B[4])
        l.rect(327, 98, 33, 1, B[0])
        l.rect(331, 90, 25, 5, R[1])
        l.rect(331, 90, 25, 1, R[3])
        l.rect(331, 94, 25, 1, R[0])
        l.rect(332, 108, 24, 2, B[2])
        l.rect(332, 109, 24, 1, B[0])
        # mesita con la tetera
        perfil(l, 335, 107, (10, 12, 12, 12, 11, 10, 10, 11, 12, 12, 12), (T[0], T[1], T[3]))
        l.rect(332, 112, 6, 4, "fc9c3c")
        tetera_larga(l, 335, 107, None, 1)

    def adornos(self, l):
        mascara(l, 342, 29, None)
        for x in (334, 350):
            l.rect(x, 24, 1, 14, B[2])
            l.rect(x - 1, 37, 3, 5, R[2])

    def tapete(self, l):
        def centro(x, y):
            a, b = (x + (y // 7 % 2) * 9) % 18, (y - 125) % 7
            if (a - b) % 18 in (3, 4) and b < 5 or (a + b) % 18 == 12 and b < 4:
                return V[2] if b < 2 else V[1]
            return W[1] if trama(x, y) > 0.15 else W[0]

        tapete_marco(l, [(1.2, R[1]), (0.8, B[2]), (1.2, T[1])], centro, X, R[1])
        cojin(l, (R[0], R[1], R[2], X))

    # --- el río Jin, el puente techado y los pandas
    def lejos(self, l, luces):
        pa.cerros(l, 34, 5, "b4d0bc", 24, 0.6, 1.8)
        pa.cerros(l, 41, 3, "90b898", 18, 2, 1.2, "acccac")
        for x in range(-2, 262, 11):
            pa.copa(l, x, 47, 6, ("5c8c5c", "78a86c", "9cc484", "c0dca0"), x)

    def _puente(self, l, x, base, luces):
        """Puente techado de Anshun, de 66 de ancho."""
        for i in range(66):  # tres arcos
            a = (i % 22) - 11
            h = 9 - round(math.sqrt(max(0, 81 - a * a)) * 0.8)
            l.rect(x + i, base - 9, 1, max(3, h + 1), "c4b498" if i % 22 < 14 else "a89c84")
            l.punto(x + i, base - 9, "e4d8bc")
        l.rect(x + 2, base - 18, 62, 9, "7c3424")
        for i in range(4, 62, 5):
            l.rect(x + i, base - 16, 3, 5, "fcdc94")
            luces.append((x + i, base - 16, 3, 5, 0))
        l.rect(x + 2, base - 11, 62, 1, R[2])
        for a, b, y in ((0, 66, base - 21), (22, 22, base - 29)):
            for j in range(4):
                l.rect(x + a + 3 - j, y + j - 1, b - 6 + j * 2, 1, T[1] if j % 2 else T[2])
            for s, q in ((-1, x + a - 1), (1, x + a + b)):
                l.punto(q, y + 1, T[0])
                l.punto(q + s, y, T[0])
        l.rect(x + 25, base - 25, 16, 4, "8c3c28")
        for i in (27, 32, 37):
            l.rect(x + i, base - 25, 2, 3, "fcdc94")
            luces.append((x + i, base - 25, 2, 3, 0))
        for i in (1, 21, 44, 64):
            l.rect(x + i, base - 16, 1, 3, R[2])
            luces.append((x + i, base - 16, 1, 2, 0))

    def medio(self, l, luces):
        pa.agua(l, 54, 74, ("5c9488", "78b09c", "a8d0b0", "e4f0cc"), 4, 110)
        for x in (100, 6, 194):
            self._puente(l, x, 58, luces)
            for i in range(66):
                for y in range(59, 66):
                    if trama(x + i, y) < 0.3 - (y - 59) * 0.04:
                        l.punto(x + i, y, "c87c50" if i % 5 < 3 else "e8c488")

    def cerca(self, l, luces):
        for x in range(260):
            h = 5 + round(1.6 * math.sin(x / 7)) + (x * 5) % 3
            for x0 in (133, 52, 222):
                h = max(h, round(13 - ((x - x0) / 6) ** 2) + x % 2)
            l.rect(x, 74 - h, 1, h, V[1] if x % 3 else V[2])
            l.punto(x, 74 - h, V[3] if x % 2 else V[2])
        verde = (V[0], V[1], V[2], V[3], "d8ec9c")
        for k, x in enumerate((97, 102, 158, 162, 4, 9, 40, 72, 206, 211, 236, 254)):
            cana(l, x, 0, 72, 2, verde, k, 13)
            for j in range(4):
                hojas(l, x, 5 + j * 13 + k % 5, 4, k * 5 + j, V, 7)
        panda(l, 133, 63)
        panda(l, 52, 63)
        panda(l, 222, 63, None, True, -1)

    def porche(self):
        def biombo(l, x, y):
            for yy in range(y + 4, y + 36):
                l.rect(x + 3, yy, 14, 1, (B[3], B[2], B[1])[yy % 3])
            l.rect(x + 3, y + 3, 14, 1, X)
            l.rect(x + 3, y + 36, 14, 1, X)
            mascara(l, x + 10, y + 19, X)
            for a in (4, 11):
                caja(l, x + a, y + 42, 5, 15, (T[3], T[1], T[0]))

        def barril(l, c):
            # mesita de bambú con dos gaiwanes y la tetera
            l.rect(223, 91, 32, 4, X)
            l.rect(224, 92, 30, 2, B[3])
            l.rect(224, 93, 30, 1, B[1])
            for x in (226, 248):
                l.rect(x, 94, 5, 14, X)
                l.rect(x + 1, 94, 3, 13, B[2])
                l.rect(x + 1, 94, 1, 13, B[4])
            l.linea([(231, 105), (247, 96)], B[1], 1)
            l.linea([(231, 96), (247, 105)], B[2], 1)
            tetera_larga(l, 234, 90, X, 1)
            gaiwan(l, 245, 90, X)

        return dict(
            borde=X, pared=("a88c48", B[1], B[2], B[3]), piso=("746450", "948468", "9c8c74", "a89880", "beae96"), madera=("5c4c20", B[0], B[1], B[2], B[4]), poste=(B[0], B[2], B[4]), banca=("5c4c20", B[0], B[1], B[2], B[4]),
            jardinera=(R[0], R[1], R[2]), cortina=(R[0], R[1], R[2]), hojas=V, flores=(R[2], B[3], R[3]), tapete=(R[1], R[0], B[3]),
            farol=self._farol, cubierta=co.techo_paja(X, (B[0], B[1], B[3])), hoja=co.puerta(X, (T[0], T[1], T[3]), None, Q[2], None, detalle=biombo),
            baranda=self._baranda, objeto=barril,
        )

    def _baranda(self, l, c):
        # cañas en cruz, amarradas con cuerda roja
        for x in range(46, 214, 21):
            l.linea([(x, 64), (x + 18, 75)], B[2], 2)
            l.linea([(x + 18, 64), (x, 75)], B[3], 2)
            l.rect(x + 8, 68, 3, 3, R[1])
            l.rect(x - 3, 62, 3, 16, B[3])
            l.rect(x - 1, 62, 1, 16, B[1])
        for y in (60, 76):
            l.rect(41, y, 178, 4, X)
            for x in range(41, 219):
                l.rect(x, y, 1, 3, B[0] if x % 21 == 0 else B[2])
                l.punto(x, y, B[4])

    def _farol(self, l, x, luz):
        # farol rojo de Jinli
        l.rect(x, 9, 1, 4, X)
        for j, w in enumerate((5, 11, 13, 15, 15, 15, 15, 13, 11, 5)):
            l.rect(x - w // 2 - 1, 13 + j, w + 2, 1, X)
            for i in range(w):
                l.punto(x - w // 2 + i, 13 + j, B[3] if j in (0, 9) else R[1] if i % 4 == 0 else luz[1] if 3 < i < w - 4 else R[2])
        for a in (-1, 1):
            l.rect(x + a, 24, 1, 5, R[1])
        l.rect(x, 24, 1, 6, B[3])

    def visita(self, l):
        co.alfeizar(l, (T[0], T[2], T[3]))
        for x, y, n in ((12, 8, 17), (20, 8, 13), (240, 8, 13), (249, 8, 17)):
            l.rect(x, y, 1, n * 3, V[0])
            for k in range(n):
                s = 1 if k % 2 else -1
                l.linea([(x, y + 2 + k * 3), (x + s * 3, y + 5 + k * 3)], R[1 + k % 2], 2)
                l.punto(x + s, y + 3 + k * 3, R[3])
        tetera_larga(l, 52, 77, X, 1)
        for x in (190, 204):
            gaiwan(l, x, 77, X, (Z, R[1])[x % 4 // 2])

    def objetos(self):
        def nev(l):
            # armario de estera con un panda asomado
            l.rect(4, 6, 20, 32, X)
            for y in range(7, 37):
                l.rect(5, y, 18, 1, (B[4], B[3], B[2])[y % 3])
            panda(l, 14, 33, None, False)
            hojas(l, 8, 11, 4, 3)
            hojas(l, 20, 10, 4, 5)
            l.rect(4, 47, 20, 24, X)
            for y in range(48, 70):
                for i in range(18):
                    a = (i // 3 + (y - 48) // 2) % 2
                    l.punto(5 + i, y, (B[3] if a else B[2]) if i % 3 else B[1])
            l.disco(14, 59, 4, R[1])
            l.disco(14, 59, 2, B[3])

        def tazas(l, x, y, w, h):
            gaiwan(l, x + 2, y + 8)
            gaiwan(l, x + 14, y + 8, None, R[1])
            for k, c in enumerate((R[1], V[1], Q[1])):  # frascos de ají, té y pimienta
                l.rect(x + 29 + k * 8, y + 2, 6, 6, c)
                l.rect(x + 29 + k * 8, y + 2, 1, 6, W[1])
                l.rect(x + 30 + k * 8, y + 1, 4, 1, B[3])

        def mesa(l):
            gaiwan(l, 5, 7, X)
            # plato de dumplings en aceite de ají
            l.rect(19, 4, 18, 3, X)
            l.rect(20, 5, 16, 2, P[2])
            for x in (21, 26, 31):
                l.rect(x - 1, 2, 5, 3, X)
                l.rect(x, 3, 3, 2, W[2])
            l.rect(20, 5, 16, 1, R[2])
            # fichas de mahjong
            for x, c in ((42, V[1]), (47, R[1]), (52, Z)):
                l.rect(x - 1, 1, 6, 6, X)
                l.rect(x, 2, 4, 4, W[3])
                l.rect(x, 5, 4, 1, V[1])
                l.rect(x + 1, 3, 2, 1, c)

        def alt(l, on):
            # farol rojo con hojas de bambú
            for j, w in enumerate((7, 13, 16, 18, 19, 19, 19, 19, 18, 16, 13, 7)):
                l.rect(10 - w // 2 - 1, 15 + j, w + 2, 1, X)
                for i in range(w):
                    k = abs(i - w // 2)
                    c = ("ffd070" if k < 4 else "f88848") if on else (R[2] if k < 5 else R[1])
                    l.punto(10 - w // 2 + i, 15 + j, B[3] if j in (0, 11) else R[0] if k in (4, 8) else c)
            for a, b in ((8, 19), (10, 22), (9, 24)):
                l.linea([(a, b), (a + 3, b - 1)], V[0], 1)
            l.rect(6, 27, 9, 1, X)
            for x in (8, 10, 12):
                l.rect(x, 28, 1, 8, B[2] if x == 10 else R[1])

        f, fa = ob.lampara(X, B[2], ("ffd070",) * 3, (R[1],) * 3, (3,), 16, None, None, False, alt)
        oro = (Q[0], Q[1], Q[3])
        return dict(
            heladera=ob.nevera(X, (T[0], T[2], T[3]), oro, corte=42, redonda=2, manija="pomo", detalle=nev),
            tele=ob.tele(X, (R[0], R[1], R[2]), mando=(B[1], B[2], B[4]), mueble=ob.repisa(X, (B[0], B[2], B[4]), tazas), redonda=4, marco=N[0], perilla=(T[0], T[2], T[3])),
            mesita=ob.mesita(X, (B[0], B[2], B[4]), mesa, "recta"),
            balde=ob.balde(X, (B[0], B[2], B[4]), "cesta", [(3, 3, 6, 5, V[2]), (9, 2, 6, 6, R[2])], asa=True),
            radio=ob.tocadiscos(X, (R[0], R[1], R[2]), True, tipo="radio", metal=oro),
            radio_apagada=ob.tocadiscos(X, (R[0], R[1], R[2]), False, tipo="radio", metal=oro),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (B[0], B[2], B[4]), (W[0], W[2]), (V[1], V[2]), "mapa", (T[1], T[2], T[3]), detalle=lambda l: [l.rect(x + i, y, 1, 3, R[1 + i % 2]) for x in (1, 57) for y in (4, 46) for i in range(5)]),
            calendario=ob.calendario(X, (V[0], V[1], V[2]), (W[0], W[2]), oro, "cuerda", lambda l: [l.rect(7, 5, 3, 2, R[2])]),
            botiquin=ob.botiquin(X, (B[0], B[2], B[4]), (T[1], T[2], T[3]), cruz=R[1], placa=W[2], tipo="gabinete", metal=Q[2]),
            camara=ob.camara(X, (V[0], V[1], V[2]), oro, "reflex"),
            reloj=ob.reloj(X, (N[0], N[1], N[2]), (W[1], W[3]), N[0], R[1], "redondo", lambda l: [l.rect(x, y, 5, 4, X) for x, y in ((0, 0), (16, 0))] + [l.rect(x, y, 3, 2, N[1]) for x, y in ((1, 1), (17, 1))]),
        )


CUARTO = Chengdu
