---
name: 보석 조각가 (Gem Collect Castle)
description: 보석을 수집해 나만의 궁전을 짓다 — 하늘섬 보석 공방의 금빛 세공
colors:
  mist-lavender: "#e9ebf5"
  porcelain: "#ffffff"
  pale-amethyst: "#dfe2f0"
  night-ink: "#1b1a33"
  dusk-slate: "#5d5f7d"
  forge-gold: "#a8741a"
  gold-leaf: "#e8c77a"
  gold-ink: "#82560c"
  board-abyss: "#17143a"
  sky-dawn-top: "#bcd0f0"
  sky-dawn-bottom: "#f3e4d4"
  locked-pewter: "#b9bcd0"
  ally-jade: "#2f9e72"
  foe-rose: "#c8506a"
  win-sapphire: "#2a62d2"
  lose-ruby: "#d23a52"
  night-velvet: "#0f0d22"
  night-surface: "#1a1736"
  night-gold: "#e2b65a"
  hub-midnight: "#0b1020"
  hub-honey: "#ffd34d"
  garnet-core: "#9e1b32"
  spinel-core: "#ff2e88"
  tourmaline-rose: "#c2185b"
  tourmaline-jade: "#2fbf8f"
  diamond-frost: "#eef6ff"
  defense-violet: "#7a5be6"
  defense-violet-deep: "#3a2490"
typography:
  display:
    fontFamily: "Cinzel, Georgia, serif"
    fontWeight: 800
    letterSpacing: "0.08em"
  headline:
    fontFamily: "Gowun Batang, Georgia, serif"
    fontSize: "1.7rem"
    fontWeight: 700
  title:
    fontFamily: "Gowun Batang, Georgia, serif"
    fontSize: "1rem"
    fontWeight: 400
  body:
    fontFamily: "Noto Sans KR, system-ui, Apple SD Gothic Neo, Malgun Gothic, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Noto Sans KR, system-ui, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 700
  hud:
    fontFamily: "Jua, Noto Sans KR, sans-serif"
    fontWeight: 400
rounded:
  pill: "999px"
  modal: "16px"
  card: "14px"
  panel: "12px"
  chip: "10px"
spacing:
  button-y: "12px"
  button-x: "22px"
  button-small-y: "8px"
  button-small-x: "14px"
  card: "14px 16px"
  modal: "26px"
components:
  button-primary:
    backgroundColor: "{colors.forge-gold}"
    textColor: "{colors.night-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
  button-small:
    backgroundColor: "{colors.forge-gold}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  tab:
    backgroundColor: "{colors.pale-amethyst}"
    textColor: "{colors.dusk-slate}"
    typography: "{typography.display}"
    rounded: "{rounded.pill}"
    padding: "8px 18px"
  tab-active:
    backgroundColor: "{colors.forge-gold}"
    textColor: "{colors.night-ink}"
  modal:
    backgroundColor: "{colors.porcelain}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.modal}"
    padding: "26px"
  mode-card:
    backgroundColor: "{colors.pale-amethyst}"
    textColor: "{colors.night-ink}"
    rounded: "{rounded.card}"
    padding: "14px 16px"
  story-start:
    backgroundColor: "{colors.hub-honey}"
    textColor: "#3a2300"
    rounded: "{rounded.pill}"
    padding: "12px 22px"
---

# Design System: 보석 조각가 (Gem Collect Castle)

## Overview

**Creative North Star: "하늘섬 보석 공방 (The Sky-Isle Gem Atelier)"**

밤하늘 남보라 작업대 위에 금빛 세공 도구와 빛나는 보석이 놓여 있다. 화면의 바탕은 차분한 안개 라벤더(밝은 테마)나 밤 벨벳(어두운 테마)이고, 손이 가는 것(누르는 버튼, 지금 고른 것, 중요한 숫자)만 금빛으로 세공한다. 보석은 이 공방의 주인공이라 언제나 가장 밝고 선명하게 빛난다. 메뉴의 모드 버튼은 그 모드를 상징하는 보석 자체로 깎아, 테두리를 따라 빛줄기가 돌고 숨 쉬듯 광채가 번진다.

세계는 하나지만 방은 여러 개다. 보드·메뉴는 디자인 원본 아티팩트의 남보라·금 공방, 스토리는 월드맵 '에르미온'의 밝은 동화 그림 위에 같은 금빛 부품을 올린 모험 지도, 디펜스는 롤 모델 그림의 보라·흰 테 군단 화면이다. 바탕과 버튼 색은 방마다 달라도 글꼴의 짝, 금빛 포인트, 보석 광채, 둥근 알약 버튼은 어디서나 같다. 이 공통점이 세 방을 한 공방으로 묶는다.

