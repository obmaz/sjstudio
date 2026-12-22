import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../language.js', import.meta.url), 'utf8');

function browser(languages, search = '', storage = new Map()) {
  const location = { search };
  const navigator = { languages, language: languages?.[0] };
  const localStorage = storage && {
    getItem: key => storage.get(key),
    setItem: (key, value) => storage.set(key, value),
  };
  return runInNewContext(script + '\nstudioLanguage', { location, navigator, localStorage, URLSearchParams });
}

test('use the first supported browser preference before inferring a regional language', () => {
  assert.equal(browser(['ko-KR', 'en-US']).resolve(), 'ko');
  assert.equal(browser(['ca-ES', 'ja-JP', 'en-US']).resolve(), 'ja');
  assert.equal(browser(['es-419', 'en-GB']).resolve(), 'es');
  assert.equal(browser(['ca-ES']).resolve(), 'es');
  assert.equal(browser(['zh-Hant-JP']).resolve(), 'ja');
});

test('fall back to Korean for unavailable, unknown, or unsupported locales', () => {
  for (const tags of [undefined, [], ['xx-XX'], ['fr-FR'], ['bad tag'], ['zh-Hant-TW']]) {
    assert.equal(browser(tags).resolve(), 'ko');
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
