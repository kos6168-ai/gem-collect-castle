/* 스토리 모드 RPG 모험 — 1단계 전투 시제품(사용자 2026-11-22, plan.md 16번)
 * 실시간 자동 전투 + 스킬 버튼 · 대치형 한 화면(파티 왼쪽 고정, 몬스터 웨이브 오른쪽에서) · 네 명 파티 · 웨이브 3.
 * 게임 본 파일(gem-collect-castle.html)의 startAdventure()가 '모험'을 누를 때만 이 파일을 불러온다(첫 화면 속도 그대로).
 * 숫자는 전부 economy.config.js adventure. 그림은 스토리 전용(Story/Character · Story/Monster). 디펜스와 아무것도 같이 쓰지 않는다.
 * 본 파일의 전역(eco · save · rpg · chStats · rpgMul · CHARS · storyCh · msg · toast …)을 그대로 쓴다. */
(function(){
'use strict';
const AC=(window.GTC_ECON||{}).adventure;
const IMG_DIR='gcc-asset/Story/';
const ORDER=['lion','adel','bran','sena'];
/* 캐릭터 = 파츠 조립(Story/Character/{id}/{id}-{part}.webp). [파츠, x, y, 옵션] — x·y는 몸 그림 왼쪽 위 기준, 그리는 순서대로.
   옵션: s 크기 · pv 잡는 점(그 파츠 그림 안 좌표) · rot 평소 각도(도, 시계 방향 +) · wpn 공격 동작(swing 휘두르기 · thrust 내밀기 · raise 치켜들기 · recoil 반동) · glow 빛 */
const RIG={
  lion:[['body',0,0],['bandana',46,-38,{s:1.06}],['hammer',88,96,{pv:[120,96],rot:40,wpn:'swing'}]],
  adel:[['body',0,0],['gem',168,112,{pv:[26,29],wpn:'thrust',glow:'#c9a4ff'}]],
  bran:[['hood',8,-86],['arm',-34,30],['body',0,0],['head',16,-78],['staff',96,-60,{pv:[31,140],wpn:'raise',glow:'#7fe3ff',tip:[31,18]}],['glove',104,72]],
  sena:[['body',0,0],['telescope',180,142,{pv:[12,40],rot:-20,wpn:'recoil'}]]};
const rigBoxes={};
function rigReady(id){return RIG[id].every(l=>ok(img['cp_'+id+'_'+l[0]]));}
function rigBox(id){if(rigBoxes[id])return rigBoxes[id];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const body=img['cp_'+id+'_body'];
  for(const [pt,x,y,o] of RIG[id]){if(o&&o.pv)continue;const im=img['cp_'+id+'_'+pt],sc=(o&&o.s)||1;x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x+im.naturalWidth*sc);y1=Math.max(y1,y+im.naturalHeight*sc);}
  return rigBoxes[id]={y0,y1,cx:body.naturalWidth/2};}
const POS={lion:[.36,.63],adel:[.31,.84],bran:[.15,.60],sena:[.21,.81]}; // 앞줄 리온(맨 앞·탱커)·아델, 뒷줄 브란·세나 — 앞뒤 깊이로 엇갈려 안 겹치게(화면 비율). 크기는 깊이(dep)가 정한다
/* ── 2.5D(사용자 2026-11-24 '2.5D로 가자'): 지평선 HZ 위는 하늘, 아래는 원근 땅. 화면 아래로 올수록(가까울수록) 크게.
   빛은 왼쪽 위 햇빛 — 그림자는 발밑 접지 그림자 + 오른쪽 아래로 눕는 그림자. 진짜 3D(three.js)는 3D 모델이 없어 보류. */
const HZ=.44,BASE_H=.235;
const dep=y=>Math.max(0,Math.min(1,(y-S.H*HZ)/(S.H*(1-HZ)))); // 0 = 지평선(멀리) · 1 = 화면 바닥(가까이)
const dsc=y=>.74+.46*dep(y); // 깊이 크기
const RM=matchMedia('(prefers-reduced-motion: reduce)'); // 움직임 줄이기: 화면 흔들림·밀려남 없음(번쩍임·숫자는 그대로)
const S={on:false};
const ICON={star:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.2 6.5L12 17.3l-5.8 3.1 1.2-6.5L2.6 9.4l6.5-.8z"/></svg>',
  heart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7.5-4.6-9.3-9.2C1.4 8.4 3.6 5 7 5c2 0 3.4 1.1 5 3 1.6-1.9 3-3 5-3 3.4 0 5.6 3.4 4.3 6.8C19.5 16.4 12 21 12 21z"/></svg>',
  check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>'};
const img={};
function loadImg(k,src){if(img[k])return img[k];const im=new Image();im.decoding='async';im.src=src;img[k]=im;return im;}
const K=()=>S.W/900; // 설정의 거리(사거리·속도·범위)는 화면 폭 900 기준
const ok=im=>im&&im.complete&&im.naturalWidth>0;
const rnd=(a,b)=>a+Math.random()*(b-a);
const josa=(w,a,b)=>{const c=String(w).charCodeAt(String(w).length-1)-0xAC00;return w+(c>=0&&c<=11171?(c%28?a:b):b);}; // 받침 있으면 a(이·을), 없으면 b(가·를)

/* ── 화면(처음 한 번만 만든다) ── */
function buildDom(){
  if(document.getElementById('ovAdv'))return;
  const st=document.createElement('style');st.textContent=`
#ovAdv{position:fixed;inset:0;z-index:16;display:none;background:#1b2a3a;color:#fff;touch-action:manipulation;user-select:none;-webkit-user-select:none;font-family:"Noto Sans KR",system-ui,sans-serif}
#ovAdv.show{display:block}#ovAdv canvas{position:absolute;inset:0;width:100%;height:100%}
#ovAdv .aTop{position:absolute;top:calc(8px + env(safe-area-inset-top,0px));left:max(12px,env(safe-area-inset-left,0px));right:max(12px,env(safe-area-inset-right,0px));display:flex;align-items:center;gap:8px;pointer-events:none}
#ovAdv .aChip{background:rgba(14,18,40,.72);border:1px solid rgba(255,255,255,.22);border-radius:999px;padding:5px 12px;font-weight:700;font-size:.82rem;white-space:nowrap}
#ovAdv .aTop .sp{flex:1}
#ovAdv .aBtn{pointer-events:auto;font:inherit;color:#fff;cursor:pointer}
#ovAdv .aPause{width:44px;height:44px;border-radius:50%;border:1px solid rgba(255,255,255,.55);background:rgba(14,18,40,.72);display:grid;place-items:center;padding:0}#ovAdv .aPause svg{width:20px;height:20px;fill:#fff}#ovAdv .aPause[hidden]{display:none}
#ovAdv .aBot{position:absolute;bottom:calc(10px + env(safe-area-inset-bottom,0px));left:max(12px,env(safe-area-inset-left,0px));right:max(12px,env(safe-area-inset-right,0px));display:flex;align-items:flex-end;gap:10px;pointer-events:none}
#ovAdv .aPot{width:58px;height:58px;border-radius:14px;border:2px solid rgba(255,255,255,.5);background:rgba(14,18,40,.75);display:grid;place-items:center;position:relative;font-weight:800;font-size:.72rem;line-height:1.1}
#ovAdv .aPot i{display:block;width:20px;height:24px;border-radius:6px 6px 10px 10px;margin:0 auto 2px;box-shadow:inset 0 -9px 0 rgba(0,0,0,.18)}
#ovAdv .aPot.red i{background:#ff5a6a}#ovAdv .aPot.blue i{background:#5aa8ff}
#ovAdv .aPot b{position:absolute;right:-6px;top:-6px;min-width:22px;height:22px;border-radius:11px;background:#1d1a33;border:2px solid #fff;font-size:.72rem;display:grid;place-items:center;padding:0 4px}
#ovAdv .aPot.arm{border-color:#ffd84a;box-shadow:0 0 0 3px rgba(255,216,74,.45)}
#ovAdv .aSkills{display:flex;gap:8px;align-items:flex-end}
#ovAdv .aSk{width:64px;height:64px;border-radius:50%;border:3px solid #ffd84a;background-color:#2a2350;background-size:190%;background-position:50% 9%;background-repeat:no-repeat;position:relative;margin-bottom:12px}
#ovAdv .aSk .cd{position:absolute;inset:0;border-radius:50%;background:conic-gradient(rgba(10,10,25,.72) var(--p,0%),transparent 0)}
#ovAdv .aSk .nm{position:absolute;left:50%;bottom:-14px;transform:translateX(-50%);white-space:nowrap;font-size:.72rem;font-weight:800;background:rgba(14,18,40,.86);border:1px solid rgba(255,255,255,.3);border-radius:999px;padding:1px 7px}
#ovAdv .aSkw{position:relative;display:flex;flex-direction:column;align-items:center}
#ovAdv .aUl{width:36px;height:36px;border-radius:50%;padding:0;margin-bottom:4px;border:2px solid rgba(255,255,255,.35);background:#1d1838;position:relative;display:grid;place-items:center;color:rgba(255,255,255,.45)}
#ovAdv .aUl::before{content:"";position:absolute;inset:-2px;border-radius:50%;background:conic-gradient(#ffd84a var(--p,0%),transparent 0);-webkit-mask:radial-gradient(circle,transparent 62%,#000 64%);mask:radial-gradient(circle,transparent 62%,#000 64%)}
#ovAdv .aUl svg{width:18px;height:18px;fill:currentColor;position:relative}
#ovAdv .aUl.ready{border-color:#ffd84a;background:radial-gradient(circle at 50% 40%,#ffe98a,#e0a020);color:#3a2400;animation:aGlow 1s ease-in-out infinite alternate}
#ovAdv .aUl:disabled:not(.ready){cursor:default}
#ovAdv .aJoint{display:none}
#ovAdv .aSk:disabled{border-color:rgba(255,255,255,.35)}#ovAdv .aSk.dead{filter:grayscale(1) brightness(.6)}
#ovAdv .aJoint{width:76px;height:76px;border-radius:50%;border:3px solid rgba(255,255,255,.4);background:radial-gradient(circle at 50% 40%,#3a3170,#191433);font-weight:900;font-size:.8rem;position:relative}
#ovAdv .aJoint .g{position:absolute;inset:-3px;border-radius:50%;background:conic-gradient(#ffd84a var(--p,0%),transparent 0);-webkit-mask:radial-gradient(circle,transparent 58%,#000 60%);mask:radial-gradient(circle,transparent 58%,#000 60%)}
#ovAdv .aJoint.ready{border-color:#ffd84a;background:radial-gradient(circle at 50% 40%,#ffe98a,#e0a020);color:#3a2400;animation:aGlow 1s ease-in-out infinite alternate}
@keyframes aGlow{to{box-shadow:0 0 22px 6px rgba(255,216,74,.75)}}
#ovAdv .aBtn:focus-visible{outline:2px solid #fff6c8;outline-offset:3px}
#ovAdv .aHint{position:absolute;left:50%;top:22%;transform:translateX(-50%);background:rgba(14,18,40,.8);border:1px solid rgba(255,255,255,.3);border-radius:12px;padding:8px 14px;font-weight:700;font-size:.85rem;pointer-events:none;opacity:0;transition:opacity .25s}
#ovAdv .aHint.on{opacity:1}
#ovAdv .aRot{position:absolute;inset:0;display:none;place-items:center;background:#101425;text-align:center;font-weight:700;padding:24px}#ovAdv.portrait .aRot{display:grid}
#ovAdv .aRes{position:absolute;inset:0;display:grid;place-items:center;background:rgba(6,8,22,.58);padding:max(10px,env(safe-area-inset-top,0px)) max(12px,env(safe-area-inset-right,0px)) max(10px,env(safe-area-inset-bottom,0px)) max(12px,env(safe-area-inset-left,0px))}
#ovAdv .aRes[hidden]{display:none}
#ovAdv .pan{width:min(640px,100%);max-height:100%;overflow:auto;background:#1a1736;color:#ece9fb;border:1px solid rgba(232,199,122,.45);border-radius:16px;padding:18px 22px;box-shadow:0 30px 80px rgba(0,0,0,.45);display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:14px 24px;align-items:center}
#ovAdv .pan h2{font:700 1.6rem/1.1 "Gowun Batang",Georgia,serif;margin:0;color:#fff}
#ovAdv .pan .st{margin:4px 0 0;font-size:.85rem;color:#e2b65a}
#ovAdv .stars{display:flex;gap:6px;margin:10px 0 8px}#ovAdv .stars span{width:40px;height:40px;color:rgba(255,255,255,.18)}#ovAdv .stars svg,#ovAdv .hearts svg{width:100%;height:100%;fill:currentColor}
#ovAdv .stars .on{color:#ffd84a;filter:drop-shadow(0 2px 6px rgba(255,200,60,.55));animation:aStar .6s cubic-bezier(.16,1,.3,1) both;animation-delay:var(--d)}
@keyframes aStar{from{transform:scale(.45);opacity:0;filter:blur(3px)}to{transform:none;opacity:1}}
#ovAdv .cond{list-style:none;margin:0;padding:0;display:grid;gap:4px;font-size:.8rem;color:#a29fc4}#ovAdv .cond li{display:flex;align-items:center;gap:6px}#ovAdv .cond svg{width:14px;height:14px;flex:none;color:rgba(255,255,255,.25)}#ovAdv .cond li.ok{color:#ece9fb}#ovAdv .cond li.ok svg{color:#7fe0a0}
#ovAdv .hearts{display:flex;gap:6px;margin-top:10px}#ovAdv .hearts span{width:26px;height:26px;color:rgba(255,255,255,.18)}#ovAdv .hearts .on{color:#ff6b7d}
#ovAdv .rw{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}#ovAdv .rw div{display:flex;justify-content:space-between;gap:8px;background:#252148;border-radius:10px;padding:7px 10px;font-size:.8rem;color:#a29fc4}#ovAdv .rw b{color:#fff;font-variant-numeric:tabular-nums}
#ovAdv .nt{margin:8px 0 0;font-size:.8rem;color:#a29fc4}
#ovAdv .bt{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}
#ovAdv .aB{font:inherit;font-weight:700;min-height:44px;padding:10px 20px;border-radius:999px;border:none;background:#e2b65a;color:#1b1a33;cursor:pointer}#ovAdv .aB.gh{background:transparent;color:#ece9fb;border:1px solid rgba(236,233,251,.3);font-weight:500}#ovAdv .aB:focus-visible{outline:2px solid #fff6c8;outline-offset:3px}
@media (max-width:560px){#ovAdv .pan{grid-template-columns:minmax(0,1fr)}}
@media (prefers-reduced-motion:reduce){#ovAdv .aJoint.ready,#ovAdv .aUl.ready{animation:none}#ovAdv .stars .on{animation:none}}
@media (max-height:420px){#ovAdv .aUl{width:30px;height:30px;margin-bottom:2px}#ovAdv .aSk{width:52px;height:52px}#ovAdv .aJoint{width:64px;height:64px}#ovAdv .aPot{width:50px;height:50px}}`;
  document.head.appendChild(st);
  const el=document.createElement('section');el.id='ovAdv';el.setAttribute('aria-label','스토리 모드 · 모험');
  el.innerHTML=`<canvas id="aCv"></canvas>
<div class="aTop"><span class="aChip" id="aStage"></span><span class="aChip" id="aWave"></span><span class="aChip" id="aTime"></span><span class="sp"></span><button class="aBtn aPause" id="aPause" type="button" aria-label="일시정지" aria-keyshortcuts="P Escape">${ICON.pause}</button></div>
<div class="aBot"><button class="aBtn aPot red" id="aHp" type="button" aria-label="체력 포션" aria-keyshortcuts="H"><span><i></i>체력</span><b id="aHpN">0</b></button><button class="aBtn aPot blue" id="aMp" type="button" aria-label="마나 포션" aria-keyshortcuts="M"><span><i></i>마나</span><b id="aMpN">0</b></button><span style="flex:1"></span>
<div class="aSkills" id="aSkills"></div><button class="aBtn aJoint" id="aJoint" type="button"><span class="g"></span><span id="aJointT"></span></button></div>
<div class="aHint" id="aHint"></div>
<div class="aRes" id="aRes" hidden></div>
<div class="aRot"><div><b>휴대폰을 가로로 돌려 주세요</b><br><small>모험은 가로 화면에서만 할 수 있어요</small></div></div>`;
  document.body.appendChild(el);
  const sk=el.querySelector('#aSkills');
  ORDER.forEach((id,n)=>{const wr=document.createElement('div');wr.className='aSkw';const u=document.createElement('button');u.type='button';u.className='aBtn aUl';u.id='aUl_'+id;u.setAttribute('aria-keyshortcuts','QWER'[n]);u.innerHTML=ICON.star;u.setAttribute('aria-label',`${CHARS[id].name} 궁극기 · ${(AC.ult[id]||{}).name||''}`);u.onclick=()=>useUlt(id);wr.appendChild(u);const b=document.createElement('button');b.type='button';b.className='aBtn aSk';b.id='aSk_'+id;b.setAttribute('aria-keyshortcuts',String(n+1));b.style.backgroundImage=`url("${storyCh(id,'full')}")`;b.innerHTML=`<span class="cd"></span><span class="nm">${AC.skills[id].name}</span>`;b.setAttribute('aria-label',`${CHARS[id].name} · ${AC.skills[id].name}`);b.onclick=()=>useSkill(id);wr.appendChild(b);sk.appendChild(wr);});
  el.querySelector('#aJointT').textContent=AC.skills.joint.name;
  el.querySelector('#aJoint').onclick=useJoint;
  el.querySelector('#aPause').onclick=pause;
  el.querySelector('#aHp').onclick=()=>armPotion('red');
  el.querySelector('#aMp').onclick=()=>usePotion('blue');
  const cv=el.querySelector('#aCv');
  cv.addEventListener('pointerdown',e=>{if(!S.on||S.paused||!S.armed)return;const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let best=null,bd=1e9;for(const p of S.party){if(p.dead)continue;const d=Math.hypot(p.x-x,(p.y-p.h*.45)-y);if(d<bd){bd=d;best=p;}}if(best&&bd<S.H*.22)usePotion('red',best);});
  addEventListener('resize',()=>{if(S.on)resize();});
  addEventListener('keydown',e=>{if(!S.on||S.done||S.paused)return;const k=e.key;let hit=true; /* PC 단축키: 1~4 스킬(포션 고르는 중이면 그 캐릭터 회복) · Q·W·E·R 궁극기(Space = 찬 궁극기) · H 체력 포션 · M 마나 포션 · P/Esc 일시정지 */
    if(k>='1'&&k<='4'){const p=S.party[+k-1];if(S.armed==='red')usePotion('red',p);else useSkill(ORDER[+k-1]);}else if('qwer'.includes(k.toLowerCase())&&k.length===1)useUlt(ORDER['qwer'.indexOf(k.toLowerCase())]);else if(k===' '){const r=S.party.find(p=>!p.dead&&(p.ult||0)>=ultNeed());if(r)useUlt(r.id);}else if(k==='h'||k==='H')armPotion('red');else if(k==='m'||k==='M')usePotion('blue');else if(k==='p'||k==='P'||k==='Escape')pause();else hit=false;
    if(hit){e.preventDefault();e.stopPropagation();}},true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&S.on&&!S.paused&&!S.done)pause();});
}

