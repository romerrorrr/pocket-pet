"""Lo que comparten los peces eternos grandes: mallas para aletas y velos, montañas, nubes, templos y cabezas.

Todo se pinta a tamaño real y con trama, sobre la Lamina de eternos.py.
"""
import numpy as np
from math import cos, pi, radians, sin
from PIL import Image, ImageDraw

from eternos import BAYER, TAU, Lamina, R, curva, pluma, ruido  # noqa: F401

NEGRO = "0b0a1c"


def forma(l, pts, color, borde=NEGRO, suave=True):
    """Un contorno cerrado. color(x, y, m) recibe coordenadas de 0 a 1 dentro de su caja."""
    p = np.array(pts, float)
    if suave:
        q = np.array([p[-1], *p, p[0], p[1]])
        t = np.linspace(0, 1, 14, endpoint=False)[:, None]
        p = np.concatenate([0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t**2 + (3 * b - a - 3 * c + d) * t**3) for a, b, c, d in zip(q, q[1:], q[2:], q[3:])])
    p = (p + [l.dx, l.dy]) * l.k
    im = Image.new("1", (l.w, l.h))
    ImageDraw.Draw(im).polygon([tuple(a) for a in p], fill=1)
    m = np.array(im)
    x0, y0 = p.min(0)
    x1, y1 = p.max(0)
    l.pegar(m, color((l.X - x0) / max(1, x1 - x0), (l.Y - y0) / max(1, y1 - y0), m), borde)
    return m


def malla(l, P, color, borde=NEGRO, nu=260, nv=200):
    """Una tela: P(u, v) da el punto y color(U, V) su tono. u va a lo ancho y v de la base a la punta."""
    u, v = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv))
    x, y = P(u, v)
    x, y = np.round((x + l.dx) * l.k).astype(int), np.round((y + l.dy) * l.k).astype(int)
    ok = (x >= 0) & (x < l.w) & (y >= 0) & (y < l.h)
    U, V, M = np.zeros((l.h, l.w)), np.zeros((l.h, l.w)), np.zeros((l.h, l.w), bool)
    U[y[ok], x[ok]], V[y[ok], x[ok]], M[y[ok], x[ok]] = u[ok], v[ok], True
    l.pegar(M, color(U, V), borde)
    return M


def abanico(l, base, tip, pal, t=0, rayos=9, mella=0.16, onda=4, fase=0, filo=None, nervio=None, comba=0.0, borde=NEGRO, dibujo=None):
    """Aleta de velo entre la curva de la base y la de la punta, con radios, mella en la orilla y ondas."""
    B, T = curva([(*p, 0) for p in base], 120), curva([(*p, 0) for p in tip], 120)
    ej = np.linspace(0, 1, 120)

    def P(u, v):
        f = lambda C, j: np.interp(u, ej, C[:, j])
        bx, by, tx, ty = f(B, 0), f(B, 1), f(T, 0), f(T, 1)
        s = np.abs(((u * rayos) % 1) - 0.5) * 2
        v2 = v * (1 - mella * s**2)
        dx, dy = tx - bx, ty - by
        L = np.hypot(dx, dy) + 1e-6
        o = onda * v2**1.5 * np.sin(u * 7 + v2 * 3.4 - t + fase) + comba * np.sin(v2 * pi) * L
        return bx + dx * v2 - dy / L * o, by + dy * v2 + dx / L * o

    def col(U, V):
        s = (U * rayos) % 1
        q = 0.12 + V * 0.72 + 0.13 * np.sin(U * 7 + V * 3.4 - t + fase) - 0.14 * (np.abs(s - 0.5) * 2) ** 2
        c = l.rampa(pal, np.clip(q, 0, 0.99))
        if filo is not None:
            z = V > 0.86
            c[z] = l.rampa(filo, np.clip((V - 0.86) / 0.14, 0, 0.99))[z]
        if nervio:
            c[(np.abs(s - 0.5) < 0.05) & (V < 0.9)] = R(nervio)[0]
        if dibujo:
            dibujo(c, U, V)
        return c
    return malla(l, P, col, borde)


