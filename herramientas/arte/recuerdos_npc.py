"""Recuerdos de Hefang, dibujados a píxel nativo (sin reescalar)."""
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parents[2] / "assets/tienda"

def canvas():
    im = Image.new("RGBA", (32, 24))
    return im, ImageDraw.Draw(im)

def save(id, im):
    im.save(OUT / ("deco_" + id + ".png"))

def pixels(d, color, points):
    for p in points: d.point(p,fill=color)

def base(d):
    d.polygon([(2,19),(5,16),(24,16),(30,19),(29,22),(25,23),(5,23),(1,21)],fill="#492c31",outline="#312629")
    d.polygon([(2,19),(6,17),(24,17),(29,19),(24,20),(5,20)],fill="#bd8060")
    d.line((5,21,24,21),fill="#935044")
    d.line((6,18,23,18),fill="#dca185")
    pixels(d,"#683e38",[(7,22),(13,22),(14,22),(26,21)])

# Lina — the pairs of swallow tails arc away from two little faces.
im,d=canvas()
base(d)
d.polygon([(2,4),(6,7),(7,5),(10,10),(14,8),(14,6),(17,5),(19,7),(21,8),(19,9),(18,12),(15,15),(12,17),(8,17),(6,15),(5,10)],fill="#e5ddcf",outline="#2f3855")
d.polygon([(5,7),(8,9),(11,10),(16,9),(15,11),(13,14),(9,15),(6,13)],fill="#507ba9")
d.polygon([(6,9),(8,11),(14,10),(12,12),(9,13),(7,12)],fill="#3b5c91")
d.line([(7,10),(9,11),(12,11)],fill="#b9d0df",width=2)
d.line([(12,15),(15,13),(17,10)],fill="#fbedd4")
d.line([(16,6),(17,6),(18,7)],fill="#fffae4")
pixels(d,"#26304b",[(17,7),(11,17)])
d.polygon([(22,11),(23,9),(25,9),(27,11),(30,8),(29,13),(30,15),(27,18),(22,19),(19,17),(18,14),(16,13),(19,12)],fill="#d4e2c6",outline="#304b50")
d.polygon([(22,13),(25,13),(28,11),(27,14),(25,16),(21,17),(20,15)],fill="#59a691")
d.line([(21,15),(24,14),(26,13)],fill="#2d6d64",width=2)
d.line([(20,12),(22,11),(24,10)],fill="#f7efcf")
pixels(d,"#284a56",[(21,12),(22,19)])
pixels(d,"#eab885",[(6,19),(11,19),(23,20),(26,19)])
save("recuerdo_lina",im)

# Chef Sol — bamboo tray with curved lattice, two folds per dumpling, and a stained recipe.
im,d=canvas()
d.polygon([(1,16),(5,12),(24,12),(30,16),(29,20),(24,22),(6,22),(2,20)],fill="#6e4739",outline="#3c2d2f")
d.polygon([(3,16),(7,13),(24,13),(28,16),(25,18),(7,18)],fill="#ce9d62")
d.line((6,19,25,19),fill="#ba7950"); d.line((7,20,23,20),fill="#88513b")
for x in [8,11,14,17,21,24]: pixels(d,"#967142",[(x,17),(x,20)])
d.polygon([(5,14),(10,13),(16,15),(20,18),(11,18),(6,17)],fill="#598e7a")
d.line((8,16,16,17),fill="#93b99b")
d.polygon([(16,5),(24,3),(27,4),(29,14),(25,16),(19,16),(17,13)],fill="#ead0a5",outline="#60433d")
d.line([(18,6),(25,4),(27,5)],fill="#fff0c4")
for x,y in [(19,8),(20,10),(21,12)]: d.line((x,y,x+4,y-1),fill="#a06b51")
pixels(d,"#ac564d",[(25,12),(26,12),(26,13),(24,13)])
for x,y in [(5,12),(11,14)]:
    d.polygon([(x,y),(x+1,y-2),(x+3,y-3),(x+5,y-2),(x+6,y),(x+5,y+3),(x+1,y+3)],fill="#e5bf89",outline="#735040")
    d.line([(x+1,y),(x+3,y-2),(x+4,y-1)],fill="#fff3d7",width=2)
    d.line([(x+2,y+1),(x+3,y),(x+4,y+1)],fill="#ac7959")
    d.line((x+2,y+2,x+4,y+2),fill="#f1d09a")
