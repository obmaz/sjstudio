import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const catalog = readFileSync(new URL('../assets/catalog.js', import.meta.url), 'utf8');

function openCatalog(localStorage) {
  const toggle = { checked: true };
  const document = {
    getElementById: id => id === 'page-effects' ? toggle : { addEventListener() {} },
  };
  runInNewContext(catalog, {
    document, localStorage, window: { addEventListener() {} }, matchMedia: () => ({ matches: true }),
  });
  return toggle;
}

test('repeating effects default to on and remember both switch positions across visits', () => {
  const saved = new Map();
  const storage = { getItem: key => saved.get(key), setItem: (key, value) => saved.set(key, value) };
  const first = openCatalog(storage);
  assert.equal(first.checked, true);
  first.checked = false;
  first.onchange();
  const next = openCatalog(storage);
  assert.equal(next.checked, false);
  next.checked = true;
  next.onchange();
  assert.equal(openCatalog(storage).checked, true);
});

test('blocked storage does not prevent opening the catalog or disabling effects', () => {
  const blocked = () => { throw new Error('Storage disabled'); };
  const toggle = openCatalog({ getItem: blocked, setItem: blocked });
  assert.equal(toggle.checked, true);
  toggle.checked = false;
  toggle.onchange();
  assert.equal(toggle.checked, false);
});
