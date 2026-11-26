exec(open('gen.py',encoding='utf8').read())
import math
G={}
# ---- 깎은 보석 8 ----
G['alexandrite']=facet('sapphire',[(0,'#062a26'),(.45,'#138a72'),(.8,'#4fd6b4'),(1,'#d8fff2')],
                       [(0,'#2a0420'),(.45,'#8e1858'),(.8,'#d9529a'),(1,'#ffd8ec')],split='diag')
G['morganite']=facet('ruby',[(0,'#a8525a'),(.4,'#f2a3a0'),(.75,'#ffd3cc'),(1,'#fff6f2')],gamma=.85)
G['kunzite']=facet('aquamarine',[(0,'#5a2d6e'),(.45,'#c58fdc'),(.8,'#ecc8f6'),(1,'#fff4ff')])
G['spessartite']=facet('amethyst',[(0,'#4a1200'),(.45,'#e65a0c'),(.8,'#ffa245'),(1,'#fff0c8')])
G['zircon']=facet('tanzanite',[(0,'#55657a'),(.45,'#c9d8e6'),(.8,'#eef6ff'),(1,'#ffffff')],fire=.006)
G['pinkzircon']=facet('peridot',[(0,'#5a0630'),(.45,'#e8227a'),(.8,'#ff86bd'),(1,'#ffe4f1')],fire=.006)
G['iolite']=facet('citrine',[(0,'#120c4a'),(.45,'#4a46c4'),(.8,'#8f8cf2'),(1,'#e6e6ff')])
G['ametrine']=facet('topaz',[(0,'#2a0a4e'),(.45,'#8a3ed0'),(.8,'#c890ff'),(1,'#f6e8ff')],
                    [(0,'#5a2a00'),(.45,'#e69a12'),(.8,'#ffd25a'),(1,'#fff6d2')],split='h')
# ---- 무늬 ----
def howlite(h,w):
  n1=noise(h,w,2.5,6,11);n2=noise(h,w,4.5,5,12)
  v=np.minimum(np.abs(n1-.5),np.abs(n2-.5)*1.4);vein=(1-sstep(.002,.011,v))*.85+(1-sstep(.01,.03,v))*.15
  base=ramp(noise(h,w,5,3,13),[(0,'#ebe8e2'),(1,'#fbfaf7')])
  return base*(1-vein[...,None]*.62)
def charoite(h,w):
  yy,xx=np.mgrid[0:h,0:w]/max(h,w);wv=noise(h,w,2,5,21)*7+noise(h,w,7,3,22)*1.2
  s=np.sin((xx*1.2+yy*.7)*34+wv*3.0)*.5+.5;fine=np.sin((xx*1.2+yy*.7)*150+wv*12)*.5+.5
  t=s*.75+fine*.25
  c=ramp(t,[(0,'#3a0d63'),(.4,'#7a33b8'),(.75,'#a868dd'),(.93,'#d7b5f2'),(1,'#f1e6fb')])
  blk=sstep(.76,.84,noise(h,w,3,4,23));return c*(1-blk[...,None]*.8)
def rhodonite(h,w):
  base=ramp(noise(h,w,3,4,31),[(0,'#c2405f'),(.5,'#e3708c'),(1,'#f4a9ba')])
  n=noise(h,w,3,6,32);n2=noise(h,w,5,5,34);v=np.maximum(1-sstep(.004,.016,np.abs(n-.5)),(1-sstep(.003,.01,np.abs(n2-.5)))*.8);blot=sstep(.72,.78,noise(h,w,5,4,33))
  m=np.clip(v*.9+blot*.9,0,1);return base*(1-m[...,None])+hx('#231a1c')*m[...,None]
def rhodochrosite(h,w):
  yy,xx=np.mgrid[0:h,0:w];cx,cy=w*.2,h*.95
  d=np.hypot(xx-cx,(yy-cy)*1.3)/max(h,w)+noise(h,w,2.5,5,41)*.12
  b=np.sin(d*48)*.5+.5;b2=np.sin(d*130+noise(h,w,6,3,42)*4)*.5+.5
  t=b*.65+b2*.35
  return ramp(t,[(0,'#c8405f'),(.4,'#e5738d'),(.72,'#f3a9b9'),(.9,'#fbd8de'),(1,'#fff4f5')])
