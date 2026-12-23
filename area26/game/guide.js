'use strict';

const messages = {
  ko: {
    full:'전체화면', exit:'전체화면 종료', wide:'가로 모드', auto:'자동 회전',
    unavailable:'이 브라우저에서는 전체화면을 사용할 수 없습니다. 가로 모드는 사용할 수 있습니다.',
    loading:'불러오는 중', error:'네트워크와 WebGL 2 지원 여부를 확인해 주세요.', retry:'다시 시도'
  },
  en: {
    full:'Fullscreen', exit:'Exit fullscreen', wide:'Landscape', auto:'Auto-rotate',
    unavailable:'Fullscreen is unavailable in this browser. You can still use landscape mode.',
    loading:'Loading', error:'Check your connection and WebGL 2 support.', retry:'Retry'
  },
  ja: {
    full:'全画面', exit:'全画面を終了', wide:'横向き', auto:'自動回転',
    unavailable:'このブラウザは全画面表示に対応していません。横向きでプレイできます。',
    loading:'読み込み中', error:'通信環境と WebGL 2 の対応状況をご確認ください。', retry:'再試行'
  },
  es: {
    full:'Pantalla completa', exit:'Salir de pantalla completa', wide:'Horizontal', auto:'Automático',
    unavailable:'Este navegador no permite usar la pantalla completa. Puedes jugar en horizontal.',
    loading:'Cargando', error:'Comprueba la conexión y la compatibilidad con WebGL 2.', retry:'Reintentar'
  },
  pt: {
    full:'Tela cheia', exit:'Sair da tela cheia', wide:'Horizontal', auto:'Giro automático',
    unavailable:'Este navegador não permite usar a tela cheia. Você ainda pode jogar na horizontal.',
    loading:'Carregando', error:'Verifique a conexão e a compatibilidade com WebGL 2.', retry:'Tentar de novo'
  },
  fr: {
    full:'Plein écran', exit:'Quitter le plein écran', wide:'Paysage', auto:'Rotation automatique',
    unavailable:'Ce navigateur ne permet pas le plein écran. Tu peux quand même jouer en mode paysage.',
    loading:'Chargement', error:'Vérifie la connexion et la compatibilité avec WebGL 2.', retry:'Réessayer'
  }
};
// The game itself has no Portuguese or French text yet.
const gameLanguage = lang => ['ko', 'en', 'ja', 'es'].includes(lang) ? lang : 'en';

const byId = id => document.getElementById(id);
const stage = byId('stage');
const frame = byId('game');
const retry = byId('retry');
const statusLine = byId('status');
const touchDevice = navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
const url = new URL(location.href);
const requested = url.searchParams.get('lang') || navigator.language.slice(0, 2);
let lang = Object.hasOwn(messages, requested) ? requested : 'en';
document.documentElement.lang = lang;
let refreshDisplay;

function setupDisplay() {
  const full = byId('fullscreen');
  const wide = byId('landscape');
  const notice = byId('notice');
  let timeout;
  let lockRequested = false;
  // Fullscreen the studio page so the return link stays above the game.
  const displayPage = window.frameElement?.id === 'player' ? parent.document : document;
  const active = () => Boolean(displayPage.fullscreenElement || displayPage.webkitFullscreenElement);
  function update(button, pressed, label) {
    button.setAttribute('aria-pressed', pressed);
    button.setAttribute('aria-label', label);
    button.title = label;
  }
  function refresh() {
    const labels = messages[lang];
    update(full, active(), active() ? labels.exit : labels.full);
    const landscape = stage.classList.contains('landscape');
    update(wide, landscape, landscape ? labels.auto : labels.wide);
    // The CSS viewport rotation also works when native orientation locking is unavailable.
    if (active() && landscape && screen.orientation?.lock) {
      lockRequested = true;
      screen.orientation.lock('landscape').catch(() => {});
    } else if (lockRequested) {
      lockRequested = false;
      try { screen.orientation.unlock(); } catch { /* Already unlocked on fullscreen exit. */ }
    }
  }
  full.onclick = async () => {
    notice.hidden = true;
    try {
      if (active()) {
        await (displayPage.exitFullscreen || displayPage.webkitExitFullscreen).call(displayPage);
      } else {
        const root = displayPage.documentElement;
        await (root.requestFullscreen || root.webkitRequestFullscreen).call(root);
      }
    } catch {
      notice.textContent = messages[lang].unavailable;
      notice.hidden = false;
      clearTimeout(timeout);
      timeout = setTimeout(() => { notice.hidden = true; }, 3500);
    }
  };
  wide.onclick = () => {
    notice.hidden = true;
    stage.classList.toggle('landscape');
    refresh();
  };
  for (const type of ['fullscreenchange', 'webkitfullscreenchange']) {
    displayPage.addEventListener(type, refresh);
    window.addEventListener('pagehide', () => displayPage.removeEventListener(type, refresh), { once: true });
  }
  // Keep flight input focused while using the display controls.
  byId('display').onpointerdown = event => {
    if (stage.classList.contains('playing')) event.preventDefault();
  };
  refresh();
  refreshDisplay = refresh;
  byId('display').hidden = false;
}

let progress = 0;
function showProgress() {
  const labels = messages[lang];
  statusLine.textContent = retry.hidden ? labels.loading + (progress ? ' ' + progress + '%' : '…') : labels.error;
  retry.textContent = labels.retry;
}

function onProgress(current, total) {
  if (total) progress = Math.min(100, Math.floor(100 * current / total));
  showProgress();
}

function failed(error) {
  console.error(error);
  retry.hidden = false;
  byId('loading').hidden = false;
  showProgress();
}

// The studio header can switch languages without restarting a flight.
window.setDemoLanguage = next => {
  if (!Object.hasOwn(messages, next)) return;
  lang = next;
  document.documentElement.lang = lang;
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
  showProgress();
  refreshDisplay?.();
  frame.contentWindow.setDemoLanguage?.(gameLanguage(lang));
  if (stage.classList.contains('playing')) frame.contentWindow.focus();
};
retry.onclick = () => location.reload();
frame.onerror = failed;
frame.onload = async () => {
  try {
    const run = await frame.contentWindow.prepareGame({onProgress, onExit: () => failed('Game stopped')});
    frame.inert = false;
    const initialLang = lang;
    await run(gameLanguage(initialLang), url.searchParams.get('craft') === 'swift' ? 'swift' : 'kestrel');
    if (lang !== initialLang) frame.contentWindow.setDemoLanguage?.(gameLanguage(lang));
    byId('loading').hidden = true;
    stage.classList.add('playing');
    if (touchDevice) setupDisplay();
    frame.contentWindow.focus();
  } catch (error) {
    failed(error);
  }
};
showProgress();
frame.src = 'game/frame.html?v=4';
