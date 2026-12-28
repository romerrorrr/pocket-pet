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
    rng=random.Random(28)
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
    # Jiangnan roof with layered slate tiles, raised ridge ends and exposed bracket work.
    poly([(28,27),(33,30),(42,30),(51,25),(60,21),(179,21),(189,25),(198,30),(207,30),(212,27),(207,34),(201,37),(39,37),(33,34)],'343a40')
    poly([(33,29),(43,31),(53,26),(62,23),(177,23),(187,26),(197,31),(207,29),(200,35),(40,35)],'58646b')
    for j,(yy,left,right) in enumerate([(24,62,178),(27,54,186),(30,47,193),(33,40,200)]):
        r(left,yy,right-left,1,'788087')
        for x in range(left+(j%2)*3,right-2,6):
            r(x,yy+1,4,1,'606971');r(x+4,yy,1,3,'3b444b');r(x,yy+2,4,1,'4f5960')
    poly([(57,22),(57,19),(53,16),(55,16),(62,20),(178,20),(185,16),(187,16),(183,19),(183,22)],'454c52')
    r(62,19,116,1,'85827a');r(62,21,116,1,'34373c')
    for x in (57,179):
        r(x,18,3,2,'757c7d');r(x+1,17,2,1,'58636a')
    r(37,36,166,2,'30343a')
    for x in range(40,200,5):
        r(x,36,3,1,'777b79');r(x+1,37,2,1,'565b60')
    r(40,38,160,3,'4f382e');r(42,39,156,1,'946b47')
    # Ornate bracket ends above each wooden column
    for x in (44,71,168,195):
        r(x-3,40,7,2,'795037');r(x-2,42,5,2,'a77a4d');r(x-1,44,3,2,'5b4132')
    for x in range(79,163,8):
        r(x,41,5,1,'a37b54');r(x+1,42,3,1,'624536')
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
    # Wood grain and inlay on the door and counter.
    for yy in (75,83):
        r(52,yy+1,11,3,'345b57');r(53,yy+1,9,1,'709185')
        r(55,yy+2,5,1,'97aea0')
    r(49,65,18,1,'cca474');r(50,67,16,1,'7b9f90')
    for x in range(81,164,14):
        r(x+2,87,6,1,'c09461');r(x+2,89,6,1,'6e4a38')
        r(x+5,88,1,1,'d1ad76')
    # Recessed kitchen with tilework, a back wall and a darker rim to show the depth.
    r(79,58,85,4,'745039',True);r(80,62,83,17,'ad895f',True)
    for yy in (65,71,77):
        r(82,yy,79,1,'c6a67b',True)
        for xx in range(82+(yy%2)*3,160,7):r(xx,yy+1,1,4,'96754f',True)
    r(80,61,2,19,'5a4235',True);r(161,61,2,19,'715139',True)
    r(82,63,2,17,'d5b27e',True);r(158,63,2,17,'bf9768',True)
    # Back shelves at the edges, allowing the pet's face to remain clear.
    for xx in (84,142):
        r(xx,68,16,2,'765039',True);r(xx,68,16,1,'d0a16a',True)
    for xx,jar in ((84,'c5b1a0'),(89,'a99372'),(94,'b77c50'),(142,'bd9972'),(147,'cbba91'),(153,'9b8c6f')):
        r(xx,64,4,4,jar,True);r(xx+1,63,2,1,'e7d0a2',True);r(xx,67,4,1,'735942',True)
    # Layered kitchen shelves, small bowls, jars and a copper tea urn.
    r(80,59,83,1,'7c573c',True)
    for x in (85,97,141,153):
        r(x,62,4,1,'f3dfae',True);r(x+1,63,2,2,'ac804b',True)
    for x in (96,144):
        r(x,73,5,4,'6d4a35',True);r(x+1,72,3,1,'d0a064',True);r(x+1,73,1,3,'bc8e54',True)
    r(79,80,85,2,'edc28c',True);r(79,82,85,1,'7b5538')
    # Fabric doorway panels: cream stitched border, a tiny steaming bowl motif.
    for xx in (49,59):
        r(xx,51,8,13,'6c8c80');r(xx,51,8,1,'b7c4aa')
        r(xx,62,8,1,'b3b69c');r(xx+7,52,1,11,'41665f')
        r(xx+1,57,5,1,'e8d6ad');r(xx+2,58,3,1,'e8d6ad')
        r(xx+3,55,1,1,'e8d6ad');r(xx+4,54,1,1,'e8d6ad')
    # A deeper sign frame, raised gold corners, simple carved ornament at each end.
    r(90,44,59,13,'573c30');r(92,45,55,11,'b18a58')
    r(94,47,51,7,'3d3229');r(95,48,49,5,'4c392a')
    for x in (92,144):
        r(x,46,2,2,'e0bd7c');r(x,53,2,2,'d4ab6b')
    # Side buildings: exposed brick set into plaster, timber window ledges.
    for ox in (0,201):
        for x,y,w in [(ox+2,41,7),(ox+25,43,8),(ox+6,91,8),(ox+28,86,5)]:
            r(x,y,w,2,'b5a48c');r(x+1,y, max(1,w-2),1,'e4d7bc')
        for yy in (74,84,92):
            r(ox,yy,39,1,'8d8277')
            for xx in range(ox+(yy%5),ox+38,8): r(xx,yy+1,1,3,'b6aa96')
    # Recessed window sills; the purchased kettle and vase sit on these ledges.
    r(3,70,28,2,'98785a');r(4,70,26,1,'cfb18a')
    r(171,78,25,2,'815f43');r(172,78,23,1,'c8a471')
    # A little diagonal cobblestone edging and shadows under the shop.
    for x in range(3,238,9):
        r(x,103,6,1,'91887d');r(x+3,107,5,1,'c1b5a2')
        if x%3==0:r(x,108,1,3,'80776d')
    # step and street, preserve pavement perspective
    r(38,96,164,3,'b2a18c');r(37,99,166,2,'877a6b')
    # subtle stone segmentation
    for x in range(42,202,15):r(x,96,1,3,'85776b')
    im.save(root/('fachada_hefang'+suffix+'.png'))
