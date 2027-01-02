"""Yin y Yang: dos carpas de velo que se persiguen hasta formar el símbolo. Una lleva la noche y una perla blanca en la frente;
la otra lleva el día y una perla negra."""
import sys
from math import cos, pi, sin

import numpy as np
from PIL import Image

from escultura import BAYER, Escena, R, lienzo, ruido, suave, trama, uni
from yuma3 import Sitio, bola, camara, curva_larga, pinta, tubo

(NEGRO, PLATA, VELON, VIENTREN, BLANCO, OROB, VELOB, VIENTREB, PERLAB, PERLAN, IRISN, IRISB, TINTA, LECHE, TRIG, AGUA) = range(16)
PAL = {
    NEGRO: (R("030409 080a18 10142c 1c2248 343e70 6478b0 d0e0ff"), 0.95, 0.0),
    PLATA: (R("182044 384878 6c84bc acc0ec e4f0ff ffffff"), 0.95, 0.06),
    VELON: (R("04050f 0a0c24 141a44 24306c 4058a0 8cacec f0f6ff"), 0.92, 0.0),
    VIENTREN: (R("101430 28345c 4c6094 84a0cc c4d8f4 ffffff"), 0.95, 0.02),
    BLANCO: (R("504868 8c8098 c8bcc0 f0e8dc fffaf0 ffffff"), 1.0, 0.14),
    OROB: (R("6c3018 ac6420 e4a034 ffd464 fff2b8 ffffff"), 0.95, 0.10),
    VELOB: (R("8c3c20 cc7830 f4b454 ffdc90 fff4d0 ffffff"), 0.95, 0.12),
    VIENTREB: (R("7c5c60 c09c88 ecd4b0 fff4d8 ffffff"), 0.95, 0.12),
    PERLAB: (R("84a8e0 c0dcff f0faff ffffff"), 0.9, 0.35),
    PERLAN: (R("05060e 0c1024 242c54 7088c0 ffffff"), 0.9, 0.0),
    IRISN: (R("2c6cb4 70c8f4 d8faff ffffff"), 1.0, 0.25),
    IRISB: (R("8c3010 e88820 ffd45c ffffff"), 1.0, 0.25),
    TINTA: (R("050714 0a0f26 121a3c 1e2a58 34487c 6c88bc"), 0.9, 0.0),
    LECHE: (R("b08c64 d0ac78 e8cc98 f4e0b8 fff2d8"), 0.9, 0.20),
    TRIG: (R("7c4418 c88428 f8c84c fff0a8 ffffff"), 0.9, 0.24),
}
FINAS = (VELON, VELOB)
CUERPO = 10.0
_D = np.array([0, .25, .8, 1.6, 2.6, 4.0, 5.4, 7.0, 8.4, 9.4, 10.0])
ancho = lambda d: np.interp(d, _D, [.16, .50, .86, 1.12, 1.30, 1.38, 1.24, .88, .52, .34, .28])
alto = lambda d: np.interp(d, _D, [.14, .42, .80, 1.10, 1.34, 1.46, 1.32, .96, .62, .46, .42])
OLA = 2 * pi / 1.5        # cada coletazo dura segundo y medio


