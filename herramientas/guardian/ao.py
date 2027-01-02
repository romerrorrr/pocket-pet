"""Ao, la tortuga que sostiene el mundo. Dos versiones: A, el rollo azul y verde; B, la ciudad de faroles."""
import sys

from taller_eterno import *

AZURITA = R("0c2a5c 14468c 1f6ab4 3c94d0 78c4e4 c0ecf4")
MALAQUITA = R("063c38 0c5c4c 14805c 35a870 78cc88 c4ecb0")
OCRE = R("6c3c1c a0642c d09448 f0c880")
ORO = R("5a2a12 8f4c16 c8801f f0b53a ffdd74 fff6c8")
JADE = R("052c30 0a4a48 117264 2a9c80 62c8a0 a8ecc4 e4fff0")
NOCHE = R("0a0c24 131745 1f2a68 32469a 5474cc 8cb4f0")
CREMA = R("7c6a58 b89c78 e4cca0 fbeccc ffffff")
NUBE = R("a8b8e0 ccd8f4 eaf0ff ffffff")


def ao(ver="A", t=0.0, k=1.0):
    l = Lamina(276, 224, k)
    l.dx, l.dy = 8, 12
    dia = ver == "A"
    piel = JADE if dia else NOCHE
    onda = lambda f, a=1.0: a * sin(t - f)
    cx, cy = 142, 128          # centro del caparazón
    if not dia:                # luna llena detrás de la ciudad
        l.disco(150, 46, 43, lambda a, b, q: l.rampa(R("e8b04c f8d070 ffe89c fff8d4"), np.clip(1.02 - q * 0.5 - 0.3 * (ruido(a * 4 + 7, b * 4 + 3, 3) > 0.62) * (q < 0.9), 0, 0.99)), "6c3c50")

    # cola de pez, al fondo
    for s in (-1, 1):
        abanico(l, [(212, cy + 2), (216, cy + 4)], [(226, cy + s * 42), (250, cy + s * 34 + onda(1, 3)), (262, cy + s * 8 + onda(1, 3))], piel[1:], t, 5, 0.2, 4, s, ORO[2:], "fff0b0" if dia else "8cb4f0", comba=0.16 * s)
    # aletas lejanas
    def remo(pts, p, f):
        """Remo de tortuga: ancho en el hombro, curvo y en punta, con escamas grandes y un filo de velo."""
        pts = [(x + onda(f + i * 0.5, 1.5 * i), y + onda(f + i * 0.5, 2.0 * i), r) for i, (x, y, r) in enumerate(pts)]
        a, b = curva(pts, 60), None
        d = np.gradient(a[:, :2], axis=0)
        n = np.stack([d[:, 1], -d[:, 0]], 1) / np.hypot(*d.T)[:, None]
        s = 1 if pts[-1][0] > pts[0][0] else -1
        for lado, L in ((-s, 9),):
            base = [tuple(a[i, :2] + n[i] * lado * a[i, 2] * 0.6) for i in range(8, 60, 8)]
            tip = [tuple(a[i, :2] + n[i] * lado * (a[i, 2] + L) + d[i] * 6) for i in range(8, 60, 8)]
            abanico(l, base, tip, p[2:], t, 12, 0.3, 2, f, ORO[3:], None)

        def col(U, V, D):
            c = l.rampa(p, np.clip(0.60 - 0.36 * V * s - 0.16 * np.abs(V) + 0.1 * U, 0.03, 0.97))
            rr = np.interp(U, np.linspace(0, 1, len(a)), a[:, 2]) * V
            fil = np.round(rr / 5.2)
            e1, e2 = ((D + (fil % 2) * 4) % 8) / 8 - 0.5, rr / 5.2 - fil
            e = np.maximum(np.abs(e1) * 1.15, np.abs(e2)) > 0.44
            c[e] = l.rampa(p, np.clip(0.26 - 0.2 * V * s, 0, 0.9))[e]
            z = (np.hypot(e1 * 1.2 + 0.1, e2 + 0.1) < 0.16)
            c[z] = l.rampa(p, np.clip(0.86 - 0.3 * V * s, 0, 0.99))[z]
            return c
        l.tira(pts, col, n=90)
    remo([(98, 150, 11), (84, 166, 11), (80, 182, 8), (88, 197, 2)], piel[:-1], 1)
    remo([(192, 152, 9), (212, 164, 9), (230, 172, 6), (246, 172, 1.5)], piel[:-1], 2)

    # cuello y cabeza de dragón
    l.tira([(104, 134, 17), (84, 130, 15.5), (66, 118 + onda(0, 1), 13), (52, 106 + onda(0, 1.5), 12)], lambda U, V, D: cuello(U, V, D), n=90)
    # panza: placas de marfil
    def panza(x, y, m):
        c = l.rampa(CREMA if dia else R("2c2448 4c3c70 7c64a0 b49ccc"), np.clip(0.9 - y * 0.8, 0, 0.99))
        c[((x * 9 + y * 0.6) % 1) < 0.09] = R("8c6c4c" if dia else "1c1838")[0]
        return c
    forma(l, [(64, 150), (100, 163), (142, 168), (186, 163), (224, 150), (142, 140)], panza)

    # caparazón: domo de placas con orillas de oro
    X, Y = l.X / l.k - l.dx, l.Y / l.k - l.dy
    u, v = (X - cx) / 88, (Y - cy - 22) / 54
    domo = (u**2 + v**2 < 1) & (Y < cy + 20 - 7 * (1 - u**2))
    ax = np.arcsin(np.clip(u, -1, 1)) / (pi / 2)
    fila = np.where(v < -0.5, 0, 1)
    col = (ax * 4.5 + fila * 0.5)
    fx = np.abs(col - np.round(col)) * 2
    fy = np.where(fila == 0, (v + 0.98) / 0.48, (v + 0.5) / 0.42)
    c = l.rampa(piel, np.clip(0.66 - 0.5 * (v + 0.8) * 0.6 - 0.22 * u - 0.2 * (1 - fx), 0.03, 0.95))
    anillo = np.maximum(1 - fx, np.abs(fy - 0.5) * 2)
    c[(np.abs(anillo - 0.62) < 0.06)] = piel[-2]
    c[(np.abs(anillo - 0.34) < 0.06)] = piel[1]
    gr = (fx > 0.9) | (np.abs(v + 0.5) < 0.03)
    c[gr] = l.rampa(ORO, np.clip(0.8 - 0.4 * (v + 1) - 0.2 * u, 0, 0.99))[gr]
    l.pegar(domo, c)
    # faldón del borde


    def falda(U, V, D):
        q = l.rampa(ORO, np.clip(0.68 - V * 0.38 - U * 0.1, 0, 0.99))
        q[(D % 12 < 1)] = R("5a2a12")[0]
        g = np.hypot((D % 12 - 6.5), V * 6) < 2.1
        q[g] = (R("3fd596") if dia else R("ff6c5c"))[0]
        return q
    l.tira([(50, 152, 3), (70, 150, 5), (104, 146, 6), (142, 144.5, 6.5), (180, 146, 6), (214, 150, 5), (236, 153, 2.5)], falda, n=120)

    if dia:
        isla_dia(l, t, onda)
    else:
        isla_noche(l, t, onda)

    # aletas cercanas: remos grandes como alas
    remo([(110, 155, 14), (90, 172, 15), (66, 186, 12), (44, 190, 7.5), (26, 184, 1.5)], piel, 0)
    remo([(178, 155, 11), (194, 172, 12), (214, 186, 8.5), (236, 192, 1.5)], piel, 1.6)

    cabeza(l, t, piel, dia, onda)
    chispas(l, [(20, 60), (10, 150), (250, 70), (128, 190), (236, 30), (40, 40), (160, 194), (258, 190)], t, ("ffdd74", "a8ecc4" if dia else "ff9c7c"))
    return l.imagen()


