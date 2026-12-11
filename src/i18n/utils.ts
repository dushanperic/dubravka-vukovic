import { ui, defaultLang, languages } from './ui';

export type Lang = keyof typeof ui;

export function withBase(path: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const normalizedPath = `/${path.replace(/^\/+/, '')}`;

  return `${base}${normalizedPath}`;
}

function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in ui;
}

/** Narrows `Astro.currentLocale` to a supported language. */
export function getLang(locale: string | undefined): Lang {
  return isLang(locale) ? locale : defaultLang;
}

export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]) {
    return ui[lang][key] || ui[defaultLang][key];
  };
}

/**
 * Returns the page path without the base path and locale segment,
 * for example `/dubravka-vukovic/en/about/` -> `about`.
 * Paths outside a locale (such as the 404 page) return an empty string,
 * so locale links built from them point to that locale's home page.
 */
export function getPathWithoutLocale(pathname: string) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const path =
    base && pathname.startsWith(`${base}/`)
      ? pathname.slice(base.length)
      : pathname;
  const [first, ...rest] = path.split('/').filter(Boolean);

  return first && first in languages ? rest.join('/') : '';
}
