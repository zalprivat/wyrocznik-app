"""Ryciny Pameli Colman Smith (1910, domena publiczna) w palecie Wyrocznika.

Użycie: python3 engraving.py <katalog ze skanami> <katalog wyjściowy> <karty…>
Skan → prostowanie do ramki → czysta kreska + płaskie kolory talii → gwieździste niebo.
Poprawki pojedynczych kart (szaty, tło, stare numery) są w card_fixes.py.
"""
import os
import sys

import cv2
import numpy as np
from skimage.segmentation import watershed

W,H=1050,1740

def frame(im,titled):
    """Narożniki rysunku: dopasowanie prostych do czarnej ramki."""
    g=cv2.GaussianBlur(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),(3,3),0).astype(float); h,w=g.shape
    def scan(line,lo,hi,rev=False):
        r=range(hi-1,lo-1,-1) if rev else range(lo,hi)
        for i in r:
            if line[i]<105: return i
    def fit(pts):
        a=np.array(pts,float); t,v=a[:,0],a[:,1]; m=np.abs(v-np.median(v))<7
        for _ in range(3):
            k=np.polyfit(t[m],v[m],1); m=np.abs(np.polyval(k,t)-v)<2.5
        return k
    ys=range(60,h-90,6); xs=range(50,w-50,6)
    L=fit([(y,v) for y in ys if (v:=scan(g[y],6,45)) is not None]); R=fit([(y,v) for y in ys if (v:=scan(g[y],w-45,w-6,True)) is not None])
    T=fit([(x,v) for x in xs if (v:=scan(g[:,x],6,50)) is not None]); B=fit([(x,v) for x in xs if (v:=scan(g[:,x],h-70,h-6,True)) is not None])
    if titled: # linia nad angielskim podpisem
        best=min(range(40,75),key=lambda d:np.mean([g[int(np.polyval(B,x))-d,x] for x in xs])); B=B-np.array([0,best])
    def X(v,hz): # x=v0*y+v1, y=h0*x+h1
        y=(hz[0]*v[1]+hz[1])/(1-hz[0]*v[0]); return [np.polyval(v,y),y]
    p=[X(L,T),X(R,T),X(R,B),X(L,B)]; o=5
    return np.float32([[p[0][0]+o,p[0][1]+o],[p[1][0]-o,p[1][1]+o],[p[2][0]-o,p[2][1]-(o if titled else o)],[p[3][0]+o,p[3][1]-o]])

hx=lambda s:cv2.cvtColor(np.uint8([[[int(s[i:i+2],16) for i in (5,3,1)]]]).astype(np.float32)/255,cv2.COLOR_BGR2Lab)[0,0]
from card_fixes import DISC, DRAPE, ERASE, FILL, GOLD, NODISC, NOSKY, SKYC, SKYPT, TOL

def art(src,name):
    im=cv2.imread(os.path.join(src,name+'.jpg')); s,n=name.split('-'); titled=s=='major' or n in('01','11','12','13','14')
    q=frame(im,titled)
    big=cv2.resize(im,None,fx=3,fy=3,interpolation=cv2.INTER_LANCZOS4)
    big=cv2.bilateralFilter(big,9,38,5); big=cv2.bilateralFilter(big,9,28,5) # raster druku znika, kreska zostaje
    a=cv2.warpPerspective(big,cv2.getPerspectiveTransform(q*3,np.float32([[0,0],[W,0],[W,H],[0,H]])),(W,H),flags=cv2.INTER_CUBIC)
    a=(a.astype(np.float32)*1.6-cv2.GaussianBlur(a,(0,0),3).astype(np.float32)*.6).clip(0,255)
    return a

