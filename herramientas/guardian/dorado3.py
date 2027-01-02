"""El Dorado. Cuádrica por articulación, con rosetas en coordenadas de la piel.
Ejecutar hornear.py dorado3 jaguar_del_sol, fichas.py jaguar_del_sol y rollos.py jaguar_del_sol."""
from math import sin, cos, pi
import numpy as np
from escultura import Escena, giro, uni, suave, R, BAYER, lienzo

DURA, CICLO = 8, 3
pal = [R(s) for s in [
    '060818 0c1022 151830 20233c 2e3551 44516a 71869a',
    '521827 943b1b d2701b f4a32a ffd553 fff3a1 fffde4',
    '030617 050719 080b1f 0c0d20 13142a 251432 392642',
    '052235 03514e 048c70 1bce8c 53ffc0 caffd8 ffffff',
    '433044 726072 ab9091 d4baa4 f2d6b6 ffe8cd fffceb',
    '2b0e24 5c1933 8e273c be4142 e56d55 ff9771 ffc59a']]

def ease(t):
    u=min(1,max(0,t))
    return u*u*(3-2*u)

def escena(s,det=1):
    leap=ease((s-3.9)/1.9)
    rest=ease((s-5.8)/2.2)
    t=2*pi*(s-8)/3
    zoom=46+16*ease(s/3)+58*leap-64*rest
    return dict(t=t,run=1-leap, yaw=80-76*leap+50*rest,turn=-5-23*(1-leap+rest),
                foco=zoom,dx=-135+160*ease(s/4)-25*leap-27*rest,
                dy=30-40*ease(s/.7)+10*ease((s-1)/2)+70*leap-83*rest)

