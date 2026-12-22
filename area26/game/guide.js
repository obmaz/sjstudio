'use strict';

const query = new URLSearchParams(location.search);
const lang = ['ko', 'en', 'ja', 'es'].includes(query.get('lang')) ? query.get('lang') : 'en';
const craft = query.get('craft') === 'swift' ? 'swift' : 'kestrel';
const labels = {
  ko: {
    back:'기체 선택', guide:'조작 방법', keyboard:'키보드', touch:'터치',
    move:'이동', fire:'주포', kestrel:'근거리 확산탄', swift:'쌍발 유도탄', arc:'아크 포드', nova:'노바', dodge:'회피', pause:'일시정지',
    drag:'드래그로 이동하면 주포가 자동으로 발사됩니다. 오른쪽 버튼으로 공격하거나 회피하세요.',
    full:'전체화면', exit:'전체화면 종료', wide:'가로 모드', auto:'자동 회전',
    unavailable:'이 브라우저에서는 전체화면을 사용할 수 없습니다. 가로 모드는 사용할 수 있습니다.',
    loading:'불러오는 중', ready:'출격 준비 완료', start:'전투 시작', error:'네트워크와 WebGL 2 지원 여부를 확인해 주세요.', retry:'다시 시도'
  },
  en: {
    back:'Aircraft', guide:'Controls', keyboard:'Keyboard', touch:'Touch',
    move:'Move', fire:'Fire', kestrel:'Scatter shot', swift:'Twin missiles', arc:'Arc Pod', nova:'Nova', dodge:'Dodge', pause:'Pause',
    drag:'Drag to fly. Your main gun fires automatically. Use the buttons on the right to attack or dodge.',
    full:'Fullscreen', exit:'Exit fullscreen', wide:'Landscape', auto:'Auto-rotate',
    unavailable:'Fullscreen is unavailable in this browser. You can still use landscape mode.',
    loading:'Loading', ready:'Ready for takeoff', start:'Start mission', error:'Check your connection and WebGL 2 support.', retry:'Retry'
  },
  ja: {
    back:'機体選択', guide:'操作方法', keyboard:'キーボード', touch:'タッチ',
    move:'移動', fire:'主砲', kestrel:'近距離散弾', swift:'連装誘導弾', arc:'アークポッド', nova:'ノヴァ', dodge:'回避', pause:'一時停止',
    drag:'ドラッグで移動すると主砲が自動発射されます。右のボタンで攻撃・回避。',
    full:'全画面', exit:'全画面を終了', wide:'横向き', auto:'自動回転',
    unavailable:'このブラウザは全画面表示に対応していません。横向きでプレイできます。',
    loading:'読み込み中', ready:'出撃準備完了', start:'戦闘開始', error:'通信環境と WebGL 2 の対応状況をご確認ください。', retry:'再試行'
  },
  es: {
    back:'Aviones', guide:'Controles', keyboard:'Teclado', touch:'Táctil',
    move:'Mover', fire:'Disparar', kestrel:'Disparo disperso', swift:'Misiles dobles', arc:'Arco', nova:'Nova', dodge:'Esquivar', pause:'Pausa',
    drag:'Arrastra para volar. El cañón dispara automáticamente. Usa los botones de la derecha para atacar o esquivar.',
    full:'Pantalla completa', exit:'Salir de pantalla completa', wide:'Horizontal', auto:'Automático',
    unavailable:'Este navegador no permite usar la pantalla completa. Puedes jugar en horizontal.',
    loading:'Cargando', ready:'Listo para despegar', start:'Iniciar misión', error:'Comprueba la conexión y la compatibilidad con WebGL 2.', retry:'Reintentar'
  }
}[lang];

const byId = id => document.getElementById(id);
const stage = byId('stage');
const frame = byId('game');
const start = byId('start');
const back = byId('back');
const touchDevice = navigator.maxTouchPoints > 0 || matchMedia('(pointer: coarse)').matches;
document.documentElement.lang = lang;
document.querySelectorAll('[data-t]').forEach(el => {
  el.textContent = labels[el.dataset.t === 'special' ? craft : el.dataset.t];
});
back.href = '../?lang=' + lang + '&craft=' + craft;
back.setAttribute('aria-label', labels.back);
byId('model').textContent = craft === 'swift' ? 'S-24  /  ZEPHYR' : 'K-26  /  VANGUARD';
byId('status').textContent = labels.loading + '…';
byId('progress').setAttribute('aria-label', labels.loading);

function showGuide(touch) {
  byId('keys').hidden = touch;
  byId('pad').hidden = !touch;
  byId('keyboard').setAttribute('aria-pressed', !touch);
  byId('touch').setAttribute('aria-pressed', touch);
}
byId('touch').onclick = () => showGuide(true);
byId('keyboard').onclick = () => showGuide(false);
showGuide(touchDevice);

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
if (touchDevice) setupDisplay();

function onProgress(current, total) {
  if (!total || !start.disabled) return;
  const n = Math.min(100, Math.floor(100 * current / total));
  byId('progress').value = n;
  byId('status').textContent = labels.loading + ' · ' + n + '%';
}

function onExit(locale) {
  const destination = new URL(back.href);
  destination.searchParams.set('lang', locale);
  location.replace(destination);
}

function failure(error) {
  console.error(error);
  byId('progress').hidden = true;
  byId('status').textContent = labels.error;
  start.disabled = false;
  start.textContent = labels.retry;
  start.onclick = () => location.reload();
}

frame.onload = async () => {
  try {
    const run = await frame.contentWindow.prepareGame({lang, craft, onProgress, onExit});
    byId('progress').value = 100;
    byId('status').textContent = labels.ready;
    start.disabled = false;
    start.onclick = async () => {
      start.disabled = true;
      frame.inert = false;
      frame.contentWindow.focus();
      try {
        await run();
        byId('loading').hidden = true;
        back.hidden = true;
        stage.classList.add('playing');
      } catch (error) {
        frame.inert = true;
        failure(error);
      }
    };
    if (!touchDevice && document.activeElement === document.body) start.focus({preventScroll:true});
  } catch (error) {
    failure(error);
  }
};
frame.src = 'frame.html';
