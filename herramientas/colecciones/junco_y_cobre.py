"""Native pixel sprites for Junco y cobre. Requires Pillow."""
from pathlib import Path
from PIL import Image, ImageDraw

ASSETS = Path(__file__).resolve().parents[2] / "assets"
INK = "#242023"

def sprite(w, h):
    im = Image.new("RGBA", (w, h))
    return im, ImageDraw.Draw(im)

def save(im, folder, name):
    path = ASSETS / folder / (name + ".png")
    path.parent.mkdir(parents=True, exist_ok=True)
    im.save(path)

def eye(d, x, y):
    d.rectangle((x-1,y-1,x+2,y+2), fill="#ceb994")
    d.rectangle((x,y,x+1,y+1), fill=INK)
    d.point((x,y),fill="#fbedd0")

# Silver hatchetfish. Its deep breast and short caudal stem read at 1×.
im,d=sprite(42,26)
d.polygon([(1,8),(11,5),(22,6),(31,10),(36,8),(40,5),(40,11),(37,14),(40,17),(40,21),(36,18),(30,15),(23,17),(18,23),(13,24),(8,21),(6,15),(2,12)],"#8ea9a1",INK)
d.polygon([(3,9),(12,6),(22,7),(28,10),(17,10),(10,12),(5,11)],"#c3d4bc")
d.polygon([(7,13),(18,10),(26,12),(21,17),(16,22),(12,22),(9,19)],"#dce0c2")
d.polygon([(10,18),(13,20),(17,19),(21,16),(17,22),(13,23),(10,21)],"#a6ab9d")
d.line([(4,11),(10,12),(19,11),(29,13),(35,13)],"#567a77",1)
d.polygon([(14,11),(22,8),(27,8),(26,10),(19,14)],"#718d87","#476567")
d.line([(33,12),(38,8)],"#cbd8b0")
d.line([(34,15),(38,18)],"#698680")
d.line([(2,12),(5,13)],"#45454b")
eye(d,6,9)
save(im,"pesca","pez_pechihacha_junco")

# Checkerboard cichlid. Alternating ochre, slate and lagoon green.
im,d=sprite(55,28)
d.polygon([(4,12),(9,9),(15,8),(19,4),(24,2),(35,3),(40,6),(43,11),(49,9),(53,7),(53,21),(47,19),(42,16),(36,20),(27,22),(25,26),(21,26),(22,22),(13,21),(8,19),(4,17)],"#a98959",INK)
d.polygon([(16,9),(20,5),(25,3),(34,4),(40,7),(42,11),(33,9)],"#637c68")
d.line([(20,5),(25,3),(34,4),(39,6)],"#c4774c")
d.polygon([(6,13),(14,9),(28,9),(37,10),(42,13),(37,17),(26,20),(14,19),(9,17)],"#c8b277")
d.polygon([(8,16),(13,17),(27,18),(36,15),(40,15),(35,19),(26,21),(13,20)],"#d4c691")
for x,y in [(16,10),(24,10),(32,11),(20,14),(28,14),(36,13),(16,17),(24,17),(32,16)]:
    d.polygon([(x,y),(x+3,y),(x+4,y+1),(x+2,y+3),(x,y+2)],"#485956")
    d.point((x+1,y),"#718675")
d.polygon([(11,15),(16,17),(17,20),(13,19)],"#d9ba82","#6e725e")
d.polygon([(43,12),(51,9),(52,11),(52,19),(44,16)],"#aa7552")
for y in (11,14,17):d.line([(46,14),(51,y)],"#d8a66f")
d.line([(21,21),(25,22),(23,25)],"#a86d48")
eye(d,9,12)
save(im,"pesca","pez_ajedrez_estero")

