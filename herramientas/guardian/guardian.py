"""Guardian del Hilo Rojo. Run with Python and Pillow from any directory."""
from pathlib import Path
from math import sin, cos, pi, atan2, hypot
from PIL import Image, ImageDraw

root=Path(__file__).resolve().parents[2]/'assets'
void='100e22';navy='192041';blue='233960';sea='226185';teal='3b98ab';foam='8fddd5'
bronze='a64a3e';honey='e79850';ivory='fff1c5'
ink='151329';gold='f3b557';sun='fff0ae';pink='ff8380';red='f43544'
def start(size):
 global im,d
 im=Image.new('RGBA',size)
 d=ImageDraw.Draw(im)
def pt(x,y,c):d.point((round(x),round(y)),'#'+c)
def seg(p,c,w=1):d.line([(round(x),round(y)) for x,y in p],'#'+c,w)
def oval(x,y,a,b,c):d.ellipse((x-a,y-b,x+a,y+b),'#'+c)
def curve(p):
 p=[p[0]]+p+[p[-1]];out=[]
 for a,b,c,e in zip(p,p[1:],p[2:],p[3:]):
  for j in range(28):
   t=j/28
   out.append(tuple(.5*(2*v+(w-u)*t+(2*u-5*v+4*w-z)*t*t+(3*v-u-3*w+z)*t**3) for u,v,w,z in zip(a,b,c,e)))
 return out+[p[-2]]
def line(p,c,w=1):seg(curve(p),c,w)
def fill(p,c):d.polygon([(round(a),round(b)) for a,b in curve(p+[p[0]])],'#'+c)
def mir(p):return [(89-x,y) for x,y in p]
def star(x,y,r=2,col=gold):
 seg([(x-r+1,y),(x+r-1,y)],col);seg([(x,y-r),(x,y+r)],col);pt(x,y,'fffce0')
def plume(p,n=0):
 cs=[(void,foam,teal,sea,blue,navy,void),(void,sun,honey,'ce4441','831e3a',void),(void,ivory,gold,bronze,void)][n]
 q=curve(p)
 for i,(x,y,r) in enumerate(q):
  u,v,_=q[max(i-1,0)];a,b,_=q[min(i+1,len(q)-1)]
  ang=atan2(b-v,a-u)
  for j in range(-int(r*4),int(r*4)+1):
   c=cs[min(len(cs)-1,int(.5*(j/(4*r)+1)*len(cs)))]
   pt(x-sin(ang)*j/4,y+cos(ang)*j/4,c)
def wire(p,t):
 q=curve(p)
 for x,y in q:oval(round(x),round(y),1,1,'84132d')
 seg([(x,y+.65) for x,y in q],'cd1933')
 seg(q,'ff4245')
 for i,(x,y) in enumerate(q):
  if sin(i*.098-t*2)>.52:pt(x,y,'ffac81')
def pearl(x,y,light):
 oval(x,y,3,3,void);oval(x,y,2,2,gold);oval(x,y-1,2,2,ivory if light else navy)
 pt(x-1,y-2,'ffffff');pt(x,y-2,'fffbe4' if light else '7ebace')
def body():
 q=curve([(44,49,15),(40,40,14),(42,31,10),(54,25,7),(60,20,5),(60+round(tail*.4),14,3)])
 pal=[void,'bb7550','f3cd87',teal,sea,blue,navy,blue,sea,teal,sea,blue,navy,blue,sea,teal,'efcc99',gold,void]
 a=0;prev=q[0]
 for i,(x,y,r) in enumerate(q):
  u,v,_=q[max(i-1,0)];b,c,_=q[min(i+1,len(q)-1)]
  ang=atan2(c-v,b-u);a+=hypot(x-prev[0],y-prev[1]);prev=q[i]
  for j in range(-int(r*4),int(r*4)+1):
   z=j*.25/r
   col=pal[min(len(pal)-1,int(.5*(z+1)*len(pal)))]
   if abs(z)<.77 and (a+abs(z)*5)%8<2:col=navy
   if abs(z)<.66 and (a+abs(z)*5)%8<.72:col=teal
   pt(x-sin(ang)*j/4,y+cos(ang)*j/4,col)
def horn(p):
 line(p,void,3);line(p,honey,2);line(p,sun)
