"""Four mythic encounters. Pixel coordinates are native 96x96. Run with Pillow."""
from guardian import start, pt, seg, oval, curve, line, fill, star, root
import guardian as g
from PIL import Image
from math import sin, cos, atan2, pi, hypot

K='111125'; W='fff3d5'; G='f6b854'; L='ffeb90'; R='e3433d'
blue=[K,'a7f2f2','65bbc9','3d83ba','295393','243d76','203058','4d73a0','abdae1',W,K]
white=[K,'fffbdb','fff4dc','e1ecf2','a7c4dc','658bb1','344e7f',K]
amber=[K,L,G,'cd683d','81313d',K]
black=[K,'abb1c6','64617f','373551','24213a','19182d',K]
pine=[K,'b6f09d','53bd81','218973','146058','113b45','152937','8e8137',G,L,K]
jade=[K,'94fce1','37d5bb','17a49d','107080','164666','163552',K]
plum=[K,'c8d6ff','9498fe','6456ca','493286','252554',K]
fire=[K,'ffcc50','fa7b32','e73d2f','982038','541c39',K]
def brush(p,pal,scales=False):
 q=curve(p);dist=0;prev=q[0]
 for i,(x,y,r) in enumerate(q):
  u,v,_=q[max(i-1,0)];a,b,_=q[min(i+1,len(q)-1)]
  ang=atan2(b-v,a-u);dist+=hypot(x-prev[0],y-prev[1]);prev=q[i]
  r=max(.18,r)
  for j in range(-int(r*3),int(r*3)+1):
   z=j/(3*r)
   k=min(len(pal)-1,int((z+1)*.5*len(pal)))
   c=pal[k]
   if scales and r>3:
    if -.68<z<.38 and (dist+cos(10*z)*.96)%4<.9:c=pal[min(len(pal)-2,k+2)]
    if .54<z<.82 and (dist+2*z)%4<.86:c='ba6834'
   pt(x-sin(ang)*j/3,y+cos(ang)*j/3,c)
def edge(p,c):
 fill(p,c);line(p+[p[0]],K)
def gold(p):
 line(p,K,3);line(p,'c77339',2);line(p,L)
def eye(x,y,c):
 oval(x,y,3,3,K);oval(x,y,2,2,c);oval(x,y-1,1,2,K);pt(x-1,y-1,W)
def flower(x,y):
 for dx,dy in [(-1,0),(1,0),(0,1),(0,-1)]:pt(x+dx,y+dy,G)
 pt(x,y,W)
