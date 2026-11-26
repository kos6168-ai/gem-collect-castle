# 디펜스 모드 그림 — ChatGPT 프롬프트 (2026-11-24)

순서: **대륙 맵 → 지역별 맵 → 필드·건물별 → 영웅(3D) → 마족(3D)**.
프롬프트는 그림 품질과 스타일을 고르게 맞추려고 영어로 썼어요. 각 항목 위에 한국어로 무엇을 만드는지 적었습니다.

---

## 0. 먼저 읽기 — 쓰는 법

1. **한 대화창에서 이어서 만드세요.** 새 대화를 열면 스타일이 달라져요. 첫 메시지로 아래 「공통 스타일」을 보내고, 그다음부터 항목 프롬프트를 하나씩 보내면 됩니다.
2. **한 번에 한 장.** 마음에 안 들면 "같은 스타일로 다시, ○○만 바꿔서"라고 고쳐 달라고 하세요.
3. **글자 넣지 않기.** 지역 이름·버튼 글은 게임 코드가 한국어로 얹습니다.
4. **투명 배경.** 건물·장식·캐릭터·마족은 "transparent background PNG"로 받아요. 투명이 안 되면 단색(초록) 배경으로 받아 주시면 제가 잘라 냅니다.
5. **비율.** 대륙·지역 그림은 가로 16:9, 땅·길 무늬는 정사각형 1:1, 건물·캐릭터는 1:1입니다.
6. **영웅은 지금 그림을 같이 올리세요.** `gcc-asset/(캐릭터 프로필)그림 이미지/lion.jpg · adel.jpg · bran.jpg · sena.jpg`를 첨부하면 얼굴과 옷이 지금 캐릭터와 같게 나와요.
7. **저장할 곳**(받으면 여기에 넣어 주세요. 게임 연결은 제가 합니다):

| 그림 | 폴더 · 파일 이름 예 |
|---|---|
| 대륙 맵 | `gcc-asset/Defense/Map/continent.png` |
| 지역 대표 그림 | `gcc-asset/Defense/Region/forest-card.png` (desert · snow · volcano · demon) |
| 땅 무늬 · 길 무늬 | `gcc-asset/Defense/Region/forest-ground.png` · `forest-path.png` |
| 장식 소품 시트 | `gcc-asset/Defense/Region/forest-props.png` |
| 건물 | `gcc-asset/Defense/Build/tower-arrow.png` · `tower-magic.png` · `tower-cannon.png` · `barracks.png` · `castle.png` · `camp.png` · `mine.png` · `slot.png` |
| 영웅 | `gcc-asset/Defense/Hero/lion-sheet.png` · `lion-battle.png` … |
| 마족 | `gcc-asset/Defense/Monster/imp.png` … `boss-king-1.png` … |

> 디펜스는 **판마다 지도가 새로 만들어져요**(결정 6). 그래서 길이 그려진 완성 지도 한 장이 아니라 **땅 무늬 + 길 무늬 + 장식 + 건물**을 따로 받아서 게임이 매번 조립합니다.

### 공통 스타일 (대화창 첫 메시지로 보내기)

```
For every image in this conversation, use this exact art direction:
Stylized 3D fantasy game art for a mobile tower-defense strategy game, rendered like a polished hand-painted 3D diorama (soft PBR materials, gentle ambient occlusion, subtle rim light). 2.5D isometric camera looking down at about 45 degrees. Warm sunlight from the top-left, soft shadows falling to the bottom-right. Rich jewel-tone palette — amethyst purple, sapphire blue, emerald green, ruby red — with polished gold trim accents; humans and their buildings feel bright, crafted and gem-studded, demons feel dark violet, crimson and corrupted. Slightly chunky, friendly proportions, crisp readable silhouettes that still read at small size on a phone. Clean, high detail, not gory, suitable for all ages.
Never include text, letters, numbers, UI, logos or watermarks.
World: the fantasy land of Ermion, where gem-carvers build with ether drawn from gemstones; a demon army has invaded and the heroes defend the Ether Castle.
Reply "OK" and wait for my next prompt.
```

---

## 1. 대륙 맵 — 에르미온 전체 (지역 고르기 화면 배경)

