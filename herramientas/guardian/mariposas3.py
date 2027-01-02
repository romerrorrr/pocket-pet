"""Los Amantes Mariposa, esculpidos: dos mariposas de seda que suben juntas y trenzan las colas hasta el lago. Él lleva la noche
en las alas, con sus estrellas; ella, el amanecer. Cada ala es una hoja con venas, celdas y escamas de verdad, no un dibujo plano.

Cada mariposa tiene su propio sitio: x hacia el ala, y hacia la cabeza, z hacia arriba del lomo.
"""
from math import cos, pi, sin

import numpy as np
from PIL import Image

from barro import Figura
from escultura import BAYER, Escena, R, giro, lienzo, ruido, suave, trama, uni
from fuzhu3 import hilos

TAU, CICLO = 2 * pi, 6.0
LUZ = uni(np.array([-.35, .55, .75]))
CONTRA = uni(np.array([.3, .5, -.8]))
# materiales: cada mariposa usa los suyos, corridos de a diez
ALA, FILO, VENA, LUNA, OJO_A, OJO_B, PIEL, SEDA, SEDA2, ORO = range(10)
NOCHE = {
    ALA: R("0a1040 14246c 1c449c 2070c4 2ca4dc 5cd4e8 a8f4ec f0fff4"), FILO: R("060824 0c1038 181c58 2c3480"), VENA: R("080c34 101c5c 20408c"), LUNA: R("5cb8ec a8ecfc f0ffff ffffff"),
    OJO_A: R("180c48 3c2490 7454d0 b49cf8"), OJO_B: R("f0c860 fff0a8 ffffff"), PIEL: R("101848 24347c 4468b4 8cb4e4 d4ecff ffffff"), SEDA: R("143080 2464b8 48a8e0 98e4f8 ecffff ffffff"),
    SEDA2: R("2c2078 5440b0 8c7ce0 c8bcfc f4f0ff"), ORO: R("a87030 e8b850 ffe89c ffffff"),
}
ALBA = {
    ALA: R("5c0c3c 981c50 d43c60 f46c64 fca070 ffcc88 ffecb4 fffcec"), FILO: R("30082c 500c3c 78184c a42c5c"), VENA: R("580c38 88184c c03c5c"), LUNA: R("ffb060 ffe0a0 fff8dc ffffff"),
    OJO_A: R("78103c c02c50 f4605c ffa070"), OJO_B: R("ffe070 fff8c4 ffffff"), PIEL: R("701840 a83458 e07078 f8b4a0 ffe8d4 ffffff"), SEDA: R("a82058 e04c70 fc8c8c ffc8b0 fff0e0 ffffff"),
    SEDA2: R("b04820 e88438 ffc060 ffe8a0 fffce4"), ORO: R("a87030 e8b850 ffe89c ffffff"),
}
PAL = {**NOCHE, **{k + 10: v for k, v in ALBA.items()}}

# contornos de las alas, desde la raíz; las venas salen de la celda del centro
ADELANTE = np.array([(0, .10), (.34, .62), (.90, 1.24), (1.62, 1.72), (2.30, 1.96), (2.74, 1.94), (2.84, 1.70), (2.60, 1.28), (2.42, .86), (2.22, .44), (1.92, .08), (1.40, -.10), (.70, -.12), (.06, -.08)])
ATRAS = np.array([(0, .10), (.62, .22), (1.26, .18), (1.74, -.10), (1.98, -.54), (1.96, -1.04), (1.74, -1.46), (1.52, -1.86), (1.26, -1.78), (1.08, -1.62), (.78, -1.66), (.52, -1.40), (.28, -.86), (.06, -.30)])


def borde(C, n=400):
    return suave(np.vstack([C, C[:1]]), np.linspace(0, 1, n))


def dentro(B, x, y):
    o = np.zeros(x.shape, bool)
    for (x0, y0), (x1, y1) in zip(B, np.roll(B, -1, 0)):
        c = (y0 > y) != (y1 > y)
        o ^= c & (x < (x1 - x0) * (y - y0) / (y1 - y0 + 1e-12) + x0)
    return o


