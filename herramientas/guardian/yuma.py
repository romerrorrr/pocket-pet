"""Yuma, el río vivo: del nevado al mar en un solo cuerpo. A, la serpiente de agua; B, el bagre que carga sus orillas."""
from taller_eterno import *

NIEVE = R("6c84bc a4bce4 d8e8fc ffffff")
ROCA = R("2c3050 48506c 707890 9ca0ac")
PARAMO = R("4c5430 787c3c a8a050 d4c870")
CAFE = R("12402c 1f6a38 44963c 84c048 c8e070")
SELVA = R("06281e 0c4428 167038 349c44 78cc58")
AGUA = R("0c2c5c 14509c 1f86cc 48b8e8 94e0f4 e4fcff")
MAR = R("08244c 0c4c84 1288a4 30c4bc 8cf0d8 f0fff8")
ARENA = R("a8743c d8a860 f4d490 fff0c4")
ORO = R("5a2a12 8f4c16 c8801f f0b53a ffdd74 fff6c8")
TEJA = R("7a2c1c b04c2c d87044 f4a070")
CAL = R("b8a890 e4d8c0 fff8ec ffffff")
FLOR = R("b82c5c f06090 ffb0c8")
NUBE = R("a8b8e0 ccd8f4 eaf0ff ffffff")


def tierra(l, U, V, D, t, chico=False):
    """El mapa del río visto desde arriba: nieve, páramo, cafetales, selva, ciénagas y arena."""
    n = ruido(D * 0.16, V * 3 + 3, 3)
    n2 = ruido(D * 0.42, V * 8 + 3, 8)
    luz = 0.62 - 0.42 * np.abs(V + 0.3) ** 1.3 + 0.3 * (n2 - 0.5)
    w = U + 0.05 * (n - 0.5)
    c = l.rampa(NIEVE, np.clip(luz + 0.25, 0, 0.99))
    for desde, p in ((0.11, ROCA), (0.17, PARAMO), (0.30, CAFE), (0.50, SELVA), (0.76, CAFE), (0.88, ARENA)):
        z = w > desde
        c[z] = l.rampa(p, np.clip(luz + 0.1, 0, 0.99))[z]
    # surcos de café y copas de árboles
    z = (w > 0.30) & (w < 0.50) & ((D * 0.7 + V * 7) % 3 < 0.8)
    c[z] = CAFE[1]
    fr = z & (n2 > 0.7)
    c[fr] = R("e83c2c")[0]
    f = np.round(V * 4)
    a = np.hypot(((D + (f % 2) * 3) % 6) / 6 - 0.5, (V * 4 - f) * 0.9)
    z = (w > 0.50) & (w < 0.76)
    c[z & (a > 0.42)] = SELVA[0]
    c[z & (a < 0.2)] = l.rampa(SELVA[2:], np.clip(luz, 0, 0.99))[z & (a < 0.2)]
    fl = z & (a < 0.13) & (((np.floor(D / 6) * 5 + f * 3) % 7) < 1)
    c[fl] = R("ffd040")[0]
    # el río
    eje = 0.34 * np.sin(D * 0.085 + 0.6) + 0.10 * np.sin(D * 0.21)
    an = 0.07 + 0.30 * U
    d = np.abs(V - eje)
    c[(d < an + 0.09) & (U > 0.1)] = l.rampa(ARENA, np.clip(luz, 0, 0.99))[(d < an + 0.09) & (U > 0.1)]
    rio = (d < an) & (U > 0.06)
    c[rio] = l.rampa(AGUA[1:], np.clip(0.34 + 0.3 * (1 - d / an) + 0.24 * (np.sin(D * 0.55 - t * 2 + V * 9) > 0.72), 0, 0.99))[rio]
    # ciénagas
    ci = (w > 0.60) & (w < 0.9) & (ruido(D * 0.13 + 9, V * 2.6, 14) > 0.72)
    c[ci] = l.rampa(AGUA[2:], np.clip(luz, 0, 0.99))[ci]
    return c


