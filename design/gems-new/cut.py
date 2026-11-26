from PIL import Image, ImageDraw, ImageFilter
import numpy as np
SRC='C:/Users/kos61/AppData/Local/Temp/claude/331df09fd64e1130/fc969d72-8d57-4bcd-8734-4693c49d7f31/images/65.webp'
IDS=['diamond','ruby','sapphire','emerald','garnet','tourmaline','spinel','aquamarine','amethyst','tanzanite',
     'topaz','peridot','citrine','jade','pearl','amber','coral','opal','moonstone','sunstone']
im=Image.open(SRC).convert('RGB');W=im.width;cw=W/5
for i,k in enumerate(IDS):
  r,c=divmod(i,5);rh=im.height/4;box=(round(c*cw),round(r*rh),round((c+1)*cw),round((r+1)*rh))
  g=im.crop(box);m=g.copy()
  for p in [(0,0),(m.width-1,0),(0,m.height-1),(m.width-1,m.height-1),(m.width//2,0),(m.width//2,m.height-1),(0,m.height//2),(m.width-1,m.height//2)]:
    ImageDraw.floodfill(m,p,(255,0,255),thresh=28)
  a=np.asarray(m).astype(int);bg=(a[...,0]==255)&(a[...,1]==0)&(a[...,2]==255)
  fg=Image.fromarray(((~bg)*255).astype('uint8')).copy()
  cx,cy=fg.width//2,fg.height//2
  ImageDraw.floodfill(fg,(cx,cy),128)
  keep=(np.asarray(fg)==128)
  # 구멍 메우기: 바깥에서 닿지 않는 곳은 보석
  out=Image.fromarray((keep*255).astype('uint8')).copy();ImageDraw.floodfill(out,(0,0),60)
  keep=np.asarray(out)!=60
  al=Image.fromarray((keep*255).astype('uint8')).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.8))
  g=g.convert('RGBA');g.putalpha(al);g=g.crop(al.getbbox());g.save(f'src/{k}.png')
  print(k,g.size)
