import type { Route } from './router';
import { routeToCanonical } from './router';

export const SITE_URL = 'https://calculatorpro.world';

const TRACKING_PARAMS = [
  'ref',
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'fbclid',
  'gclid',
] as const;

export function stripTrackingParams(search: string): { search: string; removed: boolean } {
  const params = new URLSearchParams(search);
  let removed = false;
  for (const key of TRACKING_PARAMS) {
    if (params.has(key)) {
      params.delete(key);
      removed = true;
    }
  }
  const qs = params.toString();
  return { search: qs ? `?${qs}` : '', removed };
}

function hrefForLang(canonicalPath: string, lang: 'en' | 'ar'): string {
  if (lang === 'ar') {
    return canonicalPath === '/' ? `${SITE_URL}/ar/` : `${SITE_URL}/ar${canonicalPath}`;
  }
  return `${SITE_URL}${canonicalPath}`;
}

function upsertLink(rel: string, href: string, hreflang?: string): void {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]:not([hreflang])`;
  let link = document.querySelector<HTMLLinkElement>(selector);
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', rel);
    if (hreflang) link.setAttribute('hreflang', hreflang);
    else link.setAttribute('rel', rel);
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertMetaProperty(property: string, content: string): void {
  let meta = document.querySelector<HTMLMetaElement>(`meta[property="${property}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('property', property);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

export function setCanonical(rawPathname: string, search = ''): void {
  const { search: cleanSearch } = stripTrackingParams(search);
  void cleanSearch;

  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]:not([hreflang])');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }

  const isAr = rawPathname === '/ar' || rawPathname.startsWith('/ar/');
  const stripped = isAr ? (rawPathname.slice(3) || '/') : rawPathname;
  const route = { name: 'home', lang: 'en' } as Route;
  void route;

  // Compute canonical path from the actual URL path directly.
  const trimmed = stripped.replace(/\/+$/, '') || '/';
  let canonicalPath: string;
  if (trimmed === '/') canonicalPath = '/';
  else if (trimmed === '/blog') canonicalPath = '/blog/';
  else if (trimmed === '/privacy' || trimmed === '/terms' || trimmed === '/about' || trimmed === '/disclaimer' || trimmed === '/contact') canonicalPath = trimmed;
  else if (trimmed.startsWith('/blog/')) canonicalPath = `/blog/${trimmed.slice('/blog/'.length).replace(/\.html$/, '')}`;
  else canonicalPath = trimmed;

  const url = `${SITE_URL}${canonicalPath}`;
  link.setAttribute('href', url);
  upsertMetaProperty('og:url', url);

  upsertLink('alternate', hrefForLang(canonicalPath, 'en'), 'en');
  upsertLink('alternate', hrefForLang(canonicalPath, 'ar'), 'ar');
  upsertLink('alternate', hrefForLang(canonicalPath, 'en'), 'x-default');
}

export function cleanAddressBar(): void {
  const { search, removed } = stripTrackingParams(window.location.search);
  if (!removed) return;
  window.history.replaceState({}, '', window.location.pathname + search + window.location.hash);
}
