import { writeFileSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const BASE_URL = 'https://calculatorpro.world';

const entries = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/mortgage-calculator', priority: '0.8', changefreq: 'monthly' },
  { path: '/gpa-calculator', priority: '0.8', changefreq: 'monthly' },
  { path: '/bmi-calculator', priority: '0.8', changefreq: 'monthly' },
  { path: '/compound-interest-calculator', priority: '0.8', changefreq: 'monthly' },
  { path: '/loan-calculator', priority: '0.8', changefreq: 'monthly' },
  { path: '/calorie-calculator', priority: '0.8', changefreq: 'monthly' },
  { path: '/age-calculator', priority: '0.8', changefreq: 'monthly' },
  { path: '/area-calculator', priority: '0.8', changefreq: 'monthly' },
  { path: '/blog/', priority: '0.7', changefreq: 'weekly' },
  { path: '/blog/how-to-calculate-percentages-easily.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/importance-of-digital-calculators.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/understanding-compound-interest.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/bmi-and-healthy-weight.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/math-in-everyday-life.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/mortgage-payments-explained.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/gpa-tracking-strategies.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/loan-payoff-strategies.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/macro-nutrition-guide.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/home-renovation-math.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/navigating-the-complexities-of-credit-scores.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/tax-efficiency-strategies-for-beginners.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/the-hidden-risks-of-payday-loans.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/diversification-vs-market-timing.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/the-role-of-crypto-in-modern-banking.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/the-myth-of-spot-reduction.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/understanding-glycemic-index-variations.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/the-importance-of-micronutrient-density.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/hydration-and-cognitive-focus.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/the-science-of-muscle-hypertrophy.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/spatial-planning-for-compact-spaces.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/the-evolution-of-mathematical-symbols.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/game-theory-and-strategic-thinking.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/the-geometry-of-nature-fractals.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/applied-statistics-in-sports-analytics.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/the-psychology-of-procrastination.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/the-mathematics-of-music-theory.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/cryptography-from-caesar-to-blockchain.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/biological-clocks-and-circadian-rhythms.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/blog/the-economics-of-time-management.html', priority: '0.6', changefreq: 'monthly' },
  { path: '/privacy.html', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms.html', priority: '0.3', changefreq: 'yearly' },
  { path: '/about.html', priority: '0.5', changefreq: 'monthly' },
  { path: '/contact', priority: '0.5', changefreq: 'monthly' },
];

const today = new Date().toISOString().split('T')[0];

const urls = entries
  .map(
    (e) => `  <url>
    <loc>${BASE_URL}${e.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`,
  )
  .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = resolve(__dirname, '..', 'public');
mkdirSync(publicDir, { recursive: true });

const outputPath = resolve(publicDir, 'sitemap.xml');
writeFileSync(outputPath, sitemap, 'utf-8');
console.log(`Sitemap generated at ${outputPath}`);
