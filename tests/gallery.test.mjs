import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const script = readFileSync(new URL('../gallery.js', import.meta.url), 'utf8');

function gallery() {
  const classes = new Set();
  const photo = {
    classList: {
      toggle: (key, active) => active ? classes.add(key) : classes.delete(key),
      contains: key => classes.has(key),
    },
    clientWidth: 300, clientHeight: 500,
    scrollBy({left, top}) { this.scrollLeft += left; this.scrollTop += top; },
  };
  const image = {
    getBoundingClientRect: () => ({left: 10, top: 20, width: 270, height: 480}),
    offsetWidth: 540, offsetHeight: 960,
    animate() { assert.fail('animation requested with reduced motion'); },
  };
  const viewer = {
    querySelector: () => photo, setAttribute() {},
    showModal() { this.open = true; }, close() { this.open = false; },
  };
  const buttons = { prev: {}, next: {}, close: {}, zoom: {}, count: {} };
  for (const button of Object.values(buttons)) button.setAttribute = () => {};
  const elements = { ...buttons, viewer, 'full-shot': image };
  const shots = Array.from({ length: 8 }, (_, i) => ({
    offsetLeft: 260 * i, classList: new Set(),
    querySelector: () => ({ src: i + '.jpg', alt: 'shot ' + i }),
    getBoundingClientRect() { return { left: this.offsetLeft, right: this.offsetLeft + 250, top: 40, bottom: 480 }; },
    focus() { document.activeElement = this; },
  }));
  const strip = {
    isConnected: true, scrollLeft: 0, clientWidth: 390, scrollWidth: 2070,
    getBoundingClientRect: () => ({ left: 0, right: 390 }),
    querySelectorAll: () => shots,
  };
  const document = {
    getElementById: id => elements[id],
    querySelector: () => strip, querySelectorAll: () => [{}, {}],
  };
  const history = {
    state: { lang: 'ko' },
    pushState(state) { this.previous = this.state; this.state = state; },
    replaceState(state) { this.state = state; },
    back() { this.state = this.previous; restore(); },
  };
  const restore = runInNewContext(script + '\nsetupGallery([])', {
    document, history, window: { innerHeight: 800 },
    matchMedia: () => ({matches: true}), requestAnimationFrame: callback => callback(),
  });
  shots[0].onclick();
  return { ...elements, photo, image, document, history, shots, strip };
}

test('closing returns to the last viewed thumbnail in one history step', () => {
  const { prev, close, history, document, shots, strip } = gallery();
  prev.onclick();
  prev.onclick();
  assert.equal(history.state.shot, 6);
  close.onclick();
  assert.deepEqual(history.state, { lang: 'ko' });
  assert.equal(document.activeElement, shots[6]);
  assert.equal(strip.scrollLeft, shots[6].offsetLeft);
});

test('tap zoom follows the point and arrow keys pan until zoom is reset', () => {
  const { image, photo, viewer, history, zoom } = gallery();
  image.onclick({target: image, detail: 1, clientX: 110, clientY: 220});
  assert.equal(photo.scrollLeft, 50);
  assert.equal(photo.scrollTop, 150);
  const right = { key: 'ArrowRight', preventDefault() {} };
  viewer.onkeydown(right);
  assert.equal(photo.scrollLeft, 125);
  assert.equal(history.state.shot, 0);
  zoom.onclick({target: zoom});
  viewer.onkeydown(right);
  assert.equal(history.state.shot, 1);
});
