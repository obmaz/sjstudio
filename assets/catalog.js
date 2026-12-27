'use strict';

const catalogMotion = matchMedia('(prefers-reduced-motion: no-preference)');

// The footer switch controls only repeating accents. CSS always respects reduced motion.
const effects = document.getElementById('page-effects');
const effectsKey = 'sjstudio.pageEffects';
try {
  effects.checked = localStorage.getItem(effectsKey) !== 'off';
} catch { /* The switch still works without storage. */ }
effects.onchange = () => {
  try {
    localStorage.setItem(effectsKey, effects.checked ? 'on' : 'off');
  } catch { /* Keep the choice for the current page. */ }
};

const tabRail = (() => {
  const strip = document.getElementById('game-tabs');
  const back = document.getElementById('tabs-back');
  const more = document.getElementById('tabs-more');
  const labels = {
    ko: ['이전 게임 보기', '게임 더 보기'],
    en: ['Show earlier games', 'Show more games'],
    ja: ['前のゲームを表示', '次のゲームを表示'],
    es: ['Ver juegos anteriores', 'Ver más juegos'],
    pt: ['Ver jogos anteriores', 'Ver mais jogos'],
    fr: ['Afficher les jeux précédents', 'Afficher plus de jeux'],
  };

  function edges() {
    const focused = document.activeElement;
    back.hidden = strip.scrollLeft <= 1;
    more.hidden = strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1;
    strip.classList.toggle('has-left', !back.hidden);
    strip.classList.toggle('has-right', !more.hidden);
    // Keep keyboard focus on the rail when the pressed arrow reaches the end.
    if ((focused === back || focused === more) && focused.hidden) {
      const other = focused === back ? more : back;
      const target = other.hidden ? strip.querySelector('[aria-selected="true"]') : other;
      target?.focus({preventScroll:true});
    }
  }

  function page(direction) {
    const remaining = direction > 0 ? strip.scrollWidth - strip.clientWidth - strip.scrollLeft : strip.scrollLeft;
    // Avoid requiring one more tap just to reveal the last few pixels.
    const step = strip.clientWidth - 112;
    strip.scrollBy({left: direction * (remaining < step + 60 ? remaining : step),
      behavior: catalogMotion.matches ? 'smooth' : 'auto'});
  }

  function centerIfNeeded(active) {
    const tab = active.getBoundingClientRect();
    const rail = strip.getBoundingClientRect();
    if (tab.left < rail.left + 52 || tab.right > rail.right - 60) {
      strip.scrollLeft += tab.left - rail.left - (rail.width - tab.width) / 2;
    }
    edges();
  }

  function reveal(active, previous, lang) {
    back.setAttribute('aria-label', labels[lang][0]);
    more.setAttribute('aria-label', labels[lang][1]);
    centerIfNeeded(active);
    if (!previous || !catalogMotion.matches) return;
    const tab = active.getBoundingClientRect();
    const rail = strip.getBoundingClientRect();
    if (previous.right <= rail.left || previous.left >= rail.right || !tab.width) return;
    active.style.setProperty('--from-x', (previous.left - tab.left) + 'px');
    active.style.setProperty('--from-width', previous.width / tab.width);
    active.classList.add('sliding');
  }

  back.onclick = () => page(-1);
  more.onclick = () => page(1);
  strip.addEventListener('scroll', edges, {passive:true});
  // Mobile browser bars resize the height while the visitor scrolls.
  let width = window.innerWidth;
  window.addEventListener('resize', () => {
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    centerIfNeeded(strip.querySelector('[aria-selected="true"]'));
  });
  return {reveal};
})();

// Fade only the old artwork. Navigation, text and controls are live immediately.
function switchProduct(render) {
  if (!document.documentElement.dataset.theme || !catalogMotion.matches || !Element.prototype.animate) {
    render();
    return;
  }
  const scene = document.createElement('div');
  scene.className = 'scene-out';
  scene.style.background = getComputedStyle(document.body).background;
  const art = document.querySelector('.hero > .art');
  art?.querySelector('.banner-out')?.remove();
  document.querySelector('.scene-out')?.remove();
  render();

  function fade(element) {
    element.setAttribute('aria-hidden', 'true');
    const transition = element.animate([{opacity:1}, {opacity:0}], {duration:180, easing:'ease-out'});
    transition.onfinish = transition.oncancel = () => element.remove();
  }
  document.body.append(scene);
  fade(scene);
  const next = document.querySelector('.hero > .art');
  if (art && next) {
    art.classList.add('banner-out');
    next.append(art);
    fade(art);
  }
}
