"""Kun Peng esculpido: una jorobada de galaxia que sale del mar y cuyas aletas ya son alas de águila."""
import sys
from math import pi, sin
import numpy as np
from PIL import Image
from escultura import BAYER, Escena, R, giro, lienzo, ruido, suave, trama, uni

PIEL, PANZA, PLUMA, CUBRE, ORO, OJO = range(6)
NOCHE = R("070717 0d0e2a 151a44 1f2c66 2c4690 3f6cbc 5f9ce0 96d0f4 dcf6ff")
PERLA = R("14163c 262c60 40508e 6480b8 92b0d8 c0d8f0 e8f4ff ffffff")
AZUL = R("0a0a20 12153a 1b2458 283c82 3a5cb0 5688d4 84b8f0 bce2fc f4fdff")
DORADO = R("2c1030 5c2440 964030 d07428 f4a838 ffd468 fff2b4 ffffff")
NEBULA = R("1a1044 38207c 6a38b4 b060d8 f098e0 ffe0f0")
LUZ = uni(np.array([-0.55, 0.55, 0.62]))
CONTRA = uni(np.array([0.75, 0.55, -0.55]))

# perfil: s, alto, ancho, centro (x local hacia adelante, y arriba)
PERFIL = np.array([  # x, y, alto arriba, alto abajo, medio ancho
    (5.3, 0.10, 0.05, 0.08, 0.06), (5.0, 0.10, 0.20, 0.30, 0.34), (4.3, 0.08, 0.38, 0.62, 0.62), (3.4, 0.02, 0.58, 0.95, 0.88), (2.3, 0.0, 0.84, 1.20, 1.10),
    (1.0, 0.0, 1.02, 1.22, 1.20), (-0.4, 0.0, 1.00, 1.02, 1.08), (-1.8, 0.02, 0.80, 0.72, 0.80), (-3.1, 0.08, 0.56, 0.46, 0.50), (-4.2, 0.16, 0.36, 0.28, 0.26), (-5.0, 0.24, 0.20, 0.16, 0.14), (-5.4, 0.28, 0.08, 0.08, 0.10)])


VUELO = dict(fase=0.0, amp=48, base=14, pliegue=0.0, crece=1.0, plumas=1.0, arco=1.0, ola=0.0, giro=0.0)