def ceiba(l, x, y, h, t=0):
    l.tira([(x, y, 2.6), (x + 0.5, y - h * 0.4, 1.5), (x, y - h * 0.75, 1.2)], lambda U, V, D: l.rampa(R("5c4430 9c8058 d4bc88"), np.clip(0.6 - V * 0.4, 0, 0.99)), n=20)
    for a, b, r in ((-5, 0.72, 5), (5, 0.76, 5), (0, 0.95, 6)):
        X, Y = (l.X / l.k - l.dx - x - a) / r, (l.Y / l.k - l.dy - y + h * b) / (r * 0.62)
        q = np.hypot(X, Y)
        l.pegar(q < 1, l.rampa(SELVA[1:], np.clip(0.55 - Y * 0.4 - X * 0.15 + 0.35 * (ruido(X * 4 + x, Y * 4, 3) - 0.5), 0, 0.99)))


def palma(l, x, y, h, t=0, pal=None):
    """Palma de cera: un tallo altísimo y su penacho."""
    pal = CAFE[1:] if pal is None else pal
    l.tira([(x, y, 1), (x + 0.5, y - h * 0.5, 0.8), (x, y - h, 0.8)], lambda U, V, D: np.where((D % 3 < 1)[..., None], R("a89c80")[0], R("f0e8d0")[0]), "3c3428", 16)
    for g in (-170, -140, -100, -60, -25, 5, 180 + 5):
        g = radians(g + 4 * sin(t + x))
        l.tira([(x, y - h, 0.8), (x + cos(g) * 4, y - h + sin(g) * 4 - 1, 1), (x + cos(g) * 7, y - h + sin(g) * 5 + 2.5, 0.4)], lambda U, V, D: l.rampa(pal, 0.8 - U * 0.5), "0c2c1c", 10)


def casa(l, x, y, w, h, muro, techo_, puerta="2c6cb0", patas=0):
    for i in range(patas):
        l.tira([(x - w + 1 + i * (2 * w - 2) / max(1, patas - 1), y, 0.6), (x - w + 1 + i * (2 * w - 2) / max(1, patas - 1), y + 5, 0.6)], lambda U, V, D: R("8c6038")[np.zeros_like(U, int)], "3c2418", 6)
    forma(l, [(x - w, y), (x - w, y - h), (x + w, y - h), (x + w, y)], lambda a, b, m: l.rampa(muro, np.clip(0.9 - a * 0.5, 0, 0.99)), suave=False)
    forma(l, [(x - w - 2, y - h), (x - w * 0.6, y - h - w * 0.8), (x + w * 0.6, y - h - w * 0.8), (x + w + 2, y - h)], lambda a, b, m: np.where(((np.round(a * w * 2) % 3) == 0)[..., None], techo_[0], l.rampa(techo_, np.clip(0.8 - b * 0.5, 0, 0.99))), suave=False)
    for j in range(3):
        l.punto(x, y - j, puerta); l.punto(x - 1, y - j, puerta)


def iglesia(l, x, y):
    """La torre de Santa Bárbara, en Mompox, con su balcón."""
    casa(l, x + 9, y, 8, 8, R("e8b040 f8d068 ffec9c"), TEJA, "7a2c1c")
    AM = R("c88420 f0b838 ffdc70 fff4b0")
    for w, a, b in ((5, 0, 13), (4, 13, 21), (2.6, 21, 27)):
        forma(l, [(x - w, y - a), (x - w, y - b), (x + w, y - b), (x + w, y - a)], lambda p, q, m: l.rampa(AM, np.clip(0.95 - p * 0.7, 0, 0.99)), suave=False)
        l.tira([(x - w - 1, y - b, 0.8), (x + w + 1, y - b, 0.8)], lambda U, V, D: R("ffffff")[np.zeros_like(U, int)], "7a4c18", 10)
    forma(l, [(x - 3, y - 27), (x - 2, y - 31), (x, y - 34), (x + 2, y - 31), (x + 3, y - 27)], lambda p, q, m: l.rampa(R("8c1c24 c83830 f06848"), np.clip(0.9 - p * 0.8, 0, 0.99)))
    for j in range(4):
        l.punto(x, y - 35 - j, "ffdd74")
    l.punto(x - 1, y - 37, "ffdd74"); l.punto(x + 1, y - 37, "ffdd74")
    for yy in (4, 5, 6, 16, 17):
        l.punto(x, y - yy, "4c2418"); l.punto(x - 1, y - yy, "4c2418")


