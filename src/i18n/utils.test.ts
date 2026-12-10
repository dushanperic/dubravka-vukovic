import { describe, expect, it } from 'vitest';
import { defaultLang } from './ui';
import {
  getLang,
  getPathWithoutLocale,
  useTranslations,
  withBase,
} from './utils';

describe('withBase', () => {
  it('adds the configured base path to a path with or without a leading slash', () => {
    expect(withBase('/about')).toBe('/dubravka-vukovic/about');
    expect(withBase('about')).toBe('/dubravka-vukovic/about');
  });
});

describe('getLang', () => {
  it('returns a supported locale unchanged', () => {
    expect(getLang('en')).toBe('en');
    expect(getLang('sr-Latn')).toBe('sr-Latn');
  });

  it('falls back to the default locale for a missing or unsupported locale', () => {
    expect(getLang(undefined)).toBe(defaultLang);
    expect(getLang('fr')).toBe(defaultLang);
  });
});

describe('getPathWithoutLocale', () => {
  it('removes the base path and locale segment', () => {
    expect(getPathWithoutLocale('/dubravka-vukovic/en/about/')).toBe('about');
    expect(getPathWithoutLocale('/dubravka-vukovic/sr-Cyrl-RS/')).toBe('');
  });

  it('returns an empty path when the URL has no supported locale', () => {
    expect(getPathWithoutLocale('/dubravka-vukovic/404')).toBe('');
    expect(getPathWithoutLocale('/dubravka-vukovic/fr/about')).toBe('');
  });
});

describe('useTranslations', () => {
  it('returns translations for the requested locale', () => {
    expect(useTranslations('en')('nav.contact')).toBe('Contact');
    expect(useTranslations('sr-Latn')('nav.contact')).toBe('Kontakt');
  });
});