def kunpeng(t=0.0, w=340, h=270, pose=(-38, 30, -30), foco=330, dist=13.0, cx=178, cy=150, mueve=(0, 0, 0), det=1.0, **vuelo):
    """fase: momento del aleteo; amp y base: grados; pliegue: 0 ala abierta, 1 cerrada; crece: de aleta a ala;
    plumas: cola de ave; arco: cuánto se dobla el espinazo; ola: coletazo; giro: curva a los lados."""
    v_ = {**VUELO, **vuelo}
    e = Escena(w, h, foco, dist, cx, cy)
    G = giro(*pose)
    mueve = np.array(mueve, float)
    arco, ola, lado_ = v_["arco"], v_["ola"], v_["giro"]
    det = det * max(1, 13 / (dist - mueve[2] - 1.5)) * max(0.75, foco / 262)
    D = lambda n: max(8, int(n * det))

    def dobla(P):
        """El espinazo se arquea: la cola cae y se recoge, la cabeza sube."""
        x, y, z = P[..., 0], P[..., 1], P[..., 2]
        at = np.minimum(x, 0)
        k = np.where(x < 0, -0.052 * arco, 0.018 * arco) * x**2 + np.where(x < -2.5, 0.05 * arco, 0) * (x + 2.5) ** 2 + ola * 0.045 * at**2
        pend = np.where(x < 0, -0.104 * arco, 0.036 * arco) * x + np.where(x < -2.5, 0.10 * arco, 0) * (x + 2.5) + ola * 0.09 * at
        a = np.arctan(pend)
        lat = (0.030 + 0.05 * lado_) * at**2 + 0.02 * lado_ * np.maximum(x, 0) ** 2
        return np.stack([x - np.sin(a) * y, k + np.cos(a) * y, z + lat], -1)
    pon = lambda P: dobla(P) @ G.T + mueve

    # ---- cuerpo
    u, v = np.meshgrid(np.linspace(0, 1, D(1100)), np.linspace(-pi, pi, D(1000), endpoint=False), indexing="ij")
    q = suave(PERFIL, u)
    c, s = np.cos(v), np.sin(v)            # c>0 lomo, s>0 costado izquierdo
    x = q[..., 0]
    alto = np.where(c > 0, q[..., 2], q[..., 3])
    # quijada más ancha que el hocico y una quilla suave en el lomo
    cab = np.clip((x - 2.2) / 2.2, 0, 1)
    ex = 1 - 0.20 * cab * np.clip(c, 0, 1) + 0.10 * cab * np.clip(-c, 0, 1) * (1 - np.abs(c))
    boca = -0.10 - 0.42 * np.clip((3.9 - x) / 1.6, 0, 1) ** 2        # altura de la comisura
    surco = np.exp(-((c - boca) / 0.045) ** 2) * np.clip((x - 2.35) * 4, 0, 1)
    gar = (c < boca - 0.06) & (x > -0.9)
    pl = np.sin(np.arctan2(s, -c) * 17)
    pliegue = np.where(gar, np.abs(pl) ** 0.5, 1)
    rad = ex * (1 - 0.06 * surco) * (1 - 0.022 * (1 - pliegue) * np.clip((x + 0.9) * 1.5, 0, 1))
    P = np.stack([x, q[..., 1] + c * alto * rad, s * q[..., 4] * rad], -1)
    P[..., 1] += 0.10 * np.exp(-((x + 1.9) / 0.35) ** 2) * np.clip(c, 0, 1) ** 8 * 2.2    # aletica del lomo
    n1, n2 = ruido(x * 0.9 + 3, v * 1.3 + 2, 3), ruido(x * 2.3 + 9, v * 3.1 + 4, 8)
    neb = np.clip((0.60 * n1 + 0.40 * n2 - 0.44) * 2.3, 0, 1)
    linde = -0.30 + 0.16 * np.sin(x * 1.3) * (x < 2) + 0.10 * (n2 - 0.5)
    # la garganta es de perla y se vuelve noche hacia la cola, a manchas
    panza = (c < np.where(x > 2.3, boca - 0.16 - 0.10 * np.sin(x * 5) * (n2 > 0.4), linde)) & (x + 1.5 * (n1 - 0.5) + 0.7 * (n2 - 0.5) + 0.8 * np.clip(-c, 0, 1) > -0.7)
    brillo = (ruido(x * 13, v * 15, 11) > 0.935) & ~panza
    tono = np.where(panza, -0.16 * (1 - pliegue) * 2.2, 0) - 0.5 * surco
    W = pon(P)
    e.malla(W, np.where(panza, PANZA, PIEL), tono + 0.9 * brillo, np.where(panza, 0, np.where(brillo, 0, neb)))
    # tubérculos de oro en el hocico
    for lado in (-1, 1):
        for xx, cc in ((4.9, 0.62), (4.5, 0.52), (4.1, 0.46), (3.7, 0.40), (3.3, 0.36), (4.6, 0.86), (4.1, 0.84), (3.6, 0.82), (3.0, 0.80)):
            i = np.abs(x[:, 0] - xx).argmin(); j = np.hypot(c[0] - cc, (np.sign(s[0]) != lado) * 9).argmin()
            bola(e, W[i, j], 0.075, ORO)
        # ojo pequeño, justo sobre la comisura
        i = np.abs(x[:, 0] - 2.55).argmin(); j = np.hypot(c[0] + 0.24, (np.sign(s[0]) != lado) * 9).argmin()
        bola(e, W[i, j], 0.17, PIEL, -0.25); nor = uni(W[i, j] - pon(np.array([2.55, 0.0, 0.0])))
        bola(e, W[i, j] + nor * 0.105, 0.115, OJO, 0.12)
    # ---- cola
    for lado in (-1, 1):
        a, b = np.meshgrid(np.linspace(0, 1, D(260)), np.linspace(0, 1, D(260)), indexing="ij")
        ade = suave([(-4.95, 0.05), (-5.15, 0.7), (-5.65, 1.5), (-6.35, 2.25)], a)
        atr = suave([(-5.75, 0.0), (-6.05, 0.55), (-6.15, 1.3), (-6.38, 2.28)], a)
        F = ade * (1 - b[..., None]) + atr * b[..., None]
        ond = 0.05 * np.sin(a * 26) * b
        y = 0.28 + (0.35 - 0.5 * ola) * a**2 + 0.07 * np.sin(b * pi) * (1 - a)
        e.malla(pon(np.stack([F[..., 0] - ond, y, lado * F[..., 1]], -1)), np.where((b > 0.13 + 0.10 * np.sin(a * 19)) & (b < 0.86 + 0.06 * np.sin(a * 31)) & (a < 0.93), PANZA, PIEL), 0.05, 0.0, doble=True)
    # ---- alas
    for lado in (-1, 1):
        ala(e, lado, v_, pon, D)
    if v_["plumas"] > 0.02:
        cola_ave(e, v_, pon, D)
    return e


