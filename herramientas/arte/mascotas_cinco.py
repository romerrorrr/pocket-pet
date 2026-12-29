"""Five new pets at native 26px, hand-authored pixel geometry; no generative art."""
from PIL import Image, ImageDraw
from pathlib import Path
import json
ROOT=Path(__file__).resolve().parents[2]
OUT=ROOT/'assets/mascotas'
OUT.mkdir(parents=True,exist_ok=True)
# outline, deep shade, midtone, lit tone, light fur/belly, shine, accent, second accent
PALETTES={
 'alien': {
  'verde':('263b30','417143','64a44d','8bc66a','a5d784','e9efda','5368ad','8fa6d5'),
  'lavanda':('3d304e','64517a','9a7cae','bd9bc9','d6bbdf','f7e5f6','8dba91','e5cb7d'),
  'durazno':('513337','965750','d3846a','e9ad88','f6c2a5','fff0d9','697fa6','9ab4d9'),
  'luna':('283949','3f657f','6597b7','8fc1d2','b4d9d9','eff4ea','deb36a','f7da9c'),
  'limon':('49422e','8b7b3c','c6b64d','e5d879','f3e7a0','fff5d0','718c69','b1c299'),
  'cosmico':('25243e','464775','605e9e','8986c9','a9abde','f6edda','e1ab62','fff1b0'),
 },
 'nutria':{
  'rio':('48352d','80604b','ad8059','cca47a','e8d2ad','f8e9ca','bb7771','e3ac90'),
  'cacao':('36292c','654035','8d5b43','ac7960','d6b395','f1dbc5','9c6469','cba294'),
  'miel':('49352a','957245','cea067','e8c48c','f2ddaf','fff0d4','bd8773','e5b79a'),
  'plata':('363840','666d75','929ba1','b5bfc1','e2e4d9','f8f5e9','b2828e','d3adb0'),
  'crema':('51483e','aa9476','d8c39d','e7d7b7','f6ecd7','fff9eb','c58b7d','efc5ae'),
  'perla':('39354a','77718c','b0a6c4','d6c9de','f3ebed','fff9ee','b9a2d7','e8bc83'),
 },
 'conejo':{
  'crema':('4d3d37','a88a6a','dfc5a1','f0dcbe','fff2dc','fffaf0','c78585','e6b7ae'),
  'canela':('4c332b','9c6645','cb9564','e6b585','f5dfbd','fff6e1','b97877','e4a9a0'),
  'moca':('382c30','75534c','a77d68','c39b82','e8d0b7','f9ead9','b97f86','e7b3ad'),
  'nube':('3c414c','9196a1','c1c7ce','e1e4e5','f7f5ed','fffdf3','bc8998','e9bac8'),
  'moteado':('44362f','916c53','d3b38e','ecd8b4','f9edda','fff8e9','b87e76','dbaba2'),
  'lunar':('34314b','6d6b9a','a09cc8','c3c4e1','ebe5ee','fff5df','585d93','e8bf75'),
 },
 'buho':{
  'bosque':('40322c','775740','a88155','cba36d','e8d4ac','f6e9cb','c08c44','e3b963'),
  'lechuz':('423b38','9c8b71','c9b38d','e4d3ac','f6e8d1','fff5e3','a86c42','d1a66a'),
  'nieve':('373e4b','798996','a8b7be','d7dedb','f5f3e6','fffaf0','be944f','e8c875'),
  'rojizo':('4c302b','975541','c48357','e2a670','efd2a4','fff0cf','c3974e','eacb82'),
  'ocaso':('342d43','67516c','937795','bb99ae','e0c4cf','f7e5d7','db9b6c','f0c98a'),
  'estelar':('282d47','435071','707fa4','9caacc','d9dae5','f8eedf','d6aa5d','f6dd9a'),
 },
 'armadillo':{
  'tierra':('453a32','75624e','a68b6c','c8ab86','e2c6a3','f5e4cb','bd8270','dfad90'),
  'arena':('4b4031','947e58','c5ae7e','e0c99b','e8d8b7','f7ebd0','b28a76','d8b39f'),
  'cobre':('50322d','99624f','c68b69','e0ab83','ebc9aa','f7e5c8','b67c79','e1aca0'),
  'pizarra':('363842','636674','9395a2','b2b6c0','d9d8d4','f2efdf','a78091','c8a2ae'),
  'marfil':('48443c','a3977e','cfc1a3','e3d6bc','f5ecdb','fff6e5','b68a80','dfb8a9'),
  'dorado':('4b3a2e','9b743f','c49e58','e6c77f','f0dca7','fff2d0','c18a63','f5d999'),
 }}