```
A wide 16:9 overview map of the continent of Ermion as a 2.5D isometric diorama floating above a sea of soft clouds. Five clearly separated regions connected by one winding road that runs from the bottom-left to the top-right:
1) a lush green forest of giant ancient trees,
2) a golden desert of dunes and sandstone ruins,
3) a snowy mountain field with pine trees and a frozen lake,
4) a volcanic land of black basalt cliffs and glowing lava rivers,
5) the Demon King's castle on a dark purple corrupted plateau with jagged obsidian spires and violet storm clouds.
At the start of the road (bottom-left) stands the bright human stronghold, the Ether Castle, with white stone walls, gold trim and a tall glowing sapphire crystal spire.
Dark purple corruption spreads outward from the Demon King's castle and stains the edges of every region.
Keep generous empty sky/space above each region for UI labels. Epic but friendly mood. No text.
```

변형(선택): 되찾은 지역은 코드로 밝게 보여 줄 수 있어요. 그래도 그림으로 받고 싶으면 아래를 보내세요.
```
Same map, same camera and composition, but with all purple corruption removed — every region is bright, healthy and peaceful, the Demon King's castle is ruined and dark.
```

---

## 2. 지역별 맵

지역마다 세 장을 받아요.
- **ⓐ 대표 그림**: 지역 카드·로딩 화면(16:9)
- **ⓑ 땅 무늬**: 게임 바닥에 반복해서 깔 정사각형, 이음매 없이
- **ⓒ 길 무늬**: 마족이 걷는 길에 깔 정사각형, 이음매 없이

### 2-1. 숲 (보스: 가시덩굴 마녀)
ⓐ
```
16:9 2.5D isometric panorama of a lush ancient forest region of Ermion under demon occupation. Giant mossy trees, wildflowers, sunbeams through the canopy, a dirt road winding through clearings. In the background, the Thorn Witch's lair: a huge dead tree strangled by black thorny vines that glow faint purple, with purple mist creeping onto the road. Wooden human watchtowers along the road. No characters, no text.
```
ⓑ
```
Seamless tileable top-down ground texture, 1:1 square, for a forest region: short lush grass with clover patches, tiny white and yellow wildflowers, a few small pebbles, subtle light and dark grass variation. Flat even lighting, no objects, no shadows of trees, no path. The texture must tile perfectly on all four edges with no visible seams.
```
ⓒ
```
Seamless tileable top-down path texture, 1:1 square: packed warm brown earth road with small embedded pebbles and faint wheel ruts. Flat even lighting, no grass edges, no objects. Must tile perfectly on all four edges.
```

### 2-2. 사막 (보스: 모래폭풍 전갈 군주)
ⓐ
```
16:9 2.5D isometric panorama of a golden desert region of Ermion under demon occupation. Rolling dunes, half-buried sandstone ruins with carved gem sockets, cacti and a small oasis. In the background, the Sandstorm Scorpion Lord's lair: a canyon whose rock formations form a giant scorpion tail, wrapped in a swirling sandstorm. A pale sand road snakes between the dunes. No characters, no text.
```
ⓑ
```
Seamless tileable top-down ground texture, 1:1 square, for a desert: warm golden sand with soft wind ripples, a few tiny dry grass tufts and scattered small stones. Flat even lighting, no objects, no path. Must tile perfectly on all four edges.
```
ⓒ
```
Seamless tileable top-down path texture, 1:1 square: a pale, firmly packed sand road with flat sandstone slabs and small gravel, lighter than the surrounding desert sand. Flat even lighting. Must tile perfectly on all four edges.
```

### 2-3. 설원 (보스: 설산 예티 족장)
ⓐ
```
16:9 2.5D isometric panorama of a snowy mountain field region of Ermion under demon occupation. Snow-covered pine forests, a frozen blue lake, icy rocks, soft falling snow. In the background, the Yeti Chieftain's cave in a snowy cliff, marked with bone and ice totems. A trampled snow road leads toward it. Cool blue and white palette with warm lantern light from human outposts. No characters, no text.
```
ⓑ
```
Seamless tileable top-down ground texture, 1:1 square: fresh snow with soft blue shadows, small ice patches and a few frosted grass tips. Flat even lighting, no objects, no path. Must tile perfectly on all four edges.
```
ⓒ
```
Seamless tileable top-down path texture, 1:1 square: a trampled snow road with grey-blue stepping stones and icy footprints, darker than fresh snow so it reads clearly. Flat even lighting. Must tile perfectly on all four edges.
```

