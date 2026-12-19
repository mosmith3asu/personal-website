/** Prefix an internal path with the site's base path (the site lives under /personal-website/). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

/** True when the current pathname is this nav item's section. */
export function isActive(current: string, href: string): boolean {
  const target = url(href).replace(/\/$/, '');
  const here = current.replace(/\/$/, '');
  return href === '' ? here === target : here === target || here.startsWith(target + '/');
}

export function formatDate(d: Date, opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }) {
  return d.toLocaleDateString('en-US', { ...opts, timeZone: 'UTC' });
}
