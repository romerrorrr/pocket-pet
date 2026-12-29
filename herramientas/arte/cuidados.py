"""Draw the care props directly on the same 96px grid as the character."""
from PIL import Image, ImageDraw
from pathlib import Path

OUT = Path(__file__).resolve().parents[2] / "assets/cuidados"
OUT.mkdir(exist_ok=True)
INK="#39474b"
DEEP="#437278"
JADE="#76a8a0"
PALE="#b9d2bf"
IVORY="#f8edcf"
WATER="#79afbd"
FOAM="#eef0de"
SHADE="#92bbc2"

def capa(nombre,f):
    im=Image.new("RGBA",(96,96))
    f(ImageDraw.Draw(im))
    im.save(OUT/(nombre+".png"))

def gotas(d,x,y,c=SHADE):
    d.polygon([(x,y),(x+1,y+2),(x+1,y+3),(x,y+4),(x-1,y+3),(x-1,y+2)],fill=c)
    d.point((x,y+1),fill=IVORY)

def tina(d):
    # Water inside the enamel rim, behind the body.
    d.polygon([(13,55),(17,51),(25,49),(69,49),(77,51),(82,55),(82,59),(75,65),(20,65),(13,60)],fill=DEEP,outline=INK)
    d.polygon([(15,55),(20,52),(30,51),(67,51),(75,52),(80,55),(78,58),(69,61),(25,61),(18,58)],fill=WATER)
    d.line([(19,54),(27,52),(42,52)],fill=IVORY)
    d.line([(62,54),(72,55),(76,57)],fill="#b4d5d3")
    d.line([(18,56),(27,58),(39,58)],fill=SHADE)

def frente(d):
    # Heavy cast-enamel base and two short painted feet.
    d.polygon([(14,59),(19,62),(28,64),(69,64),(77,62),(82,59),(80,69),(76,75),(69,78),(27,78),(20,75),(16,69)],fill=JADE,outline=INK)
    d.polygon([(17,62),(23,66),(30,67),(68,67),(78,64),(76,72),(68,76),(27,76),(20,73)],fill="#78a69b")
    d.polygon([(63,69),(72,68),(78,65),(76,73),(69,77),(56,77)],fill=DEEP)
    d.line([(25,69),(31,70),(47,70),(50,69)],fill=PALE)
    d.line([(23,70),(28,72),(40,72)],fill="#a3c3ae")
    d.polygon([(24,76),(32,77),(30,81),(25,81)],fill=DEEP,outline=INK)
    d.polygon([(65,77),(73,75),(73,80),(68,81)],fill=DEEP,outline=INK)
    d.polygon([(13,56),(17,58),(24,60),(70,60),(77,58),(82,55),(83,59),(78,63),(70,65),(25,65),(17,63),(13,60)],fill=IVORY,outline=INK)
    d.line([(18,60),(26,62),(51,62)],fill="#c9cfb3")
    d.line([(66,63),(76,61),(80,59)],fill=PALE)
    # Soap and its small tray, at the end of the rim.
    d.polygon([(67,57),(71,55),(78,55),(81,57),(80,60),(72,61),(68,60)],fill="#ab8069",outline=INK)
    d.polygon([(70,54),(72,53),(77,53),(79,55),(78,57),(71,57),(70,56)],fill="#efc18b",outline="#805f55")
    d.line((72,54,76,54),fill=IVORY)

def espuma(d):
    # Everything is below y=46: nothing over either animal's eyes or mouth.
    d.polygon([(16,57),(16,54),(19,54),(19,51),(23,51),(24,49),(29,49),(31,51),(34,51),(35,48),(41,48),(43,51),(50,51),(52,47),(57,47),(59,50),(63,50),(65,48),(70,48),(72,51),(76,51),(79,55),(79,58),(70,61),(26,60)],fill=FOAM,outline=DEEP)
    d.line([(19,55),(24,55),(28,57),(36,57),(41,55),(52,55),(56,57),(64,57),(69,55),(75,55)],fill="#afbfc0")
    for x,y in [(26,51),(39,50),(55,49),(68,50)]:
        d.line((x-1,y+1,x+1,y+1),fill="#fff8e6")
    gotas(d,12,48);gotas(d,82,45);gotas(d,75,41)

def enjuague(d):
    for x,y in [(15,48),(23,55),(72,48),(82,50),(78,41)]:
        gotas(d,x,y)
    d.line([(15,59),(20,60),(28,61)],fill="#9fcdcb")
    d.line([(71,61),(77,59),(81,57)],fill="#9fcdcb")

def toalla(d):
    # Cotton draped over the basin's left end rather than across the face.
    d.polygon([(12,56),(17,54),(26,56),(29,59),(28,73),(26,75),(13,72)],fill="#e3a184",outline="#69484d")
    d.polygon([(14,57),(18,57),(24,59),(24,71),(15,69)],fill="#edb496")
    d.line([(15,67),(21,69),(26,70)],fill="#fff1ce",width=2)
    d.line([(15,62),(15,67)],fill="#cc866f")
    d.line([(23,61),(23,65)],fill="#f9d4ab")
    d.line((16,71,25,73),fill="#b76a64")

def destellos(d):
    for x,y in [(18,31),(77,39),(69,23)]:
        d.line((x-2,y,x+2,y),fill=IVORY)
        d.line((x,y-2,x,y+2),fill=IVORY)
        d.point((x,y),fill="#fffaf1")

def plato(d):
    # A little side dish, never a platform in front of the paws.
    d.polygon([(66,68),(70,65),(81,65),(86,67),(87,70),(83,73),(70,73),(66,71)],fill=DEEP,outline=INK)
    d.polygon([(68,68),(72,66),(81,66),(85,68),(82,70),(71,70)],fill="#c9d8ba")
    d.line([(71,68),(74,67),(80,67)],fill="#f6ebcb")
    d.line([(71,72),(81,72),(84,70)],fill="#86ab9f")

def posavasos(d):
    d.polygon([(69,69),(72,66),(81,66),(86,69),(85,71),(80,73),(72,72)],fill="#90594e",outline="#674744")
    d.polygon([(71,69),(74,67),(81,67),(84,69),(80,71),(74,71)],fill="#d4a47a")
    d.line((73,69,80,68),fill="#efc79a")

def ondas(d):
    # Water crossings at the flanks, below the head and above the enamel rim.
    for tramo in [[(18,55),(22,55),(25,56),(29,56)],[(19,58),(23,58),(26,59)],[(66,55),(70,56),(76,55)],[(71,59),(76,58),(79,57)]]:
        d.line(tramo,fill="#bbdcd6")


for n,f in [("tina-fondo",tina),("tina-frente",frente),("espuma",espuma),("enjuague",enjuague),("toalla",toalla),("destellos",destellos),("bandeja",plato),("posavasos",posavasos),("ondas",ondas)]:
    capa(n,f)
