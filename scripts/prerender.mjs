import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = resolve(__dirname, '..', 'dist');
const ssrDir = resolve(__dirname, '..', 'dist-ssr');
const SITE = 'https://calculatorpro.world';

const ssrFiles = readdirSync(ssrDir).filter((f) => f.startsWith('entry-prerender') && /\.m?js$/.test(f));
if (ssrFiles.length === 0) {
  console.error('SSR bundle not found in dist-ssr');
  process.exit(1);
}
const { prerenderRoute, getPrerenderRoutes } = await import(resolve(ssrDir, ssrFiles[0]));

const escapeAttr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const template = readFileSync(resolve(distDir, 'index.html'), 'utf8');

function applyHead(html, { title, description, canonical }) {
  return html
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeAttr(title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${escapeAttr(description)}"`)
    .replace(/<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${SITE}${canonical}"`)
    .replace(/<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${SITE}${canonical}"`)
    .replace(/<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${escapeAttr(title)}"`)
    .replace(/<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${escapeAttr(description)}"`);
}

const routes = getPrerenderRoutes();
for (const route of routes) {
  const result = prerenderRoute(route);
  const outDir = route === '/' ? distDir : resolve(distDir, result.path.replace(/^\//, ''));
  if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
  const outFile = resolve(outDir, route === '/' ? 'index.html' : 'index.html');
  let page = applyHead(template, result);
  page = page.replace('<div id="root"></div>', `<div id="root">${result.html}</div>`);
  writeFileSync(outFile, page);
  console.log(`Prerendered: ${route} -> ${result.path}/index.html (canonical ${SITE}${result.canonical})`);
}
console.log('Pre-rendering complete.');
