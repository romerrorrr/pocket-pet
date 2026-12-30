"""Cuadros propios para el gesto especial de cada mascota, a mano y a tamaño real; sin arte generativo.

Cada piel toma sus colores y sus manchas de su propia tira p_<id>_<piel>.png, así ninguna pierde su dibujo.
La tira t_<id>_<piel>.png tiene celdas de 48x44, con los pies en la última fila y el centro en x 24.
Los tiempos de cada gesto están en js/gestosMascota.js.
    python3 herramientas/arte/gestos_mascotas.py
"""
from PIL import Image, ImageDraw
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DIR = ROOT / "assets/mascotas"
CW, CH = 48, 44
ANCHO = dict(gato=22, perro=22, serpiente=32, panda=24, dragon=30, alien=24, nutria=28, conejo=26, buho=24, armadillo=30)


class Base:
    """La tira normal de una piel: cuadros y colores por lugar."""

    def __init__(self, id, piel):
        self.id, self.piel, self.w = id, piel, ANCHO[id]
        self.im = Image.open(DIR / f"p_{id}_{piel}.png").convert("RGBA")
        self.h = self.im.height

    def f(self, n):
        return self.im.crop((n * self.w, 0, (n + 1) * self.w, self.h))

    def c(self, n, x, y):
        q = self.im.getpixel((n * self.w + x, y))
        assert q[3] > 99, (self.id, self.piel, n, x, y)
        return q