### 2-4. 화산 (보스: 용암 골렘)
ⓐ
```
16:9 2.5D isometric panorama of a volcanic region of Ermion under demon occupation. Black basalt cliffs, rivers of glowing orange lava, ash drifting in a red-orange sky, a smoking volcano. In the background, the Lava Golem's crater forge, glowing from within. A road of cooled dark lava stone winds between the lava rivers. No characters, no text.
```
ⓑ
```
Seamless tileable top-down ground texture, 1:1 square: dark cracked basalt rock with thin faintly glowing orange cracks, ash dust and small obsidian shards. Keep the glow subtle so units stay readable on top. Flat even lighting, no objects, no path. Must tile perfectly on all four edges.
```
ⓒ
```
Seamless tileable top-down path texture, 1:1 square: a road of smooth cooled grey-brown lava stone slabs, slightly lighter than the basalt ground, no glowing cracks. Flat even lighting. Must tile perfectly on all four edges.
```

### 2-5. 마왕성 (보스: 마왕)
ⓐ
```
16:9 2.5D isometric panorama of the Demon King's castle region of Ermion. A dark purple corrupted plateau, jagged obsidian spires, glowing amethyst crystal veins in the ground, violet storm clouds and lightning. In the background, the Demon King's castle: a huge black-and-crimson fortress with horned towers and a burning violet gate. An obsidian slab road leads to the gate. Menacing but not gory. No characters, no text.
```
ⓑ
```
Seamless tileable top-down ground texture, 1:1 square: dark violet stone ground with softly glowing amethyst crystal veins and a few small purple crystal shards. Keep it dark but not black so units stay readable. Flat even lighting, no objects, no path. Must tile perfectly on all four edges.
```
ⓒ
```
Seamless tileable top-down path texture, 1:1 square: a road of dark obsidian slabs with thin violet-glowing seams, slightly lighter than the ground. Flat even lighting. Must tile perfectly on all four edges.
```

---

## 3. 필드·건물별

모두 **같은 각도(45° 내려다봄)·같은 빛(왼쪽 위)·투명 배경**으로 받아요. 여러 개를 한 장에 받을 때는 칸 사이를 넉넉히 띄워 달라고 했어요(제가 하나씩 잘라 씁니다).

### 3-1. 지역 장식 소품 (지역마다 한 장, 6개)
```
One image containing 6 separate decoration props for the [FOREST] region, arranged in a 3x2 grid with generous empty spacing between them, each fully visible, same 2.5D isometric 45-degree view, transparent background, soft contact shadow only:
[FOREST]: 2 different round leafy trees, 1 mossy boulder, 1 flowering bush, 1 tree stump with mushrooms, 1 small pond with lily pads.
No text.
```
`[FOREST]` 자리와 목록만 바꿔서 지역마다 보내세요.
- **DESERT**: 2 different cacti, 1 sandstone boulder, 1 half-buried ruined pillar, 1 animal skull on sand, 1 dry thorn bush
- **SNOW**: 2 different snow-covered pine trees, 1 icy boulder, 1 snowdrift with frozen bush, 1 ice crystal cluster, 1 abandoned sled
- **VOLCANO**: 2 black basalt rocks with glowing cracks, 1 small lava pool, 1 burnt dead tree, 1 steaming vent, 1 obsidian shard cluster
- **DEMON**: 2 obsidian spires, 1 glowing amethyst crystal cluster, 1 horned skull totem, 1 cracked violet rock, 1 thorny dark shrub

### 3-2. 건설 자리 (빈 자리)
```
A single empty building spot: a round flat stone foundation pad with gold inlay and a faint sapphire-blue glowing rune circle on top, slightly raised above the ground. 2.5D isometric 45-degree view, transparent background, no building on it, no text.
```

### 3-3. 에테르 성 (기본 모습)
```
The Ether Castle, the human stronghold the player defends: white stone walls with gold trim, four slender towers with sapphire-blue roofs, a central keep topped by a tall floating sapphire crystal spire that glows softly, gem-studded banners in blue and gold, a grand gate facing the bottom-left. Majestic but compact so it fits on a map. 2.5D isometric 45-degree view, transparent background, no text.
```
(싱글 모드에서 얻는 보석 궁전 스킨은 이미 그림이 있어서, 이건 스킨을 안 고를 때의 기본 모습이에요.)

