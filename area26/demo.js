'use strict';

const text = {
  ko: {
    title:'사막 협곡 공습', mission:'정유 시설의 포화를 뚫고 협곡 끝에서 보스 ZK-31을 격추하세요.',
    choose:'기체 선택', kestrel:'체력 100 · 근거리 확산탄', swift:'체력 80 · 쌍발 유도탄',
    extras:'아크 포드와 노바를 각각 3회 사용할 수 있습니다.',
    launch:'출격하기', privacy:'개인정보처리방침'
  },
  en: {
    title:'Desert Canyon Raid', mission:'Break through the refinery defenses and take down the ZK-31 at the end of the canyon.',
    choose:'Select an aircraft', kestrel:'100 HP · Scatter shot', swift:'80 HP · Twin homing missiles',
    extras:'Three charges each for Arc Pod and Nova',
    launch:'Launch', privacy:'Privacy'
  },
  ja: {
    title:'砂漠の峡谷を襲撃', mission:'製油所の砲火をくぐり抜け、峡谷の奥でボスのZK-31を撃墜しよう。',
    choose:'機体選択', kestrel:'HP 100 · 近距離散弾', swift:'HP 80 · 連装誘導弾',
    extras:'アークポッドとノヴァを各3回使用可能',
    launch:'出撃する', privacy:'プライバシー'
  },
  es: {
    title:'Asalto al cañón', mission:'Atraviesa las defensas de la refinería y derriba al ZK-31 al final del cañón.',
    choose:'Elige tu avión', kestrel:'100 PV · Disparo disperso', swift:'80 PV · Misiles guiados dobles',
    extras:'Tres cargas de Arco y tres de Nova',
    launch:'Despegar', privacy:'Privacidad'
  }
};
const url = new URL(location.href);
const language = document.getElementById('language');
const form = document.querySelector('form');
const requested = url.searchParams.get('lang') || navigator.language.slice(0, 2);
language.value = Object.hasOwn(text, requested) ? requested : 'en';
form.elements.craft.value = url.searchParams.get('craft') === 'swift' ? 'swift' : 'kestrel';

function update() {
  const lang = language.value;
  const craft = form.elements.craft.value;
  document.documentElement.lang = lang;
  document.title = '1945 Area26 · ' + text[lang].title;
  document.querySelectorAll('[data-t]').forEach(el => { el.textContent = text[lang][el.dataset.t]; });
  document.getElementById('studio').href = '../?game=area26&lang=' + lang;
  document.getElementById('privacy').href = 'privacy.html?lang=' + lang;
  document.getElementById('lang').value = lang;
  document.getElementById('jet').src = 'assets/demo/opening_' + (craft === 'swift' ? 'f14' : 'interceptor') + '.webp';
  url.searchParams.set('lang', lang);
  url.searchParams.set('craft', craft);
  history.replaceState(null, '', url);
}
language.onchange = form.onchange = update;
update();