def lejos(B, x, y):
    d = np.full(x.shape, 9.0)
    for p in B:
        d = np.minimum(d, (x - p[0]) ** 2 + (y - p[1]) ** 2)
    return np.sqrt(d)


def al_tramo(a, b, x, y):
    a, b = np.array(a), np.array(b)
    d = b - a
    t = np.clip(((x - a[0]) * d[0] + (y - a[1]) * d[1]) / (d @ d), 0, 1)
    return np.hypot(x - a[0] - d[0] * t, y - a[1] - d[1] * t), t


TEX = {}


def textura(cual, paso, sol=False):
    """El ala extendida: (x, y, material, tono, distancia al filo). Se calcula una vez por tamaño."""
    paso = round(paso, 4)
    if (cual, paso, sol) in TEX:
        return TEX[cual, paso, sol]
    C = ADELANTE if cual == 0 else ATRAS
    B = borde(C)
    lo, hi = B.min(0) - .02, B.max(0) + .02
    x, y = np.meshgrid(np.arange(lo[0], hi[0], paso), np.arange(lo[1], hi[1], paso), indexing="ij")
    den, d = dentro(B, x, y), lejos(B, x, y)
    celda = np.array((1.28, .88) if cual == 0 else (.92, -.40))
    fin = [(2.05, 1.86), (2.50, 1.94), (2.80, 1.66), (2.56, 1.20), (2.38, .78), (2.16, .38), (1.80, .02), (1.20, -.10)] if cual == 0 else [(1.30, .16), (1.80, -.16), (1.99, -.62), (1.92, -1.14), (1.52, -1.84), (1.04, -1.62), (.66, -1.56), (.34, -1.0)]
    sale = [celda + (np.array(f) - celda) * .16 for f in fin]
    ve, w = np.full(x.shape, 9.0), np.full(x.shape, 9.0)
    for a, b in zip(sale, fin):
        e, t = al_tramo(a, b, x, y)
        ve = np.minimum(ve, e + .010 * t)
    for p in ((0, .06), ):
        for q in (sale[0], sale[-1]):
            ve = np.minimum(ve, al_tramo(p, q, x, y)[0])
    for a, b in zip(sale[:-1], sale[1:]):
        ve = np.minimum(ve, al_tramo(a, b, x, y)[0])
    # en qué celda está cada punto: la del ángulo entre dos venas
    an = np.arctan2(y - celda[1], x - celda[0])
    fa = np.sort([np.arctan2(f[1] - celda[1], f[0] - celda[0]) for f in fin])
    k = np.searchsorted(fa, an)
    g0, g1 = np.concatenate([[fa[-1] - TAU], fa])[k], np.concatenate([fa, [fa[0] + TAU]])[k]
    u = (an - g0) / np.maximum(1e-3, g1 - g0)                 # 0 a 1 de vena a vena
    r = np.hypot(x, y)
    q = np.clip(d / .95, 0, 1)
    m = np.full(x.shape, ALA)
    # el color va de la raíz oscura a un cinturón de luz, y vuelve a apagarse hacia el filo
    t = .10 + .44 * np.exp(-((d - .44) / .20) ** 2) + .10 * np.cos((u - .5) * pi) + .16 * np.clip(r / 2.6, 0, 1)
    t += .10 * (ruido(x * 26, y * 26, 3) - .5) + .07 * np.sin(r * 46 + an * 3)                # escamas, en hileras
    t += .14 * np.exp(-((ve - .05) / .03) ** 2)
    raiz = r + .5 * (ruido(x * 30, y * 30, 8) - .5) + .25 * np.cos((u - .5) * TAU) < .95      # cerca del cuerpo, otro color
    m[raiz] = OJO_A
    t[raiz] = (.10 + .52 * r)[raiz] + .10 * np.sin(r * 46 + an * 3)[raiz]
    orla = d < .23 + .07 * np.cos((u - .5) * TAU)
    m[orla] = FILO
    t[orla] = .30 + .9 * d[orla] + .10 * (ruido(x * 30, y * 30, 5) - .5)[orla]
    # lunas entre vena y vena, y una hilera de puntos más afuera
    lun = (np.hypot((u - .5) * 1.5, (d - .215) / .17) < .42) & ~(np.hypot((u - .5) * 1.5, (d - .262) / .17) < .40)
    pun = np.hypot((u - .5) * 1.1, (d - .095) / .20) < .17
    m[(lun | pun) & (r > .7)] = LUNA
    t[(lun | pun) & (r > .7)] = .45
    m[ve < .018] = VENA
    t[ve < .018] = .45
    # el ojo del ala: una luna (o un sol) dentro de un anillo
    c, z = ((1.94, 1.22), .25) if cual == 0 else ((1.34, -1.02), .30)
    e, a = np.hypot(x - c[0], y - c[1]) / z, np.arctan2(y - c[1], x - c[0])
    for hasta, mat, to in ((1.18, FILO, .2), (1.02, LUNA, .55), (.86, OJO_A, .30), (.58, OJO_B, .55)):
        z_ = e < hasta
        m[z_], t[z_] = mat, to
    z_ = (e < .86) & (e >= .58)
    t[z_] = (.25 + .5 * (e - .5) + .25 * np.sin(a * 12))[z_]
    men = (e < .30) | (e < .52) & (np.cos(a * 8) > .2) if sol else (e < .50) & (np.hypot(x - c[0] - .09, y - c[1] - .05) / z > .40)
    m[(e < .58) & ~men] = OJO_A
    t[(e < .58) & ~men] = .18
    # polvo de estrellas
    es = (ruido(np.round(x / .05), np.round(y / .05), 9) > .965) & (m == ALA) & (d > .2)
    m[es], t[es] = LUNA, .7
    m[d < .018] = FILO
    den &= d > .050 * np.cos((u - .5) * pi) ** 2 * (r > .9)   # festones entre vena y vena
    TEX[cual, paso, sol] = x[den], y[den], m[den], t[den], d[den]
    return TEX[cual, paso, sol]


