"""Zhulong esculpido: el dragón antorcha. Cuando abre los ojos es de día y cuando los cierra es de noche.

Es una vela viva: el cuerpo rojo de cera que chorrea sobre las escamas, el fuego por crin y la mecha en la punta de la cola.
La cara es una máscara de bronce dorado, con los ojos salidos, como las de Sanxingdui. Mira hacia +z.
"""
from math import cos, pi, sin

import numpy as np

from escultura import BAYER, Escena, R, giro, lienzo, ruido, suave, trama, uni
from yuma3 import Sitio, cinta, curva_larga, riel, tubo

(ESCAMA, CERA, VIENTRE, ORO, MASCARA, TINTA, ROJO, OJO, PARPADO, FUEGO, BRASA, LUZ_, MECHA, HUESO, TURQ) = range(15)
PAL = {
    ESCAMA: (R("2c0618 5c0c24 941828 c42c28 ec5434 ff9458"), 0.95, 0.0),
    CERA: (R("3c0618 7c1024 b41c28 dc3428 f85c38 ff9468 ffe4c4"), 0.80, 0.0),
    VIENTRE: (R("5c2430 a05838 dc9c50 f8d48c fff4cc"), 0.95, 0.06),
    ORO: (R("4c1c18 8c4418 cc8024 f4bc44 ffec98 ffffff"), 0.95, 0.0),
    MASCARA: (R("341424 6c3420 a86020 d89430 f8c850 ffec9c fffce0"), 0.96, 0.0),
    TINTA: (R("0c0820 1c1440 343068 5c5c9c"), 0.95, 0.02),
    ROJO: (R("480818 901824 d02c2c f86040 ffac84"), 1.0, 0.08),
    OJO: (R("7c2008 d85c10 ffa820 ffe060 fffcd0 ffffff"), 1.0, 0.0),
    PARPADO: (R("3c1828 783c20 b87424 e8ac3c ffdc78 fff8cc"), 1.0, 0.02),
    FUEGO: (R("b01c1c e84c18 ff8c20 ffc43c fff088 ffffff"), 1.0, 0.0),
    BRASA: (R("640c20 a8181c e03c18 ff7820 ffb43c"), 1.0, 0.0),
    LUZ_: (R("ffb430 ffe468 fffcc0 ffffff"), 1.0, 0.0),
    MECHA: (R("140c18 2c1c28 503038"), 0.9, 0.0),
    HUESO: (R("8c7460 d4c49c fff8dc ffffff"), 0.95, 0.2),
    TURQ: (R("083040 106070 24a0a0 78e0cc e4fff4"), 1.0, 0.1),
}
ARDE = (FUEGO, BRASA, LUZ_, OJO)
LUZ = uni(np.array([-0.45, 0.62, 0.64]))
CONTRA = uni(np.array([0.85, 0.30, -0.45]))
CICLO, TAU, L = 6.0, 2 * pi, 46.0

_D = np.array([0, 1.5, 5, 12, 24, 34, 41, 45, 46.0])
_A = np.array([.62, .70, .86, .98, .94, .72, .44, .20, .12])
radio = lambda d: np.interp(d, _D, _A)


def lengua(pts, an, n, mat, tono, lado):
    """Una lengua de fuego: panza abajo y punta afilada. `lado` es hacia dónde se abre."""
    LL = np.hypot.reduce(np.diff(np.array(pts), axis=0), axis=1).sum()
    a, v = np.meshgrid(np.linspace(0, 1, max(8, int(LL * n * 1.3))), np.linspace(-1, 1, max(5, int(an * 2 * n * 1.5))), indexing="ij")
    c = suave(pts, a)
    w = an * (.55 + 1.5 * a) * np.clip(1 - a, 0, 1) ** .85 * 1.25
    return c + np.array(lado, float) * (v * w)[..., None], mat, tono + .16 * (.5 - np.abs(v)) - .12 * a