def cuello(U, V, D):
    l, piel, dia = CTX
    c = l.rampa(piel, np.clip(0.62 - 0.45 * np.abs(V - 0.35) ** 1.2, 0.03, 0.95))
    fil = np.round(V * 3.2)
    a = ((D + (fil % 2) * 3.5) % 7) / 7 - 0.5
    e = (np.abs(np.hypot(a, V * 3.2 - fil) - 0.5) < 0.1) & (a < 0) & (V > -0.4)
    c[e] = piel[1]
    b = V < -0.45
    c[b] = l.rampa(CREMA, np.clip(0.9 + (V + 0.45) * 0.9, 0, 0.99))[b]
    c[b & (D % 5 < 0.9)] = R("8c6c4c")[0]
    return c


def cabeza(l, t, piel, dia, onda):
    """Cabeza de dragón: cuernos de ciervo, melena, barbas y hocico ancho."""
    h = onda(0, 1.5)
    l.dy += h
    melena = R("8f2c1c c84c24 f0803c ffb860 ffe8a8") if dia else R("5c1c5c 9c2c6c e04c70 ff8c70 ffd0a0")
    for i, (a, L) in enumerate(((-28, 30), (-8, 36), (12, 37), (32, 34), (54, 28))):
        g = radians(a + onda(i * 0.5, 6))
        l.tira([(56, 98, 5), (56 + cos(g) * L * 0.5, 98 + sin(g) * L * 0.5 - 4, 4.6), (56 + cos(g) * L, 98 + sin(g) * L + 3, 0.6)], lambda U, V, D: l.rampa(melena, np.clip(0.2 + U * 0.6 - V * 0.25, 0, 0.99)))
    # cuernos
    for d, p in ((9, ORO[:-1]), (0, ORO)):
        l.tira([(46 + d, 88, 2.8), (52 + d, 72, 2.4), (66 + d, 60, 1.8), (80 + d, 58, 0.7)], lambda U, V, D, p=p: l.rampa(p, np.clip(0.45 + U * 0.45 - V * 0.25, 0, 0.99)))
        l.tira([(55 + d, 69, 1.8), (54 + d, 58, 1.4), (60 + d, 49, 0.6)], lambda U, V, D, p=p: l.rampa(p, np.clip(0.5 + U * 0.45 - V * 0.25, 0, 0.99)))
    # mandíbula, boca y cara
    l.tira([(48, 110, 7), (34, 114, 5.5), (22, 113, 3.4)], lambda U, V, D: l.rampa(CREMA, np.clip(0.55 + V * 0.4, 0, 0.99)))
    l.tira([(44, 107, 2.2), (30, 109, 2.2), (20, 108, 1.2)], lambda U, V, D: R("7a1024 c8343c")[(D * 0.3).astype(int) % 2], None)

    def cara(U, V, D):
        c = l.rampa(piel, np.clip(0.72 + 0.34 * V - 0.16 * np.abs(V) - 0.05 * U, 0.05, 0.97))
        lab = V < -0.66
        c[lab & (U > 0.3)] = CREMA[3]
        return c
    l.tira([(60, 100, 11), (50, 96, 13), (38, 97, 11), (26, 100, 8), (16, 101, 7), (11, 102, 4)], cara, n=90)
    for x in (18, 24, 30, 36):
        l.tira([(x, 106, 1.3), (x - 0.5, 110, 0.3)], lambda U, V, D: R("ffffff")[np.zeros_like(U, int)], "5a2a12", 8)
    # nariz, ceja de oro, ojo
    l.disco(13, 97, 3.2, lambda a, b, q: l.rampa(piel, np.clip(0.9 - q * 0.4 - b * 0.2, 0, 0.99)))
    l.punto(12, 98, NEGRO); l.punto(13, 98, NEGRO)
    ojo(l, 39, 95, 4.4, "fffbe0 ffe98a ffb83a d9641e" if dia else "ffffff ffe0a0 ff8c5c d8344c")
    l.tira([(28, 94, 0.8), (35, 88, 2.4), (44, 87, 2.4), (53, 92, 0.7)], lambda U, V, D: l.rampa(ORO[2:], np.clip(0.7 + V * 0.3, 0, 0.99)))
    for x, y in ((48, 103), (52, 99), (53, 105)):
        l.disco(x, y, 1.6, lambda a, b, q: l.rampa(ORO[2:], 0.9 - q * 0.5), None)
    # barbas
    for i, (x, y, dx, L) in enumerate(((24, 116, -6, 22), (30, 118, 0, 27), (37, 118, 6, 22))):
        l.tira([(x, y, 2.4), (x + dx * 0.4 + onda(i, 2), y + L * 0.5, 2.2), (x + dx + onda(i + 1, 4), y + L, 0.4)], lambda U, V, D: l.rampa(melena, np.clip(0.3 + U * 0.6 - V * 0.2, 0, 0.99)))
    for s, pts in enumerate(([(13, 104, 1.3), (1, 110, 1.3), (-5, 126 + onda(1, 4), 1.1), (6, 142 + onda(1.6, 5), 0.5)], [(18, 94, 1.3), (6, 84, 1.3), (-2, 70 + onda(1, 3), 1), (8, 56 + onda(1.6, 4), 0.5)])):
        l.tira(pts, lambda U, V, D: l.rampa(ORO[2:], np.clip(0.75 - V * 0.3, 0, 0.99)))
    l.dy -= h