WIDTH={'alien':24,'nutria':28,'conejo':26,'buho':24,'armadillo':30}
H=26
# Draw using integer points only; outlines and highlights belong to the original sprite, not a resized image.
class Pix:
 def __init__(self,w,p):
  self.im=Image.new('RGBA',(w,H));self.d=ImageDraw.Draw(self.im);self.p=['#'+s for s in p];self.o=0
 def col(self,c): return self.p[c] if isinstance(c,int) else c
 def poly(self,pts,c,outline=True):
  self.d.polygon(pts,fill=self.col(c),outline=self.col(0) if outline else None)
 def ell(self,box,c,outline=True): self.d.ellipse(box,fill=self.col(c),outline=self.col(0) if outline else None)
 def line(self,pts,c,width=1): self.d.line(pts,fill=self.col(c),width=width)
 def rect(self,box,c): self.d.rectangle(box,fill=self.col(c))
 def dot(self,x,y,c): self.d.point((x,y),fill=self.col(c))
 def shift(self,dx,dy):
  im=Image.new('RGBA',self.im.size);im.paste(self.im,(dx,dy));self.im=im
 def eye(self,x,y,mode='open'):
  if mode=='blink':self.line([(x-1,y),(x+1,y)],0)
  elif mode=='happy':self.line([(x-1,y+1),(x,y),(x+1,y+1)],0)
  else:self.rect((x,y,x+1,y+2),0);self.dot(x,y,5)
 def mouth(self,x,y,happy=False):
  if happy:self.line([(x-1,y),(x,y+1),(x+1,y)],0)
  else:self.dot(x,y,0)
 def feet(self,coords,c=1):
  for x,y in coords:self.poly([(x,y-2),(x+3,y-2),(x+4,y),(x+3,y+1),(x,y+1),(x-1,y)],c)
 def coords(self):return self.im
def alien(f,p,skin):
 a=Pix(24,p);side=f>=6;sleep=f in (4,5);blink=f==2;happy=f==3;step=(f-6)%4
 if sleep:
  a.poly([(4,19),(6,16),(12,16),(14,20),(12,24),(4,24),(2,22)],2)
  a.ell((10,13+(f==5),22,24),2);a.poly([(12,15),(12,11),(9,9),(8,10),(10,13),(10,16)],2);a.ell((7,7,11,11),3);a.dot(9,9,5)
  a.poly([(19,14),(20,10),(22,9),(23,11),(22,13),(21,15)],2);a.dot(22,11,6)
  a.line([(13,18),(15,19),(17,18)],0);a.line([(19,18),(21,19)],0);a.dot(20,21,0)
  a.line([(12,23),(17,24),(20,23)],1);a.line([(4,20),(7,18),(10,19)],3)
  return a
 if side:
  # One raised knee in each stride; head bobs, antennae remain joined.
  a.feet([(7+(step in (1,2))*2,24),(14-(step in (1,2))*2,23+(step in (0,3)))],2)
  a.poly([(9,16),(14,16),(17,20),(16,23),(11,23),(8,21)],2)
  a.poly([(10,17),(7+(step%2)*3,20),(8+(step%2)*3,22),(12,20)],1)
  a.poly([(14,17),(18,19),(17,21),(14,20)],3)
  a.poly([(9,7),(7,3),(5,2),(5,1),(8,1),(10,6)],2);a.ell((4,0,8,4),3);a.dot(6,2,5)
  a.poly([(16,7),(17,3),(20,1),(21,2),(19,4),(18,8)],2);a.ell((18,0,22,4),3);a.dot(20,2,6)
  a.poly([(8,7),(11,5),(16,5),(20,7),(22,10),(22,14),(20,17),(16,18),(10,17),(6,14),(6,10)],2)
  a.line([(8,8),(11,6),(15,6)],3);a.line([(7,13),(9,16),(14,17)],1)
  a.poly([(16,8),(19,9),(21,12),(20,15),(17,16),(15,14),(15,10)],'#20242b',False)
  a.rect((17,10,18,11),5);a.dot(19,13,5);a.dot(21,16,0)
  return a
 # front view references the two long oval eyes, round antenna tips, and plush limbs.
 a.feet([(6,24),(14,24)],2)
 a.poly([(8,15),(15,15),(17,18),(16,22),(13,23),(10,23),(7,21),(7,18)],2)
 a.poly([(10,17),(13,17),(14,19),(13,22),(10,21)],3,False)
 # arms: idle, wave, and celebratory lift
 arm= -2 if happy else (1 if f==1 else 0)
 a.poly([(8,17),(5,17),(2,19+arm),(3,21+arm),(6,20),(9,19)],2)
 a.poly([(15,17),(18,17),(21,19-arm),(21,21-arm),(18,21-arm),(15,19)],2)
 a.line([(3,19+arm),(5,18),(7,18)],3);a.line([(17,19),(20,20-arm)],1)
 a.poly([(7,8),(6,5),(3 if f==1 else 4,3),(5,2),(8,5),(9,8)],2)
 a.poly([(15,8),(16,5),(18,2),(20,3),(18,6),(17,8)],2)
 a.ell((2 if f==1 else 3,0,7,4),3);a.rect((4,1,5,2),5)
 a.ell((17,0,21,4),3);a.rect((18,1,19,2),6)
 a.poly([(7,7),(10,5),(14,5),(17,7),(20,9),(21,12),(20,15),(17,18),(6,18),(3,15),(2,12),(3,9)],2)
 a.line([(4,9),(7,7),(10,6),(14,6),(17,7)],3)
 a.line([(3,13),(5,16),(7,17),(15,17),(18,16),(20,14)],1)
 if blink or happy:
  for x in (7,16):
   a.line([(x-2,12),(x-1,11),(x+1,11),(x+2,12)] if happy else [(x-2,12),(x+2,12)],'#20242b')
 else:
  a.poly([(5,9),(7,8),(9,10),(10,14),(10,16),(7,15),(5,13),(4,11)],'#1c2225',False)
  a.poly([(17,8),(19,9),(20,11),(19,13),(17,15),(14,16),(14,13),(15,10)],'#1c2225',False)
  a.rect((6,10,7,11),5);a.dot(8,13,5);a.rect((17,10,18,11),5);a.dot(16,13,5)
 a.mouth(12,15,happy)
 if skin=='cosmico':
  for x,y in [(11,7),(9,18),(14,20)]:a.dot(x,y,7)
 return a
