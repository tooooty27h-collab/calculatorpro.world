import { renderToString } from 'react-dom/server';
import App from './App';
import { parsePath, getRouteMeta } from './lib/router';
import { canonicalPathForRoute } from './lib/seo';
import { getAllSlugs } from './data/blogArticles';

export interface PrerenderResult {
  path: string;
  canonical: string;
  title: string;
  description: string;
  html: string;
}

export function prerenderRoute(path: string): PrerenderResult {
  (globalThis as unknown as { __SSR_PATH__?: string }).__SSR_PATH__ = path;
  const html = renderToString(<App />);
  const route = parsePath(path);
  const meta = getRouteMeta(route);
  return {
    path,
    canonical: canonicalPathForRoute(route),
    title: meta.title,
    description: meta.description,
    html,
  };
}

export function getPrerenderRoutes(): string[] {
  const calculators = [
    '/age-calculator',
    '/gpa-calculator',
    '/bmi-calculator',
    '/mortgage-calculator',
    '/compound-interest-calculator',
    '/loan-calculator',
    '/calorie-calculator',
    '/area-calculator',
  ];
  return ['/', '/blog', '/contact', '/disclaimer', ...calculators];
}