def canoa(l, x, y, t, vela=True):
    y += sin(t + x)
    l.tira([(x - 8, y - 1.5, 0.8), (x - 4, y, 1.7), (x + 4, y, 1.7), (x + 8, y - 1.5, 0.8)], lambda U, V, D: l.rampa(R("5c2c18 9c5430 d88c50"), np.clip(0.6 - V * 0.3, 0, 0.99)), n=20)
    if vela:
        forma(l, [(x, y - 2), (x, y - 14), (x + 7, y - 4)], lambda a, b, m: l.rampa(R("f0c068 ffe8a8 ffffff"), np.clip(1 - a * 0.7, 0, 0.99)), suave=False)


def mar(l, base, tips, t, fase=0, n=9):
    """La cola es el mar: olas turquesa con su espuma."""
    def dib(c, U, V):
        e = (np.sin(V * 21 - t * 2 + np.sin(U * 9) * 1.6) > 0.82) & (V > 0.25) & (V < 0.84)
        c[e] = MAR[4]
    abanico(l, base, tips, MAR[:-1], t, n, 0.2, 5, fase, R("8cf0d8 f0fff8 ffffff"), None, 0.14, dibujo=dib)



def yuma_a(t=0.0, k=1.0):
    l = Lamina(280, 258, k)
    l.dx, l.dy = 8, 30
    onda = lambda f, a=1.0: a * sin(t - f)
    w = lambda i: onda(i * 0.5, 1.6)
    C = [(58, 76 + w(0), 17), (84, 66 + w(1), 20), (124, 62 + w(2), 22), (168, 70 + w(3), 22.5), (204, 94 + w(4), 22), (206, 130 + w(5), 21), (170, 150 + w(6), 20), (124, 152 + w(7), 18), (84, 162 + w(8), 15), (76, 186 + w(9), 11), (106, 200 + w(10), 7.5), (140, 196 + w(11), 5)]
    q = curva(C, 300)
    tan = np.gradient(q[:, :2], axis=0); tan /= np.hypot(*tan.T)[:, None]
    nor = np.stack([tan[:, 1], -tan[:, 0]], 1)     # hacia afuera del lomo
    def L(u, s=1.0):
        i = int(u * 299)
        return q[i, 0] + nor[i, 0] * q[i, 2] * s, q[i, 1] + nor[i, 1] * q[i, 2] * s
    # la cola es el mar
    e = (140, 196 + w(11))
    mar(l, [(e[0] - 6, e[1] - 3), (e[0] + 2, e[1] + 1)], [(168, 156), (214, 158 + onda(1, 4)), (250, 178 + onda(1.4, 5))], t, 0, 7)
    mar(l, [(e[0] + 2, e[1] - 1), (e[0] - 6, e[1] + 4)], [(252, 186 + onda(1.4, 5)), (226, 218 + onda(1, 4)), (168, 222)], t, 2, 7)
    # árboles y pueblos que crecen en la espalda
    monte(l, *L(0.16, 0.5), 50, 19, R("48506c 707890 9ca0ac c8ccd4"), 3, None, None, nieve=NIEVE)
    monte(l, *L(0.09, 0.5), 62, 22, R("2c3050 48506c 707890 9ca0ac"), 7, None, None, nieve=NIEVE)
    monte(l, *L(0.215, 0.5), 32, 15, PARAMO, 2, None, None)
    for u, h in ((0.235, 22), (0.265, 30), (0.29, 24)):
        palma(l, *L(u, 0.85), h, t)
    monte(l, *L(0.33, 0.5), 22, 17, CAFE, 5, None, None)
    casa(l, *L(0.322, 1.35), 6, 6, CAL, TEJA, "c8342c")
    for u, h in ((0.385, 24), (0.43, 20)):
        ceiba(l, *L(u, 0.8), h, t)
    # cuerpo
    def piel(U, V, D):
        c = tierra(l, U, -V, D, t)
        c[V < -0.9] = R("06281e")[0]
        return c
    l.tira([tuple(p) for p in q[::6]], piel, n=300)
    # detalles sobre el agua: orilla baja
    for u, s in ((0.60, -0.1), (0.72, 0.2)):
        canoa(l, *L(u, s), t)
    nube(l, L(0.12)[0] + 4, L(0.12)[1] - 24, 6, 4, NUBE, t, lado=-1)
    nube(l, L(0.3)[0] - 2, L(0.3)[1] - 2, 5, 3, NUBE, t + 2)
    for i, (u, s) in enumerate(((0.47, 1.1), (0.53, 1.1))):
        x, y = L(u, s)
        for g in (-60, -25, 10, 45):
            g = radians(g + onda(i, 6))
            pluma(l, (x - 3, y), (x + cos(g) * 15, y + sin(g) * 15), 0.2, 3, SELVA[1:], (R("ffd040 fff0a0"), 0.8) if i else (FLOR, 0.75), None, None)
    cabeza(l, 52, 82 + w(0), t, onda)
    chispas(l, [(20, 30), (4, 150), (240, 40), (250, 120), (40, 210), (130, 110), (150, 108), (30, 180)], t, ("94e0f4", "ffdd74", "c8e070"))
    return l.imagen()