/* ── 시작 ── */
function start(i){
  if(!AC){toast('모험 설정을 불러오지 못했어요',1800);openHub();return;}
  const st=AC.stages[i];
  if(!st){msg(`모험 · 1장 스테이지 ${i+1}`,'준비 중',`<p class="note">지금은 <b>1장 스테이지 1~${AC.stages.length}</b>까지 할 수 있어요. 나머지 스테이지는 다음 단계에서 만들어요.</p>`,[{label:`스테이지 ${Math.min(i,AC.stages.length)} 하기`,main:true,fn:()=>start(Math.min(i,AC.stages.length)-1)},{label:'월드맵',fn:openHub}]);return;}
  lifeNow();if(eco.life<=0){toast(`생명이 없어요 · ${Math.ceil(lifeLeftMs()/60000)}분 뒤 하나 회복`,1800);openHub();return;}
  buildDom();
  ORDER.forEach(id=>{loadImg('ch_'+id,storyCh(id,'full'));RIG[id].forEach(l=>loadImg('cp_'+id+'_'+l[0],storyCh(id,l[0])));});
  if(AC.bg){const bg=loadImg('bg',AC.bg);if(!ok(bg))bg.addEventListener('load',()=>{if(S.on)bakeBg();},{once:true});} /* 전투 배경 그림은 설정 adventure.bg가 있을 때만 — 없으면 하늘·들판을 그린다(사용자 2026-11-22) */
  for(const k in AC.monsters){loadImg('mb_'+k,storyMonPath(k,'body'));loadImg('mh_'+k,storyMonPath(k,'head'));}rigLoad(); /* 조각 리그 2 */ /* 경로는 본 파일의 storyMonPath(분류 폴더 Normal monster · Mid-boss · final-boss) */
  hideOverlays();
  const el=document.getElementById('ovAdv');el.classList.add('show');if(typeof rotFix==='function')rotFix(); /* 보드 모드 세로 가림막이 전투를 덮지 않게 */
  try{if(typeof goFull==='function')goFull();if(typeof lockLand==='function')lockLand();}catch(e){}
  document.getElementById('aRes').hidden=true;document.getElementById('aPause').hidden=false;
  Object.assign(S,{bg:null,vig:null,on:true,paused:false,done:false,stage:i,st,wave:-1,waveT:.6,t:0,party:[],mons:[],fx:[],shots:[],later:[],cut:null,joint:0,armed:null,gems:0,fallen:0,shake:0,last:performance.now()});
  S.cv=el.querySelector('#aCv');S.ctx=S.cv.getContext('2d');resize();
  const P=AC.party;
  for(const id of ORDER){const b=P[id],cs=(typeof chStats==='function')?chStats(id):{atk:1,spd:1,dodge:0,def:1},m=(typeof rpgMul==='function')?rpgMul(id):{atk:1,def:1};
    S.party.push({id,role:b.role,maxHp:Math.round(b.hp*cs.def*(m.hp||1)),hp:Math.round(b.hp*cs.def*(m.hp||1)),atk:b.atk*cs.atk*(m.atk||1),def:(m.def||1),rate:b.rate/Math.max(.2,cs.spd*(m.spd||1)), /* m.hp·m.spd = 결속 보석 특성(2026-11-26) */range:b.range,splash:b.splash||0,dodge:(cs.dodge||0)/100,
      cd:0,swing:0,flash:0,shield:0,defUp:0,dead:false,x:0,y:0,h:0,hits:[],act:null,ult:0});}
  S.mp=AC.mp.max;
  layout();renderUi();hint('스킬은 얼굴 버튼 · 별이 가득 차면 궁극기 · 캐릭터는 저절로 싸웁니다',2800);
  cancelAnimationFrame(S.raf);S.raf=requestAnimationFrame(loop);
}
function resize(){const r=S.cv.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1);S.W=r.width;S.H=r.height;S.dpr=dpr;S.cv.width=Math.round(r.width*dpr);S.cv.height=Math.round(r.height*dpr); /* 화소 배율은 2까지(휴대폰 속도) */
  document.getElementById('ovAdv').classList.toggle('portrait',innerHeight>innerWidth);layout();for(const m of S.mons||[])m.h=S.H*.2*dsc(m.y)*(MR[m.k]?MR[m.k].sz:1);bakeBg();}
/* 배경은 화면 크기가 바뀔 때만 한 번 굽는다(매 장면 다시 그리지 않음). 전투 배경 그림(설정 adventure.bg)이 있으면 화면을 덮게 깔고,
   없으면 그린 하늘·원근 들판(drawBg) — 월드맵을 배경으로 쓰지 않는다(사용자 2026-11-22). 가장자리 어둡게(vig)는 캐릭터 위에 덮는 따로 구운 한 장 */
function bakeBg(){if(!S.W)return;const d=S.dpr||1,mk=()=>{const c=document.createElement('canvas');c.width=Math.round(S.W*d);c.height=Math.round(S.H*d);const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return [c,x];};
  const [c,x]=mk(),im=img.bg;
  if(AC.bg&&ok(im)){const sw=im.naturalWidth,sh=im.naturalHeight,sc=Math.max(S.W/sw,S.H/sh),dw=sw*sc,dh=sh*sc;x.drawImage(im,(S.W-dw)/2,(S.H-dh)/2,dw,dh);}else drawBg(x,S.W,S.H);
  S.bg=c;
  const [v,y]=mk(),W=S.W,H=S.H,g=y.createRadialGradient(W*.42,H*.58,Math.min(W,H)*.35,W*.5,H*.55,Math.hypot(W,H)*.62);g.addColorStop(0,'rgba(20,14,40,0)');g.addColorStop(1,'rgba(20,14,40,.42)');y.fillStyle=g;y.fillRect(0,0,W,H);
  const s=y.createRadialGradient(-W*.05,-H*.1,0,-W*.05,-H*.1,Math.hypot(W,H)*.75);s.addColorStop(0,'rgba(255,236,190,.20)');s.addColorStop(.5,'rgba(255,236,190,.05)');s.addColorStop(1,'rgba(255,236,190,0)');y.fillStyle=s;y.fillRect(0,0,W,H); /* 왼쪽 위 햇빛이 캐릭터 위에도 */
  S.vig=v;}
function layout(){if(!S.party)return;for(const p of S.party){const q=POS[p.id];p.x=S.W*q[0];p.y=S.H*q[1];p.h=S.H*BASE_H*dsc(p.y);}}
function hint(t,ms){const h=document.getElementById('aHint');if(!h)return;h.textContent=t;h.classList.add('on');clearTimeout(S.hintTO);S.hintTO=setTimeout(()=>h.classList.remove('on'),ms||1600);}

/* ── 웨이브 ── */
function spawnWave(){S.wave++;const list=S.st.waves[S.wave];
  list.forEach((k,j)=>{const M=AC.monsters[k];S.mons.push({k,name:M.name,maxHp:M.hp,hp:M.hp,atk:M.atk,rate:M.rate,speed:M.speed,range:M.range,gem:M.gem,head:M.head||[0,0],
    x:S.W+60+j*70,y:0,h:0,kb:0,cd:rnd(.2,.8),swing:0,flash:0,stun:0,blind:0,dead:false,fade:1,act:null,moving:false,walk:rnd(0,1)});const m=S.mons[S.mons.length-1];m.y=S.H*(.57+(j%list.length)/Math.max(1,list.length-1||1)*.29+rnd(-.025,.025));m.h=S.H*.2*dsc(m.y)*(MR[k]?MR[k].sz:1);});
  hint(`웨이브 ${S.wave+1} / ${S.st.waves.length}`,1200);}

