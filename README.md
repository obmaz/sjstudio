# SJ Studio

[SJ Studio](https://sjstudio.co.kr/)의 게임·게임북·앱 소개, 웹 게임과 개인정보처리방침을 관리합니다.

| 제품 | 소개 | 웹 게임 | 개인정보처리방침 |
|---|---|---|---|
| 1945 Area26 | [소개](https://sjstudio.co.kr/?game=area26) | [체험판](https://sjstudio.co.kr/area26/) | [방침](https://sjstudio.co.kr/area26/privacy.html) |
| OverRun '26 | [소개](https://sjstudio.co.kr/?game=overrun26) | [체험판](https://sjstudio.co.kr/overrun26/) | [방침](https://sjstudio.co.kr/overrun26/privacy.html) |
| Possible Mission | [소개](https://sjstudio.co.kr/?game=possiblemission) | [웹 버전](https://sjstudio.co.kr/possiblemission/play/) | [방침](https://sjstudio.co.kr/possiblemission/privacy.html) |
| Tank War | [소개](https://sjstudio.co.kr/?game=tankwar) | — | [방침](https://sjstudio.co.kr/tankwar/privacy.html) |
| RADERS (출시 전) | — | — | [방침](https://sjstudio.co.kr/raders/privacy.html) |
| Lane Rush | — | — | [방침](https://sjstudio.co.kr/lanerush/privacy.html) |
| 지옥섬 대탈출 (제작 중) | [소개](https://sjstudio.co.kr/?gamebook=gamebook-hell) | [웹 버전](https://sjstudio.co.kr/gamebook-hell/play/) | — |
| 커뮤집 | [소개](https://sjstudio.co.kr/?app=commuzip) | — | [방침](https://sjstudio.co.kr/commuzip/privacy.html) |

## 게임, 게임북, 앱 추가

1. `index.html`에서 게임은 `GAMES`의 준비 중 항목 앞에, 게임북은 `GAMEBOOKS`, 앱은 `APPS`에 등록합니다. 배열 순서가 탭 순서입니다. 세 목록 전체에서 고유한 소문자 `id`를 사용합니다. 소개 주소는 각각 `?game=<id>`, `?gamebook=<id>`, `?app=<id>`입니다.
2. 기존 제품 항목을 기준으로 `name`, 정사각형 이미지 경로 `icon`, `assetDir`, `playUrl`, 언어별 `i18n`을 채웁니다. 영어 항목 `i18n.en`은 다른 언어가 없을 때 사용합니다. 탭 이름은 언어별 `tab`, 공통 `tab`, 언어별 `name`, 공통 `name` 순으로 선택합니다.
3. 기본 이미지는 `<id>/assets/<lang>/feature.jpg`와 `shot_01.jpg`부터 순서대로 둡니다. `screenshotCount`와 각 언어의 `shots` 설명 수를 맞춥니다. 일부 언어만 이미지가 있으면 `assetLangs`의 첫 항목을 기본 언어로 둡니다. 커뮤집처럼 파일명이 별도인 앱은 `screenshots`와 `banner`를 사용합니다.
4. `build-site.mjs`의 복사 목록에 새 제품 폴더를 추가합니다. 배포할 웹 게임이 있으면 `webPath`와 실행 경로를 연결합니다. 공통 헤더를 쓸 때는 빌드의 게임 목록과 `player.js`도 확인합니다. 방침 주소는 `<id>/privacy.html`입니다.

### 공통 탭과 효과

- `renderTabs()`가 게임과 앱의 `icon`으로 탭 이미지를 만듭니다. `assets/catalog.css`의 `.tab-btn[aria-selected="true"] > img` 규칙이 선택된 아이콘에만 자동으로 적용됩니다. 제품별 선택자나 이벤트를 추가할 필요가 없습니다.
- 선택한 아이콘은 가볍게 튀어 오른 뒤 4.6초 간격으로 반복합니다. 같은 탭을 다시 누르면 `assets/catalog.js`의 `replayIcon()`이 방문 기록을 추가하지 않고 효과만 다시 시작합니다.
- 제품별 배경은 `assets/accents.css`에서 관리합니다. Area26은 구름, OverRun은 수면 반사광, Possible Mission은 별, Tank War는 능선을 지나는 탱크를 사용합니다. SVG는 기본 상태에서 정지하며, 움직임을 허용한 경우에만 URL 조각으로 애니메이션을 켭니다.
- 기기에서 동작 줄이기를 켜면 탭과 장식, 갤러리 애니메이션이 꺼집니다. 모바일에서는 배너 위, 큰 화면에서는 양옆에서 배경을 확인합니다.

### 코드 규칙

- 들여쓰기는 공백 두 칸입니다. JavaScript는 작은따옴표와 세미콜론을 사용하고 새 스크립트에서는 `const`를 기본으로 재할당할 때 `let`을 씁니다.
- 공통 동작은 `assets/catalog.js`와 `assets/catalog.css`에서 관리합니다. 제품별 색상과 그림은 테마 파일에 둡니다. 캐시된 파일을 교체할 때는 참조하는 URL의 `?v=` 값도 갱신합니다.
- 웹 게임 헤더를 분리하는 `<!-- product-tabs -->` 표시는 빌드에 필요합니다. 배포 결과물인 `_site/`는 원본에서 다시 생성합니다.

## 언어와 웹 게임

- `language.js`는 URL의 `lang`, 방문 기록의 언어, 브라우저에 저장된 선택, 브라우저 선호 언어, 지역 코드, 영어 순으로 확인합니다. 직접 선택한 언어만 저장합니다. 커뮤집과 지옥섬 대탈출의 소개는 한국어와 영어로 제공합니다. 다른 언어에서 넘어오면 영어 소개를 표시하고, 게임 탭으로 돌아가면 원래 언어를 유지합니다.
- `assets/privacy.js`의 `setupPolicy`에 다국어 방침의 언어별 제목을 전달합니다. 커뮤집의 한국어 방침은 앱이 읽는 `main` 구조를 유지합니다.
- 웹 게임의 공통 헤더와 게임 주소는 `player.js`에서 동기화합니다. Possible Mission과 OverRun '26은 플레이 중 언어를 변경하면 재시작 여부를 묻습니다. Area26은 현재 게임을 유지합니다.
- 상단 로고는 SJRPG와 OverRun '26의 인트로에서 가져온 인라인 SVG입니다. Google Play 배지는 오른쪽에 두고 웹 게임이 있는 제품만 왼쪽에 실행 버튼을 표시합니다.

## Tank War와 커뮤집

- Tank War는 게임 저장소의 `store/mobile/ko/`와 `store/mobile/en/`에서 언어별 배너와 세로 카드 8장을 가져옵니다. 세로 카드의 게임 화면 원본은 `store/s26/`에 있습니다. 소개와 사진 설명은 6개 언어, 방침은 한국어와 영어로 제공합니다.
- Lane Rush는 아직 소개 없이 방침만 있습니다. 방침은 영어 한 가지이며 게임의 앱 정보 화면에서 엽니다.
- 커뮤집의 소개, 지원 커뮤니티 목록과 사진 순서는 `commuzip/info.js`에서 관리합니다. 이전 [소개](https://obmaz.github.io/commuzip_info/)와 [방침](https://obmaz.github.io/commuzip_info/privacy.html)은 기존 설치 버전과 스토어의 참조를 확인한 뒤에만 종료합니다.

## 지옥섬 대탈출

- [gamebook_hell](https://github.com/obmaz/gamebook_hell) 저장소의 소개 페이지 초안입니다. 웹 버전 버튼은 이 사이트에 넣은 `gamebook-hell/play/`로 연결됩니다. 게임북을 고친 뒤에는 게임북 저장소에서 `node tools/site.mjs --site=../sjstudio`를 실행해 이 폴더를 갱신합니다.
- `webOnly: true`인 제품은 Google Play 자리 없이 웹 버전 버튼만 표시합니다. 게임북 본편은 한국어 전용이므로 `webLang: 'ko'`로 실행 언어를 고정합니다. 본편에 번역을 추가할 때는 실행 언어와 소개 문구를 함께 갱신합니다.
- 배너는 게임북의 `images/ui/home-w.webp`와 `logo.webp`를 합친 그림입니다. 아이콘과 방식별 그림도 `images/ui/`에서 가져왔습니다. 스크린샷 8장은 웹 버전을 직접 찍은 것이므로 그림이 바뀌면 다시 찍습니다.
- 작품이 완성되면 `index.html`의 `gamebook-hell` 항목에서 제작 중 문구를 지우고 실제 지원 언어 안내는 유지합니다.

## Possible Mission
- `index.html`의 `possiblemission` 항목에서 언어별 소개와 스크린샷 대체 텍스트를 관리합니다. 이 탭은 `possiblemission/theme.css`로 앱과 같은 민트·크림 테마를 사용합니다.
- 소개 영역에 [웹 버전](https://sjstudio.co.kr/possiblemission/play/?lang=ko)과 [Google Play](https://play.google.com/store/apps/details?id=com.sjstudio.possiblemission)를 나란히 표시합니다. 웹 버전은 소개 페이지에서 선택한 언어로 시작합니다. 설치 정보와 링크 공유 그림은 `build-site.mjs`가 게임의 `index.html`에서 옮깁니다.
- `possiblemission/assets/`의 이미지는 앱 저장소의 `store/`가 원본입니다. 앱 저장소에서 `node tools/store/site.mjs --site=../sjstudio`를 실행하면 배너, 언어별 스크린샷 8장씩, 공용 아이콘과 특징 그림을 갱신합니다.
- 전체 게임을 갱신할 때는 앱 저장소 루트에서 `npm ci --prefix tools/web`을 실행한 뒤 `node tools/web/export.mjs --site=../sjstudio`로 `possiblemission/play.zip`을 만듭니다. Pages 워크플로는 배포 전에 이 파일을 `possiblemission/play/`에 풀고 ZIP은 배포 대상에서 제외합니다. 방문자는 문제 사진을 플레이 중에 이 사이트에서 필요한 만큼 받습니다.

## 1945 Area26 웹 체험판
- `/?game=area26&lang=ko`의 웹 체험판 버튼은 `area26/?lang=ko`로 연결됩니다. 로딩과 화면 조작 문구, 게임 안의 글 모두 여섯 언어(`ko`, `en`, `ja`, `es`, `pt`, `fr`)를 지원하며 나머지는 영어로 표시합니다. 게임을 불러오면 Godot 기체 선택 화면이 열립니다.
- 로딩 화면은 `area26/assets/demo/canyon_flight.webp`를 사용합니다. 두 기체의 측면·출격 이미지는 Godot 게임 팩에 포함됩니다.
- `area26/index.html`을 열면 `game/frame.html`에서 Godot이 시작됩니다. 기체 선택, 출격, 임무 결과와 돌아가기는 한 게임 세션에서 처리합니다. Google Play 버튼은 임무 결과에만 표시합니다. 기존 `area26/game/` 주소도 선택 화면으로 연결됩니다.
- 터치 기기에서는 전투 화면에서 전체화면과 가로 모드를 전환할 수 있습니다. 전체화면은 브라우저 지원이 필요합니다. 화면 방향을 고정할 수 없는 세로 화면에서는 게임과 터치 영역을 함께 회전합니다.
- 게임 소스 저장소에서 Godot 4.8과 fonttools를 설치한 뒤 `python3 tools/export_web_demo.py --out ../sjstudio/area26/game`으로 배포 파일을 갱신합니다. 게임 데이터, gzip으로 압축한 단일 스레드 WebAssembly 엔진, Godot 로더와 오디오 스크립트, sizes.json을 한 번에 반영합니다.

## OverRun '26 웹 체험판

- [게임 소개](https://sjstudio.co.kr/?game=overrun26&lang=ko)의 웹 체험판 버튼을 누르면 [팜 비치](https://sjstudio.co.kr/overrun26/?lang=ko)에서 NIMORI H로 출발합니다. 별도 차량 선택 없이 자동 가속합니다. 좌우 방향키로 조향하고 아래 방향키로 제동합니다. 드리프트는 Space, 니트로는 Shift입니다.
- 완주 또는 시간 초과 후 다시 달리거나 게임 소개로 돌아갈 수 있습니다. 로딩과 결과 화면은 여섯 언어를 지원합니다. 주행 HUD는 한국어와 영어를 지원합니다.
- 게임은 Godot 4.8 단일 스레드 WebGL 2 빌드입니다. `overrun26/game.js`에는 다운로드 중 셰이더를 준비하는 코드가 포함됩니다. `unpack.js`가 별도 워커에서 `game.wasm.br`와 `game.pck.br`를 풀어 엔진에 전달합니다. 빌드 교체 시 `race.js`의 sizes도 압축 전 파일의 바이트 수로 갱신합니다.
- [brotli-dec-wasm 2.3.2](https://www.npmjs.com/package/brotli-dec-wasm/v/2.3.2)의 JS와 WebAssembly 파일은 [MIT 라이선스](overrun26/brotli/LICENSE-MIT.txt)로 함께 제공합니다. 로딩 화면 이미지는 게임의 타이틀 배경과 로고를 WebP로 인코딩한 파일입니다.

## 확인과 배포

Node.js 22 이상과 unzip이 있는 환경에서 실행합니다.

```sh
node --test tests/*.test.mjs
node build-site.mjs
python3 -m http.server 8000 --bind 127.0.0.1 --directory _site
```

- 새 게임과 앱의 탭 선택·재선택, 방향키 이동, 다른 탭의 아이콘 정지, 언어, 스크린샷 확대, 뒤로가기, 하단 이메일과 각 제품의 방침 주소를 확인합니다. 웹 게임에서 상단 헤더로 돌아가고, Possible Mission의 게임별 링크도 확인합니다. Area26은 기체 선택과 출격, 일시정지, 결과 화면의 Google Play 연결도 확인합니다.
- `main`에 푸시하면 Pages 워크플로가 테스트를 실행합니다. 테스트가 통과하면 사이트를 빌드해 `_site/`만 배포합니다.