def cabeza(l, x, y, t, onda, s=1.0):
    """Cabeza de agua y nieve con máscara de oro tairona."""
    P = lambda a, b: (x + a * s, y + b * s)
    T = lambda pts, f, **q: l.tira([(*P(a, b), r * s) for a, b, r in pts], f, **q)
    # agallas: hojas de helecho y gotas
    for i, g in enumerate((-30, 0, 30, 62)):
        g = radians(g + onda(i * 0.5, 6))
        a = P(18, 2)
        pluma(l, a, (a[0] + cos(g) * 24 * s, a[1] + sin(g) * 24 * s), 0.26, 4.6 * s, (CAFE, SELVA)[i % 2], (R("ffd040 fff0a0"), 0.8), None, "c8e070")
    T([(8, 16, 7), (-8, 19, 6), (-22, 17, 4), (-30, 15, 2)], lambda U, V, D: l.rampa(R("48b8e8 94e0f4 e4fcff ffffff"), np.clip(0.5 + V * 0.4, 0, 0.99)))

    def cara(U, V, D):
        V = np.clip(-((l.Y / l.k - l.dy - y) / s - np.interp(U, (0, 0.25, 0.5, 0.75, 1), (0, -1, 2, 6, 10))) / np.interp(U, (0, 0.25, 0.5, 0.75, 1), (19, 19, 16, 10, 4)), -1, 1)
        c = l.rampa(AGUA, np.clip(0.60 + 0.30 * V - 0.1 * np.abs(V) + 0.16 * (np.sin(D * 0.5 - t + V * 5) > 0.8), 0.05, 0.99))
        n = V > 0.38 + 0.2 * np.sin(D * 0.5) + 0.08 * np.sin(D * 1.3)
        c[n] = l.rampa(NIEVE, np.clip(0.3 + V * 0.7, 0, 0.99))[n]
        c[(V < -0.74) & (U > 0.25)] = R("e4fcff")[0]
        return c
    T([(16, 0, 19), (4, -1, 19), (-10, 2, 16), (-22, 6, 11), (-32, 9, 7), (-38, 10, 4)], cara, n=100)
    T([(-36, 15, 0.7), (-20, 18, 0.9), (-4, 19, 0.9), (8, 13, 0.6)], lambda U, V, D: R("0b0a1c")[np.zeros_like(U, int)], borde=None)
    ox, oy = P(-8, 1)
    T([(-26, 2, 0.8), (-17, -7, 2.4), (-4, -9, 2.8), (9, -1, 2), (6, 8, 0.6)], lambda U, V, D: l.rampa(ORO[1:], np.clip(0.72 + V * 0.3, 0, 0.99)))
    for j in range(46):
        g = j / 46 * 1.7 * TAU
        l.punto(P(13, 1)[0] + cos(g) * (0.8 + g * 0.42), P(13, 1)[1] + sin(g) * (0.8 + g * 0.42), "fff6c8" if j % 2 else "ffdd74")
    ojo(l, ox, oy, 4.6 * s, "f0fff8 8cf0d8 30c4bc 0c6c84")
    l.punto(*P(-34, 7), "0b0a1c"); l.punto(*P(-33, 7), "0b0a1c")
    # bigotes: dos hilos de agua
    for pts in ([(-34, 12, 1.8), (-46, 20, 1.8), (-50, 38 + onda(1, 4), 1.6), (-38, 56 + onda(1.6, 5), 0.6)], [(-26, 18, 1.8), (-30, 32, 1.8), (-20, 46 + onda(1.4, 4), 1.4), (-4, 54 + onda(2, 5), 0.5)]):
        T(pts, lambda U, V, D: l.rampa(AGUA[2:], np.clip(0.6 - V * 0.3 + 0.2 * (np.sin(D * 0.7 - t * 2) > 0.5), 0, 0.99)), borde="0c2c5c")