def nutria(f,p,skin):
 a=Pix(28,p);sleep=f in (4,5);side=f>=6;step=(f-6)%4
 # tail curves outward from hips on all ground poses.
 if sleep:
  a.poly([(4,22),(1,20),(2,17),(5,18),(8,20),(12,21),(11,24),(6,25)],1)
  a.ell((5,15+(f==5),24,25),2);a.ell((8,16+(f==5),18,23),4,False);a.ell((17,15,26,24),2);a.ell((17,13,21,17),1)
  a.ell((20,18,25,23),4,False);a.line([(21,19),(23,19)],0);a.dot(25,21,0);a.line([(14,23),(18,23)],1)
  return a
 if side:
  a.poly([(7,17),(4,16),(2,13),(0,14),(1,18),(5,21),(10,21)],1)
  a.feet([(7+[0,3,2,1][step],24),(18-[0,2,3,1][step],23+(step in (0,3)))],1)
  a.ell((5,13,23,24),2);a.line([(8,15),(13,14),(17,14)],3);a.ell((10,19,21,23),4,False)
  a.ell((16,9,21,14),1);a.ell((17,10,19,12),6,False);a.ell((15,11,26,21),2)
  a.ell((20,16,26,20),4,False);a.eye(22,14);a.dot(26,18,0);a.dot(24,19,0)
  a.line([(23,20),(25,20)],5);return a
 a.poly([(17,19),(21,17),(25,15),(27,16),(26,20),(23,23),(18,24)],1);a.line([(21,18),(24,17),(25,17)],2)
 a.feet([(6,24),(17,24)],1)
 a.ell((6,11,21,25),2);a.ell((10,14,17,23),4,False);a.line([(11,15),(14,14),(16,15)],5)
 a.ell((5,4,10,9),1);a.ell((18,4,23,9),1);a.dot(7,6,6);a.dot(20,6,6)
 a.ell((5,5,23,17),2);a.line([(8,7),(12,6),(16,6),(20,7)],3)
 a.ell((8,11,20,16),4,False);a.ell((11,10,16,15),4,False)
 mode='blink' if f==2 else 'happy' if f==3 else 'open'
 a.eye(9,9,mode);a.eye(17,9,mode)
 a.rect((13,11,14,12),0);a.dot(13,11,5);a.line([(13,13),(13,14),(12,14)],0);a.dot(15,14,0)
 a.line([(8,13),(6,13)],5);a.line([(20,13),(22,13)],5)
 py=16 if f==3 else 17 if f==1 else 18
 a.poly([(7,15),(10,py),(12,py+2),(11,py+3),(8,py+2)],1)
 a.poly([(20,15),(17,py),(15,py+2),(16,py+3),(19,py+2)],1)
 if skin=='perla':a.dot(14,19,5);a.dot(14,20,7)
 return a
