# 은혜님 AI 비서실 (ai-center)

은혜님의 **AI 전문 비서실** — 방 그림 위에서 비서를 누르면 우리 집 조건이 담긴 한글 질문이 준비되고,
제미나이·챗GPT·Cue로 바로 보내거나 키링·부이에 붙여넣을 수 있는 단독 PWA입니다.

주소: https://laima0213-web.github.io/ai-center/

## 구성

| 위치 | 내용 |
| --- | --- |
| 상단 HUD | `은혜님 AI 비서실 · 오늘 현황` — 그림 위 크림색 여백에 떠 있는 카드. 대기·진행·완료 카운트, 빠른 메모 1줄, `＋ 할 일` |
| 방 안의 핀 6명 | 💚 하핑 비서실장(초록 대장) · 🍳 식단·냉장고(노랑) · 📚 공부·독서(주황) · 🔍 생활·검색(하늘) · ✍️ 클립·글쓰기(보라) · 💙 Cue · 빠른검색(진파랑) |
| 하단 독바 | 🏠 홈 · 🍳 식단 · 📚 공부 · ✍️ 글쓰기 · 🔍 검색 · 💙 Cue · 💬 톡방 · 💚 하핑 |
| 전문 비서 시트 | 자주 쓰는 질문 3개 + 직접 입력 → 💠 제미나이 · 🟢 챗GPT · 💙 Cue 열기(질문 자동 복사) · 📋 키링용 복사 · 📋 부이용 복사 |
| 💬 비서 톡방 | 하단 독바 `톡방` — 무료 Gemini API 키를 넣으면 비서들이 앱 안에서 바로 대답. 전체(회의)/식단/공부/글쓰기/검색, 수다모드 ON/OFF |
| 하핑 시트 | 할 일 관리(대기/진행/완료) + 우리 앱 바로가기 6개 |

## 저장

- 할 일: `localStorage` `ai-center.tasks.v1`
- 빠른 메모: `localStorage` `ai-center.memo.v1`
- 톡방 대화: `localStorage` `ai-center.chat.v1` (최근 120개)
- 톡방 설정: `ai-center.chatwho.v1` · `ai-center.chatmode.v1`
- **Gemini API 키: `localStorage` `ai_center_gemini_key`** — 이 폰 브라우저에만 저장. 코드·저장소·Firebase 어디에도 올리지 않는다.

서버 없는 정적 앱이라 기록은 쓰는 폰에만 저장됩니다.

## 💬 비서 톡방 (무료 Gemini)

1. 오른쪽 위 `⚙️ API 키` → [aistudio.google.com/apikey](https://aistudio.google.com/apikey) 에서 만든 무료 키(`AIza…`)를 붙여넣고 저장
2. 독바 `💬 톡방`에서 담당 비서(전체·식단·공부·글쓰기·검색)를 고르고 물어보면 답이 온다
3. `수다모드 ON` + `전체(회의)`면 질문에 맞는 담당 비서가 답하고 다른 비서 1~2명이 짧게 거든다(한 번의 호출로 JSON 응답)
4. 모델은 `gemini-3.8-flash` → `gemini-3.6-flash` → `gemini-3.5-flash-lite` 순서로 자동 폴백하고, 전부 안 되면 `GET /v1beta/models`로 이 키에서 실제 쓸 수 있는 flash 모델을 찾아 다시 시도한다(2026-12 기준, 구글이 모델 이름을 바꿔도 404로 막히지 않음). 성공한 모델은 `localStorage` `ai-center.gemini.model.v1`에 기억해 다음부터 먼저 쓴다

키가 없어도 앱은 그대로 쓸 수 있다 — 질문 복사 + 제미나이/챗GPT 열기, 키가 없으면 톡방에 안내 배너가 뜬다.

## 파일

```
index.html      화면
styles.css      디자인 (온글잎 류뚱체 120%)
app.js          현황판·시트·질문 복사·할 일·톡방(Gemini)
manifest.json   PWA 설정
sw.js           오프라인 캐시 (ai-center-v8)
assets/bg.jpg   방 배경 그림(9:16 아이소메트릭 오피스)
assets/Ownglyph_ryuttung-Rg.woff2   글씨체(오프라인용, CDN 대체)
icon-*.png      홈 화면 아이콘
```

## 고칠 때

`styles.css`·`app.js`를 고친 뒤 `?v=` 숫자를 올려 주세요. 서비스워커 캐시는 `ai-center-v8`처럼 함께 올립니다.

## Cue 주소 메모 (2026-12-04)

은혜님 폰 AI 폴더의 `Cue`는 마누스(Manus)의 개인 AI 에이전트 앱이고, 공식 웹 주소는 `https://cue.im/` 입니다.
(네이버의 생성형 AI 검색 `Cue:`는 2026-04-09 종료되어 `cue.naver.com`은 접속되지 않습니다.)
