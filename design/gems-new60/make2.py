exec(open('gen.py',encoding='utf8').read())
import math
G={}
def star(im,cx=.47,cy=.42,k=1.0):
  a=arr(im);h,w=a.shape[:2];yy,xx=np.mgrid[0:h,0:w];X=(xx-cx*w)/w;Y=(yy-cy*h)/h;r=np.hypot(X,Y)
  s=np.zeros((h,w))
  for ang in (0,math.pi/3,2*math.pi/3):
    d=np.abs(-math.sin(ang)*X+math.cos(ang)*Y);s=np.maximum(s,np.exp(-(d/.012)**2)*np.exp(-(r/.38)**2))
  s+=np.exp(-(r/.06)**2)*.8;s=np.clip(s*k,0,1)
  a[...,:3]=a[...,:3]*(1-s[...,None])+s[...,None];return toim(a)
def band(im,ang=0,width=.07,k=.8,cx=.5,cy=.48):
  a=arr(im);h,w=a.shape[:2];yy,xx=np.mgrid[0:h,0:w];X=xx/w-cx;Y=yy/h-cy
  d=np.abs(math.cos(ang)*X+math.sin(ang)*Y);s=np.exp(-(d/width)**2)*k*np.exp(-((-math.sin(ang)*X+math.cos(ang)*Y)/.45)**2)
  a[...,:3]=a[...,:3]*(1-s[...,None])+np.minimum(1,a[...,:3]*1.6+.35)*s[...,None];return toim(a)
# ---- 깎은 보석 6 ----
G['tsavorite']=facet('garnet',[(0,'#0a4a12'),(.4,'#22b83a'),(.75,'#7af07e'),(1,'#eaffe2')],gamma=.8)
G['bluezircon']=facet('sapphire',[(0,'#022e3e'),(.45,'#0f9ac2'),(.8,'#5fe0f6'),(1,'#e8fdff')],fire=.004)
G['paraiba']=facet('tanzanite',[(0,'#004a4a'),(.45,'#05c9c4'),(.8,'#6cfff0'),(1,'#effffd')])
G['heliodor']=facet('aquamarine',[(0,'#5e4a00'),(.45,'#e6c414'),(.8,'#fff07a'),(1,'#fffdea')])
G['smoky']=facet('amethyst',[(0,'#1e140c'),(.45,'#6e5038'),(.8,'#b8977a'),(1,'#f6ecdf')])
G['padparadscha']=facet('spinel',[(0,'#a8344a'),(.4,'#ff8a78'),(.75,'#ffc0a8'),(1,'#fff4ee')],gamma=.8)
# ---- 무늬 ----
def malachite(h,w):
  yy,xx=np.mgrid[0:h,0:w];cx,cy=w*.85,h*.1
  d=np.hypot(xx-cx,(yy-cy))/max(h,w)+noise(h,w,2.5,5,101)*.1
  b=np.sin(d*60)*.5+.5;b=sstep(.3,.7,b);f=np.sin(d*190)*.5+.5
  return ramp(b*.8+f*.2,[(0,'#05361f'),(.45,'#0f6e3e'),(.8,'#2fae68'),(1,'#7ee0a6')])
def turquoise(h,w):
  base=ramp(noise(h,w,3,4,111),[(0,'#2aa9b0'),(.5,'#47c8c6'),(1,'#8ee6dc')])
  n=noise(h,w,3,6,112);n2=noise(h,w,6,4,113)
  v=np.maximum(1-sstep(.005,.02,np.abs(n-.5)),(1-sstep(.003,.012,np.abs(n2-.5)))*.8)
  return base*(1-v[...,None]*.85)+hx('#5a3a22')*v[...,None]*.85
def larimar(h,w):
  base=ramp(noise(h,w,4,4,121),[(0,'#3f9ac9'),(.5,'#6fbfe6'),(1,'#a6dcf5')])
  n=noise(h,w,5,4,122);wh=sstep(.5,.6,n)*(1-sstep(.62,.72,n))*1.0+sstep(.72,.8,noise(h,w,3,4,123))*.7
  return base*(1-wh[...,None])+hx('#f2fbff')*wh[...,None]
def bloodstone(h,w):
  base=ramp(noise(h,w,5,4,131),[(0,'#0b2418'),(.6,'#1f4a32'),(1,'#386a4c')])
  sp=sstep(.72,.77,noise(h,w,14,3,132))*.85
  return base*(1-sp[...,None])+hx('#8e1a12')*sp[...,None]
