"""Tarde de costura — native pixel sprites. Run from any working directory."""
from pathlib import Path
from PIL import Image, ImageDraw
from mercado_flores import detras_del_pie
from formas import Lienzo
ROOT=Path(__file__).resolve().parents[2]
SHOP=ROOT/'assets/tienda'; FISH=ROOT/'assets/pesca'
def canvas(w,h): return Image.new('RGBA',(w,h))
def col(c): return '#'+c
def poly(im,pts,c): ImageDraw.Draw(im).polygon(pts,fill=col(c))
def rect(im,x,y,w,h,c): ImageDraw.Draw(im).rectangle((x,y,x+w-1,y+h-1),fill=col(c))
def line(im,pts,c,w=1): ImageDraw.Draw(im).line(pts,fill=col(c),width=w)
def px(im,x,y,c): im.putpixel((x,y),tuple(bytes.fromhex(c))+(255,))
def ellipse(im,box,c): ImageDraw.Draw(im).ellipse(box,fill=col(c))
def shaped(im,pts,ramp,pattern=None):
    m=Image.new('1',im.size);ImageDraw.Draw(m).polygon(pts,fill=1); b=m.getbbox()
    for y in range(b[1],b[3]):
      for x in range(b[0],b[2]):
        if not m.getpixel((x,y)): continue
        edge=any(not(0<=x+dx<m.width and 0<=y+dy<m.height and m.getpixel((x+dx,y+dy))) for dx,dy in ((1,0),(-1,0),(0,1),(0,-1)))
        h=(y-b[1])/max(1,b[3]-b[1]-1); v=(x-b[0])/max(1,b[2]-b[0]-1)
        q=0 if edge else 1 if h>.78 or v>.87 else 3 if h<.32 and v<.73 else 2
        c=ramp[q] if not pattern or edge else pattern(x,y,q,ramp)
        px(im,x,y,c)
    return m
# Saturation is local to the material, not a global filter. Each ramp has
# a deep colored shadow, clear midtone and warmer light, like the existing game.
DENIM=['25334f','3d578f','6488c0','a2bbdf']
OCHRE=['774425','b37132','e1a84c','f5ce7b']
CHERRY=['682b40','a53e50','d26869','f3a092']
MOSS=['294b3c','427650','6ca86c','add197']
LILAC=['49365f','8057a0','ae83c7','d6b8e6']
AQUA=['22515b','348d93','66b9b3','a1dad0']
GOLD=['614224','a97531','d9ab4f','f6d884']
LIN=['665044','b59973','e2cca4','fff0cf']
def stitch(x,y,q,r):
    if (x+y)%7==0 or (x-y)%7==0: return r[max(1,q-1)]
    if (x+y)%7==1 and (x-y)%7==1:return r[3]
    return r[q]
def jacket(mantou,sitting):
    im=canvas(96,96)
    if not mantou and not sitting:
        # Torso follows actual marks x40/53, sleeves meet original hands at y56.
        shaped(im,[(40,43),(52,43),(54,46),(55,52),(53,61),(40,61),(38,53),(39,46)],DENIM,stitch)
        shaped(im,[(40,44),(37,46),(35,53),(36,55),(39,56),(41,51),(41,46)],OCHRE,stitch)
        shaped(im,[(52,44),(55,46),(57,52),(57,55),(54,56),(52,51)],DENIM,stitch)
        line(im,[(37,54),(39,55)],'f6d884'); line(im,[(54,54),(56,54)],'c28b42')
    elif not mantou:
        shaped(im,[(40,43),(52,43),(56,46),(58,50),(62,52),(63,58),(57,60),(43,61),(36,58),(36,52)],DENIM,stitch)
        shaped(im,[(40,44),(37,48),(31,53),(34,57),(38,56),(43,50),(43,45)],OCHRE,stitch)
        shaped(im,[(53,44),(57,48),(61,49),(63,53),(61,55),(56,52),(51,49)],DENIM,stitch)
        line(im,[(33,54),(36,55)],'f6d884')
    elif not sitting:
        shaped(im,[(43,43),(53,43),(55,48),(56,58),(54,65),(41,65),(39,58),(40,49)],DENIM,stitch)
        shaped(im,[(43,44),(40,46),(37,53),(36,59),(39,60),(42,55),(44,49)],OCHRE,stitch)
        shaped(im,[(53,44),(56,47),(58,53),(59,58),(56,60),(53,55),(52,49)],DENIM,stitch)
        line(im,[(37,58),(39,59)],'f6d884');line(im,[(56,58),(58,58)],'c28b42')
    else:
        shaped(im,[(43,43),(53,43),(55,49),(57,58),(60,64),(58,66),(39,66),(38,62),(41,52)],DENIM,stitch)
        shaped(im,[(43,44),(40,47),(38,53),(35,59),(38,61),(43,57),(45,49)],OCHRE,stitch)
        # Mantou's crossing forearm: a curved sleeve ends before the white hand.
        shaped(im,[(51,44),(55,47),(55,52),(52,56),(47,60),(44,59),(43,56),(48,53),(50,48)],DENIM,stitch)
        line(im,[(45,58),(47,59)],'c28b42')
        # Expose actual hand below the diagonal.
        ImageDraw.Draw(im).polygon([(43,59),(46,60),(47,61),(46,63),(42,64),(40,62)],fill=(0,0,0,0))
    cx=47 if mantou else 46
    # Contrast lining follows neck, front fastening and contrast fabric pocket.
    line(im,[(cx-5,44),(cx-1,47),(cx+3,44)],'ead3a6')
    line(im,[(cx,48),(cx,58 if not sitting else 55)],'25334f')
    for y in [49,53,57]:
      if im.getpixel((cx+1,y))[3]: px(im,cx+1,y,'f6d884')
    if not sitting:
      shaped(im,[(cx+3,54),(cx+6,54),(cx+6,58),(cx+4,59),(cx+3,58)],OCHRE)
      line(im,[(cx+3,54),(cx+6,54)],'f5ce7b')
      line(im,[(41,60 if not mantou else 64),(53,60 if not mantou else 64)],'a2bbdf')
    if not mantou and sitting:
      l=Lienzo(96,96);l._usar(im); im=detras_del_pie(l).img
    return im
