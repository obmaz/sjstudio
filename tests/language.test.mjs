import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../language.js', import.meta.url), 'utf8');

function browser(languages, search = '', storage = new Map(), history) {
  const location = { search };
  const navigator = { languages, language: languages?.[0] };
  const localStorage = storage && {
    getItem: key => storage.get(key),
    setItem: (key, value) => storage.set(key, value),
  };
  return runInNewContext(script + '\nstudioLanguage', { location, navigator, localStorage, history, URLSearchParams });
}

test('use the first supported browser preference before inferring a regional language', () => {
  assert.equal(browser(['ko-KR', 'en-US']).resolve(), 'ko');
  assert.equal(browser(['ca-ES', 'ja-JP', 'en-US']).resolve(), 'ja');
  assert.equal(browser(['es-419', 'en-GB']).resolve(), 'es');
  assert.equal(browser(['pt-BR', 'en-US']).resolve(), 'pt');
  assert.equal(browser(['fr-CA', 'en-CA']).resolve(), 'fr');
  assert.equal(browser(['ca-ES']).resolve(), 'es');
  assert.equal(browser(['zh-Hant-JP']).resolve(), 'ja');
});

test('fall back to English for unavailable, unknown, or unsupported locales', () => {
  for (const tags of [undefined, [], ['xx-XX'], ['de-DE'], ['bad tag'], ['zh-Hant-TW']]) {
    assert.equal(browser(tags).resolve(), 'en');
    assert.equal(browser(tags).resolve(['ko', 'en']), 'en');
  }
});

test('a shared link overrides a saved choice for that visit only', () => {
  const storage = new Map();
  const visit = query => browser(['en-US'], query, storage);
  assert.equal(visit().resolve(), 'en');
  assert.equal(storage.size, 0);
  visit().remember('ja');
  assert.equal(visit('?lang=ES-mx').resolve(), 'es');
  assert.equal(visit().resolve(), 'ja');
  assert.equal(visit('?lang=invalid').resolve(), 'ja');
  assert.equal(visit('?lang=ja').resolve(['ko', 'en']), 'en');
});

test('browser and URL selection still work without storage', () => {
  const page = browser(['es-MX'], '', null);
  page.remember('en');
  assert.equal(page.resolve(), 'es');
  assert.equal(browser(['es-MX'], '?lang=en', null).resolve(), 'en');
});

test('Back restores the original language after a preference change on another tab', () => {
  const storage = new Map();
  const history = { state: null, replaceState(state) { this.state = state; } };
  const home = browser(['ko-KR'], '', storage, history);
  assert.equal(home.forEntry(), 'ko');
  browser(['ko-KR'], '?game=overrun26', storage).remember('ja');
  assert.equal(home.forEntry(), 'ko');
  assert.equal(browser(['ko-KR'], '', storage).resolve(), 'ja');
});

test('initializing a gallery entry keeps its screenshot and does not persist a shared language', () => {
  const storage = new Map();
  const history = { state: { shot: 3, lang: 'ja' }, replaceState(state) { this.state = state; } };
  const page = browser(['ko-KR'], '?lang=es', storage, history);
  assert.equal(page.forEntry(), 'es');
  assert.equal(history.state.shot, 3);
  assert.equal(history.state.lang, 'es');
  assert.equal(storage.size, 0);
});

test('policy visits keep a supported language across reloads and ignore unsupported URL languages', () => {
  const storage = new Map();
  const history = { state: { lang: 'ja', extra: 1 }, replaceState(state) { this.state = state; } };
  const visit = () => browser(['ko-KR'], '?lang=ja', storage, history).forEntry(['en', 'ko']);
  assert.equal(visit(), 'ko');
  assert.equal(history.state.extra, 1);
  browser(['en'], '', storage).remember('en');
  assert.equal(visit(), 'ko');
  assert.equal(storage.get('sjstudio.language'), 'en');
});

test('switching a policy language preserves the rest of the address and history state', () => {
  const policy = readFileSync(new URL('../assets/privacy.js', import.meta.url), 'utf8');
  const storage = new Map();
  const history = { state: { extra: 1 }, replaceState(state, _, url) { this.state = state; this.url = url; } };
  const sections = [{ lang: 'ko' }, { lang: 'en' }];
  const buttons = sections.map(({ lang }) => ({
    lang,
    addEventListener(type, handler) { this[type] = handler; },
    setAttribute(name, value) { this[name] = value; },
  }));
  const document = {
    documentElement: {},
    querySelectorAll: selector => ({ '.lang-btn': buttons, '.policy-section': sections })[selector],
  };
  const studioLanguage = browser(['ko'], '', storage, history);
  const location = new URL('https://example.org/privacy.html?from=app#contact');
  runInNewContext(policy + "\nsetupPolicy({ko:'방침', en:'Policy'})", { studioLanguage, document, history, location, URL });
  assert.equal(document.documentElement.lang, 'ko');
  assert.equal(storage.size, 0);
  buttons[1].click();
  assert.equal(history.url.href, 'https://example.org/privacy.html?from=app&lang=en#contact');
  assert.equal(history.state.lang, 'en');
  assert.equal(history.state.extra, 1);
  assert.equal(storage.get('sjstudio.language'), 'en');
  assert.equal(document.title, 'Policy');
  assert.deepEqual(sections.map(s => s.hidden), [true, false]);
  assert.deepEqual(buttons.map(b => b['aria-pressed']), ['false', 'true']);
});
