---
target: 스토리 모드 화면
total_score: 23
max_score: 40
na_heuristics: 
p0_count: 1
p1_count: 3
target_identity: "file:C:\\Users\\kos61\\my-game\\보석_조각가(Gem_Collect_Castle)\\gem-collect-castle.html"
target_fingerprint: "sha256:69cf763551bbd3ee88ff28bf7e9b9d2f4cbcee741621fb93fcc389e06c990388"
target_path: "C:\\Users\\kos61\\my-game\\보석_조각가(Gem_Collect_Castle)\\gem-collect-castle.html"
timestamp: 2026-11-22T11-50-12Z
slug: gem-collect-castle-html
---
# 스토리 모드 디자인 점검 (critique) — Method: dual-agent

대상: 스토리 모드(월드맵 허브 · 레벨 창 · 젬 창고 · NPC 퀘스트 · 스토리 도감 · 모험 전투 story-adventure.js), 휴대폰 844×390 · PC 1280×720.

## 점수 23/40 (보통)
1 상태 3 · 2 실제 세계 2 · 3 통제 3 · 4 일관성 1 · 5 실수 예방 2 · 6 알아보기 3 · 7 유연성 1 · 8 미니멀 2 · 9 오류 회복 3 · 10 도움말 2

## 이 게임다운가
절반. 허브(에르미온 월드맵·양피지 패·꿀빛 시작 버튼)는 이 세계 것. 흰 시스템 창과 벡터 전투 배경은 어느 게임에나 있을 법함. 전투·승리가 가장 덜 이 게임답다.
검사기: html 456건(design-system 396 — DESIGN.md를 오늘 만들어 근거 약함), 스토리 실문제: 스킬 이름 9.9px, 에테르 10.9px, 금빛 부제 4.1:1, Lv 배지 3.1:1, h2→h4. 나머지 61건은 디펜스·보드. story-adventure.js 32건 모두 design-system.

## 우선 문제
1. [P0] 지도 거품 상태 거꾸로(1~15 회색, 19~45 컬러), 그림 속 숫자·'Back' — 거품을 코드로 분명히(열림 가넷+금테/잠김 백랍+자물쇠), 1장 밖 안개, 숫자 없는 지도 그림. clarify + polish
2. [P1] '나가기' 파랑 · '닫기' 창마다 다름 — 나가기·닫기 무색, 금색은 모험·에테르 넣기·월드맵만. polish
3. [P1] 전투 배경 임시물 · 데미지 숫자 겹침 · 원근(브란>리온) · PC 리온/고블린 겹침 — 들판 그림(전까지 월드맵 흐리게). bolder
4. [P1] 승리 창 흰 시스템 창, 휴대폰 잘림, ★ 글자, 다음 스테이지 없음 — 밤 벨벳 창·보상 칩 2열·별 연출·다음 스테이지. delight + layout
5. [P2] 작은 글자·금색 대비·알약 34px — 최소 11~12px, 알약 44px, 밝은 바탕 금 글자 진하게. typeset + adapt

## 사용자 유형
한 손: 알약 34px, 포션 왼쪽·스킬 오른쪽 아래. 처음: 회색 거품=잠김으로 읽음, 빈 창, 포션 안내 1.6초. 퍼즐 유저: 퍼즐→모험 연결이 안 보임, 17초 별 셋.

## 작은 관찰
도감 고블린 머리 없음 · 첫 판 전 규칙 안내 없음(onboard) · 다이아 칩만 흰 바탕 · 승리 창 뒤 일시정지 버튼 · h2→h4

## 질문
스토리의 자기 색(가넷)은 어디에? · 빈 젬 창고·NPC 퀘스트를 첫 줄에? · 플레이어의 결정이 가장 크게 보이는가?