부품은 금빛 세공처럼 단단하고 빛난다. 둥근 금 알약 버튼은 누르는 맛이 있고, 창은 보석함처럼 테두리가 분명하다. 유치해 보이면 틀린 것이고, 궁전이 작게 보이거나 보드가 잘 안 보이거나 무언가가 보드를 가려도 틀린 것이다(사용자 기준).

**Key Characteristics:**
- 안개 라벤더·밤 벨벳 바탕 + 금빛 포인트 하나
- 보석이 가장 밝다: 보석 그림·보석 버튼은 실사 광택과 광채, 다른 것은 그보다 조용하게
- 글꼴 짝: Cinzel(영문 표제·탭) · 고운바탕(한글 제목·부제) · Noto Sans KR(본문·버튼) · Jua(디펜스 HUD)
- 둥근 알약 버튼(999px)과 14px 카드, 16px 창
- 모드별 변주: 스토리 = 밤 하늘 허브 + 꿀빛 시작 버튼, 디펜스 = 보라 계단 + 흰 테

## Colors

안개 라벤더와 밤 잉크의 차분한 두 톤 위에 금빛 하나, 그리고 모드마다 그 모드의 보석색이 있다.

### Primary
- **Forge Gold** (#a8741a, 어두운 테마 Night Gold #e2b65a): 주 버튼, 고른 탭, 창 부제, 강조 숫자. 화면에서 "누르세요"와 "지금 이것"을 말하는 유일한 색.
- **Gold Leaf** (#e8c77a): 금빛의 옅은 면(배지 바탕, 진척 막대 끝, 테두리 빛).
- **Gold Ink** (#82560c): 밝은 창 위의 작은 금색 글자(창 부제, Lv 배지) — Forge Gold는 흰 바탕에서 4.1:1이라 작은 글자에는 이 색(4.5:1↑). 어두운 테마에서는 Night Gold.

### Secondary (모드 보석색 — 메뉴 모드 버튼과 그 모드 화면의 포인트)
- **Spinel** (#ff2e88): 싱글 모드.
- **Garnet** (#9e1b32, 테두리 #e3a24a): 스토리 모드.
- **Tourmaline** (#c2185b → #2fbf8f, 분홍에서 초록으로 넘어가는 수박 토르말린): 디펜스 모드.
- **Diamond Frost** (#eef6ff, 테두리 #cfe3f7, 무지개 광채): 대결 모드.
- **Opal**(우윳빛 바탕 + 분홍·하늘·연두·금 무지개 반점이 도는 유색): 메뉴의 내 캐릭터 줄.

### Tertiary (모드 화면 바탕)
- **Hub Midnight** (#0b1020): 스토리 허브·디펜스 화면의 바탕. 그 위에 월드맵 그림이 화면을 덮는다.
- **Hub Honey** (#ffd34d → #e39a12): 스토리 허브의 '모험' 시작 버튼.
- **Defense Violet** (#7a5be6, 계단 #d9cbff · #a68bff · #5b3fc4, 그림자 테 #3a2490): 디펜스 HUD 버튼과 판.

### Neutral
- **Mist Lavender** (#e9ebf5) / **Night Velvet** (#0f0d22): 페이지 바탕(밝은·어두운 테마).
- **Porcelain** (#ffffff) / **Night Surface** (#1a1736): 창과 카드 표면.
- **Pale Amethyst** (#dfe2f0): 두 번째 표면(모드 카드, 탭, 막대 바탕).
- **Night Ink** (#1b1a33): 글자, 금 버튼 위 글자.
- **Dusk Slate** (#5d5f7d): 보조 글(설명, 잠긴 탭 글).
- **Locked Pewter** (#b9bcd0): 잠긴 것, 스크롤 막대.
- **Board Abyss** (#17143a): 테트리스 보드 바탕(보석이 가장 밝게 보이도록 깊게).
- **Sky Dawn** (#bcd0f0 → #f3e4d4): 3D 궁전 뒤 하늘.

### 상태 색
- **Ally Jade** (#2f9e72) / **Foe Rose** (#c8506a): 대전의 아군·적군 테두리.
- **Win Sapphire** (#2a62d2) / **Lose Ruby** (#d23a52): 결과 차트의 1등(파랑 웃음)·나머지(빨강 울음).

### Named Rules
**The One Gold Rule.** 금빛은 누를 것과 지금 고른 것에만 쓴다. 장식 테두리와 버튼이 모두 금이면 아무것도 고른 것이 아니다.

**The Gem Is Brightest Rule.** 보석(보드 위 보석, 보석 버튼)이 화면에서 가장 밝고 채도가 높다. 다른 부품은 보석을 가리거나 이기지 않는다.

**The Own-Gem Rule.** 모드마다 자기 보석색이 있다(싱글 스피넬 · 스토리 가넷 · 디펜스 토르말린 · 대결 다이아). 다른 모드의 보석색을 빌려 쓰지 않는다.

## Typography

**Display Font:** Cinzel (with Georgia, serif)
**Headline / Title Font:** Gowun Batang 고운바탕 (with Georgia, serif)
**Body / Label Font:** Noto Sans KR (with system-ui, Apple SD Gothic Neo, Malgun Gothic)
**HUD Font:** Jua (with Noto Sans KR) — 디펜스 인게임만

**Character:** 고운바탕의 붓끝 있는 한글 제목이 공방의 장인 글씨를, Cinzel의 새긴 듯한 대문자가 보석 각인을 맡는다. 본문과 버튼은 Noto Sans KR로 똑똑히 읽힌다.

### Hierarchy
- **Display** (Cinzel 800, letter-spacing 0.08em): 영문 로고 'GEM COLLECT CASTLE', 탭 글(1:1 · 2:2), STAGE 표기.
- **Headline** (고운바탕 700, 1.7rem): 창 제목(모드 소개, 승리!, 레벨).
- **Title** (고운바탕 400, 1rem, Forge Gold): 창 부제 한 줄.
- **Body** (Noto Sans KR 400, 1rem, 1.5): 설명, 규칙 줄.
- **Label** (Noto Sans KR 700, 0.85rem): 버튼 글, 칩, 숫자.

### Named Rules
**The Two Scripts Rule.** 한글 제목은 고운바탕, 영문 표제는 Cinzel. 같은 자리에 두 글꼴을 섞지 않는다.

## Layout

휴대폰이 먼저다. 보드 모드(싱글·대결)와 메뉴는 세로 전용이고 보드 10×20이 화면을 가득 채운다(머리줄은 게임 중 숨김, 정보는 왼쪽 위 작은 묶음과 오른쪽 위 둥근 버튼 둘). 스토리·디펜스는 가로 전용이고, 월드맵·들판 그림이 화면을 덮은 위에 칩과 버튼이 네 모서리에 뜬다(왼쪽 위 프로필, 위 가운데 재화, 오른쪽 위 계정·홈, 아래 줄 기능 버튼과 시작 버튼). 창은 화면 가운데에 뜨고 최대 높이 88dvh, 넘치면 창 안에서 스크롤한다. 터치 대상은 최소 44px. 안전 영역(env(safe-area-inset-*))을 모든 모서리 부품이 지킨다.

간격 리듬은 창 안쪽 26px, 카드 안쪽 14×16px, 버튼 12×22px(작은 버튼 8×14px), 부품 사이 6~10px.

## Elevation & Depth

평평한 표면 위에 테두리와 빛으로 깊이를 낸다. 창은 큰 부드러운 그림자(0 30px 80px rgba(0,0,0,.35))로 떠 있고, 보석 버튼은 안쪽 빛(inset 하이라이트와 아래 어둠)과 바깥 보석색 링으로 깎인 면을 표현한다. 디펜스 버튼은 아래 두꺼운 그림자 테로 3D 계단처럼 눌리는 느낌을 준다.

### Shadow Vocabulary
- **Modal Float** (`box-shadow: 0 30px 80px rgba(0,0,0,.35)`): 가운데 창.
- **Gem Facet** (`box-shadow: 0 0 0 3px <보석색 28%>, inset 0 1px 0 rgba(255,255,255,.45), inset 0 -10px 22px rgba(0,0,0,.45)`): 메뉴 보석 버튼.
- **Hub Lift** (`box-shadow: 0 4px 14px rgba(0,0,0,.4)`): 월드맵 위에 뜬 시작 버튼.

### Named Rules
**The Light-Not-Shadow Rule.** 빛나는 것은 그림자가 아니라 빛(광채·테두리 빛줄기)으로 띄운다. 움직임 줄이기 설정이면 빛은 멈춘다.

## Shapes

둥근 알약(999px)이 누르는 것, 14px 모서리가 고르는 카드, 16px가 창, 12px가 판, 10px가 칩이다. 보석 자체는 원·오벌·에메랄드컷·마퀴즈처럼 실제 보석 컷 모양을 쓴다(색약 구분). 네모난 임시 상자는 쓰지 않는다.

## Components

### Buttons
금빛 세공 손잡이처럼 단단하다.
- **Shape:** 둥근 알약 (999px)
- **Primary:** Forge Gold 바탕, Night Ink 글, Noto Sans KR 700, 12×22px.
- **Ghost('나가기'):** 투명 바탕에 옅은 테두리(1px, line 색), 글 500. **'나가기'에는 어떤 색도 넣지 않는다.**
- **Small:** 8×14px, 0.85rem.
- **Disabled:** 불투명도 0.4.
- **순서:** 입장(색 있는 주 버튼) 왼쪽, 나가기 오른쪽.

### Tabs
- **Style:** Cinzel 800 대문자 간격, 알약 모양, Pale Amethyst 바탕 · Dusk Slate 글.
- **Active:** Forge Gold 바탕 · Night Ink 글.

### Cards / Containers
- **Mode card:** 14px 모서리, Pale Amethyst 바탕, 1px 테두리, 14×16px 안쪽. 보석 모드 카드는 그 보석의 그라데이션 바탕과 Gem Facet 그림자, 테두리를 도는 빛줄기.
- **Modal:** Porcelain(어두운 테마 Night Surface) 바탕, 16px 모서리, 26px 안쪽, Modal Float 그림자. 제목 고운바탕 1.7rem, 부제 고운바탕 금빛.

### Chips / Pills
- **Style:** 어두운 반투명 바탕(rgba 밤색 0.72~0.86) + 흰 글 700 + 옅은 흰 테, 알약 모양. 월드맵·전투 화면 위에 뜨는 재화·단계·시간 표시.

### 스토리 모드 변주
- **허브:** 월드맵 그림이 화면을 덮고(Hub Midnight 바탕), 지금 장(1장) 지역만 또렷하고 나머지는 안개(어두운 반투명 + 채도 낮춤, 그림과 거품 사이 층)로 덮는다 — 그림에 구워진 다른 장 거품이 지금 할 수 있는 것처럼 보이면 안 된다. 거품: 지금 고른 것 = 금빛 광채, 깬 것 = 금빛 테, 잠긴 것 = 회색 + 자물쇠. 위 가운데 재화 알약, 왼쪽 위 얼굴 + Lv(누르면 유저 | 캐릭터 레벨 두 칸 창), 오른쪽 가운데 기능 버튼 3줄 2열(어두운 반투명 알약, 높이 44px — 지도 거품을 가리지 않게), 아래 왼쪽 무색 '나가기', 아래 오른쪽 Hub Honey '모험' 시작 버튼.
- **모험 전투:** 대치형 한 화면, **2.5D**(사용자 2026-11-24): 지평선(화면 44%) 위 하늘·먼 산(멀수록 푸르고 흐림), 아래 원근 들판(소실점으로 모이는 옅은 결, 깊이 따라 커지는 풀·돌). 화면 아래로 올수록 크게(깊이 크기 0.74~1.2). 빛은 왼쪽 위 해 하나 — 그림자는 발밑 접지 그림자 + 오른쪽 아래로 눕는 옅은 그림자, 날아가는 것도 땅에 그림자. 스킬 고리는 땅에 납작한 타원. 큰 순간은 유성우 하나(왼쪽 위에서 꼬리를 끌고 비스듬히 떨어져 땅에 충격 고리 + 화면 흔들림). 맞으면 불꽃·살짝 밀려남·숫자가 튀어 커졌다 줄며 떠오름, 젬은 통통 튀며 떨어짐. 움직임 줄이기면 흔들림·밀려남 없음. 배경·가장자리 어둡게는 화면 크기가 바뀔 때만 한 번 굽는다. 배경은 전투 배경 그림(설정 `adventure.bg`)이 있으면 그 그림, 없으면 그린 하늘·들판(구름·언덕·나무) — 월드맵을 배경으로 쓰지 않는다(사용자 2026-11-22). 캐릭터는 파츠 조립(몸 + 두건·머리·팔 + 무기, 공격 때 무기가 휘두르기·내밀기·치켜들기·반동). 뒷줄(브란·세나)은 앞줄보다 조금 작게. 아래 왼쪽 포션 네모('체력'·'마나', 14px), 아래 오른쪽 캐릭터 얼굴 원형 스킬 버튼(금 테 3px, 아래에 이름 알약 .72rem), 합동기 '유성우'는 차오르는 금빛 고리, 다 차면 꿀빛으로 빛남. 데미지 숫자는 같은 몬스터에 연달아 뜨면 층층이 쌓는다. 아이콘(일시정지·실명·별·하트·체크)은 직접 그린 SVG — 유니코드 기호를 쓰지 않는다. PC 단축키 1~4 스킬 · Space 유성우 · H/M 포션 · P/Esc 일시정지.
- **허브의 창(레벨·젬 창고·NPC 퀘스트·몬스터 도감·모험 안내·일시정지):** 흰 시스템 창이 아니라 결과 창과 같은 밤 벨벳 창(Night Surface 바탕 · Pale Amethyst 대신 #252148 칸 · Night Gold 금색 · Gold Leaf 테). 창 안 부품은 같은 색 변수를 쓰므로 스토리 허브에서는 변수만 밤 색으로 바꾼다(`body.hubon .modal`). 짧은 가로 화면(높이 480px 이하)에서는 창 안쪽 여백과 제목·도감 그림을 줄인다. 1장 밖 안개는 다른 장 거품과 그림 속 글자가 읽히지 않을 만큼 진하게(어둡게 78% + 흐림).
- **결과 창(승리·실패):** 흰 시스템 창 대신 Night Surface(#1a1736) 창, Gold Leaf 테두리 1px, 16px. 왼쪽 제목(고운바탕)·별 셋(SVG, 차례로 켜짐, 부드러운 감속, 움직임 줄이기면 멈춤)·별 조건 체크, 오른쪽 보상 칩 2열 + 버튼. 실패는 별 대신 남은 생명 하트. 주 버튼 Night Gold, 나머지는 무색.

### 디펜스 모드 변주
- 롤 모델 그림 기준. Defense Violet 계단(위가 밝고 아래 테가 진한) 버튼과 흰 테, 판은 보라 + 흰 테, HUD 글은 Jua. 클래시 오브 클랜의 노랑·나무 톤과 다르게.
- **디펜스 새 판(단판 디펜스, 2026-11-22 impeccable polish):** 같은 부품을 `#ovDr` 범위로 쓴다 — 보라 계단 버튼 `.rmb`(#d9cbff → #a68bff → #7a5be6 → #5b3fc4, 아래 테 #3a2490, 흰 테 2.5~3px), 어두운 알약 `.rmpill`(rgba(24,20,40,.66)), 왼쪽 위 프로필 `.hme`(둥근 얼굴 + 파란 Lv 방패 #7fd0ff → #1e64c8 + 체력 막대). **금빛 계단 버튼(#fff1a8 → #e07c12, 아래 테 #9a520a)은 지금 누를 것 하나 — '다음 웨이브'와 다 찬 궁극기만**(The One Gold Rule). 건설 판·카드는 보라 판 + 흰 테, 카드 머리 동그라미 색으로 종류를 구분(강화 금 · 마법 하늘 #4aa8f0 · 영웅 장미 #e0559a · 지원 비취 #3fbf8f). 아이콘은 직접 그린 SVG(선 2.1, 둥근 끝) — 유니코드 기호 안 씀. 지도는 시드 풀밭 무늬 + 흙길(가장자리 자갈) + 화면 가장자리 어둡게. 지역·영웅 고르기 창은 공용 흰 창에 디펜스 보석 토르말린(#c2185b → #2fbf8f) 그라데이션 테.

## Do's and Don'ts

### Do:
- **Do** 금빛은 누를 것과 고른 것에만 쓴다(The One Gold Rule).
- **Do** 보석을 화면에서 가장 밝게 두고, 보석 그림은 실사 광택과 컷 모양으로 그린다.
- **Do** 모드 버튼은 그 모드의 보석(스피넬·가넷·토르말린·다이아·오팔)으로 깎는다.
- **Do** 한글 제목은 고운바탕, 영문 표제는 Cinzel, 본문·버튼은 Noto Sans KR로 쓴다.
- **Do** 움직임 줄이기 설정이면 빛줄기·숨쉬기·회전을 멈춘다.
- **Do** 화면을 보여 줄 때는 휴대폰과 PC 크기를 둘 다 확인한다.

### Don't:
- **Don't** 네모·이모지로 만든 임시 화면을 쓰지 않는다(사용자 기준).
- **Don't** 궁전 벽돌·보석에 아크릴 재질을 쓰지 않는다(사용자 결정 2026-11-13).
- **Don't** '나가기' 버튼에 색을 넣지 않는다.
- **Don't** 보드를 가리는 부품을 두지 않는다. 궁전을 작게 보이게 하지 않는다.
- **Don't** 유치하게 만들지 않는다.
- **Don't** 디펜스 화면을 클래시 오브 클랜 톤(노랑 3단 타일·갈색 나무 판)으로 만들지 않는다.
- **Don't** 가로 화면(스토리·디펜스)에서 주소창이 보이게 두지 않는다.
