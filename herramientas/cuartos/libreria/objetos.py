"""Dibuja los objetos funcionales. Conservan tamaño y silueta: cambian material, color y detalles.

Varios parten del objeto de Apartment (assets/pieza) y le cambian la madera por la del cuarto.

Uso: python3 objetos.py"""

from paleta import *


def sv(l, n):
    l.guardar(f"pieza/{ID}/{n}.png")


def abrir(n):
    return Lienzo.abrir(ASSETS / "pieza" / n)


def madera(l, box=None, ramp=("n0", "a0", "a1", "a2", "a3", "a4", "a5"), sel=None):
    """pasa los cafés del objeto viejo al caramelo de la librería, respetando su sombreado"""
    for y in range(l.h):
        for x in range(l.w):
            if box and not (box[0] <= x < box[2] and box[1] <= y < box[3]):
                continue
            r, g, b, a = l.p[x, y]
            if not a or (sel and not sel(r, g, b)):
                continue
            v = r * 0.3 + g * 0.59 + b * 0.11
            if v < 26:
                continue
            l.p[x, y] = color(ramp[min(len(ramp) - 1, int((v - 20) / 19))])


def cafe(r, g, b):
    return r > b + 12 and r >= g and not (r > 130 and g < 75)


def nevera_abierta():
    """La nevera por dentro de Cabin, con marco crema y la pared y el piso de la librería a los lados."""
    depto = Lienzo.abrir(ASSETS / "pieza/heladera_adentro.png")
    l = Lienzo.abrir(ASSETS / "pieza/cabana/heladera_adentro.png")
    for y in range(l.h):
        for x in range(l.w):
            if x < 62 or x >= 233:
                v = sum(depto.p[x, y][:3]) / 3
                k = (1.42, 1.74, 1.86) if y < 80 else (2.5, 1.95, 1.6)
                l.p[x, y] = tuple(min(255, int(v * q)) for q in k) + (255,)
                continue
            r, g, b, _ = l.p[x, y]
            if g > r + 20 and g > b:
                l.p[x, y] = tuple(min(255, int(q * g / 112)) for q in (214, 199, 164)) + (255,)
            elif r > g + 25 and r > 150 and b < 150 and 40 < y < 82 and x < 195 and g < 175:
                l.p[x, y] = (185, 121, 69, 255)
    return l


# nevera color crema con imanes
l = Lienzo(30, 82)
l.rect(1, 0, 28, 81, "X")
l.rect(0, 1, 30, 79, "X")
l.rect(1, 1, 28, 78, "c1")
for y, hh in ((1, 26), (28, 50)):
    l.rect(1, y, 28, hh, "c1")
    l.rect(1, y, 28, 1, "c2")
    l.rect(1, y, 3, hh, "c2")
    l.rect(25, y, 4, hh, "c0")
    l.rect(1, y + hh - 1, 28, 1, "c0")
l.rect(1, 27, 28, 1, "X")
l.rect(1, 76, 28, 3, "a0")
l.rect(3, 80, 4, 2, "X")
l.rect(23, 80, 4, 2, "X")
for y, hh in ((13, 10), (32, 15)):
    l.rect(22, y, 3, hh, "a0")
    l.rect(22, y, 2, hh, "m2")
    l.rect(22, y, 1, hh, "m4")
l.rect(6, 5, 9, 2, "b2")
l.rect(6, 5, 9, 1, "b3")
l.rect(6, 38, 11, 13, "c0")
l.rect(6, 37, 11, 13, "fffdf4")
l.rect(8, 40, 7, 1, "n4")
l.rect(8, 42, 6, 1, "n4")
l.rect(8, 44, 7, 1, "n4")
l.punto(11, 37, "b2")
l.punto(12, 37, "b3")
l.rect(5, 55, 7, 8, "c0")
l.rect(5, 54, 7, 8, "t2")
l.rect(6, 55, 5, 4, "m3")
l.rect(6, 59, 5, 2, "t1")
l.punto(8, 54, "m2")
l.rect(15, 56, 3, 1, "m2")
l.rect(14, 57, 5, 2, "m3")
l.rect(16, 59, 1, 2, "m1")
l.rect(7, 16, 3, 1, "b3")
l.rect(6, 17, 5, 2, "b2")
l.punto(8, 19, "n3")
sv(l, "heladera")
l = nevera_abierta()
sv(l, "heladera_adentro")
# tele de madera sobre mueble con libros
l = abrir("tele.png")
for y in range(l.h):
    for x in range(l.w):
        r, g, b, a = l.p[x, y]
        if a and y < 39 and not (8 <= x < 46 and 10 <= y < 36) and y > 7:
            v = (r + g + b) / 3
            if v > 28:
                l.p[x, y] = color("a1" if v < 48 else "a2" if v < 62 else "a3")
