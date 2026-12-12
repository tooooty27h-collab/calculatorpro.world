import type { Route } from './router';
import { calculatorPath } from './router';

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

// Normalize a raw pathname to the exact canonical form used in sitemap.xml:
// "/" for home, "/blog/" for the blog index, ".html" for blog articles and
// legal/about pages, no trailing slash everywhere else.
export function normalizeCanonicalPath(rawPathname: string): string {
  let path = rawPathname.replace(/\/+$/, '');
  if (!path) return '/';
  if (path === '/blog' || path === '/blog/index.html') return '/blog/';
  if (path.startsWith('/blog/') && !path.endsWith('.html')) path += '.html';
  if (path === '/privacy' || path === '/terms' || path === '/about') path += '.html';
  return path;
}

export function canonicalPathForRoute(route: Route): string {
  switch (route.name) {
    case 'home': return '/';
    case 'blog': return '/blog/';
    case 'blog-article': return `/blog/${route.slug}.html`;
    case 'privacy': return '/privacy.html';
    case 'terms': return '/terms.html';
    case 'about': return '/about.html';
    case 'disclaimer': return '/disclaimer';
    case 'contact': return '/contact';
    case 'calculator': return normalizeCanonicalPath(calculatorPath(route.id));
  }
}

export function canonicalUrl(pathname: string, search = ''): string {
  const { search: cleanSearch } = stripTrackingParams(search);
  return `${SITE_URL}${normalizeCanonicalPath(pathname)}${cleanSearch ? cleanSearch : ''}`;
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

export function setCanonical(rawPathname: string, search = ''): string {
  const url = canonicalUrl(rawPathname, search);

  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);

  upsertMetaProperty('og:url', url);
  return url;
}

export function cleanAddressBar(): void {
  const { search, removed } = stripTrackingParams(window.location.search);
  if (!removed) return;
  window.history.replaceState({}, '', window.location.pathname + search + window.location.hash);
}