/* ── 전투 계산 ── */
const alive=a=>a.filter(o=>!o.dead);
function nearestMon(x){let b=null,bd=1e9;for(const m of S.mons){if(m.dead)continue;const d=Math.abs(m.x-x);if(d<bd){bd=d;b=m;}}return b;}
/* 맞는 효과: 맞은 자리 불꽃 + 살짝 밀려남(kb) + 큰 타격은 화면 흔들림. 파편·불꽃 수는 FX_MAX로 묶어 휴대폰이 느려지지 않게 */
const FX_MAX=140;
function fxPush(f){if(S.fx.length<FX_MAX)S.fx.push(f);}
function shake(a){if(!RM.matches)S.shake=Math.max(S.shake,a);}
function spark(x,y,col,n,big){for(let k=0;k<n;k++){const a=rnd(-Math.PI,Math.PI),v=rnd(120,260)*(big?1.4:1);fxPush({t:0,life:rnd(.22,.38),x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7,spk:true,col});}}
function hitMon(m,dmg,col,kb){if(m.dead)return;m.hp-=dmg;m.flash=.15;m.dn=(S.t-(m.dt||-9)<.35)?((m.dn||0)+1)%4:0;m.dt=S.t;const big=dmg>=30;
  fxPush({t:0,life:.85,x:m.x+rnd(-12,12)+(m.dn%2?16:-16)*(m.dn>0),y:m.y-m.h*1.1-m.dn*16,txt:Math.round(dmg),col:col||'#fff',big});
  spark(m.x-m.h*.12,m.y-m.h*.55,col||'#fff3c4',big?7:4,big);if(!RM.matches)m.kb=Math.max(m.kb,(kb||(big?22:9))*dsc(m.y));
  if(m.hp<=0){m.dead=true;m.fade=1;spark(m.x,m.y-m.h*.45,'#ffe7a8',8,true);
    if(Math.random()<m.gem){S.gems++;fxPush({t:0,life:1.25,x:m.x,y:m.y,gy:m.y,gem:true,vx:rnd(30,70)});}}}
function hitParty(p,dmg){if(p.dead)return;ultGain(p,'hurt');if(p.shield>0){S.fx.push({t:0,life:.6,x:p.x,y:p.y-p.h,txt:'막음',col:'#bfe6ff'});return;}
  if(Math.random()<p.dodge){S.fx.push({t:0,life:.6,x:p.x,y:p.y-p.h,txt:'회피',col:'#d9f7a0'});return;}
  const d=dmg/(p.def*(p.defUp>0?1+AC.skills.lion.defUp:1));p.hp-=d;p.flash=.15;S.fx.push({t:0,life:.8,x:p.x+rnd(-14,14),y:p.y-p.h*1.05-rnd(0,12),txt:Math.round(d),col:'#ff8a8a'});spark(p.x+p.h*.15,p.y-p.h*.5,'#ffb0a0',3);if(d>=p.maxHp*.12)shake(3);
  if(p.hp<=0){p.hp=0;p.dead=true;S.fallen++;hint(`${josa(CHARS[p.id].name,'이','가')} 쓰러졌어요`,1400);}}
function step(dt){
  if(S.cut){S.cut.t+=dt;if(S.cut.t>=S.cut.d){const id=S.cut.id;S.cut=null;ultFire(id);}return;} /* 궁극기 컷인 동안 시간 멈춤 */
  S.t+=dt;
  for(const l of S.later)l.t-=dt;const due=S.later.filter(l=>l.t<=0);S.later=S.later.filter(l=>l.t>0);due.forEach(l=>l.fn());
  for(const p of S.party)if(p.act){p.act.t+=dt;if(p.act.t>=p.act.d)p.act=null;}for(const m of S.mons)if(m.act){m.act.t+=dt;if(m.act.t>=m.act.d)m.act=null;}
  if(S.mp<AC.mp.max)S.mp=Math.min(AC.mp.max,S.mp+AC.mp.regen*dt);
  for(const p of S.party){p.cd=Math.max(0,p.cd-dt);p.swing=Math.max(0,p.swing-dt);p.flash=Math.max(0,p.flash-dt);p.shield=Math.max(0,p.shield-dt);p.defUp=Math.max(0,p.defUp-dt);p.skillCd=Math.max(0,(p.skillCd||0)-dt);
    if(p.hits.length){p.hits[0].t-=dt;if(p.hits[0].t<=0){const h=p.hits.shift();const m=nearestMon(p.x);if(m)hitMon(m,h.dmg,h.plain?undefined:'#ffe08a');p.swing=.12;}}
    if(p.dead||p.cd>0)continue;const m=nearestMon(p.x);if(!m)continue;if(m.x-p.x>p.range*K())continue;
    p.cd=p.rate;p.swing=.18;const dmg=p.atk*rnd(.9,1.1);if(!p.act||p.act.k==='atk')p.act={k:'atk',t:0,d:Math.min(.5,p.rate*.8)};ultGain(p,'attack');
    if(p.role==='mage'||p.role==='ranged'){S.shots.push({x:p.x+20,y:p.y-p.h*.6,gy:p.y,gy0:p.y,x0:p.x+20,tx:m,dmg,splash:p.splash,col:p.role==='mage'?'#9fe8ff':'#ffe9a0',spd:900});} /* gy = 땅 위 그림자 자리(쏜 사람 발 → 맞을 몬스터 발) */
    else p.hits.push({t:.16,dmg,plain:true});}
  for(const s of S.shots){if(s.hit)continue;const tx=s.tx.x,ty=s.tx.y-s.tx.h*.5,dx=tx-s.x,dy=ty-s.y,d=Math.hypot(dx,dy),mv=s.spd*dt;
    if(d<=mv||s.tx.dead){s.hit=true;if(!s.tx.dead){hitMon(s.tx,s.dmg,s.col);if(s.splash)for(const o of S.mons)if(o!==s.tx&&!o.dead&&Math.hypot(o.x-tx,o.y-s.tx.y)<s.splash*K())hitMon(o,s.dmg*.5,s.col);}}
    else{s.x+=dx/d*mv;s.y+=dy/d*mv;const f=Math.max(0,Math.min(1,(s.x-s.x0)/Math.max(1,tx-s.x0)));s.gy=s.gy0+(s.tx.y-s.gy0)*f;}}
  S.shots=S.shots.filter(s=>!s.hit);
  const front=S.W*POS.lion[0];
  for(const m of S.mons){if(m.kb>0){const k=Math.min(m.kb,m.kb*dt*14+dt*20);m.x+=k;m.kb-=k;}if(m.dead){m.fade-=dt*1.6;continue;}m.swing=Math.max(0,m.swing-dt);m.flash=Math.max(0,m.flash-dt);m.stun=Math.max(0,m.stun-dt);m.blind=Math.max(0,m.blind-dt);m.cd=Math.max(0,m.cd-dt);
    if(m.stun>0){m.moving=false;continue;}
    const liveP=alive(S.party);if(!liveP.length)continue;
    const lion=liveP.find(p=>p.id==='lion'),tg=lion||liveP.reduce((a,b)=>Math.abs(b.x-m.x)<Math.abs(a.x-m.x)?b:a);
    const stopX=Math.max(tg.x,front)+S.H*.06+m.range*.6*K();
    if(m.x>stopX&&!m.act){m.x-=m.speed*dt*K();m.moving=true;m.walk=(m.walk||0)+dt;continue;}m.moving=false;
    if(m.cd<=0){m.cd=m.rate;m.swing=.2;m.act={t:0,d:.55};const blind=m.blind>0,d=m.atk*rnd(.9,1.1);S.later.push({t:.26,fn:()=>{if(m.dead||tg.dead)return;if(blind){S.fx.push({t:0,life:.6,x:m.x,y:m.y-m.h*1.2,txt:'빗나감',col:'#fff3b0'});}else hitParty(tg,d);}});}}
  S.mons=S.mons.filter(m=>!m.dead||m.fade>0);
  for(const f of S.fx){f.t+=dt;if(f.t>0&&f.spk){f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=520*dt;}else if(f.t>0&&f.gem){f.x+=f.vx*dt*(1-f.t/f.life);}}S.fx=S.fx.filter(f=>f.t<f.life);
  if(!alive(S.party).length){finish(false);return;}
  if(!S.mons.some(m=>!m.dead)){if(S.wave>=S.st.waves.length-1){if(S.wave>=0){finish(true);return;}}else{S.waveT-=dt;if(S.waveT<=0){S.waveT=AC.waveGap;spawnWave();}}}
}

/* ── 스킬 · 합동기 · 포션 ── */
function useSkill(id){if(!S.on||S.paused||S.done)return;const p=S.party.find(o=>o.id===id),K=AC.skills[id];if(!p||p.dead||p.skillCd>0)return;
  const live=S.mons.filter(m=>!m.dead);
  if(id==='bran'){if(S.mp<K.mp){hint('마나가 모자라요 · 마나 포션을 써 보세요',1400);return;}if(!live.length){hint('지금은 적이 없어요',900);return;}
    S.mp-=K.mp;const c=nearestMon(p.x);for(const m of live)if(Math.hypot(m.x-c.x,m.y-c.y)<K.radius*S.W/900)hitMon(m,K.dmg*p.atk/AC.party.bran.atk,'#9fe8ff');S.fx.push({t:0,life:.7,x:c.x,y:c.y,ring:K.radius*S.W/900,col:'#7fe3ff'});spark(c.x,c.y-c.h*.4,'#9fe8ff',10,true);shake(5);}
  else if(id==='lion'){p.defUp=K.defSec;for(const m of live)if(m.x-p.x<K.reach*S.W/900){m.stun=K.stun;hitMon(m,K.dmg*p.atk/AC.party.lion.atk,'#e8d6b0');}S.fx.push({t:0,life:.6,x:p.x+K.reach*.6*S.W/900,y:p.y,ring:K.reach*.5*S.W/900,col:'#d8b98a'});spark(p.x+p.h*.4,p.y,'#e8d6b0',9,true);shake(6);}
  else if(id==='adel'){for(const m of live)if(m.x-p.x<K.reach*S.W/900)m.blind=K.blind;for(let k=0;k<K.hits;k++)p.hits.push({t:K.hitGap,dmg:p.atk*K.hitMul});S.fx.push({t:0,life:.5,x:p.x+60*S.W/900,y:p.y,ring:80*S.W/900,col:'#fff6c8'});S.fx.push({t:0,life:.35,flashAll:'rgba(255,250,220,.28)'});}
  else if(id==='sena'){for(const q of S.party)if(!q.dead){q.hp=Math.min(q.maxHp,q.hp+q.maxHp*K.heal);q.shield=K.shield;S.fx.push({t:0,life:.8,x:q.x,y:q.y-q.h*1.05,txt:'+'+Math.round(q.maxHp*K.heal),col:'#a8ffb8'});}}
  p.skillCd=K.cd;S.joint=Math.min(AC.skills.joint.need,S.joint+1);p.act={k:'skill',t:0,d:1};ultGain(p,'skill');
  {const tg=nearestMon(p.x);if(id==='lion'&&tg)S.fx.push({t:.1,life:.9,draw:fxRocks,x:tg.x,y:tg.y,n:5,sz:S.H*.1});if(id==='bran'&&tg)S.fx.push({t:.15,life:1,draw:fxCrystals,x:tg.x,y:tg.y,n:5,sz:S.H*.12});
   if(id==='adel'&&tg)S.fx.push({t:.2,life:.6,draw:fxBurst,x:tg.x,y:tg.y-tg.h*.6,r:S.H*.18,c1:'rgba(255,250,220,A)'});if(id==='sena')S.fx.push({t:.1,life:1,draw:fxStarsUp,x:p.x,y:p.y,h:p.h});}
  renderUi();}
function useJoint(){if(!S.on||S.paused||S.done||S.joint<AC.skills.joint.need)return;const live=S.mons.filter(m=>!m.dead);if(!live.length){hint('지금은 적이 없어요',900);return;}
  S.joint=0;for(let k=0;k<22;k++){const m=k%3<2?live[k%live.length]:null;S.fx.push({t:-k*.028,life:.9,star:true,x:m?m.x+rnd(-.05,.05)*S.W:rnd(S.W*.42,S.W*.98),y:0,ty:m?m.y+rnd(-.03,.03)*S.H:S.H*rnd(.56,.88)});} /* 셋 중 둘은 몬스터 자리에 */ /* 유성우 = 이 전투의 큰 순간: 왼쪽 위에서 비스듬히 꼬리를 끌고 떨어져 원근 땅에 납작한 충격 고리 + 화면 흔들림 */
  setTimeout(()=>{if(!S.on)return;for(const m of S.mons)if(!m.dead)hitMon(m,AC.skills.joint.dmg,'#ffd84a',34);shake(12);},520);hint(AC.skills.joint.name+'!',1000);renderUi();}
function potionIdx(kind){const r=rpg(),a=r.potion[kind];for(let k=0;k<a.length;k++)if(a[k]>0)return k;return -1;}
function potionN(kind){return rpg().potion[kind].reduce((a,b)=>a+b,0);}
function armPotion(kind){if(!S.on||S.paused||S.done)return;if(potionIdx(kind)<0){hint('체력 포션이 없어요 · 아다마스 상점에서 살 수 있어요',1600);return;}S.armed=S.armed?null:kind;renderUi();if(S.armed)hint('회복할 캐릭터를 누르세요 · 포션을 다시 누르면 취소',60000);else hint('포션 취소',700);}
function usePotion(kind,target){if(!S.on||S.paused||S.done)return;const k=potionIdx(kind);if(k<0){hint(kind==='red'?'체력 포션이 없어요 · 아다마스 상점에서 살 수 있어요':'마나 포션이 없어요 · 아다마스 상점에서 살 수 있어요',1600);return;}
  const r=rpg();
  if(kind==='red'){if(!target||target.dead){return;}target.hp=Math.min(target.maxHp,target.hp+target.maxHp*IT.potion.red[k]);S.fx.push({t:0,life:.8,x:target.x,y:target.y-target.h*1.05,txt:'+'+Math.round(target.maxHp*IT.potion.red[k]),col:'#a8ffb8'});S.armed=null;hint('회복했어요',700);}
  else{if(S.mp>=AC.mp.max){hint('마나가 가득해요',900);return;}S.mp=Math.min(AC.mp.max,S.mp+IT.potion.blue[k]);}
  r.potion[kind][k]--;saveEco();renderUi();}