# Banjo catfish. Broad flattened head, marbled saddle and long slender tail.
im,d=sprite(58,25)
d.polygon([(2,14),(6,10),(13,8),(19,8),(22,4),(26,2),(28,3),(31,9),(39,12),(46,12),(54,8),(55,9),(54,13),(57,15),(55,19),(52,18),(46,15),(38,17),(32,19),(26,19),(21,22),(16,23),(14,20),(9,19),(3,18)],"#8e6954",INK)
d.polygon([(4,14),(9,10),(17,9),(21,10),(27,9),(34,12),(42,13),(39,15),(30,17),(20,18),(10,17),(5,16)],"#b68d65")
d.polygon([(20,9),(23,5),(26,3),(29,8),(28,10)],"#967055")
d.line([(23,6),(25,4),(27,4)],"#d5aa70")
d.polygon([(19,9),(24,8),(28,10),(28,12),(25,14),(27,17),(24,18),(20,15)],"#66504b")
d.polygon([(31,10),(35,11),(36,13),(34,16),(31,17),(32,14)],"#71554e")
d.polygon([(8,16),(14,17),(20,17),(18,20),(16,22),(15,19),(10,19)],"#ac805e","#6f564d")
d.line([(5,17),(12,18),(15,18)],"#d9b585")
d.line([(46,13),(53,10)],"#c99a6d")
d.line([(46,14),(54,16)],"#8d6c5a")
for x,y in [(14,11),(16,10),(17,12),(11,13),(15,15),(19,13),(21,12),(28,13),(30,15),(37,13),(41,13),(43,14)]:
    d.point((x,y),"#e0b683" if x%3 else "#65463d")
eye(d,8,12)
d.line([(6,16),(2,18),(1,18)],"#6e5f52")
save(im,"pesca","pez_banjo_cobre")

# Decorations have stable feet or hanging attachment. For animated strips the
# engine draws at (-1,-1), so each frame includes a matching one-pixel border.
def bottle():
    im,d=sprite(19,16)
    d.polygon([(1,13),(3,11),(15,11),(17,13),(17,14),(1,14)],"#796346",INK)
    d.line((3,12,15,12),"#c39562",1)
    d.polygon([(1,6),(4,4),(12,4),(14,6),(17,6),(18,7),(18,10),(14,10),(12,12),(4,12),(1,10)],"#7caaa2","#35494a")
    d.line([(3,6),(5,5),(11,5)],"#d6e3bc")
    d.polygon([(3,9),(11,9),(14,8),(12,11),(5,11)],"#547f7b")
    d.line((4,10,9,10),"#b8c9a4")
    d.polygon([(5,8),(12,8),(11,9),(6,9)],"#915840","#634039")
    d.line([(7,8),(8,6),(9,8)],"#dab37a")
    d.rectangle((16,7,18,9),fill="#a97846",outline="#57433b")
    d.point((17,7),"#e1b377")
    return im

def creel():
    im,d=sprite(22,15)
    d.polygon([(2,6),(4,4),(7,4),(9,2),(15,1),(17,2),(16,5),(19,5),(20,7),(18,13),(16,14),(5,14),(3,12)],"#9b754f",INK)
    d.polygon([(3,6),(6,4),(15,4),(18,6),(17,8),(5,8)],"#d6b172","#4d4037")
    d.arc((9,0,18,9),183,344,fill="#e1bf83",width=1)
    d.line([(9,4),(12,2),(16,2)],"#70513b",1)
    d.line([(5,9),(16,9),(18,8)],"#5d493a")
    d.line((5,12,17,12),"#664b3a")
    for y,xs in [(10,(5,8,11,14,17)),(11,(6,9,12,15)),(13,(7,10,13,16))]:
        for x in xs:d.line((x,y,x+1,y),"#bd955b")
    d.rectangle((10,7,12,10),fill="#67483a")
    d.point((11,9),"#e3c47b")
    d.line([(17,1),(17,4),(15,6)],"#395d5d")
    d.line([(19,2),(19,4),(17,6)],"#d5d5ac")
    d.point((19,2),"#c37953")
    return im