def piel(d, v, yin):
    c, s = np.cos(v), np.sin(v)
    y = alto(d) * np.sign(c) * np.abs(c) ** 0.9 * np.where(c > 0, 1, .92)
    z = ancho(d) * s
    f = np.round(v * 5.2)
    ex = ((d * 2.15 + (f % 2) * .5) % 1) - .5
    ey = v * 5.2 - f
    rho = np.hypot(ex * 1.0 + .16, ey * .96)
    cabeza = d < 2.35 - .30 * np.abs(s)
    vi = c < -.50
    filo = (rho > .50) & ~cabeza & ~vi
    op = np.abs(d - (2.35 - .30 * np.abs(s))) < .07                                # filo de la agalla
    labio = d < .16
    # vetas de oro o plata en la cabeza: dos volutas que bajan de la perla
    g = np.abs(np.abs(z) - (.20 + .55 * np.sin(np.clip((d - .5) / 1.5, 0, 1) * pi))) < .055
    veta = cabeza & g & (c > .1) & (d > .45)
    mat = np.where(vi, VIENTREN if yin else VIENTREB, NEGRO if yin else BLANCO)
    mat = np.where(filo | op | veta | labio, PLATA if yin else OROB, mat)
    n = ruido(d * 1.1 + 5, v * 1.6 + 5, 31)
    est = (ruido(d * 9, v * 12, 17) > .93) & ~filo
    tono = np.where(cabeza, .10 * (n - .5), .38 * (.36 - rho)) + np.where(est & yin, .8, 0)
    tono = np.where(filo, -.26 + .30 * np.clip(c, 0, 1) if yin else -.10, tono)
    tono = np.where(vi, .10 * np.sign(np.sin(d * 13)), tono)
    return np.stack([d, y, z], -1), mat, tono


def velo(P, n, mat, rayos, borde, t):
    """Aleta de velo: P(k, q) da el punto; k a lo ancho, q de la raíz a la punta. Los radios son macizos y la tela se cala."""
    k, q = np.meshgrid(np.linspace(0, 1, n[0]), np.linspace(0, 1, n[1]), indexing="ij")
    s = np.abs(((k * rayos) % 1) - .5) * 2
    p = P(k, q * (1 - .13 * s**2))
    r = s < .20
    tono = -.18 + .62 * q**1.3 + .22 * r + .10 * np.sin(q * 9 - t * OLA + k * 5)
    m = np.where(q > .955, borde, mat)
    alfa = np.where(r | (q > .95), 2, 1.14 - .62 * np.clip((q - .28) / .6, 0, 1))
    return p, m, tono, alfa


def aletas(yin, t, N, fase, corta=1.0):
    """Pecho, vientre, lomo y una cola doble, todas largas; se atrasan y ondean con el coletazo."""
    V, B = (VELON, PLATA) if yin else (VELOB, OROB)
    w = t * OLA + fase
    o = []
    n = lambda a, b: (max(20, int(a * N)), max(20, int(b * N)))
    for g in (-1, 1):
        for d0, L0, an, yy in ((2.35, 5.0 * corta, .9, -.45), (5.6, 3.2 * corta, .55, -.70)):
            def P(k, q, d0=d0, L0=L0, an=an, yy=yy, g=g):
                a = -.05 + 1.30 * k + .55 * q + .10 * np.sin(w - 1.2)
                L = L0 * (.55 + .45 * np.sin(np.clip(k * 1.05 + .18, 0, 1) * pi)) * q
                on = (.30 * np.sin(w - q * 3.4 - k * 2.2) + .16 * np.sin(w * 2 - q * 6 + k * 5)) * q * an * 1.5
                return np.stack([d0 + .8 * k + np.sin(a) * L, yy + .30 * q * (1 - q) + on, g * (float(ancho(d0)) * .86 + np.cos(a) * L)], -1)
            o.append(velo(P, n(L0 * 1.9, L0 * 1.25), V, 15 if d0 < 3 else 10, B, t))
        # dos lóbulos de cola por lado: uno tendido y otro alzado
        for alza, L0, ab in ((-.25, 8.4 * (.5 + .5 * corta), .62 * corta), (1.0, 6.6 * (.5 + .5 * corta), .40 * corta)):
            def P(k, q, alza=alza, L0=L0, ab=ab, g=g):
                a = (.03 + ab * k) * (1 - .25 * q)
                L = L0 * (.50 + .50 * np.sin(np.clip(.12 + k * .80, 0, 1) * pi) ** .8) * q
                la = .55 * np.sin(w - 2.6 - q * 3.0) * q
                on = (.45 * np.sin(w - 1.5 - q * 4.2 - k * 2.6) + .20 * np.sin(w * 2 - q * 7 + k * 6)) * q
                return np.stack([CUERPO - .35 + np.cos(a) * L, alza * (.25 + 1.5 * q**1.1 * (.4 + .6 * k)) + on, g * (.08 + np.sin(a) * L) + la], -1)
            o.append(velo(P, n(L0 * .95, L0 * 1.25), V, 11, B, t))

    def P(k, q):
        d = 2.9 + 4.9 * k
        L = (2.7 - 1.3 * k) * q
        return np.stack([d + L * (.55 + .5 * q), np.interp(d, _D, alto(_D)) * .93 + L * (1 - .25 * q), (.34 * np.sin(w - 1 - q * 3 - k * 4) + .1 * np.sin(w * 2 + k * 9)) * q], -1)
    o.append(velo(P, n(6, 3.6), V, 17, B, t))
    return o