/* ── 조각 리그 2(사용자 2026-11-26 "넣고 바로 배포해"): design/monster-anim 시험 화면의 동작을 전투로 옮김 ──
   캐릭터·몬스터 몸 그림에서 팔·다리·무기 팔을 네모 영역으로 떼어 내(떼어 낸 조각은 가장 큰 덩어리만, 부스러기는 몸으로 되돌림) 기준점에서 돌린다.
   자세는 행동(act: atk 기본 공격 · skill 스킬 · ult 궁극기) 안의 진행 u(0~1)로 정한다. 그림이 다 오기 전엔 예전 그리기 그대로 */
const R2=d=>d*Math.PI/180,ez=t=>1-Math.pow(1-t,3),sg=(u,a,b)=>Math.max(0,Math.min(1,(u-a)/(b-a)));
const CR={ /* 캐릭터(몸 그림 좌표, 오른쪽 = 몬스터 쪽). vh = 맨 위(두건·두건 끈)부터 발까지 그림 높이 */
  lion:{vh:362,files:['body','bandana','hammer'],foot:[108,314],neck:[100,96],bandana:[50,-50,.98],
    cut:{armL:{r:[[0,100,70,215]],piv:[70,114]},armR:{r:[[142,100,214,215]],piv:[142,114]},legL:{r:[[40,250,108,316]],piv:[88,252]},legR:{r:[[108,250,175,316]],piv:[130,252]}},
    hammer:{crop:[154,118],grip:[92,84],hand:[198,192],rot:-10},rest:{armR:-55,armL:8}},
  adel:{vh:310,files:['body','arm-left','arm-right-gem'],foot:[104,306],
    cut:{armL:{r:[[0,100,64,200]],piv:[66,112]},armR:{r:[[146,100,205,200]],piv:[146,112]},legL:{r:[[50,246,104,310]],piv:[84,248]},legR:{r:[[104,246,165,310]],piv:[124,248]}},
    arms:{L:{img:'arm-left',at:[70,110],piv:[22,8]},R:{img:'arm-right-gem',at:[142,110],piv:[20,8],gem:[24,88]}},rest:{armR:-6,armL:6}},
  bran:{vh:298,files:['body','hood','head','arm','staff','glove','sleeve'],foot:[58,210],neck:[56,6],
    cut:{legL:{r:[[0,166,58,212]],piv:[40,168]},legR:{r:[[58,166,112,212]],piv:[80,168]}},rest:{armR:0,armL:0}},
  sena:{vh:318,files:['body','telescope'],foot:[100,316],
    cut:{armR:{r:[[150,112,212,205]],piv:[150,122]},legL:{r:[[60,244,100,318]],piv:[82,246]},legR:{r:[[100,244,145,318]],piv:[116,246]}},
    scope:{at:[202,184],piv:[14,40],rot:-14,s:.9},rest:{armR:0,armL:0}}};
const MR={ /* 몬스터(몸 그림 좌표). flip = 그림이 오른쪽을 봐서 뒤집음(파티 쪽 = 왼쪽). sz = 전투 키 배수 */
  goblin:{vh:240,sz:1,files:['body','arm','head','hood','knife','leg-left','leg-right'],foot:[158,182]},
  kobold:{vh:300,sz:1,flip:true,files:['body','arm','head','hood','dagger'],foot:[150,292]},
  hobgoblin:{vh:300,sz:1.15,flip:true,files:['body','arm','spear','head','head-b','hood'],foot:[190,254],
    cut:{cape:{r:[[0,40,89,145],[0,145,110,200]],piv:[60,52],off:[122,-30]},legF:{r:[[100,168,180,255]],piv:[138,170]},legB:{r:[[180,168,271,255]],piv:[226,170]}}},
  orc:{vh:345,sz:1.3,files:['body','head','axe'],foot:[160,345],cut:{arm:{r:[[0,125,96,258],[0,258,78,347]],piv:[74,138]},legF:{r:[[84,258,150,347]],piv:[115,262]},legB:{r:[[150,258,300,347]],piv:[190,262]}}},
  ogre:{vh:332,sz:1.45,files:['body','club'],foot:[140,330],cut:{arm:{r:[[0,0,80,130]],piv:[84,96]},legF:{r:[[0,255,135,332]],piv:[96,258]},legB:{r:[[135,255,287,332]],piv:[186,258]}}}};
const crImg=(id,f)=>img['c2_'+id+'_'+f],mrImg=(k,f)=>img['m2_'+k+'_'+f];
function rigLoad(){ORDER.forEach(id=>{CR[id].files.forEach(f=>loadImg('c2_'+id+'_'+f,storyCh(id,f)));loadImg('cut_'+id,storyCh(id,(id==='lion'||id==='adel')?'battle':'full'));});
  for(const k in MR)MR[k].files.forEach(f=>loadImg('m2_'+k+'_'+f,storyMonPath(k,f)));}
function rigFiles(i){const out=[];ORDER.forEach(id=>{CR[id].files.forEach(f=>out.push(storyCh(id,f)));out.push(storyCh(id,(id==='lion'||id==='adel')?'battle':'full'));});
  const st=AC&&AC.stages[i];(st?[...new Set(st.waves.flat())]:[]).forEach(k=>{if(MR[k])MR[k].files.forEach(f=>out.push(storyMonPath(k,f)));});return out;}
const mkCv=(w,h)=>{const v=document.createElement('canvas');v.width=w;v.height=h;return v;};
function keepBig(v,bx){const x=v.getContext('2d'),W=v.width,H=v.height,d=x.getImageData(0,0,W,H),a=d.data,lab=new Int32Array(W*H).fill(-1),sz=[];
  for(let i=0;i<W*H;i++){if(a[i*4+3]<30||lab[i]>=0)continue;const id=sz.length;let n=0;const q=[i];lab[i]=id;while(q.length){const j=q.pop();n++;const px=j%W,py=(j/W)|0;
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=px+dx,ny=py+dy;if(nx<0||ny<0||nx>=W||ny>=H)continue;const k=ny*W+nx;if(lab[k]<0&&a[k*4+3]>=30){lab[k]=id;q.push(k);}}}sz.push(n);}
  if(sz.length<2)return;const big=sz.indexOf(Math.max(...sz)),rest=x.createImageData(W,H),r=rest.data;for(let i=0;i<W*H;i++){if(a[i*4+3]>0&&lab[i]!==big){r.set(a.subarray(i*4,i*4+4),i*4);a[i*4+3]=0;}}
  x.putImageData(d,0,0);const t=mkCv(W,H);t.getContext('2d').putImageData(rest,0,0);bx.drawImage(t,0,0);}
/* 몸 그림을 조각으로 나눔(한 번만): body = 남은 몸, pc[이름] = 떼어 낸 조각(몸 그림과 같은 크기) */
function cutBody(b,cut){const W=b.naturalWidth,H=b.naturalHeight,body=mkCv(W,H),bx=body.getContext('2d'),pc={};bx.drawImage(b,0,0);
  for(const k in cut){const d=cut[k],v=mkCv(W,H),x=v.getContext('2d'),ov=/^leg/.test(k)?10:0;x.save();x.beginPath();d.r.forEach(r=>x.rect(r[0],r[1]-ov,r[2]-r[0],r[3]-r[1]+ov));x.clip();x.drawImage(b,0,0);x.restore();pc[k]=v;
    d.r.forEach(r=>bx.clearRect(r[0],r[1],r[2]-r[0],r[3]-r[1]));if(!/^leg/.test(k))keepBig(v,bx);}
  return {body,pc};}
const CRC={},MRC={};
function crReady(id){if(CRC[id])return CRC[id];const D=CR[id];if(!D.files.every(f=>ok(crImg(id,f))))return null;
  try{const o=cutBody(crImg(id,'body'),D.cut);if(D.hammer){const h=mkCv(D.hammer.crop[0],D.hammer.crop[1]);h.getContext('2d').drawImage(crImg(id,'hammer'),0,0);o.ham=h;}return CRC[id]=o;}catch(e){return CRC[id]=false;}}
function mrReady(k){if(k in MRC)return MRC[k];const D=MR[k];if(!D)return MRC[k]=false;if(!D.files.every(f=>ok(mrImg(k,f))))return null;
  try{const b=mrImg(k,'body'),W=b.naturalWidth,H=b.naturalHeight;let o;
    if(k==='kobold'){const v=mkCv(W,H),x=v.getContext('2d');x.drawImage(b,0,0);x.clearRect(196,124,53,74);o={body:v};}
    else if(k==='goblin'){const a=mkCv(W,H),s=mkCv(W,H);let x=a.getContext('2d');x.drawImage(b,0,0);x.clearRect(0,0,117,117);x.clearRect(0,117,W,H);x=s.getContext('2d');x.drawImage(b,0,0);x.clearRect(117,0,W,H);x.clearRect(0,117,W,H);o={body:a,sword:s};}
    else o=cutBody(b,D.cut);
    return MRC[k]=o;}catch(e){return MRC[k]=false;}}
function rot2(c,piv,a,fn){c.save();c.translate(piv[0],piv[1]);c.rotate(R2(a||0));c.translate(-piv[0],-piv[1]);fn();c.restore();}
function glowDot(c,x,y,r,c1){const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.35,c1);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();}
/* 캐릭터 자세: 행동 안의 u로 */
function charPose(id,act,t){const st={},br=Math.sin(t*3.1+id.length);st.sy=br*.01;st.sx=-br*.005;st.head=Math.sin(t*1.6+id.length)*2.5;st.armL=Math.sin(t*2.1)*4;st.armR=Math.sin(t*2.3+1)*3;
  if(!act)return st;const u=Math.min(1,act.t/act.d),k=act.k;let p;
  if(id==='lion'){
    if(k==='atk'){if(u<.35){p=ez(u/.35);st.armR=-70*p;st.wpn=-20*p;st.lean=-5*p;}else if(u<.5){p=ez(sg(u,.35,.5));st.armR=-70+150*p;st.wpn=-20+40*p;st.lean=-5+14*p;st.dx=.06*p;st.legL=12*p;}else{p=ez(sg(u,.5,1));st.armR=80-80*p;st.wpn=20-20*p;st.lean=9-9*p;st.dx=.06*(1-p);st.legL=12-12*p;}}
    if(k==='skill'){if(u<.35){p=ez(u/.35);st.armR=-110*p;st.wpn=-30*p;st.air=.08*Math.sin(p*Math.PI*.5);st.lean=-6*p;}else if(u<.47){p=ez(sg(u,.35,.47));st.armR=-110+190*p;st.wpn=-30+60*p;st.air=.08*(1-p);st.lean=-6+16*p;st.sy=-.05*p;}else{p=ez(sg(u,.47,1));st.armR=80-80*p;st.wpn=30-30*p;st.lean=10-10*p;}}
    if(k==='ult'){if(u<.3){p=ez(u/.3);st.armR=-150*p;st.wpn=-40*p;st.air=.35*Math.sin(p*Math.PI*.5);st.lean=-8*p;st.big=1+.6*p;st.dx=.15*p;}else if(u<.42){p=ez(sg(u,.3,.42));st.armR=-150+240*p;st.wpn=-40+70*p;st.air=.35*(1-p);st.lean=-8+20*p;st.big=1.6;st.dx=.15;st.sy=-.06*p;}else{p=ez(sg(u,.42,1));st.armR=90-90*p;st.wpn=30-30*p;st.lean=12-12*p;st.big=1.6-.6*p;st.dx=.15*(1-p);}}}
  if(id==='adel'){
    if(k==='atk'){const j=Math.max(0,Math.sin(sg(u,.15,.85)*Math.PI*2));st.armR=-6-80*j;st.lean=6*j;st.dx=.05*j;st.legL=10*j;st.gemGlow=j*.6;}
    if(k==='skill'){if(u<.4){p=ez(u/.4);st.armR=-6-165*p;st.gemGlow=p;st.lean=-4*p;}else if(u<.7){st.armR=-171;st.gemGlow=1+Math.sin(sg(u,.4,.7)*Math.PI)*.8;}else{p=ez(sg(u,.7,1));st.armR=-171+165*p;st.gemGlow=1-p;}}
    if(k==='ult'){if(u<.25){p=ez(u/.25);st.armR=-6-80*p;st.gemGlow=1.4*p;st.lean=-5*p;}else if(u<.8){st.armR=-86+Math.sin(t*40)*2;st.gemGlow=1.5;st.lean=-5;}else{p=ez(sg(u,.8,1));st.armR=-86+80*p;st.gemGlow=1.5*(1-p);st.lean=-5+5*p;}}}
  if(id==='bran'){
    if(k==='atk'){if(u<.4){p=ez(u/.4);st.armR=6*p;st.wpn=-14*p;st.orb=p;}else if(u<.55){p=ez(sg(u,.4,.55));st.armR=6+8*p;st.wpn=-14+44*p;st.orb=1;}else{p=ez(sg(u,.55,1));st.armR=14-14*p;st.wpn=30-30*p;st.orb=1-p;}}
    if(k==='skill'){if(u<.4){p=ez(u/.4);st.armR=-8*p;st.wpn=-6*p;st.orb=p*1.3;st.air=.04*p;}else if(u<.55){p=ez(sg(u,.4,.55));st.armR=-8+20*p;st.wpn=-6+46*p;st.orb=1.3;st.air=.04;}else{p=ez(sg(u,.55,1));st.armR=12-12*p;st.orb=1.3*(1-p);st.air=.04*(1-p);st.wpn=40-40*p;}}
    if(k==='ult'){if(u<.3){p=ez(u/.3);st.armR=-6*p;st.wpn=20*p;st.orb=2*p;st.air=.06*p;st.glow=p;}else if(u<.55){st.armR=-6;st.wpn=20;st.orb=2.2;st.air=.06;st.glow=1;}else{p=ez(sg(u,.55,1));st.armR=-6+6*p;st.wpn=20-20*p;st.orb=2.2*(1-p);st.air=.06*(1-p);st.glow=1-p;}st.glowC='#7fe3ff';}}
  if(id==='sena'){
    if(k==='atk'){if(u<.3){p=ez(u/.3);st.armR=-38*p;st.wpn=16*p;}else if(u<.45){st.armR=-38;st.wpn=16-Math.sin(sg(u,.3,.45)*Math.PI)*10;}else{p=ez(sg(u,.45,1));st.armR=-38+38*p;st.wpn=16-16*p;}}
    if(k==='skill'){if(u<.35){p=ez(u/.35);st.armR=-140*p;st.wpn=-60*p;st.glow=p;}else if(u<.75){st.armR=-140;st.wpn=-60;st.glow=1;}else{p=ez(sg(u,.75,1));st.armR=-140+140*p;st.wpn=-60+60*p;st.glow=1-p;}st.glowC='#bfffd0';}
    if(k==='ult'){if(u<.3){p=ez(u/.3);st.armR=-150*p;st.wpn=-70*p;st.glow=p;}else if(u<.8){st.armR=-150;st.wpn=-70;st.glow=1;}else{p=ez(sg(u,.8,1));st.armR=-150+150*p;st.wpn=-70+70*p;st.glow=1-p;}st.glowC='#ffe38a';}}
  return st;}
