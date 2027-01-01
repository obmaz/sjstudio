// 모드 선택 → 첫 화면 → 장 고르기·모은 엔딩 또는 놀이 → 메뉴 → 메뉴 안쪽.
// 장을 고르면 장 목록을 놀이로 바꾼다. 이야기 속의 선택은 브라우저 기록에 쌓지 않는다.
const depth = { modes: 0, home: 1, pick: 2, seen: 2, game: 2, menu: 3, settings: 4, transcript: 4 };
const playing = (name) => name === 'game' || depth[name] > depth.game;
let page, draw, restart;

function fromModes() {
  const nav = window.navigation;
  const url = nav?.currentEntry ? nav.entries()[nav.currentEntry.index - 1]?.url : history.length > 1 && document.referrer;
  if (!url) return false;
  const from = new URL(url), root = new URL('./', location.href);
  return from.origin === root.origin && [root.pathname, root.pathname + 'index.html'].includes(from.pathname);
}

/** 뒤로·앞으로가기를 연결하고, 저장한 놀이를 복원할 차례면 참을 돌려준다. */
export function navigation() {
  page = history.state?.playScreen;
  if (!page) {
    // 주소로 바로 들어온 탭에만 모드 선택 화면을 한 번 넣는다.
    if (fromModes()) {
      history.replaceState({ playScreen: 'home' }, '');
    } else {
      const here = location.href;
      history.replaceState(null, '', 'index.html');
      history.pushState({ playScreen: 'home' }, '', here);
    }
    page = 'home';
  }
  addEventListener('popstate', (event) => {
    const next = event.state?.playScreen;
    // 놀이를 나가면 대기 중인 장면, 소리, 입력을 함께 정리한다. 앞뒤로 다시 들어가면 저장한 곳에서 시작한다.
    if (!next || restart || playing(page) !== playing(next)) { location.reload(); return; }
    show(next);
  });
  return playing(page);
}

/** 첫 화면과 놀이 중 메뉴가 번갈아 화면을 맡는다. */
export function pages(render) { draw = render; draw(page); }
function show(next) {
  const previous = page;
  page = next;
  if (playing(previous) === playing(page)) draw(page, previous);
}
export function visit(next) {
  if (page === next) return;
  if (depth[page] === depth[next]) history.replaceState({ playScreen: next }, '');
  else history.pushState({ playScreen: next }, '');
  show(next);
}
export function backTo(name, reload = false) {
  restart = reload;
  history.go(depth[name] - depth[page]);
}