save("recuerdo_sol",im)

# Mr. Lin — red leather spine, two visibly separate pages and a tiny tea stain.
im,d=canvas()
d.polygon([(1,12),(4,8),(13,7),(17,9),(25,7),(27,17),(16,21),(5,20),(2,18)],fill="#733830",outline="#3c2b30")
d.polygon([(3,10),(6,7),(13,6),(17,8),(24,6),(25,16),(16,19),(6,18)],fill="#e1b98c",outline="#795349")
d.polygon([(3,9),(6,6),(13,5),(16,7),(24,5),(25,14),(16,18),(6,17)],fill="#ede0b4",outline="#b18662")
d.polygon([(5,8),(12,6),(14,7),(16,15),(7,16)],fill="#fff0ce")
d.line([(15,8),(15,11),(16,15),(16,17)],fill="#c09972")
for coords in [(7,9,11,8),(7,11,12,10),(8,13,12,12),(17,9,21,8),(18,11,23,10),(18,13,21,12)]:
    d.line(coords,fill="#a5755d")
d.line((6,18,13,19),fill="#f1d4a3")
d.line((4,20,13,22),fill="#c66050",width=2);d.point((13,22),fill="#ffe8b4")
d.ellipse((21,13,30,21),fill="#4a7379",outline="#344144")
d.ellipse((22,13,29,19),fill="#9cb0a0")
d.ellipse((23,12,28,17),fill="#473334",outline="#eed6ad")
d.line((24,14,26,13),fill="#a56b54")
pixels(d,"#cc9973",[(7,15),(9,14),(9,15),(10,15)])
save("recuerdo_lin",im)

# Ming — angled walnut camera housing, tapered bellows with woven folds,
# and a warm landscape on the contact print.
im,d=canvas()
d.polygon([(3,14),(11,11),(17,15),(13,22),(3,21),(1,19)],fill="#6b4d49",outline="#3f3040")
d.polygon([(2,15),(9,11),(15,16),(11,21),(4,20)],fill="#f2dcc0",outline="#604c53")
d.polygon([(4,15),(9,13),(12,16),(9,19),(5,18)],fill="#a68bb4")
d.polygon([(4,17),(7,15),(9,17),(11,16),(11,18),(6,19)],fill="#635879")
d.point((9,14),fill="#f3b682")
d.polygon([(11,6),(17,3),(25,4),(28,7),(29,17),(23,19),(13,18),(9,14)],fill="#7c5151",outline="#302834")
d.polygon([(11,6),(17,4),(24,5),(26,7),(19,8)],fill="#ce966a")
d.polygon([(12,8),(19,9),(21,10),(21,15),(13,16),(11,14)],fill="#584a64",outline="#332736")
for x,y in [(13,9),(15,10),(17,11)]:
    d.line((x,y,x,y+4),fill="#9c89aa")
    d.point((x+1,y+3),fill="#392d47")
d.polygon([(21,8),(26,7),(28,9),(28,15),(25,17),(20,16),(19,13)],fill="#ba8060",outline="#392e38")
d.ellipse((21,9,27,15),fill="#35384d",outline="#e9ba86")
d.ellipse((22,10,26,14),fill="#547598")
d.line((22,12,24,10),fill="#bfe2d6",width=2)
d.point((25,13),fill="#344a72")
d.line((13,17,19,17),fill="#ac795d")
save("recuerdo_ming",im)