def isla_dia(l, t, onda):
    """El rollo de las mil li: azurita arriba, malaquita en medio, ocre al pie y orillas de oro."""
    m = lambda x, b, h, w, p, s, **q: monte(l, x, b, h, w, p, s, "ffdd74", OCRE, NEGRO, **q)
    m(112, 96, 66, 17, AZURITA[1:], 3, pliegue="14468c")
    m(176, 98, 58, 18, AZURITA[1:], 5, pliegue="14468c")
    m(143, 92, 92, 20, AZURITA, 1, pliegue="0c2a5c")
    nube(l, 176, 46, 7, 4, NUBE, t, lado=-1)
    m(196, 108, 40, 17, MALAQUITA, 7, pliegue="0c5c4c")
    m(94, 104, 44, 17, MALAQUITA, 2, pliegue="0c5c4c")
    m(126, 102, 54, 17, MALAQUITA, 9, pliegue="0c5c4c")
    cascada(l, [(146, 40), (147, 62), (145, 84), (147, 100)], 2.6, t)
    m(164, 106, 44, 16, MALAQUITA, 4, pliegue="0c5c4c")
    nube(l, 104, 62, 6, 3, NUBE, t + 1)
    # laguna y costa
    forma(l, [(70, 112), (90, 103), (142, 99), (194, 104), (214, 114), (190, 118), (142, 120), (92, 118)], lambda x, y, m: np.where(((np.sin(x * 46 + np.round(y * 7) * 2.1 - t) > 0.86) & (y > 0.3))[..., None], R("e4fcff")[0], l.rampa(R("14809c 2cacb8 6cd8d0 b4f4e0"), np.clip(1 - y, 0, 0.99))))
    for x, b, h, w, p, s in ((84, 113, 17, 15, MALAQUITA, 11), (203, 115, 19, 14, MALAQUITA, 12), (176, 117, 13, 14, MALAQUITA, 13)):
        m(x, b, h, w, p, s)
    pagoda(l, 120, 108, 4, 12, 11, R("7a1024 b81c28 e83c2c fb7434"), R("c8a078 f0dcb4 fff6e0"))
    pagoda(l, 184, 106, 1, 12, 11, R("7a1024 b81c28 e83c2c fb7434"), R("c8a078 f0dcb4 fff6e0"))
    for x, y, h, s in ((82, 100, 13, 1), (92, 106, 11, -1), (205, 101, 14, -1), (163, 66, 10, 1), (196, 110, 9, 1), (104, 109, 9, -1), (172, 108, 9, -1)):
        pino(l, x, y, h, MALAQUITA[1:5], lado=s)
    # el agua se desborda del caparazón
    cascada(l, [(146, 116), (146, 134), (145, 158), (147, 180)], 5, t)
    cascada(l, [(98, 116), (92, 130), (89, 150)], 3, t + 1)
    cascada(l, [(190, 115), (198, 130), (202, 152)], 3, t + 2)
    nube(l, 146, 184, 7, 5, NUBE, t, lado=-1)
    nube(l, 66, 148, 5.5, 4, NUBE, t + 2)
    nube(l, 228, 150, 5, 3, NUBE, t + 3, lado=-1)