def qilin(t):
 start((96,96));s=round(2*sin(t));w=round(3*cos(t))
 # flukes, distant leg
 for i,p in enumerate([[(72,51,3),(79,37,5),(75,23,3),(78,13+s,.2)],[(74,50,3),(86,38,5),(90,25+w,.2)],[(74,51,2),(86,49,3),(92,41+s,.2)]]):
  brush(p,[white,blue,amber][i])
 line([(76,46),(81,35),(77,23)],L)
 brush([(41,53,6),(34,60,5),(24,60,2),(20,72+s,1.5)],blue)
 seg([(19,70+s),(17,75+s)],K,4);seg([(19,70+s),(17,74+s)],G,2)
 # crest
 for x,y in [(42,33),(49,40),(57,45),(66,44)]:
  brush([(x,y+6,4),(x+6,y-3,3),(x+11,y-7+s,.1)],white)
 brush([(32,33,8),(39,48,12),(51,59,12),(66,58,9),(76,47,5),(79,37,2)],list(reversed(blue)),True)
 line([(34,51),(43,62),(52,68),(64,66),(74,58)],G)
 for x,y in [(47,51),(54,55),(59,53),(65,56),(70,51),(49,60),(64,62)]:star(x,y,1)
 brush([(60,57,5),(69,63,4),(79,62,2),(86,70+s,1.5)],white)
 seg([(85,69+s),(89,72+s)],K,4);seg([(85,69+s),(88,71+s)],G,2)
 brush([(44,56,6),(43,67,4),(32,73,2),(27,80+s,1.5)],white)
 seg([(27,79+s),(24,84+s)],K,4);seg([(27,79+s),(24,83+s)],G,2)
 for i in range(4):
  brush([(33+i*2,29+5*i,5),(47+i*2,27+6*i,4),(56+i*2,22+7*i+s,.2)],white if i%2==0 else blue)
 brush([(23,38,4),(29,51,6),(36,62,1)],white)
 fill([(29,51),(35,55),(39,60),(35,64),(31,63)],'285489')
 line([(29,53),(32,59),(30,61),(24,59)],'91d4e2')
 line([(38,58),(36,63),(33,64)],K)
 line([(26,58),(32,60),(29,62)],'38619f')
 line([(30,52),(34,60),(38,61)],W)
 for x,y in [(38,43),(39,47),(40,51),(41,55)]:pt(x,y,L)
 # velvet antlers and osmanthus
 for p in [[(22,30),(16,22),(9,17),(8,10)],[(14,21),(16,14)],[(33,30),(42,20),(51,16),(55,8)],[(43,20),(42,11)],[(48,18),(55,19)]]:gold(p)
 for x,y in [(8,11),(16,14),(12,20),(42,12),(54,9),(50,17),(55,19)]:flower(x,y)
 oval(28,13,7,7,L);g.d.ellipse((24,5,36,17),fill=(0,0,0,0))
 star(28,13,1)
 edge([(22,31),(9,25),(12,32),(22,36)],'507cb0')
 edge([(31,31),(47,26),(42,33),(34,36)],'91bed4')
 line([(35,32),(43,29)],G)
 edge([(12,42),(18,35),(20,28),(29,25),(37,31),(35,40),(25,45),(15,48)],'dcf1e8')
 fill([(20,35),(23,28),(30,26),(36,31),(32,37),(25,39)],'467baa')
 line([(14,43),(23,37),(26,28)],W,2)
 line([(16,46),(26,44),(34,37)],'7896b2')
 eye(26,35,'67d4df')
 line([(22,33),(27,31),(33,30)],L)
 oval(14,43,2,1,K);pt(13,42,'abcee2');star(22,30,1)
 line([(16,45),(19,44),(22,44)],"544660");pt(15,43,K)
 line([(18,45),(11,49),(7,56+s),(12,57+s)],L)
 line([(24,44),(21,51),(15,54+s)],G)
 for i in range(5):
  x=round(55+6*i+3*sin(t+i));y=round(5+((i*14+10*t/pi)%20))
  pt(x,y,G);pt(x+1,y+1,W)
 return g.im

def phoenix(t):
 start((96,96));s=round(3*sin(t));v=round(3*cos(t))
 # dry brush tail streamers
 for i,(end,base) in enumerate([(12,79),(18,86),(34,90),(67,87),(80,79)]):
  x=end+round(4*sin(t+i))
  brush([(48,49,5),(52-i,61,5),(36+i*6,72,3),(x,base,.25)], [black,white,black,white,black][i])
  pt(x+2,base+2,'aea6b9');pt(x-2,base+1,K)
 line([(51,56),(50,67),(36,78),(25+s,83)],R)
 line([(50,53),(61,69),(76,72),(85,69+v)],'ee7261')
 # near and far wings with separate flight feathers
 for side in [-1,1]:
  def M(x,y,r):return (47+side*x,y,r)
  for i in range(8,-1,-1):
   a=i*.19
   tip=round(39-16*cos(a)+11*sin(2*a))
   x=min(45,tip+(7 if side<0 and i<3 else 0))
   y=7+i*5+v+(13 if side<0 else 0)
   brush([M(4,48,6),M(14+i,36+i,5),M(x-4,y+10,4),M(x,y,.1)],white if i in [0,2,5] else black)
   if i%2==0:pt(47+side*x,y-2,'e7d8c7')
  for i in range(5):
   brush([M(4,45+i*2,4),M(16,35+i*4,4),M(24+i*3,24+i*6+v,.2)], [black,white,black,black,white][i])
  line([(47+side*x,y) for x,y in [(6,43),(16,32),(23,31+v if side<0 else 18+v)]],R)
  for x,y in [(15,38),(19,42),(24,42),(27,44),(31,49)]:pt(47+side*x,y,G)
 brush([(48,60,3),(49,48,9),(41,41,6),(37,30,3.8),(40,23,4),(35,19,4)],white)
 brush([(48,57,2),(51,46,5),(43,39,3),(40,31,1)],black)
 for i in range(3):brush([(41+i*2,41,3),(43+i*3,49,3),(38+i*4,58+s,.2)],black)
 for i in range(4):
  line([(49,48+i*2),(56,45+i*2),(62+i,40+i*3)],'757996')
 line([(39,28),(43,35),(51,40),(54,46)],'a0a4bb')
 line([(36,30),(36,37),(42,43),(46,46)],K)
 line([(38,36),(43,42),(47,44)],W)
 line([(50,49),(52,54),(49,58)],R)
 # swept vermilion crown and beak
 for i in range(3):
  brush([(38,19,3),(43+i*2,16+i*2,2),(48+i*3,7+i*3+s,.15)],fire)
 edge([(24,23),(30,18),(35,16),(41,20),(37,26),(32,23)],W)
 fill([(28,21),(33,19),(40,20),(34,22)],K)
 oval(34,21,2,1,K);pt(33,21,G);pt(34,21,R);pt(35,20,W);seg([(30,18),(36,17)],R)
 seg([(29,21),(20,27),(29,24)],'e9a74b');seg([(24,25),(29,23)],K)
 line([(34,24),(38,25),(43,23)],R)
 for x,y in [(9,51),(11,55),(85,57),(74,65),(56,80),(34,82),(16,65),(26,70),(62,74)]:
  oval(x,y+s,1,1,K);pt(x+2,y+s-2,'aea2b7')
 return g.im

