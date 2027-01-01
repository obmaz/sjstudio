// 이야기의 시작: 첫 화면이나 저장한 자리에서 시작해 장면을 차례로 잇는다.
import { run, openSound, lastSave, resume, change } from './core.js';
import { book } from './book.js';
import { cover } from './cover.js';
import { menu } from './menu.js';
import { navigation, pages, backTo } from './navigation.js';

/** scenes: 장면 이름 → 장면(다음 장면의 이름을 돌려준다). kind, line, art: 첫 화면에 쓴다(cover). prepare: 장이 바뀔 때 그림을 받는 일 */
export async function start({ scenes, prepare, ...front }) {
  change({});
  const showMenu = menu();
  let s;
  if (navigation()) {
    const last = lastSave();
    if (!last || !scenes[last.back] || !book.chapters[last.first]) { backTo('home'); return; }
    for (const e of ['pointerdown', 'keydown']) addEventListener(e, openSound, { once: true });
    s = resume(last);
  } else {
    s = await cover({ scenes, ...front });
    openSound();
  }
  pages(showMenu);
  for (let ready = ''; s;) {
    if (ready !== run.first) await prepare(ready = run.first);
    s = await scenes[s]();
  }
}
