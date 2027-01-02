"""La caña eterna (assets/tienda/cana_eterna.png): vara de cielo nocturno con anillos de oro, carrete de yin y yang y una estrella
por anzuelo. Mide 32 por 16, como las demás. Uso: python3 herramientas/arte/cana_eterna.py   con Pillow."""
from pathlib import Path

from PIL import Image

DIBUJO = """
.......s....................aaa.
......sws.............aaaaacgga.
.......s...........aaabbveccaal.
................aaabbvbeccaa..l.
..s...........aabbsbeccaa.....l.
............aabbbeccaa........l.
.......aaaaabbsccaaa..........l.
.....aagggggaccaa....s........l.
....aagwwwaagaaa.............oyo
....agwwkwaaaga.............oywyo
....agwwwaaaaga.............ywwwy
.aaaagwwaaaaaga.............oywyo
abbcagwwaawaaga..............oyo
abecaagwaaaagaa...............o.
aggga.agggggaa..................
.aaa...aaaaaa...................
"""
TINTA = dict(a="22181e", b="243068", c="3c50a8", e="84a8e0", v="9459dc", s="fff6c8", w="ffffff", g="ffdd74", k="10142c", l="c8dcff", y="ffdd74", o="c88c28")

if __name__ == "__main__":
    im = Image.new("RGBA", (32, 16))
    for y, f in enumerate(DIBUJO.strip("\n").split("\n")):
        for x, c in enumerate(f[:32]):
            if c != ".":
                im.putpixel((x, y), tuple(int(TINTA[c][i : i + 2], 16) for i in (0, 2, 4)) + (255,))
    im.save(Path(__file__).resolve().parents[2] / "assets/tienda/cana_eterna.png", optimize=True)
