from PIL import Image
import os
ORD=['lapis','howlite','alexandrite','morganite','kunzite','charoite','spessartite','zircon','pinkzircon','rhodonite',
     'grapeagate','rhodochrosite','labradorite','rosequartz','onyx','carnelian','tigerseye','iolite','ametrine','fireagate']
LP=os.path.expanduser('~/.claude/session-backup-2026-11-24/gems-256/lapis.webp')
if not os.path.exists(LP): LP='C:/Users/kos61/my-game/보석_조각가(Gem_Collect_Castle)/gcc-asset/gems/lapis.webp'
S=1254;cw=S/5;rh=S/4
for bg,name in [((255,255,255,255),'sheet-white.png'),((34,30,58,255),'sheet-dark.png')]:
  C=Image.new('RGBA',(S,S),bg)
  for i,k in enumerate(ORD):
    g=Image.open(LP if k=='lapis' else f'out/{k}.png').convert('RGBA')
    if k=='lapis': g=g.crop(g.getbbox())
    sc=min(230/g.width,240/g.height);g=g.resize((round(g.width*sc),round(g.height*sc)),Image.LANCZOS)
    r,c=divmod(i,5);C.alpha_composite(g,(round(c*cw+(cw-g.width)/2),round(r*rh+(rh-g.height)/2)))
  C.convert('RGB').save(name)
print('ok')
