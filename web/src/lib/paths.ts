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
