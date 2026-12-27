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
    'game-tabs': tabs, 'games-link': link(), 'apps-link': link(),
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
    '({ GAMES, APPS, location, restorePage, renderTabs, get state() { return state; } })',
  ].join('\n'), browser);
  return { context, tabs };
}

test('all game and app tabs have unique IDs, local icons and English fallback text', () => {
  const { context } = catalog();
  const ids = new Set();
  for (const item of [...context.GAMES, ...context.APPS]) {
    assert.match(item.id, /^[a-z0-9-]+$/);
    assert.ok(!ids.has(item.id), item.id);
    ids.add(item.id);
    assert.ok(item.i18n.en, item.id);
    assert.ok(item.icon && statSync(new URL(item.icon, root)).isFile(), item.id);
  }
});

test('new games and apps use the shared tab markup even with fewer translations', () => {
  const { context, tabs } = catalog();
  for (const section of ['game', 'app']) {
    const id = 'extra-' + section;
    const items = section === 'game' ? context.GAMES : context.APPS;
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
