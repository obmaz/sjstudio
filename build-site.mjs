import { execFileSync } from 'node:child_process';
import { copyFile, cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { basename, join } from 'node:path';

process.chdir(import.meta.dirname);
const out = '_site';
await rm(out, { recursive: true, force: true });
await mkdir(out);
for (const entry of ['index.html', 'language.js', 'gallery.js', 'player.js', 'player.css', 'assets', 'commuzip', 'area26', 'overrun26', 'possiblemission', 'tankwar', 'raders', 'gamebook-hell', 'lanerush']) {
  await cp(entry, join(out, entry), {
    recursive: true,
    filter: path => basename(path) !== '.codex-attachments' &&
      !['possiblemission/play', 'possiblemission/play.zip'].includes(path),
  });
}
execFileSync('unzip', ['-q', 'possiblemission/play.zip', '-d', join(out, 'possiblemission/play')]);

// Keep existing launch URLs and game-relative imports. Only the published copy gets a frame.
const site = await readFile('index.html', 'utf8');
const boundary = site.indexOf('<!-- product-tabs -->');
if (boundary < 0 || !site.includes('id="studio-link"')) throw Error('Studio header not found');
const header = site.slice(0, boundary);
for (const [game, path, base, title] of [
  ['possiblemission', 'possiblemission/play', '../../', 'Possible Mission'],
  ['area26', 'area26', '../', '1945 Area26'],
  ['overrun26', 'overrun26', '../', "OverRun '26"],
]) {
  const dir = join(out, path);
  await copyFile(join(dir, 'index.html'), join(dir, 'embedded.html'));
  // Keep the game's own description and link preview.
  const source = await readFile(join(dir, 'embedded.html'), 'utf8');
  const tags = source.match(/<meta (name="description"|property="og:|name="twitter:)[^>]*>/g);
  let page = tags ? header.replace(/<meta name="description"[^>]*>/, () => tags.join('\n  ')) : header;
  if (game === 'possiblemission') {
    // This game installs as an app.
    page = page
      .replace('</head>', `<link rel="manifest" href="./${path}/manifest.webmanifest">\n</head>`);
  }
  const shell = page
    .replace('<head>', `<head>\n  <base href="${base}">`)
    .replace('<html lang="ko">', `<html lang="ko" data-theme="${game}">`)
    .replaceAll('./area26/assets/icon.png', `./${game}/assets/icon.png`)
    .replace(/<title>.*<\/title>/, `<title>${title} — SJ Studio</title>`)
    .replace('</head>', '<link rel="stylesheet" href="./player.css?v=6">\n</head>');
  await writeFile(join(dir, 'index.html'), `${shell}</header>
<main><iframe id="player"${game === 'possiblemission' ? ' data-expandable' : ''} title="${title}" allow="autoplay; gamepad; fullscreen"></iframe></main>
<script src="./language.js?v=7"></script>
<script src="./player.js?v=7"></script>
</body>
</html>
`);
}