def sky(a,name=''):
    if name in NOSKY: return np.zeros(a.shape[:2],bool),np.float32([70,0,0]),cv2.cvtColor(a.astype(np.float32)/255,cv2.COLOR_BGR2Lab)
    m,s0,lab=raw(a,name); n,l,q,_=cv2.connectedComponentsWithStats(m,connectivity=4); keep=np.zeros(n,bool)
    for k in range(1,n):
        x,y,w,hh,ar=q[k]; keep[k]=(ar>9000 and y<H*.62 and (y<30 or x<8 or x+w>W-8)) or (ar>25000 and y<H*.66) or (40<ar<2500 and y<H*.62)
    s,i=(name.split('-')+['0'])[:2]; h=1870 if s=='major' or i in('01','11','12','13','14') else 2000
    for x,y in SKYPT.get(name,[]): keep[l[int(y*2*H/h),int(x*W/600)]]=True
    keep[0]=False; return keep[l],s0,lab
def raw(a,name):
    lab=cv2.cvtColor(a.astype(np.float32)/255,cv2.COLOR_BGR2Lab); st=lab[60:260,60:-60].reshape(-1,3); st=st[st[:,0]>45]
    h,e=np.histogramdd(st[:,1:],bins=24); i=np.unravel_index(h.argmax(),h.shape); c=np.array([e[k][i[k]]+(e[k][1]-e[k][0])/2 for k in(0,1)]); s0=st[np.hypot(*(st[:,1:]-c).T)<9].mean(0)
    if name in SKYC: s0=hx(SKYC[name])
    d=np.sqrt(((lab-s0)**2*np.float32([.35,1,1])).sum(2)); m=(d<TOL.get(name,17)).astype(np.uint8); m=cv2.morphologyEx(cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((5,5),np.uint8))*(lab[...,0]>45),cv2.MORPH_OPEN,np.ones((5,5),np.uint8)); return m,s0,lab
def numeral(m,a):
    """Rzymska cyfra z ryciny znika w niebie; tytuły składa aplikacja."""
    g=cv2.cvtColor(a.astype(np.uint8),cv2.COLOR_BGR2GRAY); box=np.zeros(g.shape,np.uint8); box[4:112,380:670]=1
    n,l,q,_=cv2.connectedComponentsWithStats(((~m)).astype(np.uint8)); out=m.copy()
    for k in range(1,n):
        x,y,w,h,ar=q[k]
        if x>380 and x+w<680 and y>=3 and y+h<118: out|=l==k
    return out
def erase(a,name):
    for x0,y0,x1,y1,*c in ERASE.get(name,[]):
        v=a[y0:y1,[x0-6,x1+6]].reshape(-1,3); v=v[v.max(1)>75] if not c else v; a[y0:y1,x0:x1]=c[0] if c else np.median(v,0)

# niebo: [góra, dół]
P=dict(wands=('#4f3272','#e0708a'),swords=('#4a3a86','#b296e6'),cups=('#33306a','#7d78b4'),pentacles=('#2a1f52','#7a4a80'),dawn=('#b9567f','#f8cc9a'),dusk=('#3d2a68','#c0607f'),night=('#211d4c','#565d9c'),violet=('#33245c','#8a62ab'),rose=('#6b2f72','#ee8385'),sun=('#c4506f','#f8c08c'),ash=('#38325e','#8a89a8'),dark=('#140f2e','#4a2b63'),dawnsky=('#2c2a62','#9b93c8'))
# palety Wielkich Arkanów 0–XXI
MP='dawn dusk violet rose dusk violet dawn dusk sun night night dusk violet ash night dark dark dawnsky night sun night violet'.split()

