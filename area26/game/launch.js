'use strict';
const params = new URLSearchParams(location.search);
const lang = ['ko', 'en', 'ja', 'es'].includes(params.get('lang')) ? params.get('lang') : 'en';
const craft = params.get('craft') === 'swift' ? 'swift' : 'kestrel';
const words = {
  en: ['Desert Canyon Raid', 'Loading', 'Preparing for takeoff', 'Rotate your device to landscape for a larger view.', 'Could not start. Check your connection and WebGL 2 support.'],
  ko: ['사막 협곡 공습', '불러오는 중', '출격 준비 중', '휴대폰을 가로로 돌리면 더 크게 플레이할 수 있습니다.', '실행할 수 없습니다. 네트워크와 브라우저의 WebGL 2 지원 여부를 확인해 주세요.'],
  ja: ['砂漠の峡谷を襲撃', '読み込み中', '出撃準備中', '横向きにすると大きな画面でプレイできます。', '起動できません。通信環境と WebGL 2 の対応状況をご確認ください。'],
  es: ['Asalto al cañón', 'Cargando', 'Preparando el despegue', 'Gira el dispositivo para jugar en horizontal.', 'No se pudo iniciar. Comprueba la conexión y la compatibilidad con WebGL 2.']
}[lang];
document.documentElement.lang = lang;
const back = document.querySelector('#back');
back.href = '../?lang=' + lang + '&craft=' + craft;
window.returnToHangar = function (locale) {
  const destination = new URL(back.href);
  destination.searchParams.set('lang', locale);
  location.replace(destination);
};
const canvas = document.querySelector('canvas');
const progress = document.querySelector('progress');
const statusLine = document.querySelector('#status');
document.querySelector('#title').textContent = words[0];
document.querySelector('#rotate').textContent = words[3];
statusLine.textContent = words[1] + '…';

// GitHub Pages does not let a site set Content-Encoding on precompressed files.
// Supply the engine's expected WASM response without modifying the Godot runtime.
const fetchAsset = window.fetch.bind(window);
async function loadGameFile(input, options) {
  if (input !== 'game.wasm') return fetchAsset(input, options);
  const response = await fetchAsset('game.wasm.gz', options);
  if (!response.ok) throw new Error('Engine download failed: ' + response.status);
  const bytes = response.body.pipeThrough(new DecompressionStream('gzip'));
  return new Response(bytes, {headers: {'Content-Type': 'application/wasm'}});
}

async function launch() {
  const missing = Engine.getMissingFeatures({threads: false});
  if (missing.length) throw new Error(missing.join(', '));
  const fileSizes = await fetchAsset('sizes.json').then(response => response.json());
  const engine = new Engine({
    canvas, executable: 'game', args: ['--', lang, craft], fileSizes,
    persistentPaths: [], canvasResizePolicy: 2,
    onProgress(current, total) {
      if (!total) return;
      const n = Math.min(100, Math.floor(100 * current / total));
      progress.value = n;
      statusLine.textContent = n === 100 ? words[2] + '…' : words[1] + ' · ' + n + '%';
    },
    onExit() { location.replace(back.href); }
  });
  window.fetch = loadGameFile;
  try {
    await engine.startGame();
  } finally {
    window.fetch = fetchAsset;
  }
  document.querySelector('#loading').hidden = true;
  canvas.focus({preventScroll:true});
}
launch().catch(error => {
  console.error(error);
  progress.hidden = true;
  statusLine.textContent = words[4];
});
