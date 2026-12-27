from PIL import Image, ImageDraw
from pathlib import Path
import random
root=Path(__file__).resolve().parents[1]/'assets/restaurante'
rng=random.Random(28)
def palette(c,m,inside=False):
    v=tuple(int(c[i:i+2],16) for i in (0,2,4))
    if inside: f,o={'dia':(1,(0,0,0)),'amanecer':(.95,(8,2,0)),'atardecer':(.92,(16,3,-3)),'noche':(.88,(22,7,-3))}[m]
    else: f,o={'dia':(1,(0,0,0)),'amanecer':(.87,(15,4,6)),'atardecer':(.83,(20,4,0)),'noche':(.48,(4,6,27))}[m]
    return tuple(max(0,min(255,int(x*f+y))) for x,y in zip(v,o))
for m in ('dia','amanecer','atardecer','noche'):
    suffix='' if m=='dia' else '_'+m
    im=Image.open(root/('fachada'+suffix+'.png')).convert('RGB'); d=ImageDraw.Draw(im)
    def r(x,y,w,h,c,inside=False): d.rectangle((x,y,x+w-1,y+h-1),fill=palette(c,m,inside))
    def poly(points,c,inside=False): d.polygon(points,fill=palette(c,m,inside))
    # Whitewashed neighbouring houses and stone foundations
    for x,w in ((0,39),(201,39)):
        r(x,36,w,60,'d8cbb6')
        r(x,76,w,20,'a99c8c')
        for yy in range(77,95,6):
            r(x,yy,w,1,'91877d')
            for xx in range(x+(yy%3)*3,x+w,12):r(xx,yy,1,5,'bcb09e')
        for j in range(60):
            xx=x+rng.randrange(w); yy=rng.randrange(36,76)
            r(xx,yy,1,1,'c9bba5')
    # Side windows with carved lattice
    for x,y,w,h in [(6,47,21,22),(213,49,20,22)]:
        r(x-2,y-2,w+4,h+4,'ae9980');r(x,y,w,h,'553e32');r(x+2,y+2,w-4,h-4,'ae885b',True)
        for xx in range(x+5,x+w-2,4):r(xx,y+2,1,h-4,'694a35')
        for yy in range(y+5,y+h-2,4):r(x+2,yy,w-4,1,'694a35')
        r(x-3,y+h+2,w+6,2,'88786b')
        # inset shutter on each side; carved diamond detail
        for xx in (x-3,x+w+1):
            r(xx,y,2,h,'638071');r(xx,y+1,1,h-2,'9fa992')
        r(x-3,y-3,w+6,1,'f3e5c9')
    # Main plaster, dark beams, traditional curved tiled eaves
    r(39,34,162,62,'c9baa0');r(42,38,155,53,'e0cfb0')
    r(42,89,155,7,'958b79')
    for j in range(110):
        x=rng.randrange(42,197); y=rng.randrange(39,89); r(x,y,1,1,'cbba9e')
    for x in (40,72,166,196):
        r(x,36,5,60,'604336');r(x+1,36,1,60,'8d6248')
    # Roof swept upward at corners; rows of staggered tiles.
    poly([(31,29),(41,32),(52,26),(61,22),(177,22),(188,26),(199,32),(209,29),(203,39),(37,39)],'3d3e40')
    poly([(34,30),(44,32),(59,24),(180,24),(195,32),(205,30),(200,36),(40,36)],'55565a')
    for yy,left,right in [(25,60,180),(28,53,188),(31,47,194),(34,40,201)]:
        r(left,yy,right-left,1,'76736e')
        for x in range(left+(yy%2)*2,right-1,5):r(x,yy+1,1,2,'373b40')
    r(57,22,126,2,'555458');r(63,20,114,2,'45454a')
    r(38,38,164,2,'40302c');r(42,40,156,2,'8d6044')
    # Entrance, teal wood panels and noren
    r(46,45,23,46,'644b3d');r(48,47,19,43,'3a4e4b')
    r(50,49,15,23,'34403c')
    for x in (51,58,64):r(x,49,1,22,'78918a')
    r(49,48,18,2,'9b7650')
    for x in (49,59):
        r(x,51,8,13,'6f8e83');r(x,51,8,1,'a5b4a0');r(x+7,52,1,12,'3f6960')
        r(x+2,56,4,1,'d3cbaa');r(x+3,55,2,3,'d3cbaa')
    for yy in (75,83):r(50,yy,15,5,'52766d');r(50,yy,15,1,'88a498')
    r(63,74,2,2,'dfba78')
    # Sign, counter, kitchen view remains aligned to existing CSS interaction
    r(91,44,57,13,'73533d');r(94,47,51,8,'44362e');r(95,47,49,1,'b98f57')
    r(76,58,91,35,'503a30');r(79,60,85,24,'8b653e',True);r(80,61,83,20,'d8b580',True)
    r(80,64,83,1,'f2d4a0',True)
    # rear shelf and containers, above the customer sprite
    r(80,69,83,2,'9d6e46',True)
    for x,w in [(82,8),(93,7),(104,7),(146,8),(156,6)]:
        r(x,65,w,4,'b97e51',True);r(x+1,64,w-2,1,'f4dcab',True)
    r(80,72,83,9,'b9915e',True)
    # Lower counter carved panels / trim
    r(76,82,91,3,'a6784c');r(77,85,89,7,'775039')
    for x in range(80,164,14):
        r(x,86,11,5,'ae8056');r(x+1,87,9,3,'8c6346')
    r(75,92,93,2,'51372e')
    # right lattice display
    r(174,52,19,26,'77523a');r(176,54,15,22,'bc9d6b',True)
    for x in range(179,190,4):r(x,54,1,22,'79533a')
    for y in range(57,76,4):r(176,y,15,1,'79533a')
    r(172,78,23,2,'ad8057')
    # Small kitchen alcoves on either side, wood joinery and hand-cut stone trim.
    for xx in (44,70,169,194):
        r(xx,41,1,46,'a48360');r(xx,87,2,2,'674939')
    for xx in (9,219):
        r(xx-5,36,22,3,'8b7966');r(xx-6,35,24,1,'b9a58a')
    for xx in range(81,164,15):
        r(xx,83,11,1,'c6a16c')
    # A small set of bamboo steamers at the back of the kitchen.
    for xx in (83,91,149,157):
        r(xx,65,6,2,'ba8b51',True);r(xx,64,6,1,'e9c789',True)
        r(xx+1,62,4,2,'a57240',True);r(xx+1,62,4,1,'edd1a0',True)
    # Warm little light under the eaves and brass door hardware.
    r(70,43,2,4,'8a6845');r(69,46,4,5,'694b35');r(70,47,2,3,'e3bd79',True)
    r(169,43,2,4,'8a6845');r(168,46,4,5,'694b35');r(169,47,2,3,'e3bd79',True)
    # Warm timber lattice over the transom and small decorative brackets.
    for xx in (47,69,171,194):
        r(xx-1,41,3,2,'6c4c38');r(xx,43,2,1,'9e7650')
    # Timber base at the corners and small tile accents under white plaster.
    for xx in (0,204):
        for yy in range(78,93,5):
            for dx in range(0,34,9):
                if dx+xx<239:r(xx+dx,yy,3,1,'c2b29b')
    # engraved medallion on the door, no text baked into the art
    r(50,66,15,2,'34463f')
    # step and street, preserve pavement perspective
    r(38,96,164,3,'b2a18c');r(37,99,166,2,'877a6b')
    # subtle stone segmentation
    for x in range(42,202,15):r(x,96,1,3,'85776b')
    im.save(root/('fachada_hefang'+suffix+'.png'))
