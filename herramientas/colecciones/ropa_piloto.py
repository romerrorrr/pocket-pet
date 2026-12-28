"""Draw the Sunday wardrobe test on the original 96x96 character bodies."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageChops

ROOT = Path(__file__).resolve().parents[2] / "assets"
OUT = ROOT / "tienda"
poses = {
    "": "caras/cuerpo",
    "_sentado": "caras/cuerpo_sentado",
    "_mantou": "mantou/cuerpo",
    "_mantou_sentado": "mantou/cuerpo_sentado",
}
# Soft washed-blue wool and muted terracotta/cream cotton.
navy = "#344c57"
blue = "#627e93"
blue_light = "#849fa9"
blue_dark = "#4a6576"
cream = "#e9d9b9"
white = "#f1e6c9"
brown = "#805b48"
rust = "#a76850"
rust_light = "#c88c6c"
rust_dark = "#93553f"
cotton = "#e4c493"

def poly(points, base, edge=None):
    d.polygon(points, fill=base, outline=edge)

def line(points, color):
    d.line(points, fill=color)

def cut(points):
    d.polygon(points, fill=(0,0,0,0))

def dots(points, color):
    for p in points: d.point(p, fill=color)

def vest_baozi_stand():
    poly([(39,44),(42,43),(46,47),(48,47),(51,43),(53,44),
          (52,47),(52,49),(53,51),(53,55),(42,55),(39,54),(40,51),(41,48)],blue,navy)
    line([(40,44),(43,45),(47,49),(51,45),(52,44)],cream)
    line([(40,50),(40,53)],blue_light)
    line([(52,50),(52,54)],blue_dark)
    line([(42,52),(51,52)],cream)
    line([(42,54),(51,54)],blue_dark)
    dots([(43,50),(45,50),(49,50)],blue_light)

def vest_baozi_rest():
    # The far leg begins down-left; near foot arches over the belly at x49..58/y51..56.
    poly([(39,44),(42,43),(46,47),(48,46),(51,43),(53,44),
          (52,47),(54,48),(52,49),(50,50),(48,52),(47,54),(45,55),(43,54),(42,51),(41,48)],blue,navy)
    line([(40,44),(43,45),(46,49),(48,48),(51,45),(52,44)],cream)
    line([(42,51),(44,52),(46,52),(48,51),(50,49)],cream)
    line([(43,54),(45,54),(47,52)],blue_dark)
    dots([(43,49),(48,49)],blue_light)

def vest_mantou_stand():
    poly([(41,46),(43,44),(46,48),(48,49),(50,48),(52,44),(54,46),
          (52,49),(51,52),(52,59),(50,61),(43,61),(41,59),(41,55),(42,50)],blue,navy)
    line([(42,46),(45,49),(48,51),(50,49),(52,46)],cream)
    line([(42,53),(42,58)],blue_light)
    line([(51,54),(51,59)],blue_dark)
    line([(43,56),(50,56)],cream)
    line([(43,60),(50,60)],blue_dark)
    dots([(44,53),(46,54),(48,53)],blue_light)

def vest_mantou_rest():
    poly([(42,46),(44,45),(46,49),(49,50),(52,47),(54,45),(56,47),
          (55,51),(56,55),(58,59),(56,62),(49,62),(44,61),(39,60),
          (40,56),(42,51)],blue,navy)
    line([(43,47),(46,50),(49,52),(52,49),(54,47)],cream)
    line([(41,56),(46,57),(52,57),(56,56)],cream)
    line([(42,60),(48,61),(55,61)],blue_dark)
    # The pale foreground arm already exists in the base sprite and must be visible.
    cut([(52,48),(54,49),(54,52),(52,55),(49,57),(47,59),
         (44,60),(42,60),(42,58),(46,56),(49,54),(50,51),(50,49)])
    cut([(40,48),(42,48),(42,51),(40,55),(39,58),(36,60),(35,58),(38,53)])

def sailor_baozi_stand():
    # Short sleeves terminate where his original arms are visible behind the chest.
    poly([(39,43),(43,43),(46,46),(50,46),(53,43),(54,44),
          (55,48),(55,52),(53,53),(53,55),(41,55),(40,53),
          (37,53),(37,49)],rust,brown)
    poly([(38,45),(40,44),(42,45),(40,50),(38,51)],rust_light)
    poly([(53,44),(54,47),(54,51),(52,52),(51,49)],rust_dark)
    line([(40,48),(40,52)],brown)
    line([(52,48),(52,52)],brown)
    line([(38,51),(39,51)],cotton)
    line([(53,51),(54,51)],cotton)
    # A large cream sailor collar, offset by the actual neck, with a narrow stripe.
    poly([(40,44),(43,43),(46,46),(49,46),(52,43),(53,44),(51,48),
          (48,49),(47,48),(46,49),(43,48)],cream,brown)
    line([(43,45),(45,47),(46,47)],rust_dark)
    line([(49,47),(51,45)],rust_dark)
    cut([(43,43),(50,43),(49,45),(47,46),(45,45)])
    line([(42,54),(51,54)],rust_dark)
    dots([(43,51),(44,51)],rust_light)

def sailor_baozi_rest():
    # Two forward legs are not sleeves. Keep the high front-foot contour and tail clear.
    poly([(39,43),(43,43),(46,46),(49,46),(52,43),(53,44),(54,47),
          (54,49),(51,50),(48,52),(47,54),(45,55),(43,54),(42,51),(39,50),(37,49),(38,46)],rust,brown)
    poly([(38,47),(40,44),(42,45),(41,48),(39,49)],rust_light)
    line([(41,47),(41,49),(42,50)],brown)
    line([(38,49),(39,49)],cotton)
    poly([(40,44),(43,43),(46,46),(49,46),(52,43),(53,44),
          (51,47),(48,49),(47,48),(45,49),(43,47)],cream,brown)
    line([(43,45),(45,47)],rust_dark)
    line([(49,47),(51,45)],rust_dark)
    cut([(43,43),(50,43),(49,45),(47,46),(45,45)])
    line([(44,54),(46,53),(48,51),(49,50)],rust_dark)

def sailor_mantou_stand():
    poly([(40,46),(43,44),(46,48),(49,48),(52,44),(54,46),
          (56,50),(57,54),(57,57),(55,59),(53,58),(52,61),
          (43,61),(41,58),(39,59),(36,57),(36,54),(38,50)],rust,brown)
    poly([(39,47),(42,46),(41,51),(40,55),(39,57),(36,56),(37,53)],rust_light)
    poly([(54,47),(56,51),(56,56),(55,58),(53,56),(53,52)],rust_dark)
    line([(42,49),(41,53),(41,57)],brown)
    line([(53,49),(53,53),(54,56)],brown)
    line([(37,56),(39,57)],cotton)
    line([(54,57),(56,56)],cotton)
    poly([(41,46),(43,44),(46,48),(49,48),(52,44),(54,46),
          (52,49),(49,51),(48,50),(46,51),(43,49)],cream,brown)
    line([(44,47),(46,49)],rust_dark)
    line([(50,49),(52,47)],rust_dark)
    cut([(43,44),(52,44),(50,46),(48,48),(46,47)])
    line([(43,60),(50,60)],rust_dark)
    dots([(44,54),(45,53)],rust_light)

def sailor_mantou_rest():
    # Body follows the turned chest, with the hem above the sitting feet.
    poly([(42,46),(44,45),(46,49),(49,50),(52,47),(54,45),(56,47),
          (56,51),(57,55),(58,59),(56,62),(49,62),(43,61),(40,59),
          (37,59),(35,57),(37,53),(40,50)],rust,brown)
    poly([(40,49),(43,46),(43,50),(41,54),(39,58),(36,57),(38,53)],rust_light)
    line([(43,50),(42,53),(40,57)],brown)
    line([(36,57),(38,58)],cotton)
    poly([(42,46),(44,45),(46,49),(49,50),(52,47),(54,45),(56,47),
          (54,49),(51,52),(49,51),(47,52),(44,50)],cream,brown)
    line([(44,48),(46,50)],rust_dark)
    line([(51,50),(54,47)],rust_dark)
    cut([(44,45),(54,45),(52,47),(49,50),(46,48)])
    # Near sleeve turns with the arm, ending before the original visible paw.
    poly([(54,49),(56,50),(56,53),(54,56),(51,58),(48,59),
          (46,58),(46,56),(49,55),(51,53),(52,51)],rust_light,brown)
    line([(54,52),(52,54),(50,56)],rust)
    line([(47,56),(47,58)],cotton)
    # Expose the real paw in the overlap, not a painted imitation of the fur.
    cut([(46,57),(44,57),(42,58),(41,59),(42,60),(44,60),(46,59)])
    line([(44,61),(49,61),(55,61)],rust_dark)

styles = {
    "chaleco_bruma": [vest_baozi_stand, vest_baozi_rest, vest_mantou_stand, vest_mantou_rest],
    "marinero_canela": [sailor_baozi_stand, sailor_baozi_rest, sailor_mantou_stand, sailor_mantou_rest],
}

for key, funcs in styles.items():
    for (suffix, body), draw in zip(poses.items(), funcs):
        im=Image.new("RGBA",(96,96))
        d=ImageDraw.Draw(im)
        draw()
        silhouette=Image.open(ROOT/f"{body}.png").convert("RGBA").getchannel("A")
        im.putalpha(ImageChops.multiply(im.getchannel("A"),silhouette))
        im.save(OUT/f"acc_{key}{suffix}.png")

# A tiny woven barrette: one shared motif, independently positioned on each head.
for suffix, (x,y) in [("",(58,21)),("_mantou",(53,16))]:
    im=Image.new("RGBA",(96,96)); d=ImageDraw.Draw(im)
    poly([(x-4,y+1),(x-3,y),(x+3,y-2),(x+5,y-1),(x+5,y+1),
          (x+3,y+2),(x-2,y+4),(x-4,y+3)],cream,"#705b52")
    poly([(x-2,y+1),(x+1,y),(x+2,y+2),(x-1,y+3)],blue,blue_dark)
    dots([(x,y+1),(x+3,y)],white)
    im.save(OUT/f"acc_pasador_trama{suffix}.png")