def labradorite(h,w):
  yy,xx=np.mgrid[0:h,0:w]/max(h,w);fib=noise(h,w,10,3,51)
  base=ramp(fib*.6+noise(h,w,3,3,55)*.4,[(0,'#1a1f24'),(.6,'#3a434c'),(1,'#5c6670')])
  wv=noise(h,w,2.2,5,52)
  band=sstep(.38,.6,wv)*sstep(.2,.42,noise(h,w,4,4,53))
  hue=np.clip(noise(h,w,1.6,3,54)*1.4-.2,0,1)
  fl=ramp(hue,[(0,'#0a3a9c'),(.4,'#1e7fe0'),(.65,'#29c2c9'),(.85,'#a7c84a'),(1,'#d9a83a')])
  lines=(np.sin((xx*.8+yy*.6)*260+wv*10)*.5+.5)*.3+.7
  return base*(1-band[...,None]*.9)+fl*(band*lines)[...,None]*1.15
def onyx(h,w): return np.ones((h,w,3))*hx('#0c0c10')
def tiger(h,w):
  yy,xx=np.mgrid[0:h,0:w]/max(h,w);wv=noise(h,w,1.8,4,61)
  s=np.sin(yy*22+wv*5)*.5+.5;f=np.sin(yy*160+wv*20+noise(h,w,10,2,62)*6)*.5+.5
  t=s*.6+f*.4
  c=ramp(t,[(0,'#3a1d05'),(.35,'#7e4a12'),(.65,'#c48a2c'),(1,'#ecc067')])
  cat=np.exp(-((yy-.5-(wv-.5)*.25)/.09)**2)
  return c*(1+cat[...,None]*.7)
def fireagate(h,w):
  base=ramp(noise(h,w,3,4,71),[(0,'#2c1006'),(1,'#5e260c')])
  hu=noise(h,w,3,4,72);m=sstep(.4,.55,noise(h,w,4,4,73))
  bub=noise(h,w,9,2,74);m=m*sstep(.25,.5,bub)
  fl=np.stack([np.array(colorsys.hsv_to_rgb(.0+x*.24,.9,1)) for x in hu.ravel()]).reshape(h,w,3)
  rings=np.sin(bub*40)*.3+.7
  return base*(1-m[...,None]*.92)+fl*(m*rings)[...,None]*1.05
G['howlite']=cab('jade',howlite,body=(.8,1.04))
G['charoite']=cab('coral',charoite,sx=.84,body=(.3,1.1))
G['rhodonite']=cab('opal',rhodonite,body=(.4,1.05))
G['rhodochrosite']=cab('coral',rhodochrosite,body=(.35,1.08))
G['labradorite']=cab('coral',labradorite,sy=.82,body=(.45,1.25))
G['onyx']=cab('jade',onyx,body=(1,4),hl=1.1)
G['tigerseye']=cab('jade',tiger,sy=.86,body=(.45,1.2))
G['fireagate']=cab('amber',fireagate,body=(.45,1.2))
G['rosequartz']=facet('moonstone',[(0,'#b9617a'),(.45,'#f0a9bb'),(.8,'#fbd5df'),(1,'#fff6f8')],keepwhite=.5)
G['carnelian']=facet('moonstone',[(0,'#6e1004'),(.4,'#d83a10'),(.75,'#ff7a2a'),(1,'#ffd2a0')],keepwhite=.45,sx=.84)
# 포도 마노: 작은 구슬 묶음
def grape():
  base=squash(cab('coral',lambda h,w: ramp(noise(h,w,3,3,81),[(0,'#7c46b8'),(1,'#a979de')]),body=(.3,1.1)),.26,.26)
  S=250;C=Image.new('RGBA',(S,S),(0,0,0,0));r=np.random.default_rng(5);pts=[]
  for i in range(70):
    a=r.random()*math.tau;d=math.sqrt(r.random())
    x=S/2+math.cos(a)*d*S*.36;y=S/2+math.sin(a)*d*S*.30+ (d*S*.03)
    pts.append((y,x,.7+r.random()*.45))
  for y,x,k in sorted(pts):
    b=squash(base,k,k);C.alpha_composite(b,(int(x-b.width/2),int(y-b.height/2)))
  return C.crop(C.getbbox())
G['grapeagate']=grape()
for k,v in G.items(): v.save(f'out/{k}.png')
print(len(G))
