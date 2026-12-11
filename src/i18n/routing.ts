import { getAbsoluteLocaleUrl, getRelativeLocaleUrl } from 'astro:i18n';
import { languages } from './ui';
import type { Lang } from './utils';

// Astro lowercases locales in URLs by default (`sr-cyrl-rs`); keep the
// configured casing so existing URLs such as `/sr-Cyrl-RS/` stay the same.
const options = { normalizeLocale: false };

export function localeUrl(lang: Lang, path = '') {
  return getRelativeLocaleUrl(lang, path, options);
}

export function absoluteLocaleUrl(lang: Lang, path = '') {
  return getAbsoluteLocaleUrl(lang, path, options);
}

/** Static paths for pages under `src/pages/[lang]/`, one per supported language. */
export function getLocaleStaticPaths() {
  return (Object.keys(languages) as Lang[]).map((lang) => ({
    params: { lang },
  }));
}
