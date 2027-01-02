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


def kunpeng(t=0.0, w=340, h=270, pose=(-38, 30, -30), aleteo=0.0, foco=330, dist=13.0, cx=178, cy=150):
    e = Escena(w, h, foco, dist, cx, cy)
    G = giro(*pose)
    alet = lambda lag: aleteo + 0.34 * sin(t - lag)

    def dobla(P):
        """El espinazo se arquea: la cola cae y se recoge, la cabeza sube."""
        x, y, z = P[..., 0], P[..., 1], P[..., 2]
        k = np.where(x < 0, -0.052, 0.018) * x**2 - np.where(x < -2.5, 0.05, 0) * (x + 2.5) ** 2 * -1
        pend = np.where(x < 0, -0.104, 0.036) * x + np.where(x < -2.5, 0.10, 0) * (x + 2.5)
        a = np.arctan(pend)
        lat = 0.030 * np.where(x < 0, x, 0) ** 2 * (1 + 0.15 * np.sin(t - 1))
        return np.stack([x - np.sin(a) * y, k + np.cos(a) * y, z + lat], -1)
    pon = lambda P: dobla(P) @ G.T

    # ---- cuerpo
    u, v = np.meshgrid(np.linspace(0, 1, 1100), np.linspace(-pi, pi, 1000, endpoint=False), indexing="ij")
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
    neb = np.clip((0.55 * n1 + 0.45 * n2 - 0.34) * 2.6, 0, 1)
    linde = -0.30 + 0.16 * np.sin(x * 1.3) * (x < 2) + 0.10 * (n2 - 0.5)
    # la garganta es de perla y se vuelve noche hacia la cola, a manchas
    panza = (c < np.where(x > 2.3, boca - 0.16 - 0.10 * np.sin(x * 5) * (n2 > 0.4), linde)) & (x + 1.5 * (n1 - 0.5) + 0.7 * (n2 - 0.5) + 0.8 * np.clip(-c, 0, 1) > -0.7)
    brillo = (ruido(x * 21, v * 26, 11) > 0.955) & ~panza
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
        bola(e, W[i, j], 0.17, PIEL, -0.25); nor = uni(W[i, j] - pon(np.array([2.55, 0, 0.0])))
        bola(e, W[i, j] + nor * 0.105, 0.115, OJO, 0.12)
    # ---- cola
    for lado in (-1, 1):
        a, b = np.meshgrid(np.linspace(0, 1, 260), np.linspace(0, 1, 260), indexing="ij")
        ade = suave([(-4.95, 0.05), (-5.15, 0.7), (-5.65, 1.5), (-6.35, 2.25)], a)
        atr = suave([(-5.75, 0.0), (-6.05, 0.55), (-6.15, 1.3), (-6.38, 2.28)], a)
        F = ade * (1 - b[..., None]) + atr * b[..., None]
        ond = 0.05 * np.sin(a * 26) * b
        y = 0.28 + 0.30 * a**2 * sin(t - 2) + 0.35 * a**2 + 0.07 * np.sin(b * pi) * (1 - a)
        e.malla(pon(np.stack([F[..., 0] - ond, y, lado * F[..., 1]], -1)), np.where((b > 0.13 + 0.10 * np.sin(a * 19)) & (b < 0.86 + 0.06 * np.sin(a * 31)) & (a < 0.93), PANZA, PIEL), 0.05, 0.0, doble=True)
    # ---- alas
    for lado in (-1, 1):
        ala(e, lado, alet, t, pon)
    return e


def bola(e, p, r, mat, tono=0.0):
    a, b = np.meshgrid(np.linspace(0, pi, 40), np.linspace(0, 2 * pi, 60), indexing="ij")
    N = np.stack([np.sin(a) * np.cos(b), np.sin(a) * np.sin(b), np.cos(a)], -1)
    e.malla(p + N * r, mat, tono, 0, N=N, sombra=False)