def monte(l, x, base, alto, ancho, pal, sem=1, orla=None, ocre=None, borde=NEGRO, pliegue=None, nieve=None):
    """Un pico de cumbre redonda, pintado como en los rollos azul y verde: pliegues, orla de oro y pie ocre."""
    X, Y = l.X / l.k - l.dx, l.Y / l.k - l.dy
    u = (X - x) / ancho
    perfil = alto * np.clip(1 - np.abs(u) ** 2.1, 0, 1) ** 0.72 * (1 + 0.16 * (ruido(X * 0.16 + sem * 9, X * 0 + sem, sem) - 0.5))
    h = (base - Y) / alto
    m = (np.abs(u) < 1) & (Y > base - perfil) & (Y <= base)
    z = np.clip((base - Y) / np.maximum(perfil, 1), 0, 1)
    pl = np.sin(u * 9 + np.sin(z * 6 + sem) * 1.3 + sem) * 0.5 + 0.5
    q = 0.14 + 0.6 * z - 0.34 * np.clip(u + 0.1, -0.5, 1) + 0.2 * pl
    c = l.rampa(pal, np.clip(q, 0, 0.99))
    if ocre is not None:
        o = z < 0.26 + 0.1 * pl
        c[o] = l.rampa(ocre, np.clip(0.2 + z * 2 - 0.3 * u, 0, 0.99))[o]
    if pliegue:
        c[m & (pl < 0.07) & (z > 0.12) & (z < 0.9)] = R(pliegue)[0]
    if nieve is not None:
        n = h > 0.58 + 0.12 * np.sin(u * 13 + sem) + 0.06 * np.sin(u * 29)
        c[n] = l.rampa(nieve, np.clip(0.95 - 0.7 * np.clip(u + 0.12, 0, 1) * 2, 0, 0.99))[n]
    if orla:
        filo = m & ~np.roll(m, 1, 0)
        c[filo | (np.roll(filo, 1, 0) & (u < 0))] = R(orla)[0]
    l.pegar(m, c, borde)
    return m


def nube(l, x, y, r, n, pal, t=0, borde="5a6a9c", rizo="9fb2da", lado=1):
    """Nube de la suerte: bolas en fila con su rizo adentro y una cola larga."""
    l.tira([(x - lado * r * n * 0.4, y + r * 0.35, r * 0.45), (x - lado * r * n * 0.9, y + r * 0.5, r * 0.3), (x - lado * r * n * 1.5, y + r * 0.35, 0.5)], lambda U, V, D: l.rampa(pal, np.clip(0.7 - V * 0.4, 0, 0.99)), borde)
    for i in sorted(range(n), key=lambda i: abs(i - (n - 1) / 2), reverse=True):
        a = (i - (n - 1) / 2)
        rr = r * (1 - 0.13 * abs(a) ** 1.3)
        cx, cy = x + a * r * 1.05, y - (rr - r * 0.6) * 0.7 + 0.6 * sin(t + i)
        l.disco(cx, cy, rr, lambda A, B, q: l.rampa(pal, np.clip(0.72 - B * 0.42 - A * 0.12, 0, 0.99)), borde)
        for j in range(30):
            g = j / 30 * 1.5 * TAU
            l.punto(cx + cos(g) * rr * (0.62 - g * 0.055), cy + sin(g) * rr * (0.62 - g * 0.055), rizo)


def techo(l, x, y, w, h, pal, borde=NEGRO, filo="ffe08a"):
    """Techo de alero levantado, visto de frente."""
    X, Y = l.X / l.k - l.dx, l.Y / l.k - l.dy
    u = np.abs(X - x) / w
    abajo = y - h * 0.55 * np.clip(u - 0.35, 0, 1) ** 1.6 * 1.9
    arriba = y - h * np.clip(1 - u * 1.55, 0.0, 1) ** 0.8 - 1.4 - h * 0.55 * np.clip(u - 0.35, 0, 1) ** 1.6 * 1.9
    m = (u <= 1) & (Y >= arriba) & (Y <= abajo)
    c = l.rampa(pal, np.clip((abajo - Y) / h * 0.6 + 0.25 - 0.2 * (X > x), 0, 0.99))
    c[m & (np.round(X - x) % 3 == 0)] = pal[0]
    l.pegar(m, c, borde)
    l.c[m & ~np.roll(m, -1, 0)] = R(filo)[0]


def pagoda(l, x, y, pisos, w, h, tejas, muro, luz="ffe08a", remate="ffd257", borde=NEGRO):
    for i in range(pisos):
        ww = w * (1 - 0.15 * i)
        yy = y - i * h
        X, Y = l.X / l.k - l.dx, l.Y / l.k - l.dy
        m = (np.abs(X - x) <= ww * 0.56) & (Y <= yy) & (Y > yy - h * 0.72)
        l.pegar(m, l.rampa(muro, np.clip(0.75 - (X - x) / ww * 0.7, 0, 0.99)), borde)
        for a in (-0.3, 0, 0.3) if ww > 6 else (0,):
            for b in (0.3, 0.45):
                l.punto(x + a * ww, yy - h * b, luz)
        techo(l, x, yy - h * 0.66, ww, h * 0.62, tejas, borde)
    top = y - pisos * h
    for j in range(5):
        l.punto(x, top - j + 1, remate)
    l.punto(x - 1, top - 1, remate); l.punto(x + 1, top - 1, remate)


