"""Los trece objetos que se tocan, hechos para cada cuarto de 2027.

Cada función arma una familia de formas (tele, mesita, lámpara…) y recibe los materiales y los detalles del
cuarto. La pantalla, las manecillas, el número del calendario y los pines del mapa los pinta la app.
En todas, r = (sombra, base, luz) y X es el contorno oscuro del cuarto."""

import math

from texturas import Lienzo, caja, letrero, perfil, trama, veta


def nevera(X, r, metal, alto=82, corte=27, redonda=2, pie=None, manija="barra", lado="der", madera=False, detalle=None, w=30):
    """Nevera de una o dos puertas. corte = dónde se parte (0: una sola puerta)."""
    l = Lienzo(w, 82 if alto > 82 else alto)
    h = l.h - 3
    for y in range(h):
        q = max(0, redonda - y) if y < redonda else 0
        l.rect(q, y, w - q * 2, 1, X)
    for y in range(1, h - 1):
        q = max(1, redonda - y + 1) if y <= redonda else 1
        l.rect(q, y, w - q * 2, 1, r[1])
        l.rect(q, y, 2, 1, r[2])
        l.rect(w - q - 3, y, 3, 1, r[0])
    if madera:
        veta(l, 3, 2, w - 7, h - 4, (r[0], r[1], r[1]), True, 7, 0.25)
    l.rect(redonda + 1, 1, w - 2 - redonda * 2, 1, r[2])
    l.rect(1, h - 2, w - 2, 1, r[0])
    x = w - 7 if lado == "der" else 4
    puertas = ((2, corte - 3), (corte + 2, h - corte - 5)) if corte else ((2, h - 5),)
    if corte:
        l.rect(1, corte, w - 2, 1, X)
        l.rect(1, corte + 1, w - 2, 1, r[2])
    for k, (y, a) in enumerate(puertas):
        yy = y + a - 11 if k == 0 and corte else y + 4
        if manija == "barra":
            l.rect(x - 1, yy, 4, 11, X)
            l.rect(x, yy + 1, 2, 9, metal[1])
            l.rect(x, yy + 1, 1, 8, metal[2])
        elif manija == "pomo":
            l.disco(x + 1, yy + 5, 2, X)
            l.rect(x, yy + 4, 2, 2, metal[1])
            l.punto(x, yy + 4, metal[2])
        elif manija == "palanca":
            l.rect(x - 4, yy + 4, 8, 4, X)
            l.rect(x - 3, yy + 5, 6, 2, metal[1])
            l.rect(x - 3, yy + 5, 6, 1, metal[2])
    if pie:
        l.rect(1, h - 5, w - 2, 3, pie)
    for q in (3, w - 7):
        l.rect(q, h - 1, 4, 3, X)
    if detalle:
        detalle(l)
    return l


def tele(X, r, vidrio="3c5a58", mando=None, antena=True, mueble=None, redonda=1, perilla=("8c5a22", "dda544", "fae3a0"), detalle=None, marco=None):
    """Tele de 61x53 con su mueble. La pantalla va siempre en 8,11 y mide 38x24."""
    l = Lienzo(61, 53)
    if antena:
        a = "4a4644" if antena is True else antena
        l.linea([(27, 7), (17, 0)], X, 2)
        l.linea([(33, 7), (43, 0)], X, 2)
        l.linea([(26, 7), (17, 1)], a, 1)
        l.linea([(34, 7), (43, 1)], a, 1)
    for y in range(7, 39):
        q = max(0, redonda - (y - 7), redonda - (38 - y))
        l.rect(3 + q, y, 55 - q * 2, 1, X)
        if 7 < y < 38:
            l.rect(4 + q, y, 53 - q * 2, 1, r[2] if y == 8 else r[0] if y == 37 else r[1])
            l.rect(4 + q, y, 1, 1, r[2])
            l.rect(56 - q, y, 1, 1, r[0])
    m = marco or X
    l.rect(6, 9, 42, 28, m)
    l.rect(7, 10, 40, 26, X)
    l.rect(8, 11, 38, 24, vidrio)
    p = mando or (r[0], r[1], r[2])
    l.rect(49, 10, 7, 26, p[1])
    l.rect(49, 10, 7, 1, p[2])
    for y in (15, 22):
        l.disco(52, y, 2, X)
        l.rect(51, y - 1, 3, 3, perilla[1])
        l.punto(51, y - 1, perilla[2])
        l.punto(53, y + 1, perilla[0])
    for y in (28, 30, 32):
        l.rect(50, y, 5, 1, p[0])
    (mueble or cajones(X, r, perilla[1]))(l)
    if detalle:
        detalle(l)
    return l