def ala(e, lado, alet, t, pon):
    """Hombro, codo, muñeca y punta; primarias abiertas como dedos, secundarias y tres hileras de cubiertas."""
    a1, a2, a3, a4 = (alet(k) for k in (0, 0.35, 0.75, 1.1))
    H = [(1.7, -0.25, 0.95), (1.9, 0.55 + a1 * 0.8, 2.5), (3.0, 1.35 + a2 * 2.2, 4.3), (2.75, 1.85 + a3 * 3.3, 5.7), (2.1, 2.1 + a4 * 3.9, 6.5)]
    hueso = lambda u: suave(H, u) * np.array([1, 1, lado])
    # direcciones de pluma a lo largo del ala (atrás en el hombro, afuera en la punta)
    DIR = [(-1.0, -0.20, 0.10), (-1.0, -0.14, 0.14), (-0.98, -0.06, 0.26), (-0.72, 0.10, 0.72), (0.16, 0.30, 1.0)]
    dire = lambda u: uni(suave(DIR, u)) * np.array([1, 1, lado])
    LARGO = [(2.2,), (2.6,), (3.1,), (4.5,), (4.3,)]

    brazo = lambda u: 0.26 * (1 - u) ** 2 + 0.085

    def hilera(us, esc, an, mat, tono, alza, punta, comba=0.16):
        for n, u in enumerate(us):
            b, d = hueso(u), dire(u)
            L = float(suave(LARGO, u)[0]) * esc * (1 + 0.03 * sin(n * 2.4))
            tan = uni(hueso(min(1, u + 0.02)) - hueso(max(0, u - 0.02)))
            nor = -lado * uni(np.cross(tan, [-1, -0.12, 0.0]))
            nor = uni(nor - d * (nor @ d))
            if alza and esc < 0.3:
                b = b - d * 0.16
                alza_ = np.sign(alza) * (0.05 + brazo(u))
            else:
                alza_ = alza
            an_d = uni(np.cross(nor, d))
            a, v = np.meshgrid(np.linspace(0, 1, 230), np.linspace(-1, 1, 46), indexing="ij")
            W = an * np.minimum(1, 0.5 + 2.4 * a) * np.sqrt(np.clip(1 - np.clip((a - 0.72) / 0.28, 0, 1) ** 2.2, 0, 1))
            cur = -comba * L * a**2 + 0.05 * L * np.sin(a * 3 - t + n * 0.3) * a
            P = b + d * (a * L)[..., None] + an_d * (v * W)[..., None] + nor * (alza_ + cur - 0.10 * W * v**2 + 0.012 * n * 1)[..., None]
            barba = 0.07 * (((a * L * 9 - np.abs(v) * 1.5) % 1) < 0.3)
            raq = 0.22 * (np.abs(v) < 0.09)
            N = uni(np.cross(np.gradient(P, axis=0), np.gradient(P, axis=1)))
            e.malla(pon(P), mat, tono + raq - barba - 0.16 * (v * lado > 0.45), np.clip((a - punta) / (1 - punta), 0, 1), doble=True)
    for cara in (1, -1):
        if cara == 1:
            hilera(np.r_[np.linspace(0.03, 0.66, 15), np.linspace(0.70, 1.0, 10)], 1.0, 0.33, PLUMA, 0.0, 0, 0.88)
        hilera(np.linspace(0.02, 0.98, 21), 0.60, 0.29, CUBRE, -0.03, cara * 0.06, 0.90)
        hilera(np.linspace(0.02, 0.97, 24), 0.38, 0.25, CUBRE, 0.05, cara * 0.11, 0.86)
        hilera(np.linspace(0.01, 0.96, 27), 0.21, 0.20, CUBRE, 0.02, cara * 0.15, 0.72)
    # brazo
    a, v = np.meshgrid(np.linspace(0, 1, 700), np.linspace(-pi, pi, 90), indexing="ij")
    c = hueso(a); tg = uni(np.gradient(c, axis=0))
    n1 = uni(np.cross(tg, np.array([0, 1, 0.0]))); n2 = np.cross(tg, n1)
    r = brazo(a) * np.where(a > 0.97, np.sqrt(np.clip((1 - a) / 0.03, 0, 1)), 1)
    e.malla(pon(c + (n1 * np.cos(v)[..., None] + n2 * np.sin(v)[..., None]) * r[..., None]), PIEL, 0, 0.5 * ruido(a * 9, v, 5))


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
    N, P, m = e.N, e.P, e.mat
    ojo = uni(np.array([0, 0, e.d]) - P)
    som = e.sombras(LUZ)
    plu = np.isin(m, (PLUMA, CUBRE, ORO))
    dif = np.clip(N @ LUZ, 0, 1) * (0.22 + 0.78 * som)
    # las plumas dejan pasar la luz: a contraluz también brillan
    dif = np.where(plu, np.maximum(dif, 0.72 * np.abs(N @ LUZ) * (0.45 + 0.55 * som)), dif)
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


POSE = dict(pose=(-150, 38, 42), aleteo=0.20, cx=156, cy=232, foco=244, w=350, h=326)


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


CINE = dict(mojado=False, aleteo=0.16, cx=135, cy=202, foco=188, w=300, h=285)


def _cuadro(i):
    return dibujo(i * 2 * pi / 28, **CINE)


if __name__ == "__main__":
    from multiprocessing import Pool
    if "hoja" in sys.argv:
        with Pool() as g:
            ims = g.map(_cuadro, range(28))
        cj = [i.getbbox() for i in ims]
        caja = (min(c[0] for c in cj), min(c[1] for c in cj), max(c[2] for c in cj), max(c[3] for c in cj))
        w, h = caja[2] - caja[0], caja[3] - caja[1]
        H = Image.new("RGBA", (w * 7, h * 4))
        for i, im in enumerate(ims):
            H.paste(im.crop(caja), (i % 7 * w, i // 7 * h))
        H.quantize(255, method=Image.Quantize.FASTOCTREE, dither=0).save(sys.argv[-1], optimize=True)
        print(w, h, caja)
    else:
        dibujo().save("/tmp/b/k3.png")