def plaque(frame):
    im,d=sprite(18,24)
    d.line([(4,4),(8,0),(9,0),(13,4)],"#655140")
    d.polygon([(2,5),(4,3),(13,3),(15,5),(15,21),(13,23),(4,23),(2,21)],"#a87950",INK)
    d.rectangle((4,6,13,20),fill="#e3d6a6")
    d.line([(4,20),(12,20),(13,19)],"#61807a")
    d.line((5,18,11,18),"#a5ad84")
    d.line([(10,19),(9,16),(7 if frame else 8,14)],"#65754d")
    d.polygon([(4,12),(6,11),(7,8),(9,7),(12,8),(12,10),(14,10),(13,11),(11,11),(10,14),(8,15),(7,16),(7,13)],"#416f74","#344549")
    d.line([(7,10),(8,8),(10,8)],"#7fa7a0")
    d.polygon([(9,11),(11,11),(10,13),(8,14),(8,13)],"#c57d4b")
    d.point((11,9),"#f1ddaa")
    if frame==1:d.point((6,17),"#789365")
    if frame==2:d.line((5,16,6,16),"#789365")
    return im

save(bottle(),"tienda","deco_botella_canoa")
save(creel(),"tienda","deco_cesta_juncos")
save(plaque(0),"tienda","deco_placa_martin")
strip=Image.new("RGBA",(20*3,26))
for n in range(3):strip.alpha_composite(plaque(n),(20*n+1,1))
save(strip,"tienda","anim_placa_martin")

# Existing clothing canvases are 96×96. The standing and seated hems are
# drawn independently to clear Baozi's bent knees and Mantou's paws.
for mantou in (False,True):
    suf="_mantou" if mantou else ""
    for seated in (False,True):
        im,d=sprite(96,96)
        y=45 if mantou else 43
        hem=64 if mantou else (60 if seated else 63)
        d.polygon([(40,y),(43,y-1),(46,y+3),(49,y+3),(52,y-1),(55,y),(57,y+5),(55,y+8),(55,hem-2),(52,hem),(42,hem),(39,hem-2),(39,y+8),(37,y+5)],"#547368","#26282b")
        d.polygon([(40,y+2),(43,y+1),(46,y+4),(46,hem-2),(41,hem-2),(40,y+7)],"#77917a")
        d.polygon([(50,y+3),(52,y+1),(55,y+2),(54,hem-2),(49,hem-2),(49,y+5)],"#668875")
        d.line((47,y+5,47,hem-1),"#d0ad74")
        d.line((48,y+5,48,hem-1),"#454f46")
        pocket=min(hem-6,y+11)
        for x in (41,50):
            d.rectangle((x,pocket,x+4,pocket+4),fill="#48685f",outline="#3a514c")
            d.line((x,pocket,x+4,pocket),"#a5a481")
        d.point((51,y+5),"#dbb56b")
        save(im,"tienda","acc_chaleco_junco"+suf+("_sentado" if seated else ""))

    im,d=sprite(96,96)
    y=45 if mantou else 43
    d.line([(39,y),(43,y+4),(44,y+9),(51,y+9),(56,y)],"#a38158",1)
    d.line([(40,y+1),(44,y+5),(45,y+9)],"#d6b687",1)
    d.line((46,y+9,50,y+9),"#514a40",2)
    for x in (41,49):
        d.polygon([(x+1,y+6),(x+5,y+6),(x+6,y+8),(x+6,y+12),(x+5,y+13),(x+1,y+13),(x,y+12),(x,y+8)],"#846b4f","#25262b")
        d.rectangle((x+1,y+9,x+5,y+12),fill="#3b5558")
        d.line((x+1,y+9,x+4,y+9),"#93aea3")
        d.point((x+2,y+10),"#c5c8a4")
    save(im,"tienda","acc_binoculares_junco"+suf)

    im,d=sprite(96,96)
    x,y=(47,13) if mantou else (52,11)
    d.polygon([(x,y+5),(x+3,y+3),(x+4,y+1),(x+7,y),(x+9,y+1),(x+9,y+3),(x+12,y+3),(x+11,y+5),(x+9,y+5),(x+8,y+8),(x+4,y+9),(x+2,y+10),(x+2,y+7),(x,y+7)],"#426f72","#25262b")
    d.line([(x+4,y+4),(x+5,y+2),(x+7,y+1)],"#91b0a3")
    d.polygon([(x+7,y+4),(x+8,y+4),(x+8,y+6),(x+6,y+8),(x+5,y+7)],"#cb8b51")
    d.point((x+8,y+2),"#eee0a4")
    d.line((x+3,y+10,x+7,y+10),"#ac8257")
    save(im,"tienda","acc_pin_martin"+suf)