def madre(t):
 start((96,96));s=round(2*sin(t))
 def leaf(p):
  brush(p,pine);line([(x,y) for x,y,r in p], 'bad96b')
 for j in range(3):
  leaf([(28,72,2),(17,66+j*5,4),(6,54+11*j+s,.1)])
 for j in range(4):
  leaf([(68,48,2),(78,32+j*6,5),(84+j*2,17+j*10+s,.1)])
 # two sweeping bends of the river
 brush([(26,34,10),(45,28,11),(63,31,10),(70,42,10),(60,52,9),(37,56,8),(25,64,7),(30,75,6),(50,78,5),(73,70,4),(83,74,2),(78,84+s,.2)],pine,True)
 for x,y in [(48,23),(57,24),(68,29),(74,37),(72,47),(63,53),(53,57),(42,59),(33,61),(29,65),(31,71),(40,75),(52,75),(64,72)]:
  seg([(x-2,y),(x,y-2),(x+2,y),(x,y+2),(x-2,y)],'102e3c')
  pt(x,y,G)
 for i in range(3):
  leaf([(27,32,2),(16+i*11,23,5),(5+i*19,12+s,.1)])
 # heliconia bracts
 for x,y,h in [(13,28,0),(25,22,2),(37,28,1)]:
  seg([(x,y),(x+h,y-13)],G)
  for j in range(4):
   q=(-1)**j
   brush([(x,y-j*4,1),(x+4*q,y-1-j*4,3),(x+6*q,y-5-j*4,.2)],fire)
   pt(x+6*q,y-5-j*4,L)
 for sign in [-1,1]:
  for j in range(3):
   leaf([(25+sign*9,31+j*5,2),(25+sign*16,33+j*6,4),(25+sign*21,29+j*9+s,.2)])
 edge([(12,31),(20,25),(31,26),(39,33),(37,41),(30,49),(20,49),(13,42)],'104440')
 fill([(15,31),(25,26),(36,33),(31,44),(25,48),(18,43)],'238068')
 fill([(16,41),(25,44),(34,41),(30,48),(21,48)],'f2bd64')
 for sign in [-1,1]:
  x=25+sign*8
  eye(x,36,G)
  line([(25+sign*13,31),(x,32),(25+sign*4,36)],'c7e985',2)
  line([(25+sign*13,39),(25+sign*9,42),(25+sign*6,42)],'84db94')
  pt(25+sign*3,42,K)
 line([(18,44),(25,46),(32,44)],'512b30')
 line([(17,30),(24,27),(32,30)],'6db268')
 line([(20,31),(25,29),(30,31)],'0e493c')
 line([(20,37),(22,40),(25,41),(29,39)],'4db88a')
 star(25,32,3)
 if cos(t)>.52:
  seg([(25,47),(25,51),(23,53)],R);seg([(25,51),(27,53)],R)
 for i,(x,y) in enumerate([(12,52),(50,39),(53,11),(68,14),(9,81),(44,88),(83,59),(57,64)]):
  star(x+round(2*sin(t+i)),y+round(2*cos(t+i)),1+int(sin(t+i)>.55),'d4fa6e')
 return g.im