def conejo(f,p,skin):
 a=Pix(26,p);sleep=f in (4,5);side=f>=6;step=(f-6)%4
 if sleep:
  a.ell((2,18,8,24),4);a.ell((4,13+(f==5),21,25),2);a.ell((15,14,25,24),3)
  a.poly([(17,14),(12,13),(10,15),(12,19),(17,21),(19,19)],1);a.line([(13,15),(16,18)],6)
  a.line([(20,18),(22,19),(23,18)],0);a.dot(24,21,6);a.line([(8,22),(11,23),(15,23)],1)
  return a
 if side:
  a.ell((1,16,7,22),4);a.feet([(5+[0,3,2,1][step],24),(16-[0,2,3,1][step],23+(step in (0,3)))],1)
  a.ell((4,12,21,24),2);a.ell((13,16,20,23),4,False);a.line([(7,14),(12,13),(15,14)],3)
  a.ell((14,6,25,18),3);a.poly([(17,5),(13,6),(10,10),(10,16),(12,18),(15,16),(16,10),(19,7)],1)
  a.line([(14,8),(12,12),(12,15)],6);a.eye(21,11);a.dot(24,15,6);a.dot(23,16,0);a.dot(22,15,7)
  if skin=='moteado':a.ell((6,15,10,19),1,False)
  return a
 a.ell((4,16,9,23),4);a.feet([(5,24),(16,24)],2)
 a.ell((6,12,20,25),2);a.ell((10,15,16,23),4,False)
 a.ell((5,4,21,16),3)
 q=1 if f==1 else 0
 a.poly([(7,4),(4,3),(2,5),(1,11+q),(2,15+q),(4,16+q),(6,13),(7,8),(9,5)],1)
 a.poly([(19,4),(22,3),(24,5),(25,11-q),(24,15-q),(22,16-q),(20,13),(19,8),(17,5)],1)
 a.line([(4,6),(3,9),(3,13+q)],6);a.line([(22,6),(23,9),(23,13-q)],6)
 a.ell((8,9,18,15),4,False);a.line([(8,6),(11,5),(15,5),(18,7)],4)
 mode='blink' if f==2 else 'happy' if f==3 else 'open';a.eye(9,9,mode);a.eye(16,9,mode)
 a.rect((12,12,13,12),6);a.dot(12,13,0);a.dot(8,13,7);a.dot(17,13,7)
 a.poly([(8,16),(10,17-(f==3)),(11,20),(9,21),(7,19)],2)
 a.poly([(18,16),(16,17-(f==3)),(15,20),(17,21),(19,19)],2)
 if skin=='moteado':a.poly([(7,6),(10,5),(11,7),(10,9),(8,10),(7,8)],1,False);a.eye(9,9,mode);a.ell((16,18,19,22),1,False)
 if skin=='lunar':a.dot(12,6,7);a.dot(13,7,7);a.dot(12,8,7)
 return a
def buho(f,p,skin):
 a=Pix(24,p);sleep=f in (4,5);side=f>=6;step=(f-6)%4
 if sleep:
  a.feet([(8,24),(14,24)],6);a.ell((4,13+(f==5),20,25),2);a.ell((6,15,18,23),4,False)
  a.ell((4,11,20,21),2);a.ell((6,13,12,19),4,False);a.ell((12,13,18,19),4,False)
  a.line([(7,16),(9,17),(11,16)],0);a.line([(13,16),(15,17),(17,16)],0);a.poly([(11,16),(14,16),(12,19)],6,False)
  if f==5:a.line([(10,23),(13,23)],3)
  return a
 if side:
  a.feet([(8+[0,2,1,0][step],24),(15-[0,1,2,1][step],23+(step in (0,3)))],6)
  a.poly([(8,18),(3,22),(2,19),(5,15),(10,15)],1)
  a.ell((6,9,21,24),2);a.ell((8,14,16,22),1);a.line([(9,16),(13,17),(12,19)],3);a.line([(10,20),(13,20)],3)
  a.ell((9,4,22,17),2);a.ell((15,7,22,14),4,False);a.ell((17,8,21,12),0,False);a.dot(18,9,5)
  a.poly([(22,11),(23,12),(22,14),(20,13)],6);a.line([(12,6),(16,5),(19,6)],3);a.dot(19,19,4)
  if step%2:a.dot(6,20,3)
  if step==3:a.dot(9,22,3)
  return a
 a.feet([(6,24),(14,24)],6)
 a.ell((4,7,20,25),2);a.ell((7,15,17,23),4,False)
 for x,y in [(10,18),(14,18),(12,21)]:a.line([(x-1,y),(x,y+1),(x+1,y)],1)
 if f==3:
  a.poly([(6,12),(2,9),(0,10),(1,15),(3,19),(6,20),(8,17)],1)
  a.poly([(18,12),(21,9),(23,10),(22,15),(21,19),(18,20),(16,17)],1)
  a.line([(2,12),(3,15),(5,16)],3);a.line([(21,12),(20,15),(18,16)],3)
 else:
  a.ell((3,12,8,22),1);a.ell((16,12,21,22),1);a.line([(5,15),(6,17)],3);a.line([(18,15),(17,17)],3)
 a.poly([(4,7),(4,3),(8,5),(11,4),(15,4),(20,3),(20,7),(22,10),(21,14),(18,17),(6,17),(2,13),(2,10)],2)
 a.line([(5,7),(9,5),(15,5),(19,7)],3)
 a.ell((4,7,12,15),4,False);a.ell((12,7,20,15),4,False)
 if f==2 or f==3:
  for x in (8,16):a.line([(x-2,11),(x,10 if f==3 else 12),(x+2,11)],0)
 else:
  a.ell((6,9,11,13),0,False);a.ell((13,9,18,13),0,False);a.dot(7,9,5);a.dot(14,9,5)
 a.poly([(10,12),(13,12),(12,15)],6,False);a.dot(11,12,7)
 if f==1:a.dot(19,5,4)
 if skin=='estelar':
  for x,y in [(4,17),(20,17),(10,21),(14,20)]:a.dot(x,y,7)
 return a