def piel(d, v, t):
    c, s = np.cos(v), np.sin(v)
    r = radio(d)
    n = ruido(d * 1.3 + 30, np.sin(v) * 2 + 9, 4)
    # la cera chorrea desde el lomo: gotas de distinto largo
    k = np.floor(d * 1.0 + .25 * np.sign(s))
    az = np.abs(np.sin(k * 12.9 + np.sign(s) * 4.1) * 43758.5) % 1
    f = np.abs(((d * 1.0 + .25 * np.sign(s)) % 1) - .5) * 2
    baja = .62 - .95 * az * np.sqrt(np.clip(1 - f * f, 0, 1))
    cera = c > baja
    filo_c = cera & (c < baja + .13)
    vi = (c < -.50) & ~cera
    r2 = r * (1 + .05 * cera)
    fila = np.round(v * 4.2)
    ex, ey = ((d * 2.5 + (fila % 2) * .5) % 1) - .5, v * 4.2 - fila
    rho = np.hypot(ex * .95 + .14, ey)
    filo = ~vi & ~cera & (rho > .50)
    placa = ((d * 1.7) % 1)
    mat = np.where(cera, CERA, np.where(vi, np.where(placa > .86, ORO, VIENTRE), np.where(filo, ORO, ESCAMA)))
    tono = np.where(cera, .02 + .22 * filo_c + .14 * ((c < baja + .42) & (f < .25)), np.where(vi, .16 * placa - .1, .30 * (.40 - rho)))
    return np.stack([d, r2 * c * 1.04, r2 * s], -1), mat, tono + .05 * (n - .5)


# ------------------------------------------------------------------ la máscara
def ancho_cara(y):
    return np.interp(y, (-1.75, -1.6, -1.2, -.6, .1, .8, 1.3, 1.5), (.10, .50, .98, 1.34, 1.50, 1.46, 1.02, .10))


def relieve(x, y):
    """Altura de la máscara, material y tono en cada punto de la cara."""
    a = np.abs(x)
    z = 1.05 * np.sqrt(np.clip(1 - (a / ancho_cara(y)) ** 2.3, 0, 1))
    g = lambda u, w: np.exp(-(u / w) ** 2)
    m, t = np.full(x.shape, MASCARA), np.zeros(x.shape)
    # frente: rombo de cinabrio y dos espirales
    z = z + .34 * g(a, .17) * np.interp(y, (-.42, -.30, .1, .55, .75), (0, 1, .62, .42, 0)) + .20 * g(a - .20, .11) * g(y + .28, .13)
    ceja = .72 + .30 * np.clip(a - .2, 0, 2) - .24 * np.clip(a - .75, 0, 2) ** 1.5
    dc = (y - ceja) / np.interp(a, (.15, .5, 1.1, 1.45), (.10, .17, .13, .03))
    enc = (np.abs(dc) < 1) & (a > .16) & (a < 1.42)
    z = z + .22 * np.clip(1 - dc**2, 0, 1) * ((a > .1) & (a < 1.45))
    m = np.where(enc, TINTA, m); t = np.where(enc, .12 * np.sign(np.sin(x * 40 + y * 18)), t)
    z = z - .22 * g(a - .72, .44) * g(y - .22, .34)                                  # cuencas
    z = z + .16 * g(a - .80, .32) * g(y + .46, .26)                                  # pómulos
    rb = np.abs(x) * 1.5 + np.abs(y - 1.02)
    m = np.where(rb < .34, ROJO, np.where(rb < .44, TINTA, m)); z = z + .06 * (rb < .34)
    esp = np.hypot(a - .92, y + .50)
    an = np.arctan2(y + .50, a - .92)
    vuelta = (np.abs(((esp * 5.0 - an / TAU) % 1) - .5) < .17) & (esp < .36)
    m = np.where(vuelta, ROJO, m)
    # la sonrisa ancha
    boca = -1.02 + .30 * (a / 1.05) ** 2
    al = .055 * np.sqrt(np.clip(1 - (a / 1.12) ** 2, 0, 1))
    db = y - boca
    dentro, labio = (np.abs(db) < al) & (a < 1.12), (np.abs(db) < al + .065) & (a < 1.17)
    z = z + .09 * labio - .16 * dentro
    m = np.where(dentro, TINTA, np.where(labio, ORO, m))
    return z, m, t


