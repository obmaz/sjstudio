'use strict';

const url = new URL(location.href);
const language = document.getElementById('language');
const requested = url.searchParams.get('lang') || navigator.language.slice(0, 2);
language.value = [...language.options].some(o => o.value === requested) ? requested : 'en';

function update() {
  const lang = language.value;
  document.documentElement.lang = lang;
  document.getElementById('area').href = '../?game=area26&lang=' + lang;
  url.searchParams.set('lang', lang);
  history.replaceState(null, '', url);
}
language.onchange = update;
update();
