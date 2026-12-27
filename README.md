# SJ Studio — Games, Apps & Privacy Policies
SJ Studio 게임·앱 소개, 웹 게임 및 앱별 개인정보처리방침을 제공하는 공개 저장소입니다.

## 주요 주소
- 마이크로 사이트: `https://sjstudio.co.kr/`
- Possible Mission 소개 페이지 [한국어](https://sjstudio.co.kr/?game=possiblemission&lang=ko) · [English](https://sjstudio.co.kr/?game=possiblemission&lang=en) · [日本語](https://sjstudio.co.kr/?game=possiblemission&lang=ja) · [Español](https://sjstudio.co.kr/?game=possiblemission&lang=es) · [Português](https://sjstudio.co.kr/?game=possiblemission&lang=pt) · [Français](https://sjstudio.co.kr/?game=possiblemission&lang=fr)
- [Possible Mission 개인정보처리방침](https://sjstudio.co.kr/possiblemission/privacy.html?lang=ko) · 한국어, English, 日本語, Español, Português, Français
- [커뮤집 소개](https://sjstudio.co.kr/?app=commuzip&lang=ko) · [커뮤집 개인정보 처리방침](https://sjstudio.co.kr/commuzip/privacy.html)
- 1945 Area26 개인정보처리방침 (딥링크): `https://sjstudio.co.kr/area26/privacy.html` (`?lang=en|ko|pt|fr` 지원, 기본 `en`)
- OverRun '26 개인정보처리방침 (딥링크): `https://sjstudio.co.kr/overrun26/privacy.html` (`?lang=en|ko|pt|fr` 지원, 기본 `en`)

## Tank War: Nestbreaker

[한국어 소개](https://sjstudio.co.kr/?game=tankwar&lang=ko) · [English](https://sjstudio.co.kr/?game=tankwar&lang=en) · [개인정보 처리방침](https://sjstudio.co.kr/tankwar/privacy.html)

- 소개와 사진 설명은 6개 언어를 지원합니다. 배너와 세로 카드 8장은 게임 저장소의 `store/mobile/en/`을 사용하며, 방침은 한국어와 영어로 제공합니다.
- [Google Play](https://play.google.com/store/apps/details?id=com.sjstudio.tankwar) 배지는 공개 전에도 앱의 패키지 주소로 연결됩니다.

## 폴더 구조 (앱별)
- `<slug>/assets/`: 공용 아이콘(`icon.png`) 및 언어별 하위 폴더(`<lang>/feature.jpg`, `<lang>/shot_01.jpg`~`shot_08.jpg`)
- `<slug>/privacy.html`: 앱별 개인정보처리방침 (추후 `terms.html`, `support.html` 등도 같은 폴더에 추가)
- `index.html`: `GAMES` 배열에 새 게임 객체를 추가하면 상단 탭이 자동으로 생성됩니다.

## 사이트 언어

소개 페이지와 웹 게임, 다국어 개인정보처리방침에서 `language.js`를 함께 사용합니다. 각 페이지에서 지원하는 언어 중 아래 순서로 선택합니다.

1. 주소에 지정된 `?lang=ko`, `en`, `ja`, `es`, `pt`, `fr`를 우선합니다. 공유 링크를 열어도 저장한 언어는 바뀌지 않습니다.
2. 사용자가 직접 선택한 언어는 같은 브라우저의 `localStorage`에 `sjstudio.language`로 기억합니다. 저장을 차단해도 사이트 링크에 언어가 유지됩니다.
3. 브라우저의 선호 언어 목록을 순서대로 확인합니다. 예를 들어 독일어 다음에 일본어를 설정했다면 일본어로 표시합니다.
4. 일치하는 언어가 없을 때만 브라우저 언어 태그의 지역 코드를 참고합니다. 예를 들어 `ca-ES`는 스페인어로 표시합니다. 지역 코드가 실제 접속 국가와 다를 수 있으며 외부 IP 조회나 위치 권한을 사용하지 않습니다.
5. 판단할 수 없으면 영어로 표시합니다.

소개 페이지는 한국어, 영어, 일본어, 스페인어, 포르투갈어(브라질), 프랑스어를 지원합니다. 커뮤집은 한국 커뮤니티 전용 앱이라 한국어와 영어만 지원합니다. 다른 언어의 방문자에게 영어로 표시하고, GAMES로 돌아가면 원래 언어를 이어 씁니다. 언어별 스크린샷이 없는 게임은 `index.html`의 `assetLangs`에 있는 언어만 사용하고 나머지는 영어 이미지를 표시합니다.

Tank War, Area26, OverRun '26, Possible Mission의 방침 페이지는 `assets/privacy.js`의 언어 전환을 함께 씁니다. 방침이 지원하는 언어는 각 페이지의 `setupPolicy`에 적습니다.

소개 페이지와 다국어 개인정보처리방침에서 뒤로 가기나 앞으로 가기를 누르면 각 화면을 방문했을 때의 언어가 복원됩니다. 스크린샷을 넘겨도 언어와 사진 번호가 함께 유지됩니다.

## 상단 메뉴와 웹 게임

- GAMES와 APPS는 각각 `?game=`과 `?app=`으로 연결됩니다. 같은 페이지에서 메뉴를 전환하면 마지막으로 본 게임과 언어를 기억합니다. 소개 페이지 하단에는 연락처 이메일과 반복 효과 설정이 있습니다. 게임과 앱에서 직접 여는 각 제품의 `privacy.html`은 소개 페이지로 돌아가는 링크 없이 방침을 표시합니다.
- `node build-site.mjs`로 배포용 `_site/`를 만듭니다. Possible Mission, Area26, OverRun '26의 시작 주소에 소개 페이지와 같은 헤더를 붙이고 그 아래에 실제 게임을 표시합니다. 전체화면에서도 SJ STUDIO 또는 GAMES를 누르면 해당 게임 소개로 돌아갑니다. 게임 파일은 상대 경로를 그대로 사용합니다.
- 화면에 게임 탭이 다 들어오지 않으면 숨은 탭이 있는 방향에 화살표를 표시합니다. 스크린샷을 닫으면 마지막으로 본 사진으로 초점이 돌아갑니다.
- 소개 페이지마다 장식 한 가지가 반복해서 움직입니다. 하단의 ‘반복 효과’를 끄면 모든 소개 페이지에서 장식이 멈추고 브라우저가 설정을 기억합니다. 기기의 동작 줄이기 설정이 우선하며, 이때는 스위치가 숨겨지고 탭 전환과 사진 확대 애니메이션도 꺼집니다.
- 언어와 진행 중인 게임의 주소는 `player.js`에서 동기화합니다. Possible Mission과 OverRun '26은 플레이 도중 언어를 바꾸면 재시작 여부를 묻습니다. Area26은 진행 중인 게임을 유지하며 언어만 바꿉니다. 게임 전용 화면의 높이는 `player.css`에서 상단 메뉴를 제외한 공간에 맞춥니다.
- 상단 SJ Studio 로고는 SJRPG의 `studio_intro.gd`와 OverRun '26의 `shader_preparation.gd`가 공유하는 인트로 로고입니다. Godot에서 Exo 2 Italic 840의 글자 윤곽을 추출해 `index.html`의 인라인 SVG로 넣었습니다. 밝은 헤더에서는 글자를 어둡게 표시하고, OverRun '26에서는 밑줄 끝에 원작의 체크무늬를 표시합니다.
- 게임 소개 화면은 `index.html`의 `productHero`와 `assets/game-themes.css`의 `.game-page` 규칙을 공유합니다. Google Play는 오른쪽에 두고 웹 버전이 있는 게임만 왼쪽에 실행 버튼을 표시합니다. 게임별 테마는 색상, 배경, 그림을 지정하고 배너·버튼·카드 크기와 여백은 공통 규칙에서 관리합니다.
- Area26의 하늘과 OverRun '26의 노을 배경은 `assets/game-themes.css`에서 각 게임의 `assets/` 폴더에 있는 SVG를 불러옵니다. 준비 중 탭은 Possible Mission의 민트·크림 테마를 공유합니다.

## 커뮤집

- `commuzip/info.js`에서 소개와 기능, 지원 커뮤니티 목록, 스크린샷 순서를 관리합니다. 영어 소개에는 한국 커뮤니티 전용이며 앱이 한국어로만 제공된다는 안내(`notice`)를 표시합니다. `commuzip/`도 APPS의 커뮤집 탭으로 연결됩니다. 기존 커뮤집 스크린샷 13장과 아이콘은 `commuzip/assets/`에 있습니다.
- 기존 공개 사이트 `obmaz/commuzip_info`의 `dea4fb9`에서 옮겼습니다. `commuzip/privacy.html`은 앱이 읽는 `main` 아래의 제목, 문단, 목록을 기존 문서와 동일하게 유지합니다.
- 기존 [소개](https://obmaz.github.io/commuzip_info/)와 [방침](https://obmaz.github.io/commuzip_info/privacy.html)은 계속 운영합니다. Google Play 등록 정보와 앱의 참조 주소를 모두 바꾸고 기존 설치 버전의 접근까지 확인한 뒤에만 이전 사이트의 종료 여부를 결정합니다.

## Possible Mission
- `index.html`의 `possiblemission` 항목에서 언어별 소개와 스크린샷 대체 텍스트를 관리합니다. 이 탭은 `possiblemission/theme.css`로 앱과 같은 민트·크림 테마를 사용합니다.
- 소개 영역에 [웹 버전](https://sjstudio.co.kr/possiblemission/play/?lang=ko)과 [Google Play](https://play.google.com/store/apps/details?id=com.sjstudio.possiblemission)를 나란히 표시합니다. 웹 버전은 소개 페이지에서 선택한 언어로 시작합니다. 설치 정보와 링크 공유 그림은 `build-site.mjs`가 게임의 `index.html`에서 옮깁니다.
- `possiblemission/assets/`의 이미지는 앱 저장소의 `store/`가 원본입니다. 앱 저장소에서 `node tools/store/site.mjs --site=../sjstudio`를 실행하면 배너, 언어별 스크린샷 8장씩, 공용 아이콘과 특징 그림을 갱신합니다.
- 전체 게임을 갱신할 때는 앱 저장소 루트에서 `npm ci --prefix tools/web`을 실행한 뒤 `node tools/web/export.mjs --site=../sjstudio`로 `possiblemission/play.zip`을 만듭니다. Pages 워크플로는 배포 전에 이 파일을 `possiblemission/play/`에 풀고 ZIP은 배포 대상에서 제외합니다. 방문자는 문제 사진을 플레이 중에 이 사이트에서 필요한 만큼 받습니다.
- ZIP을 갱신할 때 사용하지 않는 `games/pixel-reveal/picks.js`, `games/spot-difference/assets/cafe.jpg`와 `stages.js`의 `thumb` 속성이 다시 들어오지 않았는지 확인합니다. 카페 문제는 `assets/cafe/`의 사진을, 캠프 문제는 `assets/camp.jpg`를 사용합니다.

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

- 게임과 앱의 탭 전환, 언어, 스크린샷 확대, 뒤로가기, 하단 이메일과 각 제품의 방침 주소를 확인합니다. 웹 게임에서 상단 헤더로 돌아가고, Possible Mission의 게임별 링크도 확인합니다. Area26은 기체 선택과 출격, 일시정지, 결과 화면의 Google Play 연결도 확인합니다.
- `main`에 푸시하면 Pages 워크플로가 테스트를 실행합니다. 테스트가 통과하면 사이트를 빌드해 `_site/`만 배포합니다.