def ala(e, cual, lado, abre, M, T, t, base, px, fase):
    """abre: ángulo del ala sobre el plano del lomo, en radianes. La punta llega tarde y el filo ondea."""
    x, y, m, to, d = textura(cual, .72 / px, base > 0)
    r = x / 2.8
    an = abre - .34 * r * sin(TAU * t / CICLO * 3 + fase - .9) + (.10 if cual else 0)
    onda = .05 * r * np.sin(y * 3.1 - TAU * t / CICLO * 3 + fase + x * 2)
    raiz = np.array([.10 * lado, .16 if cual == 0 else -.02, .10 - .03 * cual])
    P = np.stack([x * np.cos(an) * lado, y, x * np.sin(an) + onda - .05 * np.sin(pi * np.clip(r, 0, 1)) * 2], -1) + raiz
    # la luz atraviesa el ala: lo de atrás brilla más que lo que da de lado
    dx = np.stack([np.cos(an) * lado, 0 * x, np.sin(an)], -1)
    N = np.cross(dx, np.array([0, 1.0, 0])) * lado
    e.malla((P @ M.T + T)[:, None], (m + base)[:, None], to[:, None], 1.0, N=(N @ M.T)[:, None], doble=True, id=10 + base + cual * 2 + (lado > 0))
    return lambda px_, py_: np.array([px_ * cos(an.mean()) * lado, py_, px_ * sin(an.mean())]) + raiz