def dibujo(t,run,yaw,turn,foco,dx,dy):
    W,H=520,290
    k=foco/56
    E=Escena(W,H,foco,16,260+dx*k,145+dy*k)
    G=giro(yaw)
    phase=t*3
    breath=.05*sin(t)
    origin=np.array([0.,breath+run*.14*cos(2*phase),0.])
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
            j=Y*3.45
            f=(Z+.48*X)*3.35+.5*np.round(j)
            seed=np.round(j)*4+np.round(f)*7
            D=np.hypot(f-np.round(f),j-np.round(j))+.043*np.sin(27*Z+14*X+seed)
            gold=((D>.225)&(D<.345)&(np.sin(18*X-22*Y+seed)<.81))|((D<.095)&(np.cos(seed)>0))
            E.mat[i[gold]]=1
            E.tono[i[gold]]=-.065+.135*np.cos(seed[gold]+t)
    def link(p,q,r,mat=0,spots=False):
        vec=np.array(q)-p
        n=uni(vec)
        a=uni(np.cross(n,[.031,.11,1]))
        ball((np.array(p)+q)/2,[r,r,np.linalg.norm(vec)/2+r*.5],mat,np.stack([a,np.cross(n,a),n],1),spots)
    def cord(pts,r,mat,n):
        pp=suave(pts,np.linspace(0,1,n))
        for p,q in zip(pp,pp[1:]):link(p,q,r,mat)
    # spine, rump and tail
    ball(origin+[0,0,.13],[.62,.75,1.49],0,giro(0,0,-5),True)
    ball(origin+[0,.08,-1.05],[.52,.61,.76],0,spots=True)
    tail=suave([origin+[0,.25,-1.43],[0,.17,-2.1],[.05,.38+.24*sin(t),-2.76],[-.14,.98+.25*sin(t+.6),-3.1],[-.22,1.25+.25*sin(t+1),-2.87],[-.24,1.12+.3*sin(t+1.5),-2.56]],np.linspace(0,1,36))
    for j,(p,q) in enumerate(zip(tail,tail[1:])):link(p,q,.128-.0009*j,1 if j in (7,13,14,23,26,30,31) else 0)
    for d in (-1,1):
        for front in (True,False):
            f=1 if front else -1
            a=phase+.52*d+(.9 if front else 0)
            hip=origin+[d*.42,.08,1.03*f]
            bend=hip+[d*.08,-.63,-.32*f+run*.36*sin(a)]
            reach=run*.94*sin(a)+(1-run)*(1.09+.32*d if front else -.91+.25*d)
            paw=hip+[d*.15,-1.43+run*.42*max(0,cos(a))+(1-run)*(.44+.22*d if front else .46+.19*d),reach]
            wrist=paw+[0,.22,-.26 if front else -.12]
            link(hip,bend,.355,0,True)
            link(bend,wrist,.218,0,True)
            link(wrist,paw,.177)
            for v in (.26,.47):
                ball(wrist*(1-v)+paw*v,[.203,.057,.207],1,giro(0,0,-34 if front else -23))
            ball(paw,[.224,.164,.254])
            for j in (-1,0,1):
                toe=paw+[j*.133,-.054,.156-.035*abs(j)]
                ball(toe,[.089,.12,.134],0,shade=.1)
                ball(toe+[0,-.02,.108],[.032,.059,.06],1)
    # ruff and sun pectoral
    ball(origin+[0,.31,1.22],[.63,.69,.73],0,spots=True)
    for j in range(-8,9):
        a=j*pi/18
        p=origin+[.66*sin(a),.24-.79*cos(a),1.21+.53*cos(a)]
        ball(p,[.096,.165,.071],1,giro(a*57,a*57,0))
        ball(p+[.041*sin(a),0,.056*cos(a)],[.049,.078,.043],3 if j%3==0 else 2)
    for r,m,z in [(.28,1,1.77),(.221,2,1.81),(.18,1,1.84),(.117,3,1.89)]:
        ball(origin+[0,-.57,z],[r,r,.065],m)
    # skull, eyelids, cheek markings and filigree
    F=giro(turn,2*sin(t),-3+3*cos(t))
    base=origin+[0,.61+.04*sin(t),1.69]
    def face(p,r,m=0,ang=0,shade=0):
        ball(base+F@p,r,m,F@giro(0,ang),shade=shade)
    face([0,0,0],[.699,.656,.63])
    jaw=.012+.17*(1-run)*ease((foco-65)/32)+.02*sin(t)
    face([0,-.36-jaw,.456],[.36,.18,.25],4)
    face([0,-.319-jaw*.48,.565],[.366,.151+jaw*.5,.21],2)
    face([0,-.37-jaw,.72],[.188,.042,.056],5)
    for d in (-1,1):
        face([.54*d,.473,-.12],[.222,.248,.138],0,-d*34)
        face([.546*d,.494,-.028],[.158,.171,.077],1,-d*34)
        face([.536*d,.484,.012],[.13,.143,.065],2,-d*34)
        face([.57*d,.33,.124],[.062,.062,.049],3)
        face([d*.399,-.122,.206],[.316,.31,.3])
        for j in range(3):
            face([d*(.533-.018*j),-.07-j*.094,.435],[.101,.029,.034],1,34*d)
        face([d*.259,.07,.535],[.236,.144,.109],2,21*d)
        blink=1-.93*ease((.13-abs(t+1.54))/.09)
        face([d*.254,.059,.621],[.151,.076*blink,.046],3,20*d,.13)
        face([d*.234,.055,.66],[.04,.076*blink,.017],2)
        face([d*.207,.079,.678],[.018,.018*blink,.009],4,0,.64)
        face([d*.28,.185,.574],[.235,.054,.046],1,23*d)
        face([d*.36,.269,.504],[.145,.025,.04],1,27*d)
        face([d*.236,-.32,.776],[.048,.13,.044],4,0,.38)
        face([d*.162,-.203,.649],[.22,.15,.191],4)
        for x,y in [(.146,-.21),(.23,-.2),(.183,-.263)]:
            face([x*d,y,.829],[.017,.015,.013],2)
        for j in range(3):
            cord([base+F@[d*x,y-.043*j,z] for x,y,z in [(.28,-.19,.801),(.56,-.18,.768),(.85,-.22-.06*j,.638)]],.008,1,5)
    face([0,-.054,.545],[.163,.213,.197])
    face([0,-.131,.825],[.161,.078,.062],2)
    face([0,-.17,.84],[.078,.079,.047],2)
    for j in range(-2,3):
        face([j*.122,.47-.025*j*j,.455-.008*j*j],[.064,.198-.031*abs(j),.055],1,-j*21)
    for r,m,z in [(.172,1,.562),(.13,2,.604),(.091,3,.64)]:
        face([0,.326,z],[r,r,.051],m,45)
    i=np.flatnonzero(E.mat>=0)
    N=E.N[i]
    l=N@uni(np.array([-.45,.83,.44]))
    q=.22+.33*l+.1*N[:,2]+E.tono[i]+.19*(1-N[:,2])**3
    q+=.218*(E.mat[i]==1)+.15*(E.mat[i]==3)+.19*np.maximum(0,N@uni(np.array([-.26,.45,.86])))**18
    q[(E.mat[i]==1)&(E.tono[i]!=0)]=np.clip(q[(E.mat[i]==1)&(E.tono[i]!=0)],.32,.78)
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
        p.update(foco=13,dx=30,dy=0)
        strip.paste(dibujo(**p).crop((212,115,308,175)),(n*96,0))
    strip.save(Path(__file__).resolve().parents[2]/'assets/pesca/paso_jaguar_del_sol.png')