# Original NPCs use black one-pixel outlines and broad solid forms, 80px canvas.
def guest(kind,smile):
    im=Image.new('RGBA',(80,80));d=ImageDraw.Draw(im)
    ink='#191510'; skin,shadow,coat,lapel={
        'critico':('#b5b3ad','#888781','#597064','#9aaf9f'),
        'chef':('#e2b58b','#ba886a','#d9d0b9','#a7654f'),
        'coleccionista':('#ceb08b','#a1866b','#6c7897','#a9b7c4'),
        'fotografo':('#bba68e','#98806b','#92704d','#c9af78'),
        'comerciante':('#d5a475','#aa7758','#955748','#d1aa6d'),
    }[kind]
    def poly(p,c):d.polygon(p,fill=c,outline=ink)
    def rect(x,y,w,h,c):d.rectangle((x,y,x+w-1,y+h-1),fill=c)
    poly([(29,50),(51,50),(58,58),(63,73),(62,79),(17,79),(17,72),(22,58)],coat)
    poly([(29,52),(38,61),(31,68),(26,57)],lapel);poly([(51,52),(42,61),(49,68),(54,57)],lapel)
    rect(38,61,4,19,'#e3d9c5');rect(39,67,2,2,ink);rect(39,73,2,2,ink)
    if kind=="critico":
        poly([(24,39),(20,16),(23,10),(37,22),(45,22),(57,10),(60,15),(58,39),(53,49),(44,54),(34,54),(25,48)],skin)
        d.polygon([(23,16),(26,17),(32,24),(25,26)],fill=shadow);d.polygon([(56,16),(48,25),(55,26)],fill=shadow)
    elif kind=="chef":
        d.ellipse((18,19,62,54),fill=skin,outline=ink)
        d.ellipse((15,29,25,43),fill=shadow,outline=ink);d.ellipse((55,29,65,43),fill=shadow,outline=ink)
    elif kind=="fotografo":
        skin="#95ae78";shadow="#688755"
        poly([(21,41),(19,32),(24,23),(28,19),(35,19),(39,25),(44,25),(48,19),(55,19),(61,26),(61,41),(55,49),(46,54),(34,54),(24,49)],skin)
    elif kind=="coleccionista":
        d.ellipse((18,13,32,29),fill=shadow,outline=ink);d.ellipse((49,13,63,29),fill=shadow,outline=ink)
        d.ellipse((20,21,60,55),fill=skin,outline=ink)
        d.polygon([(24,29),(35,29),(40,35),(36,41),(25,39)],fill="#806853")
        d.polygon([(56,29),(45,29),(40,35),(44,41),(55,39)],fill="#806853")
    else:
        skin="#e2dac8";shadow="#b8b0a2"
        d.ellipse((16,14,31,29),fill="#48423c",outline=ink);d.ellipse((49,14,64,29),fill="#48423c",outline=ink)
        d.ellipse((20,20,60,55),fill=skin,outline=ink)
        d.ellipse((27,29,38,42),fill="#51483f");d.ellipse((43,29,54,42),fill="#51483f")
    rect(26,43,3,5,shadow);rect(50,48,3,3,shadow)
    for x in (30,45):
        if kind=='critico':
            d.rectangle((x-3,31,x+7,40),outline=ink,fill='#d8d7ca');rect(x+1,33,3,5,ink)
        else:rect(x+1,33,4,6,ink);rect(x+1,33,1,1,'#fff5e3')
    if kind=='critico':rect(38,34,4,2,ink)
    rect(38,42,4,2,'#6d504a');rect(39,44,2,2,ink)
    if smile:rect(36,47,8,1,ink);rect(37,48,6,2,'#a26257')
    else:rect(37,47,6,1,ink)
    if kind=='chef':
        poly([(22,25),(23,17),(19,14),(19,8),(25,4),(32,5),(40,2),(47,5),(55,4),(61,8),(61,15),(57,18),(57,25)],'#f0e5cf');rect(24,22,33,2,'#b4a996')
    elif kind=='critico':
        poly([(20,66),(34,63),(37,76),(24,79)],'#594139');rect(23,66,10,1,'#d9b884')
    elif kind=='fotografo':
        d.rectangle((30,63,49,74),fill='#514942',outline=ink);d.ellipse((37,65,45,72),fill='#94a9b3',outline=ink);rect(32,64,4,2,'#d8c6a2')
    elif kind=='coleccionista':
        poly([(52,62),(59,65),(60,76),(50,77),(47,67)],'#a56d47')
    else:
        d.rectangle((21,64,35,78),fill='#b78c58',outline=ink);rect(23,65,10,2,'#e0bd8d')
    return im
