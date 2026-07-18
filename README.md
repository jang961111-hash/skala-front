# SKALA-FRONT — 장병헌의 유니버스 🚀

[![Live Demo](https://img.shields.io/badge/Live_Demo-▶_바로가기-2ea44f?style=flat-square)](https://jang961111-hash.github.io/skala-front/)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![No Framework](https://img.shields.io/badge/framework-none-success?style=flat-square)
![i18n](https://img.shields.io/badge/언어-한%2F영_이중지원-blueviolet?style=flat-square)

SKALA Academy Full-stack Engineering 과정의 HTML / CSS / JavaScript 실습 과제를 하나의 **개인 포털 사이트**로 통합한 프로젝트입니다.
프레임워크·빌드 도구 없이 **순수 HTML5 + CSS3 + Vanilla JavaScript(ES Modules)** 만으로 작성했으며, CSS 변수 기반 디자인 시스템으로 **주/야간 테마**와 **한/영 이중 언어**를 전 페이지에서 지원합니다.

**🔗 Live Demo: <https://jang961111-hash.github.io/skala-front/>** (GitHub Pages 자동 배포)

| 항목 | 내용 |
|---|---|
| 기술 스택 | HTML5, CSS3 (Custom Property·Flexbox·Grid·Media Query·Animation), Vanilla JS (DOM·Event·fetch·async/await·ES Modules·localStorage) |
| 폰트 | [Google Fonts — Noto Sans KR](https://fonts.google.com/noto/specimen/Noto+Sans+KR) |
| 외부 API | [Open-Meteo](https://open-meteo.com/) 실시간 기상 데이터 (무료·인증키 불필요) |
| 추가 기능 | 🌗 주/야간 테마 전환 (선택 자동 저장) · 🌐 한/영 페이지 전환 (JS 위젯 문구까지 번역) |

---

## 🖥️ 실행 방법

```bash
# 1. 저장소 클론
git clone https://github.com/jang961111-hash/skala-front.git
cd skala-front

# 2. 로컬 서버 실행 (repo 루트에서)
python3 -m http.server 8000

# 3. 브라우저에서 접속
# http://localhost:8000/html/index.html
```

> **⚠️ 로컬 서버를 권장하는 이유**
> 실시간 날씨 위젯이 `<script type="module">`(ES Modules)로 동작하는데, 브라우저 보안 정책상 `file://` 로 직접 열면 모듈 import가 차단됩니다.
> `python3 -m http.server` 또는 VS Code **Live Server** 확장으로 실행하면 모든 기능이 정상 동작합니다.
> (날씨를 제외한 페이지·게임·계산기 기능은 `html/index.html` 파일을 직접 열어도 동작합니다.)

---

## 📁 폴더 구조

```
SKALA-FRONT/
├── index.html             # GitHub Pages 루트 → html/index.html 자동 이동
├── html/                  # 모든 페이지 (각 페이지는 *-en.html 영어 버전 보유)
│   ├── index.html         #   메인 포털 Hub (nav·main·aside + JS 위젯)
│   ├── myProfile.html     #   나의 소개 (ul·ol·dl)
│   ├── myClass.html       #   주간 강의 일정표 (table + rowspan/colspan)
│   ├── myHoliday.html     #   휴일 일과 (h1·h2·br·p·mark)
│   ├── myTrip.html        #   여행 앨범 (audio·img·video + Grid)
│   ├── signUp.html        #   회원가입 폼 (form GET → signUpResult)
│   ├── signUpResult.html  #   가입 완료 안내
│   └── *-en.html          #   위 7개 페이지의 영어 번역 버전 (index-en.html 등)
├── css/
│   └── style.css          # 전 페이지 공통 스타일 (CSS 변수 테마 + 미션별 번호 주석 구획)
├── script/
│   ├── theme.js           # [추가] 주/야간 테마 전환 + localStorage 저장
│   ├── bgm.js             # [추가] 여행 앨범 BGM 재생/일시정지 커스텀 플레이어
│   ├── upDown.js          # Up-Down 숫자 맞추기 게임 (한/영 지원)
│   ├── grade.js           # 3과목 성적 계산기 (한/영 지원)
│   ├── bag.js             # 내 가방 속 물품 출력 (한/영 지원)
│   ├── weatherAPI.js      # [모듈] Open-Meteo 데이터 수집 (export)
│   └── realtimeInfo.js    # [모듈] 날씨 UI 렌더링 (import + DOM 조작, 한/영 지원)
├── media/                 # 이미지·배경음악·영상 리소스
└── screenshots/           # README용 페이지 스크린샷
```

---

## 📄 페이지별 소개

### 1. index.html — 메인 포털 Hub

모든 페이지로 이동하는 관문이자 JavaScript 위젯이 모여 있는 대시보드입니다.

- **필수 요소**: `<nav>` 바로가기 메뉴(`<a>` 링크), `<main>` 본문, `<aside>` 사이드바
- **레이아웃**: 바로가기 메뉴 Flexbox 가로 배치, main | aside 2단 구성 (미션 4-1)
- **애니메이션**: 최초 진입 시 헤더 타이틀 fadeInUp 등장, 메뉴 호버 트랜지션 (미션 6-1·6-3)
- **JS 위젯**: 🎮 Up-Down 게임 · 📊 성적 계산기 · 🎒 내 가방 보기 · ☁️ 실시간 날씨

![index.html 스크린샷](screenshots/index.png)

### 2. myProfile.html — 나의 소개

- **필수 요소**: `<ul>` 내가 좋아하는 음식 · `<ol>` 올해 할 일 · `<dl>` 나를 설명하는 단어들

![myProfile.html 스크린샷](screenshots/myProfile.png)

### 3. myClass.html — 주간 강의 일정표

- **필수 요소**: `<table>` · `<thead>`(시간·요일) · `<tbody>` · **셀 병합**
- 1시간 단위 타임라인 위에 3시간 오전 강의는 `rowspan="3"`, 5시간 오후 강의는 `rowspan="5"` 로 **세로 병합**, 점심시간은 `colspan="5"` 로 **가로 병합**해 실제 시간표처럼 표현했습니다.

![myClass.html 스크린샷](screenshots/myClass.png)

### 4. myHoliday.html — 나의 휴일 일과

- **필수 요소**: `<h1>` `<h2>` `<br>` `<p>` `<mark>` 전부 사용
- `<time datetime>` 태그로 시간 정보에 시맨틱 의미를 부여했습니다.

![myHoliday.html 스크린샷](screenshots/myHoliday.png)

### 5. myTrip.html — 여행 기록 앨범

- **필수 요소**: `<audio><source>` 배경음악(자동재생·무한반복) · `<img>` 여행 사진 6장 · `<video><source>` 브이로그 영상(poster 썸네일 포함)
- 배경음악은 곡 제목과 ▶️/⏸️ **재생·일시정지 토글 버튼**이 있는 커스텀 플레이어 카드(`script/bgm.js`)로 제어할 수 있습니다.
- 여행 카드를 **CSS Grid 3열 바둑판**으로 배치하고(미션 4-2), 카드 호버 시 떠오름 + 그림자 강조 애니메이션을 적용했습니다(미션 6-2).

![myTrip.html 스크린샷](screenshots/myTrip.png)

### 6. signUp.html → signUpResult.html — 회원가입 흐름

- **필수 요소**: `<form action="signUpResult.html" method="get">` · `<fieldset><legend><label>` · `<input>`(placeholder·required·minlength 등) · `<select><option>` · `<textarea>` · submit/reset 버튼
- 아이디·비밀번호·이메일(datalist 도메인 추천)·생년월일·성별 radio·관심분야 checkbox·가입경로 select·자기소개 textarea로 구성했습니다.
- **동의하고 회원가입** 클릭 시 입력값이 **GET 쿼리 파라미터**로 붙어 signUpResult.html 로 이동합니다.

| 회원가입 | 가입 완료 |
|---|---|
| ![signUp.html 스크린샷](screenshots/signUp.png) | ![signUpResult.html 스크린샷](screenshots/signUpResult.png) |

---

## 🌗 추가 구현 기능 (지시되지 않은 추가 실습)

### 1. 주/야간 테마 전환

모든 페이지 우상단의 ☀️/🌙 버튼으로 야간(기본) ↔ 주간 모드를 전환할 수 있습니다.

- `css/style.css`의 색상 전체를 **CSS Custom Property(변수)** 로 중앙 관리하고, `<html data-theme="light">` 속성 하나로 전 페이지 팔레트가 일괄 전환됩니다.
- 선택한 테마는 **localStorage**에 저장되어 페이지 이동·재방문 시에도 유지되며, `script/theme.js`가 렌더링 전에 적용해 화면 번쩍임(FOUC)이 없습니다.
- 배경·텍스트에 트랜지션을 적용해 전환 순간이 부드럽게 크로스페이드됩니다.

![주간 모드 스크린샷](screenshots/index-light.png)

### 2. 한/영 페이지 전환

우상단의 EN/한국어 버튼으로 **7개 페이지 전부** 영어 버전(`*-en.html`)을 오갈 수 있습니다.

- 단순 기계 번역이 아닌, 페이지 톤에 맞춘 자연스러운 영어 문장으로 작성했습니다.
- `<html lang>` 값을 JS가 감지해 **게임·성적 계산기·가방·날씨 위젯의 prompt/alert 문구까지 언어가 함께 전환**됩니다.
- 영어 회원가입 폼은 `signUpResult-en.html`로 제출되어 언어 흐름이 끊기지 않습니다.

![영어 페이지 스크린샷](screenshots/index-en.png)

### 3. 전 페이지 공통 사이트 헤더 (네비게이션 바)

모든 페이지 상단에 고정(sticky) 사이트 헤더를 두어, 뒤로가기 없이 어느 페이지에서든 한 번에 이동할 수 있습니다.

- **좌측 브랜드**(🚀 장병헌의 유니버스, 클릭 시 메인 복귀) · **중앙 이동 메뉴** · **우측 테마/언어 도구**의 3열 구성입니다.
- 메뉴 버튼은 메인 포털 바로가기 메뉴(§8 `.hub-nav`)와 같은 시각 언어(8px 라운드 버튼·호버 떠오름)를 재사용해 페이지 간 이동 흐름이 자연스럽습니다.
- 현재 보고 있는 페이지는 `.active` + `aria-current="page"`로 강조되어 위치를 항상 알 수 있습니다.
- 한국어 페이지는 한국어 메뉴, 영어 페이지는 영어 메뉴로 연결되어 언어 흐름이 유지됩니다.
- 모바일(786px 이하)에서는 브랜드+도구가 첫 줄, 이동 메뉴가 아랫줄 전체 폭으로 재배치되어 겹침이 없습니다.

---

## ⚡ JavaScript 기능 상세

| 기능 | 파일 | 핵심 구현 |
|---|---|---|
| 🎮 Up-Down 숫자 맞추기 | `script/upDown.js` | `Math.floor(Math.random() * 50) + 1` 난수 생성, `while` 무한 루프 + `prompt()/alert()`, 취소·빈값·범위 밖 입력 방어 코드, 시도 횟수 카운트 |
| 📊 성적 계산기 | `script/grade.js` | `subjects` 배열 + `for` 루프로 3과목 연속 입력, 평균 60점 기준 합격 판정, 잘못된 입력 시 해당 과목 재입력 유도 |
| 🎒 내 가방 보기 | `script/bag.js` | 소지품 객체 배열 `myBag` 을 `for...in` 으로 순회, 종류·총 수량 집계 후 alert 출력 |
| ☁️ 실시간 날씨 | `script/weatherAPI.js` + `script/realtimeInfo.js` | **모듈 분리**: 데이터 계층(`export async function getLiveWeather`)과 UI 계층(import + `change` 이벤트 + `innerHTML`)을 분리. `fetch` + `async/await` 로 Open-Meteo API 호출, 로딩 중 ⏳ 표시 → 기온·습도 렌더링, 온도별 아이콘·테마색 동적 매핑, 실패 시 예외 뷰 |
| 🌗 테마 전환 | `script/theme.js` | `data-theme` 속성 토글 + localStorage 저장, 렌더링 전 적용으로 FOUC 방지, 버튼 아이콘·툴팁 동적 갱신 |
| 🎵 BGM 플레이어 | `script/bgm.js` | 필수 `<audio autoplay loop>`를 유지한 채 곡 제목 + ▶️/⏸️ 토글 버튼 제공. `play/pause` 이벤트에 버튼 상태를 동기화해 **자동재생이 차단돼도 아이콘이 실제 상태와 일치** (한/영 라벨 지원) |

---

## 🤖 AI 협업 워크플로우 — 무엇을 AI에게 맡기고, 무엇을 직접 했는가

SKALA는 AI 리더를 키우는 과정입니다. 그래서 이 프로젝트는 **AI를 숨기지 않고, AI를 어떻게 다뤘는지 자체를 산출물로** 남겼습니다.
사용 도구는 **Claude Code(CLI, VS Code 연동)** 와 **Claude(웹)** 두 가지입니다.

### 역할 분담 원칙

| 구분 | 직접 수행 (사람) | AI에게 위임 |
| --- | --- | --- |
| **설계** | 페이지 정보구조(7페이지 포털 구성), 폴더 구조, 강의안 요구사항 → 코드 위치 매핑 체계(`<!-- [과제: ...] -->` 주석 규칙) | — |
| **핵심 로직** | 시간표 셀 병합 설계(rowspan 3·5 + colspan 5), 날씨 위젯의 **데이터/UI 모듈 분리 결정**, CSS 변수 기반 테마 아키텍처 | 결정된 구조를 코드로 옮길 때 페어 프로그래밍 |
| **반복 작업** | 초안 검수·문구 최종 결정 | 영어판 7페이지(`*-en.html`) 초안 생성, 반복 보일러플레이트 |
| **디버깅** | 재현 조건 정리, 원인 가설 수립 | 가설 검증, 엣지 케이스(prompt 취소·빈값·범위 밖) 방어 코드 리뷰 |
| **검증** | **전 라인 리뷰** — 설명할 수 없는 코드는 커밋하지 않음 | — |

### 실제 작업 루프

```
1. Notion 실습 노트에 강의안 요구사항 정리 (필수 태그·미션 번호)
2. 뼈대를 직접 구현 → 각 블록에 [과제: ...] 주석으로 요구사항 매핑
3. Claude Code에 "이 미션 요구사항 기준으로 누락·개선점 리뷰" 요청
4. 제안 중 이해되는 것만 채택 → 직접 수정 → 브라우저에서 동작 확인
5. 커밋 메시지에 반영 내용 기록 → GitHub Pages 배포 확인
```

### 이 방식으로 얻은 것

- **검증 가능성**: 모든 HTML 블록이 강의안 요구사항 주석과 1:1로 연결되어, 평가자가 코드만 열어도 "어느 미션을 어디서 충족했는지" 즉시 추적할 수 있습니다.
- **AI 없이도 설명 가능한 코드**: AI가 제안한 코드도 이해한 것만 채택했기 때문에, 어느 파일의 어느 줄이든 **왜 그렇게 짰는지** 답할 수 있습니다.
- **속도 × 깊이**: 영어판 7페이지 같은 반복 작업은 AI로 시간을 절약하고, 절약한 시간을 셀 병합·모듈 분리·테마 설계 같은 **구조 결정**에 재투자했습니다.

> 💬 이 프로젝트에서 AI는 **타자수가 아니라 리뷰어**였습니다. 방향을 정하는 것은 항상 사람이었고, AI는 그 방향의 빈틈을 찾아주는 역할을 했습니다.

---

## 📱 반응형 웹 디자인 (미션 5)

화면 폭 **786px 이하**에서 레이아웃이 모바일 1열 구조로 전환됩니다.

- index.html: 바로가기 메뉴 세로 정렬, main | aside → 세로 1열
- myTrip.html: Grid 3열 → 1열
- `width` 속성이 지정된 이미지도 화면을 넘지 않도록 `max-width: 100%` 안전장치 적용

| 메인 포털 (모바일) | 여행 앨범 (모바일) |
|---|---|
| ![index 모바일](screenshots/index-mobile.png) | ![myTrip 모바일](screenshots/myTrip-mobile.png) |

---

## ✅ 강의안 과제 반영 체크리스트

| 구분 | 과제 | 필수 항목 | 반영 위치 |
|---|---|---|---|
| HTML 기초 | 나의 휴일 일과 | h1·h2·br·p·mark | `html/myHoliday.html` |
| HTML 기초 | 나의 소개 | ul·ol·dl | `html/myProfile.html` |
| HTML 기초 | 나의 강의 일정 | table·thead·tbody·td 셀 병합 | `html/myClass.html` (rowspan 3·5 + colspan 5) |
| HTML 기초 | 바로가기 | a | `html/index.html` nav 메뉴 |
| HTML Form | 회원가입 | form(GET)·fieldset·legend·label·input·select·option·textarea·submit·reset | `html/signUp.html` |
| HTML Form | 회원가입결과 | 가입 버튼 클릭 시 이동 | `html/signUpResult.html` |
| HTML 멀티미디어 | 나의 여행지 | audio·source·img·video | `html/myTrip.html` + `media/` |
| HTML 시맨틱 | 포털 Hub | nav·main·aside | `html/index.html` |
| CSS 미션1 | 테마·텍스트 | Google Font(Noto Sans KR)·줄간격·배경색·h1/h2 강조·링크 스타일·전 페이지 link | `css/style.css` §1·3·5 |
| CSS 미션2 | 박스 모델 | container 센터링·trip-card 리뷰 카드·테이블 스타일 | `css/style.css` §4·7·9 |
| CSS 미션3 | 폼 스타일링 | 입력창 확대·fieldset 테두리·버튼 | `css/style.css` §10 |
| CSS 미션4 | Flex·Grid | 메뉴/본문 Flexbox·여행 카드 Grid 3열 | `css/style.css` §6·7 |
| CSS 미션5 | 반응형 | 786px 분기점 1열 전환 | `css/style.css` §8 |
| CSS 미션6 | 애니메이션 | 호버 트랜지션·카드 떠오름·헤더 fadeIn | `css/style.css` §2·6·7·10 |
| JS | Up-Down 게임 | 난수·prompt·반복문·alert·index 버튼 | `script/upDown.js` |
| JS | 성적 계산기 | 배열·for·prompt·평균·합불 alert | `script/grade.js` |
| JS | 내 가방 보기 | showMyBag()·객체 배열·반복문 | `script/bag.js` |
| JS | 날씨 DOM/이벤트 | select·#weather-box·change·innerHTML | `html/index.html` + `script/realtimeInfo.js` |
| JS | 날씨 비동기 | fetch·async/await·로딩 표시·온도/습도 | `script/weatherAPI.js` |
| JS | 날씨 모듈분리 | export / import / type="module" | `script/weatherAPI.js` + `script/realtimeInfo.js` |
| 추가 실습 | 주/야간 테마 전환 | CSS 변수·data-theme·localStorage | `css/style.css` §2 + `script/theme.js` |
| 추가 실습 | 한/영 페이지 전환 | lang 감지·JS 문구 i18n·영어 페이지 7종 | `html/*-en.html` + 각 script |
| 추가 실습 | 공통 네비게이션 바 | sticky 상단 고정·현재 페이지 강조(aria-current)·반응형 | `html/*.html` + `css/style.css` §14 |
| 추가 실습 | BGM 커스텀 플레이어 | audio 제어 API·재생/일시정지 토글·이벤트 상태 동기화 | `script/bgm.js` + `css/style.css` §15 |
| 추가 실습 | GitHub Pages 배포 | 정적 호스팅·루트 리다이렉트 | `index.html` + [Live Demo](https://jang961111-hash.github.io/skala-front/) |

각 HTML 파일에는 `<!-- [과제: ...] 필수 Element: ... -->` 형식의 주석으로 해당 블록이 어떤 과제 요구사항을 충족하는지 명시해 두었습니다.

---

## 📬 연락처

- **작성자**: 장병헌
- **이메일**: [jang961111@gmail.com](mailto:jang961111@gmail.com)