# Auntie Mei — brushed brass, deep enamel body and citrus with stem shadows.
im,d=canvas()
d.polygon([(2,21),(5,17),(25,17),(29,20),(27,23),(4,23)],fill="#775549",outline="#493434")
d.line((5,20,25,20),fill="#ba8b60")
d.polygon([(5,17),(6,13),(9,10),(23,10),(26,14),(26,19),(22,21),(9,21)],fill="#4f8d7a",outline="#304d4e")
d.polygon([(7,15),(10,12),(13,12),(11,18),(8,18)],fill="#92b39a")
d.line((10,19,23,19),fill="#35695f")
d.ellipse((11,12,20,20),fill="#dfa870",outline="#4e514b")
d.ellipse((12,13,19,19),fill="#fae4b4")
d.line((15,17,17,15),fill="#ad493e",width=2)
pixels(d,"#7a6551",[(13,16),(15,14),(17,14),(18,16)])
d.polygon([(3,8),(27,8),(26,10),(22,12),(8,12),(5,11)],fill="#bc7652",outline="#594037")
d.line((6,9,24,9),fill="#f8d499")
for x,y in [(9,6),(19,6),(14,4)]:
    d.ellipse((x-3,y-2,x+3,y+3),fill="#da7f45",outline="#89513b")
    d.ellipse((x-2,y-2,x+1,y+1),fill="#ffb45d")
    d.point((x-1,y-1),fill="#ffda82")
d.line([(13,2),(15,1),(17,1)],fill="#4c7f6b")
pixels(d,"#e5bb7f",[(7,11),(8,11),(22,11),(23,10),(6,22),(22,22)])
save("recuerdo_mei",im)

# The intermediate gifts make a little collection with each closing piece.
# Lina's rabbit, with a lifted ear and a dark cobalt glaze.
im,d=canvas()
d.ellipse((4,18,27,22),fill="#79514b")
d.polygon([(7,17),(6,13),(7,10),(10,8),(11,2),(13,1),(15,3),(15,8),(17,5),(20,4),(21,6),(19,10),(22,13),(23,17),(21,20),(10,20)],fill="#709aae",outline="#2d3d57")
d.polygon([(8,12),(10,9),(13,9),(16,11),(15,15),(11,17),(8,15)],fill="#d8e5de")
d.line([(12,4),(12,7),(11,9)],fill="#bacdd0")
d.line([(18,6),(16,9)],fill="#bacdd0")
d.line([(16,13),(19,14),(20,17),(18,18)],fill="#466e91")
d.point((10,11),fill="#303649");d.point((8,13),fill="#ba817c")
d.ellipse((21,13,26,18),fill="#93b4bf",outline="#344e69")
d.line((10,19,17,19),fill="#aac9bd")
save("recuerdo_lina_taller",im)

# Mr. Lin: angular jade stamp, vermilion pad and a stamped scrap of paper.
im,d=canvas()
d.polygon([(3,16),(8,13),(25,14),(30,18),(25,22),(7,22),(2,19)],fill="#573e47",outline="#342830")
d.polygon([(2,17),(10,14),(17,17),(12,21),(5,20)],fill="#f4dbb3",outline="#946756")
d.line([(7,17),(10,16),(12,18),(8,19),(7,17)],fill="#ae4945")
d.point((9,17),fill="#ae4945")
d.ellipse((19,15,28,21),fill="#cfa17b",outline="#594052")
d.ellipse((21,15,27,18),fill="#a94442")
d.line((22,16,25,16),fill="#e87c67")
d.polygon([(11,5),(15,2),(22,3),(24,6),(24,15),(20,18),(11,15)],fill="#59877a",outline="#31444c")
d.polygon([(12,5),(16,3),(22,4),(22,6),(17,7)],fill="#b8cbb0")
d.polygon([(12,7),(17,9),(17,15),(12,13)],fill="#8db19b")
d.polygon([(18,8),(23,6),(23,14),(19,16)],fill="#43766f")
d.line([(13,12),(17,14),(21,13)],fill="#d4d3ad")
save("recuerdo_lin_taller",im)