def figura_cuerpo(e, M, T, base, t, px):
    f = Figura()
    f.huevo((0, .14, .06), (.155, .26, .15), 0, g=1)
    f.huevo((0, .44, .05), (.115, .105, .105), .05, g=1)
    for k in range(7):
        u = k / 6
        f.huevo((0, -.14 - .155 * k, .04 - .10 * u * u), (.125 - .055 * u, .105, .115 - .045 * u), .025, g=2)
    for s in (-1, 1):
        f.huevo((.085 * s, .475, .075), (.055, .058, .058), .01, g=3)
    v, P, ao, g = f.mira(e, M, T)
    y = P[:, 1]
    m = np.where(g == 3, FILO, np.where((g == 2) & (np.abs(((y + .14) / .155) % 1 - .5) < .14), ORO, PIEL))
    e.mat[v], e.tono[v] = m + base, .06 * (ruido(P[:, 0] * 40, y * 30, 2) - .5) - .15 * (1 - ao)
    e.extra[v], e.id[v] = 0, 9 + base
    rng = np.random.default_rng(3)
    # el cuello de pelusa
    n = int(160 * max(1, px / 60))
    a, b = rng.random(n) * TAU, rng.random(n)
    r0 = np.stack([.14 * np.cos(a), .02 + .38 * b, .06 + .13 * np.sin(a)], -1)
    d = uni(np.stack([np.cos(a), -.9 + 0 * a, np.sin(a)], -1))
    k = np.linspace(0, 1, 7)[None, :, None]
    hilos(e, r0[:, None] + d[:, None] * k * .15, M, T, PIEL + base, -.16 + rng.normal(0, .12, n)[:, None] + .2 * k[..., 0], 1.0)
    # antenas de pluma, que se buscan
    for s in (-1, 1):
        q = np.linspace(0, 1, 40)
        C = np.stack([s * (.05 + .42 * q + .16 * np.sin(q * 3)), .52 + 1.02 * q - .22 * q * q, .10 + .25 * q + .03 * np.sin(q * 3 + t * 3)], -1)
        hilos(e, C[None], M, T, ORO + base, -.25, max(1, px / 60))
        i = np.arange(6, 38, 5 if px < 50 else 2)
        for l in (-1, 1):
            largo = (.085 * np.sin(pi * (i / 40) ** .8))[:, None]
            w = np.linspace(0, 1, 6)[None, :, None]
            dd = uni(np.stack([l * .9 + 0 * i, .55 + 0 * i, 0 * i + .1], -1))
            hilos(e, C[i][:, None] + w * (dd * largo)[:, None], M, T, ORO + base, -.40, 1.0)


def colas(e, puntos, base, t, px, ancho, sem):
    """Una cinta de seda: muchos hilos paralelos que se tuercen juntos. puntos: la línea del centro, en el mundo."""
    rng = np.random.default_rng(sem)
    L = np.linalg.norm(np.diff(puntos, axis=0), axis=1).sum()
    k = np.linspace(0, 1, max(20, int(L * px * 1.3)))
    c = suave(puntos, k)
    tg = uni(np.gradient(c, axis=0))
    lado = uni(np.cross(tg, np.array([.1, .05, 1.0])))
    fondo = np.cross(tg, lado)
    tw = .9 * np.sin(k * 5 - TAU * t / CICLO * 2 + sem)       # se tuerce
    dir_ = lado * np.cos(tw)[:, None] + fondo * np.sin(tw)[:, None]
    w = ancho * (.75 * (1 - k) ** 1.6 + .22 + .75 * np.exp(-((k - .84) / .10) ** 2)) * np.clip((1 - k) / .05, 0, 1) ** .5   # angosta, con una cuchara en la punta
    n = max(5, int(ancho * 2 * px * 1.5))
    v = np.linspace(-1, 1, n)
    C = c[None] + dir_[None] * (v[:, None, None] * w[None, :, None])
    filo = np.abs(v) > .86
    mat = np.where(filo, LUNA, np.where(np.abs(v) < .22, VENA, ALA))[:, None] + base + 0 * k[None].astype(int)
    to = -.42 + .26 * np.cos(tw * 1.5)[None] + .10 * np.sin(v * 5)[:, None] + .16 * k[None] + .12 * np.sin(k * 40 + v[:, None] * 2) ** 8
    hilos(e, C, np.eye(3), 0, mat, to, 1.0, np.clip((1.05 - k) / .22, 0, 1)[None] + 0 * to, id=30 + base + sem)