def knot(x,y):
 for sign in [-1,1]:
  line([(x,y),(x+sign*4,y-2),(x+sign*4,y+1),(x,y+2),(x-sign*2,y),(x,y-2)],red)
  pt(x+sign*4,y-1,pink)
  seg([(x,y+3),(x+2*sign,y+7)],'cb2540')
 seg([(x,y),(x,y+7)],red);pt(x,y,sun);seg([(x-1,y+3),(x+1,y+3)],gold)
def guardian(t):
 global tail
 start((90,90))
 tail=round(3*sin(t));sway=round(1.4*sin(t-.7));up=round(cos(t))
 def feather(p,n=0):
  plume([(x+round(tail*max(0,(21-y)/17)),y+round(up*(x-60)/23),r) for x,y,r in p],n)
 feather([(60,19,3),(57,11,4),(48,7,3),(38,4,.2)])
 feather([(59,16,1),(53,9,1.4),(43,5,.1)],0)
 feather([(60,19,2),(65,10,4),(74,7,3),(84,3,.2)])
 feather([(60,17,1),(54,12,1.2),(44,6,.2)],2)
 line([(58+round(tail*.4),14),(52+round(tail*.7),9),(43+tail,6-up)],'64c1c9')
 feather([(61,17,1),(68,11,1.4),(79,6,.1)],2)
 feather([(59,22,3),(72,19,3.2),(80,12,.1)],1)
 plume([(54,26,3),(60,26,1.6),(65,23,.1)],2)
 plume([(46,26,3),(41,16,3),(32,12+sway,.1)],1)
 plume([(39,28,4),(33,18,3),(23,15+sway,.1)],0)
 body()
 line([(42,40),(40,34),(43,30),(50,26),(56,24)],'5099a5')
 for x,y in [(43,31),(52,26),(59,21),(40,36)]:star(x,y,1)
 for M in [lambda p:p,mir]:
  def fan(p):
   return M([(x+round(2*sin(t+.5)*min(1,max(0,(28-x)/20))),y+round(3*cos(t)*min(1,max(0,(43-y)/21)))) for x,y in p])
  def f(p,c):fill(fan(p),c)
  def l(p,c,w=1):line(fan(p),c,w)
  f([(34,43),(23,35),(9,21),(7,32),(10,46),(19,53),(33,53)],void)
  f([(31,44),(22,36),(10,24),(9,36),(14,47),(23,52),(30,50)],blue)
  f([(31,44),(19,34),(10,25),(12,37),(22,47),(30,48)],sea)
  l([(31,44),(18,34),(10,23)],foam)
  l([(28,44),(17,35),(11,28)],teal,2)
  l([(30,48),(17,39),(10,30)],'76c6c4')
  l([(28,49),(16,43),(10,35)],gold)
  l([(28,51),(17,47),(11,40)],teal)
  l([(29,52),(19,50),(15,46)],honey)
  for x,y in fan([(16,37),(21,42),(18,45),(24,49)]):pt(x,y,sun)
  horn(M([(33,43),(26,36),(23,27)]))
  line(M([(28,39),(29,34),(29,32)]),honey)
  line(M([(26,36),(21,33),(19,31)]),gold)
  f([(33,43),(28,44),(21,40),(25,48),(31,52)],navy)
  l([(32,47),(27,46),(23,43)],gold)
 fill([(26,52),(30,44),(39,38),(50,38),(59,44),(63,54),(59,62),(44,66),(30,62)],void)
 oval(44,56,17,8,'bc6a45');oval(44,57,15,7,'ffce83');oval(44,58,12,6,ivory)
 fill([(27,54),(31,45),(40,38),(49,38),(58,44),(62,55),(56,60),(45,59),(32,60)],navy)
 fill([(29,53),(35,43),(41,36),(48,38),(54,43),(60,53),(46,57)],sea)
 fill([(36,51),(40,42),(45,38),(51,44),(53,51),(45,56)],blue)
 for M in [lambda p:p,mir]:
  def l(p,c,w=1):line(M(p),c,w)
  l([(28,50),(33,44),(39,40)],teal)
  l([(29,47),(33,43),(35,42)],foam)
  for i in range(3):l([(30+4*i,48-3*i),(33+3*i,48-2*i),(37+2*i,51-2*i)],navy,2)
  l([(31,57),(36,59),(44,59)],'a55447')
  l([(37,62),(34,67),(29,69+up)],gold)
  l([(40,63),(39,66),(37,67+up)],'c98351')
  l([(38,53),(40,55),(44,55)],'294568')
  l([(28,54),(30,56),(34,57)],teal)
  for x,y in M([(39,56),(40,56)]):pt(x,y,void)
  for x,y in M([(35,47),(38,44),(41,42)]):pt(x,y,'8bccc3')
 for x in (33,56):
  oval(x,53,4,3,void);oval(x,53,3,2,honey);oval(x,53,2,2,sun);oval(x,52,1,2,void);pt(x-1,52,ivory)
 for M in [lambda p:p,mir]:line(M([(29,49),(34,51),(38,55)]),navy,2)
 line([(29,48),(34,50),(38,54)],sun);line([(60,48),(55,50),(51,54)],sun)
 star(44,47,3);pt(44,52,gold)
 line([(39,59),(44,59),(50,59)],ink)
 for i,M in enumerate([lambda p:p,mir]):
  p=round(1.4*sin(t+i*pi+.8));q=round(1.5*cos(t+i*pi))
  wire(M([(31,58),(19,54+p),(9+q,55+p),(4+q,63),(9+q,70+p),(19+p,74),(25+p,71),(22+p,66),(17+p,68),(22+p,74),(36+sway,77),(44+sway,79)]),t)
  x,y=M([(21+p,67)])[0];pearl(x,y,i)
 x=44+sway
 knot(x,79)
 for side in [-1,1]:
  line([(x,78),(x+4*side,77),(x+5*side,80),(x+2*side,81),(x,78)],'ff5b50')
  pt(x+4*side,77,'ffb38a');pt(x+2*side,79,'861839')
 seg([(x,82),(x,87)],red);seg([(x-1,83),(x+1,83)],gold);pt(x,79,sun)
 return im

