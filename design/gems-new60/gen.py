from PIL import Image, ImageFilter
import numpy as np, colorsys
rng=np.random.default_rng(7)
def L(k): return Image.open(f'src/{k}.png').convert('RGBA')
def arr(im): return np.asarray(im).astype(float)/255
def toim(a): return Image.fromarray((np.clip(a,0,1)*255).astype('uint8'),'RGBA')
def hx(h): return np.array([int(h[i:i+2],16)/255 for i in (1,3,5)])
def lum(a): return a[...,0]*.3+a[...,1]*.59+a[...,2]*.11
def sat(a): mx=a[...,:3].max(-1);mn=a[...,:3].min(-1);return np.where(mx>0,(mx-mn)/(mx+1e-6),0)
def norm(y,al,lo=2,hi=99.5):
  v=y[al>.5];a,b=np.percentile(v,lo),np.percentile(v,hi);return np.clip((y-a)/(b-a+1e-6),0,1)
def ramp(t,stops):
  xs=[s[0] for s in stops];cs=np.array([hx(s[1]) for s in stops]);out=np.zeros(t.shape+(3,))
  for ch in range(3): out[...,ch]=np.interp(t,xs,cs[:,ch])
  return out
def noise(h,w,sc,oct=4,seed=0):
  r=np.random.default_rng(seed);acc=np.zeros((h,w));amp=1;tot=0
  for o in range(oct):
    n=max(2,int(sc*2**o));g=r.random((n,n))
    acc+=amp*np.asarray(Image.fromarray((g*255).astype('uint8')).resize((w,h),Image.BICUBIC)).astype(float)/255;tot+=amp;amp*=.5
  return acc/tot
def squash(im,sx=1,sy=1): return im.resize((round(im.width*sx),round(im.height*sy)),Image.LANCZOS)
def sstep(a,b,x): t=np.clip((x-a)/(b-a),0,1);return t*t*(3-2*t)
# ---------- 깎은 보석: 밝기 → 새 색 ----------
def facet(src,stops,stops2=None,split=None,fire=0,gamma=1,keepwhite=.6,sx=1,sy=1):
  im=squash(L(src),sx,sy);a=arr(im);al=a[...,3];y=norm(lum(a),al)**gamma
  col=ramp(y,stops)
  if stops2:
    h,w=y.shape;yy,xx=np.mgrid[0:h,0:w];
    if split=='diag': t=sstep(-.12,.12,(xx/w-.5)+(yy/h-.5)*.8)
    else: t=sstep(-.08,.08,yy/h-.52)
    col=col*(1-t[...,None])+ramp(y,stops2)*t[...,None]
  # 원래 그림의 하얀 반짝임은 그대로
  wh=sstep(.78,.98,lum(a))*(1-sat(a))*keepwhite;col=col*(1-wh[...,None])+wh[...,None]
  if fire:
    h,w=y.shape;n=int(h*w*fire);ys=rng.integers(0,h,n);xs=rng.integers(0,w,n)
    for Y,X in zip(ys,xs):
      if al[Y,X]>.9 and y[Y,X]>.55:
        c=np.array(colorsys.hsv_to_rgb(rng.random(),.75,1));r=1
        col[max(0,Y-r):Y+r,max(0,X-r):X+r]=col[max(0,Y-r):Y+r,max(0,X-r):X+r]*.55+c*.45
  return toim(np.dstack([col,al]))
# ---------- 매끈한 보석: 원래 빛(그늘·광택) × 새 무늬 ----------
def cab(src,tex,sx=1,sy=1,body=(0.22,1.0),hl=1.0,dark=False):
  im=squash(L(src),sx,sy);a=arr(im);al=a[...,3];y=norm(lum(a),al,1,99.8);s=sat(a)
  h,w=y.shape;T=tex(h,w)
  shade=body[0]+(body[1]-body[0])*sstep(0,.62,y)
  col=T*shade[...,None]
  spec=sstep(.80,.98,y)*np.clip(1.25-s,0,1)*hl
  col=col*(1-spec[...,None])+spec[...,None]
  # 가장자리 테두리 반사(살짝)
  return toim(np.dstack([col,al]))
