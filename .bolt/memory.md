# Project memory

## Product intent & audience

- Product: **CalculatorPro** — a multi-calculator web app live at `https://calculatorpro.world`.
- Includes calculators (each a route), a blog (statically pre-rendered pages), and legal/info pages (privacy, terms, about, contact).
- Audience: general web users arriving via search engines and referral campaigns (e.g., Product Hunt); SEO health and PageSpeed/AdSense approval are explicit priorities.
- Multi-language feature exists (English plus Arabic, Spanish, French, German calculator guides) — must not be broken by changes.

## Brand personality & voice

- No distinct brand voice signals inferred yet.

## Visual design & UX direction

- Light theme using Tailwind-style slate palette and a "brand" color with brand gradient hero sections; dark-mode variants via `dark:` prefixes exist alongside light styles.
- Known accessibility rule: bare `text-slate-400` on light/white backgrounds fails AA (~2.9:1); pattern is `text-slate-500 dark:text-slate-400` for muted text. Hero subtitles on brand gradient use `brand-50`.
- Images should carry explicit width/height to prevent CLS; logo is an 8 KB WebP.

## Decisions, constraints & rationale

- Existing content, routes, and meta tags must remain untouched during SEO/perf work (standing user requirement).
- Canonical URL strategy (GSC "Duplicate without user-selected canonical" fix): canonical = `https://calculatorpro.world` + pathname, no query string; tracking params (`ref`, `utm_*`, `fbclid`, `gclid`) stripped and silently cleaned via history replace; set on load and route change via SEO helper plus fallback `<link>` in `index.html`; `og:url` kept in sync; URL format matches `sitemap.xml` exactly (blog index `/blog/`, articles and legal pages `.html`, calculator/contact plain paths).
- Architecture: Vite + React SPA; per-route title/description via SEO effect; blog/legal pages are pre-rendered static HTML with static canonicals.
- Performance decisions (PageSpeed audit):
  - Logo converted 924 KB PNG → 8 KB WebP with explicit dimensions; stray 1 MB `deploy.zip` removed from public.
  - AdSense script deferred until after initial render (was blocking third-party script on every page).
  - `sourcemap: true` enabled in Vite build; manual chunking splits framework and app code.
- Caching: `public/_headers` created — images/fonts/bundled assets `max-age=31536000, immutable` (fingerprinted), HTML uncached for instant updates.
- Agent files: `/llms.txt` published (formatting verified); no invalid ARD/manifest file exists in the project.
- Content depth: each calculator already has a detailed English guide (usage, formula, worked examples, scenarios, FAQs); static pages and internal links audited, all resolve with no 404s — no rewriting needed.
- Bolt workspace cannot push directly to GitHub (no git access); user must download/clone locally, then `git init`, commit, add remote, push. Bolt alternatives: Version History and publish/deploy.

## Open questions & assumptions

- Assumed trailing-slash rules inferred from `sitemap.xml` are correct for all pages.
- Assumed silent client-side cleanup of tracking params is acceptable; server-side redirects (hosting config) not yet addressed.
- Whether other tracking params beyond the listed eight exist is unknown.
- Build verified with zero errors, but no live browser run — logo rendering and clean console should be spot-checked in preview.
- Netlify hosting assumed for `_headers` file deployment.