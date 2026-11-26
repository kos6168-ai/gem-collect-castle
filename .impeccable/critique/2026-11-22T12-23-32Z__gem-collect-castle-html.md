---
target: 스토리 모드 화면
total_score: 24
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 3
target_identity: "file:C:\\Users\\kos61\\my-game\\보석_조각가(Gem_Collect_Castle)\\gem-collect-castle.html"
target_fingerprint: "sha256:e1a0a52f9436afc88d29ba08a6d823f9fe3eab0013b48d4d897dc04592b841ec"
target_path: "C:\\Users\\kos61\\my-game\\보석_조각가(Gem_Collect_Castle)\\gem-collect-castle.html"
timestamp: 2026-11-22T12-23-32Z
slug: gem-collect-castle-html
---
# 스토리 모드 다시 점검 — Method: dual-agent — 24/40 (첫 점검 23/40)
상태 3 · 실제 세계 2 · 통제 3 · 일관성 2 · 실수 예방 3 · 알아보기 2 · 유연성 3 · 미니멀 2 · 오류 회복 2 · 도움말 2
좋아진 것: 지도 신호(휴대폰), 나가기·닫기 무색, 결과 창(밤 벨벳·별·하트), SVG 아이콘, 바운스 제거. 검사기: 스토리 허브·전투·승리 창 새 문제 0. 남은 것: 레벨 창·도감 창 금색 대비 3.1~4.2:1(--gold-ink가 small·.cta·.rktab.on에 안 닿음).
## 우선 문제
1. [P1] 레벨 창·도감 창 흰 시스템 창 · 금색 대비 · 휴대폰 도감 카드 잘림 → 밤 벨벳 창, 카드 높이. colorize + adapt
2. [P1] 시스템 문구: 이(가) 조사, ← 화살표 글자, 1~16장, 도감 이름 둘 → 조사 함수, SVG, 이름 통일. clarify
3. [P1] PC 허브 안개 약함 · Back 비침 → 비율 맞춘 안개, Back 가리기. polish
4. [P2] 전투 판독성: 데미지 숫자 대비, 배경 금 얼룩, 스킬 이름 알약 붙음 → 흰 숫자+테, 배경 채도↓, 간격. typeset + quieter
5. [P2] 첫 전투 길: 안내 창 끼어듦 → 스테이지 카드(적·별 조건·보상·출발), 첫 판 스킬 안내. onboard
## 사용자 유형
한 손: 오른쪽 아래 몰림. 처음: 스킬 모르고 지면 생명 −1(첫 판 패배는 생명 면제 제안). 퍼즐 유저: 퍼즐→모험 연결 안 보임.
## 질문
가넷은 어디서 빛나나 · 젬을 주인공으로 · 실패 한 번 생명 1이 맞나