def yuma_b(t=0.0, k=1.0):
    l = Lamina(314, 222, k)
    l.dx, l.dy = 22, 34
    onda = lambda f, a=1.0: a * sin(t - f)
    top = lambda x: np.interp(x, (28, 60, 100, 150, 200, 236), (92, 84, 80, 84, 98, 116))
    # cola: el mar
    mar(l, [(226, 112), (236, 120)], [(238, 62 + onda(1, 3)), (268, 66 + onda(1, 4)), (284, 104 + onda(1.3, 4))], t, 0, 7)
    mar(l, [(236, 116), (226, 126)], [(286, 112 + onda(1.3, 4)), (276, 158 + onda(1, 4)), (240, 166 + onda(1, 3))], t, 2, 7)
    # aletas de abajo
    for i in range(7):
        g = radians(112 - 62 * i / 6 + onda(1 + i * 0.3, 5))
        pluma(l, (168 + i * 5, 134 - i), (168 + i * 5 + cos(g) * 30, 134 - i + sin(g) * 30), -0.2, 4, SELVA[1:], (R("84c048 c8e070 fff0a0"), 0.76), None, "78cc58")
    # la orilla que carga: del nevado al mar
    b = lambda x, d=5: (x, top(x) + d)
    monte(l, *b(112, 8), 50, 22, R("2c3050 48506c 707890 9ca0ac"), 3, None, None, nieve=NIEVE)
    monte(l, *b(56, 10), 54, 21, R("48506c 707890 9ca0ac c8ccd4"), 5, None, None, nieve=NIEVE)
    monte(l, *b(84, 10), 84, 27, R("2c3050 48506c 707890 9ca0ac"), 7, None, None, nieve=NIEVE)
    nube(l, 62, 44, 6, 4, NUBE, t); nube(l, 118, 50, 6, 4, NUBE, t + 1, lado=-1)
    monte(l, *b(132, 8), 30, 20, CAFE, 4, None, None, pliegue="1f6a38")
    monte(l, *b(152, 8), 22, 18, CAFE, 9, None, None, pliegue="1f6a38")
    cascada(l, [(90, 44), (88, 58), (92, 72), (90, 90)], 2.2, t, AGUA[2:])
    for x, h in ((104, 24), (112, 32), (120, 26)):
        palma(l, *b(x, 4), h, t)
    casa(l, *b(138, -8), 7, 6, CAL, TEJA, "c8342c")
    for x, h in ((154, 26), (166, 30), (178, 23)):
        ceiba(l, *b(x, 4), h, t)
    iglesia(l, *b(190, 3))
    casa(l, *b(218, 0), 5, 5, R("2c8c9c 48b8c0 8ce0dc"), ARENA, "c8342c", 3)
    casa(l, *b(230, 1), 4, 5, R("d85c7c f08ca0 ffc0c8"), ARENA, "2c6cb0", 3)

    C = [(30, 116, 15), (46, 114, 25), (72, 112, 31), (104, 112, 33), (138, 114, 30), (170, 117, 24), (200, 119, 16), (222, 119, 9), (236, 119, 6)]

    def piel(U, V, D):
        # el agua por dentro: clara arriba, honda abajo, con las rayas del bagre hechas de corriente
        o = np.sin(D * 0.16 - t + V * 4 + np.sin(D * 0.05) * 2)
        c = l.rampa(AGUA, np.clip(0.60 - 0.42 * (V + 0.5) * 0.6 + 0.12 * o, 0.05, 0.99))
        r = (np.sin(D * 0.30 + np.sin(V * 3.4) * 2.2) > 0.70) & (V > -0.62) & (V < 0.5) & (U > 0.26)
        c[r] = l.rampa(AGUA, np.clip(0.18 - 0.1 * V, 0, 0.9))[r]
        filo = (np.abs(np.sin(D * 0.30 + np.sin(V * 3.4) * 2.2) - 0.66) < 0.05) & (V > -0.62) & (V < 0.5) & (U > 0.26)
        c[filo] = ORO[4]
        # pasto de la orilla
        z = V < -0.74 + 0.05 * np.sin(D * 0.9)
        c[z] = l.rampa(CAFE[1:], np.clip(0.9 - U * 0.4 + 0.3 * np.sin(D * 1.7) * 0.4, 0, 0.99))[z]
        a = (V >= -0.74 + 0.05 * np.sin(D * 0.9)) & (V < -0.64 + 0.05 * np.sin(D * 0.5))
        c[a] = ARENA[2]
        # fondo de arena clara
        p = V > 0.52 + 0.06 * np.sin(D * 0.12)
        c[p] = l.rampa(R("7c94b4 b4d0dc e4f4ec ffffff"), np.clip(1.25 - V * 0.95, 0, 0.99))[p]
        return c
    l.tira(C, piel, n=170)
    # cardumen que vive adentro
    for i, (x, y) in enumerate(((112, 116), (124, 122), (136, 112), (150, 120), (164, 114), (98, 124), (178, 121))):
        x += onda(i, 2)
        l.tira([(x - 3, y, 0.8), (x, y, 1.9), (x + 3, y, 0.7)], lambda U, V, D, i=i: l.rampa((ORO[2:], R("e83c2c ff8058 ffd0a0"))[i % 2], 0.6 - V * 0.3), "0c2c5c", 10)
        l.punto(x + 5, y - 1, "ffdd74"); l.punto(x + 5, y + 1, "ffdd74")
    # aleta del pecho
    for i in range(8):
        u = i / 7
        g = radians(122 - 74 * u + onda(u * 1.4, 6))
        pluma(l, (78 + i * 2, 130), (78 + i * 2 + cos(g) * (34 + 8 * sin(u * pi)), 130 + sin(g) * (34 + 8 * sin(u * pi))), -0.24, 4.6, (AGUA[:-1], SELVA)[i % 2], (R("ffdd74 fff6c8"), 0.8), None, "94e0f4" if i % 2 == 0 else "78cc58")
    cabeza(l, 42, 108, t, onda, 1.14)
    canoa(l, 268, 60, t)
    chispas(l, [(10, 40), (24, 20), (200, 30), (140, 20), (30, 176), (130, 178), (230, 172)], t, ("94e0f4", "ffdd74", "c8e070"))
    return l.imagen()


if __name__ == "__main__":
    yuma_a(0.6).save("/tmp/b/yuma_A.png")
    yuma_b(0.6).save("/tmp/b/yuma_B.png")
