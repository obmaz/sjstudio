'use strict';

const frame = document.getElementById('player');
const product = document.documentElement.dataset.theme;
document.getElementById('studio-link').setAttribute('aria-label', document.title);
const language = document.getElementById('language');
const locales = Array.from(language.options, option => option.value);
const entry = new URL('embedded.html', location.href);
entry.search = location.search;
entry.hash = location.hash;
const requested = studioLanguage.resolve(locales);
entry.searchParams.set('lang', requested);

const restartWarning = {
  ko: '언어를 바꾸면 이번 판을 처음부터 다시 시작해야 해요. 언어를 바꿀까요?',
  en: 'If you switch languages, you’ll lose your progress in this round. Switch languages?',
  ja: '言語を変更すると、今回のプレイは最初からやり直しになります。変更しますか？',
  es: 'Si cambias de idioma, perderás el progreso de esta partida. ¿Quieres continuar?',
  pt: 'Se mudar o idioma, você perderá o progresso desta partida. Quer continuar?',
  fr: 'Si tu changes de langue, tu perdras ta progression dans cette partie. Continuer ?'
};

function roundInProgress(doc) {
  if (product === 'overrun26') return doc.getElementById('cover')?.hidden;
  // Possible Mission hides pause in the lobby and setup, and disables it on completion.
  const pause = doc.getElementById('hud-pause-btn');
  return product === 'possiblemission' && pause && !pause.hidden && !pause.disabled;
}

function updateHeader(lang) {
  language.value = lang;
  language.setAttribute('aria-label', studioLanguage.selectorLabel[lang]);
  document.documentElement.lang = lang;
  const home = './?game=' + product + '&lang=' + lang;
  document.getElementById('studio-link').href = home;
  document.getElementById('games-link').href = home;
  document.getElementById('gamebooks-link').href = './?gamebook=gamebook-hell&lang=' + lang;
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
  if (locales.includes(lang) && lang !== document.documentElement.lang) {
    studioLanguage.remember(lang);
    updateHeader(lang);
  }
}

language.onchange = () => {
  const previous = document.documentElement.lang;
  if (language.value === previous) return;
  if (product === 'area26' && frame.contentWindow.setDemoLanguage) {
    frame.contentWindow.setDemoLanguage(language.value);
    syncLocation();
    return;
  }
  if (roundInProgress(frame.contentDocument) && !window.confirm(restartWarning[previous])) {
    language.value = previous;
    if (product === 'overrun26') frame.contentDocument.getElementById('canvas')?.focus({preventScroll:true});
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
  if (product === 'area26') frame.inert = false;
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
updateHeader(requested);
language.disabled = true;
frame.inert = product === 'area26';
frame.src = entry.href;
