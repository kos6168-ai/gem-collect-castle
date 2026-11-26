exec(open('make.py',encoding='utf8').read())
P1=dict(G)
exec(open('make2.py',encoding='utf8').read().replace("for k,v in G.items(): v.save(f'out/{k}.png')",""))
from PIL import ImageDraw
import math
P={**P1,**G}  # 앞에서 만든 것(재사용)
N={}
F=lambda *a,**k: facet(*a,**k)
# ---------- 깎은 보석 ----------
N['alexandrite']=P['alexandrite'];N['morganite']=P['morganite'];N['kunzite']=P['kunzite'];N['zircon']=P['zircon'];N['iolite']=P['iolite']
N['heliodor']=F('emerald',[(0,'#5e4a00'),(.45,'#e6c414'),(.8,'#fff07a'),(1,'#fffdea')])
N['apatite']=F('topaz',[(0,'#003a44'),(.45,'#00a9b8'),(.8,'#5ff0e6'),(1,'#eafffd')])
N['andalusite']=F('sapphire',[(0,'#2a1606'),(.45,'#a0581e'),(.8,'#e8a056'),(1,'#fff0d8')],[(0,'#1a2606'),(.45,'#6a8a1e'),(.8,'#b8d262'),(1,'#f8ffe0')],split='h')
N['sphene']=F('diamond',[(0,'#3a3a00'),(.45,'#b8b81a'),(.8,'#eef07a'),(1,'#ffffea')],fire=.01,gamma=1.2)
N['chromediopside']=F('peridot',[(0,'#021806'),(.45,'#0a6a1e'),(.8,'#2fae46'),(1,'#c6f6c6')],gamma=1.1)
N['fluorite']=F('amethyst',[(0,'#2a0a4e'),(.45,'#8a4ed8'),(.8,'#c8a0ff'),(1,'#f6eeff')],[(0,'#063a2a'),(.45,'#22a878'),(.8,'#7ae8be'),(1,'#eafff6')],split='h')
N['benitoite']=F('garnet',[(0,'#06104a'),(.45,'#2448e0'),(.8,'#7a9aff'),(1,'#eef2ff')],gamma=.9)
N['hauyne']=F('spinel',[(0,'#001a6a'),(.45,'#0a58f0'),(.8,'#5aa8ff'),(1,'#eaf6ff')])
N['celestite']=F('aquamarine',[(0,'#4a6a8a'),(.45,'#a8c8ee'),(.8,'#dceaff'),(1,'#ffffff')])
N['clinohumite']=F('tourmaline',[(0,'#5a1a00'),(.45,'#f06a10'),(.8,'#ffae52'),(1,'#fff2dc')])
N['scapolite']=F('ruby',[(0,'#6a5400'),(.45,'#f2d846'),(.8,'#fff3a0'),(1,'#fffff2')],gamma=.9)
N['enstatite']=F('amethyst',[(0,'#140c04'),(.45,'#5a3a1a'),(.8,'#a6774a'),(1,'#f2e2cc')])
N['crocoite']=F('spinel',[(0,'#5a0a00'),(.45,'#e83a0a'),(.8,'#ff8a3a'),(1,'#ffe6d0')])
N['vanadinite']=F('tanzanite',[(0,'#3a0400'),(.45,'#c0200a'),(.8,'#ff6a3a'),(1,'#ffe0d0')])
N['diaspore']=F('emerald',[(0,'#4a3a14'),(.45,'#b49a5a'),(.8,'#e8d6a0'),(1,'#fff6e2')],[(0,'#5a2a2a'),(.45,'#c8806a'),(.8,'#f0bca8'),(1,'#fff2ec')],split='diag')
N['petalite']=F('peridot',[(0,'#8a7a80'),(.45,'#e6d6dc'),(.8,'#f8eef2'),(1,'#ffffff')],fire=.004)
N['pyrite']=F('citrine',[(0,'#3a2c06'),(.3,'#9a7e1e'),(.6,'#d8b84a'),(.85,'#f6e49a'),(1,'#ffffff')],gamma=1.6,keepwhite=.5)
N['idocrase']=F('garnet',[(0,'#2a2a06'),(.4,'#8a8a1e'),(.75,'#cccc5a'),(1,'#fafae0')],gamma=.85)
# ---------- 무늬 새로 ----------
def azurite(h,w):
  n=noise(h,w,4,5,201);c=ramp(n,[(0,'#061a5a'),(.5,'#123aa8'),(.8,'#2a5ad0'),(1,'#5a86f0')])
  g=sstep(.68,.74,noise(h,w,6,4,202));return c*(1-g[...,None]*.7)+hx('#1a7a6a')*g[...,None]*.7