def armadillo(f,p,skin):
 a=Pix(30,p);sleep=f in (4,5);side=f>=6;step=(f-6)%4
 if sleep:
  # Curled shell, small tucked muzzle and closed eye.
  a.ell((5,8+(f==5),25,25),1);a.ell((6,9+(f==5),24,24),2,False)
  for x in (10,14,18):
   a.line([(x,10),(x-2,14),(x-2,20),(x,23)],1,1);a.line([(x+1,11),(x-1,15),(x-1,19)],3)
  a.poly([(18,15),(23,16),(25,20),(23,23),(19,23),(17,21)],4);a.line([(20,19),(22,19)],0);a.dot(23,21,0)
  a.poly([(9,22),(13,24),(18,24),(19,25),(10,25),(6,23)],1);return a
 # Shielded body and ringed tapered tail, profile is readable while walking or resting.
 base=0 if not side else [0,1,2,1][step]
 a.poly([(8,18),(5,18),(2,20),(0,23),(1,24),(5,23),(10,22)],1)
 a.line([(2,22),(3,23)],3);a.line([(5,20),(6,22)],3)
 a.feet([(7+base*2,24),(18-base*2,24 if not side else 23+(step in (0,3)))],1)
 a.ell((5,9,23,24),2)
 a.line([(8,12),(11,10),(17,10),(20,12)],3)
 a.poly([(8,19),(11,21),(15,21),(19,20),(21,22),(17,23),(10,23)],4,False)
 # Segment lines are stepped, with shield panels catching the light.
 for x in (10,14,18):
  a.line([(x,10),(x-2,13),(x-2,17),(x,20)],1)
  a.line([(x+1,11),(x-1,14),(x-1,16)],3)
 a.poly([(18,11),(18,7),(20,5),(22,6),(22,11)],1);a.line([(20,7),(21,8),(21,10)],6)
 a.poly([(22,12),(23,8),(25,7),(26,9),(25,13)],2);a.dot(24,9,6)
 a.poly([(18,12),(22,10),(25,12),(27,15),(29,17),(28,19),(24,20),(21,18),(18,16)],4)
 a.line([(20,12),(23,11),(25,13)],5);a.line([(22,18),(24,19),(27,18)],3)
 if f==2:a.line([(23,14),(25,14)],0)
 elif f==3:a.line([(22,15),(24,13),(25,15)],0)
 else:a.eye(23,13)
 a.dot(28,17,0);a.dot(27,18,0)
 if side:a.line([(1,23-(step%2)),(3,22-(step%2))],3)
 if f==1:a.dot(28,16,5)
 if skin=='dorado':
  for x,y in [(10,12),(14,12),(18,13),(12,18),(16,18)]:a.dot(x,y,7)
 return a