def bola(e, p, r, mat, tono=0.0):
    a, b = np.meshgrid(np.linspace(0, pi, 40), np.linspace(0, 2 * pi, 60), indexing="ij")
    N = np.stack([np.sin(a) * np.cos(b), np.sin(a) * np.sin(b), np.cos(a)], -1)
    e.malla(p + N * r, mat, tono, 0, N=N, sombra=False)


def pluma3(e, pon, D, b, d, nor, L, an, mat, tono, punta, comba, flex, lado, n=0):
    """Una pluma: raquis, barbas, punta redonda. comba la dobla hacia abajo y flex es lo que la empuja el aire."""
    an_d = uni(np.cross(nor, d))
    a, v = np.meshgrid(np.linspace(0, 1, D(230 if L > 1.4 else 130)), np.linspace(-1, 1, D(46)), indexing="ij")
    W = an * np.minimum(1, 0.5 + 2.4 * a) * np.sqrt(np.clip(1 - np.clip((a - 0.72) / 0.28, 0, 1) ** 2.2, 0, 1))
    P = b + d * (a * L)[..., None] + an_d * (v * W)[..., None] + nor * ((flex - comba) * L * a**2 - 0.10 * W * v**2 + 0.012 * n)[..., None]
    barba = 0.07 * (((a * L * 9 - np.abs(v) * 1.5) % 1) < 0.3)
    e.malla(pon(P), mat, tono + 0.22 * (np.abs(v) < 0.09) - barba - 0.16 * (v * lado > 0.45), np.clip((a - punta) / (1 - punta), 0, 1), doble=True)


def ala(e, lado, V, pon, D):
    """Hombro, codo, muñeca y mano con sus ángulos. La punta llega tarde, como en un águila, y al subir la muñeca se dobla."""
    G = V["crece"]
    f = V["fase"]
    LAR = np.array([1.75, 2.0, 1.55, 1.1]) * (0.34 + 0.66 * G)
    atr = np.array([0.0, 0.38, 0.85, 1.25])
    el = np.radians(V["base"] + V["amp"] * np.cos(f - atr) * np.array([0.72, 0.95, 1.1, 1.2]) + np.array([6, 2, -4, -4]))
    sube = np.clip(np.sin(f - 0.55) * -1, 0, 1)                         # 1 a media subida
    F = np.clip(V["pliegue"] + 0.34 * sube * min(1, V["amp"] / 40), 0, 1)
    bar = np.radians(np.array([4, 26, -12, -28]) * (1 - F) + np.array([-66, 58, -82, -86]) * F)
    dirs = np.stack([np.sin(bar), np.cos(bar) * np.sin(el), np.cos(bar) * np.cos(el)], 1)
    H = np.vstack([[1.7, -0.25, 0.95], [1.7, -0.25, 0.95] + np.cumsum(dirs * LAR[:, None], 0)])
    M = np.array([1, 1, lado])
    fino = np.array([suave(H, k) for k in np.linspace(0, 1, 200)])
    hueso = lambda u: np.stack([np.interp(u, np.linspace(0, 1, 200), fino[:, q]) for q in range(3)], -1) * M
    vel = -np.sin(f - np.array([0.2, 0.6, 1.1, 1.5])) * V["amp"] / 48    # rapidez de cada tramo
    ATR = [(1.0,), (1.0,), (0.97,), (0.74,), (-0.10,)]
    AFU = [(0.06,), (0.12,), (0.24,), (0.74,), (1.0,)]
    LARGO = [(2.2,), (2.7,), (3.2,), (4.6,), (4.5,)]
    grosor = lambda u: (0.26 * (1 - u) ** 2 + 0.085) * (0.6 + 0.4 * G)

    def sitio(u):
        tan = uni(hueso(min(1, u + 0.03)) - hueso(max(0, u - 0.03)))
        nor = uni(-lado * np.cross(tan, [-1, -0.05, 0.0]))
        ab = 1 - 0.85 * F
        afuera = uni(tan * np.array([0.25, 1, 1]))
        d = uni(np.array([-1.0, 0, 0]) * float(suave(ATR, u)[0] * ab + (1 - ab)) + afuera * float(suave(AFU, u)[0]) * ab)
        nor = uni(nor - d * (nor @ d))
        return hueso(u), d, nor

    def hilera(us, esc, an, mat, tono, alza, punta, comba=0.14):
        for n, u in enumerate(us):
            b, d, nor = sitio(u)
            L = float(suave(LARGO, u)[0]) * esc * (1 + 0.03 * sin(n * 2.4)) * (0.16 + 0.84 * G)
            al = alza
            if alza and esc < 0.3:
                b = b - d * 0.16
                al = np.sign(alza) * (0.05 + grosor(u))
            # el aire empuja las puntas en contra del golpe
            flex = -0.20 * np.interp(u, (0, 0.35, 0.7, 1), vel) * (0.5 + u)
            pluma3(e, pon, D, b + nor * al, d, nor, L, an * (0.5 + 0.5 * G), mat, tono, punta, comba, flex, lado, n)
    for cara in (1, -1):
        if cara == 1:
            hilera(np.r_[np.linspace(0.03, 0.66, 15), np.linspace(0.70, 1.0, 10)], 1.0, 0.33, PLUMA, 0.0, 0, 0.88)
        hilera(np.linspace(0.02, 0.98, 21), 0.60, 0.29, CUBRE, -0.03, cara * 0.06, 0.90)
        hilera(np.linspace(0.02, 0.97, 24), 0.38, 0.25, CUBRE, 0.05, cara * 0.11, 0.86)
        hilera(np.linspace(0.01, 0.96, 27), 0.21, 0.20, CUBRE, 0.02, cara * 0.15, 0.72)
    a, v = np.meshgrid(np.linspace(0, 1, D(700)), np.linspace(-pi, pi, D(90)), indexing="ij")
    c = hueso(a); tg = uni(np.gradient(c, axis=0))
    n1 = uni(np.cross(tg, np.array([0.3, 1, 0.0]))); n2 = np.cross(tg, n1)
    r = grosor(a) * np.where(a > 0.97, np.sqrt(np.clip((1 - a) / 0.03, 0, 1)), 1)
    e.malla(pon(c + (n1 * np.cos(v)[..., None] + n2 * np.sin(v)[..., None]) * r[..., None]), PIEL, 0, 0.5 * ruido(a * 9, v, 5))


