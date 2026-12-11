import type { Lang } from './config';
import { defaultLang } from './config';

/** Pick a value by language. Prefer this for future bilingual content. */
export function tx<T>(lang: Lang, ar: T, en: T): T {
  return lang === 'en' ? en : ar;
}

/**
 * Read `field` or `fieldEn` from an object.
 * Pattern for future JSON: keep Arabic in `title`, English in `titleEn`.
 */
export function field<T extends Record<string, unknown>>(
  lang: Lang,
  obj: T,
  key: string,
): string {
  if (lang === 'en') {
    const enKey = `${key}En`;
    const enVal = obj[enKey];
    if (typeof enVal === 'string' && enVal.trim()) return enVal;
  }
  const val = obj[key];
  return typeof val === 'string' ? val : '';
}

export function isRtl(lang: Lang) {
  return lang === 'ar';
}

export function otherLang(lang: Lang): Lang {
  return lang === 'ar' ? 'en' : 'ar';
}

export { defaultLang };
