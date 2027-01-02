const copy = {
  ko: {
    preparing:'트랙 준비 중…',
    keys:'← → 조향 · ↓ 제동 · Space 드리프트 · Shift 니트로', touch:'자동 가속 · 왼쪽 스틱으로 조향 · 오른쪽 페달로 제동',
    finish:'팜 비치 완주!', timeout:'시간 종료', retry:'다시 달리기', home:'게임 소개', time:'주행 시간',
    error:'로딩 실패', help:'인터넷 연결과 브라우저의 WebGL 2 지원 여부를 확인해 주세요.', reload:'다시 시도'
  },
  en: {
    preparing:'Preparing the track…',
    keys:'← → Steer · ↓ Brake · Space Drift · Shift Nitro', touch:'Automatic acceleration · Steer with the left stick · Brake with the right pedal',
    finish:'Race complete!', timeout:'Time’s up!', retry:'Race again', home:'About the game', time:'Race time',
    error:'Unable to load', help:'Check your connection and WebGL 2 support.', reload:'Try again'
  },
  ja: {
    preparing:'コース準備中…',
    keys:'← → ハンドル操作 · ↓ ブレーキ · Space ドリフト · Shift ニトロ', touch:'自動加速 · 左のスティックでハンドル操作 · 右のペダルでブレーキ',
    finish:'完走！', timeout:'タイムアップ', retry:'もう一度走る', home:'ゲーム紹介', time:'走行タイム',
    error:'読み込み失敗', help:'接続とブラウザの WebGL 2 対応をご確認ください。', reload:'再試行'
  },
  es: {
    preparing:'Preparando la pista…',
    keys:'← → Girar · ↓ Frenar · Espacio para derrapar · Mayús para nitro', touch:'Aceleración automática · Joystick izquierdo para girar · Pedal derecho para frenar',
    finish:'¡Carrera completada!', timeout:'Se acabó el tiempo', retry:'Volver a correr', home:'Sobre el juego', time:'Tiempo de carrera',
    error:'Error de carga', help:'Comprueba la conexión y la compatibilidad con WebGL 2.', reload:'Reintentar'
  },
  pt: {
    preparing:'Preparando a pista…',
    keys:'← → Virar · ↓ Frear · Espaço para derrapar · Shift para nitro', touch:'Aceleração automática · Controle à esquerda para virar · Pedal à direita para frear',
    finish:'Corrida concluída!', timeout:'Tempo esgotado', retry:'Correr de novo', home:'Sobre o jogo', time:'Tempo de corrida',
    error:'Erro ao carregar', help:'Verifique a conexão e a compatibilidade com WebGL 2.', reload:'Tentar de novo'
  },
  fr: {
    preparing:'Préparation du circuit…',
    keys:'← → Tourner · ↓ Freiner · Espace pour déraper · Maj pour la nitro', touch:'Accélération automatique · Joystick à gauche pour tourner · Pédale à droite pour freiner',
    finish:'Course terminée !', timeout:'Temps écoulé', retry:'Recommencer', home:'Fiche du jeu', time:'Temps de course',
    error:'Échec du chargement', help:'Vérifie la connexion et la compatibilité avec WebGL 2.', reload:'Réessayer'
  }
};
const requested = new URLSearchParams(location.search).get('lang') || navigator.language.slice(0, 2);
const lang = Object.hasOwn(copy, requested) ? requested : 'en';
const text = copy[lang];
const byId = id => document.getElementById(id);
const canvas = byId('canvas');
const home = byId('home');
const cover = byId('cover');
const retry = byId('retry');
document.documentElement.lang = lang;
home.href += '&lang=' + lang;
home.textContent = text.home;
retry.onclick = () => location.reload();
byId('controls').textContent = matchMedia('(pointer:coarse)').matches ? text.touch : text.keys;

function showResult(state, seconds) {
  const failed = state === 'error';
  const hundredths = Math.round(seconds * 100);
  const pad = n => String(n).padStart(2, '0');
  const time = pad(Math.floor(hundredths / 6000)) + ':' + pad(Math.floor(hundredths / 100) % 60) + '.' + pad(hundredths % 100);
  byId('title').textContent = text[state];
  byId('summary').textContent = failed ? text.help : 'PALM BEACH  ·  ' + text.time + '  ' + time;
  retry.textContent = failed ? text.reload : text.retry;
  byId('loading').hidden = true;
  byId('result').hidden = false;
  cover.hidden = false;
  canvas.inert = true;
  document.body.dataset.state = state;
  retry.focus({preventScroll:true});
}

function gameEvent(line) {
  if (!line.startsWith('PALM_BEACH ')) return;
  const [, state, seconds] = line.split(' ');
  if (state === 'home') return home.click();
  if (state === 'retry') return retry.click();
  if (state === 'finish' || state === 'timeout') return showResult(state, Number(seconds));
  if (state === 'ready') {
    cover.hidden = true;
    canvas.focus({preventScroll:true});
  }
  document.body.dataset.state = state;
}

async function launch() {
  const missing = Engine.getMissingFeatures({threads:false});
  if (missing.length) throw new Error(missing.join(', '));
  const sizes = {'game.wasm':32012415, 'game.pck':33677244};
  const total = sizes['game.wasm'] + sizes['game.pck'];
  const loaded = {'game.wasm':0, 'game.pck':0};
  const worker = new Worker('unpack.js?v=2', {type:'module'});
  const engine = new Engine({
    canvas, executable:'game', locale:lang === 'ko' ? 'ko' : 'en', persistentPaths:[],
    canvasResizePolicy:2, onPrint:gameEvent, onExit:() => home.click()
  });
  const fetchAsset = window.fetch;
  try {
    const files = {};
    const wasm = new Promise((resolve, reject) => { files['game.wasm'] = {resolve, reject}; });
    const pack = new Promise((resolve, reject) => { files['game.pck'] = {resolve, reject}; });
    const fail = reason => Object.values(files).forEach(file => file.reject(reason));
    worker.onerror = event => fail(new Error(event.message));
    worker.onmessage = ({data:{name, offset, data, error}}) => {
      if (error) return fail(new Error(error));
      if (data) return files[name].resolve(data);
      loaded[name] = offset;
      const progress = Math.floor((loaded['game.wasm'] + loaded['game.pck']) * 100 / total);
      byId('percent').textContent = progress === 100 ? text.preparing : progress + '%';
      byId('progress').value = progress;
    };
    worker.postMessage(sizes);
    // Only the WebAssembly request needs a Response. Godot accepts the pack as an ArrayBuffer.
    window.fetch = (file, options) => file === 'game.wasm'
      ? wasm.then(bytes => new Response(bytes, {headers:{'Content-Type':'application/wasm'}}))
      : fetchAsset.call(window, file, options);
    await Promise.all([engine.init('game'), wasm, pack.then(bytes => engine.preloadFile(bytes, 'game.pck'))]);
  } finally {
    window.fetch = fetchAsset;
    worker.terminate();
  }
  await engine.start({args:['--main-pack','game.pck']});
}

launch().catch(error => {
  console.error(error);
  showResult('error', 0);
});
