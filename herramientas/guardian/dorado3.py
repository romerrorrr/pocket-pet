"""El Dorado. Cuádrica por articulación, con rosetas en coordenadas de la piel.
Ejecutar hornear.py dorado3 jaguar_del_sol, fichas.py jaguar_del_sol y rollos.py jaguar_del_sol."""
from math import sin, cos, pi
import numpy as np
from escultura import Escena, giro, uni, suave, R, BAYER, lienzo

DURA, CICLO = 8, 3
pal = [R(s) for s in [
    '030713 080d1c 10162b 172638 254054 337170 6db49a',
    '521827 943b1b d2701b f4a32a ffd553 fff3a1 fffde4',
    '030617 050719 080b1f 0c0d20 13142a 251432 392642',
    '052235 03514e 048c70 1bce8c 53ffc0 caffd8 ffffff',
    '433044 726072 ab9091 d4baa4 f2d6b6 ffe8cd fffceb',
    '2b0e24 5c1933 8e273c be4142 e56d55 ff9771 ffc59a']]

def ease(t):
    u=min(1,max(0,t))
    return u*u*(3-2*u)

def escena(s,det=1):
    t=(s-8)*2*pi/3
    # Gathering weight, extension, flight, compression, recovery.
    load=ease((s-1.6)/1.3)
    jump=ease((s-3)/.65)
    u=min(1,max(0,(s-3.12)/2.38))
    air=4*u*(1-u)
    land=ease((s-5.05)/.45)
    rise=ease((s-5.58)/1.64)
    crouch=load-jump+land-rise
    close=ease((s-4.46)/.94)-ease((s-5.5)/1.9)
    return dict(t=t,run=0, yaw=57-46*jump+36*rise,turn=-30+20*jump-51*rise,
                foco=42+12*load+64*close-7*rise,dx=-8+4*jump+4*rise,
                dy=9+28*(1-ease(s/1.6))-21*air+21*close,air=air,crouch=crouch,rise=rise)