def sugilite(h,w):
  n=noise(h,w,4,5,211);c=ramp(n,[(0,'#2e0646'),(.45,'#6a1a8e'),(.8,'#a04ac6'),(1,'#d08af0')])
  b=sstep(.74,.8,noise(h,w,5,4,212));return c*(1-b[...,None]*.7)+hx('#1a0a14')*b[...,None]*.7
def jasper(h,w):
  n=noise(h,w,3,6,221);c=ramp(n,[(0,'#5a0e06'),(.5,'#9e2412'),(1,'#d24a2a')])
  v=1-sstep(.006,.02,np.abs(noise(h,w,4,5,222)-.5));return c*(1-v[...,None]*.5)+hx('#e8c8a0')*v[...,None]*.5
def glitter(c,h,w,seed,col,dens=.02):
  r=np.random.default_rng(seed);n=int(h*w*dens);ys=r.integers(0,h,n);xs=r.integers(0,w,n)
  for Y,X in zip(ys,xs): c[Y,X]=c[Y,X]*.3+hx(col)*.7*(.6+r.random()*.6)
  return c
def aventurine(h,w):
  c=ramp(noise(h,w,4,4,231),[(0,'#0e5a2a'),(.5,'#1e8a44'),(1,'#46b66a')]);return glitter(c,h,w,232,'#e8fff0',.03)
def lepidolite(h,w):
  c=ramp(noise(h,w,5,4,241),[(0,'#7a5a9a'),(.5,'#a888c6'),(1,'#d0b8e8')]);return glitter(c,h,w,242,'#ffffff',.035)
def moldavite(h,w): return ramp(noise(h,w,6,4,251),[(0,'#1a3a08'),(.5,'#3e6e14'),(1,'#7aa83a')])
def seraphinite(h,w):
  yy,xx=np.mgrid[0:h,0:w]/max(h,w);c=ramp(noise(h,w,3,4,261),[(0,'#0e3a26'),(1,'#2a6a4a')])
  for cx,cy,a in [(.3,.4,.6),(.65,.55,-.5),(.5,.8,.2)]:
    X=xx-cx;Y=yy-cy;u=X*math.cos(a)+Y*math.sin(a);v=-X*math.sin(a)+Y*math.cos(a)
    fe=np.exp(-(u/.25)**2-(v/.12)**2)*(np.sin(v*120+np.abs(u)*60)*.5+.5)
    c=c*(1-fe[...,None]*.8)+hx('#dfe8e4')*fe[...,None]*.8
  return c
def unakite(h,w):
  n=noise(h,w,4,5,271);m=sstep(.45,.55,n)
  a=ramp(noise(h,w,6,3,272),[(0,'#4a6a3a'),(1,'#7a9a5a')]);b=ramp(noise(h,w,6,3,273),[(0,'#c86a5a'),(1,'#eaa08a')])
  return a*(1-m[...,None])+b*m[...,None]
def variscite(h,w):
  c=ramp(noise(h,w,3,4,281),[(0,'#4aa86a'),(.5,'#7ac890'),(1,'#a8e4b6')])
  v=1-sstep(.008,.03,np.abs(noise(h,w,3,5,282)-.5));return c*(1-v[...,None]*.8)+hx('#5a4a2a')*v[...,None]*.8
def ammolite(h,w):
  n=noise(h,w,3,4,291);cells=noise(h,w,7,1,292);hue=np.clip(n*1.3+cells*.35-.35,0,1)*.5
  c=np.stack([np.array(colorsys.hsv_to_rgb(x,.78,.82)) for x in hue.ravel()]).reshape(h,w,3)
  e=1-sstep(.008,.03,np.abs(noise(h,w,6,3,293)-.5));return c*(1-e[...,None]*.85)+hx('#1a1408')*e[...,None]*.85
def jet(h,w): return ramp(noise(h,w,6,3,301),[(0,'#08080a'),(1,'#1c1a1e')])
def stichtite(h,w):
  c=ramp(noise(h,w,4,4,311),[(0,'#8a2a6a'),(.5,'#c0509a'),(1,'#e48ac0')])
  g=sstep(.64,.72,noise(h,w,5,4,312));return c*(1-g[...,None]*.85)+hx('#3a6a3a')*g[...,None]*.85
def covellite(h,w):
  n=noise(h,w,5,4,321);c=ramp(n,[(0,'#0a0a2a'),(.4,'#1a2a8a'),(.7,'#4a3ad0'),(.9,'#2a8ad0'),(1,'#d0a0f0')])
  return glitter(c,h,w,322,'#c8b0ff',.01)
