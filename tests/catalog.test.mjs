import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, root), 'utf8');
const inline = read('index.html').match(/<script>([\s\S]*?)<\/script>/)[1];

function catalog() {
  const tabs = {
    contains: () => false,
    querySelector: () => ({ id: 'current-tab', getBoundingClientRect: () => ({}) }),
    setAttribute() {},
  };
  const link = () => ({ setAttribute() {}, removeAttribute() {} });
  const elements = {
    'game-tabs': tabs, 'games-link': link(), 'gamebooks-link': link(), 'apps-link': link(),
    'app-root': { setAttribute() {} }, viewer: { close() {} }, language: { addEventListener() {} },
  };
  const browser = {
    URL, URLSearchParams, location: new URL('https://example.org/?lang=ko'),
    document: { getElementById: id => elements[id] }, window: { addEventListener() {} },
    studioLanguage: { forEntry: () => 'ko' }, tabRail: { reveal() {} },
    switchProduct() {},
  };
  const context = runInNewContext([
    read('commuzip/info.js'), inline,
    '({ GAMES, GAMEBOOKS, APPS, CATALOGS, productHero, linkFor, location, restorePage, renderTabs, get state() { return state; } })',
  ].join('\n'), browser);
  return { context, tabs };
}

test('all game, gamebook and app tabs have unique IDs, local icons and English fallback text', () => {
  const { context } = catalog();
  const ids = new Set();
  for (const item of [...context.GAMES, ...context.GAMEBOOKS, ...context.APPS]) {
    assert.match(item.id, /^[a-z0-9-]+$/);
    assert.ok(!ids.has(item.id), item.id);
    ids.add(item.id);
    assert.ok(item.i18n.en, item.id);
    assert.ok(item.icon && statSync(new URL(item.icon, root)).isFile(), item.id);
  }
});

test('Tank War ships eight screens and cover art for both gallery languages', () => {
  const { context } = catalog();
  const game = context.GAMES.find(item => item.id === 'tankwar');
  assert.equal(game.screenshotCount, 8);
  for (const lang of ['ko', 'en']) {
    assert.ok(game.assetLangs.includes(lang));
    const dir = new URL(game.assetDir + '/' + lang + '/', root);
    const files = Array.from({ length: game.screenshotCount }, (_, i) => 'shot_' + String(i + 1).padStart(2, '0'));
    for (const name of ['feature', ...files]) {
      assert.ok(statSync(new URL(name + '.jpg', dir)).size > 0, lang + '/' + name);
    }
  }
});

test('every localized gallery describes each screenshot in order', () => {
  const { context } = catalog();
  for (const item of Object.values(context.CATALOGS).flat()) {
    const count = item.screenshotCount || item.screenshots?.length;
    if (!count) continue;
    for (const [lang, copy] of Object.entries(item.i18n)) {
      const label = item.id + ' ' + lang;
      assert.equal(copy.shots?.length, count, label);
      for (const description of copy.shots) assert.ok(description.trim(), label);
    }
  }
});

test('English launch links distinguish the Korean-only gamebook from localized games', () => {
  const { context } = catalog();
  const book = context.GAMEBOOKS.find(item => item.id === 'gamebook-hell');
  const hero = context.productHero(book, 'en', 'ko');
  assert.ok(hero.includes('href="./gamebook-hell/play/?lang=ko"'));
  assert.match(hero, /in Korean/);
  const game = context.GAMES.find(item => item.id === 'area26');
  assert.ok(context.productHero(game, 'en', 'en').includes('href="./area26/?lang=en"'));
});

test('new games, gamebooks and apps use the shared tab markup even with fewer translations', () => {
  const { context, tabs } = catalog();
  for (const section of ['game', 'gamebook', 'app']) {
    const id = 'extra-' + section;
    const items = context.CATALOGS[section];
    items.push({ id, icon: 'extra.png', i18n: { en: { tab: 'Extra' } } });
    context.location.search = '?' + section + '=' + items[0].id;
    context.restorePage();
    context.renderTabs();
    assert.match(tabs.innerHTML, /<img src="extra\.png"[^>]*>Extra<\/button>/);
    context.location.search = '?' + section + '=' + id;
    context.restorePage();
    context.renderTabs();
    assert.equal(context.state.shown, 'en');
    const active = tabs.innerHTML.match(/<button [^>]*aria-selected="true"[^>]*>/g);
    assert.equal(active.length, 1);
    assert.ok(active[0].includes('id="tab-' + id + '"'));
  }
});

test('gamebook addresses open their own section and switching sections leaves one product in the URL', () => {
  const { context } = catalog();
  for (const address of ['?gamebook=gamebook-hell', '#gamebooks', '#gamebook-hell']) {
    context.location.search = '';
    context.location.hash = '';
    if (address[0] === '?') context.location.search = address;
    else context.location.hash = address;
    context.restorePage();
    assert.equal(context.state.section, 'gamebook', address);
    assert.equal(context.state.item.id, 'gamebook-hell', address);
  }
  context.location.href = 'https://example.org/?gamebook=gamebook-hell&lang=ko';
  assert.equal(context.linkFor('app', 'commuzip', 'ko').search, '?lang=ko&app=commuzip');
  assert.equal(context.linkFor('game', 'area26', 'ko').search, '?lang=ko&game=area26');
});