def dibujo(t,run,yaw,turn,foco,dx,dy,air=0,crouch=0,rise=0):
    W,H=520,290
    k=foco/56
    E=Escena(W,H,foco*16,16,260+dx*k,145+dy*k)
    G=giro(yaw)
    phase=t*3
    breath=.032*sin(t)
    origin=np.array([0.,breath-.39*crouch+run*.12*cos(2*phase),0.])
    # Project each solid's silhouette, then solve its front surface at pixel centres.
    def ball(p,r,mat=0,A=np.eye(3),spots=False,shade=0):
        C=G@p
        S=foco*16/(16-C[2])
        B=G@A*r
        a,b=B[:2]
        mid=np.array([E.cx+C[0]*S,E.cy-C[1]*S])
        w,h=np.linalg.norm(B[:2],axis=1)*S+1
        x,y=mid
        if x-w>=W or y-h>=H:return
        Y,X=np.mgrid[max(0,int(y-h)):min(H,max(0,int(y+h)+1)),max(0,int(x-w)):min(W,max(0,int(x+w)+1))]
        if not X.size:return
        inv=(G@A).T/np.array(r)[:,None]
        d=inv[:,2]
        v=np.stack([(X.ravel()-x)/S,(y-Y.ravel())/S],1)@inv[:,:2].T
        l=v@d
        root=l*l+(d@d)*(1-(v*v).sum(1))
        z=(np.sqrt(root.clip(0))-l)/(d@d)
        I=(Y*W+X).ravel()
        ok=(root>=0)&(C[2]+z>E.z[I])
        i=I[ok]
        if not i.size:return
        u=v[ok]+z[ok,None]*d
        E.z[i]=C[2]+z[ok]
        E.N[i]=uni(u@inv)
        E.mat[i]=mat
        E.tono[i]=shade
        if spots:
            X,Y,Z=(u*r).T
            j=Y*2.67
            f=(Z+.48*X)*2.57+.5*np.round(j)
            seed=np.round(j)*4+np.round(f)*7
            D=np.hypot(f-np.round(f),j-np.round(j))+.043*np.sin(27*Z+14*X+seed)
            gold=((D>.225)&(D<.345)&(np.sin(18*X-22*Y+seed)<.81))|((D<.095)&(np.cos(seed)>0))
            E.mat[i[gold]]=1
            E.tono[i[gold]]=-.355+.12*np.cos(seed[gold]+t)
    def link(p,q,r,mat=0,spots=False):
        vec=np.array(q)-p
        n=uni(vec)
        a=uni(np.cross(n,[.031,.11,1]))
        ball((np.array(p)+q)/2,[r,r,np.linalg.norm(vec)/2+r*.5],mat,np.stack([a,np.cross(n,a),n],1),spots)
    def cord(pts,r,mat,n):
        pp=suave(pts,np.linspace(0,1,n))
        for p,q in zip(pp,pp[1:]):link(p,q,r,mat)
    # Faceted ceremonial metalwork with real depth against the fur.
    def tri(P,m,tone):
        V=np.array(P)@G.T
        X,Y=E.proy(V)
        Y0,X0=np.mgrid[max(0,int(Y.min())):max(0,int(Y.max())+1),max(0,int(X.min())):max(0,int(X.max())+1)]
        x,y=X0.ravel(),Y0.ravel()
        a,b=X[1:]-X[0]
        c,d=Y[1:]-Y[0]
        det=a*d-b*c
        if abs(det)<.01:return
        u=((x-X[0])*d-(y-Y[0])*b)/det
        v=((y-Y[0])*a-(x-X[0])*c)/det
        i=y*W+x
        z=V[0,2]+u*(V[1,2]-V[0,2])+v*(V[2,2]-V[0,2])
        mask=(u>=0)&(v>=0)&(u+v<=1)&(x<W)&(y<H)&(z>E.z[i.clip(0,W*H-1)])
        j=i[mask]
        E.z[j]=z[mask]
        E.mat[j]=m
        E.tono[j]=tone
        E.N[j]=[0,.27,.96]
    def blade(p,q,width,mat=1,shade=0):
        v=q-p
        side=uni(np.cross(v,[0,0,1]))*width
        mid=p+.39*v
        ridge=mid+[0,0,width*.5]
        for k in [-1,1]:
            tri([p,mid+side*k,ridge],mat,.15*k+shade)
            tri([ridge,mid+side*k,q],mat,.2*k+shade-.09)
    # Long flexible waist and high shoulder blades.
    ball(origin+[0,.12,.05],[.535,.60,1.72],0,giro(0,0,1),True)
    ball(origin+[0,.13,-1.17],[.51,.59,.64],0,spots=True)
    ball(origin+[0,.06,.99],[.642,.774,.94],0,spots=True)
    tail=suave([origin+[0,.24,-1.5],[-.15,-.15,-2.06],[-.49,-.38+.18*sin(t),-2.64],[-.81,.05+.22*sin(t+.6),-3.18],[-.83,.74+.27*sin(t+1),-3.62],[-.45,.93+.26*sin(t+1.5),-4.08]],np.linspace(0,1,40))
    for j,(p,q) in enumerate(zip(tail,tail[1:])):link(p,q,.123-.00145*j,1 if j in (15,18,28,29,33,34) else 0)
    for d in (-1,1):
        for front in (True,False):
            f=1 if front else -1
            a=phase+.49*d+(0 if front else pi)
            hip=origin+[d*.40,.19,1.09*f]
            stride=run*1.02*sin(a)
            reach=(.29-.33*d if front else -.28-.23*d)+stride+air*(1.05*f+.27*d)
            paw=np.array([d*(.56+.14*air),-1.29+air*(.69+.26*d*f)+run*.64*max(0,cos(a)),hip[2]+reach])
            bend=(hip+paw)/2+[.08*d,.13 if front else .29,-f*(.39+.37*crouch+.14*run*cos(a))+.17*stride]
            wrist=paw+[0,.31 if front else .46,-.17 if front else -.29]
            if not front:wrist[2]-=.12*crouch
            link(hip+[0,.24,0],bend,.325 if front else .375,0,True)
            ball(bend,[.245,.255,.25],0)
            link(bend,wrist,.19 if front else .16,0,True)
            link(wrist,paw,.161)
            for v in (.04,.36):
                ball(wrist*(1-v)+paw*v,[.18,.039,.19],1,giro(0,0,-28))
            ball(paw,[.247,.149,.258])
            for j in (-1,0,1):
                toe=paw+[j*.141,-.053,.178-.05*abs(j)]
                ball(toe,[.099,.098,.148],0,shade=.07)
                ball(toe+[0,-.034,.124],[.021,.035,.045],1)
    # Collar of stepped gold and jade plates.
    head=.43+.28*rise-.12*crouch+.045*sin(t)
    link(origin+[0,.07,1.08],origin+[0,head,1.82],.568,0,True)
    for j in range(-7,8):
        a=j*pi/16
        p=origin+[.637*sin(a),.26-.72*cos(a),1.21+.56*cos(a)]
        blade(p+[0,.23,-.11],p+[.08*sin(a),-.07-.13*cos(a)**6,.02],.109)
        blade(p+[0,.11,-.03],p+[.045*sin(a),-.08,.046],.055,3 if j%3==0 else 2,-.18)
    # Planes of the brow, swept ear rims and cheek tufts.
    F=giro(turn+rise*3*sin(t),1.7*sin(t),-7+12*rise-12*crouch)
    base=origin+[0,head,1.81]
    def pt(x,y,z):return base+F@[x,y,z]
    def face(p,r,m=0,ang=0,shade=0):
        ball(pt(*p),r,m,F@giro(0,ang),shade=shade)
    face([0,0,0],[.668,.573,.657])
    jaw=.014+.186*air
    face([0,-.363-jaw,.539],[.29,.14,.27],0)
    face([0,-.31-jaw*.5,.638],[.295,.089+jaw*.5,.204],2)
    for d in (-1,1):
        face([.509*d,.373,-.115],[.18,.214,.12],0,-d*49)
        face([.516*d,.407,-.048],[.14,.156,.072],1,-d*49)
        face([.513*d,.406,-.022],[.124,.142,.065],2,-d*49)
        face([d*.373,-.115,.243],[.335,.297,.303])
        for j in range(4):
            blade(pt(d*.39,.08-j*.089,.54),pt(d*(.91-.055*j),.21-j*.188,.033),.153,0,-.25)
            blade(pt(d*.48,.062-j*.085,.538),pt(d*(.85-.05*j),.17-j*.184,.19),.025,1,-.13)
        # Votive feather blades, with a different lag on each tip.
        for j in range(5):
            p=pt(d*(.13+j*.088),.31,.12)
            q=pt(d*(.34+j*.184),1.14-j*.115+.046*sin(t+j),-.45-.15*j)
            blade(p,q,.145,1,-.09)
            blade(p+[0,0,.048],q*.92+p*.08+[0,0,.035],.103,3 if j in (1,3) else 0,-.3)
            blade(p+[0,0,.09],q*.78+p*.22+[0,0,.067],.019,1)
        face([d*.258,.048,.546],[.224,.121,.11],2,17*d)
        blink=1-.91*ease((.16-abs(t-4.23))/.13)
        face([d*.25,.046,.627],[.128,.048*blink,.041],3,18*d,.012)
        face([d*.229,.048,.662],[.024,.052*blink,.012],2)
        blade(pt(d*.077,.048,.684),pt(d*.648,.31,.437),.08)
        blade(pt(d*.106,.135,.65),pt(d*.454,.354,.486),.038)
        blade(pt(d*.128,-.012,.679),pt(d*.433,-.21,.562),.036,1,-.11)
        for j in range(3):
            face([d*(.36+j*.055),-.08-.046*j,.571-j*.027],[.027,.033,.025],2)
        blade(pt(d*.216,-.236,.778),pt(d*.203,-.51-.055*air,.824),.042,4,.3)
        face([d*.149,-.211,.713],[.195,.127,.184],0,0,.17)
        for j in range(3):
            cord([pt(d*x,y-.044*j,z) for x,y,z in [(.228,-.192,.88),(.52,-.225,.79),(.94,-.15-.149*j,.41)]],.006,1,5)
    face([0,-.039,.59],[.149,.243,.207])
    face([0,-.149,.885],[.149,.069,.054],2)
    blade(pt(-.13,-.118,.924),pt(.13,-.118,.924),.014,1)
    blade(pt(0,.071,.697),pt(0,.849,.167),.141)
    blade(pt(0,.174,.707),pt(0,.596,.43),.077,3)
    i=np.flatnonzero(E.mat>=0)
    N=E.N[i]
    l=N@uni(np.array([-.45,.83,.44]))
    q=.22+.33*l+.1*N[:,2]+E.tono[i]+.19*(1-N[:,2])**3
    q+=.218*(E.mat[i]==1)+.15*(E.mat[i]==3)+.19*np.maximum(0,N@uni(np.array([-.26,.45,.86])))**18
    q[(E.mat[i]==1)&(E.tono[i]!=0)]=np.clip(q[(E.mat[i]==1)&(E.tono[i]!=0)],.07,.58)
    q+=.54*BAYER[i//W%4,i%4]/7
    c=np.zeros((W*H,3),np.uint8)
    c[i]=np.array(pal)[E.mat[i],(q*7).astype(int).clip(0,6)]
    edge=(N[:,2]<.21)&(l>.42)
    c[i[edge]]=[255,208,100]
    return lienzo(c,E.mat>=0,W,H,'090819')

if __name__ == '__main__':
    # The distant runner seen during the fight, one stride.
    from pathlib import Path
    from PIL import Image
    strip=Image.new('RGBA',(96*12,60))
    for n in range(12):
        p=escena(n/12)
        p.update(foco=12,dx=28,dy=0,run=1,yaw=82,turn=-24)
        strip.paste(dibujo(**p).crop((212,115,308,175)),(n*96,0))
    strip.save(Path(__file__).resolve().parents[2]/'assets/pesca/paso_jaguar_del_sol.png')