for k in ('critico','chef','coleccionista','fotografo','comerciante'):
    for smile in (False,True):guest(k,smile).save(root/('cliente_'+k+('_saludo' if smile else '')+'.png'))
# Rewards: glazed ceramic award, small gold plaque. Pixel art, same scale as existing stall decor.
for n in range(1,4):
    im=Image.new('RGBA',(19,10));d=ImageDraw.Draw(im)
    d.rectangle((0,0,18,9),fill='#633e2d');d.rectangle((1,1,17,8),fill='#b68c55');d.rectangle((2,2,16,7),fill='#e8c787')
    for x in ([9] if n==1 else [6,12] if n==2 else [4,9,14]):
        d.line((x-2,4,x+2,4),fill='#995f36');d.line((x,2,x,6),fill='#995f36');d.point((x,4),fill='#ffedb5')
    im.save(root/f'placa_{n}.png')
# Two small rewards. Warm porcelain and copper have clear silhouettes.
im=Image.new('RGBA',(14,19));d=ImageDraw.Draw(im)
d.polygon([(5,1),(9,1),(9,5),(12,9),(12,15),(10,17),(4,17),(2,15),(2,9),(5,5)],fill='#e8dfcf',outline='#392f29')
d.rectangle((5,2,8,3),fill='#7295a5')
d.line([(4,10),(6,8),(8,11),(10,9)],fill='#416d8b',width=1);d.line([(4,14),(7,12),(10,14)],fill='#416d8b')
d.line((3,10,3,14),fill='#fbf1d9');d.rectangle((4,16,10,17),fill='#63899b')
im.save(root/'deco_ceramica_prestigio.png')
im=Image.new('RGBA',(22,16));d=ImageDraw.Draw(im)
d.arc((2,2,15,13),180,360,fill='#51392d',width=2)
d.polygon([(4,8),(6,5),(13,5),(16,8),(18,6),(21,5),(21,7),(17,12),(15,14),(4,14),(2,11)],fill='#b78051',outline='#463326')
d.rectangle((6,4,13,5),fill='#d2a66e');d.rectangle((8,2,11,3),fill='#6b4931')
d.line((5,9,5,12),fill='#efd3a0');d.line((6,13,14,13),fill='#805333')
im.save(root/'deco_tetera_prestigio.png')
# Recipe illustrations at native plate size
for k in ('bao_osmanto','tinto_canela','tangyuan_jardin','arepa_dulce'):
    im=Image.new('RGBA',(37,37));d=ImageDraw.Draw(im)
    if k=='tinto_canela':
        d.ellipse((5,25,31,33),fill='#d9d0bc',outline='#6c5040')
        d.ellipse((25,11,34,22),fill='#eee4ce',outline='#775b48');d.ellipse((27,13,31,19),fill='#c49c6e')
        d.rounded_rectangle((9,9,28,28),radius=3,fill='#efe4d1',outline='#775b48')
        d.ellipse((9,6,28,14),fill='#81512e',outline='#5b3526')
        d.line((12,10,24,10),fill='#b97b4d');d.line((13,11,22,8),fill='#d9af71',width=2)
        d.rectangle((12,15,13,24),fill='#fcf1dd')
    else:
        d.ellipse((2,11,34,31),fill='#d2c5ae',outline='#77604a')
        d.ellipse((3,9,33,28),fill='#f4e9d3',outline='#b9a58a')
        if k=='bao_osmanto':
            for x,y in [(5,13),(16,9),(21,18)]:
                d.ellipse((x,y,x+12,y+10),fill='#f8e9c9',outline='#bda27c')
                d.line([(x+3,y+3),(x+6,y+1),(x+9,y+3)],fill='#dbc59f')
                for dx,dy in [(4,3),(6,2),(8,3)]:d.point((x+dx,y+dy),fill='#c3974f')
        elif k=='tangyuan_jardin':
            d.ellipse((6,11,30,26),fill='#d5b58b',outline='#9b845f')
            for x,y in [(8,14),(15,11),(21,15),(14,19)]:
                d.ellipse((x,y,x+7,y+6),fill='#fff1d4',outline='#bda78a')
                d.point((x+3,y+2),fill='#d9a960')
            for x,y in [(10,21),(25,20),(19,13)]:d.point((x,y),fill='#bd9045')
        else:
            for x,y in [(5,12),(15,17)]:
                d.ellipse((x,y+2,x+17,y+13),fill='#a16b35',outline='#85532c')
                d.ellipse((x,y,x+17,y+11),fill='#ddad5e',outline='#a77339')
                for dx,dy in [(3,3),(8,2),(12,5),(5,7),(10,8)]:d.point((x+dx,y+dy),fill='#aa6d36')
                d.line((x+5,y+1,x+10,y+1),fill='#f4d986')
    im.save(root/f'plato_{k}.png')
# Weather texture tiles transparent, pixel positions chosen once.
for kind in ('rain','snow'):
    im=Image.new('RGBA',(60,56));d=ImageDraw.Draw(im);rng=random.Random(31)
    for i in range(24 if kind=='rain' else 17):
        x,y=rng.randrange(2,58),rng.randrange(1,52)
        if kind=='rain':d.line((x,y,x-1,y+3),fill='#c6d8dc')
        else:d.point((x,y),fill='#f4eee3');d.point((x+1,y),fill='#d3e1e8')
    im.save(root/f'clima_{kind}.png')
