'use strict';

const frame = document.getElementById('player');
const product = document.documentElement.dataset.theme;
const language = document.getElementById('language');
const locales = Array.from(language.options, option => option.value);
const entry = new URL('embedded.html', location.href);
entry.search = location.search;
entry.hash = location.hash;
const requested = entry.searchParams.get('lang') || navigator.language.slice(0, 2);
if (!locales.includes(requested)) entry.searchParams.set('lang', 'en');

function updateHeader(lang) {
  language.value = lang;
  document.documentElement.lang = lang;
  const home = './?game=' + product + '&lang=' + lang;
  document.getElementById('studio-link').href = home;
  document.getElementById('games-link').href = home;
  document.getElementById('apps-link').href = './?app=commuzip&lang=' + lang;
}

// Keep shareable mission links current while the game owns its own back stack.
function syncLocation() {
  const game = new URL(frame.contentWindow.location.href);
  const url = new URL(location.href);
  url.search = game.search;
  url.hash = game.hash;
  if (url.href !== location.href) history.replaceState(history.state, '', url);
  const lang = game.searchParams.get('lang') || frame.contentDocument.documentElement.lang;
  if (locales.includes(lang)) updateHeader(lang);
}

language.onchange = () => {
  const inner = frame.contentDocument?.getElementById('language');
  if (product === 'area26' && inner && !inner.disabled) {
    inner.value = language.value;
    inner.dispatchEvent(new Event('change'));
    syncLocation();
    return;
  }
  const url = new URL(frame.contentWindow.location.href);
  url.searchParams.set('lang', language.value);
  frame.contentWindow.location.replace(url);
};

frame.onload = () => {
  const game = frame.contentWindow;
  const doc = frame.contentDocument;
  if (!doc || game.location.origin !== location.origin) return;
  if (product === 'area26') {
    const oldHeader = doc.querySelector('body > header');
    if (oldHeader) {
      oldHeader.hidden = true;
      doc.querySelector('main').style.paddingTop = '16px';
    }
    // The separate flight guide can return to aircraft selection in this same frame.
    const back = doc.getElementById('back');
    if (back) back.href = entry.pathname + new URL(back.href).search;
    const privacy = doc.getElementById('privacy');
    if (privacy) privacy.target = '_top';
    doc.querySelector('form')?.addEventListener('change', () => queueMicrotask(syncLocation));
  }
  // Navigation API covers pushState and replaceState. Older engines also get UI and Back events.
  game.navigation?.addEventListener('currententrychange', syncLocation);
  game.addEventListener('popstate', syncLocation);
  if (!game.navigation && doc.getElementById('game-stage')) {
    const observer = new MutationObserver(syncLocation);
    observer.observe(doc.getElementById('game-stage'), {childList:true});
    observer.observe(doc.getElementById('lobby-view'), {attributes:true, attributeFilter:['hidden']});
  }
  syncLocation();
  language.disabled = false;
};
document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
updateHeader(locales.includes(requested) ? requested : 'en');
language.disabled = true;
frame.src = entry.href;