def cara(n, t, abre):
    o = []
    y, u = np.meshgrid(np.linspace(-1.74, 1.49, int(3.3 * n)), np.linspace(-1, 1, int(3.9 * n)), indexing="ij")
    x = ancho_cara(y) * np.sin(u * pi / 2)
    z, m, to = relieve(x, y)
    o.append((np.stack([x, y, z], -1), m, to))
    # el casco de atrás
    a, b = np.meshgrid(np.linspace(0, pi, int(2.4 * n)), np.linspace(0, TAU, int(5 * n)), indexing="ij")
    o.append((np.stack([np.sin(a) * np.cos(b) * 1.42, np.cos(a) * 1.50, -np.abs(np.sin(a) * np.sin(b)) * 1.15 + .05], -1), ESCAMA, 0.0))
    for g in (-1, 1):
        # ojos salidos: un cilindro corto de bronce y el sol adentro
        c = np.array([g * .74, .20, .62])
        o.append(tubo([(*c, .60), (*(c + (g * .03, 0, .20)), .60), (*(c + (g * .04, 0, .34)), .56)], n * 1.3, TINTA, 0.0, 30, False))
        q, w = np.meshgrid(np.linspace(0, pi * .62, int(1.6 * n)), np.linspace(0, TAU, int(4.2 * n)), indexing="ij")
        N = np.stack([np.sin(q) * np.cos(w), np.sin(q) * np.sin(w), np.cos(q)], -1)
        gi = np.array([np.sin(t * TAU / CICLO) * .10, 0, 0])
        px, py = (N[..., 0] - gi[0]) , N[..., 1]
        rr = np.hypot(px, py)
        lim = abre * 1.02
        cer = (N[..., 1] > lim * .94) | (N[..., 1] < -lim * .90)
        raya = (N[..., 1] < lim * .94 + .09) & (N[..., 1] > -lim * .90 - .09)
        pup = (np.abs(px) < .115 * np.sqrt(np.clip(1 - (py / .62) ** 2, 0, 1)))
        anr = np.arctan2(py, px)
        ma = np.where(cer, np.where(raya, TINTA, PARPADO), np.where(pup, TINTA, np.where(rr > .80, TINTA, OJO)))
        to = np.where(cer, .10 * np.sign(np.sin(N[..., 1] * 22)) * (np.abs(N[..., 1]) > .25), .95 - rr * .95 + .12 * np.sin(anr * 18))
        bri = ((px + .30) ** 2 + (py - .32) ** 2 < .016) & ~cer
        to = np.where(pup & ~cer, -1.0, to)
        ma = np.where(bri, LUZ_, ma); to = np.where(bri, 1.0, to)
        o.append((c + np.array([g * .04, 0, .16]) + N * .55 * np.where(cer, 1.05, 1.0)[..., None], ma, to))
        # orejas de bronce, cuadradas, con argolla
        o.append(cinta([(g * 1.32, .10, .10), (g * 1.85, .32, -.02), (g * 2.35, .78, -.20)], .36, n * 1.2, MASCARA, 0.0, (0, 1, .1), .55, False))
        o.append(cinta([(g * 1.42, .12, .16), (g * 1.85, .30, .06), (g * 2.14, .62, -.08)], .17, n * 1.2, ROJO, -.1, (0, 1, .1), .5, False))
        an = np.linspace(0, TAU, 14)
        o.append(tubo([(g * 1.98 + .17 * cos(k), -.16 + .22 * sin(k), .06, .045) for k in an], n * 1.2, TURQ, 0.1, 24, False))
        # cuernos largos, con anillos
        o.append(tubo([(g * .62, 1.15, .15, .20), (g * .98, 1.78, -.05, .18), (g * 1.62, 2.30, -.35, .14), (g * 2.02, 2.92, -.50, .09), (g * 1.92, 3.55, -.40, .015)], n * 1.1, TINTA, lambda a, v: .22 * np.sign(np.sin(a * 42)), 26))
        o.append(tubo([(g * 1.36, 2.10, -.22, .11), (g * 1.90, 2.22, -.15, .08), (g * 2.42, 2.66, -.15, .012)], n * 1.1, TINTA, 0.1, 24))
        # colmillos y bigotes
        o.append(tubo([(g * .78, -.98, .78, .085), (g * .86, -1.28, .86, .06), (g * .82, -1.50, .84, .012)], n * 1.5, HUESO, 0.1, 24))
        pts = []
        for j in range(9):
            k = j / 8
            on = sin(t * TAU / CICLO * 2 - k * 4.4 + g * .5) * k
            pts.append((g * (.34 + 3.3 * k ** .8 + .25 * on), -.58 - 1.0 * sin(k * pi * .8) + 1.25 * k * k + .35 * on, 1.02 - 1.0 * k, .075 * (1 - k) + .018))
        o.append(tubo(pts, n * 1.1, ORO, .05, 22))
    return o


