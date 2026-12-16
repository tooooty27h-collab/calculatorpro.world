import { writeFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const BASE_URL = 'https://calculatorpro.world';

const KEEP_BLOG_SLUGS = [
  'how-to-calculate-percentages-easily',
  'understanding-compound-interest',
  'bmi-and-healthy-weight',
  'mortgage-payments-explained',
  'gpa-tracking-strategies',
  'loan-payoff-strategies',
  'macro-nutrition-guide',
  'home-renovation-math',
  'math-in-everyday-life',
];

// { path, priority, changefreq } — English URL. Arabic alternates are added automatically.
const entries = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/age-calculator/', priority: '0.8', changefreq: 'monthly' },
  { path: '/gpa-calculator/', priority: '0.8', changefreq: 'monthly' },
  { path: '/bmi-calculator/', priority: '0.8', changefreq: 'monthly' },
  { path: '/mortgage-calculator/', priority: '0.8', changefreq: 'monthly' },
  { path: '/compound-interest-calculator/', priority: '0.8', changefreq: 'monthly' },
  { path: '/loan-calculator/', priority: '0.8', changefreq: 'monthly' },
  { path: '/calorie-calculator/', priority: '0.8', changefreq: 'monthly' },
  { path: '/area-calculator/', priority: '0.8', changefreq: 'monthly' },
  { path: '/blog/', priority: '0.7', changefreq: 'weekly' },
  ...KEEP_BLOG_SLUGS.map((slug) => ({
    path: `/blog/${slug}/`,
    priority: '0.6',
    changefreq: 'monthly',
  })),
  { path: '/about', priority: '0.5', changefreq: 'monthly' },
  { path: '/contact', priority: '0.5', changefreq: 'monthly' },
  { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms', priority: '0.3', changefreq: 'yearly' },
  { path: '/disclaimer', priority: '0.3', changefreq: 'yearly' },
];

const today = new Date().toISOString().split('T')[0];

function urlEntry(path, lang, priority, changefreq) {
  const loc = lang === 'ar' ? `${BASE_URL}/ar${path === '/' ? '/' : path}` : `${BASE_URL}${path}`;
  const enAlt = `${BASE_URL}${path}`;
  const arAlt = `${BASE_URL}/ar${path === '/' ? '/' : path}`;
  return `  <url>
    <loc>${loc}</loc>
    <xhtml:link rel="alternate" hreflang="en" href="${enAlt}" />
    <xhtml:link rel="alternate" hreflang="ar" href="${arAlt}" />
    <xhtml:link rel="alternate" hreflang="x-default" href="${enAlt}" />
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

const urls = [
  ...entries.map((e) => urlEntry(e.path, 'en', e.priority, e.changefreq)),
  ...entries.map((e) => urlEntry(e.path, 'ar', e.priority, e.changefreq)),
].join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = resolve(__dirname, '..', 'public');
mkdirSync(publicDir, { recursive: true });

const outputPath = resolve(publicDir, 'sitemap.xml');
writeFileSync(outputPath, sitemap, 'utf-8');
console.log(`Sitemap generated at ${outputPath} (${entries.length * 2} URLs)`);
