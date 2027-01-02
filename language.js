'use strict';

const studioLanguage = (() => {
  const key = 'sjstudio.language';
  const languages = ['ko', 'en', 'ja', 'es', 'pt', 'fr'];
  const selectorLabel = {
    ko: '언어 선택', en: 'Choose language', ja: '言語を選択',
    es: 'Elegir idioma', pt: 'Escolher idioma', fr: 'Choisir la langue',
  };
  const base = tag => tag?.toLowerCase().split(/[-_]/, 1)[0];

  function resolve(supported = languages, previous) {
    const requested = base(new URLSearchParams(location.search).get('lang'));
    if (supported.includes(requested)) return requested;
    if (supported.includes(previous)) return previous;
    try {
      const saved = localStorage.getItem(key);
      if (supported.includes(saved)) return saved;
    } catch { /* Storage may be disabled. */ }

    const tags = navigator.languages?.length ? navigator.languages : [navigator.language];
    const match = tags.map(base).find(lang => supported.includes(lang));
    if (match) return match;

    // Only use an explicit region after checking every preferred language (e.g. ca-ES → es).
    for (const tag of tags) {
      try {
        const region = new Intl.Locale(tag).region;
        if (!region || region === 'ZZ') continue;
        // Unknown region codes can otherwise maximize to English.
        if (Intl.DisplayNames && !new Intl.DisplayNames('ko', { type: 'region', fallback: 'none' }).of(region)) continue;
        const likely = new Intl.Locale('und-' + region).maximize().language;
        if (supported.includes(likely)) return likely;
      } catch { /* Ignore malformed tags and browsers without Intl.Locale. */ }
    }
    return 'en';
  }

  // A visit keeps its language on Back/Forward even if another page changed the preference.
  function forEntry(supported = languages) {
    const previous = history.state?.lang;
    const lang = resolve(supported, previous);
    if (lang !== previous) history.replaceState({ ...history.state, lang }, '');
    return lang;
  }

  function remember(lang) {
    try {
      localStorage.setItem(key, lang);
    } catch { /* Navigation still carries the selection in the URL. */ }
  }

  return { resolve, forEntry, remember, selectorLabel };
})();
