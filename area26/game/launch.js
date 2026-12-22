'use strict';

// Keep Godot in its own viewport so the browser maps rotated touch coordinates.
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

// Load both files during aircraft selection, but don't run any game frames yet.
window.prepareGame = async function ({onProgress, onExit}) {
  let lang;
  window.returnToHangar = onExit;
  const missing = Engine.getMissingFeatures({threads: false});
  if (missing.length) throw new Error(missing.join(', '));
  const fileSizes = await fetchAsset('sizes.json').then(response => response.json());
  const canvas = document.querySelector('canvas');
  const engine = new Engine({
    canvas, executable: 'game',
    fileSizes, persistentPaths: [], canvasResizePolicy: 2, onProgress,
    onExit() { onExit(lang); }
  });
  window.fetch = loadGameFile;
  try {
    await Promise.all([engine.init('game'), engine.preloadFile('game.pck', 'game.pck')]);
  } finally {
    window.fetch = fetchAsset;
  }
  return async (locale, craft) => {
    lang = locale;
    document.documentElement.lang = lang;
    await engine.start({args: ['--main-pack', 'game.pck', '--', lang, craft]});
    canvas.focus({preventScroll:true});
  };
};