### 3-4. 화살탑 Lv1 · Lv2 · Lv3
```
One image with 3 versions of the same human Arrow Tower, left to right Level 1, Level 2, Level 3, generous spacing, transparent background, same 2.5D isometric 45-degree view:
Level 1: a simple wooden watchtower on a stone base with a pointed wooden roof and an archer platform.
Level 2: taller, stone lower half, reinforced wood, a mounted crossbow, small green gem on the roof.
Level 3: tall elegant stone-and-gold tower with a large ballista, emerald gem finial, blue-and-gold banner.
Each level clearly bigger and more ornate than the last. No text.
```

### 3-5. 마법탑 Lv1 · Lv2 · Lv3
```
One image with 3 versions of the same human Magic Tower, left to right Level 1, Level 2, Level 3, generous spacing, transparent background, same 2.5D isometric 45-degree view:
Level 1: a slim stone tower with an open top holding a small floating amethyst crystal.
Level 2: taller tower with gold rings orbiting a bigger glowing amethyst crystal.
Level 3: majestic spiral tower with runes, a large radiant amethyst crystal with floating shards and soft purple light.
No text.
```

### 3-6. 대포탑 Lv1 · Lv2 · Lv3
```
One image with 3 versions of the same human Cannon Tower, left to right Level 1, Level 2, Level 3, generous spacing, transparent background, same 2.5D isometric 45-degree view:
Level 1: a short round stone bastion with one bronze cannon.
Level 2: thicker bastion with iron bands and a bigger bronze cannon decorated with a ruby.
Level 3: heavy fortified bastion with gold trim and a large ornate cannon with a glowing ruby core.
Cannons point toward the bottom-left. No text.
```

### 3-7. 병영
```
A human barracks building where soldiers train: a sturdy timber-and-stone hall with a steep purple tiled roof, a training yard with a weapon rack and a straw target, blue-and-gold banners. 2.5D isometric 45-degree view, transparent background, no people, no text.
```

### 3-8. 마족 진지 (섬 위, 부서지기 전)
```
A demon camp on a small round island surrounded by a ring of water, with a short wooden bridge on one side. On the island: a jagged dark purple war tent with spikes, a crimson demon banner, bone and obsidian fences, faint violet corruption on the ground. Menacing but not gory. 2.5D isometric 45-degree view, transparent background, no creatures, no text.
```

### 3-9. 점령한 땅 (금광)
```
The same small round island with the ring of water and wooden bridge, now reclaimed by humans: green grass, a small gold mine entrance in a rocky mound with glittering gold ore and a mine cart, a blue-and-gold human flag. 2.5D isometric 45-degree view, transparent background, no people, no text.
```

### 3-10. (선택) 타워 보석 3종
```
Three faceted gemstones for socketing into towers, left to right: a ruby with a tiny inner flame, a sapphire with frost sparkles, an emerald with a faint green poison swirl. Brilliant cut, glossy, gold prong setting, generous spacing, transparent background, no text.
```

### 3-11. (선택) 리온의 보석 성벽 (궁극기)
```
A short wall segment made of large stacked sapphire and amethyst crystal blocks with gold seams, glowing softly, built across a road. 2.5D isometric 45-degree view, transparent background, no text.
```

---

## 4. 영웅 — 3D (리온 · 아델 · 브란 · 세나)

영웅마다 두 장을 받아요.
- **ⓐ 캐릭터 시트**: 앞·옆·뒤 세 방향(디자인 기준)
- **ⓑ 전투 자세**: 게임 각도 45°, 스킬을 쓰는 순간

**지금 캐릭터 그림을 꼭 첨부하세요.**

### 4-1. 리온 — 견습 석공 · 근접 탱커 (스킬 내리치기 · 궁극기 보석 성벽)
ⓐ
```
Use the attached image as the exact character design reference (face, hair, outfit, colors). Create a stylized 3D character model of LEON, a young apprentice stonemason hero: sturdy and brave, cloth bandana, practical leather work clothes with gold-stitched details, a heavy stone-and-gold mason's hammer. Character turnaround sheet: front view, side view, back view, full body, standing relaxed, evenly spaced, transparent background. Chunky friendly mobile-game proportions, high quality 3D render. No text.
```
ⓑ
```
Same 3D character LEON, in-game view: 2.5D isometric 45-degree camera, full body, mid-action slamming his hammer into the ground, a ring of golden shockwave and flying stone chips around him. Facing the bottom-left. Transparent background, no text.
```

