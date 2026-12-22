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
  }
};

const byId = id => document.getElementById(id);
const stage = byId('stage');
const frame = byId('game');
const launch = form.querySelector('button');
const statusLine = byId('status');
const touchDevice = navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;

function setupDisplay(labels) {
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
    button.querySelector('span').textContent = label;
    button.title = label;
  }
  function refresh() {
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
      notice.textContent = labels.unavailable;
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
  byId('display').hidden = false;
}

let progress = 0;
function showProgress() {
  if (!launch.disabled) return;
  const label = messages[language.value].loading;
  launch.querySelector('span').textContent = progress ? label + ' ' + progress + '%' : label + '…';
}

function onProgress(current, total) {
  if (total) progress = Math.min(100, Math.floor(100 * current / total));
  showProgress();
}

function onExit() {
  // Release the WASM instance and keep both selections in the current history entry.
  location.replace(url.href);
}

function preload() {
  return new Promise((resolve, reject) => {
    frame.onload = () => {
      try {
        resolve(frame.contentWindow.prepareGame({onProgress, onExit}));
      } catch (error) {
        reject(error);
      }
    };
    frame.onerror = reject;
    frame.src = 'game/frame.html';
  }).catch(error => {
    console.error(error);
    return null;
  });
}

let prepared = preload();
form.onsubmit = async event => {
  event.preventDefault();
  if (launch.disabled) return;
  const lang = language.value;
  const craft = form.elements.craft.value;
  const labels = messages[lang];
  const choices = form.querySelector('fieldset');
  launch.disabled = choices.disabled = language.disabled = true;
  statusLine.hidden = true;
  showProgress();
  try {
    const run = await (prepared ??= preload());
    if (!run) throw new Error('Game unavailable');
    stage.hidden = false;
    frame.inert = false;
    frame.contentWindow.focus();
    await run(lang, craft);
    stage.classList.add('playing');
    document.querySelector('main').hidden = document.querySelector('header').hidden = true;
    if (touchDevice) setupDisplay(labels);
  } catch (error) {
    console.error(error);
    prepared = null;
    progress = 0;
    stage.hidden = frame.inert = true;
    launch.disabled = choices.disabled = language.disabled = false;
    launch.querySelector('span').textContent = labels.retry;
    statusLine.textContent = labels.error;
    statusLine.hidden = false;
  }
};