def amantes(t=0.0, w=640, h=290, foco=560, dist=13.0, cx=320, cy=120, A=None, B=None, trenza=1.0, abre=1.0, giro_=0.0, det=1.0, polvo=1.0):
    """A y B: (x, y, z, yaw, pitch, roll) de cada una. yaw inclina en la pantalla; pitch y roll la sacan del plano."""
    e = Escena(w, h, foco, dist, cx, cy)
    g = TAU * t / CICLO
    px = foco / dist * det
    A = A or (-1.85 + .08 * sin(g), .30 + .12 * sin(g * 2), .8, -20 + 2 * sin(g), 30, -26)
    B = B or (1.85 - .08 * sin(g), .10 + .12 * sin(g * 2 + 1.4), -.8, 20 - 2 * sin(g), 30, 26)
    raices = []
    for base, (x, y, z, ya, pi_, ro), f in ((0, A, 0.0), (10, B, .9)):
        # primero se ladea en la pantalla; después se inclina hacia el que mira
        a, b, c = np.radians([ya, pi_, ro])
        Z = np.array([[cos(a), -sin(a), 0], [sin(a), cos(a), 0], [0, 0, 1]])
        X = np.array([[1, 0, 0], [0, cos(b), -sin(b)], [0, sin(b), cos(b)]])
        Y = np.array([[cos(c), 0, sin(c)], [0, 1, 0], [-sin(c), 0, cos(c)]])
        M, T = Z @ X @ Y, np.array([x, y, z])
        if giro_:
            G = giro(giro_, 0, 0)
            M, T = G @ M, G @ T
        bate = .34 + .50 * sin(g * 3 + f)
        bate = bate * abre + (1 - abre) * 1.42
        for lado in (-1, 1):
            en = ala(e, 1, lado, bate * .86, M, T, t, base, px, f)
            ala(e, 0, lado, bate, M, T, t, base, px, f)
            raices.append((base, lado, M @ (en(1.44, -1.62) + (0, 0, -.05)) + T, M @ (en(.90, -1.50) + (0, 0, -.05)) + T, M))
        figura_cuerpo(e, M, T, base, t, px)
    if trenza > 0:
        # cada ala de atrás suelta dos colas de seda, como la mariposa luna; bajan en ondas y se buscan
        for i, (base, lado, p, q, M) in enumerate(raices):
            for j, (o, an) in enumerate(((p, .17), (q, .10))):
                f = i * 1.9 + j * 1.3
                k = np.linspace(0, 1, 9)
                L = (3.0 - .9 * j - .25 * (i % 2)) * (.35 + .65 * trenza)
                cae = uni(M @ np.array([.10 * lado, -1.0, -.15]) * (1, 1, .3))
                # sale con la dirección del ala y después la jala el lago
                d = cae[None] * (1 - k[:, None]) ** 2 + np.array([0, -1.0, 0]) * (1 - (1 - k[:, None]) ** 2)
                C = o + np.vstack([np.zeros(3), np.cumsum((d[1:] + d[:-1]) / 2, 0)]) * L / 8
                C[:, 0] += -.34 * C[:, 0] * k ** 1.5 + .36 * np.sin(k * 6.0 - g * 2 + f) * k ** .8
                C[:, 2] += .30 * np.cos(k * 6.0 - g * 2 + f) * k
                colas(e, C, base, t, px, an, i * 2 + j)
    if polvo > 0:
        r = np.random.default_rng(21).random((150, 5))
        k = (r[:, 0] + t / CICLO * (1 + (r[:, 4] > .6))) % 1
        lado = np.where(r[:, 1] < .5, -1, 1)
        x = lado * (3.4 * r[:, 1] % 1 * 2.6 + .3) * (1 - .55 * k) + .25 * np.sin(k * 9 + r[:, 3] * 6)
        y = 1.6 - 5.2 * k * (.5 + r[:, 2]) + 1.2 * (r[:, 3] - .5)
        P = np.stack([x, y, (r[:, 4] - .5) * 2], -1)[np.sin(k * pi) * polvo > .3]
        q = r[np.sin(k * pi) * polvo > .3]
        for base, s in ((0, q[:, 1] < .5), (10, q[:, 1] >= .5)):
            for gr in (1, 2):
                z = s & ((q[:, 2] > .78) == (gr == 2))
                if z.any():
                    hilos(e, np.repeat(P[z][:, None], 2, 1) + np.array([[0, 0, 0], [.4 * gr / px, 0, 0]]), np.eye(3), 0, LUNA + base, .1, gr, id=9)
    return e