def celda(im=None, dx=0, dy=0):
    """Pone un dibujo en la celda, centrado y con los pies abajo."""
    c = Image.new("RGBA", (CW, CH))
    if im:
        c.alpha_composite(im, (CW // 2 - im.width // 2 + dx, CH - im.height + dy))
    return c


def dibujo(filas, colores):
    filas = filas.strip("\n").split("\n")
    im = Image.new("RGBA", (max(map(len, filas)), len(filas)))
    for y, fila in enumerate(filas):
        for x, k in enumerate(fila):
            if k not in ". ":
                im.putpixel((x, y), colores[k])
    return im


def espejo(im):
    return im.transpose(Image.Transpose.FLIP_LEFT_RIGHT)


def cabeza_abajo(im):
    return im.transpose(Image.Transpose.FLIP_TOP_BOTTOM)


def sin_filas(im, y0, y1):
    """Dobla las patas: quita las filas y0..y1 y baja lo de arriba."""
    r = Image.new("RGBA", im.size)
    r.paste(im.crop((0, 0, im.width, y0)), (0, y1 - y0 + 1))
    r.paste(im.crop((0, y1 + 1, im.width, im.height)), (0, y1 + 1))
    return r


def ondear(im, fn):
    """Mueve cada columna un número entero de píxeles hacia arriba."""
    lim = max(abs(fn(x)) for x in range(im.width))
    r = Image.new("RGBA", (im.width, im.height + 2 * lim))
    for x in range(im.width):
        r.paste(im.crop((x, 0, x + 1, im.height)), (x, lim - fn(x)))
    return r


def recorta(im):
    return im.crop(im.getbbox())


def borrar(im, x0, y0, x1, y1):
    im.paste((0, 0, 0, 0), (x0, y0, x1 + 1, y1 + 1))


def puntos(im, col, pts):
    for x, y in pts:
        im.putpixel((x, y), col)


# ------------------------------------------------------------------ una función por mascota


def gato(b):
    o, cu, lu, pata, pan = b.c(6, 2, 13), b.c(6, 6, 13), b.c(6, 1, 8), b.c(6, 3, 19), b.c(6, 8, 16)
    cola, raya = b.c(6, 1, 7), b.c(6, 4, 12)
    lado = b.f(6)
    agacha = sin_filas(lado, 17, 19)
    sube = ondear(b.f(7), lambda x: round((x - 9) * 0.75))
    baja = ondear(b.f(6), lambda x: -round((x - 9) * 0.5))
    # Hecho bolita: lomo redondo, cola por delante y las cuatro patas juntas bajo la barbilla.
    t = Image.new("RGBA", (22, 22))
    d = ImageDraw.Draw(t)
    d.ellipse((2, 2, 18, 18), fill=cu, outline=o)
    for x, y in [(6, 4), (9, 3), (4, 7), (12, 3)]:
        d.line([(x, y), (x + 1, y + 3)], fill=raya)
    d.arc((4, 4, 16, 16), 150, 260, fill=lu)
    d.ellipse((7, 10, 15, 17), fill=pan)
    cab = lado.crop((11, 4, 22, 13))
    t.alpha_composite(cab, (11, 6))
    for x, y in [(10, 16), (14, 16)]:
        d.rectangle((x, y, x + 4, y + 3), fill=pata, outline=o)
    d.line([(3, 14), (3, 17), (6, 19), (9, 19)], fill=o, width=3)
    d.line([(3, 14), (3, 17), (6, 19), (8, 19)], fill=cola)
    # Final: sentado, con una patita arriba.
    fin = b.f(3).copy()
    zarpa = dibujo("""
.####
#ppp#
#ppp#
#pp#.
#pp#.
#pp#.
""", {"#": o, "p": pata})
    g = celda(fin)
    g.alpha_composite(zarpa, (CW // 2 - 11 - 2, CH - 12))
    return [celda(agacha), celda(sube, 0, 3), celda(t), celda(baja, 0, 2), g]


def perro(b):
    lengua = b.c(3, 7, 10)
    lado = b.f(6)
    pata = dibujo("""
.##.
#pp#
#pp#
#cc#
#cc#
#cc#
#cc#
""", {"#": b.c(6, 2, 7), "p": b.c(6, 6, 16), "c": b.c(6, 5, 13)})

    def panza(n, dx):
        # Panza arriba: lomo, cabeza y cola apoyados en el piso, patas al aire y lengua afuera.
        f = b.f(n)
        cola = cabeza_abajo(f.crop((1, 7, 8, 14)))
        cab = cabeza_abajo(f.crop((11, 5, 22, 13)))
        cuerpo = f.copy()
        borrar(cuerpo, 0, 0, 21, 11)
        borrar(cuerpo, 0, 12, 2, 13)
        ImageDraw.Draw(cuerpo).line([(4, 12), (16, 12)], fill=b.c(6, 8, 11))
        cuerpo = cabeza_abajo(cuerpo.crop((0, 12, 22, 21)))
        c = Image.new("RGBA", (CW, CH))
        x = CW // 2 - 11 + dx
        c.alpha_composite(cola, (x - 1, CH - cola.height))
        c.alpha_composite(cuerpo, (x, CH - cuerpo.height))
        # Las de atrás y las de adelante patalean por turnos.
        for k, u in enumerate((3, 6, 10, 13)):
            c.alpha_composite(pata, (x + u, CH - 13 - (k + (n == 8)) % 2))
        c.alpha_composite(cab, (x + 13, CH - cab.height))
        puntos(c, lengua, [(x + 22, CH - 7), (x + 23, CH - 7), (x + 23, CH - 6)])
        return c

    echado = celda(b.f(4))
    costado = celda(recorta(ondear(b.f(4), lambda x: 1 if 5 < x < 14 else 0)))
    return [echado, panza(6, 0), panza(8, 0), costado, celda(sin_filas(lado, 18, 19))]


def serpiente(b):
    o, luz, som = b.c(0, 12, 9), b.c(0, 15, 9), b.c(0, 8, 18)

    def baile(camino, n, cab_izq):
        im = Image.new("RGBA", (CW, CH))
        f = b.f(0).copy()
        borrar(f, 0, 0, 31, 10)
        borrar(f, 14, 11, 16, 11)
        cx = CW // 2 - 16
        im.alpha_composite(f, (cx, CH - f.height))
        d = ImageDraw.Draw(im)
        pts = []
        for (x0, y0), (x1, y1) in zip(camino, camino[1:]):
            pasos = max(abs(x1 - x0), abs(y1 - y0))
            pts += [(round(x0 + (x1 - x0) * i / pasos), round(y0 + (y1 - y0) * i / pasos)) for i in range(pasos + 1)]
        for x, y in pts:
            d.rectangle((x - 2, y - 1, x + 3, y + 1), fill=o)
        for i, (x, y) in enumerate(pts):
            # El color sigue las bandas del cuerpo: así la coral también las lleva en el cuello.
            d.rectangle((x - 1, y, x + 2, y), fill=b.c(0, 8 + i % 14, 13))
            d.point((x + (-1 if cab_izq else 2), y), fill=luz)
            if i % 4 == 3:
                d.point((x + (0 if cab_izq else 1), y), fill=som)
        # La cabeza sale de la misma tira: así cada piel conserva su cara.
        cab = b.f(n).crop((14, 1, 27, 7))
        if cab_izq:
            cab = espejo(cab)
        x, y = pts[-1]
        im.alpha_composite(cab, (x - (9 if cab_izq else 3), y - 5))
        return im

    s = CH - 11  # donde sale el cuello del rollo
    izq = [(23, s), (27, s - 4), (25, s - 9), (19, s - 14)]
    med = [(23, s), (21, s - 5), (24, s - 11), (23, s - 17)]
    der = [(23, s), (19, s - 4), (21, s - 9), (27, s - 14)]
    return [baile(izq, 0, True), baile(med, 0, False), baile(der, 0, False), baile(med, 3, False), baile(izq, 3, True), baile(der, 3, False)]


def panda(b):
    o, blanco, negro, luz = b.c(6, 3, 11), b.c(6, 6, 14), b.c(6, 12, 15), b.c(0, 4, 5)
    gris = b.c(6, 3, 20)
    lado = b.f(6)
    agacha = sin_filas(lado, 20, 22)
    # Bolita de la voltereta: lomo claro, patas oscuras recogidas y la cara metida.
    t = Image.new("RGBA", (24, 24))
    d = ImageDraw.Draw(t)
    d.ellipse((1, 1, 21, 21), fill=blanco, outline=o)
    d.arc((3, 3, 19, 19), 90, 170, fill=gris)
    d.polygon([(8, 21), (5, 15), (9, 10), (15, 8), (20, 14), (17, 20)], fill=negro)
    d.ellipse((1, 1, 21, 21), outline=o)
    cab = lado.crop((12, 6, 24, 18))
    t.alpha_composite(cab, (10, 7))
    for x in (8, 14):
        d.rectangle((x, 18, x + 5, 22), fill=negro, outline=o)
        d.line([(x + 2, 20), (x + 3, 20)], fill=b.c(0, 3, 23))
    brazo = dibujo("""
.####.
#nnnn#
#nlnn#
#nnnn#
.#nnn#
..#nnn
...#nn
""", {"#": o, "n": negro, "l": luz})

    def brazos(n, dy):
        c = Image.new("RGBA", (CW, CH))
        f = b.f(n)
        y = CH - f.height + 12 + dy
        c.alpha_composite(brazo, (CW // 2 - 14, y))
        c.alpha_composite(espejo(brazo), (CW // 2 + 7, y))
        c.alpha_composite(f, (CW // 2 - 12, CH - f.height))
        return c

    return [celda(agacha), celda(t), brazos(3, 0), brazos(2, -2)]


def dragon(b):
    from math import sin, pi

    def vuelo(fase):
        im = sin_filas(b.f(6), 23, 24)  # patas recogidas
        return celda(recorta(ondear(im, lambda x: round(2.6 * sin(x / 30 * 2 * pi - fase * pi / 2) * (1 if x < 20 else 0.6)))))

    return [vuelo(k) for k in range(4)]


def alien(b):
    o, piel, som = b.c(0, 2, 11), b.c(0, 10, 8), b.c(0, 7, 21)

    def alza(n, mano, brilla):
        c = celda(b.f(n))
        x0, y0 = CW // 2 - 12, CH - 26
        borrar(c, x0, y0 + 19, x0 + 7, y0 + 22)
        borrar(c, x0 + 16, y0 + 19, x0 + 23, y0 + 22)
        d = ImageDraw.Draw(c)
        d.line([(x0 + 7, y0 + 19), (x0 + 7, y0 + 23)], fill=o)
        d.line([(x0 + 16, y0 + 19), (x0 + 16, y0 + 23)], fill=o)
        # Brazos flacos hacia arriba, por fuera de la cabeza.
        br = dibujo("""
.#.#....
#p#p#...
#ppp#...
.#pp#...
.#pp#...
.#pp#...
.#pp#...
..#pp#..
..#ppp##
...#pppp
....#spp
.....###
""", {"#": o, "p": piel, "s": som})
        c.alpha_composite(br, (x0 - 1, y0 + 11 - 3 * mano))
        c.alpha_composite(espejo(br), (x0 + 17, y0 + 11 - 3 * mano))
        if mano:
            d.rectangle((x0 + 6, y0 + 18, x0 + 7, y0 + 20), fill=piel)
            d.rectangle((x0 + 16, y0 + 18, x0 + 17, y0 + 20), fill=piel)
        if brilla:
            for x in (4, 17):
                d.rectangle((x0 + x, y0 + 1, x0 + x + 2, y0 + 3), fill=(255, 240, 168, 255))
                d.point((x0 + x, y0 + 1), fill=(255, 255, 255, 255))
        return c

    return [alza(0, 0, False), alza(0, 1, True), alza(3, 0, True)]


def nutria(b):
    o, piel, som = b.c(4, 1, 19), b.c(4, 8, 22), b.c(4, 18, 15)

    def boca_arriba(a, z, cola, ojo):
        f = b.f(4).copy()
        d = ImageDraw.Draw(f)
        # Ojos abiertos, mirando las piedras.
        d.rectangle((20, 19, 22, 19), fill=piel)
        if ojo:
            d.rectangle((20, 18, 21, 19), fill=o)
            d.point((20, 18), fill=(255, 255, 255, 255))
        else:
            d.line([(20, 19), (21, 18), (22, 19)], fill=o)
        c = celda(f, -2)
        x0, y0 = CW // 2 - 16, CH - 26
        d = ImageDraw.Draw(c)
        for x, alto in ((x0 + 10, a), (x0 + 15, z)):
            y = y0 + 18 - alto
            d.rectangle((x - 1, y, x + 3, y0 + 18), fill=o)
            d.rectangle((x, y + 1, x + 2, y0 + 18), fill=piel)
            d.rectangle((x, y + 1, x + 2, y + 2), fill=som)
            c.putpixel((x - 1, y), (0, 0, 0, 0))
            c.putpixel((x + 3, y), (0, 0, 0, 0))
        if cola:
            borrar(c, x0, y0 + 16, x0 + 4, y0 + 21)
            d.line([(x0 + 5, y0 + 21), (x0 + 2, y0 + 17), (x0 + 1, y0 + 14)], fill=o, width=5)
            d.line([(x0 + 5, y0 + 21), (x0 + 2, y0 + 17), (x0 + 1, y0 + 14)], fill=som, width=3)
        return c

    return [boca_arriba(7, 4, False, True), boca_arriba(4, 7, False, True), boca_arriba(6, 6, True, False)]


def conejo(b):
    o, piel, oreja, rosa = b.c(6, 12, 9), b.c(6, 13, 9), b.c(6, 14, 14), b.c(0, 7, 14)
    col = {"#": o, "b": oreja, "r": rosa}
    tiesa = dibujo("""
.###......
#bbb##....
#brrbb#...
.#brrbb#..
..#brrbb#.
...#bbbbb#
....#bbbb#
""", col)
    plana = dibujo("""
..#######.
##bbbbbb##
#bbrrrrbbb
#bbbbbbbb#
.#######..
""", col)
    caida = dibujo("""
......##
....##bb
..##bbbb
.#bbrrb#
#bbrrb#.
#bbbb#..
.####...
""", col)

    def perfil(n):
        f = b.f(n).copy()
        q = f.load()
        # Quita la oreja caída y deja la mejilla lisa.
        for y in range(10, 20):
            for x in range(10, 18):
                if q[x, y] == oreja or (b.piel in ("lunar", "moca", "moteado", "nube") and 12 <= x <= 16 and 10 <= y <= 18):
                    q[x, y] = piel
        return f

    def salto(inc, orejas, dx, dy, n):
        f = perfil(n)
        r = Image.new("RGBA", (26, 42))
        r.alpha_composite(f, (0, 16))
        r2 = ondear(r, lambda x: round((x - 12) * inc))
        lim = (r2.height - 42) // 2
        top = lim + 16 + 8 - round((13 - 12) * inc)
        lienzo = Image.new("RGBA", (CW, r2.height))
        lienzo.alpha_composite(r2, (11, 0))
        for k in (0, 1):
            lienzo.alpha_composite(orejas, (11 + dx + 4 * k, top + dy - k))
        return celda(recorta(lienzo))

    # Media vuelta de frente, con las orejas abiertas como hélice.
    def frente(n, alza):
        f = b.f(n).copy()
        borrar(f, 0, 4, 5, 16)
        borrar(f, 20, 4, 25, 16)
        d = ImageDraw.Draw(f)
        borrar(f, 0, 4, 25, 4)
        borrar(f, 6, 5, 19, 5)
        d.line([(8, 5), (17, 5)], fill=o)
        d.line([(6, 7), (7, 6)], fill=o)
        d.line([(19, 7), (18, 6)], fill=o)
        d.line([(6, 7), (6, 14)], fill=o)
        d.line([(19, 7), (19, 14)], fill=o)
        c = Image.new("RGBA", (CW, CH))
        y = CH - 26 + 6
        c.alpha_composite(plana, (CW // 2 - 13 - 3, y - alza))
        c.alpha_composite(espejo(plana), (CW // 2 + 6, y + alza))
        c.alpha_composite(f, (CW // 2 - 13, CH - 26))
        return c

    agacha = celda(sin_filas(b.f(6), 21, 22))
    return [agacha, salto(0.45, caida, 4, 1, 7), frente(3, 2), frente(3, -2), salto(-0.35, tiesa, 4, -5, 9)]


def buho(b):
    o, piel, luz, ala = b.c(0, 2, 8), b.c(0, 8, 6), b.c(6, 13, 7), b.c(0, 4, 18)
    cara = b.c(0, 10, 9)
    col = {"#": o, "a": piel, "f": luz, "e": ala}
    arriba = dibujo("""
..........##.
........##f#.
......##ffe#.
....##ffaee#.
...#ffaaee#..
..#faaaeee##.
.#faaaeeee#..
#faaaaeee#...
#aaaaeee##...
#aaaeee#.....
#aaee##......
.###.........
""", col)
    medio = dibujo("""
.####.........
#ffff######...
#aafffffffe##.
#aaaaaaaeeeee#
#aaaaaeeeeee#.
.#aaeeee#ee#..
..##eee#.##...
....###.......
""", col)
    abajo = dibujo("""
.##.......
#ff##.....
#aaff#....
#aaaff#...
#aaaaee#..
.#aaeeee#.
.#aaeeeee#
..#aeee#e#
..#eeee###
...#ee#e#.
...##e##..
.....#....
""", col)

    def cuerpo(n):
        f = b.f(n).copy()
        q = f.load()
        for y in range(17, 22):  # sin las alas plegadas
            for x in (4, 5, 18, 19):
                if q[x, y][3] and q[x, y] != o:
                    q[x, y] = piel
        return f

    def vuela(al, dy, n):
        c = Image.new("RGBA", (CW, CH))
        y = CH - 26 + dy
        c.alpha_composite(al, (CW // 2 + 6, y))
        c.alpha_composite(espejo(al), (CW // 2 - 6 - al.width, y))
        c.alpha_composite(cuerpo(n), (CW // 2 - 12, CH - 26))
        return c

    def gira(modo):
        f = b.f(0).copy()
        rostro = f.crop((4, 8, 20, 16))
        d = ImageDraw.Draw(f)
        for y in range(8, 16):
            for x in range(4, 20):
                if f.getpixel((x, y))[3] and f.getpixel((x, y)) != o or 5 <= x <= 18:
                    f.putpixel((x, y), piel)
        if modo:
            # Cara corrida a un lado: la cabeza gira y el cuerpo se queda quieto.
            for y in range(rostro.height):
                for x in range(rostro.width):
                    p, u = rostro.getpixel((x, y)), 4 + x + 4 * modo
                    if p[3] and p != piel and 4 <= u <= 19 and f.getpixel((u, y + 8))[3]:
                        f.putpixel((u, y + 8), p)
        else:
            for x, y in [(7, 9), (12, 8), (16, 10), (9, 12), (14, 13), (6, 13), (17, 14), (11, 11)]:
                d.line([(x - 1, y), (x, y + 1), (x + 1, y)], fill=ala)
        return celda(f)

    return [vuela(arriba, 6, 0), vuela(medio, 12, 0), vuela(abajo, 14, 0), gira(1), gira(0), gira(-1)]


def armadillo(b):
    o, piel, luz, som, pan = b.c(4, 5, 15), b.c(4, 7, 15), b.c(4, 9, 15), b.c(4, 8, 15), b.c(4, 20, 17)

    # Bola cerrada: solo el caparazón, con las bandas de lado a lado.
    def bola():
        im = Image.new("RGBA", (22, 22))
        d = ImageDraw.Draw(im)
        d.ellipse((0, 0, 20, 20), fill=piel, outline=o)
        dentro = im.copy().load()
        for k in range(-2, 4):
            for y in range(1, 20):
                # Bandas curvas que nacen en el borde de abajo.
                x = round(10 + k * 5 - (1 - ((y - 10) / 10) ** 2) * 3)
                for u, col in ((x, som), (x + 1, luz)):
                    if 0 < u < 20 and dentro[u, y] == piel:
                        im.putpixel((u, y), col)
        d.arc((2, 2, 18, 18), 200, 260, fill=luz)
        d.arc((1, 1, 19, 19), 20, 90, fill=som)
        d.polygon([(9, 19), (12, 15), (15, 18), (13, 19)], fill=pan)
        d.line([(11, 17), (13, 18)], fill=o)
        d.ellipse((0, 0, 20, 20), outline=o)
        return im

    asoma = b.f(4).copy()
    d = ImageDraw.Draw(asoma)
    d.rectangle((21, 16, 23, 16), fill=pan)
    d.rectangle((21, 16, 22, 17), fill=o)
    d.point((21, 16), fill=(255, 255, 255, 255))
    b1 = bola()
    aplasta = Image.new("RGBA", b1.size)  # rebote: dos filas menos en el centro
    aplasta.paste(b1.crop((0, 0, 22, 9)), (0, 2))
    aplasta.paste(b1.crop((0, 11, 22, 22)), (0, 11))
    return [celda(b1, 0, 1), celda(aplasta, 0, 1), celda(asoma)]


GESTOS = dict(gato=gato, perro=perro, serpiente=serpiente, panda=panda, dragon=dragon, alien=alien, nutria=nutria, conejo=conejo, buho=buho, armadillo=armadillo)


def main():
    for id, fn in GESTOS.items():
        for f in sorted(DIR.glob(f"p_{id}_*.png")):
            piel = f.stem.split("_", 2)[2]
            cuadros = fn(Base(id, piel))
            t = Image.new("RGBA", (CW * len(cuadros), CH))
            for i, c in enumerate(cuadros):
                t.paste(c, (i * CW, 0))
            t.save(DIR / f"t_{id}_{piel}.png", optimize=True)
        print(id, len(cuadros))


if __name__ == "__main__":
    main()