# Individual native 80px portraits, 1px contours and limited local palettes.
def guest(kind,smile):
    im=Image.new('RGBA',(80,80));d=ImageDraw.Draw(im)
    ink='#211b19'
    def poly(p,c,line=ink):d.polygon(p,fill=c,outline=line)
    def rect(x,y,w,h,c):d.rectangle((x,y,x+w-1,y+h-1),fill=c)
    def ell(x,y,w,h,c,line=None):d.ellipse((x,y,x+w-1,y+h-1),fill=c,outline=line)
    def line(p,c,w=1):d.line(p,fill=c,width=w)
    def eye(x,y,c='#2c2725'):
        rect(x,y,4,5,c);rect(x,y,1,1,'#fbf0d7')
        rect(x+1,y+5,2,1,c)
    def mouth(x,y):
        rect(x-2,y,5,1,ink)
        if smile: rect(x-1,y+1,3,1,'#bc766b');rect(x,y+2,1,1,ink)
    if kind=='critico':
        # An upright grey cat in a tailored moss-green overcoat and a wine scarf.
        poly([(28,48),(52,48),(61,56),(65,69),(63,78),(17,78),(15,69),(20,56)],'#526b61')
        poly([(20,58),(27,57),(31,68),(25,77),(17,77),(16,69)],'#3d514c')
        poly([(53,52),(59,56),(64,69),(62,77),(54,77),(52,61)],'#3d514c')
        poly([(29,50),(40,61),(50,50),(54,57),(47,67),(40,64),(33,67),(26,57)],'#a0afa0')
        poly([(32,54),(40,57),(49,53),(48,60),(43,64),(44,77),(38,77),(38,63),(33,61)],'#865755')
        line([(34,57),(40,60),(46,57)],'#bb8074');rect(39,65,3,10,'#ad746a')
        for y in (67,73):rect(46,y,2,2,'#d3b174')
        rect(22,70,7,1,'#99aa90')
        poly([(25,44),(22,31),(21,15),(24,10),(35,21),(45,21),(57,10),(60,14),(59,33),(55,45),(48,52),(35,53),(27,49)],'#b8b6b0')
        poly([(22,15),(26,17),(31,24),(24,27)],'#8b8583',None);poly([(57,15),(50,23),(57,26)],'#8b8583',None)
        poly([(22,32),(26,30),(28,40),(33,48),(39,52),(34,52),(28,48),(25,43)],'#91908a',None)
        poly([(28,25),(32,24),(35,28),(31,29)],'#d7d4c9',None)
        line([(38,22),(39,27),(40,28)],'#817f7c');line([(47,23),(45,27)],'#84827d')
        for x in (28,44):
            poly([(x,31),(x+8,31),(x+10,33),(x+10,38),(x+8,40),(x,40),(x-2,38),(x-2,33)],'#e1dfd0','#3e3833')
            rect(x+2,33,3,4,'#272827');rect(x+2,33,1,1,'#fff5df');rect(x-1,32,2,1,'#f7eed8')
        rect(38,34,5,2,'#55483c')
        ell(31,41,18,10,'#ded7c9');rect(38,42,4,2,'#755553');rect(39,44,2,1,ink);mouth(40,47)
        for x in (26,49):line([(x,42),(x+4,43)],'#777670');line([(x,45),(x+4,45)],'#777670')
        # pocket notebook with brass clasp and pencil, held in one paw
        poly([(23,63),(35,60),(41,73),(28,77)],'#58443b')
        poly([(25,63),(34,61),(38,73),(28,75)],'#e5cba0',None)
        poly([(23,63),(32,62),(37,74),(28,77)],'#826044')
        line([(26,65),(33,64)],'#c6a476');line([(28,68),(33,67)],'#ae8a5c')
        rect(35,69,3,2,'#d3b06a');line([(34,62),(40,71)],'#ad7546');rect(38,69,2,2,'#e2c38c')
        ell(18,67,7,7,'#aaa6a0',ink)
        # watch chain on the opposite lapel
        line([(50,64),(51,67),(54,69),(57,67)],'#d9b87a');rect(54,69,2,2,'#ceb16d')
    elif kind=='chef':
        # Capybara-like chef with broad muzzle, folded hat, neckerchief and apron.
        poly([(25,48),(54,48),(61,55),(64,75),(59,78),(20,78),(16,73),(20,56)],'#e5ddc7')
        poly([(19,57),(25,55),(29,75),(20,77),(17,73)],'#b5ad9d',None)
        poly([(52,52),(58,56),(63,73),(59,77),(53,76)],'#c7bea9',None)
        poly([(31,53),(48,53),(47,59),(40,63),(33,59)],'#a45b4b')
        rect(39,59,3,8,'#bd7761');rect(39,66,2,1,'#7c483f')
        poly([(27,61),(51,61),(55,77),(25,77)],'#b9c8ba','#746c5b')
        rect(29,63,20,2,'#d8ded0');rect(32,68,15,7,'#8ea89a');rect(33,69,13,1,'#d1dccc')
        for y in (60,66):rect(23,y,2,2,'#947f68')
        # rounded warm fur, tiny ears and square nose
        ell(18,24,44,31,'#d5a77e',ink);ell(15,27,11,13,'#a87960',ink);ell(55,27,11,13,'#a87960',ink)
        ell(18,30,6,7,'#d5a188');ell(57,30,6,7,'#d5a188')
        poly([(21,34),(24,38),(26,47),(32,52),(41,54),(31,54),(24,50),(20,44)],'#b18162',None)
        ell(27,37,27,16,'#e9c6a2');eye(29,31);eye(47,31)
        rect(35,28,4,1,'#987252');rect(46,28,4,1,'#987252')
        poly([(36,40),(44,40),(45,43),(42,46),(38,46),(35,43)],'#78513c')
        rect(36,40,5,1,'#ad8061');mouth(40,48)
        rect(25,43,3,1,'#cd967e');rect(52,43,3,1,'#cd967e')
        poly([(22,25),(23,18),(18,14),(18,9),(22,5),(31,5),(36,2),(44,2),(49,5),(57,5),(62,10),(62,15),(57,19),(57,25)],'#f1e9d3')
        poly([(20,10),(22,14),(27,16),(27,21),(54,21),(59,13),(59,17),(56,20),(56,24),(23,24),(23,18),(19,15)],'#c9c4b4',None)
        for xx in (30,40,50):line([(xx,7),(xx-2,12),(xx,17)],'#d6cfbe')
        rect(23,23,34,2,'#ad9d84');rect(25,24,30,1,'#e0d5bd')
        # wooden tasting spoon
        ell(51,60,10,12,'#9e754e',ink);ell(53,62,6,7,'#c4935d');line([(53,69),(48,77)],'#65472f',3)
        ell(48,69,7,7,'#d8ac84',ink)
    elif kind=='coleccionista':
        # Raccoon, indigo cardigan, patterned scarf, gift wrapped in cloth.
        poly([(25,48),(53,48),(62,59),(63,75),(57,78),(19,78),(16,71),(20,58)],'#62758f')
        poly([(19,61),(25,56),(29,68),(25,77),(18,76),(17,70)],'#455a74',None)
        poly([(54,54),(61,59),(62,75),(55,78),(52,67)],'#41566f',None)
        poly([(27,52),(39,57),(52,51),(55,57),(47,64),(42,60),(42,77),(35,77),(34,64),(28,61)],'#bf9f72')
        for x,y in [(31,55),(47,55),(36,59),(39,64),(38,71)]:rect(x,y,2,2,'#e9d4a5')
        ell(18,13,15,17,'#8e7868',ink);ell(48,13,15,17,'#8e7868',ink);ell(21,16,9,10,'#d1b49a');ell(51,16,9,10,'#d1b49a')
        poly([(21,32),(24,25),(32,20),(46,20),(56,26),(60,35),(57,46),(50,52),(30,54),(23,46)],'#bba28b')
        poly([(23,29),(31,27),(38,31),(39,36),(35,41),(25,40),(21,36)],'#665b58',None)
        poly([(57,29),(49,27),(42,31),(41,36),(45,41),(55,40),(59,36)],'#665b58',None)
        poly([(27,41),(32,37),(40,39),(48,37),(53,42),(49,50),(40,53),(31,50)],'#ecdec5',None)
        eye(29,32);eye(47,32);rect(30,32,2,1,'#fff3da');rect(47,32,2,1,'#fff3da')
        poly([(36,42),(44,42),(43,45),(40,47),(36,45)],'#4e3e38');mouth(40,48)
        line([(30,23),(33,22),(35,25)],'#e2c7ac');line([(25,45),(28,47)],'#977c69')
        # wrapped ceramic parcel with knot, held close
        poly([(49,64),(54,60),(60,64),(62,72),(57,77),(47,76),(45,70)],'#a77761')
        line([(49,64),(57,72),(61,72)],'#d2aa8d');line([(58,64),(49,72)],'#d2aa8d')
        poly([(53,62),(49,58),(52,57),(55,60),(59,57),(61,59),(57,63)],'#e1ba97')
        ell(43,67,7,7,'#bfa48c',ink)
    elif kind=='fotografo':
        # Frog with a fisherman's vest, round cheeks, brass-and-leather camera.
        poly([(25,48),(55,48),(62,57),(63,74),(59,78),(20,78),(16,72),(20,57)],'#987b52')
        poly([(18,60),(26,55),(28,75),(20,77),(17,71)],'#6f654a',None)
        poly([(53,52),(60,57),(62,73),(55,76),(52,63)],'#74664b',None)
        poly([(28,52),(39,59),(51,52),(54,57),(50,73),(31,74),(26,57)],'#b8b090')
        line([(29,54),(37,66),(47,76)],'#55463a',2);line([(51,54),(44,65),(34,76)],'#55463a',2)
        poly([(21,39),(18,33),(20,26),(25,20),(31,19),(36,23),(39,27),(43,27),(47,22),(53,19),(59,23),(62,32),(60,41),(54,49),(45,54),(34,53),(24,48)],'#9cb784')
        poly([(21,34),(24,35),(25,43),(32,48),(39,52),(34,52),(25,48),(21,42)],'#718d62',None)
        ell(25,27,14,13,'#b9cd9a');ell(43,27,14,13,'#b9cd9a')
        eye(29,31);eye(47,31)
        ell(27,40,26,11,'#cbd7a9');rect(37,41,2,1,'#647a52');rect(43,41,2,1,'#647a52')
        if smile:line([(31,45),(35,48),(45,48),(49,45)],'#466044')
        else:line([(33,46),(47,46)],'#466044')
        rect(23,42,3,2,'#c3977d');rect(54,42,3,2,'#c3977d')
        # camera body, glass lens and visible strap hardware
        poly([(29,62),(34,62),(37,59),(46,59),(48,62),(53,62),(53,75),(29,75)],'#544d46')
        rect(30,63,22,2,'#ae9b78');rect(31,66,5,7,'#705844')
        ell(37,64,12,11,'#313a3c',ink);ell(39,66,8,7,'#728f98');ell(41,67,4,4,'#40575d');rect(40,66,2,1,'#c6d9ca')
        rect(48,63,3,2,'#e4c6a6');ell(24,67,7,8,'#a4b989',ink)
    else:
        # Panda merchant with embroidered jacket, woven satchel and folded fan.
        poly([(25,48),(54,48),(62,57),(64,73),(60,78),(19,78),(16,71),(20,57)],'#98584b')
        poly([(19,60),(26,53),(29,66),(26,77),(19,77),(17,70)],'#713f3e',None)
        poly([(53,53),(61,58),(63,72),(59,77),(53,77)],'#6e3e3a',None)
        poly([(29,51),(40,56),(51,51),(54,56),(46,64),(41,60),(42,77),(36,77),(35,64),(27,56)],'#d5b579')
        line([(31,54),(40,59),(50,54)],'#eed69c')
        for y in (64,70,75):rect(43,y,6,1,'#edcb87');rect(45,y-1,2,3,'#c99f61')
        for x,y in [(23,57),(25,60),(56,58),(54,62)]:rect(x,y,1,2,'#e2b875')
        ell(16,13,15,17,'#484442',ink);ell(49,13,15,17,'#484442',ink)
        ell(19,16,8,9,'#68605b');ell(52,16,8,9,'#68605b')
        poly([(21,31),(25,24),(32,20),(48,20),(56,25),(60,34),(57,45),(50,52),(30,54),(23,47)],'#e5ddce')
        poly([(22,34),(26,38),(27,46),(34,51),(40,53),(30,53),(23,47)],'#b8afa2',None)
        ell(26,29,13,14,'#534e49');ell(42,29,13,14,'#534e49')
        eye(31,33,'#1c1b19');eye(46,33,'#1c1b19')
        ell(33,40,14,11,'#f3e9d5');poly([(37,42),(44,42),(43,45),(40,46),(37,45)],'#4a413a');mouth(40,48)
        line([(27,44),(29,45)],'#c9a291');line([(53,44),(55,45)],'#c9a291')
        # textured rattan bag and oil-paper fan peeking out
        poly([(20,64),(33,63),(36,75),(31,78),(20,77),(18,71)],'#c09960')
        for yy in (66,69,72,75):
            line([(21,yy),(32,yy)],'#957043')
            for xx in range(22+(yy%2),32,4):rect(xx,yy+1,2,1,'#dfba7e')
        line([(22,64),(23,60),(30,60),(32,64)],'#6e533b',2)
        poly([(49,64),(51,59),(55,58),(61,61),(61,65),(55,71)],'#d6b18a')
        for x,y in [(51,61),(55,60),(59,62)]:line([(x,y),(55,70)],'#987453')
        ell(49,69,7,7,'#d7cfbf',ink)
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
# Guide seal, a native 16-pixel rosette used in every special critic screen.
im=Image.new('RGBA',(16,16));d=ImageDraw.Draw(im)
d.polygon([(6,0),(9,0),(9,2),(12,1),(14,3),(13,6),(15,6),(15,9),(13,9),(14,12),(12,14),(9,13),(9,15),(6,15),(6,13),(3,14),(1,12),(2,9),(0,9),(0,6),(2,6),(1,3),(3,1),(6,2)],fill='#ad793e',outline='#6d492f')
d.polygon([(7,2),(8,2),(8,5),(11,3),(13,4),(11,7),(14,7),(14,8),(11,8),(13,11),(11,12),(8,10),(8,14),(7,14),(7,10),(4,12),(3,10),(5,8),(2,8),(2,7),(5,7),(3,4),(4,3),(7,5)],fill='#efd28e')
d.rectangle((6,6,9,9),fill='#b17d45');d.rectangle((7,7,8,8),fill='#fff1bf')
im.save(root/'sello_guia.png')
