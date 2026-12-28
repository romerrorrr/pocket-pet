"""Old clock shop: papel verde oliva, caoba y latón. La ventana es la carátula del reloj de la torre."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "1f1514"
L = ("a3aa84", "b7bd97", "c6cba8", "d8dcbf")  # oliva claro
A = ("4a1f1c", "6e2f28", "8f4436", "b06450", "cf8d72")  # caoba
O = ("7a531e", "b98a34", "e0b452", "f7de96")  # latón
C = ("d9ccac", "f1e7cd", "fcf7e6")
V = ("3b5238", "57734a", "7f9c63")
AZ = ("2f4a5c", "4a7084", "7fa6b4")


def engrane(l, cx, cy, r, c=O, dientes=10, hueco=True):
    for j in range(-r - 1, r + 2):
        for i in range(-r - 1, r + 2):
            d = math.hypot(i, j)
            q = r + (1 if math.cos(math.atan2(j, i) * dientes) > 0.1 else -0.6)
            if d <= q and not (hueco and r * 0.35 < d < r * 0.62 and math.cos(math.atan2(j, i) * 4) < 0.55):
                l.punto(cx + i, cy + j, c[2] if i + j < -r * 0.5 else c[0] if i + j > r * 0.8 else c[1])
    l.punto(cx, cy, c[0])


def relojito(l, cx, cy, r, caja_=A, cara=C, h=(2, 7)):
    l.disco(cx, cy, r + 1, caja_[0])
    l.disco(cx, cy, r, caja_[2])
    l.disco(cx, cy, r - 1, cara[2])
    for k in (0, 3, 6, 9):
        a = k * math.pi / 6
        l.punto(round(cx + (r - 2) * math.cos(a)), round(cy + (r - 2) * math.sin(a)), caja_[1])
    for k, q in ((h[0], r - 4), (h[1], r - 3)):
        a = k * math.pi / 6 - math.pi / 2
        l.linea([(cx, cy), (cx + round(q * math.cos(a)), cy + round(q * math.sin(a)))], X, 1)


def cucu(l, x, y):
    """Reloj cucú de 21x26 con sus pesas."""
    for j in range(8):
        l.rect(x + 10 - j - 2, y + j, j * 2 + 5, 1, A[1] if j % 2 else A[3])
    caja(l, x + 3, y + 8, 15, 14, (A[1], A[2], A[4]))
    l.rect(x + 8, y + 4, 5, 4, X)
    l.rect(x + 9, y + 5, 3, 2, "f3d585")
    relojito(l, x + 10, y + 15, 5, (A[0], A[1], O[2]), C, (10, 2))
    for q in (3, 5, 15, 17):
        l.rect(x + q, y + 20, 2, 2, V[1])
    for q, h in ((7, 9), (13, 5)):
        l.rect(x + q, y + 22, 1, h, O[1])
        l.rect(x + q - 1, y + 22 + h, 3, 4, A[1])


class Relojeria(Cuarto):
    id = "relojeria"
    X = X
    foco = 95
    horizonte = 46
    sol = (140, 12)
    nubes = ((104, 11, 26), (146, 18, 24), (30, 14, 22), (212, 20, 26))
    muro_id = ("relojes", "Wall of clocks", "Furniture", "piso")
    esquina_id = ("pendulo", "Grandfather clock", "Furniture", "piso")
    ventana_nombre = "Tower dial window & workbench"
    marco_capas = ((C[2], C[1], C[0]), (O[3], O[2], O[1]), (O[2], O[1], O[0]), (A[4], A[2], A[1]), (A[3], A[1], A[0]))
    marco_borde = A[0]
    nevera_marco = (O[2], A[3])
    pared = staticmethod(papel(L, [(0, 0, L[3]), (0, 1, L[0]), (-1, 2, L[0]), (1, 2, L[0]), (0, 3, L[3]), (0, -1, L[0])], 16, 10))
    zocalo = staticmethod(con_moldura(paneles((A[1], A[2], A[2]), A[0], A[4], 24), (A[4], A[2], A[0]), (O[1], A[1], A[0])))

    def piso(self, l, x, y, w, h, plano=False):
        # parqué en damero de tablillas
        t = 16
        r = (("a86f42", "bd8250", "cf9862"), ("96603a", "a87044", "bd8250"))
        for yy in range(y, y + h):
            for xx in range(x, x + w):
                j, i = (yy - y) // (14 if plano else 10), xx // t
                k = (i + j) % 2
                a = (xx % t) if k else ((yy - y) % (14 if plano else 10)) * 1.4
                b = 0.5 + 0.5 * math.sin(xx * 0.9 + yy * 2.3 + i * 5)
                c = r[k][1] if trama(xx, yy) > b * 0.45 else r[k][2 if b > 0.6 else 0]
                if int(a) % 4 == 0:
                    c = r[1][0]
                l.punto(xx, yy, c)
        for yy in range(y, y + h, 14 if plano else 10):
            l.rect(x, yy, w, 1, "7a4a2c")

    def techo(self, l, w):
        veta(l, 0, 0, w, 9, (A[0], A[1], A[2]), False, 5)
        l.rect(0, 0, w, 1, A[0])
        for x in range(0, w, 10):  # dentículos
            l.rect(x, 8, 6, 3, A[3])
            l.rect(x, 8, 6, 1, A[4])
            l.rect(x + 5, 9, 1, 2, A[1])
            l.rect(x + 6, 8, 4, 3, A[0])
        l.rect(0, 11, w, 1, O[1])
        for x in range(24, w, 60):
            engrane(l, x, 4, 3, O, 8, False)

    def izquierda(self, l):
        for x, y, r in ((13, 30, 10), (8, 56, 7), (20, 72, 6)):
            relojito(l, x, y, r, (A[0], A[1], O[2]) if r > 7 else A, C, (r % 12, (r * 5) % 12))
        l.rect(13, 41, 1, 9, O[1])
        l.disco(13, 51, 2, O[2])

    def muro(self, l):
        # tablero de caoba con relojes y estantes de vidrio
        l.rect(154, 11, 92, 107, A[0])
        veta(l, 156, 13, 88, 105, (A[1], A[2], A[2]), True, 8, 0.3)
        l.rect(158, 14, 84, 41, "566247")
        for y in range(14, 55):
            for x in range(158, 242):
                if (x + y) % 8 == 0 or (x - y) % 8 == 0:
                    l.punto(x, y, "657353")
        for x in (154, 243):
            caja(l, x, 11, 3, 107, (A[0], A[3], A[4]))
        caja(l, 154, 11, 92, 3, (O[0], O[2], O[3]))
        cucu(l, 214, 16)
        relojito(l, 199, 46, 5, O, C, (4, 11))
        co.repisa(l, 157, 56, 86, (A[0], A[3], A[4]), False)
        r = random.Random(5)
        for j, y in enumerate((78, 97, 116)):
            l.rect(158, y - 17, 84, 17, "8d9a70" if j % 2 else "97a47a")
            for x in range(158, 242):
                l.punto(x, y - 17, "6c7853")
                if trama(x, y) < 0.5:
                    l.punto(x, y - 16, "6c7853")
            caja(l, 157, y, 86, 2, (O[0], O[2], O[3]))
            x = 161
            k = j
            while x < 232:
                t = k % 5
                if t == 0:  # reloj de chimenea
                    l.rect(x, y - 3, 15, 3, A[2])
                    l.rect(x, y - 3, 15, 1, A[4])
                    relojito(l, x + 7, y - 9, 5, (A[0], A[2], A[4]), C, (k, 5))
                    x += 17
                elif t == 1:  # despertador
                    c = (("8c2f34", "c04a48", "e8806c"), AZ, O)[j]
                    l.rect(x + 1, y - 13, 3, 2, O[2])
                    l.rect(x + 7, y - 13, 3, 2, O[2])
                    relojito(l, x + 5, y - 7, 4, (X, c[1], c[2]), C, (9, 1))
                    l.punto(x + 2, y - 1, O[1])
                    l.punto(x + 8, y - 1, O[1])
                    x += 13
                elif t == 2:  # campana de vidrio con engranes
                    for a in range(11):
                        q = 5 if a > 2 else 3 + a
                        l.punto(x + 6 - q, y - 13 + a, "c9dcd4")
                        l.punto(x + 6 + q, y - 13 + a, "9fb8ae")
                    l.rect(x + 4, y - 14, 5, 1, "c9dcd4")
                    engrane(l, x + 6, y - 6, 3)
                    l.rect(x + 1, y - 2, 11, 2, A[3])
                    x += 14
                elif t == 3:  # reloj de arena
                    l.rect(x, y - 12, 8, 2, O[2])
                    l.rect(x, y - 2, 8, 2, O[1])
                    for a in range(8):
                        q = abs(a - 3.5)
                        l.rect(x + 4 - round(q), y - 10 + a, max(1, round(q * 2)), 1, "f3d585" if a in (2, 3, 4, 6, 7) else "c9dcd4")
                    x += 11
                else:
                    engrane(l, x + 5, y - 6, 5, O, 10)
                    x += 14
                k += 1

    def hueco(self, x, y):
        return (x - 113) ** 2 + (y - 48) ** 2 <= 30.4 ** 2

    def hueco_visita(self, x, y):
        for cx, r in ((64, 32), (130, 32.4), (196, 32)):
            if (x - cx) ** 2 + ((y - 44)) ** 2 <= r * r:
                return True
        return False

    def _caratula(self, l, h, cx, cy, r, manos=True):
        for a in range(720):
            for q, c in ((r - 7, A[1]), (r - 1, A[1])):
                x, y = round(cx + q * math.cos(a / 114.6)), round(cy + q * math.sin(a / 114.6))
                if h[y, x]:
                    l.punto(x, y, c)
        for k in range(12):
            a = k * math.pi / 6
            for q in range(r - 6, r - 1):
                x, y = cx + q * math.cos(a), cy + q * math.sin(a)
                for s in ((0,) if k % 3 else (-1, 0, 1)):
                    px, py = round(x - s * math.sin(a)), round(y + s * math.cos(a))
                    if h[py, px]:
                        l.punto(px, py, A[0])
        if manos:
            for a, q in ((-2.2, r - 14), (-0.5, r - 9)):
                l.linea([(cx - 3 * math.cos(a), cy - 3 * math.sin(a)), (cx + q * math.cos(a), cy + q * math.sin(a))], A[0], 1)
        l.disco(cx, cy, 2, O[1])

    def barrotes(self, l, h):
        self._caratula(l, h, 113, 48, 30, False)

    def barrotes_visita(self, l, h):
        for cx in (64, 130, 196):
            self._caratula(l, h, cx, 44, 31)

    def sobre_marco(self, l):
        for a, b in ((-28, -27), (28, -27), (-28, 27), (28, 27)):
            engrane(l, 113 + a, 48 + b, 4, O, 9)

    def mueble(self, l):
        # banco de relojero con cajoncitos
        l.rect(68, 85, 90, 4, A[0])
        caja(l, 68, 85, 90, 3, (A[1], A[3], A[4]))
        veta(l, 70, 89, 86, 29, (A[0], A[1], A[2]), False, 4)
        for i in range(6):
            for j in range(3):
                x, y = 73 + i * 9 + (i > 2) * 26, 91 + j * 8
                l.rect(x, y, 8, 7, A[0])
                caja(l, x, y, 8, 6, (A[1], A[3], A[4]))
                l.rect(x + 3, y + 2, 2, 2, O[2])
        l.rect(101, 91, 25, 23, X)
        engrane(l, 109, 100, 6)
        engrane(l, 119, 107, 5, (AZ[0], AZ[1], AZ[2]))
        engrane(l, 119, 96, 3, O, 8)
        l.rect(70, 115, 86, 3, A[0])
        l.rect(70, 115, 86, 1, O[1])
        co.velador(l, ("7fa86a", "b8d890", "e8f6c4"), O, 6, (9, 11, 12, 13, 14, 15, 15), V[0], 85)
        # lupa y tornillos
        l.disco(104, 79, 4, O[1])
        l.disco(104, 79, 3, "d8ecec")
        l.punto(103, 78, "ffffff")
        l.rect(104, 83, 1, 2, O[1])
        for x in (96, 98, 111, 113):
            l.punto(x, 84, O[2])

    def esquina(self, l):
        # reloj de péndulo
        for j in range(8):
            l.rect(330 + max(0, 6 - j * 2) if j < 3 else 329, 24 + j, 31 - (max(0, 6 - j * 2) if j < 3 else 0), 1, A[3] if j < 2 else A[2])
        l.disco(337, 23, 2, O[2])
        l.disco(355, 23, 2, O[2])
        caja(l, 331, 32, 29, 28, (A[0], A[2], A[4]))
        relojito(l, 345, 46, 11, (O[0], O[1], O[2]), C, (10, 2))
        for k in range(12):
            a = k * math.pi / 6
            l.punto(round(345 + 8 * math.cos(a)), round(46 + 8 * math.sin(a)), A[1])
        caja(l, 334, 60, 24, 40, (A[0], A[1], A[3]))
        l.rect(337, 63, 18, 34, X)
        l.rect(338, 64, 16, 32, "4a3a2c")
        for x, h in ((341, 12), (350, 18)):
            l.rect(x, 64, 1, h, O[1])
            l.rect(x - 1, 64 + h, 3, 7, O[2])
            l.rect(x - 1, 64 + h, 1, 7, O[3])
        l.rect(346, 64, 1, 20, O[1])
        l.disco(346, 87, 4, O[2])
        l.disco(345, 86, 1, O[3])
        caja(l, 330, 100, 30, 18, (A[0], A[2], A[4]))
        caja(l, 334, 103, 22, 11, (A[3], A[1], A[0]))
        l.rect(330, 116, 30, 2, A[0])

    def adornos(self, l):
        relojito(l, 252, 90, 5, A, C, (1, 6))

    def tapete(self, l):
        def centro(x, y):
            d = math.hypot((x - 158) / 3.2, y - 138.5)
            if d < 3:
                return O[2]
            if 6.2 < d < 7.4:
                return O[2]
            if abs(((x + y) % 14) - 7) < 1 and d > 8:
                return V[1]
            return V[0]
        tapete_marco(l, [(1.2, O[1]), (1.6, A[1]), (0.8, O[2])], centro, X, O[2])
        for k in range(12):
            a = k * math.pi / 6
            l.rect(round(158 + 16.5 * math.cos(a)), round(138.5 + 5.2 * math.sin(a)), 2, 1, C[1])
        cojin(l, (A[1], A[2], A[4], X))

    # --- la ciudad desde la torre
    def lejos(self, l, luces):
        pa.picos(l, 46, ((26, 20, 60), (74, 25, 72), (128, 19, 60), (186, 24, 74), (240, 21, 64)), "93a7c4", "aebfd4", ("f6f8fa", "d4deea"))
        pa.cerros(l, 40, 3, "8fae8a", 24, 1.2, 1.5, "a9c496")

    def medio(self, l, luces):
        r = ("4f7c50", "6a9a5c", "8db870", "b2d284")
        T_ = (("b85a44", "8c4036", "d88460"), ("c06e48", "965038", "de9668"), ("a04c44", "783834", "c46e58"))
        cs = [("f4e4c4", "d2bc94"), ("ecd0b0", "c6a484"), ("e4e0d4", "bcb6a8"), ("f0d898", "ccb070")]
        # río con puente
        pa.suelo(l, 46, ("8fb878", "7da468"), ("a8cc8c",), 40)
        for y in range(46, 74):
            t = (y - 46) / 28
            c = 122 + 14 * math.sin(t * 3)
            w = 3 + t * 13
            for x in range(round(c - w), round(c + w)):
                l.punto(x, y, "7ab0cc" if trama(x, y) < 0.6 else "a0cfe0")
        for f, (y, w, h) in enumerate(((47, 7, 4), (51, 9, 5), (56, 12, 7), (62, 15, 9), (69, 19, 12))):
            x = -3 - f * 4
            i = 0
            while x < 262:
                t = (y - 46) / 28
                c = 122 + 14 * math.sin(t * 3)
                if abs(x + w / 2 - c) > 5 + t * 14 + w / 2:
                    k = (i * 7 + f * 3) % 11
                    if k == 0:
                        pa.copa(l, x + w // 2, y, w // 2, r, x + f)
                    else:
                        p, tj = cs[(i + f) % 4], T_[(i * 2 + f) % 3]
                        l.rect(x, y, w - 1, h, p[0])
                        l.rect(x + w - 3, y, 2, h, p[1])
                        a = h // 2 + 1
                        for j in range(a):
                            q = (a - j) // 2
                            l.rect(x - 1 + q, y - a + j, w + 1 - q * 2, 1, tj[2] if j == 0 else tj[0] if j < a - 1 else tj[1])
                        for q in range(x + 2, x + w - 3, 4):
                            l.rect(q, y + 2, 2, 2 if h < 9 else 3, "5c6878")
                            luces.append((q, y + 2, 2, 2 if h < 9 else 3, ((q * 7 + f * 5) % 11) / 11))
                x += w
                i += 1
        for x in range(116, 146):  # puente
            y = 57 - round(2.5 * math.sin((x - 116) / 29 * math.pi))
            l.rect(x, y, 1, 3, "cbb898")
            l.punto(x, y, "eadcc0")
        # iglesia con cúpula verde
        l.rect(166, 40, 14, 16, "f0e4cc")
        l.rect(177, 40, 3, 16, "c8b898")
        for j in range(8):
            q = round(7 * math.sqrt(1 - ((8 - j) / 8) ** 2))
            l.rect(173 - q, 32 + j, q * 2 + 1, 1, "5f9c8c" if j else "8cc4b0")
        l.rect(173, 28, 1, 4, O[2])

    def cerca(self, l, luces):
        for x in range(260):  # cornisa de la torre
            l.rect(x, 71, 1, 3, "b8a88c")
            l.punto(x, 71, "dccdb0")
        for x in (108, 154, 60, 206):
            l.rect(x, 69, 4, 2, "8a92a0")
            l.punto(x - 1, 68, "8a92a0")
            l.punto(x - 1, 69, "6a7282")
            l.punto(x + 4, 70, "6a7282")

    def porche(self):
        def reloj(l, x, y):
            relojito(l, x + 10, y + 13, 8, O, C, (10, 2))
            l.rect(x + 5, y + 26, 11, 6, X)
            l.rect(x + 6, y + 27, 9, 4, O[2])

        def engranes(l, c):
            t = Lienzo(36, 34)
            engrane(t, 12, 20, 9, O, 12)
            engrane(t, 25, 12, 6, (A[1], A[3], A[4]), 9)
            engrane(t, 25, 26, 5, AZ, 9)
            t.contorno(X)
            l.pegar(t, 221, 78)

        return dict(
            borde=X, pared=L, piso=("7a4a2c", "96603a", "a87044", "bd8250", "cf9862"), madera=A, poste=(O[0], O[1], O[3]),
            banca=A, jardinera=(O[0], O[1], O[2]), cortina=(V[0], V[1], V[2]), hojas=V, flores=("f3d585", "e8806c", C[2]),
            tapete=(V[0], A[1], O[2]), farol=co.farol_vidrio(X, O[:3], 9, 14), cubierta=co.techo_liso(X, (AZ[0], AZ[1], AZ[2]), O[2], O[1]),
            hoja=co.puerta(X, (A[1], A[2], A[4]), None, O[2], None, zocalo=A[1], detalle=reloj),
            baranda=self._baranda, objeto=engranes,
        )

    def _baranda(self, l, c):
        for y in (61, 76):
            l.rect(41, y, 178, 3, X)
            l.rect(41, y, 178, 2, O[1])
            l.rect(41, y, 178, 1, O[3])
        for x in range(48, 218, 14):
            for a in range(28):
                i, j = round(5.4 * math.cos(a / 4.45)), round(5.4 * math.sin(a / 4.45))
                l.punto(x + i, 69 + j, O[1])
            for a, b in ((0, -5), (0, -4), (3, 0), (4, 0), (0, 0), (1, 0), (2, 0), (0, -1), (0, -2), (0, -3)):
                l.punto(x + a, 69 + b, O[0])

    def visita(self, l):
        co.alfeizar(l, (A[0], A[3], A[4]))
        relojito(l, 11, 26, 9, (A[0], A[1], O[2]), C, (10, 2))
        cucu(l, 0, 42)
        relojito(l, 249, 24, 8, O, C, (3, 8))
        cucu(l, 239, 40)
        engrane(l, 47, 72, 5)
        relojito(l, 206, 72, 5, (X, "c04a48", "e8806c"), C, (9, 1))

    def objetos(self):
        def nev(l):
            # caja fuerte de relojero
            relojito(l, 13, 13, 8, O, C, (10, 2))
            engrane(l, 11, 46, 7)
            engrane(l, 18, 57, 4, AZ, 9)
            l.rect(4, 66, 17, 5, X)
            l.rect(5, 67, 15, 3, O[2])
            l.rect(1, 28, 28, 1, O[1])

        def pend(l, x, y, w, h):
            for k in range(6):
                q = x + 4 + k * 9 + (k > 2) * 1
                relojito(l, q, y + 4, 3, (X, (A[2], O[1], AZ[1])[k % 3], O[2]), C, (k * 2, k * 5))

        def mesa(l):
            l.rect(6, 3, 15, 4, X)
            l.rect(7, 4, 13, 2, AZ[1])
            for k in range(4):
                engrane(l, 9 + k * 3, 4, 1, O, 6, False)
            l.linea([(26, 6), (33, 3)], "b8c4c8", 1)
            l.punto(26, 6, A[2])
            ob.taza(l, 43, 6, (C[0], C[1], C[2]), X)

        def cad(l, on):
            l.rect(10, 22, 1, 8, O[1])
            relojito(l, 10, 33, 3, O, C, (0, 3))
            l.punto(10, 38, O[1])

        f, fa = ob.lampara(X, O[2], ("d99a3a", "ffcf6a", "fff0b8"), ("7f7a50", "a09a6a", "c4be90"), (5, 11, 15, 17, 18, 17, 15), 15, (O[0], O[1], O[2]), (O[1], O[2]), False, cad)
        return dict(
            heladera=ob.nevera(X, V, O, corte=28, redonda=2, pie=A[1], manija="palanca", detalle=nev),
            tele=ob.tele(X, (A[1], A[2], A[4]), mando=(O[0], O[1], O[2]), mueble=ob.repisa(X, (A[1], A[2], A[4]), pend), redonda=2, marco=O[0], perilla=(A[0], A[1], A[4])),
            mesita=ob.mesita(X, (A[1], A[2], A[4]), mesa, "torneada"),
            balde=ob.balde(X, (O[0], O[1], O[2]), "metal", [(3, 4, 6, 4, AZ[2]), (9, 3, 6, 5, C[1])], asa=True),
            radio=ob.tocadiscos(X, (A[1], A[3], A[4]), True, tipo="caja", metal=O),
            radio_apagada=ob.tocadiscos(X, (A[1], A[3], A[4]), False, tipo="caja", metal=O),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (A[1], A[2], A[4]), ("e0d2ac", "f6ecd0"), (AZ[1], AZ[2]), "mapa", (O[0], O[1], O[2]), detalle=lambda l: [engrane(l, x, y, 3, O, 8, False) for x, y in ((5, 5), (57, 5), (5, 47), (57, 47))]),
            calendario=ob.calendario(X, (V[0], V[1], V[2]), (C[0], C[2]), O, "clip", lambda l: engrane(l, 8, 6, 2, O, 6, False)),
            botiquin=ob.botiquin(X, (A[1], A[2], A[4]), (V[0], V[1], V[2]), cruz="c04a48", placa=C[2], tipo="gabinete", metal=O[2]),
            camara=ob.camara(X, (A[0], A[1], A[2]), O, "caja"),
            reloj=ob.reloj(X, (O[0], O[1], O[3]), (C[1], "fffdf4"), A[0], "c04a48", "engrane"),
        )


CUARTO = Relojeria
