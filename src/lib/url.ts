/**
 * Prefix an internal, root-relative path with the configured base path.
 * The site is served from `/` in production but from `/<repo>/` on GitHub Pages,
 * so every internal link/asset should go through this helper.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function url(path: string): string {
  if (!path.startsWith('/')) return path;
  return `${base}${path}`;
}

/** Strip the base path from a pathname (e.g. for active-nav comparisons). */
export function stripBase(pathname: string): string {
  const p = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return (p.replace(/\/$/, '') || '/');
}
