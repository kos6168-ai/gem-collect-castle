from PIL import Image
import os
SRC=['diamond','ruby','sapphire','emerald','garnet','tourmaline','spinel','aquamarine','amethyst','tanzanite',
     'topaz','peridot','citrine','jade','pearl','amber','coral','opal','moonstone','sunstone']
NEW=['lapis','howlite','alexandrite','morganite','kunzite','charoite','spessartite','zircon','pinkzircon','rhodonite',
     'grapeagate','rhodochrosite','labradorite','rosequartz','onyx','carnelian','tigerseye','iolite','ametrine','fireagate',
     'tsavorite','malachite','chrysoprase','amazonite','bloodstone','turquoise','paraiba','bluezircon','larimar','bluelace',
     'sodalite','starsapphire','starruby','padparadscha','heliodor','catseye','rutile','smoky','chrysocolla','blackpearl']
ALL=SRC+NEW
LP=os.path.expanduser('~/.claude/session-backup-2026-11-24/gems-256/lapis.webp')
def get(k):
  if k=='lapis': g=Image.open(LP).convert('RGBA');return g.crop(g.getbbox())
  return Image.open(f'src/{k}.png' if k in SRC else f'out/{k}.png').convert('RGBA')
C=250;W,H=C*6,C*5
for part in (0,1):
  S=Image.new('RGBA',(W,H),(255,255,255,255))
  for j,k in enumerate(ALL[part*30:part*30+30]):
    g=get(k);sc=min(205/g.width,215/g.height);g=g.resize((round(g.width*sc),round(g.height*sc)),Image.LANCZOS)
    r,c=divmod(j,6);S.alpha_composite(g,(c*C+(C-g.width)//2,r*C+(C-g.height)//2))
  S.convert('RGB').save(f'sheet60-{part+1}.png')
print(len(ALL))
