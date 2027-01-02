"""Arma las hojas para escoger el diseño de cada pez eterno: versiones.py <carpeta>."""
import sys
from PIL import Image, ImageDraw, ImageFont
from ao import ao
from kunpeng import kun, peng
from yuma import yuma_a, yuma_b
from sua import sua_a, sua_b

FUENTE = "/tmp/b/ps2p.ttf"  # assets/fonts/press-start-2p-latin-400-normal.woff2 pasada a ttf con fontTools
T = 0.6
HOJAS = {
    "ao": ("AO", ao("A", T), ao("B", T), (16, 46, 62)),
    "kun-peng": ("KUN PENG", peng(T), kun(T), (28, 24, 66)),
    "yuma": ("YUMA", yuma_a(T), yuma_b(T), (20, 42, 70)),
    "sua": ("SUA", sua_a(T), sua_b(T), (62, 22, 40)),
}


def hoja(nombre, a, b, fondo, fuente):
    w, h = a.width + b.width + 48, max(a.height, b.height) + 62
    im = Image.new("RGB", (w, h), fondo)
    d = ImageDraw.Draw(im)
    d.fontmode = "1"
    f = ImageFont.truetype(fuente, 16)
    for x, p, q in ((16, a, "A"), (a.width + 32, b, "B")):
        im.paste(p, (x, 46 + (h - 62 - p.height) // 2), p)
        t = f"{nombre} {q}"
        px = x + (p.width - d.textlength(t, f)) // 2
        d.text((px + 2, 16), t, (11, 10, 28), f)
        d.text((px, 14), t, (255, 236, 160), f)
    return im


if __name__ == "__main__":
    for id, (n, a, b, fo) in HOJAS.items():
        im = hoja(n, a, b, fo, sys.argv[2] if len(sys.argv) > 2 else FUENTE)
        im.resize((im.width * 3, im.height * 3), 0).save(f"{sys.argv[1]}/{id}.png")