/* 캐릭터 그리기(발 = p.x, p.y). 없으면 false → 예전 그리기 */
function drawChar2(c,p,t){const id=p.id,o=crReady(id);if(!o)return false;const D=CR[id],st=charPose(id,p.dead?null:p.act,t),sc=p.h/D.vh,[fx,fy]=D.foot,rs=D.rest,img2=(f,x,y,s)=>{const i=crImg(id,f);s=s||1;c.drawImage(i,x,y,i.naturalWidth*s,i.naturalHeight*s);};
  c.save();c.translate(p.x+(st.dx||0)*p.h,p.y-(st.air||0)*p.h);c.scale(sc*(1+(st.sx||0)),sc*(1+(st.sy||0)));
  if(p.flash>0)c.filter='brightness(1.8)';else if(st.glow)c.filter=`drop-shadow(0 0 ${(10*st.glow).toFixed(1)}px ${st.glowC||'#fff'})`;
  c.translate(-fx,-fy);
  rot2(c,D.cut.legR.piv,st.legR,()=>c.drawImage(o.pc.legR,0,0));rot2(c,D.cut.legL.piv,st.legL,()=>c.drawImage(o.pc.legL,0,0));
  const hip=[(D.cut.legL.piv[0]+D.cut.legR.piv[0])/2,D.cut.legL.piv[1]];
  rot2(c,hip,st.lean,()=>{
    if(id==='lion'){rot2(c,D.cut.armL.piv,rs.armL+(st.armL||0),()=>c.drawImage(o.pc.armL,0,0));c.drawImage(o.body,0,0);rot2(c,D.neck,st.head,()=>{const b=D.bandana;img2('bandana',b[0],b[1],b[2]);});
      rot2(c,D.cut.armR.piv,rs.armR+(st.armR||0),()=>{c.drawImage(o.pc.armR,0,0);const hm=D.hammer,bg=st.big||1;c.save();c.translate(hm.hand[0],hm.hand[1]);c.rotate(R2(hm.rot+(st.wpn||0)));c.scale(bg,bg);c.translate(-hm.grip[0],-hm.grip[1]);c.drawImage(o.ham,0,0);c.restore();});}
    if(id==='adel'){const A=D.arms;rot2(c,A.L.at,rs.armL+(st.armL||0),()=>img2(A.L.img,A.L.at[0]-A.L.piv[0],A.L.at[1]-A.L.piv[1]));c.drawImage(o.body,0,0);
      rot2(c,A.R.at,rs.armR+(st.armR||0),()=>{img2(A.R.img,A.R.at[0]-A.R.piv[0],A.R.at[1]-A.R.piv[1]);if(st.gemGlow)glowDot(c,A.R.at[0]-A.R.piv[0]+A.R.gem[0],A.R.at[1]-A.R.piv[1]+A.R.gem[1],40*st.gemGlow,'rgba(220,170,255,.7)');});}
    if(id==='bran'){img2('arm',-34,30);rot2(c,D.neck,(st.head||0)*.6,()=>img2('hood',8,-86));c.drawImage(o.body,0,0);rot2(c,D.neck,st.head,()=>img2('head',16,-78));
      rot2(c,[90,26],st.armR||0,()=>{img2('sleeve',86,26);c.save();c.translate(127,80);c.rotate(R2(st.wpn||0));c.translate(-31,-140);img2('staff',0,0);if(st.orb)glowDot(c,31,18,30*st.orb,'rgba(120,230,255,.75)');c.restore();img2('glove',104,72);});}
    if(id==='sena'){c.drawImage(o.body,0,0);rot2(c,D.cut.armR.piv,rs.armR+(st.armR||0),()=>{c.drawImage(o.pc.armR,0,0);const S2=D.scope;c.save();c.translate(S2.at[0],S2.at[1]);c.rotate(R2(S2.rot+(st.wpn||0)));c.scale(S2.s,S2.s);c.translate(-S2.piv[0],-S2.piv[1]);img2('telescope',0,0);c.restore();});}
  });
  c.restore();return true;}
/* 몬스터 자세: 걷기(m.moving) · 공격(m.act) */
function monPose(k,m,t){const st={},br=Math.sin(t*3+m.x*.01);st.sy=br*.01;st.sx=-br*.005;st.head=Math.sin(t*1.6+m.x*.02)*3;st.arm=Math.sin(t*2.1)*4;st.sword=Math.sin(t*2.1)*4;st.cape=Math.sin(t*2.6)*4;
  if(m.moving&&!m.act){const w=Math.sin((m.walk||0)*Math.PI*3.2);
    if(k==='kobold'){st.air=Math.abs(w)*.07;st.lean=-7;st.arm=-12+w*10;}
    else if(k==='goblin'){st.legF=w*24;st.legB=-w*24;st.air=Math.abs(Math.cos((m.walk||0)*Math.PI*3.2))*.025;st.lean=-4;st.arm=-w*18;st.sword=8+w*6;}
    else{st.legF=w*16;st.legB=-w*16;st.air=Math.abs(Math.cos((m.walk||0)*Math.PI*3.2))*.02;st.lean=-3;st.arm=k==='hobgoblin'?-w*6:w*8;st.spearA=w*3;st.cape=w*6;}}
  if(m.act){const u=Math.min(1,m.act.t/m.act.d);let p;
    if(k==='kobold'){if(u<.35){p=ez(u/.35);st.arm=35*p;st.lean=6*p;st.dx=.05*p;st.head=-6*p;}else if(u<.55){p=ez(sg(u,.35,.55));st.arm=35-100*p;st.dag=-75*p;st.lean=6-18*p;st.dx=.05-.22*p;st.sx=.06*p;}else{p=ez(sg(u,.55,1));st.arm=-65+65*p;st.dag=-75+75*p;st.lean=-12+12*p;st.dx=-.17+.17*p;}}
    if(k==='goblin'){if(u<.38){p=ez(u/.38);st.sword=58*p;st.lean=5*p;st.legF=-10*p;st.legB=8*p;st.head=-6*p;}else if(u<.56){p=ez(sg(u,.38,.56));st.sword=58-118*p;st.lean=5-15*p;st.dx=-.2*p;st.legF=-10+30*p;st.legB=8-22*p;st.sx=.05*p;}else{p=ez(sg(u,.56,1));st.sword=-60+60*p;st.lean=-10+10*p;st.dx=-.2+.2*p;st.legF=20-20*p;st.legB=-14+14*p;}}
    if(k==='hobgoblin'){st.angry=1;if(u<.35){p=ez(u/.35);st.arm=12*p;st.spearA=-88*p;st.lean=6*p;st.legB=10*p;}else if(u<.5){p=ez(sg(u,.35,.5));st.arm=12-52*p;st.spearA=-88-2*p;st.lean=6-16*p;st.legF=16*p;st.legB=10-20*p;st.dx=-.2*p;st.cape=-10*p;}else{p=ez(sg(u,.5,1));st.arm=-40+40*p;st.spearA=-90+90*p;st.lean=-10+10*p;st.legF=16-16*p;st.legB=-10+10*p;st.dx=-.2*(1-p);}}
    if(k==='orc'){if(u<.4){p=ez(u/.4);st.arm=-170*p;st.lean=8*p;st.head=-6*p;st.legB=10*p;}else if(u<.55){p=ez(sg(u,.4,.55));st.arm=-170+215*p;st.lean=8-20*p;st.dx=-.14*p;st.legF=16*p;st.legB=10-22*p;st.sy=-.04*p;st.sx=.05*p;}else{p=ez(sg(u,.55,1));st.arm=45-45*p;st.lean=-12+12*p;st.dx=-.14*(1-p);st.legF=16-16*p;st.legB=-12+12*p;}}
    if(k==='ogre'){if(u<.42){p=ez(u/.42);st.arm=28*p;st.club=55*p;st.lean=10*p;st.head=6*p;st.legB=8*p;}else if(u<.56){p=ez(sg(u,.42,.56));st.arm=28-98*p;st.club=55-135*p;st.lean=10-22*p;st.dx=-.1*p;st.legF=14*p;st.sy=-.05*p;st.sx=.06*p;}else{p=ez(sg(u,.56,1));st.arm=-70+70*p;st.club=-80+80*p;st.lean=-12+12*p;st.dx=-.1*(1-p);st.legF=14-14*p;}}}
  if(m.flash>0)st.angry=1;return st;}
function drawMon2(c,m,t){const k=m.k,o=mrReady(k);if(!o)return false;const D=MR[k],st=monPose(k,m,t),H=m.h,sc=H/D.vh,[fx,fy]=D.foot,dir=D.flip?-1:1,I=f=>mrImg(k,f),bodyB=mrImg(k,'body'),bw=bodyB.naturalWidth;
  const f=m.dead?Math.min(1,(1-m.fade)*1.8):0,fall=85*ez(f);
  c.save();c.globalAlpha=m.dead?Math.max(0,m.fade):1;shadow(c,m.x+(st.dx||0)*H+f*H*.3,m.y,H*(.62+f*.4));
  c.translate(m.x+(st.dx||0)*H+(m.kb?0:0),m.y-(st.air||0)*H-f*H*.18);c.rotate(R2(fall));if(m.stun>0)c.rotate(Math.sin(t*20)*.04);c.scale(dir*sc*(1+(st.sx||0)),sc*(1+(st.sy||0)));
  if(m.flash>0)c.filter='brightness(1.9)';c.translate(-fx,-fy);
  const dr=(im,x,y,s)=>{s=s||1;c.drawImage(im,x,y,im.naturalWidth*s,im.naturalHeight*s);};
  if(k==='kobold'){rot2(c,[160,92],(st.head||0)*.6,()=>{const h=I('hood'),s=1.42;dr(h,150-h.naturalWidth*s/2,40-h.naturalHeight*s/2,s);});c.drawImage(o.body,0,0);
    rot2(c,[160,92],st.head,()=>{const h=I('head'),s=1.28;dr(h,163-h.naturalWidth*s/2,48-h.naturalHeight*s/2,s);});
    c.save();c.translate(201,128);c.rotate(R2(19+(st.arm||0)));c.scale(.82,.82);c.translate(-7,-11);c.save();c.translate(60,50);c.rotate(R2(70+(st.dag||0)));c.scale(.9,.9);c.translate(-14,-70);c.drawImage(I('dagger'),0,0);c.restore();c.drawImage(I('arm'),0,0);c.restore();}
  else if(k==='goblin'){const part=(im,at,piv,r,s,fl)=>{c.save();c.translate(at[0],at[1]);c.rotate(R2(r||0));c.scale(fl?-s:s,s);c.translate(-piv[0],-piv[1]);c.drawImage(im,0,0);c.restore();};
    part(I('leg-right'),[180,92],[24,5],st.legB||0,.86);part(I('leg-left'),[136,92],[28,5],st.legF||0,.86);
    rot2(c,[158,96],st.lean,()=>{c.save();c.translate(184,24);c.rotate(R2(-8+(st.arm||0)));c.scale(.78,.78);c.translate(-12,-10);c.drawImage(I('arm'),0,0);c.restore();
      rot2(c,[154,8],(st.head||0)*.6,()=>{const h=I('hood');c.save();c.translate(154,-30);c.scale(-1.15,1.15);c.drawImage(h,-h.naturalWidth/2,-h.naturalHeight/2);c.restore();});
      c.drawImage(o.body,0,0);rot2(c,[154,8],st.head,()=>{c.save();c.translate(154,8);c.scale(-.98,.98);c.drawImage(I('head'),-72,-66);c.restore();});
      rot2(c,[119,40],st.sword,()=>c.drawImage(o.sword,0,0));});}
  else{const C=D.cut;rot2(c,C.legB.piv,st.legB,()=>c.drawImage(o.pc.legB,0,0));rot2(c,C.legF.piv,st.legF,()=>c.drawImage(o.pc.legF,0,0));
    const hip=[(C.legF.piv[0]+C.legB.piv[0])/2,C.legF.piv[1]];
    rot2(c,hip,st.lean,()=>{
      if(k==='hobgoblin'){c.save();c.translate(C.cape.off[0],C.cape.off[1]);rot2(c,C.cape.piv,st.cape,()=>c.drawImage(o.pc.cape,0,0));c.restore();
        rot2(c,[160,16],(st.head||0)*.6,()=>{const h=I('hood'),s=1.2;dr(h,160-h.naturalWidth*s/2,-14-h.naturalHeight*s/2,s);});c.drawImage(o.body,0,0);
        const hi=st.angry?I('head-b'):I('head'),s=1.02;rot2(c,[160,16],st.head,()=>dr(hi,160-hi.naturalWidth*s/2,16-(hi.naturalHeight-4)*s,s));
        const a=st.arm||0;c.save();c.translate(204,36);c.rotate(R2(a));c.scale(.95,.95);c.translate(-32,-12);c.save();c.translate(42,118);c.rotate(R2((st.spearA||0)-a));c.scale(.82/.95,.82/.95);c.translate(-17,-175);c.drawImage(I('spear'),0,0);c.restore();c.drawImage(I('arm'),0,0);c.restore();}
      else if(k==='orc'){c.drawImage(o.body,0,0);const h=I('head'),s=1.02;rot2(c,[172,92],st.head,()=>dr(h,172-35*s,50-46*s,s));rot2(c,C.arm.piv,st.arm,()=>c.drawImage(o.pc.arm,0,0));}
      else{c.drawImage(o.body,0,0);rot2(c,C.arm.piv,st.arm,()=>{c.save();c.translate(44,34);c.rotate(R2(150+(st.club||0)));c.scale(.92,.92);c.translate(-14,-22);c.drawImage(I('club'),0,0);c.restore();c.drawImage(o.pc.arm,0,0);});}});}
  c.restore();
  if(!m.dead){drawBar(c,m.x,m.y-m.h-10,Math.max(40,m.h*.5),m.hp/m.maxHp,'#ff6a6a');
    if(m.stun>0){c.fillStyle='#ffe58a';for(let q=0;q<3;q++){const a=t*4+q*2.1;c.beginPath();c.arc(m.x+Math.cos(a)*14,m.y-m.h-20+Math.sin(a)*4,3.2,0,Math.PI*2);c.fill();}}
    if(m.blind>0){const bx=m.x,by=m.y-m.h-22,r=7;c.fillStyle='rgba(255,250,210,.95)';c.beginPath();for(let q=0;q<8;q++){const a=q*Math.PI/4,rr=q%2?r*.35:r;c.lineTo(bx+Math.cos(a)*rr,by+Math.sin(a)*rr);}c.closePath();c.fill();}}
  return true;}