### 4-2. 아델 — 세공사 · 지원 (스킬 보석 함정 · 궁극기 프리즘 광선)
ⓐ
```
Use the attached image as the exact character design reference (face, hair, outfit, colors). Create a stylized 3D character model of ADEL, a skilled gem-jeweler heroine: elegant, clever, pink and rose-gold outfit with a jeweler's apron, a gem held in one hand and a fine engraving brush/tool in the other, small magnifying monocle. Character turnaround sheet: front, side, back views, full body, evenly spaced, transparent background. Chunky friendly mobile-game proportions, high quality 3D render. No text.
```
ⓑ
```
Same 3D character ADEL, in-game view: 2.5D isometric 45-degree camera, full body, raising a large faceted gem that splits sunlight into a brilliant rainbow prism beam shooting forward. Facing the bottom-left. Transparent background, no text.
```

### 4-3. 브란 — 광맥술사 · 범위 마법 (스킬 마나 흡수 · 궁극기 에테르 폭풍)
ⓐ
```
Use the attached image as the exact character design reference (face, hair, outfit, colors). Create a stylized 3D character model of BRAN, a young male ore-vein mage (not a dwarf): calm and focused, deep blue hooded robe with a short cape, leather glove and sleeve wraps, a tall staff topped with a glowing blue crystal, a gem-bound spellbook at his belt. Character turnaround sheet: front, side, back views, full body, evenly spaced, transparent background. Chunky friendly mobile-game proportions, high quality 3D render. No text.
```
ⓑ
```
Same 3D character BRAN, in-game view: 2.5D isometric 45-degree camera, full body, staff raised high, summoning a swirling blue-white ether storm with crackling crystal shards around him. Facing the bottom-left. Transparent background, no text.
```

### 4-4. 세나 — 별지기 · 원거리 (스킬 별빛 저격 · 궁극기 유성우)
ⓐ
```
Use the attached image as the exact character design reference (face, hair, outfit, colors). Create a stylized 3D character model of SENA, a star-watcher heroine (not a witch): graceful and pure, elf-like gentle features, gold and midnight-blue outfit with star embroidery, a brass telescope, a star compass and a small satchel. Character turnaround sheet: front, side, back views, full body, evenly spaced, transparent background. Chunky friendly mobile-game proportions, high quality 3D render. No text.
```
ⓑ
```
Same 3D character SENA, in-game view: 2.5D isometric 45-degree camera, full body, aiming her telescope like a weapon as a sharp beam of golden starlight fires from it, small meteors streaking in the sky above. Facing the bottom-left. Transparent background, no text.
```

---

## 5. 마족 — 3D

모두 **걷는 자세 · 왼쪽 아래를 봄 · 45° · 투명 배경**이에요. 게임에서 작게 보이니 실루엣이 또렷해야 합니다. 무섭지만 잔인하지 않게 했어요.

공통 꼬리말(모든 마족 프롬프트 끝에 이미 넣어 두었어요):
`Stylized 3D monster model, full body, walking pose facing the bottom-left, 2.5D isometric 45-degree view, transparent background, menacing but not gory, readable silhouette at small size, no text.`

### 5-1. 기본 마족 (모든 지역)
**임프** — 작고 빠름
```
IMP: a small, fast, mischievous red demon with stubby horns, a long thin tail, tiny bat ears and a toothy grin, holding a short trident, leaning forward as if sprinting. Stylized 3D monster model, full body, walking pose facing the bottom-left, 2.5D isometric 45-degree view, transparent background, menacing but not gory, readable silhouette at small size, no text.
```
**마족 전사** — 느리고 튼튼함
```
DEMON WARRIOR: a big, slow, heavily armored demon foot soldier in dark crimson-and-iron plate armor with curved horns through the helmet, a large jagged shield and a heavy cleaver. Stylized 3D monster model, full body, walking pose facing the bottom-left, 2.5D isometric 45-degree view, transparent background, menacing but not gory, readable silhouette at small size, no text.
```
**날개 악마** — 길을 무시하고 날아옴
```
WINGED DEMON: a lean violet demon with large leathery bat wings spread wide, clawed hands and a whip-like tail, flying above the ground. Flying pose facing the bottom-left with a soft shadow far below. Stylized 3D monster model, 2.5D isometric 45-degree view, transparent background, menacing but not gory, readable silhouette at small size, no text.
```