FUN={'alien':alien,'nutria':nutria,'conejo':conejo,'buho':buho,'armadillo':armadillo}
# Half silhouettes, outside to midline. Shared outline, flat colour planes.
FACES={
'conejo':"""
...###....
..#bbb####
.#bbbbbbbb
.#bsbbbbbb
#bbsbbbbbb
#bbsbbbbbb
#bbsbbbbbb
#bbsbb##bb
#bbsbb##bb
#bbsbbbbbb
#bbsbppbbc
#bb#bbcccc
.##.#bbccc
.....#bbbb
....#bbccc
...#bbbccc
...#bbbccc
...#bbsccc
...#sscccc
..#bbbsccc
..#bbbb###
...####...""",
'nutria':"""
...###....
..#sss####
..#sbbbbbb
..#bbbbbbb
.#bbbbbbbb
.#bbbbbbbb
.#bbb##bbb
.#bbb##bcc
.#bbbbcccc
.#bbcccccc
..#ccccccc
...#bccccb
....#bbbbc
...#bbbccc
..#bbbbccc
..#bsbbbcc
..#bbsbbbc
..#bbbsssc
..#bbbcccc
..#ssbbccc
..#ssss###
...####...""",
'buho':"""
.#....... 
.##.....##
.#b#####bb
.#bbbbbbbb
#bbbbbbbbb
#bbccccccb
#bcccccccc
#bcc###ccc
#bc####ccc
#bc####ccc
#bcc###ccc
#bccccccca
.#bbccccaа
..#bbbbbbb
.#sbbccccc
.#ssbccccb
.#ssbccccc
.#ssbccbcc
..#sbccccc
...#bbcccc
....######
....#aa#..
.....##...""",
'alien':"""
..###.....
.#bbb#....
.#bwb#....
.#bbb#....
..##b#....
....#b####
....#bbbbb
...#bbbbbb
..#bbbbbbb
.#bbbbbbbb
.#b##bbbbb
#bb###bbbb
#bb####bbb
#bb####bbb
#bb#####bb
.#bb####bb
..#bb###bb
...##bbbbb
.....#bbbb
...##bbbbb
..#bbbbsbb
.#bbbs#bbb
..###.#bbb
......#bbb
.....#bbb#
.....####.""".replace('.....####.','.....####.')}
def clean(id,f,p,skin):
 w=WIDTH[id]; a=Pix(w,p)
 ink='#241e31'; a.p[0]=ink
 if id=='armadillo':
  if f in (4,5):return armadillo(f,p,skin)
  # terraced shell and long muzzle
  lines=['................##..##','...............#bb##bb#','...............#bp##bp#','.......#########bb##bb#','.....##bbbbbbbbbbbbbbb#','....#bbbbbbbbbbbbbbbbbb#','...#bbbbbbbbbbbbbbbbbbbb#','...#bbbbbbbbbbbbbbbbbbbbbb#','..#bbbbbbbbbbbbbbbbbbbbcccc##','..#bbbbbbbbbbbbbbbbbbbcccccc#','..#bbbbbbbbbbbbbbbbbbccccc##','.#ssbbbbbbbbbbbbbbcccc####','##ssssssssssssssss####','####ssssssssssss##','....############']
  y=9
  for j,row in enumerate(lines):
   for x,k in enumerate(row):
    if k!='.':a.dot(x,j+y,{'#':0,'b':2,'s':1,'p':6,'c':4}[k])
  for x in (9,13,17):
   a.line([(x,13),(x-1,15),(x-1,19),(x,21)],1)
  a.line([(6,14),(8,13)],3)
  a.rect((21,15,22,16),0)
  if f in (2,3):a.rect((21,15,22,15),2)
  if f==3:a.dot(20,16,0)
  a.rect((27,17,28,18),0)
  if f==1:a.dot(16,9,0);a.dot(17,9,2)
  a.rect((23,15,24,16),2);a.rect((24,16,25,16),2);a.dot(25,15,0);a.dot(24,14,0);a.dot(23,14,2)
  for x in [6,16]:
   x+=([0,2,1,-1][f-6] if f>=6 else 0)
   a.rect((x,23,x+4,25),0);a.rect((x+1,23,x+3,24),1)
  if f>=6:a.dot(4,20,3)
  if skin=='dorado':a.line([(10,13),(15,13)],7)
  return a
 rows=FACES[id].strip().replace('а','a').splitlines()
 for y,row in enumerate(rows):
  for i,k in enumerate(row):
   if k in '. ':continue
   for side in [-1,1]:
    x=w//2+(i-10 if side<0 else 9-i)
    a.dot(x,26-len(rows)+y,{'#':0,'b':2,'s':1,'c':4,'p':6,'a':6,'w':5}[k])
 m=w//2
 if id=='conejo':
  a.rect((12,14,13,14),6);a.dot(12,15,0);a.dot(13,15,0)
  if skin=='moteado':a.ell((8,8,12,14),1,False)
  if skin=='lunar':a.line([(12,7),(13,8),(12,9)],7)
  if f==1:a.line([(5,17),(6,17)],0);a.line([(5,16),(6,16)],2)
  eyes=[9,15];ey=11
 elif id=='nutria':
  a.rect((13,12,14,13),0);a.rect((13,14,14,14),1)
  a.line([(9,14),(7,14)],1);a.line([(18,14),(20,14)],1)
  a.poly([(21,21),(24,19-(f==1)),(26,18-(f==1)),(27,20),(25,23),(20,24)],1)
  if skin=='perla':a.rect((13,20,14,21),5)
  eyes=[9,17];ey=10
 elif id=='buho':
  for x in (7,14):a.dot(x,11,5)
  if f==1:
   for x in (8,15):a.dot(x,12,5)
  if skin=='estelar':a.rect((11,7,12,7),7)
  if f==3:
   for x,d in [(4,-1),(19,1)]:a.poly([(x,17),(x+4*d,14),(x+4*d,18),(x,21)],1)
  eyes=[5,14];ey=10
  if f in (0,1):a.dot(15,11,5)
 else:
  a.dot(18,2,6);a.dot(19,2,2)
  for x in [6,16]:a.rect((x,11,x+1,12),5);a.dot(x+(1 if x==6 else 0),14,5)
  a.rect((11,17,12,17),0);a.rect((10,16,13,16),2);a.rect((10,24,13,25),0);a.rect((9,24,10,24),2);a.rect((13,24,14,24),2);a.rect((11,25,12,25),(0,0,0,0))
  if f==1:a.dot(5,2,3);a.dot(18,2,7);a.line([(4,23),(6,23)],2)
  if skin=='cosmico':a.rect((11,7,12,7),7)
  eyes=[5,14];ey=10
 for x in eyes:
  if id in ('alien','buho'):
   if f in (2,3):
    a.rect((x,ey,x+4,ey+(6 if id=='alien' else 3)),2 if id=='alien' else 4)
    a.line([(x+1,ey+3),(x+3,ey+3)],0)
    if f==3:a.dot(x+2,ey+2,0)
    if id=='alien':a.line([(x+1,13),(x+3,13)],0)
  else:
   a.rect((x,ey,x+1,ey+1),0)
   if f in (2,3):a.rect((x,ey,x+1,ey),2)
   if f==3:a.dot(x,ey,0)
   if id=='conejo' and f==3:a.dot(x+2,ey+1,0)
 return a