def adornos(yin, t, N, fase):
    w = t * OLA + fase
    M, I, Pe = (PLATA, IRISN, PERLAB) if yin else (OROB, IRISB, PERLAN)
    o = []
    for g in (-1, 1):
        o.append(bola((1.05, .30, g * .84), (.25, .23, .14), N * 1.6, M, -.05))
        o.append(bola((1.03, .31, g * .90), (.175, .165, .12), N * 2, I, .1))
        o.append(bola((1.00, .31, g * .985), (.085, .095, .05), N * 3, PERLAN, -.6))
        o.append(bola((.34, .30, g * .22), (.05, .04, .05), N * 3, PERLAN, -.6))
        for b, (L, y0) in enumerate(((4.6, -.10), (2.9, -.28))):
            pts = [(.30 - .9 * sin(min(1, k * 3) * pi / 2) * (1 - k) ** 1.5 + L * k**1.3, y0 - .3 * sin(k * pi) + .45 * sin(w * .5 * 2 - k * 4 + b) * k, g * (.36 + 1.55 * k**.6 + .3 * sin(w - k * 4 + b) * k)) + (.075 * (1 - k) + .018,) for k in np.linspace(0, 1, 9)]
            o.append(tubo(pts, N, M, .1, 22))
    # la perla de la frente: el punto del color contrario
    y = float(alto(1.62))
    o.append(tubo([(1.62 + .47 * cos(a), y - .02 - .10 * abs(sin(a)) ** 2, .47 * sin(a), .07) for a in np.linspace(0, 2 * pi, 17)], N * 1.4, M, .15, 24, False))
    o.append(bola((1.62, y - .06, 0), (.44, .24, .44), N * 1.8, Pe, .05))
    return o


def pez(e, S, yin, t, fase, det=1.0, esc=1.0, corta=1.0):
    c = S(np.array([3.0, 0.0, 0.0])); c2 = S(np.array([10.0, 0.0, 0.0]))
    k = e.f / max(2.0, e.d - max(c[2], c2[2]) - 1.5)
    n = min(90, k) * esc * 1.6 * det
    d, v = np.meshgrid(np.linspace(0, CUERPO, int(CUERPO * n * 1.15)), np.linspace(-pi, pi, int(8.6 * n)), indexing="ij")
    ids = 1000 if yin else 2000
    P, m, to = piel(d, v, yin)
    e.malla(S(P * esc), m, to, doble=True, id=ids)
    for q, (P, m, to, al) in enumerate(aletas(yin, t, n, fase, corta)):
        e.malla(S(P * esc), m, to, doble=True, alfa=al, id=ids + 1 + q)
    for P, m, to in adornos(yin, t, n * .8, fase):
        e.malla(S(P * esc), m, to, doble=True)


# ------------------------------------------------------------------ el símbolo sobre el agua
RADIO = 6.8


