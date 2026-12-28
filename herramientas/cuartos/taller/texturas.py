"""Texturas y formas que usan los cuartos de 2027: paredes, zócalos, pisos, tapetes, cortinas y marcos.

Todas aceptan cualquier rectángulo, así la misma pared sirve para el cuarto, el balcón, las visitas y Our Room.
Las rampas van de sombra a luz."""

import math
import random
import sys
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from lib import ASSETS, MOMENTOS, SALIDA, VACIO, Lienzo, color, moteado, tinte, trama, veta  # noqa: F401

MO = MOMENTOS


# ---------------------------------------------------------------- paredes


def pintada(rampa, sem=3):
    return lambda l, x, y, w, h: moteado(l, x, y, w, h, rampa, sem + x)


def papel(rampa, motivo, dx=12, dy=10, sem=3):
    """Papel tapiz: `motivo` es una lista de (x, y, color) que se repite en tresbolillo."""

    def pinta(l, x, y, w, h):
        moteado(l, x, y, w, h, rampa, sem + x)
        for j in range(-1, h // dy + 2):
            for i in range(-1, w // dx + 2):
                cx = x - x % dx + i * dx + (j % 2) * (dx // 2)
                for a, b, c in motivo:
                    if x <= cx + a < x + w and y <= y + j * dy + b < y + h:
                        l.punto(cx + a, y + j * dy + b, c)

    return pinta


def tablas(rampa, ancho=12, junta=None, luz=None, fuerza=0.3):
    """Tablas verticales con su junta."""

    def pinta(l, x, y, w, h):
        veta(l, x, y, w, h, rampa, True, 4, fuerza)
        for q in range(x - x % ancho, x + w, ancho):
            if q >= x:
                l.rect(q, y, 1, h, junta or rampa[0])
            if luz and x <= q + 1 < x + w:
                l.rect(q + 1, y, 1, h, luz)

    return pinta


def duelas_h(rampa, alto=8, junta=None, luz=None, largo=48):
    """Tablas horizontales con las puntas corridas."""

    def pinta(l, x, y, w, h):
        veta(l, x, y, w, h, rampa, False, 4, 0.3)
        for k, q in enumerate(range(y, y + h, alto)):
            l.rect(x, q, w, 1, junta or rampa[0])
            if luz and q + 1 < y + h:
                l.rect(x, q + 1, w, 1, luz)
            for p in range(x - x % largo + (k * 19) % largo, x + w, largo):
                if p >= x:
                    l.rect(p, q, 1, min(alto, y + h - q), junta or rampa[0])

    return pinta


def ladrillos(rampa, junta, aw=12, ah=5, sem=5, sueltos=1.0):
    """Ladrillo a soga. `sueltos` < 1 deja asomar el ladrillo solo a ratos bajo la pintura."""

    def pinta(l, x, y, w, h):
        r = random.Random(sem + x)
        l.rect(x, y, w, h, junta)
        for j in range(h // ah + 1):
            for q in range(x - x % aw - (j % 2) * (aw // 2), x + w, aw):
                t = r.choice((1, 1, 2, 2, 3 if len(rampa) > 3 else 2))
                a, b = max(x, q), min(x + w, q + aw - 1)
                yy, hh = y + j * ah, min(ah - 1, y + h - y - j * ah)
                if b <= a or hh <= 0:
                    continue
                l.rect(a, yy, b - a, hh, rampa[t])
                l.rect(a, yy, b - a, 1, rampa[min(len(rampa) - 1, t + 1)])
                if hh > 2:
                    l.rect(a, yy + hh - 1, b - a, 1, rampa[t - 1])

    return pinta


def piedra(rampa, junta, sem=5, alto=(9, 11, 8, 12), ancho=(13, 22)):
    """Muro de piedra labrada, con piezas de distinto largo. Se repite sin costura cada 48 px."""

    def pinta(l, x, y, w, h):
        l.rect(x, y, w, h, junta)
        yy, j = y, 0
        while yy < y + h:
            hh = alto[j % len(alto)]
            r = random.Random(sem + j % len(alto) * 7)
            cortes, q = [], r.randrange(8)
            while q < 48:
                cortes.append(q)
                q += r.randint(*ancho)
            if 48 - cortes[-1] + cortes[0] < 8:
                cortes.pop()
            for base in range(x // 48 - 1, (x + w) // 48 + 1):
                for k, q in enumerate(cortes):
                    fin = cortes[k + 1] if k + 1 < len(cortes) else 48 + cortes[0]
                    t = 1 + (k * 5 + j * 3) % (len(rampa) - 2)
                    for px in range(base * 48 + q, base * 48 + fin - 1):
                        for py in range(yy, min(yy + hh - 1, y + h)):
                            if not x <= px < x + w:
                                continue
                            esq = (px - base * 48 - q in (0, fin - q - 2)) and (py - yy in (0, hh - 2))
                            if esq:
                                continue
                            c = rampa[t]
                            if py == yy:
                                c = rampa[min(len(rampa) - 1, t + 1)]
                            elif py == yy + hh - 2:
                                c = rampa[t - 1]
                            elif trama(px * 3 + k, py * 5 + j) < 0.1:
                                c = rampa[t - 1]
                            l.punto(px, py, c)
            yy += hh
            j += 1

    return pinta


# ---------------------------------------------------------------- zócalos


def con_moldura(cuerpo, arriba, abajo):
    """Pone la moldura de arriba (de afuera hacia adentro) y el guardaescobas de abajo a un zócalo."""

    def pinta(l, x, y, w, h):
        cuerpo(l, x, y + len(arriba), w, h - len(arriba) - len(abajo))
        for k, c in enumerate(arriba):
            l.rect(x, y + k, w, 1, c)
        for k, c in enumerate(abajo):
            l.rect(x, y + h - len(abajo) + k, w, 1, c)

    return pinta


def azulejos(fondo, junta, motivo, t=10, alterno=None):
    """Azulejo cuadrado. `motivo(i, j)` devuelve el color de un punto o None; `alterno` es otro color de fondo."""

    def pinta(l, x, y, w, h):
        for py in range(y, y + h):
            for px in range(x, x + w):
                i, j = px % t, (py - y) % t
                k = (px // t + (py - y) // t) % 2
                c = junta if i == 0 or j == t - 1 else (motivo(i, j, k) or (alterno if alterno and k else fondo))
                l.punto(px, py, c)

    return pinta


def paneles(rampa, borde, luz, ancho=26):
    """Madera con recuadros."""

    def pinta(l, x, y, w, h):
        veta(l, x, y, w, h, rampa, True, 2, 0.25)
        for q in range(x - x % ancho, x + w, ancho):
            for px, py, pw, ph, c in (
                (q, y, 1, h, borde),
                (q + 4, y + 3, ancho - 7, 1, borde),
                (q + 4, y + 3, 1, h - 6, borde),
                (q + 4, y + h - 4, ancho - 7, 1, luz),
                (q + ancho - 4, y + 3, 1, h - 6, luz),
            ):
                a, b = max(x, px), min(x + w, px + pw)
                l.rect(a, py, b - a, ph, c)

    return pinta


# ---------------------------------------------------------------- pisos


def filas(l, y, h, plano):
    if plano:
        return [(y + k * 7, 7) for k in range(math.ceil(h / 7))]
    out, yy = [], y
    for a in (5, 6, 7, 8, 8, 9, 9, 9):
        if yy < y + h:
            out.append((yy, min(a, y + h - yy)))
        yy += a
    return out


def duela(rampa, junta, luz, largo=62):
    """Piso de tablas. En `plano` se repite sin costura cada 64 px."""

    def pinta(l, x, y, w, h, plano=False):
        for j, (yy, hh) in enumerate(filas(l, y, h, plano)):
            la = 32 if plano else largo + j * 5
            for i in range(-2, w // la + 2):
                q = x + i * la + (j * 13 % 32 if plano else (j * 53) % 70 - 30)
                a, b = max(x, q), min(x + w, q + la)
                if b <= a:
                    continue
                tono = [(0, 1, 2), (0, 1, 1), (0, 2, 2)][(i * 2 + j) % (3 if not plano else 2)]
                veta(l, a, yy, b - a, min(hh, y + h - yy), [rampa[k] for k in tono], False, j * 9 + i % 2, 0.3)
                if q >= x:
                    l.rect(q, yy, 1, min(hh, y + h - yy), junta)
            l.rect(x, yy, w, 1, luz)
            if yy + hh - 1 < y + h:
                l.rect(x, yy + hh - 1, w, 1, junta)

    return pinta


def baldosas(colores, junta, luz=None, t=14, motivo=None, corrido=False):
    """Baldosa cuadrada o de dos colores en ajedrez."""

    def pinta(l, x, y, w, h, plano=False):
        ty = 7 if plano else 0
        yy, j = y, 0
        altos = [ty] * 9 if plano else [6, 7, 9, 10, 11, 12]
        tt = 16 if plano else t
        while yy < y + h:
            hh = altos[min(j, len(altos) - 1)]
            corre = (j % 2) * (tt // 2) if corrido else 0
            for i in range(-1, w // tt + 2):
                q = x - x % tt + i * tt - corre
                c = colores[(i + j) % len(colores)] if not corrido else colores[(i * 3 + j * 5) % len(colores)]
                a, b = max(x, q), min(x + w, q + tt)
                if b <= a:
                    continue
                al = min(hh, y + h - yy)
                l.rect(a, yy, b - a, al, c)
                if luz:
                    l.rect(a, yy, b - a, 1, luz[colores.index(c)])
                if junta:
                    l.rect(a, yy + hh - 1, b - a, 1 if yy + hh <= y + h else 0, junta)
                    if q >= x:
                        l.rect(q, yy, 1, al, junta)
                if motivo:
                    motivo(l, q + tt // 2, yy + hh // 2, (i + j) % 2, x, x + w)
            yy += hh
            j += 1

    return pinta


# ---------------------------------------------------------------- tapetes y cojín


def tapete_franjas(l, franjas, borde, fleco=None, y0=125, y1=152, x0=81, x1=236, abre=12):
    """Trapecio con franjas horizontales. franjas = [(fracción, color)]."""
    for y in range(y0, y1):
        t = (y - y0) / (y1 - y0 - 1)
        a, b = round(x0 - abre * t), round(x1 + abre * t)
        s, c = 0, franjas[-1][1]
        for f, col in franjas:
            s += f
            if t < s:
                c = col
                break
        l.rect(a, y, b - a + 1, 1, c if y0 < y < y1 - 1 else borde)
        l.punto(a, y, borde)
        l.punto(b, y, borde)
    if fleco:
        for x in range(round(x0 - abre), round(x1 + abre), 3):
            l.rect(x, y1, 1, 2, fleco)


def tapete_marco(l, orlas, centro, borde, fleco=None, y0=125, y1=152, x0=81, x1=236, abre=12):
    """Trapecio con orlas concéntricas. orlas = [(grueso, color)], centro = color o función(x, y)."""
    for y in range(y0, y1):
        t = (y - y0) / (y1 - y0 - 1)
        a, b = round(x0 - abre * t), round(x1 + abre * t)
        e = min(y - y0, y1 - 1 - y)
        for x in range(a, b + 1):
            d = min(x - a, b - x)
            if d == 0 or e == 0:
                l.punto(x, y, borde)
                continue
            k, c = min(d / 1.6, e), None
            s = 1
            for g, col in orlas:
                s += g
                if k < s:
                    c = col
                    break
            l.punto(x, y, c or (centro(x, y) if callable(centro) else centro))
    if fleco:
        for x in range(round(x0 - abre), round(x1 + abre), 3):
            l.rect(x, y1, 1, 2, fleco)


def tapete_ovalo(l, anillos, borde, cx=158, cy=139, rx=92, ry=13):
    """Óvalo tejido. anillos = colores de afuera hacia adentro."""
    for y in range(cy - ry, cy + ry + 1):
        for x in range(cx - rx, cx + rx + 1):
            d = math.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / (ry + 0.3)) ** 2)
            if d > 1:
                continue
            k = (1 - d) * ry
            l.punto(x, y, borde if k < 0.8 else anillos[min(len(anillos) - 1, int((k - 0.8) / 2.1))])


def cojin(l, c):
    """El cojín de la mascota: la app espera exactamente esta forma. c = (sombra, base, luz, borde)."""
    B = 196
    s, m, a, borde = c
    l.rect(B - 26, 136, 53, 1, borde)
    for y in range(124, 136):
        ancho = 21 + (y - 124) * 0.5 if y <= 133 else 26 if y == 134 else 25
        i, d = math.floor(B - ancho), math.ceil(B + ancho) if y <= 133 else B + int(ancho)
        for x in range(i, d + 1):
            l.punto(x, y, m if y < 132 else s)
        if y < 133:
            l.punto(i, y, s)
            l.punto(d, y, s)
    l.rect(B - 20, 124, 41, 1, a)
    l.rect(B - 23, 129, 47, 1, a)
    for x in (B - 21, B + 21):
        l.punto(x, 123, borde)
    l.punto(B - 27, 134, borde)
    l.punto(B + 26, 134, borde)
    for x in range(B - 18, B + 19, 6):
        l.punto(x, 127, a)
        l.punto(x + 3, 126, s)


# ---------------------------------------------------------------- ventanas


def forma(w, h, f):
    m = np.zeros((h, w), bool)
    for y in range(h):
        for x in range(w):
            m[y, x] = bool(f(x, y))
    return m


def crece(m):
    p = np.pad(m, 1)
    return p[1:-1, 1:-1] | p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:]


def marco(l, hueco, capas, borde=None):
    """Marco que sigue la forma del hueco, de adentro hacia afuera. capas = [(luz, base, sombra)]."""
    m = hueco.copy()
    H, W = m.shape
    dentro = np.argwhere(hueco)
    cy, cx = dentro.mean(0)
    for k in range(len(capas) + (1 if borde else 0)):
        n = crece(m) if k % 3 else _crece8(m)
        for y, x in np.argwhere(n & ~m):
            if k == len(capas):
                c = borde
            else:
                a, b, s = capas[k]
                u, v = (x - cx) / W * 2, (y - cy) / H * 2
                c = a if v < -abs(u) * 0.35 or u < -abs(v) * 1.6 else s if v > abs(u) * 0.9 else b
            l.punto(x, y, c)
        m = n
    return m


def _crece8(m):
    p = np.pad(m, 1)
    r = np.zeros_like(m)
    H, W = m.shape
    for a in (0, 1, 2):
        for b in (0, 1, 2):
            r |= p[a : a + H, b : b + W]
    return r


def abrir_hueco(l, hueco):
    for y, x in np.argwhere(hueco):
        l.p[int(x), int(y)] = VACIO


def barrote(l, hueco, x, y, w, h, c):
    """Barrote o travesaño que solo se pinta sobre el vidrio."""
    for j in range(y, y + h):
        for i in range(x, x + w):
            if 0 <= j < hueco.shape[0] and 0 <= i < hueco.shape[1] and hueco[j, i]:
                l.punto(i, j, c)


def cortina(l, x, y0, y1, a, rampa, lado, amarre=0.6, minimo=6, cinta=None):
    """Cortina recogida. lado 0 cuelga a la izquierda y se abre a la derecha; 1, al revés."""
    ya = y0 + (y1 - y0) * amarre
    for y in range(y0, y1):
        if y < ya:
            w = a - (a - minimo) * math.sin((y - y0) / (ya - y0) * math.pi / 2) ** 2
        else:
            w = minimo + (a - minimo) * 0.6 * ((y - ya) / (y1 - ya)) ** 0.7
        for i in range(round(w) + 1):
            u = i / max(1, w)
            g = math.sin(u * 9 + lado * 0.6)
            c = rampa[3] if g > 0.55 else rampa[2] if g > -0.25 else rampa[1]
            if u > 0.93 or y == y1 - 1:
                c = rampa[0]
            l.punto(x + i if not lado else x - i, y, c)
    if cinta:
        q = x if not lado else x - minimo - 1
        l.rect(q, round(ya) - 1, minimo + 2, 1, cinta[2])
        l.rect(q, round(ya), minimo + 2, 2, cinta[1])
        l.rect(q, round(ya) + 2, minimo + 2, 1, cinta[0])


# ---------------------------------------------------------------- formas sueltas


def caja(l, x, y, w, h, r, borde=None):
    """Caja con luz arriba e izquierda y sombra abajo y a la derecha. r = (sombra, base, luz)."""
    if borde:
        l.rect(x, y, w, h, borde)
        x, y, w, h = x + 1, y + 1, w - 2, h - 2
    l.rect(x, y, w, h, r[1])
    l.rect(x, y, w, 1, r[2])
    l.rect(x, y, 1, h, r[2])
    l.rect(x + w - 1, y + 1, 1, h - 1, r[0])
    l.rect(x, y + h - 1, w, 1, r[0])


def perfil(l, cx, y, anchos, r, borde=None):
    """Vasija, pantalla o matera por filas. r = (sombra, base, luz)."""
    if borde:
        for j, w in enumerate(anchos):
            l.rect(cx - w // 2 - 1, y + j, w + 2, 1, borde)
        l.rect(cx - anchos[0] // 2, y - 1, anchos[0], 1, borde)
        l.rect(cx - anchos[-1] // 2, y + len(anchos), anchos[-1], 1, borde)
    for j, w in enumerate(anchos):
        x = cx - w // 2
        l.rect(x, y + j, w, 1, r[1])
        l.rect(x, y + j, max(1, w // 4), 1, r[2])
        if w > 2:
            q = max(1, w // 4)
            l.rect(x + w - q, y + j, q, 1, r[0])


def motas(l, x, y, w, h, colores, n, sem=1, tam=(1, 2)):
    r = random.Random(sem)
    for _ in range(n):
        l.rect(x + r.randrange(w - 1), y + r.randrange(h), r.choice(tam), 1, r.choice(colores))


def follaje(l, cx, cy, rx, ry, rampa, sem=1, suelto=0.3, luz=0.0):
    """Mata de hojas con la luz arriba. rampa de sombra a luz, 3 o 4 tonos."""
    q = random.Random(sem)
    n = len(rampa)
    for y in range(-int(ry) - 1, int(ry) + 2):
        for x in range(-int(rx) - 1, int(rx) + 2):
            d = (x / rx) ** 2 + (y / ry) ** 2
            if d <= 1 + q.uniform(-suelto, suelto * 0.5):
                v = (y / ry + 1) / 2 + (trama(cx + x, cy + y) - 0.5) * 0.5 + q.uniform(-0.14, 0.14) + x / rx * 0.12 - luz
                l.punto(cx + x, cy + y, rampa[max(0, min(n - 1, int((1 - v) * n)))])


def mata(l, x, y, tallos, hojas, sem=1):
    """Hojas largas que salen de un punto. tallos = [(dx, dy)]."""
    for k, (a, b) in enumerate(tallos):
        l.linea([(x, y), (x + a * 0.5, y + b * 0.75), (x + a, y + b)], hojas[k % len(hojas)], 1)


def flores(l, puntos, c, centro):
    for x, y in puntos:
        l.estrella(x, y, c, centro)


# Letras de 3x5 para los avisos de los cuartos.
LETRAS = dict(
    A="010101111101101", B="110101110101110", C="011100100100011", D="110101101101110", E="111100110100111",
    F="111100110100100", G="011100101101011", H="101101111101101", I="111010010010111", J="001001001101010",
    K="101101110101101", L="100100100100111", M="101111111101101", N="110101101101101", O="010101101101010",
    P="110101110100100", Q="010101101110011", R="110101110101101", S="011100010001110", T="111010010010010",
    U="101101101101111", V="101101101101010", W="101101111111101", X="101101010101101", Y="101101010010010",
    Z="111001010100111", **{"1": "010110010010111", "2": "110001010100111", " ": "0" * 15},
)


def letrero(l, x, y, texto, c):
    for ch in texto:
        for k, b in enumerate(LETRAS[ch]):
            if b == "1":
                l.punto(x + k % 3, y + k // 3, c)
        x += 4
    return x
