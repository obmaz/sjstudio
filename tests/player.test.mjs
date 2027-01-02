import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../player.js', import.meta.url), 'utf8');

function player(theme, controls, confirm) {
  const location = new URL('https://example.org/play/?lang=ko&seed=123#test');
  const requests = [];
  const game = { location: { href: location.href, replace(url) { requests.push(url.href); } } };
  const frame = { contentWindow: game, contentDocument: { getElementById: id => controls[id] } };
  const language = { setAttribute() {}, options: [{ value:'ko' }, { value:'en' }] };
  const elements = { player: frame, language, 'studio-link': { setAttribute() {} }, 'games-link': {}, 'gamebooks-link': {}, 'apps-link': {} };
  const document = {
    documentElement: { dataset: { theme } },
    getElementById: id => elements[id],
    querySelector: () => ({}),
  };
  const remembered = [];
  const studioLanguage = { selectorLabel: {}, resolve: () => 'ko', remember: lang => remembered.push(lang) };
  const getComputedStyle = () => ({ getPropertyValue: () => '' });
  const history = { replaceState(_state, _title, url) { location.href = url.href; } };
  runInNewContext(script, { document, location, history, studioLanguage, window: { confirm }, URL, getComputedStyle });
  function switchToEnglish() {
    language.value = 'en';
    language.onchange();
  }
  return { game, language, location, requests, remembered, switchToEnglish };
}

test('canceling a language change during a mission or race keeps the game and the original selection', () => {
  for (const [theme, controls] of [
    ['possiblemission', { 'hud-pause-btn': { hidden: false, disabled: false } }],
    ['overrun26', { cover: { hidden: true } }],
  ]) {
    const prompts = [];
    const page = player(theme, controls, message => { prompts.push(message); return prompts.length === 2; });
    page.switchToEnglish();
    assert.match(prompts[0], /다시 시작/);
    assert.equal(page.language.value, 'ko');
    assert.deepEqual(page.requests, []);
    assert.deepEqual(page.remembered, []);
    page.switchToEnglish();
    assert.deepEqual(page.requests, ['https://example.org/play/?lang=en&seed=123#test']);
  }
});

test('lobby, setup, loading and results can switch languages without a warning', () => {
  for (const [theme, controls] of [
    ['possiblemission', { 'hud-pause-btn': { hidden: true } }],
    ['possiblemission', { 'hud-pause-btn': { disabled: true } }],
    ['overrun26', { cover: { hidden: false } }],
  ]) {
    const page = player(theme, controls, () => assert.fail('Unexpected restart warning'));
    page.switchToEnglish();
    assert.equal(page.requests.length, 1);
  }
});

test('Area26 changes language in place and keeps the launch URL in sync', () => {
  const page = player('area26', {}, () => assert.fail('Unexpected restart warning'));
  page.game.setDemoLanguage = lang => {
    const url = new URL(page.game.location.href);
    url.searchParams.set('lang', lang);
    page.game.location.href = url.href;
  };
  page.switchToEnglish();
  assert.deepEqual(page.requests, []);
  assert.deepEqual(page.remembered, ['en']);
  assert.equal(page.location.searchParams.get('lang'), 'en');
});