def cola_ave(e, V, pon, D):
    """Plumas largas de fénix que le nacen en la cola al volverse ave; ondean con el aleteo."""
    G, f = V["plumas"], V["fase"]
    for n, z in enumerate((-1, -0.66, -0.33, 0, 0.33, 0.66, 1)):
        L = (7.6 - 2.0 * abs(z)) * G
        a, v = np.meshgrid(np.linspace(0, 1, D(420)), np.linspace(-1, 1, D(44)), indexing="ij")
        ond = np.sin(a * 4.6 - f + abs(z) * 0.8 + n * 0.25) * a
        W = (0.10 + 0.15 * np.clip((a - 0.5) * 2, 0, 1)) * np.sqrt(np.clip(1 - np.clip((a - 0.86) / 0.14, 0, 1) ** 2, 0, 1))
        P = np.stack([-4.6 - a * L * 0.9, 0.25 + 0.9 * ond - 0.06 * L * a**2, z * (0.16 + 1.9 * G * a**1.2) + v * W + 0.3 * np.sin(a * 5 - f * 1.0 + n) * a * G], -1)
        oj = np.hypot((a - 0.90) * L * 0.9 / 0.30, v * W / 0.20)
        # recto hacia atrás desde el pedúnculo, sin el arco del cuerpo
        base = pon(np.array([-4.6, 0.25, 0.0]))
        R_ = pon(np.array([[-4.6, 0.25, 0.0], [-4.9, 0.27, 0.0], [-4.6, 0.55, 0.0]]))
        ejx, ejy = uni(R_[0] - R_[1]), uni(R_[2] - R_[0])
        ejz = np.cross(ejx, ejy)
        Q = P - np.array([-4.6, 0.25, 0.0])
        mat = np.where(oj < 0.5, PIEL, np.where(oj < 1, ORO, PLUMA))
        e.malla(base + Q[..., :1] * ejx + Q[..., 1:2] * ejy + Q[..., 2:] * ejz, mat, 0.08 + 0.3 * (np.abs(v) < 0.12), np.where(mat == PLUMA, np.clip((a - 0.94) / 0.06, 0, 1), 0), doble=True)