# Hand-pixelled profiles. Origin is the first filled pixel, before the 1 px rim.
PROFILES={
'alien':(2,1,"""
..ggg..........ggg
..gwg..........gag
..ggg..........ggg
....g..........g
.....g..ggggggg
......ggggggggggg
....gggggggggggggg
...gggggggggggggggg
...gggggggggggggggg
..gggggggg##gggggg##
..ggggggg####ggggg##
..ggggggg#ww##gggg#w
..ggggggg#ww##gggg##
...gggggg#####gggg##
...ggggggg##w#gggg#
....ggggggg###ggggg
......gggggggggg## 
........gggggggg
.......ggggggggg
......gggggggggggg
.....gggsggggggg
........ggggggg
.......ggggggg
......ggg..ggg"""),
'nutria':(1,7,"""
..............ggg....gg
..............gsgggggggg
.............ggggggggggg
.............gggggggggggg
............ggggggg##gggg
............ggggggg##gggg
............ggggggggcccc##
.......gggggggggggccccccc
.....gggggggggggggccccccc
....ggggggggggggggcccccc
...ggggggggggggggggccc
..ggggggggggggggggggg
.gggggggggggggggggggc
gggggggggggggggggccc
sssss..ggggcccccccc
........ssssssssss"""),
'conejo':(1,5,"""
.............ggggggg
...........ggggggggggg
..........gggssgggggggg
.........ggggssgggggggg
.........ggggssggggggggg
........gggggssgggg##ggg
........gggggssgggg##ggg
......gggggggssggggggccp
.....ggggggggssgggppcccc
....gggggggggssgggcccccc
...ggggggggggssggggcccc
...gggggggggssggggggg
.ccggggggggssggggggcc
cccggggggggggggggggcc
cccgggggggggggggggcc
.ccgggggggggggggccc
....gggggggccccccc
.....ssssssssssss"""),
'buho':(1,4,"""
........g..........g
........gg..gggg..gg
........gggggggggggg
.......gggggggggggggg
......ggggggggccccccc
......gggggggcccccccc
.....gggggggcc####ccc
.....gggggggcc#w##ccc
.....gggggggcc####ccaa
.....gggggggcc####cca
......gggggggccccccc
......ggggggggccccc
.....gggggggggggggg
....ggssssssgggggcc
...ggssssssssgggccc
..ggsssggsssgggcccc
.gggsssssssgggccgcc
gggsssssssggggcccc
.....ggggggggggcc
.......sssssssss"""),
'armadillo':(1,8,"""
.................gg...gg
................gppg.gpp
................gppgggp
.........gggggggggggggg
.......gggsgggsggggggggg
......gggsgggsgggggggggg
.....gggsgggsgggggggg##gg
....ggggsgggsgggggggg##ggg
....ggggsgggsggggggggggccc##
...gggggsgggsggggggggcccccc
..gggggggsgggsggggggcccccc
.ggggggggsgggsggggggcc
gggssssgggsgggsgggg
ss....cccccccccccc
.......ssssssssss""")}
def profile(id,f,p,skin):
 from PIL import ImageFilter
 a=Pix(WIDTH[id],p)
 x0,y0,rows=PROFILES[id]; phase=f-6
 for y,row in enumerate(rows.strip().splitlines(),y0):
  for x,k in enumerate(row.rstrip(),x0):
   if k!='.':a.dot(x,y,dict(g=2,s=1,c=4,p=6,w=5,a=6).get(k,0))
 if id=='alien':
  a.rect((4,9,23,17),(0,0,0,0))
  a.ell((4,6,22,18),2,False)
  a.rect((4,10,21,14),2)
  a.poly([(9,10),(11,10),(14,13),(14,16),(11,15),(9,13)],0,False)
  a.rect((10,11,11,12),5);a.dot(13,14,5)
  a.rect((18,10,20,15),2);a.poly([(20,10),(21,11),(20,14),(18,15),(18,13)],0,False)
  a.dot(20,11,5);a.dot(19,14,5);a.rect((20,15,21,15),2)
  a.rect((16,16,17,16),0);a.rect((14,17,17,17),2)
  a.rect((6,22,17,25),(0,0,0,0))
  a.ell((8,20,15,23),2,False)
  a.line([(10,22),(7,23+phase%2)],2,2)
  a.rect((12,22,14,24),2);a.dot(11,24,2)
  # relaxed trailing arm, never a walking cycle
  dy=[0,-1,0,1][phase]
  a.rect((5,19,9,21),(0,0,0,0))
  a.line([(11,19),(6,20+dy),(5,20+dy)],2,2)
  a.line([(10,21),(8,21+dy)],1)
  if phase==2:a.dot(8,23,1);a.dot(7,23,2)
  if skin=='cosmico':a.dot(10,8,7)
 else:
  back,front={'nutria':(8,18),'conejo':(6,16),'buho':(10,16),'armadillo':(7,17)}[id]
  for foot,d in [(back,1),(front,-1)]:
   x=foot+d*[-1,0,1,0][phase]
   y=24-int(phase==(1 if d==1 else 3))
   a.rect((x,22,x+2,y),6 if id=='buho' else 2)
   a.dot(x+3,y,6 if id=='buho' else 2)
  if id=='conejo':
   a.ell((9-(phase%2),7,15,17+(phase%2)),2)
   a.line([(12,9),(11,14),(11,15+phase%2)],1)
   if skin=='moteado':a.ell((6,14,10,18),1,False)
  if id=='nutria':
   a.rect((1,19,4,20),(0,0,0,0));a.line([(1,20),(5,19)],1)
   a.line([(19,15),(21,15)],1)
   if phase%2:a.line([(1,19),(4,19)],2)
  if id=='buho' and phase%2:a.line([(5,19),(9,18)],3)
  if id=='armadillo' and phase%2:a.dot(2,20,2)
 mask=a.im.getchannel('A')
 rim=Image.new('RGBA',a.im.size,a.p[0]);from PIL import ImageChops
 border=mask.copy()
 for dx,dy in [(1,0),(-1,0),(0,1),(0,-1)]:
  side=Image.new('L',mask.size);side.paste(mask,(dx,dy));border=ImageChops.lighter(border,side)
 rim.putalpha(border)
 rim.alpha_composite(a.im);a.im=rim
 return a

