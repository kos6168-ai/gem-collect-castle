from PIL import Image, ImageDraw, ImageFont
ORD=[('vanadinite','바나디나이트'),('crocoite','크로코아이트'),('eudialyte','유디알라이트'),('jasper','재스퍼'),('carnelian','카넬리안'),('rhodonite','로도나이트'),
('rhodochrosite','로도크로사이트'),('stichtite','스티히타이트'),('rosequartz','로즈 쿼츠'),('morganite','모거나이트'),('clinohumite','클리노휴마이트'),('andalusite','안달루사이트'),
('enstatite','엔스타타이트'),('tigerseye','타이거아이'),('diaspore','다이아스포어'),('heliodor','헬리오도르'),('scapolite','스캐폴라이트'),('sphene','스펜'),
('pyrite','파이라이트'),('idocrase','아이도크레이스'),('chromediopside','크롬 다이옵사이드'),('moldavite','몰다바이트'),('aventurine','아벤추린'),('malachite','말라카이트'),
('seraphinite','세라피나이트'),('bloodstone','블러드스톤'),('unakite','유나카이트'),('prehnite','프레나이트'),('chrysoprase','크리소프레이즈'),('variscite','바리사이트'),
('amazonite','아마조나이트'),('apatite','아파타이트'),('turquoise','터키석'),('chrysocolla','크리소콜라'),('smithsonite','스미소나이트'),('larimar','라리마'),
('celestite','셀레스타이트'),('agate','아게이트'),('kyanite','카이아나이트'),('hauyne','아윈'),('benitoite','베니토아이트'),('azurite','아주라이트'),
('sodalite','소달라이트'),('covellite','코벨라이트'),('labradorite','래브라도라이트'),('iolite','아이올라이트'),('fluorite','플루오라이트'),('kunzite','쿤자이트'),
('lepidolite','레피돌라이트'),('sugilite','수길라이트'),('charoite','차로아이트'),('alexandrite','알렉산드라이트'),('zircon','지르콘'),('petalite','페탈라이트'),
('howlite','하울라이트'),('selenite','셀레나이트'),('hematite','헤마타이트'),('onyx','오닉스'),('jet','제트'),('ammolite','암몰라이트')]
assert len(ORD)==60 and len({k for k,_ in ORD})==60
C=250;W,H=C*6,C*5
f=ImageFont.truetype('C:/Windows/Fonts/malgunbd.ttf',15)
for part in (0,1):
  for lab in (False,True):
    S=Image.new('RGBA',(W,H+(0 if not lab else 0)),(255,255,255,255));d=ImageDraw.Draw(S)
    for j,(k,ko) in enumerate(ORD[part*30:part*30+30]):
      g=Image.open(f'out3/{k}.png').convert('RGBA');mh=190 if lab else 215
      sc=min(205/g.width,mh/g.height);g=g.resize((round(g.width*sc),round(g.height*sc)),Image.LANCZOS)
      r,c=divmod(j,6);oy=r*C+((C-24 if lab else C)-g.height)//2
      S.alpha_composite(g,(c*C+(C-g.width)//2,oy))
      if lab: d.text((c*C+C/2,r*C+C-14),f'{part*30+j+1}  {ko}',font=f,fill=(50,40,70),anchor='mm')
    S.convert('RGB').save(f'new60-{part+1}{"-label" if lab else ""}.png')
print('ok')