def head(m):
    im=canvas(96,96); dy=2 if m else 0; dx=1 if m else 0
    def p(a): return [(x+dx,y+dy) for x,y in a]
    # Small fabric bonnet (not a full hood), visible ears with folded side seams.
    shaped(im,p([(31,15),(33,10),(38,6),(46,4),(54,6),(60,11),(63,17),(60,20),(54,18),(47,18),(38,20),(32,19)]),CHERRY,stitch)
    shaped(im,p([(31,16),(38,15),(46,14),(54,15),(63,17),(62,20),(54,19),(46,18),(38,20),(32,20)]),LIN)
    line(im,p([(37,10),(41,8),(47,7),(52,8)]),'f3a092')
    # Brass pin and folded honey-yellow scrap
    shaped(im,p([(51,7),(57,5),(60,8),(57,12),(52,11)]),GOLD)
    line(im,p([(52,9),(58,8)]),'efcc88');px(im,56+dx,8+dy,'f2e4c5')
    return im
def lace(m,s):
    im=canvas(96,96);cx=48 if m else 46
    # Curved detachable collar, scalloped hem; each lobe follows the neck.
    shaped(im,[(cx-10,43),(cx-7,42),(cx-4,44),(cx,46),(cx+4,44),(cx+7,42),(cx+10,43),(cx+9,46),(cx+6,49),(cx+3,49),(cx,51),(cx-3,49),(cx-6,49),(cx-9,46)],LIN)
    for x,y in [(-7,45),(-4,47),(0,48),(4,47),(7,45)]: px(im,cx+x,y,'fff0cf')
    # Tiny cross-stitch at front, below chin.
    line(im,[(cx-1,47),(cx+1,49)],'416a9f');line(im,[(cx+1,47),(cx-1,49)],'416a9f')
    return im
WOOD=['35231d','765039','ab7751','dcb584']; IRON=['221d2a','3a3b45','61636a','a9a19b']
def spool(im,x,y,w,h,r):
    shaped(im,[(x,y),(x+w-1,y),(x+w-1,y+2),(x+w-2,y+3),(x+w-2,y+h-3),(x+w-1,y+h-2),(x+w-1,y+h-1),(x,y+h-1),(x,y+h-2),(x+1,y+h-3),(x+1,y+3),(x,y+2)],r)
    for yy in range(y+4,y+h-2,2):line(im,[(x+1,yy),(x+w-2,yy-1)],r[1])
    line(im,[(x+1,y+1),(x+w-2,y+1)],'dcb584')