def simbolo(e, ver, gira, crece, t, n):
    """Tinta y leche que dejan al nadar: crece del centro hacia afuera, con el borde deshecho."""
    if crece > 0.01:
        a, r = np.meshgrid(np.linspace(0, 2 * pi, int(RADIO * 2 * pi * n)), np.linspace(0, RADIO, int(RADIO * n)), indexing="ij")
        b = a - gira
        x, z = r * np.cos(b), r * np.sin(b)
        L = RADIO / 2
        ond = .16 * np.sin(r * 2.4 - t * OLA) + .10 * np.sin(a * 9 + r)
        # el lado negro: la mitad z>0, más el lóbulo de un lado y menos el del otro
        yin = np.where(z + ond * (1 - crece) * 3 > 0, True, False)
        yin = np.where(np.hypot(x - L, z) < L, True, yin)
        yin = np.where(np.hypot(x + L, z) < L, False, yin)
        rem = .5 + .5 * np.sin(r * 5.2 - t * OLA + 2.2 * np.sin(a * 2 - gira * 2 + r * .5))
        to = .26 * (rem > .80) - .10 * (rem < .25) + .18 * (ruido(x * .8 + 9, z * .8 + 9, 3) - .5)
        al = np.clip((crece * 1.25 - r / RADIO * (1 + .10 * np.sin(a * 7 + 1))) * 5, 0, 2)
        P = np.stack([r * np.cos(a), -1.5 + 0 * r + .05 * (rem - .5), r * np.sin(a)], -1)
        e.malla(ver(P), np.where(yin, TINTA, LECHE), to, N=np.broadcast_to(ver(np.array([[0, 1.0, 0]]))[0] - ver(np.array([[0, 0.0, 0]]))[0], P.shape), alfa=al, sombra=False, id=10)
        for rr, an in ((RADIO + .10, .10), (RADIO + .32, .045)):
            P = np.stack([(rr + (r / RADIO - .5) * 2 * an) * np.cos(a), -1.48 + 0 * r, (rr + (r / RADIO - .5) * 2 * an) * np.sin(a)], -1)[:, :: max(1, int(RADIO * n / (an * 2 * n * 3 + 4)))]
            e.malla(ver(P), TRIG, .2, N=np.broadcast_to([-.3, .6, .7], P.shape), alfa=np.broadcast_to((np.clip(crece * 1.4 - .4, 0, 1) * 2)[..., None] if np.ndim(crece) else np.array(np.clip(crece * 1.4 - .4, 0, 1) * 2), P.shape[:2]), sombra=False, id=11)


BAGUA = ("111", "110", "101", "100", "000", "001", "010", "011")


def trigramas(e, c, m, ver, luces):
    """Las ocho figuras alrededor del círculo, prendidas una por una. Van detrás de las aletas."""
    oro = R("c88428 f8c84c fff6c8")
    for i, tri in enumerate(BAGUA):
        if luces <= i:
            continue
        a0 = -pi / 2 + i * pi / 4
        nuevo = luces - i < 1
        for j, l in enumerate(tri):
            for u0, u1 in (((-1.0, 1.0),) if l == "1" else ((-1.0, -.24), (.24, 1.0))):
                u, w = np.meshgrid(np.linspace(u0, u1, 60), np.linspace(-.085, .085, 9), indexing="ij")
                rr = RADIO + .62 + j * .42 + w
                P = ver(np.stack([rr * cos(a0) - u * sin(a0), -1.45 + 0 * u, rr * sin(a0) + u * cos(a0)], -1))
                k = e.f / (e.d - P[..., 2])
                x = np.round(e.cx + P[..., 0] * k).astype(int).ravel()
                y = np.round(e.cy - P[..., 1] * k).astype(int).ravel()
                ok = (x >= 0) & (x < e.w) & (y >= 0) & (y < e.h)
                q = (y * e.w + x)[ok]
                q = q[~m[q]]
                c[q] = oro[2 if nuevo else 1]
                LISTO.append(q)
    for q in LISTO:
        m[q] = True
    LISTO.clear()


LISTO = []


# ------------------------------------------------------------------ las tomas
def riel(camino, en, largo=22.0, n=500):
    s = np.r_[0, np.linalg.norm(np.diff(camino, axis=0), axis=1).cumsum()]
    q = en - np.linspace(0, largo, n)
    P = np.stack([np.interp(q, s, camino[:, k]) for k in range(3)], 1)
    a = q < 0
    P[a] = camino[0] + uni(camino[0] - camino[3]) * -q[a][:, None]
    a = q > s[-1]
    P[a] = camino[-1] + uni(camino[-1] - camino[-4]) * (q[a] - s[-1])[:, None]
    return P


