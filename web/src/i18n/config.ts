export const locales = ['ar', 'en'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'ar';

export const localeMeta: Record<
  Lang,
  { dir: 'rtl' | 'ltr'; htmlLang: string; ogLocale: string; label: string; short: string }
> = {
  ar: { dir: 'rtl', htmlLang: 'ar', ogLocale: 'ar_LY', label: 'العربية', short: 'ع' },
  en: { dir: 'ltr', htmlLang: 'en', ogLocale: 'en_US', label: 'English', short: 'EN' },
};
