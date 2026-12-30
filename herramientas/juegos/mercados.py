"""Hand-drawn 20px menu sprites, rendered once for the offline game."""
from pathlib import Path
from PIL import Image, ImageDraw
out=Path(__file__).resolve().parents[2]/'assets/juegos'
k='#412335'; cream='#fff1bc';w='#fffbec';g='#e89c36';b='#a04b28';r='#d54441';leaf='#36805b';mint='#96cd82'; pink='#f69a97'
def egg(x,y,rx,ry,c,edge=k):d.ellipse((x-rx,y-ry,x+rx,y+ry),fill=c,outline=edge)
def line(coords,c,n=1):d.line(coords,c,n)
def poly(coords,c):d.polygon(coords,c,k)
def dot(x,y,c):d.point((x,y),c)
def ball(x,y,s,c,shadow):
 egg(x,y,s,s,c)
 line([(x-s+2,y+s-2),(x,y+s-1),(x+s-2,y+s-2),(x+s-1,y)],shadow)
 line([(x-s+2,y-1),(x-1,y-s+2)],w)
for name in ['haws','bun','tea','arepa','empanada','bunuelos','dango','taiyaki','ice','cookie','cocoa','cane']:
 im=Image.new('RGBA',(20,20));d=ImageDraw.Draw(im)
 if name in ['haws','dango']:
  line([(4,18),(16,2)],k,3);line([(4,18),(16,2)],g)
  for i,c in enumerate([mint,cream,pink] if name=='dango' else [r]*3):
   ball(6+4*i,13-5*i,3,c,leaf if i==0 and name=='dango' else b)
 elif name=='bun':
  egg(10,12,9,6,cream)
  poly([(2,12),(4,7),(7,5),(7,3),(10,4),(13,3),(13,5),(16,7),(18,12)],cream)
  line([(3,12),(17,12)],cream,2)
  for x in [5,9,14]:line([(10,5),(x,10)],'#d9a76c')
  line([(6,15),(10,16),(14,15)],g)
 elif name in ['tea','cocoa']:
  c=leaf if name=='tea' else r
  egg(15,10,4,4,c);egg(15,10,2,2,'#00000000')
  poly([(2,6),(15,6),(14,15),(12,17),(5,17),(3,15)],c)
  egg(8,6,6,3,cream);egg(8,6,5,2,mint if c==leaf else b,None)
  for x in [6,10]:line([(x,4),(x-1,2),(x,0)],w)
  line([(5,10),(5,14)],cream);line([(8,11),(12,11)],cream)
 elif name=='arepa':
  egg(10,11,9,6,g);egg(10,9,9,6,cream)
  for x in [5,9,13]:line([(x,6),(x+2,11)],b)
  for x,y in [(5,11),(14,7),(9,5),(12,12)]:dot(x,y,g)
 elif name=='empanada':
  poly([(1,11),(4,6),(9,3),(14,4),(18,8),(17,13),(13,16),(7,17),(3,15)],g)
  line([(2,11),(7,15),(13,14),(16,11),(17,8)],b,2)
  line([(4,8),(8,5),(12,5)],cream)
  for x in range(5,16,3):dot(x,14-abs(10-x)//3,cream)
 elif name=='bunuelos':
  for x,y in [(10,6),(5,13),(14,13)]:ball(x,y,5,g,b);dot(x+2,y-1,b)
 elif name=='taiyaki':
  poly([(11,9),(18,4),(17,10),(18,15),(11,12)],g)
  egg(8,10,7,6,g);egg(4,9,1,1,k);dot(4,8,w)
  line([(6,6),(7,10),(6,14)],b)
  for x in [9,12]:line([(x,7),(x+2,9),(x,11),(x+2,13)],b)
 elif name=='ice':
  ball(10,9,7,w,pink);egg(10,5,5,3,pink,r)
  poly([(2,10),(18,10),(13,16),(11,16),(14,18),(6,18),(9,16),(7,16)],'#77bad0')
  line([(5,12),(15,12)],w);egg(11,2,2,2,r)
 elif name=='cookie':
  ball(10,10,8,g,b)
  for x,y in [(6,8),(9,12),(14,7),(14,13),(10,5)]:egg(x,y,1,1,b)
 elif name=='cane':
  p=[(5,17),(12,4),(15,3),(17,5),(16,8)]
  line(p,k,6);line(p,w,4)
  for x,y in [(6,15),(8,11),(10,7),(13,4),(16,7)]:line([(x-1,y-1),(x+1,y+1)],r,2)
 im.save(out/('snack_'+name+'.png'))