def ondea(P, t, fase, am=.42):
    q = np.linspace(0, 22.0, len(P))
    T = uni(np.gradient(P, axis=0))
    S = uni(np.cross(T, [0.02, 1, 0.05]))
    return P + S * (am * np.clip(q / 9, .10, 1.3) * np.sin(q * .55 - t * OLA - fase))[:, None]


def _salto(g):
    """Sale de su lado, cruza por encima del otro, vuelve al agua y sube girando por el centro. g = -1 la noche, 1 el día."""
    p = [(g * 12, -9, -3), (g * 9.6, -4, -3), (g * 6.0, .9, -4.2 + g * 1.3), (0, 3.1 + g * .7, -3.4 + g * 1.9), (-g * 6.0, .3, -4.2 + g * 1.3), (-g * 8.2, -5, -3.4), (-g * 7.4, -10, -5.4), (-g * 5.4, -11.8, -8.2)]
    for i in range(15):
        a = (pi if g < 0 else 0) + i * .34
        p.append((cos(a) * 4.2, -10.5 + i * 1.95, -9.5 + sin(a) * 3.0))
    return curva_larga(p, 1400)


SALTOS = {g: _salto(g) for g in (-1, 1)}
LS = {g: np.linalg.norm(np.diff(SALTOS[g], axis=0), axis=1).sum() for g in (-1, 1)}


def _helice(g):
    """Doble espiral que viene del fondo y pasa a los dos lados de la cámara."""
    z = np.linspace(-34, 26, 1200)
    a = z * .30 + (pi if g < 0 else 0) + .9
    r = np.interp(z, (-34, -8, 6, 12, 26), (4.0, 3.5, 3.1, 4.4, 9.0))
    return np.stack([np.cos(a) * r * 1.15, np.sin(a) * r * .85 - 1.2 + z * .05, z], 1)


HELICE = {g: _helice(g) for g in (-1, 1)}
LH = {g: np.r_[0, np.linalg.norm(np.diff(HELICE[g], axis=0), axis=1).cumsum()] for g in (-1, 1)}
REVELA, BAJA = 3.0, 4.85
DURA, CICLO = 8.1, 6.0
GIRA = -.05


def coma(g, gira, abre, n=500):
    """El cuerpo curvado como una mitad del símbolo: la cabeza en el centro de su lóbulo y la cola por el borde."""
    q = np.linspace(0, 22.0, n)
    u = np.clip(q / 17.0, 0, 1.3)
    r = RADIO * (.47 + .47 * np.clip(u * 1.25, 0, 1) ** .9) * (1 + .45 * abre)
    dr = np.gradient(r, q)
    da = np.sqrt(np.clip(1 - dr**2, .05, 1)) / r
    a = np.r_[0, np.cumsum((da[1:] + da[:-1]) / 2 * np.diff(q))]
    # el ángulo crece hacia adelante: la cola queda atrás; la cabeza un poco metida hacia el centro
    a0 = gira + (0 if g < 0 else pi) + .28
    return np.stack([r * np.cos(a0 - a), np.zeros(n), -r * np.sin(a0 - a)], 1)


def escena(s, det=1.0, **k):
    return dict(s=s, det=det, **k)


