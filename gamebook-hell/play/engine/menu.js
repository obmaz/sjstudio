// 메뉴를 열고 기록과 설정을 오가는 동안에도 놀이는 멈춰 있다.
import { run, set, screen, pause, calm, change, make, leave, CLUES } from './core.js';
import { nameOf } from './book.js';
import { backTo, visit } from './navigation.js';

function transcript() {
  const list = make('ol');
  list.tabIndex = 0; list.setAttribute('aria-label', nameOf(run.first) || '이 장에서 읽은 내용');
  for (const { speaker, label, text } of screen.transcript) {
    const row = make('li', speaker ? 'speech' : '');
    if (speaker) row.append(make('strong', '', speaker));
    if (label) row.append(make('span', 'story-label', label), ' ');
    row.append(text); list.append(row);
  }
  if (!list.childElementCount) list.append(make('li', '', '이 장에서 읽은 대사와 해설이 여기에 남습니다.'));
  return list;
}

const item = (text, act) => { const b = make('button', 'line', text); b.onclick = act; return b; };
const onOff = [['켜기', true], ['끄기', false]];
function pickRow(name, key, options = onOff) {
  const row = make('div', 'pick'), seg = make('div', 'seg');
  row.append(make('span', '', name), seg); row.setAttribute('role', 'group'); row.setAttribute('aria-label', name);
  for (const [text, v] of options) {
    const b = make('button', '', text);
    b.setAttribute('aria-pressed', v === set[key]);
    b.onclick = () => {
      change({ [key]: v });
      for (const other of seg.children) other.setAttribute('aria-pressed', other === b);
    };
    seg.append(b);
  }
  return row;
}
function settings() {
  const sound = pickRow('소리', 'muted', [['켜기', false], ['끄기', true]]);
  const speed = pickRow('글 빠르기', 'speed', [['보통', 1], ['빠르게', 2.5], ['한꺼번에', 0]]);
  const timed = pickRow('시간제한', 'timed', [['있음', true], ['없음', false]]);
  if (!screen.paper) return [sound, speed, timed];
  const note = (name, text) => {
    const row = make('div', 'pick'); row.append(make('span', '', name), make('small', '', text)); return row;
  };
  return [
    speed, timed, sound,
    navigator.vibrate ? pickRow('진동', 'vibration') : note('진동', '이 기기에서는 지원하지 않아요'),
    calm.matches ? note('흔들림·섬광', '기기 설정에 따라 줄임') : pickRow('흔들림·섬광', 'gentle', [['보통', false], ['줄이기', true]]),
    pickRow('말하는 사람 조명', 'spotlight'),
  ];
}

export function menu() {
  const opener = document.getElementById('menu');
  opener.onclick = () => { if (!run.paused) visit('menu'); };
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !e.repeat && !run.paused && !document.body.classList.contains('at-title') && !document.querySelector('.card')) opener.click(); });
  let dialog;
  return (name) => {
    if (name === 'game') { dialog?.close(); dialog = null; return; }
    dialog ??= openMenu();
    dialog.show(name);
  };

  function openMenu() {
    pause(true);
    const before = document.activeElement;
    const box = make('div', 'menu'), pane = make('div', 'pane'); box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', '메뉴');
    const close = () => { box.remove(); removeEventListener('keydown', key, true); pause(false); if (before !== opener && before?.isConnected) before.focus({ preventScroll: true }); else opener.blur(); };
    const subpages = {};
    let source;
    const key = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); if (!e.repeat) history.back(); }
      if (e.key === 'Tab') { // 메뉴 밖으로 나가지 않게
        const all = [...box.querySelectorAll('button, [tabindex="0"]')], at = all.indexOf(document.activeElement), to = e.shiftKey ? at - 1 : at + 1;
        if (to < 0 || to >= all.length) { e.preventDefault(); all.at(to < 0 ? -1 : 0).focus(); }
      }
    };
    const resume = () => { const go = item('계속한다', () => backTo('game')); go.classList.add('go'); return go; };
    function page(title, cls, content) {
      const open = item(title, () => visit(cls));
      subpages[cls] = () => {
        source = open;
        const el = make('div', 'pane subpage ' + cls), head = make('div', 'page-head');
        const prev = make('button', 'link', '메뉴'), body = content();
        prev.onclick = () => history.back(); head.append(prev, make('h2', '', title));
        el.append(head, body, resume()); box.replaceChildren(el); box.setAttribute('aria-label', title);
        if (body.tabIndex === 0) { body.scrollTop = body.scrollHeight; body.focus({ preventScroll: true }); }
        else prev.focus({ preventScroll: true });
      };
      open.classList.add('open-page', 'open-' + cls);
      return open;
    }
    pane.append(make('h2', '', nameOf(run.first) || '메뉴'), resume());
    if (screen.paper) {
      pane.append(page('지난 대사와 해설', 'transcript', transcript), pickRow('자동 넘김', 'auto'),
        page('글·소리·연출 설정', 'settings', () => {
          const body = make('div', 'settings-list'); body.append(...settings()); return body;
        }));
    }
    if (run.saved) pane.append(item('마지막 갈림길로', () => leave('fork')));
    pane.append(item('이 방식의 첫 화면으로', () => leave('title')), item('다른 방식으로 즐기기', () => backTo('modes')));
    if (screen.paper) pane.append(make('p', 'peek-tip', '무대나 H 키를 꾹 누르면 말풍선 뒤의 그림을 볼 수 있어요.'));
    else pane.append(...settings());
    const clues = make('div', 'clues'); clues.append(make('h3', '', `단서 ${run.clues.length}/${Object.keys(CLUES).length}`));
    const ul = make('ul'); for (const c of run.clues) ul.append(make('li', '', CLUES[c])); if (!run.clues.length) ul.append(make('li', 'dimmed', '아직 찾지 못했다'));
    clues.append(ul); pane.append(clues);
    box.onclick = (e) => { if (e.target === box) backTo('game'); };
    document.getElementById('play').append(box); addEventListener('keydown', key, true);
    function show(name) {
      if (subpages[name]) { subpages[name](); return; }
      box.replaceChildren(pane); box.setAttribute('aria-label', '메뉴');
      (source ?? pane.querySelector('button')).focus({ preventScroll: true });
    }
    return { show, close };
  }
}
