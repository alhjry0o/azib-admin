import { describe, expect, it } from 'vitest';
import i18n, { DEFAULT_LANGUAGE, directionOf, isLanguage, setLanguage } from '@/i18n';
import ar from '@/i18n/locales/ar.json';
import en from '@/i18n/locales/en.json';

const ARABIC = /[\u0600-\u06FF]/;

function keysOf(value: Record<string, unknown>, prefix = ''): string[] {
  const out: string[] = [];
  for (const [key, nested] of Object.entries(value)) {
    const path = prefix.length > 0 ? `${prefix}.${key}` : key;
    if (nested !== null && typeof nested === 'object') {
      out.push(...keysOf(nested as Record<string, unknown>, path));
    } else {
      out.push(path);
    }
  }
  return out;
}

describe('i18n resources', () => {
  it('starts in Arabic and maps direction per language', () => {
    expect(DEFAULT_LANGUAGE).toBe('ar');
    expect(directionOf('ar')).toBe('rtl');
    expect(directionOf('en')).toBe('ltr');
    expect(isLanguage('ar')).toBe(true);
    expect(isLanguage('fr')).toBe(false);
  });

  it('has identical key sets in both languages', () => {
    expect(keysOf(ar).sort()).toEqual(keysOf(en).sort());
  });

  it('keeps Arabic text in the Arabic bundle only', () => {
    for (const key of keysOf(ar)) {
      const value = i18n.t(key, { lng: 'ar' });
      expect(value).not.toBe(key);
      expect(ARABIC.test(value)).toBe(true);
      expect(ARABIC.test(i18n.t(key, { lng: 'en' }))).toBe(false);
    }
  });

  it('switches language for real', async () => {
    await setLanguage('en');
    expect(i18n.language).toBe('en');
    await setLanguage('ar');
    expect(i18n.language).toBe('ar');
  });
});