madera(l, (0, 38, 61, 53), ("a0", "a1", "a2", "a3", "a4", "a5"), cafe)
l.rect(4, 8, 53, 1, "a4") if l.hay(4, 8) else None
l.rect(48, 11, 7, 25, "c1")
l.rect(48, 11, 7, 1, "c2")
l.rect(54, 12, 1, 24, "c0")
for y in (16, 23):
    l.disco(51, y, 2, "a0")
    l.disco(51, y, 1.1, "m2")
    l.punto(50, y - 1, "m4")
for y in (28, 30, 32):
    l.rect(49, y, 5, 1, "a2")
l.rect(3, 42, 55, 7, "n0")
r = random.Random(5)
x = 4
while x < 56:
    w = min(r.choice([2, 3, 3, 4]), 57 - x)
    hh = r.randint(4, 6)
    c = r.choice(LIB)
    l.rect(x, 48 - hh, w, hh, c[2])
    l.rect(x, 48 - hh, 1, hh, c[3])
    if w > 2:
        l.rect(x + w - 1, 48 - hh, 1, hh, c[1])
    x += w
l.rect(29, 42, 3, 7, "a2")
l.rect(29, 42, 1, 7, "a4")
l.rect(3, 48, 55, 1, "a3")
sv(l, "tele")
# mesita con libro abierto, anteojos y té
l = abrir("mesita.png")
madera(l, (0, 7, 59, 23))
l.rect(40, 0, 19, 7, VACIO)
l.rect(43, 1, 8, 6, "X")
l.rect(44, 2, 6, 5, "b2")
l.rect(44, 2, 1, 5, "b3")
l.rect(44, 2, 6, 1, "n3")
l.rect(51, 2, 2, 1, "X")
l.rect(52, 3, 1, 2, "X")
l.rect(51, 5, 1, 1, "X")
l.rect(42, 7, 11, 1, "c1")
l.rect(3, 6, 4, 1, "X")
l.punto(5, 5, "X") if 0 else None
sv(l, "mesita")
l = abrir("corcho.png")
madera(l, None, ("a0", "a1", "a2", "a3", "a4", "a5"), lambda r, g, b: r > b + 30 and r < 190)
for x, y in ((0, 0), (58, 0), (0, 48), (58, 48)):
    l.rect(x, y, 5, 5, "m1")
    l.rect(x, y, 5, 1, "m3")
    l.rect(x, y, 1, 5, "m2")
    l.punto(x + 2, y + 2, "a0")
sv(l, "corcho")
for n in ("camara", "reloj", "balde", "botiquin", "calendario", "radio", "radio_apagada"):
    l = abrir(n + ".png")
    if n in ("reloj", "radio", "radio_apagada", "botiquin"):
        madera(
            l,
            None,
            ("a0", "a1", "a2", "a3", "a4", "a5") if n != "reloj" else ("m0", "m0", "m1", "m2", "m3"),
            lambda r, g, b: cafe(r, g, b) and r < 150,
        )
    if n == "calendario":
        for y in range(l.h):
            for x in range(l.w):
                r, g, b, a = l.p[x, y]
                if a and r > g + 50:
                    l.p[x, y] = color("t1" if r < 140 else "t2")
        l.rect(7, 5, 3, 1, "m2")
        l.punto(8, 4, "m3")
        l.punto(8, 6, "m1")
    if n == "balde":
        for y in range(l.h):
            for x in range(l.w):
                r, g, b, a = l.p[x, y]
                if a and min(r, g, b) > 185:
                    l.p[x, y] = color("b3" if (r + g + b) > 640 else "b2")
    sv(l, n)
# farol: lámpara de vidrio ámbar tipo biblioteca
for on in (1, 0):
    l = Lienzo(21, 41)
    l.rect(10, 0, 1, 13, "n1")
    l.punto(10, 3, "m1")
    l.punto(10, 8, "m1")
    l.rect(8, 11, 5, 4, "X")
    l.rect(9, 12, 3, 2, "m2")
    l.punto(9, 12, "m4")
    A = ("fff3c4", "ffdf8e", "f0b45a", "c97b33") if on else ("cfc3a0", "b5a272", "94784c", "6e5234")
    for j, w in enumerate((5, 7, 9, 11, 13, 15, 17, 18, 19, 19)):
        x0 = 10 - w // 2
        for i in range(w):
            u = i / (w - 1)
            seg = int(u * 5)
            c = A[1] if 0.15 < u < 0.45 else A[0] if 0.45 <= u < 0.62 else A[2] if u < 0.85 else A[3]
            if j in (0, 9) or (w > 8 and abs(u * 5 - round(u * 5)) < 0.1 and 0 < seg):
                c = "6d3f1c" if on else "4b3320"
            l.punto(x0 + i, 15 + j, c)
    for i in range(19):
        l.punto(1 + i, 25, ["b3", "m3"][i // 2 % 2] if on else ["b1", "m0"][i // 2 % 2])
    l.disco(10, 28, 3, A[0])
    l.punto(12, 29, A[1])
    l.punto(11, 30, A[1])
    l.rect(10, 32, 1, 5, "m1")
    l.rect(9, 36, 3, 2, "m2")
    l.contorno("X")
    sv(l, "farol" if on else "farol_apagado")