def pinta(e):
    e.tapa()
    N, P, m = e.N, e.P, e.mat
    ojo = uni(np.array([0, 0, e.d]) - P)
    nl, a = N @ LUZ, e.extra > 0
    fres = 1 - np.clip(np.abs((N * ojo).sum(1)), 0, 1)
    # el ala: seda que se ilumina de frente y tornasola de lado
    brillo = np.exp(-((1 - np.abs((uni(LUZ + ojo) * N).sum(1))) / .035))
    Lala = e.tono + .05 + .24 * (np.abs(nl) - .6) + .30 * brillo + .16 * fres
    L = .16 + .58 * np.clip(nl, 0, 1) + .22 * (.5 + .5 * N[:, 1]) + .45 * np.clip(N @ CONTRA, 0, 1) * fres + e.tono
    L = np.where(a, Lala, L)
    fr, de = e.bordes(.3)
    L = L + .10 * fr * ~a - .20 * de
    c = np.zeros((e.w * e.h, 3), np.uint8)
    for k in np.unique(m[m >= 0]):
        z = m == k
        c[z] = trama(PAL[int(k)], np.clip(L, 0, .995), e.w, e.h)[z]
    return c, m >= 0


def dibujo(**k):
    e = amantes(**k)
    c, m = pinta(e)
    luz = m & (e.id == 9) & np.isin(e.mat, (LUNA, LUNA + 10))
    im = np.asarray(lienzo(c, m & ~luz, e.w, e.h, "140a30")).copy()
    luz = luz.reshape(e.h, e.w) & (im[..., 3] == 0)
    im[luz] = np.concatenate([c.reshape(e.h, e.w, 3)[luz], np.full((luz.sum(), 1), 255, np.uint8)], 1)
    return Image.fromarray(im, "RGBA")


# ------------------------------------------------------------------ la secuencia
ELLA, SUBEN, FINAL, DURA = 1.5, 3.0, 5.0, 6.0


def escena(s, det=1.0, **k):
    sv = lambda a, b: (lambda q: q * q * (3 - 2 * q))(min(1, max(0, (s - a) / (b - a))))
    g = TAU * s / CICLO
    A, B = (-1.85 + .08 * sin(g), .30 + .12 * sin(g * 2), .8, -20 + 2 * sin(g), 30, -26), (1.85 - .08 * sin(g), .10 + .12 * sin(g * 2 + 1.4), -.8, 20 - 2 * sin(g), 30, 26)
    lejos_ = (0, 60, 0, 0, 0, 0)
    o = dict(t=s, det=det)
    if s < SUBEN:
        # primero él y después ella: las alas se abren de cerca, y el ojo mira
        el = s < ELLA
        u = (s - (0 if el else ELLA)) / 1.5
        q = sv(0.15, 1.0) if el else sv(ELLA + .15, ELLA + 1.0)
        l = -1 if el else 1
        yo = (l * .2, 0, 0, l * (26 - 12 * u), 22 + 10 * u, l * 16)
        o.update(t=s * 1.4, foco=1020 - 150 * u, cx=320 + l * 20, cy=150, A=yo if el else lejos_, B=lejos_ if el else yo, abre=q, trenza=0, polvo=0)
    elif s < FINAL:
        # suben del lago dándose vueltas, cada vez más despacio
        u = (s - SUBEN) / (FINAL - SUBEN)
        v = 1 - (1 - u) ** 2.4
        o.update(t=s, foco=336 + 80 * v, cx=320, cy=330 - 197 * v, A=A, B=B, giro_=-900 * (1 - v), trenza=.35 + .65 * v, polvo=u)
    else:
        o.update(t=s, foco=416, cx=320, cy=133, A=A, B=B)
    o.update(k)
    return o