def isla_noche(l, t, onda):
    """Una ciudad de faroles en la espalda: torres rojas, cerezos y luces que suben."""
    SOMBRA = R("141238 221e58 342e7c 4c44a0 7468c4")
    m = lambda x, b, h, w, s: monte(l, x, b, h, w, SOMBRA, s, "8c7ce0", None, NEGRO, pliegue="1c1848")
    m(104, 104, 48, 20, 3); m(192, 106, 50, 20, 5); m(150, 98, 40, 26, 1)
    T, M, V = R("1c3c50 2c6470 449c94 84d4b4"), R("7a1428 b82434 e84840 ff8058"), "fff0a0"
    nube(l, 196, 62, 6, 4, R("6c5ca8 9c84cc d4b0e8 ffe0f0"), t, "342e7c", "8c74c0", -1)
    pagoda(l, 150, 104, 7, 17, 11.5, T, M, V)
    nube(l, 104, 70, 6, 3, R("6c5ca8 9c84cc d4b0e8 ffe0f0"), t + 1, "342e7c", "8c74c0")
    pagoda(l, 118, 108, 4, 12, 10, T, M, V)
    pagoda(l, 184, 108, 4, 13, 10, T, M, V)
    forma(l, [(68, 114), (90, 106), (142, 102), (194, 106), (216, 115), (190, 119), (142, 121), (92, 119)], lambda x, y, m: np.where(((np.sin(x * 46 + np.round(y * 7) * 2.1 - t) > 0.72) & (y > 0.3))[..., None], R("ffc870")[0], l.rampa(R("141c50 20387c 3864ac 5c9cd0"), np.clip(1 - y, 0, 0.99))))
    pagoda(l, 98, 113, 2, 10, 9, T, M, V)
    pagoda(l, 166, 114, 2, 11, 9, T, M, V)
    pagoda(l, 204, 113, 2, 9, 8, T, M, V)
    FL = R("b8346c e86494 ff9cb8 ffd4dc ffffff")
    for x, y, r in ((82, 104, 7), (88, 99, 6), (134, 106, 6), (140, 102, 5), (214, 103, 6), (184, 112, 5), (116, 112, 5)):
        l.disco(x, y, r, lambda a, b, q: l.rampa(FL, np.clip(0.7 - b * 0.35 - a * 0.1 + 0.3 * (ruido(a * 6 + x, b * 6, 2) - 0.5), 0, 0.99)), "5c1c48")
    # puente y faroles
    l.tira([(112, 118, 1), (128, 112, 1.8), (142, 111, 1.8), (156, 113, 1)], lambda U, V, D: R("b82434 ff8058")[(D % 4 < 1).astype(int)])
    for i, (x, y) in enumerate(((74, 86), (88, 52), (110, 30), (196, 34), (220, 60), (228, 92), (66, 62), (182, 14), (126, 10), (236, 40))):
        y += onda(i * 1.3, 2)
        l.tira([(x, y - 2.4, 2), (x, y, 2.8), (x, y + 2.4, 2)], lambda U, V, D: l.rampa(R("ffffe0 ffe878 ffa83c f0582c"), np.clip(np.abs(V) * 0.6 + U * 0.3, 0, 0.99)), "7a1428", 12)
        l.punto(x, y + 6, "ffd257")
    cascada(l, [(146, 118), (146, 136), (145, 158), (147, 180)], 4, t, R("2c4c9c 5484cc 94bcf0 ffe0a0 ffffff"), "141c50")
    nube(l, 146, 184, 7, 5, R("6c5ca8 9c84cc d4b0e8 ffe0f0"), t, "342e7c", "8c74c0", -1)
    nube(l, 66, 148, 5.5, 4, R("6c5ca8 9c84cc d4b0e8 ffe0f0"), t, "342e7c", "8c74c0")
    nube(l, 228, 150, 5, 3, R("6c5ca8 9c84cc d4b0e8 ffe0f0"), t, "342e7c", "8c74c0", -1)


CTX = None
_ao = ao


def ao(ver="A", t=0.0, k=1.0):  # noqa: F811
    global CTX
    real = Lamina.__init__

    def init(self, *a):
        global CTX
        real(self, *a)
        CTX = (self, JADE if ver == "A" else NOCHE, ver == "A")
    Lamina.__init__ = init
    try:
        return _ao(ver, t, k)
    finally:
        Lamina.__init__ = real


if __name__ == "__main__":
    for v in "AB":
        ao(v, 0.6).save(f"/tmp/b/ao_{v}.png")