def pino(l, x, y, h, pal, tronco="5a3420", lado=1, borde="06201c"):
    l.tira([(x, y, 1.1), (x + 2 * lado, y - h * 0.5, 0.9), (x - 1 * lado, y - h, 0.7)], lambda U, V, D: R(tronco)[np.zeros_like(U, int)], borde, 20)
    for a, b, r in ((4 * lado, 0.55, 4), (-3 * lado, 0.78, 3.6), (1, 1.05, 4)):
        X, Y = (l.X / l.k - l.dx - x - a) / r, (l.Y / l.k - l.dy - y + h * b) / (r * 0.5)
        m = X**2 + Y**2 < 1
        l.pegar(m, l.rampa(pal, np.clip(0.55 - Y * 0.4, 0, 0.99)), borde)


def cascada(l, pts, r, t, pal=None, borde="27509c"):
    pal = R("3c7cc8 7ab8ec b8e4fc ffffff ffffff") if pal is None else pal
    l.tira([(*p, r * (1 + 0.25 * i)) for i, p in enumerate(pts)], lambda U, V, D: l.rampa(pal, np.clip(0.62 + 0.34 * np.sin(V * 7 + 1) * np.cos(D * 0.5 - t * 2 + V * 9) - 0.1 * np.abs(V), 0, 0.99)), borde)


def ojo(l, x, y, r, iris, oscuro=NEGRO, raja=True, mira=-1):
    l.disco(x, y, r + 1.2, lambda a, b, q: R(oscuro)[np.zeros_like(q, int)], None)
    l.disco(x, y, r, lambda a, b, q: l.rampa(R(iris), np.clip(q * 0.95, 0, 0.99)), None)
    if raja:
        l.tira([(x + mira * 0.3, y - r * 0.72, 0.6), (x + mira * 0.3, y, r * 0.28), (x + mira * 0.3, y + r * 0.72, 0.6)], lambda U, V, D: R(oscuro)[np.zeros_like(U, int)], None, 12)
    l.punto(x - r * 0.4, y - r * 0.45, "ffffff"); l.punto(x - r * 0.4 + 1, y - r * 0.45, "ffffff")


def chispas(l, lista, t, colores, k=1):
    for i, (x, y) in enumerate(lista):
        g = sin(t + i * 2.1)
        a, b = round((y + l.dy) * l.k), round((x + l.dx) * l.k)
        if g > -0.5 and not l.m[max(0, a - 3) : a + 4, max(0, b - 3) : b + 4].any():
            l.estrella(x, y, colores[i % len(colores)], 2 if g > 0.3 else 1)


def ala(l, hueso, ang, largo, hileras, t=0, n=15, r=5.5, aire=5, hueso_pal=None, lado=1, grueso=3.2, comba=0.2):
    """Ala de plumas en hileras. hueso = puntos del brazo; ang = ángulos (hombro, muñeca, punta) en grados;
    largo = largos en esos mismos tres sitios; hileras = (escala, ancho, rampa, punta, lomo, ocelo), de atrás adelante."""
    b = curva([(*p, 0) for p in hueso], 90)
    for f, (esc, an, pal, pt, lomo, oc) in enumerate(hileras):
        m = max(4, round(n * (1 - 0.06 * f)))
        for i in range(m):
            u = i / (m - 1)
            x, y, _ = b[int((0.03 + 0.97 * u) * 89)]
            g = radians(np.interp(u, (0, 0.55, 1), ang) + 3.5 * sin(t - u * 2.2 - f * 0.4) * aire / 5)
            L = np.interp(u, (0, 0.55, 1), largo) * esc * (1 + 0.04 * sin(i * 2.4))
            pluma(l, (x, y), (x + cos(g) * L, y + sin(g) * L), comba * lado, r * an, pal, pt, oc if i % 2 == 0 else None, lomo)
    if hueso_pal is not None:
        l.tira([(x, y, grueso * (1 - 0.6 * i / 89)) for i, (x, y, _) in enumerate(b)][::8], lambda U, V, D: l.rampa(hueso_pal, np.clip(0.6 - V * lado * 0.35 + 0.12 * np.sin(D * 1.3), 0, 0.99)))


def espejo(l, eje):
    """Copia lo pintado a la izquierda del eje al otro lado, por detrás de lo que ya hay ahí."""
    e = round((eje + l.dx) * l.k)
    for x in range(e + 1, l.w):
        o = 2 * e - x
        if 0 <= o < l.w:
            f = l.m[:, o] & ~l.m[:, x]
            l.c[f, x] = l.c[f, o]
            l.m[f, x] = True