def llamas(n, t):
    """La crin: lenguas de fuego alrededor de la máscara, más largas arriba, y la barba."""
    o = []
    for capa, (m, mat, R1, ls, az) in enumerate(((22, BRASA, 1.25, .36, -.55), (22, FUEGO, .88, .26, -.35), (18, LUZ_, .46, .17, -.15))):
        for j in range(m):
            a = j * TAU / m + capa * .1
            s_, c_ = sin(a), cos(a)
            p = np.array([s_ * 1.36, .02 + c_ * 1.42, az])
            f = sin(t * TAU / CICLO * 5 + j * 2.4 + capa) * .5 + .5
            LL = R1 * (1.05 + .75 * max(0, c_) + .25 * max(0, -c_)) * (.72 + .5 * f)
            d = uni(np.array([s_, c_ + .55, -.35]))
            la = uni(np.cross(d, (0, 0, 1))) * sin(t * TAU / CICLO * 4 - j * 1.7) * .22
            o.append(lengua([p, p + d * LL * .5 + la, p + d * LL * 1.1 + np.array([0, .30 * LL, 0]) - la * 1.2], ls * 1.05, n, mat, .42 + .18 * f, (c_, -s_, 0)))
    return o


def flama(c, h, n, t, f=0.0):
    """Una llama suelta: brasa por fuera y luz por dentro."""
    o = []
    for k, (e, mat, to) in enumerate(((1, BRASA, .7), (.78, FUEGO, .6), (.48, LUZ_, .8))):
        me = [sin(t * TAU / CICLO * 6 + f + i * 1.3) * .07 * i * h for i in range(4)]
        o.append(tubo([(c[0], c[1] - .05 * h, c[2] + k * .06 * h, .10 * h * e), (c[0] + me[1], c[1] + .22 * h * e, c[2] + k * .06 * h, .25 * h * e), (c[0] + me[2], c[1] + .58 * h * e, c[2] + k * .05 * h, .17 * h * e), (c[0] + me[3], c[1] + 1.08 * h * e, c[2], .015)], n, mat, to, 26))
    return o


# ------------------------------------------------------------------ todo junto
def dragon(t, pts, arriba=(0, 1, 0), cab=(0, 0, 0), en=None, abre=1.0, dia=1.0, tam=1.0, w=640, h=290, foco=300, dist=16.0, cx=320, cy=145, det=1.0, agua=None, vela=1.0):
    e = Escena(w, h, foco, dist, cx, cy)
    S = Sitio(pts, np.array(arriba, float) if not callable(arriba) else arriba)
    G = giro(*cab)
    en = S(np.array([-.2, .0, 0.0])) if en is None else np.array(en, float)

    def k_(c):
        q = dist - c[2]
        return 0 if q < 1 else min(120, foco / q)
    for a in np.arange(0.0, L - .01, 1.5):
        c = S(np.array([a + .75, 0, 0]))
        k = k_(c)
        if not k or abs(c[0] * k) > w * .75 or abs(c[1] * k) > h * 1.0:
            continue
        n = k * 1.6 * det
        b = min(L, a + 1.53)
        d, v = np.meshgrid(np.linspace(a, b, int((b - a) * n) + 2), np.linspace(-pi, pi, int(6.4 * n) + 2), indexing="ij")
        P, m, to = piel(d, v, t)
        e.malla(S(P), m, to, 0.0, doble=True, id=100000)
        # la cresta: llamitas en fila por el lomo
        for q in np.arange(a, b, .5):
            if q < 1.2 or q > L - 1.2:
                continue
            r, j = float(radio(q)), int(round(q * 2))
            f = .5 + .5 * sin(t * TAU / CICLO * 5 + j * 1.9)
            H = r * (.62 + .42 * f) * (1 + .3 * (j % 3 == 0))
            for mat, es, to in ((BRASA, 1, .5), (FUEGO, .62, .55)):
                P, m, to = lengua([(q, r * .9, 0), (q + .10, r + H * .5 * es, .05 * sin(j)), (q + .62 * es, r + H * 1.15 * es, .1 * sin(j + t * TAU / CICLO * 4))], .27 * es * r ** .5, n, mat, to, (1, 0, 0))
                e.malla(S(P), m, to, 0.0, doble=True)
    # la punta de la cola es la mecha
    punta = S(np.array([L + .35, 0, 0]))
    k = k_(punta)
    e.focos = []
    if k and vela > 0:
        n = k * 1.8 * det
        P, m, to = tubo([(L - .3, 0, 0, .10), (L + .1, 0, 0, .07), (L + .45, 0, 0, .05)], n, MECHA)
        e.malla(S(P), m, to, 0.0, doble=True)
        for P, m, to in flama(punta, 1.7 * vela, n, t):
            e.malla(P, m, to, 0.0, doble=True, sombra=False)
        e.focos.append((punta + np.array([0, .6, .5]), 1.25 * vela))
    k = k_(en) * tam
    if k:
        n = min(150, k * 1.9) * det
        for l in cara(n, t, abre) + llamas(n * .9, t):
            P, m, to = l
            e.malla(P * tam @ G.T + en, m, to, 0.0, doble=True)
        e.focos.append((en + G @ np.array([0, 1.8, -.6]) * tam, .55 * tam))
        e.focos.append((en + G @ np.array([1.9, -.6, 2.9]) * tam, .62 * (1 - dia)))
        if abre > .1:
            e.focos.append((en + G @ np.array([0, .3, 2.6]) * tam, .6 * abre))
    e.dia = dia
    return e