# źródło → płaski kolor (paleta talii); ostatni wpis to kreska
FL=[('#f0d93a','#f6c987'),('#c9b22c','#e9a873'),('#7dbccb','#8f7fd0'),('#5a96a8','#6a58b0'),('#c5262b','#d4506f'),('#e2572c','#e8707f'),('#7f8a3a','#5a6aa0'),('#5c6a30','#46508a'),('#a79f98','#b8a6e0'),('#c9bdb8','#cdbdec'),('#e8965a','#f3b596'),('#f0b98a','#f8c8ab'),('#f3ece4','#fdf1e4'),('#7a5a30','#8a4a78'),('#80405f','#8f4a86'),('#b5562c','#e07a78')]
SA=np.array([hx(a) for a,_ in FL],np.float32); FB=np.array([[int(b[i:i+2],16)/255 for i in(5,3,1)] for _,b in FL],np.float32); INKC=np.float32([0x4a,0x18,0x24])/255
def ink_mask(a,lab,skin,clean):
    L=lab[...,0]; loc=cv2.GaussianBlur(cv2.dilate(L,np.ones((25,25),np.uint8)),(0,0),8); m=((L<np.minimum(40,loc*.52))|(L<24)).astype(np.uint8)
    n,l,q,_=cv2.connectedComponentsWithStats(m,connectivity=8); near=cv2.dilate(skin,np.ones((9,9),np.uint8)); hit=np.bincount(l.ravel(),near.ravel().astype(float),n)/np.maximum(q[:,4],1)
    keep=(q[:,4]>clean)|((hit>.6)&(q[:,4]>40)); keep[0]=False; return keep[l]
FAM=[(2,3,8,9),(0,1),(10,11,15),(4,5),(6,7)]
def flat(lb,ink):
    """Pole zamknięte kreską dostaje jeden odcień z rodziny zamiast plamek."""
    n,l,q,_=cv2.connectedComponentsWithStats((~ink).astype(np.uint8),connectivity=4); h=np.zeros((n,len(SA))); np.add.at(h,(l.ravel(),lb.ravel()),1); mp=np.tile(np.arange(len(SA)),(n,1))
    for fam in FAM:
        f=list(fam); t=h[:,f].sum(1); b=np.array(f)[h[:,f].argmax(1)]; ok=h[:,f].max(1)>.4*np.maximum(t,1)
        for k in f: mp[ok,k]=b[ok]
    return mp[l,lb]
