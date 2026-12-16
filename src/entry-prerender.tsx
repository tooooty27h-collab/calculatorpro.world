import { renderToString } from 'react-dom/server';
import App from './App';
import { parsePath, getRouteMeta, routeToCanonical } from './lib/router';
import { getAllSlugs } from './data/blogArticles';
import { SITE_URL } from './lib/seo';
import type { LanguageCode } from './types';

export interface PrerenderResult {
  path: string;
  canonical: string;
  title: string;
  description: string;
  lang: LanguageCode;
  html: string;
}

export function prerenderRoute(path: string): PrerenderResult {
  (globalThis as unknown as { __SSR_PATH__?: string }).__SSR_PATH__ = path;
  const html = renderToString(<App />);
  const route = parsePath(path);
  const meta = getRouteMeta(route);
  return {
    path,
    canonical: routeToCanonical(route),
    title: meta.title,
    description: meta.description,
    lang: route.lang,
    html,
  };
}

const PAGE_PATHS = [
  '/',
  '/age-calculator',
  '/gpa-calculator',
  '/bmi-calculator',
  '/mortgage-calculator',
  '/compound-interest-calculator',
  '/loan-calculator',
  '/calorie-calculator',
  '/area-calculator',
  '/blog',
  ...getAllSlugs().map((slug) => `/blog/${slug}`),
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/disclaimer',
];

export function getPrerenderRoutes(): string[] {
  const english = PAGE_PATHS;
  const arabic = PAGE_PATHS.map((p) => (p === '/' ? '/ar/' : `/ar${p}`));
  return [...english, ...arabic];
}

export { SITE_URL };
