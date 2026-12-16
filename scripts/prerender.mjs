import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'fs';
import { resolve, dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(__dirname, '..', 'dist');
const ssrDir = resolve(__dirname, '..', 'dist-ssr');
const SITE = 'https://calculatorpro.world';

const ssrFiles = readdirSafe(ssrDir).filter((f) => f.startsWith('entry-prerender') && /\.m?js$/.test(f));
if (ssrFiles.length === 0) {
  console.error('SSR bundle not found in dist-ssr');
  process.exit(1);
}
const { prerenderRoute, getPrerenderRoutes } = await import(resolve(ssrDir, ssrFiles[0]));

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const template = readFileSync(resolve(distDir, 'index.html'), 'utf8');

// Remove stale .html page files from previous builds; clean URLs only.
for (const stale of ['about.html', 'privacy.html', 'terms.html', 'blog']) {
  const p = join(distDir, stale);
  if (existsSync(p)) rmSync(p, { recursive: true, force: true });
}

function hreflangBlock(canonicalPath) {
  const arPath = canonicalPath === '/' ? '/ar/' : `/ar${canonicalPath}`;
  return [
    `<link rel="alternate" hreflang="en" href="${SITE}${canonicalPath}" />`,
    `<link rel="alternate" hreflang="ar" href="${SITE}${arPath}" />`,
    `<link rel="alternate" hreflang="x-default" href="${SITE}${canonicalPath}" />`,
  ].join('\n    ');
}

function applyHead(html, { title, description, canonical, lang }) {
  const dir = lang === 'ar' ? 'rtl' : 'ltr';
  return html
    .replace(/<html lang="[^"]*" dir="[^"]*"/, `<html lang="${lang}" dir="${dir}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${escapeAttr(description)}"`)
    .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${escapeAttr(title)}"`)
    .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${escapeAttr(description)}"`)
    .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${SITE}${canonical}"`)
    .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${SITE}${canonical}"`)
    .replace(
      /<link rel="alternate" hreflang="en" href="[^"]*" \/>[\s\S]*?<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/,
      hreflangBlock(canonical),
    );
}

const routes = getPrerenderRoutes();
for (const route of routes) {
  const result = prerenderRoute(route);
  const cleanPath = result.canonical;
  const outDir = cleanPath === '/' ? distDir : resolve(distDir, cleanPath.replace(/^\//, ''));
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
  const outFile = resolve(outDir, 'index.html');
  let page = applyHead(template, result);
  page = page.replace('<div id="root"></div>', `<div id="root">${result.html}</div>`);
  writeFileSync(outFile, page);
  console.log(`Prerendered: ${route} -> ${cleanPath} [${result.lang}]`);
}
console.log('Pre-rendering complete.');

function readdirSafe(dir) {
  try {
    return readdirSync(dir);
  } catch {
    return [];
  }
}