/* 스킬·궁극기 효과(땅 위 그림) — fx.draw(c,f,q) */
function fxRocks(c,f,q){const p=q,n=f.n||5,sz=f.sz;c.save();c.globalAlpha=p>.75?1-(p-.75)*4:1;for(let k=0;k<n;k++){const ox=(k-(n-1)/2)*sz*.55,h=sz*(.7+((k*37)%5)*.12)*Math.sin(Math.min(1,p*2.2)*Math.PI*.5);
  c.fillStyle=k%2?'#8a7a66':'#a8977f';c.strokeStyle='#4a3e30';c.lineWidth=2;c.beginPath();c.moveTo(f.x+ox-sz*.22,f.y);c.lineTo(f.x+ox+sz*.05,f.y-h);c.lineTo(f.x+ox+sz*.24,f.y);c.closePath();c.fill();c.stroke();}c.restore();}
function fxCrystals(c,f,q){const n=f.n||5,sz=f.sz;c.save();c.globalAlpha=q>.8?1-(q-.8)*5:1;for(let k=0;k<n;k++){const ox=(k-(n-1)/2)*sz*.45,h=sz*(.8+((k*53)%4)*.15)*ez(Math.min(1,q*2.5));
  c.save();c.translate(f.x+ox,f.y);c.rotate((k-(n-1)/2)*.18);const g=c.createLinearGradient(0,-h,0,0);g.addColorStop(0,'#e8fbff');g.addColorStop(.5,'#5fd0ff');g.addColorStop(1,'#1a6fc8');c.fillStyle=g;c.strokeStyle='#fff';c.lineWidth=1.5;
  c.beginPath();c.moveTo(-sz*.12,0);c.lineTo(-sz*.1,-h*.75);c.lineTo(0,-h);c.lineTo(sz*.1,-h*.75);c.lineTo(sz*.12,0);c.closePath();c.fill();c.stroke();c.restore();}c.restore();}
function fxBurst(c,f,q){const rr=f.r*ez(q);c.save();const g=c.createRadialGradient(f.x,f.y,0,f.x,f.y,Math.max(1,rr));g.addColorStop(0,`rgba(255,255,255,${(1-q).toFixed(2)})`);g.addColorStop(.4,f.c1.replace('A',((1-q)*.8).toFixed(2)));g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.arc(f.x,f.y,Math.max(1,rr),0,Math.PI*2);c.fill();
  c.strokeStyle=`rgba(255,255,255,${((1-q)*.9).toFixed(2)})`;c.lineWidth=3;for(let k=0;k<12;k++){const a=k/12*Math.PI*2;c.beginPath();c.moveTo(f.x+Math.cos(a)*rr*.3,f.y+Math.sin(a)*rr*.3);c.lineTo(f.x+Math.cos(a)*rr*1.1,f.y+Math.sin(a)*rr*1.1);c.stroke();}c.restore();}
function fxBeam(c,f,q){const a=q<.15?q/.15:q>.8?(1-q)/.2:1,w=f.w;c.save();c.globalAlpha=a;c.translate(f.x,f.y);const L=(S.W-f.x+40)*Math.min(1,q*4);
  ['#ff4d6d','#ffb347','#fff35c','#5dff8a','#5ccfff','#9b6bff'].forEach((col,k)=>{c.fillStyle=col;c.globalAlpha=a*.75;c.fillRect(0,-w/2+k*w/6,L,w/6+1);});c.globalAlpha=a;
  const g=c.createLinearGradient(0,-w/2,0,w/2);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.5,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,-w*.18,L,w*.36);c.restore();}
function star5(c,x,y,r,rot,col){c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=col;c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,rr=k%2?r*.45:r;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}c.closePath();c.fill();c.restore();}
function fxStarsUp(c,f,q){c.save();for(let k=0;k<14;k++){const z=(q*1.4+k*.07)%1,x=f.x+(((k*41)%9)-4)*f.h*.06,y=f.y-z*f.h*1.1;c.globalAlpha=(1-z)*(q<.85?1:(1-q)/.15);star5(c,x,y,4+(k%3)*2,z*6,k%2?'#bfffd0':'#ffe38a');}c.restore();}
/* 궁극기 컷인(화면 위, 시간은 멈춤) */
function drawCutin(c){const ct=S.cut,q=Math.min(1,ct.t/ct.d),W=S.W,H=S.H,i=img['cut_'+ct.id],col={lion:'#a8741a',adel:'#8a3fb8',bran:'#1d7a9a',sena:'#b8901a'}[ct.id];
  const a=q<.15?q/.15:q>.85?(1-q)/.15:1,sl=(q<.15?(1-ez(q/.15)):q>.85?-ez((q-.85)/.15):0)*W;
  c.save();c.globalAlpha=a*.55;c.fillStyle='#0b1020';c.fillRect(0,0,W,H);c.globalAlpha=a;c.translate(sl,0);
  c.beginPath();c.moveTo(0,H*.2);c.lineTo(W,H*.08);c.lineTo(W,H*.78);c.lineTo(0,H*.9);c.closePath();const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,col);g.addColorStop(1,'#1a1740');c.fillStyle=g;c.fill();c.clip();
  for(let k=0;k<14;k++){c.globalAlpha=a*.25;c.fillStyle='#fff';c.fillRect(((k*97+q*W*1.5)%W),H*.1+k*H*.05,W*.25,2);}c.globalAlpha=a;
  if(ok(i)){const ih=H*.95,iw=ih*i.naturalWidth/i.naturalHeight;c.drawImage(i,W*.5-iw/2+(q-.5)*W*.06,H*.48-ih/2,iw,ih);}
  c.restore();const nm=CHARS[ct.id].name.split(' ').pop()+' · '+((AC.ult[ct.id]||{}).name||'');c.save();c.globalAlpha=a;c.font=`900 ${Math.round(Math.min(34,H*.08))}px "Noto Sans KR",sans-serif`;c.textAlign='left';c.lineWidth=6;c.lineJoin='round';c.strokeStyle='#1a1030';c.fillStyle='#fff';c.strokeText(nm,W*.06,H*.84);c.fillText(nm,W*.06,H*.84);c.restore();}
/* 궁극기 */
const ultNeed=()=>(AC.ult&&AC.ult.need)||100;
function ultGain(p,kind){if(!p||p.dead)return;const g=(AC.ult&&AC.ult.gain)||{};p.ult=Math.min(ultNeed(),(p.ult||0)+(g[kind]||0));}
function useUlt(id){if(!S.on||S.paused||S.done||S.cut)return;const p=S.party.find(o=>o.id===id);if(!p||p.dead||(p.ult||0)<ultNeed())return;if(!S.mons.some(m=>!m.dead)){hint('지금은 적이 없어요',900);return;}
  p.ult=0;S.cut={id,t:0,d:1.05};renderUi();}
function ultFire(id){const p=S.party.find(o=>o.id===id);if(!p||p.dead)return;const F=(AC.ult.fx||{})[id]||{},mul=p.atk/AC.party[id].atk,K9=S.W/900;
  p.act={k:'ult',t:0,d:1.2};const imp={lion:.5,adel:.32,bran:.5,sena:.45}[id]*1.2;
  if(id==='adel')S.fx.push({t:.25,life:.9,draw:fxBeam,x:p.x+p.h*.3,y:p.y-p.h*.62,w:p.h*.24});
  if(id==='sena'){const live=S.mons.filter(m=>!m.dead);for(let k=0;k<18;k++){const m=live[k%live.length];S.fx.push({t:-.2-k*.03,life:.9,star:true,x:m?m.x+rnd(-.04,.04)*S.W:rnd(S.W*.45,S.W*.95),y:0,ty:m?m.y+rnd(-.02,.02)*S.H:S.H*rnd(.58,.86)});}}
  S.later.push({t:imp,fn:()=>{const live=S.mons.filter(m=>!m.dead);if(!live.length)return;const cx=live.reduce((a,m)=>a+m.x,0)/live.length,cy=live.reduce((a,m)=>a+m.y,0)/live.length;
    for(const m of live){hitMon(m,(F.dmg||50)*mul,id==='bran'?'#9fe8ff':'#ffd84a',30);if(F.stun)m.stun=Math.max(m.stun,F.stun);if(F.blind)m.blind=Math.max(m.blind,F.blind);}
    if(id==='lion'){S.fx.push({t:0,life:.8,x:cx,y:cy,ring:220*K9,col:'#ffd34d'});S.fx.push({t:0,life:.9,draw:fxRocks,x:cx,y:cy,n:8,sz:S.H*.12});S.fx.push({t:0,life:.6,draw:fxBurst,x:cx,y:cy-S.H*.05,r:S.H*.25,c1:'rgba(255,210,90,A)'});shake(14);}
    if(id==='bran'){for(let k=0;k<3;k++)S.fx.push({t:-k*.12,life:.7,draw:fxBurst,x:cx+(k-1)*S.W*.08,y:cy-S.H*.06,r:S.H*.24,c1:'rgba(110,220,255,A)'});S.fx.push({t:0,life:.8,x:cx,y:cy,ring:260*K9,col:'#bff3ff'});S.fx.push({t:0,life:1,draw:fxCrystals,x:cx,y:cy,n:7,sz:S.H*.13});shake(12);}
    if(id==='adel'){S.fx.push({t:0,life:.4,flashAll:'rgba(255,240,255,.25)'});shake(6);}
    if(id==='sena'){for(const q of S.party)if(!q.dead){const v=q.maxHp*(F.heal||0);q.hp=Math.min(q.maxHp,q.hp+v);S.fx.push({t:0,life:.8,x:q.x,y:q.y-q.h*1.05,txt:'+'+Math.round(v),col:'#a8ffb8'});}shake(8);}}});}

