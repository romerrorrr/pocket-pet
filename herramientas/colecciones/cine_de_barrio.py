"""Native pixel accessories and room decorations for Cine de barrio."""
from pathlib import Path
from PIL import Image, ImageDraw

ASSETS = Path(__file__).resolve().parents[2] / "assets" / "tienda"
INK = "#2b242a"
PAPER = "#ead6ad"
GOLD = "#c9985c"
WINE = "#743f49"
RUST = "#af6062"
TEAL = "#517474"

def sprite(size):
    im = Image.new("RGBA", size)
    return im, ImageDraw.Draw(im)

def save(name, im):
    im.save(ASSETS / f"{name}.png")

def projector(frame):
    im,d = sprite((24,15))
    d.polygon([(3,11),(6,10),(16,10),(19,12),(18,14),(3,14),(2,13)], "#765551", INK)
    d.line((4,12,17,12), "#ab7c59")
    d.polygon([(4,7),(6,5),(16,5),(18,7),(18,11),(4,11)], "#526968", INK)
    d.line((6,7,15,7), "#88958a")
    d.rectangle((16,6,19,9),fill="#a08165",outline=INK)
    d.polygon([(19,6),(22,5),(23,6),(23,9),(22,10),(19,9)],"#966d56",INK)
    d.line((22,6,22,9),"#ddbc77" if frame else "#a78767")
    d.rectangle((7,9,9,10),fill="#3b484c")
    d.point((12,9), "#dbb167")
    for x,y in ((5,0),(13,1)):
        d.polygon([(x+1,y),(x+5,y),(x+6,y+1),(x+6,y+5),(x+5,y+6),(x+1,y+6),(x,y+5),(x,y+1)], "#b0977c", INK)
        d.point((x+1,y+1), PAPER)
        d.point((x+5,y+5), "#846b66")
        dots = [(2,2),(4,2),(3,4)] if frame==0 else [(2,3),(3,1),(4,4)]
        for dx,dy in dots:d.point((x+dx,y+dy),"#57474b")
        d.point((x+3,y+3),"#d6ba8f")
    return im

save("deco_proyector_cine", projector(0))
strip=Image.new("RGBA",(52,17))
for n in range(2):strip.alpha_composite(projector(n),(26*n+1,1))
save("anim_proyector_cine",strip)

im,d=sprite((19,16))
d.polygon([(0,13),(3,11),(15,11),(18,13),(17,15),(1,15)], "#795848",INK)
d.line((3,12,15,12),"#ac7d5d")
d.polygon([(3,4),(3,2),(5,1),(7,2),(8,0),(11,0),(12,2),(14,1),(16,3),(15,6),(4,6)],"#efddac",INK)
d.rectangle((6,2,7,3),fill="#c49961")
d.point((10,1),"#fff0c2")
d.line((10,3,13,3),"#ceb376")
d.polygon([(3,4),(16,4),(14,13),(12,14),(7,14),(5,13)],"#e0bc86",INK)
d.line((5,5,14,5),"#fae3b6")
d.polygon([(6,6),(8,6),(8,13),(7,12)],RUST)
d.polygon([(10,6),(12,6),(11,13),(10,13)],WINE)
d.line((13,6,13,10),"#b36961")
save("deco_crispetas_cine",im)

im,d=sprite((18,24))
d.polygon([(2,2),(15,2),(16,3),(16,21),(15,22),(2,22),(1,21),(1,3)],"#98624f",INK)
d.line((2,3,15,3), "#d09f73")
d.rectangle((3,4,14,20), fill="#e6c798")
d.rectangle((4,5,13,16), fill="#305251")
d.polygon([(4,14),(7,11),(9,12),(13,8),(13,16),(4,16)],"#637664")
d.polygon([(7,7),(9,6),(11,7),(11,9),(9,10),(7,9)],"#ead2a5")
d.polygon([(5,15),(6,12),(8,12),(9,15),(11,11),(12,11),(13,16),(5,16)],"#82464c")
d.line((5,18,12,18),WINE)
d.line((6,19,10,19),"#a57863")
save("deco_afiche_cine",im)

for mantou in (False,True):
    suffix="_mantou" if mantou else ""
    for seated in (False,True):
        im,d=sprite((96,96))
        y=45 if mantou else 43
        bottom=65 if mantou else (60 if seated else 63)
        d.polygon([(40,y),(44,y-1),(47,y+2),(50,y+2),(53,y-1),(57,y),(59,y+5),(56,y+10),(56,bottom-1),(52,bottom),(42,bottom),(38,bottom-1),(38,y+10),(36,y+5)],WINE,INK)
        d.polygon([(40,y+2),(44,y),(46,y+6),(44,y+10),(43,bottom-2),(39,bottom-2),(39,y+8)],RUST)
        d.polygon([(51,y+3),(53,y+1),(56,y+2),(54,y+8),(54,bottom-2),(49,bottom-2),(49,y+8)],"#92525c")
        d.polygon([(44,y),(47,y+2),(50,y+2),(52,y),(49,y+7),(47,y+10)],"#e4c5a0","#4f3641")
        d.line([(40,y+2),(42,y+2),(45,y+6)],"#c38a76")
        d.line([(54,y+2),(52,y+2),(49,y+7)],"#c38a76")
        for yy in range(y+9,bottom-1,4):d.point((47,yy),GOLD)
        d.line((51,y+9,54,y+9),"#d4a372")
        d.line((38,y+9,40,y+9),"#d4a372")
        d.line((55,y+9,57,y+9),"#d4a372")
        save("acc_chaqueta_cine"+suffix+("_sentado" if seated else ""),im)

    im,d=sprite((96,96))
    x=32 if mantou else 33
    y=27
    d.polygon([(x,y+1),(x+2,y),(x+12,y),(x+14,y+2),(x+16,y+2),(x+18,y),(x+27,y),(x+29,y+1),(x+29,y+6),(x+26,y+9),(x+19,y+9),(x+16,y+6),(x+13,y+6),(x+10,y+9),(x+3,y+9),(x,y+6)], "#dfccab",INK)
    d.polygon([(x+2,y+2),(x+11,y+2),(x+12,y+4),(x+10,y+7),(x+3,y+7),(x+2,y+6)],"#ae555f","#753e51")
    d.polygon([(x+18,y+2),(x+27,y+2),(x+27,y+6),(x+25,y+7),(x+19,y+7),(x+17,y+4)],"#679396","#496575")
    d.line((x+3,y+3,x+8,y+3),"#e2a2a0")
    d.line((x+19,y+3,x+24,y+3),"#a9c4b4")
    save("acc_gafas_cine"+suffix,im)

    im,d=sprite((96,96))
    y=45 if mantou else 43
    d.line([(39,y),(43,y+4),(47,y+8),(51,y+4),(55,y)],"#a87559",2)
    d.line([(40,y),(43,y+4),(47,y+8)],"#d8ac72")
    d.polygon([(43,y+7),(53,y+7),(54,y+9),(53,y+10),(54,y+11),(53,y+13),(43,y+13),(42,y+11),(43,y+10),(42,y+9)],"#e1bc80",INK)
    d.line((45,y+9,51,y+9),"#99724e")
    d.line((45,y+11,49,y+11),WINE)
    d.point((51,y+11),"#a77c52")
    save("acc_pase_cine"+suffix,im)
