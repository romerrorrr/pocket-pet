"""Junta las capturas de un cuarto en tres hojas para revisarlo y mostrarlo.

Uso: python3 herramientas/cuartos/hojas.py <id> [carpeta]
"""

import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

args = sys.argv[1:]
if not args:
    sys.exit(__doc__)
ID = args[0]
CARPETA = Path(args[1] if len(args) > 1 else f"/tmp/cuarto-{ID}")
ANCHO, ALTO, PIE = 844, 390, 34


# La letra de Pillow no siempre trae tildes: se usa DejaVu si está instalada.
try:
    LETRA = ImageFont.truetype("DejaVuSans.ttf", 20)
except OSError:
    LETRA = ImageFont.load_default(20)


def hoja(nombre, tomas, columnas):
    tomas = [(f, t) for f, t in tomas if (CARPETA / f"{f}.png").exists()]
    filas = -(-len(tomas) // columnas)
    s = Image.new("RGB", (columnas * (ANCHO + 12) + 12, filas * (ALTO + PIE + 8) + 12), (43, 28, 24))
    d = ImageDraw.Draw(s)
    for i, (f, t) in enumerate(tomas):
        x, y = 12 + i % columnas * (ANCHO + 12), 12 + i // columnas * (ALTO + PIE + 8)
        s.paste(Image.open(CARPETA / f"{f}.png").convert("RGB").resize((ANCHO, ALTO), Image.LANCZOS), (x, y))
        d.text((x + 4, y + ALTO + 6), t, font=LETRA, fill=(249, 240, 214))
    s.save(CARPETA / nombre, quality=92)
    print(CARPETA / nombre)


hoja(
    "1-momentos.jpg",
    [("amanecer", "Amanecer"), ("dia", "Día"), ("atardecer", "Atardecer"), ("noche", "Noche")],
    2,
)
hoja(
    "2-junto-a-los-de-referencia.jpg",
    [
        ("dia", f"{ID} (nuevo)"),
        ("ref_cabana", "Cabin"),
        ("ref_te", "Tea house"),
        ("ref_cartagena", "Cartagena"),
    ],
    2,
)
hoja(
    "3-otras-pantallas.jpg",
    [
        ("balcon_dia", "Balcón"),
        ("balcon_noche", "Balcón de noche"),
        ("visita_dia", "Visita"),
        ("visita_noche", "Visita de noche"),
        ("nevera", "Nevera"),
        ("juegos", "Menú de juegos"),
        ("our_room", "Our Room"),
        ("tienda", "Tienda"),
        ("decoraciones", "Con decoraciones"),
    ],
    3,
)