### 5-2. 지역 고유 마족
**썩은 나무정령** (숲) — 타워를 침
```
ROTTEN TREANT: a hulking walking tree corrupted by demon magic, cracked dark bark, glowing purple eyes in a hollow face, moss and black thorny vines, heavy root-like arms raised to smash buildings. Stylized 3D monster model, full body, walking pose facing the bottom-left, 2.5D isometric 45-degree view, transparent background, menacing but not gory, readable silhouette at small size, no text.
```
**모래 전갈** (사막) — 땅속에 숨음
```
SAND SCORPION: a desert scorpion monster the size of a dog, sandy-gold armored shell with dark crimson markings, raised stinger tail, half its body bursting out of a little mound of sand. Stylized 3D monster model, full body, walking pose facing the bottom-left, 2.5D isometric 45-degree view, transparent background, menacing but not gory, readable silhouette at small size, no text.
```
**눈보라 정령** (설원) — 곁의 타워를 느리게
```
BLIZZARD SPIRIT: a floating ghostly spirit made of swirling snow and icy wind, pale blue glowing core, icicle claws, a trail of snowflakes and frost aura around it. Floating pose facing the bottom-left. Stylized 3D monster model, 2.5D isometric 45-degree view, transparent background, menacing but not gory, readable silhouette at small size, no text.
```
**주니어 골렘** (화산) — 용암에서 나온 작은 골렘, 쓰러지면 불바닥
```
JUNIOR LAVA GOLEM: a small, stocky golem freshly risen from lava, body of dark cooled basalt chunks held together by glowing orange molten cracks, a little cute but dangerous, dripping tiny lava drops, slow heavy steps. Stylized 3D monster model, full body, walking pose facing the bottom-left, 2.5D isometric 45-degree view, transparent background, menacing but not gory, readable silhouette at small size, no text.
```

### 5-3. 보스
**가시덩굴 마녀** (숲 보스)
```
BOSS — THORN WITCH: a tall sinister forest witch whose lower body merges into a mass of black thorny vines, a cloak of dark leaves, a crown of thorns, glowing green-purple eyes, one hand summoning thorn vines from the ground, the other raising dark necromantic light. Large boss scale, imposing presence. Stylized 3D monster model, full body, facing the bottom-left, 2.5D isometric 45-degree view, transparent background, menacing but not gory, no text.
```
**모래폭풍 전갈 군주** (사막 보스)
```
BOSS — SANDSTORM SCORPION LORD: a giant armored scorpion king with a golden-bronze carapace and a crown-like crest, massive pincers, a huge stinger tail, a swirling sandstorm wrapping around its legs. Large boss scale. Stylized 3D monster model, full body, facing the bottom-left, 2.5D isometric 45-degree view, transparent background, menacing but not gory, no text.
```
**설산 예티 족장** (설원 보스)
```
BOSS — YETI CHIEFTAIN: a huge white-furred yeti tribal chieftain with icy blue horns, bone-and-ice totem jewelry, a frost-crusted club, holding a giant snowball overhead ready to throw, breath steaming. Large boss scale. Stylized 3D monster model, full body, facing the bottom-left, 2.5D isometric 45-degree view, transparent background, menacing but not gory, no text.
```
**용암 골렘** (화산 보스)
```
BOSS — LAVA GOLEM: a colossal golem of black basalt boulders bound by rivers of glowing molten lava, a furnace-like core in its chest, footprints that leave burning lava on the ground. Large boss scale. Stylized 3D monster model, full body, walking pose facing the bottom-left, 2.5D isometric 45-degree view, transparent background, menacing but not gory, no text.
```
**마왕** (마왕성 보스, 3단계 — 단계마다 한 장)
```
BOSS — DEMON KING, phase 1: a tall regal demon king in black-and-crimson armor with a horned crown, a flowing violet cape and a dark greatsword, calm and arrogant. Large boss scale. Stylized 3D monster model, full body, facing the bottom-left, 2.5D isometric 45-degree view, transparent background, menacing but not gory, no text.
```
```
Same DEMON KING, phase 2: his armor cracks open with glowing violet light, sand and thorny vines swirl around him (he channels the powers of the defeated Thorn Witch and Scorpion Lord), his wings start to unfurl. Same camera, transparent background, no text.
```
```
Same DEMON KING, phase 3 (final form): fully transformed, larger, huge burning wings, ice and lava energy erupting from his body (channeling the Yeti Chieftain and Lava Golem), eyes blazing. Same camera, transparent background, menacing but not gory, no text.
```

---

받으신 그림은 위 표의 폴더에 넣어 주세요. 게임에 연결하는 일(자르기·크기·위치·투명 처리)은 제가 합니다.
