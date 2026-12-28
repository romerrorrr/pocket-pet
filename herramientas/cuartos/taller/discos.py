"""Record shop: ladrillo rosado, nogal, mostaza y turquesa. Carátulas en la pared y el tranvía en la calle."""

import comunes as co
import objetos as ob
import paisaje as pa
from motor import Cuarto
from texturas import *

X = "201519"
L = ("b9745f", "cd8a72", "dda088", "ecb9a0")  # ladrillo
A = ("3a221d", "56342a", "77493a", "9a6249", "c08a66")  # nogal
M = ("a86a1e", "dc9f38", "f3c55e", "fbe3a4")  # mostaza
T = ("1f5a5c", "2f8583", "57b0a6", "9ad6c8")  # turquesa
B = ("7c2f3c", "ab4850", "d06a62")
C = ("d9c6a4", "f3e6c8", "fff9ea")
DISCO = ("1d1719", "332b30", "5a4e54")
CARAT = [(T[1], M[2]), (M[1], B[0]), (B[1], C[1]), ("3b4a7a", "e9a4a0"), (C[1], T[1]), ("6d4a80", M[2]), ("d9774a", C[2]), ("4a7a52", C[1])]


def caratula(l, x, y, k, t=13):
    a, b = CARAT[k % len(CARAT)]
    l.rect(x, y, t, t, a)
    l.rect(x, y + t - 1, t, 1, A[1])
    l.rect(x + t - 1, y, 1, t, A[1])
    d = k % 6
    if d == 0:
        l.disco(x + t // 2, y + t // 2, t // 3, b)
    elif d == 1:
        for j in range(2, t - 2, 3):
            l.rect(x + 1, y + j, t - 3, 1, b)
    elif d == 2:
        for j in range(t - 3):
            l.rect(x + 1 + j, y + 1 + j, 2, 1, b)
            l.rect(x + 1, y + 1 + j, max(0, j - 2), 1, b)
    elif d == 3:
        l.disco(x + t // 2, y + t - 3, t // 2 - 2, b)
        l.rect(x, y + t - 2, t - 1, 1, a)
    elif d == 4:
        l.rect(x + 2, y + 2, t // 2 - 1, t // 2 - 1, b)
        l.rect(x + t // 2 + 1, y + t // 2 + 1, t // 2 - 2, t // 2 - 2, B[1])
    else:
        for i in range(2, t - 2, 2):
            h = 2 + (i * 5) % (t - 5)
            l.rect(x + i, y + t - 2 - h, 1, h, b)


def vinilo(l, x, y, r, sello):
    l.disco(x, y, r, DISCO[0])
    for q in range(r - 2, max(2, r // 3), -2):
        for a in range(int(q * 6.3)):
            l.punto(round(x + q * math.cos(a / q)), round(y + q * math.sin(a / q)), DISCO[1])
    for k in range(r // 2, r):
        l.punto(x - round(k * 0.7), y - round(k * 0.7), DISCO[2])
        l.punto(x + round(k * 0.7), y + round(k * 0.7), DISCO[2])
    l.disco(x, y, r // 3, sello)
    l.punto(x, y, C[2])


class Discos(Cuarto):
    id = "discos"
    X = X
    foco = 94
    sol = (148, 14)
    muro_id = ("caratulas", "Album wall & crates", "Furniture", "piso")
    esquina_id = ("parlante", "Speaker tower", "Furniture", "piso")
    ventana_nombre = "Shopfront & record bins"
    marco_capas = ((T[3], T[2], T[1]), (T[2], T[1], T[0]), (T[2], T[1], T[0]), (T[1], T[0], T[0]))
    marco_borde = "163f42"
    nevera_marco = (M[2], T[2])
    pared = staticmethod(ladrillos(L, "e2b6a0", 12, 5, 6))

    def zocalo(self, l, x, y, w, h):
        paneles((A[1], A[2], A[2]), A[0], A[3], 24)(l, x, y + 3, w, h - 6)
        for k, c in enumerate((M[2], M[1], A[0])):
            l.rect(x, y + k, w, 1, c)
        for k, c in enumerate((A[3], A[1], A[0])):
            l.rect(x, y + h - 3 + k, w, 1, c)

    piso = staticmethod(baldosas((C[1], T[2]), "b9a988", (C[2], T[3]), 16))

    def techo(self, l, w):
        l.rect(0, 0, w, 10, A[1])
        veta(l, 0, 1, w, 8, (A[0], A[1], A[2]), False, 2)
        l.rect(0, 9, w, 1, A[3])
        l.rect(0, 10, w, 2, M[1])
        l.rect(0, 11, w, 1, M[0])
        for x in range(18, w, 48):  # reflectores
            l.rect(x, 1, 12, 3, X)
            l.rect(x + 3, 4, 6, 4, X)
            l.rect(x + 4, 4, 4, 3, T[1])
            l.rect(x + 4, 7, 4, 1, M[3])

    def izquierda(self, l):
        # afiches de concierto
        for y, k in ((20, 0), (62, 5)):
            l.rect(2, y, 24, 36, A[0])
            l.rect(3, y + 1, 22, 34, (M[1], T[1])[k > 0])
            l.disco(14, y + 14, 8, (B[1], M[2])[k > 0])
            l.disco(14, y + 14, 4, C[1])
            l.rect(6, y + 26, 16, 2, C[2])
            l.rect(8, y + 30, 12, 1, C[1])

    def muro(self, l):
        l.rect(154, 11, 92, 107, A[0])
        # franjas de los setenta
        for y in range(14, 56):
            for x in range(157, 243):
                d = math.hypot(x - 157, (y - 62) * 1.0)
                k = int(d // 9)
                l.punto(x, y, (C[1], M[2], "e08a4a", B[1], T[1], T[2], C[1], M[2], "e08a4a", B[1])[k % 10])
        for x in (154, 243):
            caja(l, x, 12, 3, 106, (A[0], A[2], A[4]))
        caja(l, 154, 11, 92, 3, (A[0], A[2], A[4]))
        vinilo(l, 225, 28, 11, M[1])
        co.repisa(l, 157, 56, 86, (A[0], A[3], A[4]), False)
        l.rect(157, 60, 86, 58, A[1])
        veta(l, 157, 60, 86, 58, (A[0], A[1], A[1]), False, 6)
        for j in range(2):
            for i in range(6):
                caratula(l, 158 + i * 14 + (i > 2), 63 + j * 17, i * 3 + j * 5 + 1)
            l.rect(157, 77 + j * 17, 86, 1, A[4])
            l.rect(157, 78 + j * 17, 86, 1, A[0])
        self._cajon(l, 157, 98, 43, 20, 3)
        self._cajon(l, 200, 98, 43, 20, 8)

    def _cajon(self, l, x, y, w, h, sem):
        """Guacal de discos vistos de canto."""
        r = random.Random(sem)
        l.rect(x, y, w, h, A[0])
        for i in range(x + 2, x + w - 2, 2):
            a = r.randint(0, 2)
            c = r.choice(CARAT)
            l.rect(i, y + a, 2, 10, c[0])
            l.punto(i, y + a, c[1])
        caja(l, x, y + 9, w, h - 9, (A[1], A[3], A[4]))
        l.rect(x, y + h - 6, w, 1, A[1])
        l.rect(x + w // 2 - 6, y + 12, 12, 3, A[0])

    def hueco(self, x, y):
        q = min(x - 80, 146 - x) + min(y - 18, 78 - y)
        return q >= 5

    def hueco_visita(self, x, y):
        return min(x - 32, 227 - x) + min(y - 12, 76 - y) >= 7

    def _neon(self, l, h, x, y):
        letrero(l, x, y, "RECORDS", M[2])
        for i in range(27):
            for j in (-2, 6):
                if (i + j) % 1 == 0:
                    l.punto(x + i, y + j, T[2])

    def barrotes(self, l, h):
        barrote(l, h, 80, 32, 67, 1, T[3])
        barrote(l, h, 80, 33, 67, 1, T[0])
        barrote(l, h, 113, 33, 1, 46, T[2])
        barrote(l, h, 114, 33, 1, 46, T[0])
        self._neon(l, h, 100, 22)

    def barrotes_visita(self, l, h):
        barrote(l, h, 32, 25, 196, 1, T[3])
        barrote(l, h, 32, 26, 196, 1, T[0])
        for x in (97, 162):
            barrote(l, h, x, 26, 1, 51, T[2])
            barrote(l, h, x + 1, 26, 1, 51, T[0])
        self._neon(l, h, 116, 15)

    def mueble(self, l):
        # exhibidor inclinado
        l.rect(68, 85, 90, 4, A[0])
        caja(l, 68, 85, 90, 3, (A[1], A[3], A[4]))
        l.rect(70, 89, 86, 29, A[1])
        for k in range(2):
            self._cajon(l, 71 + k * 43, 91, 41, 21, 12 + k)
            letrero(l, 80 + k * 43, 104, ("JAZZ", "SOUL")[k], C[2])
        l.rect(70, 113, 86, 1, A[3])
        for x in (74, 112, 148):
            l.rect(x, 114, 4, 4, A[0])
        co.velador(l, ("e6b45a", "ffdf9a", "fff4d0"), M, 5, (5, 9, 12, 14, 15, 15, 14, 12, 9), M[0], 85)
        co.planta(l, 104, 85, (T[0], T[1], T[3]), ("3f6a44", "5f9455", "90bc70"), 13, "hojas", None, 9, 6)

    def esquina(self, l):
        l.rect(328, 62, 32, 56, A[0])
        caja(l, 329, 63, 31, 54, (A[1], A[2], A[4]))
        l.rect(332, 66, 26, 48, DISCO[0])
        for cx, cy, r in ((345, 100, 11), (345, 78, 8)):
            l.disco(cx, cy, r, DISCO[2])
            l.disco(cx, cy, r - 1, DISCO[1])
            l.disco(cx, cy, r - 4, M[1])
            l.disco(cx, cy, r - 5, DISCO[0])
            l.disco(cx - 1, cy - 1, 1, DISCO[2])
        for x in (335, 354):
            l.rect(x, 68, 2, 2, M[2])
        # tocadiscos portátil y audífonos encima
        caja(l, 331, 55, 27, 7, (T[0], T[1], T[3]))
        l.rect(333, 53, 18, 2, DISCO[1])
        l.rect(340, 53, 4, 1, M[2])
        l.rect(354, 50, 1, 5, C[1])
        l.rect(349, 53, 6, 1, C[1])
        for a in range(-8, 9):
            y = 36 + round(a * a / 8)
            l.rect(341 + a, y, 1, 2, B[1])
        for x in (331, 347):
            l.rect(x, 43, 4, 8, DISCO[1])
            l.rect(x, 43, 1, 8, B[2])
        l.rect(340, 38, 3, 15, A[2])
        self._cajon(l, 309, 101, 19, 17, 21)

    def adornos(self, l):
        for x in range(247, 326):
            y = 13 + round(4 * math.sin(math.pi * ((x - 247) % 39) / 39))
            l.punto(x, y, X)
            if (x - 247) % 8 == 4:
                l.rect(x, y + 1, 1, 1, X)
                l.rect(x - (x % 2), y + 2, 2, 2, (M[2], T[2], "e98a5a")[(x // 8) % 3])

    def tapete(self, l):
        tapete_franjas(l, [(0.14, B[1]), (0.14, "e08a4a"), (0.16, M[2]), (0.16, C[1]), (0.16, T[2]), (0.24, T[1])], X, C[1])
        cojin(l, (B[0], B[1], B[2], X))

    # --- calle con tranvía
    def lejos(self, l, luces):
        for i, x in enumerate(range(-4, 260, 15)):
            h = 20 + (i * 11) % 13
            l.rect(x, 46 - h, 14, h + 20, ("b4b2c4", "c3b6bf")[i % 2])
            for y in range(49 - h, 44, 4):
                for q in range(x + 2, x + 12, 4):
                    l.rect(q, y, 2, 2, "9a9ab2")
                    luces.append((q, y, 2, 2, ((q * 7 + y * 13) % 17) / 17 + 0.5))

    def medio(self, l, luces):
        cs = [(L[1], L[0]), ("e3cfa4", "c2aa7c"), ("7fa8a4", "5f8684"), ("c99a5c", "a5783f"), ("b98a9a", "966878")]
        T_ = ("6e4a48", "523436", "8c6460")
        x = -3
        for i, w in enumerate((22, 18, 20, 17, 21, 19, 18, 22, 17, 21, 19, 20, 18, 21)):
            y = 29 + (i * 5) % 9
            pa.casa(l, x, y, w, 57, cs[i % 5], T_, luces, i + 2, "56636e", pv=(5, 6))
            l.rect(x + 2, 48, w - 5, 8, "49545c")
            luces.append((x + 3, 49, w - 7, 6, 0.1 + (i % 3) * 0.45))
            for q in range(w - 2):
                l.rect(x + 1 + q, 46, 1, 2 + (q % 4 in (1, 2)), (T[2], M[2], B[1])[i % 3] if q // 2 % 2 else C[1])
            x += w
        pa.suelo(l, 57, ("9a979c", "88868e"), ("aeaab0", "7a7880"), 50)
        l.rect(0, 57, 260, 1, "cfc8c0")
        for y in (62, 65):
            l.rect(0, y, 260, 1, "6a6670")
            l.rect(0, y + 1, 260, 1, "b8b2b4")
        l.rect(0, 40, 260, 1, "5a5058")
        # tranvía estacionado, visible desde el balcón
        self._tranvia(l, 196, 49, luces)

    def _tranvia(self, l, x, y, luces):
        l.rect(x, y, 34, 14, B[1])
        l.rect(x, y, 34, 1, B[2])
        l.rect(x, y + 8, 34, 2, C[1])
        l.rect(x + 1, y - 1, 32, 1, C[0])
        for q in range(x + 2, x + 31, 6):
            l.rect(q, y + 2, 4, 5, "bfe0e0")
            luces.append((q, y + 2, 4, 5, 0))
        for q in (x + 5, x + 25):
            l.rect(q, y + 14, 5, 1, X)
        l.linea([(x + 17, y - 2), (x + 21, y - 9)], X, 1)

    def cerca(self, l, luces):
        r = ("4a6a3e", "6c8f4c", "95b35c", "c0cf7c")
        for x, y, R in ((97, 30, 9), (172, 29, 9), (52, 30, 9), (244, 30, 9), (8, 30, 9)):
            pa.copa(l, x, y, R, r, x, ("5c4238", "7c5c4c"), 69)
        l.rect(0, 69, 260, 5, "c6bcb0")
        l.rect(0, 69, 260, 1, "e2dad0")
        for x in (112, 158, 66, 212):
            pa.farol_calle(l, x, 69, 30, luces, "2e2a34")

    def porche(self):
        def cartel(l, x, y):
            vinilo(l, x + 10, y + 15, 7, M[1])
            l.rect(x + 3, y + 28, 14, 7, X)
            l.rect(x + 5, y + 31, 10, 1, M[2])

        def cajones(l, c):
            l.rect(224, 91, 29, 19, X)
            self._cajon(l, 225, 92, 27, 17, 5)
            l.rect(224, 74, 15, 16, X)
            caratula(l, 225, 75, 3)
            l.rect(238, 77, 15, 14, X)
            caratula(l, 239, 78, 6)

        def techo(l, c):
            co.techo_liso(X, (T[0], T[1], T[2]), M[1])(l, c)
            l.rect(98, 0, 64, 9, X)
            l.rect(99, 0, 62, 8, C[1])
            letrero(l, 116, 2, "RECORDS", B[1])
            vinilo(l, 107, 4, 3, M[1])
            vinilo(l, 152, 4, 3, T[1])

        return dict(
            borde=X, pared=L, piso=("b9a988", T[1], C[1], C[1], C[2]), madera=(T[0], T[0], T[1], T[2], T[3]),
            poste=(A[1], A[2], A[4]), banca=A, jardinera=(M[0], M[1], M[2]), cortina=(B[0], B[1], B[2]),
            hojas=("3f6a44", "5f9455", "90bc70"), flores=(M[2], "f08a5a", C[2]), tapete=(M[1], B[1], C[1]),
            farol=co.farol_colgante(X, (M[0], M[1], M[3]), (3, 7, 10, 12, 12, 10), 14, (2, 5)), cubierta=techo,
            hoja=co.puerta(X, (A[1], A[2], A[4]), ("f0cf8c", "fbe6b4"), M[2], (2, 2, 16, 34), False, A[1], cartel),
            baranda=co.baranda(X, (A[1], T[1], T[2]), 12, 1, "hierro"), objeto=cajones,
        )

    def visita(self, l):
        co.alfeizar(l, (A[0], A[3], A[4]))
        for k, x0 in enumerate((3, 241)):
            for j in range(4):
                caratula(l, x0, 14 + j * 16, j * 3 + k * 2 + 1, 15)
        self._cajon(l, 38, 62, 30, 16, 4)
        vinilo(l, 206, 67, 10, B[1])

    def objetos(self):
        def nev(l):
            for k, c in enumerate((M[2], "e08a4a", B[1])):
                l.rect(1, 32 + k * 3, 28, 3, c)
            vinilo(l, 11, 15, 6, M[1])
            l.rect(5, 48, 9, 9, X)
            caratula(l, 5, 48, 0, 9)
            l.rect(12, 59, 9, 9, X)
            caratula(l, 12, 59, 3, 9)

        def discos(l, x, y, w, h):
            r = random.Random(3)
            for i in range(x, x + w, 2):
                c = r.choice(CARAT)
                l.rect(i, y + r.randint(0, 1), 2, 8, c[0])
                l.punto(i, y + 4, c[1])

        def mesa(l):
            l.rect(4, 0, 15, 8, X)
            l.rect(5, 1, 13, 6, T[1])
            l.disco(11, 4, 2, M[2])
            l.rect(18, 1, 6, 6, DISCO[1])
            l.rect(23, 2, 2, 4, DISCO[2])
            ob.taza(l, 42, 6, (B[0], B[1], B[2]), X)
            l.rect(30, 5, 7, 2, X)
            l.rect(31, 5, 5, 1, M[2])

        f, fa = ob.lampara(X, A[3], ("e07a3a", "ffab50", "ffd99a"), ("8c4a28", "b8683a", "d08a5a"), (5, 9, 13, 17, 19, 19, 17), 15, M, (M[1], M[2]), True)
        return dict(
            heladera=ob.nevera(X, (T[0], T[1], T[2]), ("a9a294", "e4ded0", "ffffff"), corte=26, redonda=4, pie=T[0], detalle=nev),
            tele=ob.tele(X, ("c8662f", "e98a45", "ffb673"), mando=(A[1], C[1], C[2]), mueble=ob.repisa(X, (A[1], A[2], A[4]), discos), redonda=5, marco=A[0]),
            mesita=ob.mesita(X, (A[1], A[2], A[4]), mesa, "abierta"),
            balde=ob.balde(X, (M[0], M[1], M[2]), "guacal", [(3, 3, 6, 4, T[2]), (9, 2, 7, 5, C[1])]),
            radio=ob.tocadiscos(X, (A[1], A[3], A[4]), True, sello=M[1]),
            radio_apagada=ob.tocadiscos(X, (A[1], A[3], A[4]), False, sello=M[1]),
            farol=f, farol_apagado=fa,
            corcho=ob.corcho(X, (A[1], A[2], A[4]), (C[0], C[1]), (T[1], T[2]), "corcho", detalle=lambda l: [l.rect(x, y, 5, 5, c) for x, y, c in ((2, 2, M[1]), (56, 2, T[1]), (2, 46, B[1]), (56, 46, "e08a4a"))]),
            calendario=ob.calendario(X, (B[0], B[1], B[2]), (C[0], C[2]), M, "clip", lambda l: vinilo(l, 8, 6, 2, M[2])),
            botiquin=ob.botiquin(X, (M[0], M[1], M[2]), cruz=B[1], placa=C[2], tipo="maletin", metal=A[1]),
            camara=ob.camara(X, (DISCO[0], DISCO[1], DISCO[2]), ("8c8a88", "c9c4ba", "f3efe4"), "reflex", M[1]),
            reloj=ob.reloj(X, (DISCO[0], DISCO[1], DISCO[2]), (C[0], C[2]), A[1], B[1], "redondo"),
        )


CUARTO = Discos