def cajones(X, r, metal, n=2, frente=None):
    f = frente or [r] * n

    def pinta(l):
        l.rect(0, 37, 61, 13, X)
        caja(l, 1, 38, 59, 11, r)
        w = 57 // n
        for k in range(n):
            x = 3 + k * w
            l.rect(x, 41, w - 2, 7, X)
            caja(l, x + 1, 42, w - 4, 5, f[k % len(f)])
            l.rect(x + w // 2 - 3, 44, 4, 1, metal)
        for x in (3, 54):
            l.rect(x, 50, 4, 3, X)

    return pinta


def patas(X, r, abre=3):
    """Mesa delgada de patas abiertas, de los sesenta."""

    def pinta(l):
        l.rect(0, 38, 61, 5, X)
        l.rect(1, 39, 59, 2, r[1])
        l.rect(1, 39, 59, 1, r[2])
        l.rect(1, 41, 59, 1, r[0])
        for x, s in ((8, -1), (51, 1)):
            for j in range(10):
                q = x + s * round(j * abre / 9)
                l.rect(q - 1, 43 + j, 4, 1, X)
                l.rect(q, 43 + j, 2, 1, r[1])
                l.punto(q, 43 + j, r[2])

    return pinta


def repisa(X, r, llenar):
    """Mueble abierto; `llenar(l, x, y, w, h)` pinta lo que guarda."""

    def pinta(l):
        l.rect(0, 37, 61, 14, X)
        caja(l, 1, 38, 59, 12, r)
        l.rect(3, 41, 55, 8, X)
        llenar(l, 4, 41, 53, 8)
        l.rect(29, 41, 2, 8, r[1])
        l.rect(29, 41, 1, 8, r[2])
        for x in (3, 54):
            l.rect(x, 50, 4, 3, X)

    return pinta


def cajon_madera(X, r, letras="", tinta="4a2c1e"):
    """Guacal de tablas."""

    def pinta(l):
        l.rect(1, 37, 59, 16, X)
        for y in (38, 43, 48):
            l.rect(2, y, 57, 4, r[1])
            l.rect(2, y, 57, 1, r[2])
            l.rect(2, y + 3, 57, 1, r[0])
        for x in (4, 53):
            l.rect(x, 38, 4, 14, r[1])
            l.rect(x, 38, 1, 14, r[2])
            l.rect(x + 3, 38, 1, 14, r[0])
            l.punto(x + 1, 40, X)
            l.punto(x + 1, 50, X)
        if letras:
            w = len(letras) * 4 - 1
            l.rect(30 - w // 2 - 1, 42, w + 2, 7, r[1])
            letrero(l, 30 - w // 2, 43, letras, tinta)

    return pinta


def mesita(X, r, cosas=None, pata="recta", mantel=None, y=7):
    """Mesa baja de 59x23. `cosas(l)` pinta lo de encima, apoyado en y - 1."""
    l = Lienzo(59, 23)
    l.rect(0, y, 59, 6, X)
    l.rect(1, y + 1, 57, 2, r[1])
    l.rect(1, y + 1, 57, 1, r[2])
    l.rect(1, y + 3, 57, 2, r[0])
    for x, s in ((3, 1), (50, -1)):
        if pata == "recta":
            l.rect(x, y + 5, 6, 23 - y - 5, X)
            l.rect(x + 1, y + 5, 4, 22 - y - 5, r[1])
            l.rect(x + 1, y + 5, 1, 22 - y - 5, r[2])
        elif pata == "abierta":
            for j in range(23 - y - 5):
                q = x + s * 2 - s * (j // 3)
                l.rect(q, y + 5 + j, 5, 1, X)
                if j < 23 - y - 6:
                    l.rect(q + 1, y + 5 + j, 3, 1, r[1])
                    l.punto(q + 1, y + 5 + j, r[2])
        elif pata == "torneada":
            for j in range(23 - y - 5):
                w = (6, 4, 4, 5, 6, 5, 4, 4, 5, 6, 6)[j % 11]
                l.rect(x + 3 - w // 2, y + 5 + j, w, 1, X)
                if j < 23 - y - 6:
                    l.rect(x + 4 - w // 2, y + 5 + j, w - 2, 1, r[1])
                    l.punto(x + 4 - w // 2, y + 5 + j, r[2])
    if pata == "tambor":
        l.rect(8, y + 5, 43, 23 - y - 5, X)
        l.rect(9, y + 5, 41, 22 - y - 5, r[1])
        l.rect(9, y + 5, 3, 22 - y - 5, r[2])
        l.rect(44, y + 5, 6, 22 - y - 5, r[0])
    if mantel:
        l.rect(16, y, 27, 5, X)
        l.rect(17, y, 25, 4, mantel[1])
        l.rect(17, y, 25, 1, mantel[2])
        for x in range(17, 42):
            l.punto(x, y + 4, mantel[0] if x % 3 else X)
            if x % 3 == 1:
                l.punto(x, y + 2, mantel[0])
    if cosas:
        cosas(l)
    return l


def libro(l, x, y, cinta, papel=("d8cdb0", "f6eed8"), X="1a100c"):
    """Libro abierto de 29x5, apoyado en y."""
    l.rect(x, y - 5, 31, 6, X)
    l.rect(x + 1, y - 4, 29, 4, papel[1])
    l.rect(x + 1, y - 1, 29, 1, papel[0])
    l.rect(x + 14, y - 5, 3, 5, cinta)
    for q in (3, 18):
        l.rect(x + q, y - 3, 9, 1, papel[0])


def taza(l, x, y, r, X="1a100c", vapor=None):
    l.rect(x, y - 6, 7, 7, X)
    l.rect(x + 1, y - 5, 5, 5, r[1])
    l.rect(x + 1, y - 5, 1, 5, r[2])
    l.rect(x + 5, y - 4, 1, 4, r[0])
    l.rect(x + 7, y - 5, 2, 1, X)
    l.rect(x + 8, y - 4, 1, 2, X)
    l.rect(x + 7, y - 2, 1, 1, X)


def balde(X, r, tipo="cesta", contenido=None, asa=None, banda=None):
    """Canasta de la ropa, 19x18. contenido = [(x, y, w, h, color)] por encima del borde."""
    l = Lienzo(19, 18)
    for x, y, w, h, c in contenido or ():
        l.rect(x - 1, y - 1, w + 2, h + 1, X)
    for x, y, w, h, c in contenido or ():
        l.rect(x, y, w, h, c)
    if asa:
        l.linea([(2, 7), (4, 2), (9, 0), (14, 2), (16, 7)], X, 1)
    for j in range(11):
        q = j // 4 if tipo in ("cesta", "metal") else 0
        l.rect(q, 7 + j, 19 - q * 2, 1, X)
        if j in (0, 10):
            continue
        w = 17 - q * 2
        for i in range(w):
            u = i / w
            c = r[2] if u < 0.18 else r[0] if u > 0.8 else r[1]
            if tipo == "cesta":
                c = (r[2] if (i // 2 + j // 2) % 2 else r[1]) if 0.1 < u < 0.8 else r[0] if u >= 0.8 else r[2]
                if j % 2 == 0 and i % 4 == 3:
                    c = r[0]
            elif tipo == "guacal":
                c = X if j == 5 else r[2] if j in (1, 6) else r[0] if j in (4, 9) else r[1]
                if i in (0, 1, w - 2, w - 1) and j != 5:
                    c = r[2] if i in (0, w - 2) else r[0]
            l.punto(1 + q + i, 7 + j, c)
        if banda and j in (3, 4, 5):
            l.rect(1 + q, 7 + j, w, 1, banda[1] if j != 3 else banda[2])
    return l


def lampara(X, cable, luz, apagada, forma, y=15, tapa=None, orla=None, bombillo=True, detalle=None):
    """Lámpara de techo de 21x41, prendida y apagada. forma = anchos; luz y apagada = 3 tonos (sombra, base, luz)."""
    pares = []
    for on in (True, False):
        l = Lienzo(21, 41)
        c = luz if on else apagada
        l.rect(9, 0, 3, y - 1, X)
        l.rect(10, 0, 1, y - 1, cable)
        if bombillo:
            h = y + len(forma)
            l.disco(10, h + 1, 3, X)
            l.disco(10, h + 1, 2, "fff3c4" if on else "cfc3a0")
        for j, w in enumerate(forma):
            l.rect(10 - w // 2 - 1, y + j, w + 2, 1, X)
        l.rect(10 - forma[0] // 2, y - 1, forma[0], 1, X)
        l.rect(10 - forma[-1] // 2, y + len(forma), forma[-1], 1, X)
        for j, w in enumerate(forma):
            for i in range(w):
                u = (i + 0.5) / w + (trama(i, j) - 0.5) * 0.1
                l.punto(10 - w // 2 + i, y + j, c[2] if 0.12 < u < 0.42 and w > 3 else c[0] if u > 0.78 else c[1])
        if tapa:
            l.rect(7, y - 3, 7, 3, X)
            l.rect(8, y - 2, 5, 1, tapa[1])
            l.punto(8, y - 2, tapa[2])
        if orla:
            w = forma[-1]
            for i in range(w):
                l.punto(10 - w // 2 + i, y + len(forma) - 1, orla[i % len(orla)])
        if detalle:
            detalle(l, on)
        pares.append(l)
    return pares


def corcho(X, r, papel, lago=("5f8f96", "86b3b4"), estilo="corcho", fondo=("a88a5c", "c09c68", "d2b27e"), clavos=None, detalle=None):
    """Tablero con el mapa del lago. La app pinta los pines sobre el centro."""
    l = Lienzo(63, 53)
    l.rect(0, 0, 63, 53, X)
    caja(l, 1, 1, 61, 51, r)
    l.rect(3, 3, 57, 47, X)
    if estilo == "corcho":
        l.rect(4, 4, 55, 45, fondo[1])
        for y in range(4, 49):
            for x in range(4, 59):
                q = (x * 7 + y * 13 + x * y) % 23
                if q < 2:
                    l.punto(x, y, fondo[0])
                elif q == 9:
                    l.punto(x, y, fondo[2])
    else:
        caja(l, 4, 4, 55, 45, fondo)
    l.rect(8, 8, 47, 37, papel[0])
    l.rect(8, 8, 46, 36, papel[1])
    if estilo in ("mapa", "plano"):
        for x in range(12, 54, 8):
            l.rect(x, 8, 1, 36, papel[0])
        for y in range(12, 44, 8):
            l.rect(8, y, 46, 1, papel[0])
    for j in range(-13, 14):
        for i in range(-12, 13):
            d = (i / 11.5) ** 2 + (j / 12.8) ** 2 + 0.12 * math.sin(i * 0.8) * math.cos(j * 0.5)
            if d <= 1:
                l.punto(24 + i, 26 + j, lago[0] if d > 0.84 else lago[1])
    l.rect(19, 16, 1, 20, papel[1])
    l.linea([(24, 15), (29, 18), (33, 21)], papel[1], 1)
    if estilo != "plano":
        for y in range(13, 42, 6):
            for x in range(40, 52, 5):
                l.rect(x, y, 3, 3, papel[0])
    for x, y in clavos or ():
        l.rect(x - 1, y - 1, 3, 3, X)
        l.punto(x, y, "f0c765")
    if detalle:
        detalle(l)
    return l


def calendario(X, r, papel=("d8cdb0", "f6eed8"), broche=("8c5a22", "dda544", "fae3a0"), tipo="clip", detalle=None):
    l = Lienzo(17, 25)
    if tipo == "clip":
        l.rect(5, 0, 7, 4, X)
        l.rect(6, 1, 5, 2, broche[1])
        l.rect(6, 1, 5, 1, broche[2])
    elif tipo == "cuerda":
        l.linea([(3, 3), (8, 0), (13, 3)], X, 1)
    elif tipo == "anillos":
        for x in (3, 7, 11):
            l.rect(x, 0, 3, 4, X)
            l.punto(x + 1, 1, broche[2])
    l.rect(0, 3, 17, 22, X)
    caja(l, 1, 4, 15, 5, r)
    l.rect(1, 9, 15, 15, papel[1])
    l.rect(14, 9, 2, 15, papel[0])
    l.rect(1, 22, 15, 2, papel[0])
    if tipo == "anillos":
        for x in (4, 8, 12):
            l.rect(x, 4, 1, 1, broche[1])
    if detalle:
        detalle(l)
    return l


def botiquin(X, r, puerta=None, cruz="b9393c", placa="f6eed8", tipo="gabinete", metal="dda544", detalle=None):
    l = Lienzo(26, 22)
    p = puerta or r
    if tipo == "maletin":
        l.rect(8, 0, 10, 4, X)
        l.rect(10, 2, 6, 2, r[1])
        l.rect(10, 2, 6, 1, r[2])
        l.rect(0, 4, 26, 18, X)
        caja(l, 1, 5, 24, 16, r)
        l.rect(1, 9, 24, 1, r[0])
        for x in (5, 19):
            l.rect(x, 8, 2, 3, metal)
    else:
        l.rect(0, 0, 26, 22, X)
        caja(l, 1, 1, 24, 20, r)
        l.rect(3, 3, 20, 16, X)
        caja(l, 4, 4, 18, 14, p)
        if tipo == "doble":
            l.rect(12, 4, 2, 14, X)
        else:
            l.rect(20, 10, 1, 3, metal)
    if tipo != "vacio":
        y = 11 if tipo != "maletin" else 14
        l.disco(12.5, y, 5, X) if tipo == "doble" else l.rect(8, y - 5, 10, 11, X)
        l.disco(12.5, y, 4, placa) if tipo == "doble" else l.rect(9, y - 4, 8, 9, placa)
        l.rect(12, y - 3, 2, 7, cruz)
        l.rect(10, y - 1, 6, 3, cruz) if tipo != "doble" else l.rect(10, y - 1, 6, 2, cruz)
    if detalle:
        detalle(l)
    return l


def camara(X, r, metal, tipo="reflex", lente="4a6a8c"):
    l = Lienzo(19, 15)
    if tipo == "reflex":
        l.rect(6, 0, 7, 4, X)
        l.rect(7, 1, 5, 3, metal[1])
        l.rect(7, 1, 5, 1, metal[2])
    elif tipo == "caja":
        l.linea([(4, 3), (6, 0), (12, 0), (14, 3)], X, 1)
    else:
        l.rect(2, 1, 5, 3, X)
        l.rect(3, 2, 3, 1, metal[2])
        l.rect(12, 1, 4, 3, X)
        l.rect(13, 2, 2, 1, "c9463f")
    l.rect(0, 3, 19, 12, X)
    caja(l, 1, 4, 17, 10, r)
    if tipo != "caja":
        l.rect(1, 4, 17, 2, metal[1])
        l.rect(1, 4, 17, 1, metal[2])
    l.disco(9, 9, 4, X)
    l.disco(9, 9, 3, metal[1])
    l.disco(9, 9, 2, X)
    l.disco(9, 9, 1, lente)
    l.punto(8, 8, "ffffff")
    if tipo == "caja":
        l.rect(14, 5, 3, 3, X)
        l.punto(15, 6, metal[2])
    return l


def reloj(X, r, cara=("e6d8ba", "fffaf0"), marcas="4a2c1e", acento=None, tipo="redondo", detalle=None):
    """Reloj de 21x21 con el centro libre para las manecillas."""
    l = Lienzo(21, 21)

    def dentro(i, j, q):
        if tipo == "cuadrado":
            return max(abs(i), abs(j)) <= q - 1 or (max(abs(i), abs(j)) <= q and min(abs(i), abs(j)) < q - 1)
        if tipo == "octagono":
            return max(abs(i), abs(j)) <= q and abs(i) + abs(j) <= q * 1.42
        if tipo == "flor":
            return math.hypot(i, j) <= q - 0.6 + 0.9 * math.cos(math.atan2(j, i) * 8)
        if tipo == "engrane":
            return math.hypot(i, j) <= q - (0 if math.cos(math.atan2(j, i) * 10) > 0 else 1.6)
        return i * i + j * j <= q * q + 0.3

    for j in range(-10, 11):
        for i in range(-10, 11):
            if dentro(i, j, 10):
                l.punto(10 + i, 10 + j, X)
            if dentro(i, j, 9):
                l.punto(10 + i, 10 + j, r[2] if i + j < -5 else r[0] if i + j > 6 else r[1])
    l.disco(10, 10, 7.6, X)
    l.disco(10, 10, 7, cara[1])
    for j in range(-7, 8):
        for i in range(-7, 8):
            if 38 < i * i + j * j <= 49 and i + j > 2:
                l.punto(10 + i, 10 + j, cara[0])
    for k in range(12):
        a = k * math.pi / 6
        l.punto(round(10 + 6 * math.cos(a)), round(10 + 6 * math.sin(a)), (acento or marcas) if k % 3 == 0 else marcas)
    if detalle:
        detalle(l)
    return l


def tocadiscos(X, r, on, disco="2a2426", sello="c9463f", tipo="plato", luz="7fe08a", metal=("8c5a22", "dda544", "fae3a0")):
    """Música, 31x10: `plato` es un tocadiscos, `radio` una radio de mesa y `caja` una caja de música."""
    l = Lienzo(31, 10)
    if tipo == "plato":
        l.rect(0, 4, 31, 6, X)
        caja(l, 1, 5, 29, 4, r)
        l.rect(2, 1, 19, 4, X)
        l.rect(4, 0, 15, 1, X)
        l.rect(3, 2, 17, 2, disco)
        l.rect(5, 1, 6, 1, "5a5054")
        l.rect(9, 2, 5, 1, sello)
        l.punto(11, 2, "f6eed8")
        l.rect(24, 0, 4, 5, X)
        l.rect(25, 1, 2, 4, metal[1])
        l.rect(19, 2, 6, 1, metal[2])
        l.rect(18, 3, 3, 1, X)
        l.rect(4, 7, 8, 1, r[0])
        l.rect(25, 7, 2, 1, luz if on else X)
    elif tipo == "radio":
        l.rect(8, 0, 15, 2, X)
        l.rect(10, 1, 11, 1, metal[1])
        l.rect(0, 1, 31, 9, X)
        caja(l, 1, 2, 29, 7, r)
        l.rect(3, 3, 11, 5, X)
        for x in range(4, 13, 2):
            l.rect(x, 3, 1, 5, r[2])
        l.rect(16, 3, 9, 3, X)
        l.rect(17, 4, 7, 1, luz if on else "8a8468")
        l.punto(20, 4, "c9463f")
        l.rect(17, 7, 7, 1, r[0])
        l.disco(27, 5, 1, metal[2])
    elif tipo == "caja":
        l.rect(0, 4, 31, 6, X)
        caja(l, 1, 5, 29, 4, r)
        l.rect(3, 1, 22, 4, X)
        l.rect(4, 2, 20, 2, metal[1])
        l.rect(4, 2, 20, 1, metal[2])
        for x in range(5, 23, 2):
            l.punto(x, 2 + x % 3 % 2, metal[0])
        l.rect(27, 0, 3, 2, X)
        l.rect(28, 1, 1, 5, metal[1])
        l.rect(12, 7, 7, 1, luz if on else r[0])
    return l