def pinta(e):
    e.tapa()
    N, P, m = e.N, e.P, e.mat
    ojo = uni(np.array([0, 0, e.d]) - P)
    som = e.sombras(LUZ, 0.09, 0.30)
    dif = np.clip(N @ LUZ, 0, 1) * (0.30 + 0.70 * som)
    fres = 1 - np.clip((N * ojo).sum(1), 0, 1)
    contra = np.clip(N @ CONTRA, 0, 1) * fres**1.5
    bri = np.clip((N * uni(LUZ + ojo)).sum(1), 0, 1) ** 26 * som
    fr, de = e.bordes(0.4)
    dia = 0.10 + 0.60 * dif + 0.17 * (0.5 + 0.5 * N[:, 1]) + 0.45 * contra + .25 * bri * np.isin(m, (CERA, MASCARA, ORO, PARPADO, TINTA))
    # de noche solo alumbra lo que arde
    cal = np.zeros(len(m))
    for c, f in e.focos:
        v = c - P
        r = np.linalg.norm(v, axis=1)
        cal += f * (0.30 + 0.70 * np.clip((N * (v / (r[:, None] + 1e-9))).sum(1), 0, 1)) / (1 + (r / 3.0) ** 2)
    noche = 0.02 + 0.08 * (0.5 + 0.5 * N[:, 1]) + 0.20 * contra + 0.75 * cal
    q = e.dia
    Lz = np.maximum(dia * q + noche * (1 - q), noche * .6) + e.tono * .55
    Lz = Lz + 0.10 * fr * (Lz > .3) - 0.18 * de
    Lz = np.where(np.isin(m, ARDE), e.tono, Lz)
    c = np.zeros((e.w * e.h, 3), np.uint8)
    for k in np.unique(m[m >= 0]):
        pal, g, b = PAL[int(k)]
        z = m == k
        c[z] = trama(pal, np.clip(Lz * g + b, 0, 0.995), e.w, e.h)[z]
    if q < 1:
        # lo que no alcanza la vela se va al azul, en tres pasos con trama
        Y, X = np.mgrid[: e.h, : e.w]
        f = np.clip((1 - q) * (1 - np.clip(cal * 1.6, 0, 1)), 0, 1) * ~np.isin(m, ARDE)
        f = np.clip(np.floor(f * 3 + BAYER[Y % 4, X % 4].ravel() + .5), 0, 3)[:, None] / 3
        c = (c * (1 - f * np.array([.50, .46, .10])) + f * np.array([4, 6, 26])).astype(np.uint8)
    return c, m >= 0


def dibujo(**k):
    agua = k.pop("agua", None)
    e = dragon(**k)
    c, m = pinta(e)
    if agua is not None:
        y = e.P[:, 1]
        m = m & (y > agua)
        Y, X = np.mgrid[: e.h, : e.w]
        es = m & (y < agua + 0.20 + 0.12 * np.sin(X.ravel() * 0.9 + Y.ravel() * 0.5 + k["t"] * 9))
        c[es] = trama(R("3c4c9c 7c94d8 ffd890 ffffff"), 0.35 + 0.8 * (y - agua), e.w, e.h)[es]
    return lienzo(c, m, e.w, e.h)


# ------------------------------------------------------------------ la secuencia
REVELA, VUELO, FINAL, DURA = 3.0, 4.6, 6.2, 7.8
sv = lambda s, a, b: (lambda q: q * q * (3 - 2 * q))(min(1, max(0, (s - a) / (b - a))))


