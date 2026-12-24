'use strict';

// Language switch shared by the policy pages. Load language.js first; titles maps each supported language to a page title.
function setupPolicy(titles) {
  const buttons = document.querySelectorAll('[data-set-lang]');

  function apply(lang) {
    document.documentElement.lang = lang;
    document.title = titles[lang];
    for (const section of document.querySelectorAll('.policy-section')) section.hidden = section.dataset.lang !== lang;
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.setLang === lang));
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const lang = button.dataset.setLang;
      apply(lang);
      studioLanguage.remember(lang);
      const url = new URL(location.href);
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    });
  }
  apply(studioLanguage.resolve(Object.keys(titles)));
}