def selenite(h,w):
  yy,xx=np.mgrid[0:h,0:w]/max(h,w);f=np.sin(xx*200+noise(h,w,3,3,331)*8)*.5+.5
  c=ramp(f*.4+noise(h,w,3,3,332)*.6,[(0,'#d8d6d0'),(1,'#fbfaf6')])
  cat=np.exp(-((xx-.5-(yy-.5)*.15)/.08)**2);return c*(1+cat[...,None]*.25)
def kyanite(h,w):
  yy,xx=np.mgrid[0:h,0:w]/max(h,w);s=np.sin(xx*60+noise(h,w,2,4,351)*5)*.5+.5;f=np.sin(xx*220+noise(h,w,4,3,352)*10)*.5+.5
  return ramp(s*.6+f*.4,[(0,'#0a2a7a'),(.45,'#1a52b8'),(.8,'#5a8ae0'),(1,'#c8daf6')])
def eudialyte(h,w):
  c=ramp(noise(h,w,4,4,361),[(0,'#7a0a2a'),(.5,'#b81a46'),(1,'#e0466a')])
  k=sstep(.66,.72,noise(h,w,7,3,362));wt=sstep(.7,.76,noise(h,w,6,3,363))
  c=c*(1-k[...,None])+hx('#141012')*k[...,None];return c*(1-wt[...,None]*.8)+hx('#e8e6e0')*wt[...,None]*.8
def smithsonite_cluster():
  base=squash(cab('coral',lambda h,w: ramp(noise(h,w,3,3,381),[(0,'#6ac0c0'),(1,'#a8e6e0')]),body=(.45,1.08)),.3,.3)
  S=250;C=Image.new('RGBA',(S,S),(0,0,0,0));r=np.random.default_rng(15);pts=[]
  for i in range(46):
    a=r.random()*math.tau;d=math.sqrt(r.random());pts.append((S/2+math.sin(a)*d*S*.28,S/2+math.cos(a)*d*S*.36,.75+r.random()*.5))
  for y,x,k in sorted(pts):
    b=squash(base,k,k);C.alpha_composite(b,(int(x-b.width/2),int(y-b.height/2)))
  return C.crop(C.getbbox())
# ---------- 매끈한 보석 ----------
for k in ['malachite','turquoise','larimar','chrysocolla','rhodochrosite','rhodonite','charoite','howlite','labradorite','amazonite',
          'sodalite','onyx','carnelian','chrysoprase','bloodstone','tigerseye','rosequartz']: N[k]=P[k]
N['agate']=P['bluelace']
N['azurite']=cab('coral',azurite,body=(.4,1.25))
N['sugilite']=cab('amber',sugilite,body=(.45,1.2))
N['jasper']=cab('jade',jasper,sx=.9,body=(.45,1.12))
N['aventurine']=cab('coral',aventurine,sy=.84,body=(.45,1.12))
N['lepidolite']=cab('jade',lepidolite,body=(.5,1.08))
N['moldavite']=cab('amber',moldavite,body=(.35,1.3),hl=.8)
N['seraphinite']=cab('coral',seraphinite,sx=.86,body=(.45,1.2))
N['unakite']=cab('opal',unakite,body=(.5,1.08))
N['variscite']=cab('amber',variscite,body=(.5,1.1))
N['smithsonite']=smithsonite_cluster()
N['ammolite']=cab('jade',ammolite,sy=.86,body=(.5,1.15))
N['jet']=cab('coral',jet,sx=.86,body=(1,3.2),hl=.9)
N['stichtite']=cab('amber',stichtite,body=(.5,1.1))
N['covellite']=cab('jade',covellite,body=(.55,1.4))
N['selenite']=cab('coral',selenite,sy=.84,body=(.7,1.05),hl=.7)
N['hematite']=F('pearl',[(0,'#08090b'),(.35,'#2a2c32'),(.7,'#6a6e78'),(.9,'#b8bcc6'),(1,'#ffffff')],keepwhite=.9)
N['prehnite']=F('moonstone',[(0,'#3a5a10'),(.45,'#9ac850'),(.8,'#d2ee9a'),(1,'#fbfff0')],keepwhite=.45)
N['kyanite']=cab('jade',kyanite,sy=.88,body=(.45,1.15))
N['eudialyte']=cab('coral',eudialyte,body=(.4,1.15))
for k,v in N.items(): v.save(f'out3/{k}.png')
print(len(N))