/* ── 그리기 ── */
/* 그린 하늘·원근 들판(배경 그림이 없을 때). 한 번만 구워 S.bg에 둔다. 씨앗 난수라 크기가 바뀌어도 같은 들판 */
function drawBg(c,W,H){const hz=H*HZ;let sd=7;const R=()=>((sd=(sd*16807)%2147483647)/2147483647);
  let g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#5aa6ec');g.addColorStop(.7,'#bfe0fb');g.addColorStop(1,'#f4e7cf');c.fillStyle=g;c.fillRect(0,0,W,hz+2); /* 하늘: 지평선 가까이 따뜻한 빛 안개 */
  g=c.createRadialGradient(W*.06,H*.04,0,W*.06,H*.04,H*.7);g.addColorStop(0,'rgba(255,246,214,.95)');g.addColorStop(.25,'rgba(255,240,200,.35)');g.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=g;c.fillRect(0,0,W,hz); /* 왼쪽 위 해 */
  for(const [x,y,r] of [[.24,.11,.07],[.31,.09,.05],[.63,.15,.08],[.71,.13,.05],[.9,.07,.045]]){const cx=x*W,cy=y*H,rr=r*W;g=c.createRadialGradient(cx-rr*.3,cy-rr*.4,rr*.1,cx,cy,rr*1.1);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.ellipse(cx,cy,rr*1.6,rr*.62,0,0,Math.PI*2);c.fill();}
  const ridge=(base,amp,f,ph,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(0,hz+2);for(let x=0;x<=W;x+=W/48)c.lineTo(x,base-amp*(.55+.45*Math.sin(x/W*Math.PI*f+ph))*(.7+.3*Math.sin(x/W*Math.PI*f*2.7+ph*2)));c.lineTo(W,hz+2);c.closePath();c.fill();};
  ridge(hz,H*.11,2.3,.6,'#a9c3dc');ridge(hz,H*.07,3.4,2.1,'#8fb0c4');ridge(hz,H*.04,5.2,1.3,'#7ea57c'); /* 먼 산은 푸르고 흐리게(공기 원근), 가까울수록 진하게 */
  for(let k=0;k<46;k++){const x=R()*W,h=H*(.02+R()*.03),w=h*.55;c.fillStyle=R()<.5?'#4c8448':'#3f7640';c.beginPath();c.moveTo(x-w,hz+1);c.lineTo(x,hz-h);c.lineTo(x+w,hz+1);c.closePath();c.fill();} /* 지평선 숲 */
  g=c.createLinearGradient(0,hz,0,H);g.addColorStop(0,'#b5d58a');g.addColorStop(.35,'#86bb5c');g.addColorStop(1,'#3e7a34');c.fillStyle=g;c.fillRect(0,hz,W,H-hz); /* 땅: 멀리 밝고 흐림 → 가까이 진함 */
  c.save();c.beginPath();c.rect(0,hz,W,H-hz);c.clip();
  g=c.createRadialGradient(W*.56,H*.74,H*.05,W*.56,H*.74,W*.62);g.addColorStop(0,'rgba(150,118,72,.42)');g.addColorStop(.55,'rgba(150,118,72,.2)');g.addColorStop(1,'rgba(150,118,72,0)');c.fillStyle=g;c.beginPath();c.ellipse(W*.56,H*.74,W*.62,H*.2,0,0,Math.PI*2);c.fill(); /* 싸움터 흙바닥(원근으로 납작) */
  const vx=W*.62,vy=hz-H*.03;c.strokeStyle='rgba(40,70,30,.045)';c.lineWidth=1;for(let k=-10;k<=10;k++){c.beginPath();c.moveTo(vx,vy);c.lineTo(vx+k*W*.16,H);c.stroke();} /* 소실점으로 모이는 결 */
  for(let k=1;k<9;k++){const y=hz+(H-hz)*Math.pow(k/9,1.8);c.strokeStyle=`rgba(40,70,30,${.012+.026*k/9})`;c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();} /* 가까울수록 넓어지는 띠 */
  for(let k=0;k<170;k++){const y=hz+(H-hz)*Math.pow(R(),.75),d=(y-hz)/(H-hz),x=R()*W,sz=(2+d*9)*(.6+R()*.6);c.strokeStyle=d>.6?'rgba(38,92,34,.55)':'rgba(70,120,52,.45)';c.lineWidth=Math.max(1,d*1.8);c.beginPath();c.moveTo(x-sz*.5,y);c.lineTo(x-sz*.2,y-sz);c.moveTo(x,y);c.lineTo(x+sz*.05,y-sz*1.2);c.moveTo(x+sz*.5,y);c.lineTo(x+sz*.25,y-sz*.9);c.stroke();} /* 풀잎: 깊이 따라 크기 */
  for(let k=0;k<16;k++){const y=hz+(H-hz)*(.35+R()*.65),d=(y-hz)/(H-hz),x=R()*W,r=(2+d*7)*(.6+R()*.5);c.fillStyle='rgba(30,40,30,.18)';c.beginPath();c.ellipse(x+r*.5,y+r*.25,r*1.2,r*.35,0,0,Math.PI*2);c.fill();g=c.createLinearGradient(x-r,y-r,x+r,y);g.addColorStop(0,'#d9d2c2');g.addColorStop(1,'#8d8576');c.fillStyle=g;c.beginPath();c.ellipse(x,y-r*.35,r,r*.62,0,0,Math.PI*2);c.fill();} /* 돌: 왼쪽 위가 밝고 그림자는 오른쪽 */
  c.restore();
  g=c.createLinearGradient(0,hz-H*.03,0,hz+H*.06);g.addColorStop(0,'rgba(244,231,207,0)');g.addColorStop(.45,'rgba(244,231,207,.55)');g.addColorStop(1,'rgba(244,231,207,0)');c.fillStyle=g;c.fillRect(0,hz-H*.03,W,H*.09);} /* 지평선 빛 안개 */
/* 그림자 두 겹: 발밑 접지 그림자(진하고 작게) + 왼쪽 위 햇빛이 오른쪽 아래로 눕힌 그림자(옅고 길게) */
function shadow(c,x,y,w,a){a=a==null?1:a;c.save();c.globalAlpha*=a;c.fillStyle='rgba(28,36,24,.16)';c.beginPath();c.ellipse(x+w*.3,y+w*.02,w*.58,w*.085,-.06,0,Math.PI*2);c.fill();
  const g=c.createRadialGradient(x,y,0,x,y,w*.4);g.addColorStop(0,'rgba(20,24,18,.42)');g.addColorStop(1,'rgba(20,24,18,0)');c.fillStyle=g;c.beginPath();c.ellipse(x,y,w*.4,w*.1,0,0,Math.PI*2);c.fill();c.restore();}
function drawBar(c,x,y,w,v,col){c.fillStyle='rgba(0,0,0,.55)';c.fillRect(x-w/2-1,y-1,w+2,7);c.fillStyle=col;c.fillRect(x-w/2,y,w*Math.max(0,Math.min(1,v)),5);}
function weaponAng(p,o,t){const a=p.swing>0?Math.sin((1-p.swing/.18)*Math.PI):0; /* 공격 동작 0→1→0 */
  if(o.wpn==='swing')return (o.rot||0)+a*75+Math.sin(t*2+p.x)*2;
  if(o.wpn==='raise')return (o.rot||0)-a*18+Math.sin(t*1.6)*2;
  if(o.wpn==='recoil')return (o.rot||0)-a*10;
  return o.rot||0;}
function drawRig(c,p,t,bob){const id=p.id,b=rigBox(id),sc=p.h/(b.y1-b.y0),a=p.swing>0?Math.sin((1-p.swing/.18)*Math.PI):0;
  c.save();c.translate(p.x-b.cx*sc,p.y-b.y1*sc+bob);c.scale(sc,sc);
  for(const [pt,x,y,o] of RIG[id]){const im=img['cp_'+id+'_'+pt],k=(o&&o.s)||1,w=im.naturalWidth*k,h=im.naturalHeight*k;
    if(o&&o.pv){let dx=0;if(o.wpn==='thrust')dx=a*22+Math.sin(t*3)*2;if(o.wpn==='recoil')dx=-a*8;
      c.save();c.translate(x+o.pv[0]*k+dx,y+o.pv[1]*k+(o.wpn==='thrust'?Math.sin(t*3)*3:0));c.rotate(weaponAng(p,o,t)*Math.PI/180);
      if(o.glow&&(a>0||p.skillGlow>0)){const r=(o.wpn==='thrust'?46:30)*(1+a*.5),gx=o.tip?o.tip[0]-o.pv[0]:0,gy=o.tip?o.tip[1]-o.pv[1]:0,g=c.createRadialGradient(gx,gy,2,gx,gy,r);g.addColorStop(0,o.glow);g.addColorStop(1,'rgba(255,255,255,0)');c.globalAlpha*=.85;c.fillStyle=g;c.beginPath();c.arc(gx,gy,r,0,Math.PI*2);c.fill();c.globalAlpha/=.85;}
      c.drawImage(im,-o.pv[0]*k,-o.pv[1]*k,w,h);c.restore();}
    else c.drawImage(im,x,y,w,h);}
  c.restore();}
function drawParty(c,p,t){const im=img['ch_'+p.id];const h=p.h,w=ok(im)?h*im.naturalWidth/im.naturalHeight:h*.48,bob=p.dead?0:Math.sin(t*2.4+p.x)*h*.012,lunge=p.swing>0&&(p.role==='tank'||p.role==='melee')?h*.08:0;
  c.save();c.globalAlpha=p.dead?.45:1;shadow(c,p.x,p.y,h*.62);
  if(p.dead){c.translate(p.x,p.y);c.rotate(-Math.PI/2*.9);c.translate(-p.x,-p.y);}
  if(p.flash>0)c.filter='brightness(1.8)';
  if(drawChar2(c,p,t)){}else if(rigReady(p.id)){c.save();c.translate(lunge,0);drawRig(c,p,t,bob);c.restore();}else if(ok(im))c.drawImage(im,p.x-w/2+lunge,p.y-h+bob,w,h);
  c.filter='none';
  if(p.shield>0){c.strokeStyle='rgba(160,220,255,.7)';c.lineWidth=2;c.beginPath();c.ellipse(p.x,p.y-h*.48,w*.5,h*.52,0,0,Math.PI*2);c.stroke();}
  if(p.defUp>0){c.strokeStyle='rgba(230,200,140,.85)';c.lineWidth=2;c.setLineDash([5,4]);c.beginPath();c.ellipse(p.x,p.y-h*.48,w*.56,h*.56,0,0,Math.PI*2);c.stroke();c.setLineDash([]);}
  c.restore();
  if(!p.dead){drawBar(c,p.x,p.y-h-12,Math.max(46,w*.8),p.hp/p.maxHp,'#5fe08a');if(p.id==='bran')drawBar(c,p.x,p.y-h-4,Math.max(46,w*.8),S.mp/AC.mp.max,'#5aa8ff');}}
function drawMon(c,m,t){if(drawMon2(c,m,t))return;const b=img['mb_'+m.k],hd=img['mh_'+m.k];if(!ok(b))return;const sc=m.h/(b.naturalHeight-m.head[1]),w=b.naturalWidth*sc,bh=b.naturalHeight*sc,bob=Math.sin(t*5+m.x*.03)*m.h*.02,lunge=m.swing>0?-m.h*.1:0;
  c.save();c.globalAlpha=m.dead?Math.max(0,m.fade):1;shadow(c,m.x,m.y,Math.max(w*.85,m.h*.7));if(m.dead)c.translate(0,(1-m.fade)*m.h*.12);
  c.translate(m.x+lunge,m.y+bob);c.scale(-1,1);if(m.flash>0)c.filter='brightness(1.9)';if(m.stun>0)c.rotate(Math.sin(t*20)*.04);
  c.drawImage(b,-w/2,-bh,w,bh);if(ok(hd))c.drawImage(hd,-w/2+m.head[0]*sc,-bh+m.head[1]*sc,hd.naturalWidth*sc,hd.naturalHeight*sc);
  c.restore();
  if(!m.dead){drawBar(c,m.x,m.y-m.h-10,Math.max(40,w*.6),m.hp/m.maxHp,'#ff6a6a');
    if(m.stun>0){c.fillStyle='#ffe58a';for(let k=0;k<3;k++){const a=t*4+k*2.1;c.beginPath();c.arc(m.x+Math.cos(a)*14,m.y-m.h-20+Math.sin(a)*4,3.2,0,Math.PI*2);c.fill();}}
    if(m.blind>0){const bx=m.x,by=m.y-m.h-22,r=7;c.fillStyle='rgba(255,250,210,.95)';c.beginPath();for(let k=0;k<8;k++){const a=k*Math.PI/4,rr=k%2?r*.35:r;c.lineTo(bx+Math.cos(a)*rr,by+Math.sin(a)*rr);}c.closePath();c.fill();}}}
function draw(){const c=S.ctx,W=S.W,H=S.H,t=S.t;c.setTransform(S.dpr,0,0,S.dpr,0,0);
  c.save();if(S.shake>.05){const z=1+S.shake*.003,mx=W*(z-1)/2,my=H*(z-1)/2;c.translate(W/2+rnd(-1,1)*Math.min(mx,S.shake),H/2+rnd(-1,1)*Math.min(my,S.shake*.7));c.scale(z,z);c.translate(-W/2,-H/2);} /* 카메라 흔들림 = 살짝 당겨 찍고 흔듦(가장자리 빈틈 없음) */
  if(S.bg)c.drawImage(S.bg,0,0,W,H);else drawBg(c,W,H);
  for(const f of S.fx)if(f.ring&&f.t>=0)drawRing(c,f); /* 스킬 고리는 땅에 납작하게 — 캐릭터 발밑에 깔리게 먼저 */
  const all=[...S.party.map(p=>({y:p.y,f:()=>drawParty(c,p,t)})),...S.mons.map(m=>({y:m.y,f:()=>drawMon(c,m,t)}))].sort((a,b)=>a.y-b.y);all.forEach(o=>o.f());
  for(const s of S.shots){const sc=dsc(s.gy);c.fillStyle='rgba(20,30,20,.22)';c.beginPath();c.ellipse(s.x,s.gy,6*sc,2*sc,0,0,Math.PI*2);c.fill(); /* 날아가는 것도 땅에 그림자 */
    const g=c.createRadialGradient(s.x,s.y,0,s.x,s.y,13*sc);g.addColorStop(0,'#fff');g.addColorStop(.35,s.col);g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.beginPath();c.arc(s.x,s.y,13*sc,0,Math.PI*2);c.fill();
    c.strokeStyle=s.col;c.globalAlpha=.55;c.lineWidth=3*sc;c.beginPath();c.moveTo(s.x-16*sc,s.y);c.lineTo(s.x-4,s.y);c.stroke();c.globalAlpha=1;}
  for(const f of S.fx){if(f.t<0||f.ring)continue;const a=1-f.t/f.life;c.save();c.globalAlpha=Math.max(0,a);
    if(f.draw){c.globalAlpha=1;f.draw(c,f,Math.min(1,f.t/f.life));}
    else if(f.star)drawMeteor(c,f);
    else if(f.spk){c.strokeStyle=f.col;c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(f.x,f.y);c.lineTo(f.x-f.vx*.035,f.y-f.vy*.035);c.stroke();}
    else if(f.gem){c.globalAlpha=Math.min(1,a*3.5);drawGemDrop(c,f);}
    else if(f.flashAll){c.fillStyle=f.flashAll;c.fillRect(0,0,W,H);}
    else if(f.txt!=null){const q=f.t/f.life,pop=f.t<.12?1.45-f.t/.12*.45:1,sz=(f.big?20:16)*pop;c.globalAlpha=Math.max(0,Math.min(1,a*1.6));c.fillStyle=f.col;c.strokeStyle='rgba(20,12,30,.75)';c.lineWidth=3.5;c.lineJoin='round';c.font=`800 ${sz.toFixed(1)}px "Noto Sans KR",sans-serif`;c.textAlign='center';const y=f.y-(1-(1-q)*(1-q))*38;c.strokeText(f.txt,f.x,y);c.fillText(f.txt,f.x,y);}
    c.restore();}
  c.restore();
  if(S.vig)c.drawImage(S.vig,0,0,W,H);if(S.cut)drawCutin(c);} /* 가장자리 어둡게 + 햇빛은 흔들리지 않는 렌즈 쪽 */