def sodalite(h,w):
  base=ramp(noise(h,w,3,4,141),[(0,'#0d1f72'),(.6,'#1f3ea8'),(1,'#3d5fd0')])
  n=noise(h,w,2.5,5,142);v=1-sstep(.01,.05,np.abs(n-.5));bl=sstep(.7,.8,noise(h,w,4,4,143))*.8
  m=np.clip(v+bl,0,1);return base*(1-m[...,None])+hx('#e8ecf6')*m[...,None]
def amazonite(h,w):
  yy,xx=np.mgrid[0:h,0:w]/max(h,w)
  base=ramp(noise(h,w,4,4,151),[(0,'#2a9c8c'),(.5,'#4fc0aa'),(1,'#88dcc6')])
  st=(np.sin((xx*.3+yy)*90+noise(h,w,3,3,152)*6)*.5+.5);st=sstep(.82,.98,st)*sstep(.4,.6,noise(h,w,3,3,153))
  return base*(1-st[...,None]*.7)+hx('#f0fbf6')*st[...,None]*.7
def bluelace(h,w):
  yy,xx=np.mgrid[0:h,0:w];d=(yy/h)+noise(h,w,2,5,161)*.25+np.sin(xx/w*6)*.03
  b=np.sin(d*55)*.5+.5;f=np.sin(d*160)*.5+.5
  return ramp(b*.7+f*.3,[(0,'#6f9fd2'),(.5,'#a6c6ea'),(.85,'#dde9f8'),(1,'#ffffff')])
def chrysocolla(h,w):
  n=noise(h,w,3,5,171);c=ramp(n,[(0,'#0a5a6e'),(.4,'#1aa0a8'),(.7,'#3fc8b6'),(1,'#8ae6d0')])
  dk=sstep(.72,.78,noise(h,w,5,4,172))*.7
  return c*(1-dk[...,None]*.85)+hx('#2e2014')*dk[...,None]*.85
def starred(h,w): return ramp(noise(h,w,4,3,181),[(0,'#7a0a2a'),(1,'#c0204e')])
def starblue(h,w): return ramp(noise(h,w,4,3,182),[(0,'#0a2a7a'),(1,'#2a5cc4')])
G['malachite']=cab('jade',malachite,body=(.4,1.15))
G['turquoise']=cab('coral',turquoise,sx=.86,body=(.45,1.1))
G['larimar']=cab('coral',larimar,body=(.5,1.08))
G['bloodstone']=cab('jade',bloodstone,sy=.88,body=(.5,1.6))
G['sodalite']=cab('amber',sodalite,body=(.45,1.2))
G['amazonite']=cab('jade',amazonite,body=(.5,1.1))
G['bluelace']=cab('coral',bluelace,sy=.84,body=(.45,1.06))
G['chrysocolla']=cab('amber',chrysocolla,body=(.45,1.15))
G['starruby']=star(cab('coral',starred,body=(.35,1.4),hl=.5))
G['starsapphire']=star(cab('coral',starblue,sx=.88,body=(.35,1.5),hl=.5))
G['catseye']=band(facet('moonstone',[(0,'#4a3600'),(.45,'#b8920e'),(.8,'#e8cc52'),(1,'#fff6c6')],keepwhite=.3,sx=.84),ang=0,width=.06,k=.9)
G['chrysoprase']=facet('moonstone',[(0,'#1c5a20'),(.45,'#5fc06a'),(.8,'#a8eaa0'),(1,'#f0fff0')],keepwhite=.45)
G['blackpearl']=facet('pearl',[(0,'#0a0c10'),(.4,'#2a3036'),(.7,'#5a6a6e'),(.9,'#9aa8b0'),(1,'#f2f6ff')],keepwhite=.8)
def rutile():
  im=facet('moonstone',[(0,'#8a8e96'),(.45,'#d6d9de'),(.8,'#f0f2f5'),(1,'#ffffff')],keepwhite=.6,sy=.9)
  a=arr(im);h,w=a.shape[:2];C=Image.new('RGBA',(w,h),(0,0,0,0));from PIL import ImageDraw;d=ImageDraw.Draw(C);r=np.random.default_rng(9)
  for i in range(46):
    x0,y0=r.random()*w,r.random()*h;ang=-.9+r.normal(0,.18);L=(.25+r.random()*.6)*w
    col=(int(200+r.random()*55),int(140+r.random()*50),int(40+r.random()*30),int(150+r.random()*100))
    d.line([(x0,y0),(x0+math.cos(ang)*L,y0+math.sin(ang)*L)],fill=col,width=1 if r.random()<.7 else 2)
  n=arr(C);m=n[...,3:4]*a[...,3:4];a[...,:3]=a[...,:3]*(1-m*.85)+n[...,:3]*m*.85
  return toim(a)
G['rutile']=rutile()
for k,v in G.items(): v.save(f'out/{k}.png')
print(len(G))