def sewing(frame=0):
    im=canvas(40,45)
    # Wooden treadle table, iron legs and pedal.
    shaped(im,[(3,25),(37,25),(38,30),(35,32),(4,32),(2,30)],WOOD)
    shaped(im,[(6,31),(10,31),(10,39),(13,41),(13,43),(4,43),(4,41),(6,39)],IRON)
    shaped(im,[(30,31),(34,31),(34,39),(36,41),(36,43),(27,43),(27,41),(30,39)],IRON)
    line(im,[(9,36),(31,36)],'3a3b45'); shaped(im,[(14,39),(25,39),(27,41),(13,41)],IRON)
    for x in range(15,26,3):px(im,x,40,'a9a19b')
    # Machine base, curved C silhouette with open needle area.
    shaped(im,[(7,22),(31,22),(33,24),(33,26),(6,26),(6,24)],IRON)
    shaped(im,[(9,5),(24,5),(29,8),(31,14),(31,22),(25,23),(22,21),(22,14),(21,12),(14,12),(13,16),(8,16),(7,12),(7,8)],MOSS)
    line(im,[(10,7),(23,7),(27,10)],'e8c66b')
    line(im,[(11,10),(18,10)],'ba9146')
    # Handwheel spokes; needle bobbin and fabric under presser foot
    ellipse(im,(28,8,37,17),'35231d'); ellipse(im,(29,9,36,16),'ba9146');ellipse(im,(30,10,35,15),'3a3b45')
    line(im,[(30,12),(35,12)] if frame==0 else [(32,10),(32,15)],'dcb584')
    line(im,[(11,16),(11,21 if frame else 20)],'a9a19b');line(im,[(9,21),(12,21)],'a9a19b')
    shaped(im,[(6,21),(15,20),(18,23),(14,27),(7,26)],CHERRY,stitch)
    spool(im,17,0,7,6,GOLD)
    line(im,[(20,5),(15,8),(11,14)],'dcb584')
    # Drawer with brass pull.
    rect(im,25,27,9,3,'765039'); rect(im,28,28,3,1,'efcc88')
    return im
def basket(frame=0):
    im=canvas(30,34)
    # Wicker handle and oval mouth.
    line(im,[(5,19),(5,12),(8,7),(15,5),(22,7),(25,12),(25,19)],'573a29',3)
    line(im,[(5,17),(6,11),(9,8),(15,6),(21,8),(24,12)],'dcb584')
    ellipse(im,(2,14,27,25),'35231d');ellipse(im,(3,15,26,23),'765039')
    # Yarn balls, winding in contrasting two-pixel bands.
    for box,r in [((4,10,15,21),LILAC),((13,8,25,21),AQUA),((10,15,20,25),OCHRE)]:
      ellipse(im,box,r[0]); x0,y0,x1,y1=box;ellipse(im,(x0+1,y0+1,x1-1,y1-1),r[2])
      for y in range(y0+3,y1-1,3):line(im,[(x0+2,y),(x1-2,y-1)],r[1]);line(im,[(x0+3,y-1),(x1-3,y-2)],r[3])
    line(im,[(18,13),(23,2)],'a67c48');px(im,23,2,'efcc88');line(im,[(14,12),(10,2)],'a67c48');px(im,10,2,'efcc88')
    shaped(im,[(1,20),(28,20),(26,29),(23,32),(6,32),(3,29)],WOOD)
    for y in [23,26,29]:
      for x in range(4,26,4):
       if im.getpixel((x,y))[3]:line(im,[(x,y),(x+1,y-1)],'dcb584')
    line(im,[(3,21),(26,21)],'dcb584')
    line(im,[(20,15),(24,18),(25,23),(27,25+frame)],'a1dad0')
    return im
def quilt(frame=0):
    im=canvas(38,38)
    line(im,[(6,0),(6,8),(31,8),(31,0)],'765039',2)
    shaped(im,[(1,8),(36,8),(36,11),(1,11)],WOOD)
    # Hanging sampler; diagonal patchwork blocks; hem bends by one pixel.
    shaped(im,[(4,12),(33,12),(33,33+frame),(29,35),(8,35),(4,33)],LIN)
    for j in range(3):
      for i in range(4):
        x=6+i*6;y=14+j*6;r=[DENIM,CHERRY,GOLD,MOSS][(i+j*3)%4]
        rect(im,x,y,6,6,r[1]);poly(im,[(x,y),(x+5,y),(x,y+5)],r[3])
        if (i+j)%2:poly(im,[(x+5,y),(x+5,y+5),(x,y+5)],r[2])
        px(im,x+2,y+2,'fff0cf')
        if (i+j)%3==1: px(im,x+3,y+3,r[1])
    line(im,[(6,32),(31,32)],'a53e50')
    for x in range(7,32,3):px(im,x,34,'f2e4c5')
    return im
def eye(im,x,y):
    ellipse(im,(x-1,y-1,x+2,y+2),'3b2d33');px(im,x,y,'f4dfc4');px(im,x+1,y+1,'1d1c27')
