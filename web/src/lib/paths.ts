import { defaultLang, type Lang } from '../i18n/config';

/** Prefix site paths with Astro `base` (e.g. `/LACFST/` on GitHub Pages). */
export function withBase(path = '/') {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
  if (!path || path === '/') return base;
  return `${base}${path.replace(/^\//, '')}`;
}

/** Normalize current pathname relative to `base` for active-link checks. */
export function pathWithoutBase(pathname: string) {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  let path = pathname.replace(/\/$/, '') || '/';
  if (base && path.startsWith(base)) {
    path = path.slice(base.length) || '/';
  }
  return path || '/';
}

export function getLangFromPath(pathname: string): Lang {
  const path = pathWithoutBase(pathname);
  if (path === '/en' || path.startsWith('/en/')) return 'en';
  return defaultLang;
}

/** Strip `/en` locale prefix after removing site base. */
export function pathWithoutLocale(pathname: string) {
  const path = pathWithoutBase(pathname);
  if (path === '/en') return '/';
  if (path.startsWith('/en/')) return path.slice(3) || '/';
  return path;
}

/** Build a localized path, then apply site `base`. */
export function localePath(path = '/', lang: Lang = defaultLang) {
  const clean = !path || path === '/' ? '/' : path.startsWith('/') ? path : `/${path}`;
  if (lang === 'ar') return withBase(clean);
  if (clean === '/') return withBase('/en/');
  return withBase(`/en${clean}`);
}

/** Switch current page to the other language. */
export function switchLocalePath(pathname: string, target: Lang) {
  return localePath(pathWithoutLocale(pathname), target);
}