def render(src,name,pal,seed,clean=520,disc=None):
    s,n=name.split('-'); titled=s=='major' or n in('01','11','12','13','14'); a=art(src,name)
    if name in DRAPE: a=DRAPE[name](a)
    erase(a,name)
    m,s0,_=sky(a,name); m=numeral(m,a)
    hh=1870 if titled else 2000; A2=cv2.resize(a.astype(np.float32),(1200,hh),interpolation=cv2.INTER_CUBIC).clip(0,255); lab=cv2.cvtColor(A2/255,cv2.COLOR_BGR2Lab)
    # kolor bez kreski i rastra: mediana z pikseli jasnych
    L=lab[...,0]; w=(L>42).astype(np.float32); num=cv2.GaussianBlur(lab*w[...,None],(0,0),6); den=cv2.GaussianBlur(w,(0,0),6)[...,None]; col=np.where(w[...,None]>0,lab,num/(den+1e-4)).astype(np.float32)
    for _ in range(2): col=cv2.bilateralFilter(col,15,22,9)
    d=np.stack([(((col-c)*np.float32([.8,1,1]))**2).sum(2) for c in SA]); lb=d.argmin(0)
    zones=[]
    for poly,src,new,snap in FILL.get(name,[]):
        z=np.zeros((hh,1200),np.uint8); cv2.fillPoly(z,[np.int32(np.array(poly)*2)],1)
        if snap:
            e=np.ones((19,19),np.uint8); mk=cv2.erode(z,e).astype(np.int32)*2+(cv2.dilate(z,e)==0); z=(watershed(-cv2.GaussianBlur(L,(0,0),1.5),mk)==2)
        z=z>0; sm=cv2.resize(m.astype(np.uint8),(1200,hh),interpolation=cv2.INTER_NEAREST)>0
        if new is not None: lb[z&((np.isin(lb,src)|sm) if src and snap else np.isin(lb,src) if src else True)]=new
        if snap or not src: zones.append(z)
    vote=np.stack([cv2.GaussianBlur((lb==i).astype(np.float32),(0,0),6) for i in range(len(SA))]); lb=vote.argmax(0)
    skin=np.isin(lb,[10,11]).astype(np.uint8); ink=ink_mask(A2,lab,skin,clean); M=cv2.resize(m.astype(np.uint8),(1200,hh),interpolation=cv2.INTER_NEAREST)>0
    for z in zones: M&=~z
    ink&=~cv2.erode(M.astype(np.uint8),np.ones((3,3),np.uint8)).astype(bool); lb=flat(lb,ink|(cv2.dilate(M.astype(np.uint8),np.ones((9,9),np.uint8))>0))
    n_,l_,q_,_=cv2.connectedComponentsWithStats((~ink&~cv2.dilate(M.astype(np.uint8),np.ones((9,9),np.uint8)).astype(bool)).astype(np.uint8),connectivity=4); t_=np.bincount(l_.ravel(),cv2.dilate(M.astype(np.uint8),np.ones((17,17),np.uint8)).ravel().astype(float),n_)/np.maximum(q_[:,4],1); bad=(q_[:,4]<700)&(t_>.35); bad[0]=False; M|=bad[l_]
    for q in (lb,M,ink): q[:,:9]=q[:,9:10]; q[:,-9:]=q[:,-10:-9]; q[:9]=q[9:10] # bez resztek ramki
    f=FB[lb]; f=cv2.GaussianBlur(f,(0,0),1.2)
    sk=cv2.GaussianBlur(cv2.dilate(M.astype(np.uint8),np.ones((7,7),np.uint8)).astype(np.float32),(0,0),3); sk=np.clip((sk-.32)/.2,0,1) # niebo podchodzi pod kreskę
    il=cv2.GaussianBlur(ink.astype(np.float32),(0,0),2.4); il=np.clip((il-.40)/.2,0,1)
    top,bot=[np.float32([int(z[i:i+2],16) for i in(5,3,1)])/255 for z in pal]; y=np.linspace(0,1,2000,dtype=np.float32)[:,None,None]; t=np.clip(y/.72,0,1); bg=np.broadcast_to(top*(1-t)+bot*t,(2000,1200,3)).copy()
    if disc:
        cx,cy,r=disc; Y,X=np.mgrid[0:2000,0:1200]; q=np.clip((r-np.hypot(X-cx,Y-cy))/2,0,1)[...,None].astype(np.float32); bg=bg*(1-q)+(1-(1-bg)*(1-np.float32([.55,.62,1.])*.26))*q
    st=np.zeros((2000,1200),np.float32); rg=np.random.default_rng(seed)
    for _ in range(26): cv2.circle(st,(int(rg.uniform(40,1160)*8),int(rg.uniform(40,1150)*8)),int(rg.uniform(2,4.6)*8),float(rg.uniform(.5,.95)),-1,cv2.LINE_AA,3)
    bg=bg*(1-st[...,None])+np.float32([.86,.94,1])*st[...,None]
    out=bg.copy(); z=sk[...,None]; out[:hh]=f*(1-z)+bg[:hh]*z; k=il[...,None]
    c=np.broadcast_to(INKC,f.shape).copy()
    for x0,y0,x1,y1 in GOLD.get(name,[]): fx,fy=1200/W,hh/H; c[int(y0*fy):int(y1*fy),int(x0*fx):int(x1*fx)]=np.float32([.62,.86,1])
    out[:hh]=out[:hh]*(1-k)+c*k; out[hh:]=out[hh-1:hh]
    g=np.clip((y-.86)/.075,0,1); g=g*g*(3-2*g); out=out*(1-g)+INKC*g
    return cv2.resize((out.clip(0,1)*255).astype(np.uint8),(600,1000),interpolation=cv2.INTER_AREA)


if __name__=='__main__':
    src,out,*names=sys.argv[1:]
    os.makedirs(out,exist_ok=True)
    for n in names:
        s,i=n.split('-'); seed=int(i)+dict(major=1,wands=30,swords=44,cups=58,pentacles=72)[s]
        cv2.imwrite(f'{out}/{n}.png',render(src,n,P[MP[int(i)] if s=='major' else s],seed,disc=None if n in NODISC|NOSKY else DISC.get(n,(600,620,430))))
