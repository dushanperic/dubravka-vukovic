import { getAbsoluteLocaleUrl, getRelativeLocaleUrl } from 'astro:i18n';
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
