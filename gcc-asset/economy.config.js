/* 보석수집가(Gem Collect Castle) — 재화·상점·일꾼 밸런스 설정 (원본 스펙: 보석_조각가(Gem_Collect_Castle)/docseconomy-spec.md.txt)
 * 밸런스 숫자는 전부 이 파일에만 둔다. 게임 코드(gem-collect-castle.html)는 이 값을 읽기만 한다.
 * 시간은 초, 확률·비율은 0~1, 가격은 해당 재화 개수.
 *
 * 2026-11-17 사용자 변경: 싱글·AI·대결·랭크 모두 깬 보석이 바로 궁전 벽돌이 된다. 잼·일꾼·옥공 상점은 보드 모드에 없다(일꾼은 스토리 모드에서만).
 *   아래 gem/shop/workers/unlock/upgrades 숫자는 옛 체계의 기록으로 남겨 둔다(코드는 ecoRules().auto 로 모두 건너뜀).
 * (옛 2026-11-04: 깬 보석은 잼이 되어 옥공 상점에 쌓이고, 잼으로 고용한 일꾼만 궁전을 지었다.)
 */
window.GTC_ECON = {
  version: 2,

  // 1~2. Gem(잼): 그 판에서만 유효, 판 시작 때 0
  gem: {
    perGem: 1,          // 테트리스에서 보석을 깨면(같은 보석 4개 이상 · 꽉 찬 가로줄) 깬 보석 1개당 잼, 깬 보석은 옥공 창고에도 1개씩
    chainMin: 3,        // 한 번의 연쇄가 이만큼 이상 도달하면
    chainGain: 1,       //   +1 잼 더 (연쇄 한 묶음당 1회)
    refundAdamas: 0     // 판이 끝나면 남은 잼은 무조건 사라진다(사용자 2026-11-04). 0보다 크면 남은 잼 1개당 그만큼 아다마스(소수점 버림)
  },

  // 3. 부위 완성 보상: "몇 번째 부위"를 기준으로, 앞에서부터 차례대로.
  //    마지막 부위는 늘 스테이지 클리어이고, 부위가 5개보다 적으면 앞쪽 보상만 쓴다.
  partRewards: [
    { type: 'clearBottomStones' },      // 1번째: 보드 맨 아래 줄의 원석·흑요석 제거
    { type: 'gem', amount: 1 },         // 2번째: +1 잼
    { type: 'gem', amount: 2 },         // 3번째: +2 잼
    { type: 'nextDiamond' }             // 4번째: 다음 블록 한 칸에 다이아몬드
  ],

  // 4. 옥공 상점(판 안, 잼으로 구매). 열려 있거나 대상을 고르는 동안 낙하 속도만 이 비율로
  //    위기 탈출 · 1회용 — 숫자키 1·2·3 순서
  shop: {
    fallSpeed: 0.3,
    items: {
      swap:     { price: 1 },             // 1번 블록 바꾸기: 지금 내려오는 블록을 다른 블록으로
      chisel:   { price: 3, picks: 3 },   // 2번 3옥(깨기): 보석 3개를 눌러 깨기 (벽돌도 잼도 되지 않는다)
      rowPurge: { price: 5 }              // 3번 가로줄 정화: 고른 가로줄 하나 제거
    }
  },

  // 4. 일꾼 고용(판이 끝날 때까지 유지) — 숫자키 4·5·6. 종류마다 max명까지, 1명 고용할 때마다 cost 잼
  workers: {
    max: 3,
    miner:   { cost: 10, every: 15 },        // 4번 캐는 일꾼: 1명당 15초마다 옥공 창고(내가 깬 보석)에서 1개를 캐 가 그 색 벽돌 1개. 테트리스 보드는 건드리지 않는다
    carrier: { cost: 13, speedPer: 0.2 },    // 5번 나르는 일꾼: 1명 늘 때마다 일꾼 모두의 작업·이동 속도 +20%
    builder: { cost: 15, every: 16 },        // 6번 쌓는 일꾼: 1명당 16초마다 벽돌 1개
    // 7~9번 일꾼 레벨 업(사용자 2026-11-04): 종류마다 레벨 하나, 고용한 그 종류 일꾼 모두에게. 고용하면 레벨 1
    levels: {
      max: 10,             // 레벨 10까지
      baseCost: 2, mult: 2, // 레벨 2 = 2잼, 레벨 3 = 4잼, 레벨 4 = 8잼 … 레벨 10 = 512잼 (2배씩)
      miner: 0.3,          // 캐는 일꾼: 레벨이 오를 때마다 0.3초씩 빨라짐(15 → 14.7 → 14.4 … 레벨 10 = 12.3초)
      builder: 0.4,        // 쌓는 일꾼: 0.4초씩(16 → 15.6 → 15.2 … 레벨 10 = 12.4초)
      carrierFirst: 0.01   // 나르는 일꾼: 레벨 업마다 +1% → +2% → +4% … 두 배씩 더 빨라짐(레벨 10 = +511%)
    }
  },

  // AI 석공도 같은 규칙: 깬 보석만큼 잼을 모아 이 순서로 돌아가며 1명씩 고용하고, 9명을 다 고용하면 레벨이 가장 낮은 일꾼부터 레벨 업
  ai: { order: ['miner', 'builder', 'carrier'] },

  // 게스트(가입 안 한 유저, 사용자 2026-11-10): 끝까지 한 판이 freePlays가 되면 결과 창 다음에 가입 권유(하루 한 번),
  // 싱글은 singleStages까지(1~3), AI 모드는 등급 번호 aiTierMax까지(0 밤티 · 1 하). 대결 모드·랭크 모드·아다마스 상점은 가입 유저만
  guest: { freePlays: 3, singleStages: 3, aiTierMax: 1 },
  // 레벨·경험치(2026-11-10, 기기에 저장): 모든 모드에서 쌓인다. Lv n에 필요한 누적 = curve × n × (n−1) → Lv2 100 · Lv3 300 · Lv4 600 · Lv5 1000(랭크 모드 열림, AI·대결 섞어 15~20판쯤)
  xp: { max: 50, curve: 50,   // max: 유저 레벨 상한(2026-11-17)
        single: { clear: 20, perStage: 1, perStar: 5, fail: 8 },          // 클리어 20 + 스테이지 번호 × 1 + 별 × 5, 실패 8 (2026-11-26 120단계라 ×2 → ×1, 마지막 단계 보상은 예전과 같음)
        vs:     { win: 40, lose: 20 },                                      // 대결(친선)
        ai:     { win: 50, lose: 25, tierMul: [1, 1.15, 1.3, 1.5, 1.8] },  // AI 등급 배수(밤티·하·중·상·신)
        rank:   { win: 60, lose: 30 } },                                    // 랭크(× adamas.oppMul 상대 배수)
  // 랭크 모드(2026-11-10): 가입 유저끼리 1:1·2:2. 승 +20 · 패 −10(바닥 0) · 레벨 = floor(sqrt(누적/levelDiv))+1 · TOP top명 · placement판 뒤 티어
  // 티어는 축구식 승급·강등(매주 월요일 아침 8시 KST): 지난주 같은 티어 안 순위(그 주에 딴 점수)로 상위 upRate 승급 · 하위 downRate 강등, 브론즈 강등 없음 · 다이아 승급 없음
  // ms 숫자들은 보석_조각가(Gem_Collect_Castle)/database.rules.json의 숫자와 같아야 한다(둘을 같이 바꾼다): minMatchMs 120000 · resultWindowMs 600000 · roomKeepMs 125000 · bumpGapMs 5000 · renameGapMs 60000
  // 포인트는 상대 티어 차이 D로: 이기면 win + tierStep × D, 지면 lose − (tierStep/2) × D (D = 1:1은 2×(상대−나), 2:2는 상대 둘 합 − 우리 둘 합, −8~8) → 규칙과 같이 바꾼다. minLevel: 랭크 모드가 열리는 레벨
  rank: { win: 20, lose: 10, tierStep: 2, minLevel: 5, freeUntil: '2026-12-07T23:30:00+09:00', /* 2026-11-22 사용자: 이 시각(한국) 전까지 Lv 상관없이 랭크 모드, 이 시각부터 다시 minLevel 잠금 */ floor: 0, levelDiv: 100, top: 100, placement: 5, tiers: ['스톤', '실버', '골드', '문스톤', '선스톤'] /* 2026-11-22 사용자: 랭크(티어) 이름 */, upRate: 0.25, downRate: 0.25,
          minMatchMs: 120000, resultWindowMs: 600000, roomKeepMs: 125000, bumpGapMs: 5000, renameGapMs: 60000 },

  // 연습 한 판: 상점과 일꾼을 익힌다(아다마스 정산 없음). 시작 잼, 일꾼 속도 배수
  practice: { startGem: 10, speed: 3 },

  // 싱글 별 조건 '목표 시간' = ramp + 벽돌 수 ÷ (그 판에서 고용할 수 있는 일꾼을 다 고용했을 때 벽돌 속도 × eff)
  pace: { ramp: 90, eff: 0.85 },

  // 5. 일꾼 해금(싱글 모드에만 적용). stage = 싱글 그 스테이지 클리어, 또는 adamas로 해금
  //    2026-11-04: 궁전은 일꾼만 지으므로 셋 다 처음부터 연다.
  //    예전 잠금으로 되돌리려면 carrier: { stage: 3, adamas: 1000 }, builder: { stage: 6, adamas: 2000 }
  unlock: {
    miner:   { free: true },
    carrier: { free: true },
    builder: { free: true }
  },

  // 5. 싱글 전용 영구 강화 (Lv1~3). 대전·랭크에서는 전부 무시
  upgrades: {
    startGem: { values: [1, 2, 3],       costs: [600, 1200, 2400] },  // 시작 잼 +1/+2/+3
    gemRate:  { values: [0.1, 0.2, 0.3], costs: [800, 1600, 3200] }   // 잼 획득량 +10/20/30% (소수점은 누적 후 정수만)
  },

  // 6. 아다마스 얻는 법
  adamas: {
    clearBase: 50, clearPerStage: 10, clearMax: 150,   // 스테이지 클리어: 50 + 스테이지 번호 × 10, 최대 150
    perStar: 30,                                       // 싱글 별 1개마다
    perStarAiMode: 30,                                 // AI 모드에서 이겨 얻은 별 1개마다 (0이면 없음)
    // 모드별 한 판 보상(2026-11-10, 처음 시작 기준 싱글 < 대결 < AI < 랭크): 싱글은 위 clear/star 그대로(1스테이지 60 + 별), 대결 80/30, AI 100/40 × 등급 배수, 랭크 120/40 × 상대 배수
    mode: { vs: { win: 80, lose: 30 }, ai: { win: 100, lose: 40, tierMul: [1, 1.15, 1.3, 1.5, 1.8] }, rank: { win: 120, lose: 40 } },
    // 랭크 상대 배수(아다마스·경험치에만): 1 + 상대 평균 티어 차이 × perTier + 상대 평균 점수 차이 × perRp, min~max
    oppMul: { perTier: 0.25, perRp: 0.001, min: 0.6, max: 2 },
    daily: { plays: 3, reward: 100 }                   // 일일 미션: 하루 3판 플레이
  },

  // 7. 아다마스 상점(영구 장비, 꾸미기 전용 — 어떤 모드에서도 능력치에 영향 없음)
  gearPrices: { common: 300, rare: 800, hero: 2000 },   // 전설은 별빛 결정(유료, 준비 중)
  gear: {
    outfit:    [ ['work', '견습 석공 작업복'], ['explore', '광맥 탐사복'], ['court', '궁정 세공사 예복'], ['king', '황금 돔 건축왕 예복'] ],
    wand:      [ ['oak', '참나무 지팡이'], ['amethyst', '자수정 지팡이'], ['star', '별지기 지팡이'], ['opal', '오팔 왕홀'] ],
    hammer:    [ ['steel', '강철 망치'], ['bronze', '청동 단조 망치'], ['obsidian', '흑요석 망치'], ['diamond', '다이아몬드 대망치'] ],
    gloves:    [ ['leather', '가죽 장갑'], ['silver', '은사 장갑'], ['silk', '진주 실크 장갑'], ['gauntlet', '아다마스 건틀릿'] ],
    telescope: [ ['brass', '놋쇠 망원경'], ['compass', '항해사 망원경'], ['astro', '천문대 망원경'], ['dragon', '황룡 망원경'] ],
    cape:      [ ['guild', '석공 길드 망토'], ['silk', '비단 여행 망토'], ['dancheong', '황룡사 단청 망토'], ['aurora', '오로라 망토'] ]
  },

  // 장비 연출이 켜지는 때
  // 디펜스 모드(옛 스토리 모드 v2, 2026-11-22 이름 story → defense)(사용자 2026-11-20 '갈아엎자', 참고 '안개항 연대기' · 같은 날 밤 보강): 나의 영지(격자 기지, 기기에 저장) + 원정(적의 섬 가운데 신호탑 부수기)
  defense: { stages: 16, timeMin: 180, timeMax: 600,                         // 원정 제한 시간: 1단계 3분 … 16단계 10분
    map: { radius: 230 },                                                  // 카메라가 보는 들판 반지름(세계 단위). 격자 12칸×30 = 360이 가로 화면에 꽉 차게
    // 병종: cost = 병력 소모(병영이 병력을 늘림) · hp 체력 · atk 초당 공격 · speed 걸음 · at = 에테르 성 레벨부터 · need = 있어야 하는 기지 · range = 사거리(없으면 근접) · splash = 범위(마나)
    // 공성 무기: bldMul = 건물(수비탑·신호탑)에 곱하는 공격, monMul = 몬스터에 곱하는 공격, meleeTaken = 근접 몬스터에게 물릴 때 받는 피해 배수(빨리 죽음)
    units: { soldier: { cost: 1, hp: 34,  atk: 7,  speed: 46, name: '검사',         at: 1, need: 'barracks' },
             spear:   { cost: 1, hp: 48,  atk: 10, speed: 42, name: '창병',         at: 2, need: 'barracks' },
             guard:   { cost: 2, hp: 110, atk: 16, speed: 30, name: '액스맨',       at: 4, need: 'barracks' },
             archer:  { cost: 1, hp: 22,  atk: 9,  speed: 40, name: '석궁병',       at: 1, need: 'archery', range: 70 },
             ranger:  { cost: 1, hp: 28,  atk: 12, speed: 44, name: '레인저(궁수)', at: 3, need: 'archery', range: 85 },
             mage:    { cost: 2, hp: 20,  atk: 16, speed: 34, name: '마법사',       at: 5, need: 'academy', range: 60, splash: 30 },
             siege:   { cost: 3, hp: 70,  atk: 14, speed: 22, name: '공성 무기',    at: 2, need: 'siege',   range: 55, bldMul: 3, monMul: 0.4, meleeTaken: 3 } },
    mana: { start: 20, max: 40, perCast: 1 },                             // 마법사 범위 공격 한 번에 perCast, 0이면 한 명만 맞힘. 파란 포션이 채운다
    // 나의 영지: grid×grid 칸, tile = 칸 한 변(세계 단위), 가운데 2×2는 에테르 성. start = 처음 자원(금화는 eco.gold, 보석 대리석은 eco.marble 공용), cap0 = 기본 병력, incomeCapMin = 떠나 있는 동안 쌓이는 수입 최대 분
    home: { grid: 12, tile: 30, cap0: 6, incomeCapMin: 480, start: { wood: 120, stone: 40, iron: 20, silver: 20 },
      // 건물: cost = 자원(gold 금화 · silver 은화 · iron 철광석 · wood 목재 · stone 석재 · marble 보석 대리석), sec = 건설 시간(초, 일꾼 1명이 맡음), res/rate = 분당 생산, cap = 병력 +, atkPct = 병사 공격 +%, part = 그림(parts/ 이름)
      buildings: { sawmill:  { name: '제재소',      cost: { gold: 40,  wood: 20 },                                sec: 20,  res: 'wood',   rate: 12, part: 'sawmill',   desc: '목재 +12/분' },
                   depot:    { name: '보급창',      cost: { gold: 60,  wood: 40 },                                sec: 30,  res: 'gold',   rate: 10, part: 'goldstore', desc: '금화 +10/분' },
                   market:   { name: '시장',        cost: { gold: 80,  wood: 40, stone: 20 },                     sec: 40,  res: 'silver', rate: 6,  part: 'gemstore',  gem: true, desc: '은화 +6/분' },
                   mine:     { name: '광산',        cost: { gold: 60,  wood: 60 },                                sec: 40,  res: 'iron',   rate: 5,  part: 'mine',      desc: '철광석 +5/분' },
                   quarry:   { name: '채석장',      cost: { gold: 50,  wood: 50 },                                sec: 30,  res: 'stone',  rate: 6,  part: 'quarry',    desc: '석재 +6/분' },
                   camp:     { name: '병영',        cost: { gold: 80,  wood: 60, stone: 30 },                     sec: 45,  cap: 4,                  part: 'infantry',  desc: '원정 병력 +4' },
                   barracks: { name: '보병소',      cost: { gold: 100, wood: 60, iron: 20 },                      sec: 60,                           part: 'barracks',  desc: '검사 · 창병 · 액스맨' },
                   archery:  { name: '궁병 훈련소', cost: { gold: 120, wood: 80, iron: 30, silver: 20 },          sec: 80,                           part: 'archery',   desc: '석궁병 · 레인저' },
                   academy:  { name: '마법학회',    cost: { gold: 150, wood: 80, silver: 40, stone: 40 },          sec: 90,                           part: 'academy',   gem: true, desc: '마법사' },   // gem = 보석 건물(아델 스킬) · big = 대형 건물(아델 스킬)
                   forge:    { name: '대장간',      cost: { gold: 90,  wood: 60, iron: 40 },                       sec: 50,                           part: 'herohall',  desc: '무기 손질 · Lv에 따라 효과' },
                   siege:    { name: '공성소',      cost: { gold: 200, wood: 120, iron: 60, stone: 60, silver: 40 }, sec: 120,                       part: 'forge',     big: true, desc: '공성 무기 · 건물에 강함' },
                   tower:    { name: '수비탑',      cost: { gold: 50,  wood: 50, stone: 30 },                     sec: 40,  atkPct: 10,              part: 'cannon',    desc: '병사 공격 +10%' } },
      // 에테르 성 Lv1~5: cost[k] = Lv k+1로 갈 때(자원 + 보석 대리석), sec[k] = 공사 시간(초), slots[k] = 그 레벨의 건물 자리 수
      castle: { cost: [null, { gold: 200, silver: 50, iron: 40, wood: 150, stone: 60, marble: 20 }, { gold: 400, silver: 100, iron: 80, wood: 300, stone: 120, marble: 40 }, { gold: 800, silver: 200, iron: 160, wood: 600, stone: 240, marble: 80 }, { gold: 1500, silver: 400, iron: 300, wood: 1000, stone: 400, marble: 150 }],
                sec: [0, 60, 120, 240, 480], slots: [5, 7, 9, 11, 14] },
      builders: { max: 5, marble: [0, 30, 60, 120, 240] },               // 일꾼(건설 슬롯): marble[n] = n명째를 n+1명으로 늘릴 때 보석 대리석. 처음 1명
    },
    // 병종 레벨(사용자 2026-11-21, 옛 병력 계급 대신): 병종마다 Lv1~max, 레벨마다 체력·공격 ×mul. 훈련 비용 = gold·silver·iron × 현재 Lv, 시간 = sec × 현재 Lv. tiers = 호칭이 바뀌는 Lv. 그 병종의 기지 Lv에 따라 최대 Lv = 1 + 2 × 기지 Lv
    ulv: { max: 7, mul: 1.12, gold: 60, silver: 15, iron: 10, sec: 30, tiers: [3, 5, 7] },
    titles: { soldier: ['검사', '기사', '팔라딘', '성기사단장'], spear: ['창병', '장창병', '창기사', '용창기사'], guard: ['액스맨', '도끼 전사', '광전사', '전쟁 군주'],
              archer: ['석궁병', '명사수', '철갑 석궁수', '바람의 저격수'], ranger: ['레인저', '숲의 추적자', '그림자 사냥꾼', '별의 궁수'], mage: ['마법사', '마도사', '위저드', '대마법사'],
              siege: ['공성 노포', '투석기', '화염 투석기', '에테르 대포'] },     // [Lv1, Lv3, Lv5, Lv7]
    bldLv: { max: 3 },                                                     // 기지 레벨(건물을 누르면 올림): 비용·시간 = 짓기 × 다음 Lv
    // 캐릭터 고유 스킬·패시브(디펜스 모드에서만, 사용자 2026-11-21)
    dskill: { lion: { buildMul: 1.3 }, adel: { buildMul: 1.3 }, bran: { mageTrain: 0.95 }, sena: { blindSec: 15, castleLv: [3, 4, 5] } },
    dpass:  { lion: { forgeLv: 3, meleeRate: 1.15 }, adel: { castleLv: 3, buildMul: 1.08 }, bran: { academyLv: 3, mages: 3, hp: 1.15, manaCost: 0.5 }, sena: { every: 300, show: 10 } },
    fog: { vision: 95, dim: 0.4 },                                         // 원정 안개: 내 병사 근처(vision)만 적 병력이 보이고 건물은 dim으로 흐리게
    // 원정(적의 섬): 스테이지 i(0부터)마다 수비탑 towers0+towersPer×i, 몬스터 mons0+monsPer×i, 신호탑 체력, 수비탑 체력·공격·발사 간격·사거리, 몬스터 체력·공격·걸음, aggro = 몬스터가 병사를 쫓는 거리
    // landFrom = 이 스테이지(0부터)부터는 해안이 아니라 육지 어디든 내림(사용자: 첫 판만 해안), landGap = 적 건물에서 이만큼(칸) 안에는 못 내림
    raid: { towers0: 2, towersPer: 0.5, mons0: 3, monsPer: 1, signalHp0: 150, signalHpPer: 40, towerHp0: 60, towerHpPer: 12, towerAtk0: 6, towerAtkPer: 1.2, towerRate: 1.1, towerRange: 95,
            monHp0: 22, monHpPer: 9, monAtk0: 5, monAtkPer: 1, monSpeed0: 26, monSpeedPer: 1.5, aggro: 150, landFrom: 1, landGap: 1.5 },
    stars: [1, 1, 1, 2, 2, 2, 2, 3, 3, 3],                                // 스테이지 난이도 별(1 쉬움 · 2 중간 · 3 어려움)
    reward: { adamas0: 60, adamasPer: 15, xp0: 30, xpPer: 6, failXp: 10, gold0: 100, goldPer: 20, wood0: 60, woodPer: 10 },  // 성공 보상: 아다마스·경험치·금화·목재(+i마다). 에테르 포인트는 스토리 재료라 디펜스에서 안 줌(사용자 2026-11-22 '전부 따로')
    life: { max: 5, refillMs: 3600000 },                                  // 디펜스 전용 생명(스토리 생명과 따로): 실패마다 −1, refillMs마다 +1
    potion: { gold: [30, 60, 120, 220, 400] } },                         // 디펜스 상점 포션 값(금화, 소·중소·중·중대·대) — 크기 i는 에테르 성 Lv i+1부터
  // 디펜스 모드 새 판(사용자 2026-11-22, design/defense-identity.md): 단판 로그라이트 타워 디펜스 — 1단계 시제품 '숲'. 처음 숫자는 Claude가 정함, 해 보며 조정
  defenseRun: { waves: 10, startGold: 220, castleHp: 20, earlyBonus: 20,          // 웨이브 수 · 판 안 시작 금화 · 에테르 성 체력(새어 들어온 마족만큼 깎임) · 싸우는 중 일찍 부르면 금화
    towers: { arrow:  { name: '화살탑', cost: 70,  range: 150, dmg: 9,  rate: 0.55, air: true,  splash: 0,  col: '#8fe08a' },   // rate = 쏘는 간격(초) · air = 하늘(날개 악마)도 맞힘
              magic:  { name: '마법탑', cost: 100, range: 135, dmg: 16, rate: 1.3,  air: true,  splash: 55, col: '#b48cff' },
              cannon: { name: '대포탑', cost: 120, range: 165, dmg: 34, rate: 2.1,  air: false, splash: 42, col: '#ffb070' } },
    towerUp: { mul: 1.5, cost: [0, 80, 140] }, towerHp: 220, sell: 0.6,               // 강화 Lv2·3 비용(피해 ×mul, 사거리 +10%) · 타워 체력(썩은 나무정령이 침) · 팔면 쓴 금화의 비율
    barracks: { name: '병영', cost: 90, cap: 5 },
    units: { soldier: { name: '검사', cost: 20, hp: 70, atk: 9, range: 20, speed: 62, train: 2.5, melee: true },   // 처음엔 검사·석궁병 둘, 나머지는 룬보석 상점에서 연다(rune = 여는 값은 runeShop.units)
             archer:  { name: '석궁병', cost: 25, hp: 40, atk: 8, range: 120, speed: 62, train: 3 },
             spear:   { name: '창병', cost: 30, hp: 90, atk: 11, range: 30, speed: 58, train: 3, melee: true },
             guard:   { name: '액스맨', cost: 40, hp: 140, atk: 15, range: 22, speed: 50, train: 3.5, melee: true },
             ranger:  { name: '레인저', cost: 35, hp: 45, atk: 12, range: 165, speed: 62, train: 3.2 },
             mage:    { name: '마법사', cost: 45, hp: 40, atk: 14, range: 130, speed: 58, train: 4, splash: 40 },
             siege:   { name: '공성 노포', cost: 60, hp: 60, atk: 42, range: 200, speed: 40, train: 5, splash: 45, rate: 2.4, ground: true } },   // rate = 공격 간격(초, 기본 1) · ground = 땅만
    enemies: { imp:    { name: '임프', hp: 28, speed: 72, atk: 4, gold: 3, leak: 1, col: '#ff7a7a', r: 9 },                 // leak = 성에 닿으면 깎는 체력
               brute:  { name: '마족 전사', hp: 130, speed: 34, atk: 10, gold: 8, leak: 2, armor: 0.3, col: '#a04a5a', r: 14 },
               wing:   { name: '날개 악마', hp: 55, speed: 52, atk: 6, gold: 6, leak: 1, fly: true, col: '#c86bd6', r: 11 }, // 길을 무시하고 성으로 곧장
               treant: { name: '썩은 나무정령', hp: 180, speed: 28, atk: 14, gold: 10, leak: 2, towerHit: true, col: '#6b8a4a', r: 15 }, // 숲 고유: 지나가며 타워를 침
               lavaJr: { name: '주니어 골렘', hp: 150, speed: 30, atk: 12, gold: 9, leak: 2, armor: 0.2, col: '#d8642a', r: 14, deathFire: { r: 45, sec: 4, dps: 12 } },   // 화산 고유(사용자 2026-11-23 '용암에서 나온 주니어 골렘'): 느리고 단단함, 쓰러지면 잠깐 불바닥(우리 편만 다침)
               scorp:  { name: '모래 전갈', hp: 70, speed: 58, atk: 8, gold: 6, leak: 1, col: '#c8964a', r: 11, burrow: { down: 2, up: 3 } },   // 사막 고유: 땅속에 숨는 동안 안 맞음(down초 숨고 up초 나옴)
               spirit: { name: '눈보라 정령', hp: 90, speed: 46, atk: 6, gold: 7, leak: 1, col: '#bfe6ff', r: 12, chill: { r: 100, mul: 1.6 } },  // 설원 고유: 곁의 타워가 mul배 느리게 쏨
               boss:   { name: '가시덩굴 마녀', hp: 2600, speed: 22, atk: 25, gold: 120, leak: 10, boss: true, col: '#2f8a4a', r: 26, vineEvery: 9, vineR: 150, vineSec: 3, reviveEvery: 13, revive: 3 },
               bossScorp: { name: '모래폭풍 전갈 군주', hp: 3400, speed: 24, atk: 28, gold: 150, leak: 10, boss: true, col: '#b07a2a', r: 27, diveEvery: 11, diveDmg: 90, diveStun: 3, stormEvery: 15, stormSec: 5, stormMul: 0.6 },  // 타워 밑에서 튀어나와 피해·마비 · 모래폭풍(타워 사거리 ×stormMul)
               bossYeti:  { name: '설산 예티 족장', hp: 4200, speed: 20, atk: 32, gold: 180, leak: 10, boss: true, col: '#e8f4ff', r: 29, ballEvery: 10, ballDmg: 170, roarEvery: 15, roarR: 170, roarSec: 2 },    // 눈덩이로 타워 · 포효로 병사·영웅 기절
               bossGolem: { name: '용암 골렘', hp: 5200, speed: 18, atk: 36, gold: 210, leak: 10, boss: true, col: '#c8461e', r: 30, fireEvery: 1, fireSec: 6, fireDps: 16, fireR: 40 },                         // 밟은 길이 불바닥(우리 편만 다침)
               bossKing:  { name: '마왕', hp: 7600, speed: 20, atk: 40, gold: 300, leak: 12, boss: true, col: '#5a1a7a', r: 31, phases: 3 } },   // 3단계: 마녀 → 전갈 군주 → 예티·골렘 기술을 차례로
    ultMax: 100, ultPerKill: 5, ultPerSec: 2,                                         // 궁극기 게이지
    rune: { perWave: 3, boss: 20, camp: 4, regionMul: 0.25 },                         // 판 끝 룬보석 = (막은 웨이브 × perWave + 보스 + 점령한 진지 × camp) × (1 + 지역 번호 × regionMul) × 어려움 배수
    regions: ['숲', '사막', '설원', '화산', '마왕성'],
    // 2단계(2026-11-22, 결정 54·40·41·37·49·50·51·61~63) ─────────
    regionDef: [ { uniq: ['treant'], boss: 'boss' }, { uniq: ['scorp'], boss: 'bossScorp' }, { uniq: ['spirit'], boss: 'bossYeti' },
                 { uniq: ['lavaJr'], boss: 'bossGolem' }, { uniq: ['treant', 'scorp', 'spirit', 'lavaJr'], boss: 'bossKing' } ],   // 지역마다 고유 마족·보스(마왕성은 앞 지역 고유 마족 넷)
    regionHp: 0.22,                                                                   // 지역 번호마다 마족 체력 +22%
    hard: { hp: 1.6, speed: 1.1, rune: 1.5 },                                         // 다섯 지역을 다 되찾으면 열리는 어려움 단계
    shop: { every: 3, repair: { cost: 50, hp: 5 }, bolt: 70, frost: 60, heal: 45, ally: 110, gem: 80 },   // 3·6·9웨이브를 막으면 열리는 판 안 상점(판 안 금화)
    camp: { n: [1, 2], hp: 520, hit: 12, hitEvery: 1.3, hitR: 120, slots: 2, mineGold: 5, mineEvery: 6 },   // 마족 진지: 부수면 건설 자리 +slots · 금광(mineEvery초마다 mineGold) · 가까운 병사·영웅을 침
    gems: { ruby: { name: '루비', el: '불', col: '#ff4060', burn: 0.35, sec: 3 },       // 타워에 끼우는 보석: burn = 타워 피해 × 비율을 초마다(불탐)
            sapphire: { name: '사파이어', el: '얼음', col: '#4a8cff', slow: 0.55, sec: 1.6 },   // 느려짐
            emerald: { name: '에메랄드', el: '독', col: '#2fd07a', poison: 0.25, sec: 5 } },    // 독(갑옷 무시)
    runeShop: { units: { spear: 30, guard: 40, ranger: 40, mage: 60, siege: 80 },     // 룬보석 상점: 병종 열기
                hero: [20, 35, 55, 80, 110], heroMul: 0.1,                            // 영웅 성장 Lv1~5 값 · Lv마다 체력·공격·스킬 +10%
                start: { gold: { add: 40, cost: [15, 25, 40, 60, 85] }, castle: { add: 3, cost: [20, 35, 55, 80, 110] }, reroll: { add: 1, cost: [25, 50, 90] } } } },   // 시작 금화 · 에테르 성 체력 · 카드 다시 뽑기
  // 보석 궁전 스킨(사용자 2026-11-22): 싱글 구간 마지막 단계(stages = 쉬움 10 · 중간 25 · 약간 어려움 40 · 고난이도 50 · 헬 60)를 처음 깨면 보석 궁전 Lv1~5 스킨.
  // 옥공 창고에서 디펜스 모드 에테르 성 모습으로 고른다(모습만, 능력 그대로). base = 스킨을 안 고를 때: 'level' 성 레벨에 맞는 궁전 그림 · 'castle' 작은 옛 성 그림
  palaceSkin: { stages: [20, 50, 80, 100, 120], base: 'level', lm: ['cheomseong', 'dabotap', 'geunjeongjeon', 'hwaseong', 'hwangnyongsa'] /* 2026-11-23 사용자: 스킨 Lv1~5 = 첨성대·다보탑·경복궁·수원 화성 장안문·황룡사 9층 목탑 */ },
  // 에테르 포인트(사용자 2026-11-17): 어느 모드든 판이 끝나면 받는다(따라 하기 제외). 캐릭터 레벨(리온·아델·브란·세나)과 마을 발판 숫자를 올리는 데 쓴다. 스토리 성공은 story.reward.ether
  // 싱글 젬·상점(사용자 2026-11-26): 젬은 싱글에서만 받고 싱글에서만 쓴다. gemClear + floor(단계×gemPerStage) + 별 × gemPerStar(별 3개 단계를 다시 깨도), 실패 gemFail + floor(단계×gemFailPerStage). 상점에서 묶음(packs)으로 사고, 쓰면 시작 점수 +score(목표 × maxRatio 구간 몫까지). packs = 상점 묶음
  // 싱글 방해 요소(사용자 2026-11-26): 스킬 조각 4종(kinds = 그 단계까지 나오는 종류 수, 원석 → 빛을 잃은 보석 → 에테르 에너지 → 반짝이는 별), pieceRate = 떨어지는 블록에 조각이 섞일 확률, stones = [이 단계까지, 줄 하나에 평균 원석 수](stoneFrom부터, 올라오는 줄 · 미리 쌓인 줄 한 줄 건너), rowMul = [이 단계까지, 가로줄로만 깬 보석 점수 배수](rowFrom부터). 같은 보석 4개 잇기는 그대로 100%
  singleObstacle: { stoneFrom: 11, stones: [[20, 1], [50, 1.5], [80, 2], [100, 2.5], [120, 3]], kinds: [[20, 1], [50, 2], [80, 3], [120, 4]], pieceRate: [[20, 0.15], [50, 0.2], [80, 0.25], [120, 0.3]], rowFrom: 21, rowMul: [[50, 0.6], [80, 0.5], [120, 0.4]] },
  singleShop: { gemClear: 10, gemPerStage: 0.25, gemPerStar: 5, gemFail: 2, gemFailPerStage: 0.05, score: 100, maxRatio: [[30, 0.3], [60, 0.5], [90, 0.7], [120, 0.85]],   /* [이 단계까지, 목표 점수 중 대리석으로 채울 수 있는 몫] (사용자 2026-11-26) */
    packs: [{ n: 10, cost: 10 }, { n: 50, cost: 40, tag: '20% 할인' }, { n: 100, cost: 70, tag: '30% 할인' }, { n: 250, cost: 150, tag: '40% 할인' }],
    clean: { cost: 15, names: { lion: '원석 망치', adel: '빛 되살리기', bran: '에테르 흡수', sena: '별 거두기' } } },   // 2026-11-27 사용자: 방해 조각 없애기 4종 — 판 중 버튼, 보드의 그 종류 조각을 모두 지움, 한 판에 종류마다 1번   // 2026-11-26 조정(사용자: 너무 어려움): 젬 = 클리어 10 + floor(단계×0.25) + 별×5 · 실패 2 + floor(단계×0.05), 묶음 대량 할인 키움
  etherMode: { single: { clear: 0, perStar: 0, fail: 0 }, ai: { win: 0, lose: 0 }, vs: { win: 0, lose: 0 }, rank: { win: 0, lose: 0 } },   // 2026-11-26 사용자: 에테르 포인트는 스토리 모드에서만 — 보드 모드는 모두 0(옛 값 싱글 5+별×2 · AI/대결 8/3 · 랭크 10/4)
  // 캐릭터 레벨(2026-11-13): 에테르 포인트를 경험치로 넣는다. 레벨 n에 필요한 누적 = curve×n×(n−1). 능력치는 레벨마다 더해지는 비율, 장비 칸은 레벨에 열린다
  character: { curve: 10, max: 30, stat: { atk: 0.04, spd: 0.02, dodge: 0.01, def: 0.03 },
               slots: [['투구', 1], ['장갑(좌)', 3], ['장갑(우)', 3], ['상의', 5], ['하의', 9], ['신발', 11]], feed: 10 },
  // 마을 길 개척(2026-11-13): 발판 [x, y, 필요 포인트] — 마을 지도 그림(1365×768) 좌표. 에테르 포인트로 채운다. padGold = 발판 하나를 채우면 금화 need×padGold
  // 마을 길 개척(2026-11-17 사용자 답): 발판 종류는 갈색·파랑 둘. 갈색 길 3 → 파랑 길 5 → 동굴 길 6(파랑 발판). 발판마다 숫자 0~perPad(20), 에테르 1포인트 = +1, 20이면 채움 → 다음 발판(갈색 20 → 파랑 1).
  // 파랑 발판이 되면 채운 발판 사이를 에테르의 기운(빛나는 선)이 잇는다. 좌표는 마을 지도(1365×768). padGold = 발판 하나를 채우면 주는 금화(0이면 없음). milestone.at = 그 길에 넣은 포인트 합
  // 마을 지도 · 보석의 성채(2026-11-26 사용자): 발판 19개(보이는 17 + 숨은 2). 발판 하나 = 갈색 1~perPad → 파랑 1~perPad, 에테르 1 = +1.
  // openAt = 발판이 이 숫자가 되면 다음 번호 발판이 열림. 파랑 perPad를 채우면 에테르의 마공석 + 보석 별자리 별 하나, padGold 금화 · padMarble 보석 대리석.
  // shield = 스토리 스테이지를 깼을 때 마을 지도 방패로 오는 에테르(별 1개 · 2개 · 3개). 스테이지마다 최대(마지막 값)까지 한 번만. hintStage = 처음 깨면 숨은 발판(18 · 19번)이 나타나는 스테이지
  village: { perPad: 20, openAt: 5, padGold: 20, padMarble: 0,   /* 옛 보석 대리석 없앰(2026-11-26) */ shield: [3, 5, 7], hintStage: [10, 18] },   // 2026-11-26 사용자: 스테이지 10(중간 보스 레드 오우거)을 깨면 숨은 발판 힌트
  // 생명(2026-11-11 · 2026-11-22 사용자: 스토리 모드에서 질 때 깎임, 디펜스는 따로 defense 생명). 실패마다 −1, refillMs마다 +1(최대 max). 0이면 스토리 모드엔 들어가도 스테이지는 못 시작
  life: { max: 5, refillMs: 3600000 },
  // 금화 일일 미션(2026-11-11): 하루 한 번 디펜스 스테이지 플레이 70 · 다른 모드 한 판 30
  gold: { daily: { defense: 70, other: 30 } },
  // 스토리 모드 RPG 모험(사용자 2026-11-22, plan.md 16번): 실시간 자동 전투 + 스킬 버튼, 대치형 한 화면, 네 명 파티, 웨이브 3.
  // 1단계 시제품 = 1장 스테이지 1. 캐릭터 능력은 여기 값 × 캐릭터 레벨(힘·속도·민첩·방어) × 장비 배수. 거리(range·speed·reach·radius·splash)는 화면 폭 900 기준 — 화면에 맞춰 늘고 준다.
  adventure: {
    party: {
      lion: { hp: 260, atk: 9,  rate: 1.1, range: 90,  role: 'tank' },              // 탱커: 몬스터가 먼저 노린다
      adel: { hp: 170, atk: 11, rate: 0.7, range: 130, role: 'melee' },             // 근접 연타
      bran: { hp: 120, atk: 8,  rate: 1.4, range: 520, role: 'mage', splash: 70 },  // 범위 마법(옆 적에게도 절반)
      sena: { hp: 130, atk: 9,  rate: 1.2, range: 560, role: 'ranged' }             // 원거리 별빛 화살
    },
    mp: { max: 40, regen: 1.5 },   // 브란 마나: 최대 · 초당 회복
    skills: {
      lion: { name: '파편 융기',   cd: 9,  reach: 170, stun: 2, dmg: 14, defUp: 0.5, defSec: 5 },
      adel: { name: '눈부신 광채', cd: 8,  reach: 240, blind: 5, hits: 5, hitMul: 0.8, hitGap: 0.14 },
      bran: { name: '광맥 소환',   cd: 7,  mp: 12, radius: 130, dmg: 34 },
      sena: { name: '별의 인도',   cd: 11, heal: 0.3, shield: 3 },
      joint: { name: '유성우', need: 4, dmg: 90 }   // 스킬 need번 쓰면 네 명 합동기
    },
    // 캐릭터별 궁극기(사용자 2026-11-25: "리온의 궁극기는 유성우가 아니야. 망치를 내려찍는 거야" — 이름은 Claude가 정함). 지금은 캐릭터 창에 보여 주기만, 전투 버튼·숫자는 다음 단계
    ult: {
      lion: { name: '대지의 망치', desc: '망치를 높이 들어 땅을 내려찍어 앞의 적 모두에게 큰 피해 · 잠깐 기절' },
      bran: { name: '에테르 폭발', desc: '땅속 에테르 에너지가 쏟아져 나와 넓은 범위에 큰 피해' },   // 사용자 2026-11-25 이름·설명 정함
      adel: { name: '프리즘 노바', desc: '보석에 모은 빛을 무지개 파장으로 터뜨려 앞의 적들을 꿰뚫음' },   // 사용자 2026-11-26: '프리즘'을 넣어 이름을 지어 달라 → 프리즘 노바(그림 adel-battle: 보석에서 뿜는 무지개 광선)
      sena: { name: '별빛의 유성우', desc: '하늘에서 별빛 유성이 쏟아져 적 모두에게 피해 · 파티 회복' },   // 사용자 2026-11-26 이름(설명은 임시)
      // 전투 숫자(2026-11-26 전투에 넣음): dmg = 적 모두에게(공격력 배수 반영) · stun/blind 초 · heal = 파티 최대 체력 비율
      need: 100, gain: { attack: 6, skill: 20, hurt: 3 },   // 궁극기 게이지: 기본 공격 +6 · 스킬 +20 · 맞을 때 +3, 100이면 쓸 수 있음
      fx: { lion: { dmg: 60, stun: 2 }, adel: { dmg: 52, blind: 3 }, bran: { dmg: 70 }, sena: { dmg: 46, heal: 0.15 } }
    },
    monsters: {
      goblin: { name: '고블린', hp: 46, atk: 6, rate: 1.1, speed: 110, range: 70, gem: 0.35, head: [80, -52] },   // gem: 쓰러질 때 젬(보석 원석) 떨어뜨릴 확률
      kobold: { name: '코볼트', hp: 40, atk: 7, rate: 0.9, speed: 135, range: 70, gem: 0.35 },   // 작고 빠른 도마뱀 전사(2026-11-26 스테이지 2부터)
      hobgoblin: { name: '홉고블린', hp: 70, atk: 9, rate: 1.2, speed: 100, range: 95, gem: 0.4 },
      orc: { name: '오크', hp: 95, atk: 12, rate: 1.4, speed: 90, range: 80, gem: 0.45 },
      ogre: { name: '오우거', hp: 150, atk: 16, rate: 1.8, speed: 70, range: 95, gem: 0.5 }   // 홉고블린·오크·오우거는 동작은 있고 스테이지는 아직(5~)
    },
    waveGap: 1.2,   // 웨이브 사이 쉬는 초
    firstStageFree: true,   // 첫 판(1장 스테이지 1을 처음 깨기 전) 패배는 생명 면제(사용자 2026-11-22)
    stages: [       // 1장 스테이지(2026-11-26 사용자: 1~4 들판 = 고블린 → 코볼트)
      { waves: [['goblin', 'goblin', 'goblin'], ['goblin', 'goblin', 'goblin', 'goblin'], ['goblin', 'goblin', 'goblin', 'goblin', 'goblin']],
        time: 90, reward: { gold: 60, adamas: 20, ether: 10, xp: 30, gemFirst: 2 } },   // time: 별 하나 조건(초)
      { waves: [['goblin', 'goblin', 'goblin', 'kobold'], ['goblin', 'kobold', 'goblin', 'kobold'], ['goblin', 'goblin', 'kobold', 'kobold', 'goblin']],
        time: 95, reward: { gold: 70, adamas: 22, ether: 10, xp: 34, gemFirst: 2 } },
      { waves: [['kobold', 'kobold', 'kobold'], ['kobold', 'goblin', 'kobold', 'kobold'], ['kobold', 'kobold', 'goblin', 'kobold', 'kobold']],
        time: 95, reward: { gold: 80, adamas: 25, ether: 10, xp: 38, gemFirst: 3 } },
      { waves: [['goblin', 'kobold', 'goblin', 'kobold'], ['kobold', 'kobold', 'goblin', 'goblin', 'kobold'], ['goblin', 'kobold', 'kobold', 'goblin', 'kobold', 'goblin']],
        time: 100, reward: { gold: 95, adamas: 30, ether: 10, xp: 44, gemFirst: 3 } }
    ]
  },
  fx: {
    capeRushAt: 0.85,     // 내 궁전 진척이 이 비율을 넘으면 막판 러시(망토가 휘날림)
    capeRushBattleSec: 60 // 대전에서 남은 시간이 이 초 아래면 막판 러시
  }
};