def agua(e, c, m, t):
    """El mar que se le escurre: hilos que nacen de los filos de abajo y se rompen en gotas."""
    Y = m.reshape(e.h, e.w)
    C = c.reshape(e.h, e.w, 3)
    pal = R("3f6cbc 84b8f0 bce2fc ffffff")
    lleno = Y.copy()
    for i, x in enumerate(range(5, e.w - 5, 5)):
        x += int(3 * sin(i * 5.3))
        col = np.flatnonzero(lleno[:, x])
        if len(col) == 0 or sin(i * 2.7) < -0.1:
            continue
        y0, L = col[-1] + 1, int(16 + 15 * sin(i * 1.9) + 10 * sin(i * 0.37))
        for j in range(max(0, L)):
            u = j / max(1, L)
            if (j * 0.55 - t * 3 + i * 1.3) % pi < pi * (0.15 + 0.85 * u) and j > 2:
                continue
            y = y0 + j
            if y < e.h - 1:
                C[y, x] = pal[int(np.clip((1 - u) * 3.6 + (j % 3 == 0) * 0.6, 0, 3))]
                Y[y, x] = True
    return C.reshape(-1, 3), Y.ravel()


def pinta(e, t=0.0):
    e.tapa()
    N, P, m = e.N, e.P, e.mat
    ojo = uni(np.array([0, 0, e.d]) - P)
    som = e.sombras(LUZ)
    plu = np.isin(m, (PLUMA, CUBRE, ORO))
    dif = np.clip(N @ LUZ, 0, 1) * (0.22 + 0.78 * som)
    # las plumas dejan pasar la luz: a contraluz también brillan
    dif = np.where(plu, np.maximum(dif, 0.20 + 0.66 * np.abs(N @ LUZ) * (0.55 + 0.45 * som)), dif)
    cielo = 0.5 + 0.5 * N[:, 1]
    fres = (1 - np.clip((N * ojo).sum(1), 0, 1))
    contra = np.clip(N @ CONTRA, 0, 1) * fres**1.5
    fr, de = e.bordes()
    lejos = np.clip((-e.z - 9) / 11, 0, 1)                   # lo lejano pierde contraste
    L = 0.08 + 0.62 * dif + 0.17 * cielo + 0.55 * contra + e.tono * 0.55
    L = L + 0.10 * fr * (dif > 0.25) - 0.20 * de
    L = L * (1 - 0.35 * lejos) + 0.12 * lejos
    c = np.zeros((e.w * e.h, 3), np.uint8)

    def pon(z, pal, q):
        c[z] = trama(pal, np.clip(q, 0, 0.995), e.w, e.h)[z]
    pon(m == PIEL, NOCHE, L * 0.86)
    Y, X = np.mgrid[: e.h, : e.w]
    z = (m == PIEL) & (e.extra > 0.16 + 0.42 * BAYER[Y % 4, X % 4].ravel())
    pon(z, NEBULA, L * 0.5 + e.extra ** 1.5 * 0.62 - 0.06)
    pon(m == PANZA, PERLA, L * 1.02 + 0.10)
    pon(m == PLUMA, AZUL, L * 1.04 + 0.09)
    pon(m == CUBRE, AZUL, L * 1.04 + 0.07)
    z = np.isin(m, (PLUMA, CUBRE)) & (e.extra > 0.02)
    pon(z, DORADO, L * 0.62 + e.extra * 0.42)
    pon(m == ORO, DORADO, L * 0.95 + 0.06)
    pon(m == OJO, R("7a2c10 f08c20 ffd860 ffffff"), L + 0.1)
    return c, m >= 0


POSE = dict(pose=(-150, 38, 42), fase=0.5, cx=156, cy=232, foco=244, w=350, h=326)


def dibujo(t=0.6, mojado=True, **k):
    k = {**POSE, **k}
    e = kunpeng(t, **k)
    c, m = pinta(e, t)
    im = lienzo(c, m, e.w, e.h)
    if not mojado:
        return im
    c2, m2 = agua(e, c.copy(), m.copy(), t)
    im = np.array(im)
    s = (m2 & ~m).reshape(e.h, e.w)
    im[s] = np.dstack([c2.reshape(e.h, e.w, 3), np.full((e.h, e.w), 255)])[s]
    return Image.fromarray(im.astype(np.uint8), "RGBA")


