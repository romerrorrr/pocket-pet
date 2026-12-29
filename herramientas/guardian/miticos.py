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
def poly(p,c):
 g.d.polygon(p,'#'+c)
def gem(x,y,r,c,shade):
 poly([(x,y-r-1),(x+r,y),(x,y+r+1),(x-r,y)],K)
 poly([(x,y-r),(x+r-1,y),(x,y+r),(x-r+1,y)],shade)
 poly([(x,y-r),(x,y+1),(x-r+1,y)],c)
 pt(x,y-1,W)
def ring(x,y,r,c,w=1):
 g.d.ellipse((x-r,y-r,x+r,y+r),outline='#'+c,width=w)
def qilin(t):
 start((96,96));s=round(3*sin(t));v=round(2*cos(t))
 # Moon and gilded antlers behind the profile
 oval(28,28,21,21,'bf7736');oval(28,28,20,20,'ffcc69')
 oval(28,27,19,19,'ffeb9f')
 for x,y,r in [(15,25,3),(23,16,2),(34,15,4),(19,37,2)]:oval(x,y,r,r,'ffdb7a')
 ice=[K,'fffbcf','9ff6e6','41cfcf','258ca8','2c5891','1c3157',K]
 # tail swept up like a breaking wave
 for i in range(4):
  brush([(65,52,3),(76+i*2,46+i,4),(73+i*4,34+i*2,4),(82+i*2,25+i*3,3),(80+i*3+s,13+i*5,.1)],ice if i!=2 else white)
 line([(71,52),(85,50),(90,41),(88+s,37)],G)
 # far legs, near legs and split hooves
 def leg(p,near):
  brush(p,white if near else [K,'729dc5','476ba1','233964',K])
  x,y,_=p[-1]
  seg([(x-2,y-3),(x+2,y-2)],G,2)
  poly([(x-2,y-1),(x+2,y),(x+1,y+4),(x-5,y+4)],K)
  seg([(x-3,y+3),(x,y+3)],'cf7b38');pt(x-2,y+2,L)
 leg([(61,53,7),(62,66,4),(74,74,3),(70,85,2)],False)
 leg([(34,50,5),(17,49,3),(10,58,2),(12,64,2)],False)
 # single continuous silhouette from poll to croup
 edge([(22,27),(36,23),(45,32),(49,42),(66,45),(72,52),(70,63),(60,68),(47,64),(34,62),(26,54),(29,39)],'365e92')
 fill([(25,28),(36,26),(44,37),(47,48),(64,47),(69,56),(61,59),(48,58),(37,57),(30,51),(32,38)],'74bad0')
 fill([(32,28),(39,30),(42,43),(39,55),(46,62),(33,60),(26,55),(30,42)],'fff1d1')
 for i in range(3):
  brush([(32,34+5*i,3),(30,41+5*i,4),(22-i,45+6*i,.1)],white)
 for j in range(3):
  for i in range(5-j):
   x=43+5*i+j*2;y=48+4*j
   seg([(x-2,y),(x,y+2),(x+2,y)],'264572')
   seg([(x-1,y-1),(x+1,y-1)],'ccfae9')
 leg([(62,54,7),(55,66,5),(61,74,3),(54,85,2)],True)
 leg([(36,53,6),(29,62,4),(21,62,3),(18,73,2)],True)
 line([(43,42),(42,54),(38,58),(32,59)],K,2)
 line([(42,42),(41,54),(37,57),(32,58)],G)
 gem(41,54,3,'fff5a5','d97434')
 # flame mane streams behind the neck
 for i in range(5,-1,-1):
  brush([(31+i*2,27+i*3,4),(42+i*2,25+i*4,5),(49+i*3,30+i*3,4),(57+i*2,28+i*4+s,2),(62+i*2,22+i*5+s,.1)],ice if i%3 else white)
 for i in range(3):
  line([(40+i*2,31+i*4),(48+i*3,35+i*4),(55+i*3,35+i*4+s//2)],'55bdbf')
 # Short jade muzzle, dark nose and ivory cheek framed by the mane
 edge([(10,32),(16,29),(20,22),(27,20),(34,23),(35,31),(30,36),(23,37),(17,40),(11,39),(8,36)],'36728e')
 fill([(10,33),(17,29),(21,22),(31,22),(27,27),(21,31),(18,36),(12,38)],'72d9d1')
 fill([(10,34),(16,32),(20,27),(22,28),(20,32),(23,34),(31,32),(26,36),(20,37),(16,39),(11,38)],'fff4d9')
 edge([(29,25),(43,18),(40,25),(32,29)],'87eddc')
 poly([(33,26),(41,21),(38,25)],'234270')
 poly([(8,34),(10,32),(14,33),(12,36),(9,36)],K)
 seg([(10,33),(12,33)],'829cb5')
 seg([(11,36),(12,37),(16,37),(18,36)],'253052')
 poly([(18,27),(23,27),(31,24),(28,30),(24,33),(20,32)],K)
 oval(23,30,2,2,'ee8530');seg([(21,30),(22,31),(24,31),(25,29)],L)
 seg([(23,28),(23,30)],K);pt(22,29,'ffffff')
 line([(18,26),(22,26),(27,24),(31,21)],W,2)
 line([(26,32),(31,30),(36,27)],'8bf1dc')
 seg([(29,33),(33,31)],G)
 for path in [[(23,22),(18,16),(19,8),(14,4)],[(29,22),(37,14),(47,13),(56,5)],[(36,14),(37,8),(35,4)],[(44,13),(48,8),(48,3)],[(46,13),(55,14),(60,10)]]:gold(path)
 gem(23,22,3,L,'b45822')
 line([(14,38),(7,39),(4,44+v),(7,47+v),(12,46+v)],G)
 line([(19,36),(15,41),(9,42+v),(6,40+v)],L)
 for i,(x,y) in enumerate([(8,16),(66,14),(49,74),(82,65),(32,77),(87,55)]):
  if cos(i+t)>-.25:star(x,y,2,L)
 star(28+21*cos(t),28+21*sin(t),2,W)
 return g.im
def phoenix(t):
 start((96,96));s=round(3*sin(t));v=round(3*cos(t))
 # vermilion sun, broken halo and flecks of ink
 oval(48,26,17,17,'a62a37');oval(48,25,16,16,'f34736')
 oval(48,23,14,13,'ff6042')
 ring(48,26,20,'ffb35b')
 ink=[K,'696784','38354f','24223b','171528','110f21',K]
 silk=[K,'fff5d8','eae2db','b0acc1','5e5c7c','211f38',K]
 flame=[K,'fff297','ffab3a','ff4730','a71b33',K]
 # The train curls under her like the end of a calligraphy stroke.
 for j in range(3):
  brush([(48,48,4),(44-j*3,61,5),(29-j*4,66+j,4),(20-j*4,61+s,2),(17-j*4,52+j+s,.2)], [flame,silk,ink][j])
 brush([(48,51,5),(55,62,6),(73,68,6),(79+v,77,5),(63,87,4),(36,84+s,2),(26,77+s,.1)],ink)
 brush([(46,54,2),(53,67,4),(69,73,3),(62,80,2),(43,79+s,.15)],flame)
 brush([(50,53,4),(43,69,6),(28,77,5),(16,75+s,3),(6,66+s,.1)],silk)
 brush([(47,57,4),(39,73,5),(26,81,3),(14,81+s,.1)],ink)
 line([(49,58),(41,75),(27,85),(18,85+s)],'ff503a')
 line([(59,60),(83,69),(84+v,79),(72,88),(52,91+s//2)],'f97946')
 for a in range(18):
  x=6+((a*37)%84);y=70+((a*17)%22)
  if sin(a*5+t)>-.3:oval(x,y,a%2,a%2,K)
 # Two sets of primaries, cream centres and split black tips
 for side in (-1,1):
  def P(x,y,r):return (48+side*x,y,r)
  for i in range(7,-1,-1):
   x=[24,31,37,41,44,45,44,41,36][i]
   y=[5,7,10,16,23,31,39,47,53][i]+round((v-1)*.65)
   brush([P(6,47,4),P(16+i,34+i*2,5),P(x-4,y+9,3.5),P(x,y,.1)],ink)
   brush([P(9,44,2),P(19+i,32+i*2,3),P(x-3,y+7,1.6),P(x-1,y+3,.1)],silk if i in (0,1,3,5,7) else flame)
   if i in (1,4,6):
    pt(48+side*(x-1),y-1,K);pt(48+side*(x-3),y-3,'ff7141')
  for i in range(6,-1,-1):
   brush([P(4,47,5),P(13+i,38+i*2,4),P(18+3*i,19+6*i+v,.1)],ink)
  for i in range(3):
   line([(48+side*7,46+i*3),(48+side*(14+i*3),36+i*4),(48+side*(17+i*5),28+i*5+v)],['fff4c9','f79342','ef4531'][i])
 # sinuous neck and swept crest
 brush([(48,57,1),(47,48,8),(52,38,6),(53,29,4),(45,23,4)],ink)
 brush([(43,52,.3),(43,44,3),(48,34,3),(48,29,2),(42,25,.3)],silk)
 for i in range(3):
  brush([(47,22,2),(54,20+i*2,2),(60+i,13+i*4,1.5),(58+i*4+s,5+4*i,.15)],ink if i!=1 else flame)
 edge([(33,26),(40,20),(47,19),(53,24),(50,29),(43,27),(40,25)],'19172a')
 seg([(30,29),(31,26),(39,21)],K,2)
 seg([(30,29),(36,26),(40,26)],K,2)
 poly([(30,28),(38,22),(40,25),(35,26)],G)
 line([(39,22),(44,20),(52,18),(57,13)],W,2)
 seg([(41,23),(44,24),(49,21)],'ff4329',2);pt(44,23,W)
 line([(41,26),(48,28),(55,25),(59,23)],W)
 for i in range(3):seg([(46,44+i*3),(49,47+i*3),(53,42+i*3)],['ffde81','ff6b37','ca2b37'][i])
 star(49,47,2,L)
 star(48+20*cos(t),26+20*sin(t),2,L)
 return g.im
def madre(t):
 start((96,96));s=round(2*sin(t));v=round(2*cos(t))
 water=[K,'eaffc7','8decca','28bbb0','158189','175277','1f3456',K]
 ochre=[K,'fff3a4','ffbd46','da7232','8d3730',K]
 # Hair opens into tributaries. A gold fan rises behind the river spirit.
 for i in range(17):
  a=(i-8)*.178
  x=sin(a);y=-cos(a);r=36-(i%2)*5
  brush([(48+16*x,39+16*y,1),(48+26*x,39+26*y,3),(48+r*x,39+r*y,.2)],ochre)
 ring(48,39,23,'a24e26');ring(48,39,22,L)
 oval(48,41,22,24,K);oval(48,42,20,23,'0f414b')
 for side in [-1,1]:
  def P(x,y,r):return (48+side*x,y,r)
  for i in range(4):
   brush([P(15,29,4),P(21+i*2,43,5),P(27+i*3,55+s,5),P(36+i*2,48+s,3),P(35+i*2,40+i+s,.2)],pine if i%2 else jade)
  for i in range(3):
   brush([P(14+i*3,35,4),P(17+i*3,53,6),P(24+i*4,65,6),P(34+i*4,63+v,3),P(32+i*5,56+v,.2)],water)
 # mantle and breastplate
 edge([(43,42),(53,42),(60,50),(67,55),(62,68),(48,81),(34,68),(29,55),(36,50)],'73342d')
 fill([(45,43),(51,43),(54,50),(63,55),(48,65),(33,55),(42,50)],'bb5b38')
 for i in range(4):
  line([(31+i,54+i*4),(39,59+i*4),(48,62+i*4),(57,59+i*4),(65-i,54+i*4)],K,4)
  line([(31+i,53+i*4),(39,58+i*4),(48,61+i*4),(57,58+i*4),(65-i,53+i*4)],G,2)
  for x in range(39,58,6):pt(x,60+i*4,L)
 for i in range(3):
  seg([(37+i,57+4*i),(44,60+4*i),(52,60+4*i),(59-i,57+4*i)],'a24926')
 gem(48,63,6,L,'d16529');gem(48,63,4,'74ffe2','168381')
 # copper face, downcast eyes, ear discs and facial paint
 edge([(34,29),(48,21),(62,29),(60,41),(54,48),(48,51),(42,48),(36,41)],'88392f')
 fill([(37,31),(48,25),(59,31),(57,42),(48,49),(39,42)],'c36a40')
 for side in [-1,1]:
  def F(p,c,w=1):seg([(48+side*x,y) for x,y in p],c,w)
  F([(2,35),(6,33),(11,33)],'572331',2)
  F([(2,38),(6,39),(10,37),(12,35)],K,2)
  F([(3,37),(7,37),(9,36)],L)
  F([(6,41),(10,39)],'ffba53');F([(6,43),(9,41)],'fa9d3b')
  x=48+side*15
  oval(x,44,4,6,K);oval(x,44,3,5,G);oval(x,44,2,3,'83362a');gem(x,44,2,L,'f68035')
  gem(x,52+v//2,2,L,G)
 seg([(48,37),(47,42),(49,42)],'ffad63')
 seg([(46,45),(50,45)],'712236');pt(48,46,'ffac67')
 # heliconia crown
 for side in [-1,1]:
  for i in range(3):
   x=48+side*(12+i*5);y=26-i*2+round(sin(i+t))
   brush([(48+side*8,30,2),(x,y,4),(x+side*4,y-9,1),(x+side*4,y-12,.1)],fire)
   seg([(x-2,y-3),(x,y-1),(x+2,y-5)],L)
  line([(48,30),(48+side*12,26),(48+side*19,30)],K,4)
  line([(48,30),(48+side*12,26),(48+side*19,30)],G,2)
 gem(48,25,8,L,'c46320');gem(48,24,5,'abffcf','15857a')
 for i in range(3):
  for side in (-1,1):
   x=48+side*(i*3+1)
   brush([(48,22,2),(x,16+i,3),(x+side*i*2,8+i*2,.1)],jade)
 # Two arms cradle the river; waves meet in the foreground
 for side in [-1,1]:
  def P(x,y,r):return (48+side*x,y,r)
  brush([P(15,55,4),P(22,64,4),P(17,71,3),P(9,70,1)],['301c2a','fdab57','bd6338','87392e',K])
  seg([(48+side*17,68),(48+side*19,74)],G,2)
  for i in range(2):
   brush([P(1,82+i*6,3),P(15,82+i*6,5),P(33,71+i*6+s,5),P(41,75+i*6+s,3),P(37,80+i*6+s,.1)],water if not i else jade)
 for i in range(2):
  brush([(38,82+i*6,3),(48,82+i*6,3),(58,82+i*6,3)],water if not i else jade)
 for i in range(5):
  brush([(48,79,2),(48+(i-2)*4,75+v//2,3),(48+(i-2)*6,67+abs(i-2)*3+v//2,.1)],[K,'fffcdc','ffd59d','f67865','a63749',K])
 star(48,70+v//2,2,L)
 for side in [-1,1]:
  seg([(48+side*6,73),(48+side*9,71),(48+side*14,71)],"ffbc74",2)
 for i,(x,y) in enumerate([(9,26),(81,32),(22,63),(7,61),(86,57),(17,38),(57,89),(31,84)]):
  if cos(i+t*2)>.05:star(x,y+s,2,'fff699')
 star(16+9*cos(t),39+10*sin(t),2,L)
 return g.im
def colibri(t):
 start((96,96));s=round(3*sin(t));v=round(5*cos(t*2))
 storm=[K,'f3ffff','72faff','3889f1','4044be','392374','271e52',K]
 amethyst=[K,'ffced9','ed72ff','ab46d9','6538b2','362574',K]
 # concentric broken storm ring
 for r,col,step in [(29,'8f89f7',32),(31,'5146ac',60)]:
  for a in range(0,360,step):
   h=a+round(t*180/pi)
   g.d.arc((48-r,43-r,48+r,43+r),h,h+step-9,fill='#'+col)
 for side in [-1,1]:
  def P(x,y,r):return (48+side*x,y+offset,r)
  offset=0
  def bolt(p,c,w):
   seg([(48+side*x,y+offset) for x,y in p],c,w)
  for i in range(2):
   brush([P(0,54,4),P(9+i*3,66,4),P(14+i*10,68+v//2,3),P(17+i*13,81-i*8+s,.2)],storm if not i else jade)
  offset=5 if side<0 else 0
  # swept sword feathers surrounding the breast
  for i in range(6,-1,-1):
   x=[21,29,36,41,44,45,43][i]
   y=[9,11,15,21,31,41,52][i]+v+(max(0,18-3*i) if side<0 else 0)
   brush([P(4,49,4),P(13+i*2,37+i*3+v//2,5),P(x-6,y+12,3),P(x,y,.1)],storm if i%2 else jade)
   bolt([(13+i*2,39+i*3+v//2),(x-5,y+12),(x,y)],'b8ffff' if i%2 else '4bf3ea',1)
  for i in range(4):
   brush([P(4,52,5),P(12+i*3,43+i*3+v//2,4),P(18+i*6,31+i*7+v,.1)],plum if i%2 else jade)
  z=[(6,53),(23,38+v//2),(19,48+v//2),(37,33+v),(34,40+v),(44,27+v)]
  bolt(z,'644ef7',3);bolt(z,'f2ffff',1)
  offset=0
  if sin(t*2)>0:
   bolt([(28,61),(37,65+s),(33,67+s),(42,73)],'b7f6ff',1)
 # twin tail ribbons cradling a thunderbolt
 for side in (-1,1):
  brush([(48,55,4),(48+side*4,69,3),(48+side*10,79+s,2),(48+side*6,87+s,.1)],amethyst)
 p=[(50,61),(43,76),(49,75),(46,91),(55,70),(49,71),(52,61)]
 poly(p,'ffce4e');seg(p,'752f42');seg([(50,65),(46,73),(52,72),(47,87)],W)
 # head in profile, raised crest, jewel gorget
 brush([(45,33,6),(48,47,11),(48,58,8),(48,68,.1)],jade)
 for i in range(3):
  brush([(43,30,3),(46+i*3,20+i*2,4),(43+i*7,6+i*4+s,.15)],jade if i!=1 else storm)
 oval(44,33,11,11,K);oval(44,33,10,10,'107b86')
 fill([(34,32),(38,26),(46,24),(52,26),(45,28),(42,32)],'52eacd')
 poly([(34,33),(40,30),(48,32),(56,27),(52,36),(42,40),(36,38)],'122442')
 line([(35,31),(40,29),(46,30),(52,27)],'95ffe4')
 eye(41,33,G)
 line([(36,38),(43,39),(53,34)],W,2)
 poly([(35,33),(4,21),(35,38)],K)
 seg([(7,23),(34,35)],'f49d46');seg([(17,27),(31,33)],L)
 for i in range(4):
  x=44+i
  poly([(x-8+i,40+i*4),(x,42+i*4),(x+9-i,37+i*4),(x,50+i*4)],['782851','9e2560','64258c','412977'][i])
  seg([(x-6+i,41+i*4),(x,44+i*4),(x+7-i,40+i*4)],['ffbb57','ff628a','ee75ff','bc90ff'][i],2)
 gem(48,57,4,L,'ef712e')
 for i,(x,y) in enumerate([(9,13),(85,17),(6,57),(89,61),(24,79),(73,82)]):
  if sin(t*2+i)>.12:star(x,y+s,2,'69f5ff')
 return g.im



if __name__ == '__main__':
 for name,fn,ms in [('qilin_lunar',qilin,120),('fenix_tinta',phoenix,120),
                    ('madre_rio',madre,120),('colibri_tormenta',colibri,60)]:
  frames=[fn(i*pi/12) for i in range(24)]
  print(name,[min(f.getbbox()[k] for f in frames) if k<2 else max(f.getbbox()[k] for f in frames) for k in range(4)])
  frames[0].save(root/f'pesca/pez_{name}.png')
  frames[0].save(root/f'pesca/mitico_{name}.webp',save_all=True,append_images=frames[1:],duration=ms,loop=0,lossless=True,method=4)