def colibri(t):
 start((96,96));r=round(3*sin(t));u=round(4*cos(2*t))
 for i in range(2):
  x=51+i*8
  p=[(x,56),(x+9,68),(x+4,70),(x+11+i*4+r,81),(x+9+r,81),(x+15+i*7+r,90-i*6)]
  seg(p,'4946ac',3);seg(p,'c8c9ff')
  star(*p[-1],2,'90dbff')
  brush([(x,55,4),(x+10,61,4),(x+24+r,71-i*8,.2)],plum if i else jade)
 brush([(51,52,3),(56,61,3),(61,67,1),(66,74,.1)],jade)
 line([(52,55),(58,65),(63,66)],'93e9ff')
 # far wing
 for i in range(5):
  brush([(42,41,3),(38+i*3,26,3),(30+i*6,8+i*2-u,.1)],plum if i%2 else jade)
 # arched emerald body
 brush([(34,36,7),(41,45,12),(51,54,10),(64,63,4),(77,78+r,.1)],jade,True)
 brush([(35,41,6),(41,51,7),(53,59,4),(61,62,.1)],plum,True)
 # lifted primary feathers
 for i in range(8,-1,-1):
  x=70+round(20*sin(i*.24)); y=6+i*6+u
  brush([(46,43,5),(59+i,32+i*2,5),(x-7,y+8,3.7),(x,y,.2)],jade if i%3==0 else plum)
  line([(57+i,35+i*2),(x-7,y+8),(x,y)],'a1a7ff' if i%3 else g.foam)
 for i in range(5):
  brush([(46,46,3),(57,39+2*i,4),(68+i*4,24+i*7+u,.2)],jade)
 line([(50,41),(60,34),(62,36),(71,27+u),(70,30+u),(81,21+u)],'e3f9ff')
 for i in range(4):
  brush([(32,35,3),(40,28+i*2,3),(50+i,19+i*4+r,.1)],jade if i%2 else plum)
 oval(32,36,11,10,K);oval(32,35,10,9,'13867e')
 fill([(22,36),(26,29),(36,27),(42,32),(30,31)],'4bdbc0')
 fill([(22,38),(29,37),(40,40),(37,47),(28,45)],'323774')
 line([(23,36),(4,43),(22,39)],K,2);seg([(4,43),(23,37)],'c4956a')
 eye(30,35,W)
 line([(22,34),(27,31),(34,30),(39,31)],'6de3ce')
 line([(27,32),(30,31),(34,32)],'0f524a')
 seg([(23,37),(28,38)],K)
 line([(32,38),(37,36),(43,36)],W,2)
 for i in range(4):
  line([(27+i,41+2*i),(32+i,43+2*i),(38+i,41+2*i)],['d369cc','9e54ca','6743b8','9398ff'][i])
 for i,(x,y) in enumerate([(16,26),(53,12),(84,54),(40,70),(19,54),(84,76)]):
  if sin(t*2+i)>-.15:star(x,y,2,'84f6ff')
 return g.im

if __name__ == '__main__':
 for name,fn,ms in [('qilin_lunar',qilin,120),('fenix_tinta',phoenix,120),
                    ('madre_rio',madre,120),('colibri_tormenta',colibri,60)]:
  frames=[fn(i*pi/12) for i in range(24)]
  print(name,[min(f.getbbox()[k] for f in frames) if k<2 else max(f.getbbox()[k] for f in frames) for k in range(4)])
  frames[0].save(root/f'pesca/pez_{name}.png')
  frames[0].save(root/f'pesca/mitico_{name}.webp',save_all=True,append_images=frames[1:],duration=ms,loop=0,lossless=True,method=4)