def pendant(t):
 # A single silk heart. The two loose ends uncoil from the top cleft.
 start((15,30))
 u=min(1,max(0,(-.10-cos(t))/.89))
 u=u*u*(3-2*u)
 cx=7
 seg([(cx,1),(cx,8)],'6f2432')
 seg([(cx-1,1),(cx+1,1)],'4c1827')
 pt(cx,1,gold)
 pearls=[]
 for sign in [-1,1]:
  heart=[(0,17),(3,14),(6,10),(6,7),(4,5),(2,5),(0,8)]
  # The pearls draw the two halves from the clasp outwards.
  q=curve([(cx+sign*x,y) for x,y in heart])
  q=q[:round(len(q)*(1-.86*u))]
  x,y=q[-1]
  seg([(cx,8),(x,y)],'b92843')
  seg([(x,y+1) for x,y in q],'78152c')
  seg(q,'fa223e')
  for k,(x,y) in enumerate(q):
   if sin(k*.043-2*t)>.82:pt(x,y,'ff9285')
  pearls.append(q[round((len(q)-1)*(.76+.24*u))])
 for i,(x,y) in enumerate(pearls):
  x,y=round(x),round(y)
  x=min(12,max(2,x))
  oval(x,y,2,2,'942a41')
  oval(x,y,1,1,'cc7863' if i==0 else '7389ae')
  seg([(x-1,y),(x+1,y)],'ffeab4' if i==0 else 'c4ebf8')
  pt(x,y-1,'ffffff');pt(x,y,'fffef0');pt(x-1,y-1,'ffefd3')
 # Crossed strands, gold clasp and fringed silk tassel.
 for side in (-1,1):
  line([(7,17),(7+side*3,19),(7,22),(7-side*2,20),(7,18)],'82122f',2)
  seg([(7,17),(7+side*3,20),(7,23),(7-side*2,20),(7,18)],red)
  pt(7+side*2,19,pink)
  seg([(7,23),(7+side+round(sin(t)),27)],'a51734')
 pt(7,20,sun)
 seg([(6,23),(8,23)],gold)
 seg([(7,24),(7+round(sin(t)),28)],red)
 return im

def strip(fn,n):
 frames=[fn(2*pi*i/n) for i in range(n)]
 w,h=frames[0].size
 sheet=Image.new("RGBA",(w*n,h))
 for i,f in enumerate(frames):sheet.paste(f,(i*w,0))
 return sheet

if __name__=="__main__":
 guardian(0).save(root/'pesca/pez_hilo_rojo.png')
 frames=[guardian(i*pi/20) for i in range(40)]
 frames[0].save(root/'pesca/celestial_hilo_rojo.png', save_all=True, append_images=frames[1:], duration=110, loop=0, disposal=0, blend=0)
 pendant(0).crop((1,1,14,29)).save(root/'tienda/deco_nudo_destino.png')
 strip(pendant,32).save(root/'tienda/anim_nudo_destino.png')