def meditate(f,p,skin):
 a=clean('alien',2,p,skin)
 a.rect((0,19,23,25),(0,0,0,0))
 a.rect((7,19,16,22),0);a.rect((8,19,15,21),2)
 a.ell((4,21,12,25),2);a.ell((11,21,19,25),2)
 a.line([(7,22),(13,24),(16,24)],1)
 for x in [4,16]:
  a.ell((x,19,x+3,21),2);a.dot(x+1,19,3)
 if f==5:a.dot(5,2,3);a.dot(18,2,7)
 return a

def main():
 for id,skins in PALETTES.items():
  for name,p in skins.items():
   w=WIDTH[id];sheet=Image.new('RGBA',(w*10,H))
   for f in range(10):
    p=('241e31',*p[1:])
    if f>=6:a=profile(id,f,p,name)
    elif f>=4 and id=='alien':a=meditate(f,p,name)
    elif f>=4:a=FUN[id](f,p,name)
    else:a=clean(id,f,p,name)
    if id=='buho' and f in (4,5):a.dot(12,23,3 if f==5 else 4)
    if f>=6:
     phase=f-6
     # Alternate the weight-bearing foot, keeping both feet inside the strip.
     if id in ('nutria','conejo','armadillo','buho'):
      rear,front={'nutria':(7,18),'conejo':(6,16),'armadillo':(6,17),'buho':(8,15)}[id]
      a.rect((0,24,w-1,25),(0,0,0,0))
      for x,d in [(rear,1),(front,-1)]:
       x+=d*[-2,0,2,0][phase]
       y=24-int(phase==(1 if d==1 else 3))
       a.rect((x,21 if id=="armadillo" else y-1,x+4,y+1),0);a.rect((x+1,21 if id=="armadillo" else y-1,x+3,y),6 if id=='buho' else 1)
     if id=='conejo' and phase in (0,2):
      a.ell((9,7,15,15),2);a.line([(11,13),(14,9)],1)
     if id=='nutria' and phase in (1,3):
      a.rect((0,12,4,17),(0,0,0,0));a.poly([(1,17),(5,17),(7,20),(4,21),(1,19)],1)
    if id=='buho' and f==3:
     for x,d in [(5,-1),(18,1)]:
      a.poly([(x,18),(x+4*d,12),(x+5*d,12),(x+5*d,18),(x+3*d,21),(x,21)],1)
      a.line([(x+4*d,15),(x+2*d,18)],2)
    sheet.paste(a.im,(w*f,0))
   sheet.save(OUT/f'p_{id}_{name}.png',optimize=True)
  base=next(iter(skins));Image.open(OUT/f'p_{id}_{base}.png').crop((0,0,WIDTH[id],H)).save(OUT/f'{id}_sentado.png',optimize=True)
if __name__=='__main__':main()