# La secuencia, en segundos desde que se rompe el agua. Cada fila es una pose; entre ellas todo se mueve suave.
#  t     yaw  pitch roll   x     y     z    fase     amp base pliegue crece plumas arco  ola  giro
CLAVES = np.array([
    (0.00, -128, 86, 10,   0.4, -13.00, -3.00, 0.0,     0, -10, 1.00, 0.10, 0.0, 0.3, 0.6, 0.0),
    (0.70, -130, 84, 40,   0.3, -5.00, -2.40, 0.0,     0, -10, 1.00, 0.12, 0.0, 0.5, 0.2, 0.0),
    (1.40, -138, 76, 120,  0.0, -0.70, -2.80, 0.0,     0, -5, 0.90, 0.25, 0.0, 1.2, -0.5, 0.3),
    (2.10, -125, 62, 250, -0.2, -0.30, -2.30, 0.0,    10, 0, 0.95, 0.55, 0.3, 1.5, 0.3, -0.3),
    (2.70, -104, 50, 352,  0.0, -0.50, -2.00, -0.3,   30, 20, 0.90, 0.85, 0.6, 1.9, 0.7, 0.0),
    (3.00, -96, 44, 366,   0.0, -0.40, -1.40, 0.0,    46, 22, 0.00, 1.00, 0.9, 1.3, 0.3, 0.0),
    (3.50, -93, 40, 364,   0.0, -0.10, -0.50, pi,     56, 14, 0.00, 1.00, 1.0, 0.8, -0.4, 0.0),
    (4.00, -99, 34, 360,   0.0, -0.40, 0.70, 2*pi,   56, 14, 0.00, 1.00, 1.0, 0.8, 0.5, 0.0),
    (4.50, -114, 24, 364,  0.2, -0.10, 2.60, 3*pi,   58, 14, 0.00, 1.00, 1.0, 0.7, -0.4, 0.1),
    (5.05, -150, 12, 352, -0.4, 0.20, 3.60, 4*pi,   50, 16, 0.00, 1.00, 1.0, 0.5, 0.3, 0.4),
    (5.80, -208, 18, 316, -0.6, 0.80, -0.40, 4.9*pi, 42, 18, 0.00, 1.00, 1.0, 0.6, -0.1, 0.6),
    (6.60, -186, 32, 376,  1.4, 0.20, -2.80, 6*pi,   46, 16, 0.00, 1.00, 1.0, 0.9, 0.2, 0.3),
    (7.50, -148, 36, 402,  2.3, -0.30, -1.70, 7.6*pi, 46, 14, 0.00, 1.00, 1.0, 1.0, 0.0, 0.0),
])
NOMBRES = ("fase", "amp", "base", "pliegue", "crece", "plumas", "arco", "ola", "giro")


def clave(t, K=CLAVES):
    """Hermite con tangentes suaves, sin pasarse de las poses cuando una medida se queda quieta."""
    T, V = K[:, 0], K[:, 1:]
    d = np.diff(V, axis=0) / np.diff(T)[:, None]
    m = np.vstack([d[:1], np.where(d[1:] * d[:-1] > 0, 2 * d[1:] * d[:-1] / (d[1:] + d[:-1] + 1e-12), 0), d[-1:]])
    i = int(np.clip(np.searchsorted(T, t, "right") - 1, 0, len(T) - 2))
    h = T[i + 1] - T[i]
    u = np.clip((t - T[i]) / h, 0, 1)
    return V[i] * (2 * u**3 - 3 * u**2 + 1) + h * m[i] * (u**3 - 2 * u**2 + u) + V[i + 1] * (3 * u**2 - 2 * u**3) + h * m[i + 1] * (u**3 - u**2)


def escena(s, **k):
    """Parámetros del segundo s. Después de la última pose queda volando en ciclo."""
    F = CLAVES[-1, 0]
    v = clave(min(s, F))
    p = dict(pose=tuple(v[:3]), mueve=tuple(v[3:6]), **dict(zip(NOMBRES, v[6:])))
    if s > F:
        g = (s - F) / CICLO * 2 * pi
        p["fase"] += g
        p["mueve"] = (v[3], v[4] - 0.25 * np.sin(p["fase"]) + 0.25 * np.sin(v[6]), v[5])
        p["ola"] = 0.25 * sin(g)
    return {**MARCO, **p, **k}


CICLO = 2.0
DURA = CLAVES[-1, 0]
MARCO = dict(foco=262, w=520, h=290, cx=260, cy=145, mojado=False)

if __name__ == "__main__":
    dibujo().save("/tmp/b/k3.png")