# Chef Sol: square mooncake mold, with a separate stamped cake.
im,d=canvas()
d.polygon([(2,11),(7,6),(18,6),(21,8),(27,5),(30,6),(30,9),(22,13),(22,17),(17,21),(6,21),(2,18)],fill="#774737",outline="#483234")
d.polygon([(3,11),(8,7),(17,7),(20,10),(19,16),(16,18),(6,18),(4,16)],fill="#ce9864",outline="#8c5743")
d.line([(21,9),(27,6),(29,7)],fill="#e0ab71")
d.polygon([(6,11),(9,9),(16,9),(18,12),(16,16),(8,16),(6,14)],fill="#93553c",outline="#eab47a")
for xy in [(11,11),(10,12),(12,12),(13,11),(14,13),(12,14)]:d.point(xy,fill="#e9b47e")
d.polygon([(20,15),(22,13),(27,13),(30,16),(29,20),(26,22),(21,21),(19,18)],fill="#e19956",outline="#785040")
d.line((21,19,28,19),fill="#bd673c")
d.polygon([(21,16),(24,14),(27,15),(28,17),(25,19),(22,18)],fill="#ffc57a")
pixels(d,"#a35d48",[(24,15),(23,16),(25,16),(26,17),(24,17),(24,18)])
save("recuerdo_sol_taller",im)

# Ming: round reel, silver teeth and a ribbon of negative frames.
im,d=canvas()
d.polygon([(5,17),(8,14),(16,14),(23,17),(28,14),(30,15),(30,19),(24,22),(19,22),(13,19),(5,21)],fill="#4c3f52",outline="#382d42")
d.line([(7,18),(14,16),(21,19),(24,19),(28,17)],fill="#ab7d82",width=2)
pixels(d,"#f0d2a0",[(7,17),(10,16),(13,15),(16,16),(19,17),(23,18),(26,17),(29,16),(8,20),(12,19),(19,20),(23,21),(28,19)])
d.ellipse((3,3,19,19),fill="#4a485d",outline="#352f40")
d.ellipse((3,2,17,16),fill="#a098b1",outline="#554c61")
d.arc((4,3,16,15),195,345,fill="#ebe3d6")
for box in [(7,4,11,7),(12,7,15,10),(9,11,13,14),(5,8,8,11)]:
    d.ellipse(box,fill="#554c63")
d.rectangle((9,8,11,10),fill="#ded5d0")
save("recuerdo_ming_taller",im)

# Auntie Mei: a vermilion striped market parasol, not another fruit display.
im,d=canvas()
d.polygon([(2,11),(5,7),(9,4),(14,2),(17,2),(22,4),(27,6),(30,11),(28,13),(25,12),(22,14),(18,13),(15,14),(12,13),(8,14),(5,12),(2,13)],fill="#c66657",outline="#583744")
d.polygon([(3,11),(7,7),(12,4),(15,3),(12,7),(10,11),(7,12),(5,10)],fill="#efac83")
d.polygon([(13,11),(15,5),(16,3),(18,5),(20,11),(18,12),(16,11),(15,12)],fill="#f5c28b")
d.polygon([(22,10),(20,5),(23,6),(27,8),(29,11),(27,11),(25,10),(24,12)],fill="#e38b6d")
d.line([(9,11),(12,6),(15,3)],fill="#a45150")
d.line([(22,12),(20,6),(17,3)],fill="#a45150")
d.line([(3,12),(5,11),(8,13),(12,12),(15,13),(18,12),(22,13),(25,11),(28,12)],fill="#884452")
d.rectangle((15,14,17,21),fill="#62454a")
d.line((16,15,16,20),fill="#e5b582")
d.polygon([(9,20),(13,18),(19,18),(23,20),(22,22),(10,22)],fill="#62585f",outline="#453846")
d.line((12,20,20,20),fill="#b49178")
d.point((16,2),fill="#fff0b9")
save("recuerdo_mei_taller",im)
