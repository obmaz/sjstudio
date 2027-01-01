// 종이 인형극을 연다. 장마다 그림을 받고 장면을 잇는다.
import { stage, make, screen, set, change, loop, clamp } from './core.js';
import { start } from './start.js';
import { raise, stock, holdAuto } from './stage.js';

/** 말풍선과 해설의 ‘계속’ 단추만 자동으로 넘긴다. 메뉴를 열어도 읽던 자리에서 설정을 바꿀 수 있다. */
export async function advance(next, input, length) {
  const label = next.lastChild, order = next.getAttribute('aria-label');
  const seconds = clamp(1.6 + length * 0.115, 2.6, 12);
  let clock = null;
  function toggle(on) {
    if (!!clock === on) return;
    clock = on ? { elapsed: 0 } : null;
    next.classList.toggle('auto', on);
    label.textContent = on ? '자동' : '계속';
    if (on) {
      const current = clock;
      loop((dt) => {
        if (clock !== current) return true;
        if (document.hidden) return;
        current.elapsed = holdAuto() ? 0 : current.elapsed + dt;
        next.style.setProperty('--read', Math.min(1, current.elapsed / seconds));
        if (current.elapsed < seconds) return;
        screen.advanced = true;
        input.finish();
        return true;
      });
      next.title = '자동 넘김 멈추기';
      next.setAttribute('aria-label', order ? order.replace('계속', next.title) : next.title);
    } else {
      next.removeAttribute('title');
      if (order) next.setAttribute('aria-label', order); else next.removeAttribute('aria-label');
    }
  }
  next.onclick = (e) => {
    if (!clock) return;
    e.stopPropagation(); change({ auto: false });
  };
  screen.onAuto = toggle;
  toggle(set.auto);
  await input.skip;
  screen.onAuto = null; next.onclick = null;
  toggle(false);
}

/** chapters: 장의 첫 장면 이름 → { scenes, ART(그 장에 쓰는 그림 이름들) }. 적은 차례가 이야기의 차례다 */
export function perform({ chapters, ...front }) {
  const ids = Object.keys(chapters);
  /** 장의 그림을 받는다. 다 받으면 다음 장의 것을 미리 받는다. */
  async function prepare(first) {
    const late = make('p', 'loading', '무대를 꾸미는 중'), timer = setTimeout(() => stage.parentElement.append(late), 300);
    for (;;) try { await stock(chapters[first].ART); break; } catch { late.textContent = '그림을 받지 못했다. 다시 받는 중'; await new Promise((r) => { setTimeout(r, 2000); }); }
    clearTimeout(timer); late.remove();
    const next = chapters[ids[ids.indexOf(first) + 1]]; if (next) stock(next.ART).catch(() => {});
  }
  Object.assign(screen, { paper: true, transcript: [], advance });
  raise();
  return start({ scenes: Object.assign({}, ...Object.values(chapters).map((c) => c.scenes)), prepare, art: 'paper', ...front });
}
