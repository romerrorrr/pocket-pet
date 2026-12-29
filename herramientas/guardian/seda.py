"""Hang the original silk heart in the main room. Run with Pillow and NumPy."""
from guardian import root,curve
from PIL import Image
import numpy as np
src=Image.open(root/'pesca/rollo_hilo_rojo.png').convert('RGBA')
w,h=src.size
y,x=np.mgrid[:h,:w]
a=np.array(src,dtype=float)
path=np.array(curve([(34.5,52),(27,45),(16,35),(9,25),(8,16),(13,9),(20,5),(27,6),(32,10),(34.5,16)]))
dist=np.hypot(*np.diff(path,axis=0).T).cumsum()
d=np.linspace(0,dist[-1],160)
px,py=[np.interp(d,np.r_[0,dist],p) for p in path.T]
near=np.argmin((np.minimum(x,69-x)[:,:,None]-px)**2+(y[:,:,None]-py)**2,axis=2)/159
def put(b,color,mask):
 m=mask[:,:,None].clip(0,1)
 alpha=b[:,:,3:4]/255
 new=m+alpha*(1-m)
 b[:,:,:3]=(np.array(color)*m+b[:,:,:3]*alpha*(1-m))/np.maximum(new,1e-10)
 b[:,:,3:4]=255*new
def pearl(b,cx,cy,color,power):
 r=np.hypot(x-cx,y-cy)
 put(b,color,power*.54*np.exp(-r*r/65))
 put(b,(153,55,47),power*(r<3.4))
 put(b,color,power*(r<2.8))
 put(b,(255,255,244),power*(np.hypot(x-cx+.6,y-cy+.8)<1.65))
def draw(i):
 if i==0:return src
 b=a.copy()
 if i<=26:
  u=i/26
  pos=1-u*u*(3-2*u)
  b[:,:,3]*=np.where(y>=52,1,np.clip((pos-near)*np.where(a[:,:,3]>150,24,5)+.5,0,1))
  j=round(pos*159)
  for cx,c in [(px[j],(255,188,65)),(69-px[j],(95,222,255))]:
   pearl(b,cx,py[j],c,min(1,i/3))
 else:
  t=(i-26)/20
  # A double beat travels over the silk, then fades back to the untouched sprite.
  glow=np.exp(-((t-.17)/.13)**2)+.67*np.exp(-((t-.51)/.14)**2)
  b[:,:,:3]+=glow*np.array([60,37,12])
  b[:,:,3]+=glow*.52*np.sqrt(a[:,:,3]/255)*(255-b[:,:,3])
  p=(1-t)*1.15
  shine=np.exp(-((near-p)/.092)**2)*(y<53)*(a[:,:,3]>155)
  b[:,:,:3]+=shine[:,:,None]*[100,146,70]
  for cx,cy,delay in [(35,15,.03),(10,12,.22),(57,8,.29),(47,42,.56),(34,70,.76)]:
   k=max(0,1-abs(t-delay)/.17)
   dx,dy=abs(x-cx),abs(y-cy)
   put(b,(255,205,90),k*np.exp(-(dx*dx+dy*dy)/30))
   put(b,(255,251,214),k*((dx+1)*(dy+1)<1+7*k))
 return Image.fromarray(np.uint8(np.clip(b,0,255)))
def pendant(i):
 # A fixed silk cord supports the knot even while both halves are unspooled.
 from PIL import ImageDraw,ImageFilter
 a=draw(i).resize((31,38),Image.Resampling.BOX)
 frame=Image.new('RGBA',(33,48))
 pen=ImageDraw.Draw(frame)
 pen.line((16,1,16,15),'#812036')
 if 0<i<=26:pen.line((16,15,16,32),(114,37,31,min(215,32*i)))
 pen.line((15,1,17,1),'#482435')
 pen.line((16,2,16,5),'#d7383b')
 pen.rectangle((15,6,17,8),'#802535')
 pen.line((15,7,17,7),'#ffc753')
 pen.point((16,6),'#fff5b7')
 # Deep red edge to keep the fine silk readable against a bright window.
 mask=a.getchannel('A').point(lambda v: 255 if v>144 else 0)
 shadow=Image.new('RGBA',a.size,'#501327')
 shadow.putalpha(mask.filter(ImageFilter.MaxFilter(3)).point(lambda v: int(.43*v)))
 frame.alpha_composite(shadow,(1,9))
 frame.alpha_composite(a,(1,9))
 return frame

if __name__=='__main__':
 strip=Image.new('RGBA',(47*33,48))
 for i in range(47):strip.paste(pendant(i),(33*i,0))
 strip.save(root/'tienda/anim_nudo_destino.png',optimize=True)
 pendant(0).crop((1,1,32,47)).save(root/'tienda/deco_nudo_destino.png')