def abiertos(s):
    """Cuánto tiene abiertos los ojos en el segundo s. La misma cuenta está en js/eternosMatcha.js."""
    if s < FINAL:
        return sv(s, 4.0, 4.2) * (1 - sv(s, 5.15, 5.35)) + sv(s, 5.85, 6.05)
    c = (s - DURA) % CICLO
    return 1.0 if s < DURA else 1 - sv(c, 3.3, 3.6) + sv(c, 4.6, 4.9)


# de la nuca a la mecha: una vuelta grande por detrás de la cara, y la vela queda en alto a su lado
POSE = [(0, .2, -1.0), (2.2, 1.4, -2.8), (4.6, 2.7, -4.6), (1.6, 3.9, -6.2), (-3.2, 3.5, -6.0), (-6.0, 1.5, -4.4), (-6.0, -1.5, -2.4), (-3.4, -3.2, -.6), (.6, -3.6, .5), (4.6, -3.1, .8), (7.1, -2.2, .3), (7.6, -.6, .2), (6.5, .5, .9), (5.3, .2, 1.8), (4.9, .9, 2.2)]
L_POSE = np.linalg.norm(np.diff(curva_larga(POSE, 900), axis=0), axis=1).sum()
POSE = [tuple(np.array(p) * (1 + (46.3 / L_POSE - 1) * np.array([.8, .8, 1.3]))) if 0 < i < 12 else p for i, p in enumerate(POSE)]
ACERCA = curva_larga([(3, -13, -70), (-7, -6, -58), (-3, 5, -48), (6, 3, -39), (4, -4.5, -31), (-4.5, -3.5, -23), (-4.0, 3.2, -15), (2.6, 2.6, -7.5), (1.6, -.8, -1), (0, -.2, 5.5), (0, 0, 9)], 1400)
L_ACERCA = np.linalg.norm(np.diff(ACERCA, axis=0), axis=1).sum()


def columna(y, cab):
    """Sale del agua en espiral, con la vela arriba. La cabeza (al principio de la línea) sube al final, por delante."""
    p = [(0, cab, 2.4), (.2, cab - 1.6, 1.4), (.9, cab - 3.6, -.4)]
    for i in range(26):
        a = -.2 - i * .58
        p.append((3.5 * cos(a) * (1 - .018 * i), y - 9.5 + i * .62, -3.2 + 2.4 * sin(a)))
    p.append((p[-1][0] * .6, p[-1][1] + 1.6, p[-1][2]))
    return curva_larga(p, 1000)


def escena(s, det=1.0, **k):
    ab = abiertos(s)
    o = dict(t=s, det=det, abre=ab, dia=ab)
    if s < REVELA:
        sube, cab = sv(s, 0, 2.3), sv(s, 1.7, 2.9)
        o.update(t=s * 1.6, pts=columna(-8.5 + 9.6 * sube, -13.0 + 12.9 * cab), cab=(8 * sin(s * 2), 0, 10 - 10 * cab), tam=1.25, foco=310, dist=17, cy=142, agua=-3.9)
    elif s < VUELO:
        u = (s - REVELA) / (VUELO - REVELA)
        z = sv(s, 3.95, 4.15)
        o.update(pts=curva_larga(POSE, 900), cab=(-9 + 9 * sv(s, 3.1, 4.0), 0, -5 + 5 * z), tam=1.5, foco=800 + 70 * u - 120 * z, cx=320, cy=150 - 12 * (1 - z))
    elif s < FINAL:
        u = (s - VUELO) / (FINAL - VUELO)
        P = riel(ACERCA, L_ACERCA * (.30 + .70 * u ** .85))
        o.update(t=s * 2, pts=P, en=P[0], arriba=(.3, 1, .4), cab=(14 * cos(u * 9) * (1 - u), 0, 10 * sin(u * 9) * (1 - u)), tam=1.35, foco=300, dist=14.5)
    else:
        g = TAU * (s - DURA) / CICLO
        P = curva_larga(POSE, 900)
        q = np.linspace(0, 46, len(P))
        T = uni(np.gradient(P, axis=0)); S = uni(np.cross([0.2, 0, 1], T))
        am = np.clip(q / 9, 0, 1) * np.clip((50 - q) / 14, .25, 1)
        P = P + S * (.30 * am * np.sin(q * .40 - 2 * g))[:, None]
        q = sv(s, FINAL, DURA)
        o.update(pts=P, cab=(-6 + 5 * sin(g), 0, 1.5 * sin(2 * g)), tam=1.5, foco=470 - 103 * q, cx=380 - 20 * (1 - q), cy=152)
        o["en"] = P[0] + np.array([0, .07 * sin(2 * g), 0])
    o.update(k)
    return o