def rasbora():
    im=canvas(46,25); fins=['64384a','a94756','d96d63','f5ac87']
    shaped(im,[(33,11),(44,5),(42,12),(44,19),(33,15)],fins)
    shaped(im,[(17,8),(22,1),(27,5),(28,9)],fins)
    shaped(im,[(21,17),(27,23),(30,17)],fins)
    shaped(im,[(1,12),(4,8),(11,5),(19,4),(27,6),(34,10),(37,12),(34,15),(28,19),(16,20),(7,18),(3,15)],['633e3a','c47a4f','efa56b','f9d69f'])
    # Harlequin's unmistakable triangular dark patch.
    poly(im,[(19,7),(32,10),(35,13),(30,15),(21,18),(23,13)],'313b55');line(im,[(20,7),(30,10)],'64678a')
    line(im,[(7,7),(13,6),(18,6)],'f5e1b1');line(im,[(8,15),(12,17),(18,18)],'f0b98b')
    shaped(im,[(12,12),(20,14),(17,18),(13,15)],fins)
    eye(im,5,11);px(im,1,13,'4a363d')
    return im
def rainbow():
    im=canvas(53,38); fin=['34495e','648ba1','aac9cd','f1d5aa']
    shaped(im,[(35,17),(51,8),(46,17),(51,28),(36,21)],fin);line(im,[(39,17),(49,10)],'ac5b79');line(im,[(40,21),(49,26)],'ac5b79')
    shaped(im,[(15,14),(23,3),(28,5),(31,15)],fin);line(im,[(23,3),(28,13)],'ac5b79')
    # Thread-like extensions, not a generic fan tail.
    for a,b in [((27,12),(42,1)),((30,14),(47,3)),((22,23),(37,36)),((26,22),(44,34)),((29,21),(48,30))]:
      line(im,[a,b],'39444c');line(im,[a,((a[0]+b[0])//2,(a[1]+b[1])//2)],'d1b4b9')
    shaped(im,[(1,19),(5,15),(12,14),(19,12),(28,13),(37,16),(39,18),(37,21),(27,23),(16,24),(7,22),(2,21)],['254e60','397c9d','77b8ca','c1e0d4'])
    for x in range(10,33,3):
      line(im,[(x,16),(x+1,20)],'5090ac')
    line(im,[(8,16),(16,15),(26,15),(33,17)],'d6ead6');line(im,[(8,21),(15,22),(25,21)],'d68e93')
    shaped(im,[(12,19),(21,20),(19,23)],['69374b','ae536f','db8591','f8b7ad'])
    eye(im,5,18);return im
def pleco():
    im=canvas(53,28)
    black=['232837','343c50','69758d','b9bdc3']; ivory=['343847','b8aa90','eadcc1','fff4d9']
    def stripes(x,y,q,r):return black[1 if q<3 else 2] if (x+int(y*.55))%8<3 else r[q]
    shaped(im,[(37,14),(51,6),(49,14),(51,22),(37,18)],ivory,stripes)
    shaped(im,[(17,9),(23,1),(30,4),(36,13)],ivory,stripes)
    shaped(im,[(9,17),(18,23),(24,26),(26,21),(18,15)],ivory,stripes)
    shaped(im,[(1,16),(4,11),(11,8),(21,8),(30,11),(40,14),(42,16),(39,18),(31,19),(23,21),(13,22),(5,20),(1,19)],ivory,stripes)
    shaped(im,[(12,14),(18,16),(25,25),(20,26),(14,23),(10,18)],ivory,stripes)
    ellipse(im,(2,17,7,20),'343c50');line(im,[(3,18),(6,18)],'b8aa90')
    eye(im,8,12);px(im,9,11,'f1e5c8')
    return im
def store(name,im): im.save(SHOP/f'{name}.png')
def deco(id,fun,n):
    store('deco_'+id,fun()); images=[fun(i) for i in range(n)];w,h=images[0].size;sheet=canvas(w*n,h)
    for i,im in enumerate(images):sheet.paste(im,(i*w,0))
    store('anim_'+id,sheet)
if __name__=='__main__':
    for m in [False,True]:
      for s in [False,True]:
        suffix=('_mantou' if m else '')+('_sentado' if s else '')
        store('acc_chaqueta_retazos'+suffix,jacket(m,s))
        store('acc_cuello_bordado'+suffix,lace(m,s))
      store('acc_cofia_costura'+('_mantou' if m else ''),head(m))
    deco('maquina_costura',sewing,2);deco('cesta_lana',basket,2);deco('manta_retazos',quilt,2)
    for id,f in [('rasbora_arlequin',rasbora),('arcoiris_hilo',rainbow),('pleco_cebra',pleco)]:f().save(FISH/f'pez_{id}.png')