function drawRing(c,f){const q=f.t/f.life,r=f.ring*(.35+q*.85),sc=dsc(f.y);c.save();
  const g=c.createRadialGradient(f.x,f.y,0,f.x,f.y,r);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(.7,'rgba(255,255,255,0)');g.addColorStop(1,f.col);c.fillStyle=g;c.globalAlpha=Math.max(0,1-q)*.35;c.beginPath();c.ellipse(f.x,f.y,r,r*.3,0,0,Math.PI*2);c.fill();
  c.globalAlpha=Math.max(0,1-q);c.strokeStyle=f.col;c.lineWidth=Math.max(1.5,5*(1-q)*sc);c.beginPath();c.ellipse(f.x,f.y,r,r*.3,0,0,Math.PI*2);c.stroke();c.restore();}
function drawMeteor(c,f){const fall=f.life*.5,sc=dsc(f.ty);
  if(f.t<fall){const q=f.t/fall,e=q*q,sx=f.x-S.H*.62,sy=-S.H*.08,x=sx+(f.x-sx)*e,y=sy+(f.ty-sy)*e,dx=f.x-sx,dy=f.ty-sy,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,tl=(40+90*q)*sc;
    c.globalAlpha=1;const g=c.createLinearGradient(x,y,x-ux*tl,y-uy*tl);g.addColorStop(0,'rgba(255,240,170,.95)');g.addColorStop(1,'rgba(255,200,90,0)');c.strokeStyle=g;c.lineWidth=7*sc;c.lineCap='round';c.beginPath();c.moveTo(x,y);c.lineTo(x-ux*tl,y-uy*tl);c.stroke();
    const h=c.createRadialGradient(x,y,0,x,y,12*sc);h.addColorStop(0,'#fffbe6');h.addColorStop(.4,'#ffd84a');h.addColorStop(1,'rgba(255,216,74,0)');c.fillStyle=h;c.beginPath();c.arc(x,y,12*sc,0,Math.PI*2);c.fill();
    c.globalAlpha=.25*q;c.fillStyle='#1c2418';c.beginPath();c.ellipse(f.x,f.ty,10*sc*q,3*sc*q,0,0,Math.PI*2);c.fill(); /* 떨어질 자리 그림자가 점점 진해짐 */
  }else{const q=(f.t-fall)/(f.life-fall),r=(16+56*q)*sc;c.globalAlpha=1-q;c.strokeStyle='#ffe27a';c.lineWidth=Math.max(1.5,5*(1-q)*sc);c.beginPath();c.ellipse(f.x,f.ty,r,r*.3,0,0,Math.PI*2);c.stroke();
    const h=c.createRadialGradient(f.x,f.ty,0,f.x,f.ty,r*.8);h.addColorStop(0,'rgba(255,246,200,.9)');h.addColorStop(1,'rgba(255,216,74,0)');c.fillStyle=h;c.beginPath();c.ellipse(f.x,f.ty-r*.15,r*.8,r*.5,0,0,Math.PI*2);c.fill();
    if(!f.hit){f.hit=1;spark(f.x,f.ty-4,'#ffe9a0',3,true);}}}
function drawGemDrop(c,f){const q=f.t/f.life,sc=dsc(f.gy),hop=Math.abs(Math.sin(q*Math.PI*2.4))*(1-q)*34*sc,y=f.gy-8*sc-hop,r=7*sc; /* 젬(보석 원석)이 통통 튀며 떨어짐 */
  c.fillStyle='rgba(20,24,18,.28)';c.beginPath();c.ellipse(f.x,f.gy,r*Math.max(.4,1.1-hop/(80*sc)),r*.3,0,0,Math.PI*2);c.fill();
  c.translate(f.x,y);c.rotate(q*2.2);c.fillStyle='#8a5cf0';c.beginPath();c.moveTo(0,-r*1.2);c.lineTo(r,0);c.lineTo(0,r*1.2);c.lineTo(-r,0);c.closePath();c.fill();
  c.fillStyle='#c9a8ff';c.beginPath();c.moveTo(0,-r*1.2);c.lineTo(-r,0);c.lineTo(0,0);c.closePath();c.fill();c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(-r*.3,-r*.45,r*.2,0,Math.PI*2);c.fill();}

/* ── 화면 글·버튼 ── */
const mmss=s=>{s=Math.max(0,Math.floor(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
function renderUi(){if(!document.getElementById('ovAdv'))return;
  document.getElementById('aStage').textContent=`1장 · 스테이지 ${S.stage+1}`;
  document.getElementById('aWave').textContent=`웨이브 ${Math.max(1,S.wave+1)} / ${S.st.waves.length}`;
  document.getElementById('aTime').textContent=mmss(S.t)+' / '+mmss(S.st.time);
  document.getElementById('aHpN').textContent=potionN('red');document.getElementById('aMpN').textContent=potionN('blue');
  document.getElementById('aHp').classList.toggle('arm',S.armed==='red');
  for(const p of S.party){const b=document.getElementById('aSk_'+p.id),K=AC.skills[p.id];b.classList.toggle('dead',p.dead);b.disabled=p.dead||(p.skillCd||0)>0||(p.id==='bran'&&S.mp<K.mp);b.querySelector('.cd').style.setProperty('--p',((p.skillCd||0)/K.cd*100).toFixed(1)+'%');}
  for(const p of S.party){const u=document.getElementById('aUl_'+p.id);if(!u)continue;const r=!p.dead&&(p.ult||0)>=ultNeed();u.classList.toggle('ready',r);u.disabled=!r;u.style.setProperty('--p',((p.ult||0)/ultNeed()*100).toFixed(1)+'%');}
  const J=document.getElementById('aJoint'),need=AC.skills.joint.need;J.querySelector('.g').style.setProperty('--p',(S.joint/need*100)+'%');J.classList.toggle('ready',S.joint>=need);J.disabled=S.joint<need;}
function loop(now){if(!S.on)return;S.raf=requestAnimationFrame(loop);const dt=Math.min(.05,(now-S.last)/1000);S.last=now;
  const port=innerHeight>innerWidth;document.getElementById('ovAdv').classList.toggle('portrait',port);
  S.shake=(S.paused||S.done)?0:Math.max(0,S.shake-dt*28);if(!S.paused&&!S.done&&!port)step(dt);draw();if(!S.done&&((S.uiT=(S.uiT||0)+dt)>.1)){S.uiT=0;renderUi();}}

/* ── 일시정지 · 끝 ── */
function pause(){if(!S.on||S.done)return;S.paused=true;msg('일시정지',`1장 · 스테이지 ${S.stage+1}`,`<p class="note">${freeLoss(S.stage)?'첫 판이라 포기해도 생명은 그대로예요.':'포기하면 실패로 끝나고 생명이 1 줄어요.'}</p>`,[{label:'계속',main:true,fn:()=>{hideOverlays();S.paused=false;S.last=performance.now();}},{label:'규칙과 조작',fn:()=>{if(typeof showRules==='function')showRules(null,'story',()=>{S.paused=true;pause();});}},{label:'포기',fn:()=>finish(false,true)}]);} /* 규칙과 조작(2026-11-26) — 닫으면 일시정지 창으로 */
function close(){S.on=false;cancelAnimationFrame(S.raf);const el=document.getElementById('ovAdv');if(el)el.classList.remove('show');}
const freeLoss=i=>!!AC.firstStageFree&&i===0&&!(save.advClear>0); // 첫 판(1장 스테이지 1을 처음 깨기 전) 패배는 생명 면제
function showResult(o){const el=document.getElementById('aRes');
  el.innerHTML=`<div class="pan" role="dialog" aria-modal="true" aria-labelledby="aResT"><div class="lft"><h2 id="aResT">${o.title}</h2><p class="st">${o.sub}</p>${o.won?`<div class="stars" aria-label="별 ${o.stars}개">${[0,1,2].map(k=>`<span class="${k<o.stars?'on':''}" style="--d:${(k*.28+.15).toFixed(2)}s">${ICON.star}</span>`).join('')}</div><ul class="cond">${o.conds.map(([l,c])=>`<li class="${c?'ok':''}">${ICON.check}<span>${l}</span></li>`).join('')}</ul>`:`<div class="hearts" aria-label="남은 생명 ${o.left} / ${o.max}">${Array.from({length:o.max},(_,k)=>`<span class="${k<o.left?'on':''}">${ICON.heart}</span>`).join('')}</div>`}</div>
  <div class="rgt">${o.rewards?`<div class="rw">${o.rewards.map(([l,v])=>`<div><span>${l}</span><b>${v}</b></div>`).join('')}</div>`:''}${o.note?`<p class="nt">${o.note}</p>`:''}<div class="bt">${o.btns.map((b,k)=>`<button type="button" class="aB${b.main?'':' gh'}" data-k="${k}">${b.label}</button>`).join('')}</div></div></div>`;
  el.hidden=false;el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{el.hidden=true;o.btns[+b.dataset.k].fn();});const f=el.querySelector('.aB');if(f)f.focus({preventScroll:true});}
function finish(won,gaveUp){if(S.done)return;S.done=true;hideOverlays();S.armed=null;document.getElementById('aPause').hidden=true;document.getElementById('aHint').classList.remove('on');
  const i=S.stage,R=S.st.reward,toMap=()=>{close();openHub();},again=()=>{close();start(i);};
  if(won){const stars=1+(S.fallen===0?1:0)+(S.t<=S.st.time?1:0),first=(save.advClear||0)<=i;
    save.advStars=save.advStars||[];save.advStars[i]=Math.max(save.advStars[i]||0,stars);
    if(first){save.advClear=i+1;save.advStage=Math.max(save.advStage||0,i+1);}persist();
    const gems=S.gems+(first?R.gemFirst:0);rpg().rough+=gems;addGold(R.gold);addAdamas(R.adamas);eco.xp=(eco.xp||0)+R.xp;saveEco();
    const vr=typeof vlStageReward==='function'?vlStageReward(i,stars):{add:0,all:false,top:7,hint:''}; /* 에테르는 마을 지도 방패로(사용자 2026-11-26: 별 1개 3 · 2개 5 · 3개 7, 스테이지마다 한 번) */
    const mons=[...new Set(S.st.waves.flat())].map(k=>AC.monsters[k].name).join('·'),next=AC.stages[i+1];
    showResult({won:true,title:'승리!',sub:`1장 · 스테이지 ${i+1}`,stars,conds:[['클리어',true],['아무도 안 쓰러짐',S.fallen===0],[`${mmss(S.st.time)} 안에`,S.t<=S.st.time]],
      rewards:[['금화','+'+fmtN(R.gold)],['아다마스','+'+fmtN(R.adamas)],['에테르 방패',vr.add?'+'+fmtN(vr.add):vr.all?`${vr.top} 받음 완료`:'별을 더 모으면'],['경험치','+'+fmtN(R.xp)],['젬(보석 원석)','+'+fmtN(gems)]],
      note:[first?`처음 깼어요 · 몬스터 도감에 ${josa(mons,'이','가')} 올랐어요`:'',vr.add?'에테르 방패는 마을 지도에서 눌러 받아요':'',vr.hint].filter(Boolean).join(' · '),
      btns:next?[{label:'다음 스테이지',main:true,fn:()=>{close();start(i+1);}},{label:'다시 하기',fn:again},{label:'월드맵',fn:toMap}]:[{label:'월드맵',main:true,fn:toMap},{label:'다시 하기',fn:again}]});}
  else{const free=freeLoss(i);if(!free&&typeof useLife==='function')useLife();lifeNow();const left=eco.life;
    showResult({won:false,title:gaveUp?'포기':'실패',sub:`1장 · 스테이지 ${i+1} · ${free?'첫 판이라 생명은 그대로':'생명 −1'}`,left,max:LIFE.max,
      note:(left<=0?`생명이 없어요 · ${Math.ceil(lifeLeftMs()/60000)}분 뒤 하나 회복. `:'')+`스킬을 쓰고 싸울수록 얼굴 위 별(궁극기)이 차요. 체력 포션으로 버텨 보세요. 캐릭터 레벨·장비가 오르면 더 강해져요.`,
      btns:left>0?[{label:'다시 하기',main:true,fn:again},{label:'월드맵',fn:toMap}]:[{label:'월드맵',main:true,fn:toMap}]});}
}

/* 로딩창(본 파일 openAdvLoad)이 미리 받을 그림 목록: 캐릭터 전신·파츠, 전투 배경, 이 스테이지 몬스터 */
function assets(i){const st=AC&&AC.stages[i],out=rigFiles(i);ORDER.forEach(id=>{out.push(storyCh(id,'full'));RIG[id].forEach(l=>out.push(storyCh(id,l[0])));});if(AC&&AC.bg)out.push(AC.bg);
  (st?[...new Set(st.waves.flat())]:[]).forEach(k=>out.push(storyMonPath(k,'body'),storyMonPath(k,'head')));return [...new Set(out)];}
window.ADV={start,close,state:()=>S,_finish:finish,assets,useUlt};
})();