def dibujo(s, det=1.0, w=520, h=290, foco=262, cx=260, cy=145, rayas=True):
    sv = lambda a, b: (lambda q: q * q * (3 - 2 * q))(min(1, max(0, (s - a) / (b - a))))
    e = Escena(w, h, foco, 13.0, cx, cy)
    agua = None
    if s < REVELA:
        th = -.14
        for g in (-1, 1):
            en = LS[g] * np.interp(s + (.10 if g > 0 and s < 1.9 else 0), (0, .15, 1.75, 2.1, 3.1), (.10, .14, .60, .70, .96))
            P, up = camara(ondea(riel(SALTOS[g], en), s, g, .25), th, (0, 0, 0))
            arr = up + np.array([0, 0, 1.0])
            if s > 1.9:
                eje = np.array([0, 0, -9.5])
                arr = lambda C, eje=eje: uni((C - eje) * np.array([1, 0, 1]) + np.array([0, .01, .0]))
            pez(e, Sitio(P, arr), g < 0, s, g, det, .92)
        agua = (-2.5, th)
    elif s < BAJA:
        u = (s - REVELA) / 2.2
        for g in (-1, 1):
            z = -7.0 + 31 * u**1.25
            en = np.interp(z, HELICE[g][:, 2], LH[g])
            P = ondea(riel(HELICE[g], en), s, g, .3)
            pez(e, Sitio(P, lambda C: uni(np.array([0, 1.3, 0]) + .55 * uni(C * np.array([1, 1, 0])))), g < 0, s, g, det)
    else:
        v = 2 * pi / CICLO
        r = DURA - s
        gira = .9 + (v * (s - DURA) if r < 0 else -(v * r + 1.05 * r**2))
        k = sv(BAJA, 7.5)
        th = .46 + .98 * k
        mu = (0, .6 * (1 - k) + .25, -6.5 * (1 - k) - 7.6 * k)
        e.cx = cx + 68 * sv(6.3, 7.8)          # deja el lado izquierdo para el nombre
        ver = lambda P: np.stack([P[..., 0], P[..., 1] * cos(th) - P[..., 2] * sin(th), P[..., 1] * sin(th) + P[..., 2] * cos(th)], -1) + np.array(mu)
        for g in (-1, 1):
            P = ondea(coma(g, gira, 1 - sv(BAJA, 7.0)), s - DURA, g, .30)
            P[:, 1] += .35 * np.sin(np.linspace(0, 6, len(P)) - (s - DURA) * OLA)
            pez(e, Sitio(ver(P), np.array([0, cos(th), sin(th)])), g < 0, s - DURA, g, det, 1.0, 1 - .42 * sv(6.0, 7.6))
        simbolo(e, ver, -gira + GIRA, sv(5.6, 7.5), s - DURA, foco / (13 - mu[2]) * 1.5 * det)
    c, m = pinta(e, PAL, FINAS)
    if s > BAJA and rayas:
        trigramas(e, c, m, ver, 9 if s > 8.0 else (s - 6.7) * 7.5)
    if agua:
        y0, th = agua
        yw = e.P[:, 1] * cos(th) + e.P[:, 2] * sin(th)
        m = m & (yw > y0)
        # antes de la revelación van a contraluz: una casi negra y otra casi blanca, en cuatro tonos
        claro = np.isin(e.id, range(2000, 2100)) | ((e.id < 1000) & np.isin(e.mat, (BLANCO, OROB, VELOB, VIENTREB, PERLAN, IRISB)))
        fr, de = e.bordes(.5)
        luz = (c @ np.array([.30, .59, .11])).astype(int)
        oscuro = R("05061a 0c1234 1c2860 4c68b8 c8dcff")[np.digitize(luz, (48, 92, 140, 205))]
        blanca = R("d89448 f4cc88 ffecc4 fffdf4")[np.digitize(luz, (140, 185, 222))]
        c[m] = np.where(claro[:, None], blanca, oscuro)[m]
        c[m & claro & de] = R("d89448")[0]
        c[m & ~claro & de] = R("05061a")[0]
        X = np.mgrid[: e.h, : e.w][1].ravel()
        es = m & (yw < y0 + .26 + .14 * np.sin(X * .9 + s * 9))
        c[es] = R("e4f8ff")[0]
    return lienzo(c, m, w, h)


if __name__ == "__main__":
    dibujo(float(sys.argv[1]) if len(sys.argv) > 1 else 9.0).save("/tmp/b/y3.png")
