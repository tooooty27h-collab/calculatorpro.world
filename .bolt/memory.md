# Project memory

## Product intent & audience

- Product: **CalculatorPro** — a multi-calculator web app live at `https://calculatorpro.world`.
- Includes calculators (each a route), a blog (statically pre-rendered pages), and legal/info pages (privacy, terms, about, contact).
- Audience: general web users arriving via search engines and referral campaigns (e.g., Product Hunt); SEO health is an explicit priority.

## Brand personality & voice

- No distinct brand voice signals inferred yet.

## Visual design & UX direction

- No styling/design direction inferred; existing look is to be preserved — the user explicitly requires existing content, routes, and meta tags to remain untouched during SEO work.

## Decisions, constraints & rationale

- Canonical URL strategy (Google Search Console "Duplicate without user-selected canonical" fix):
  - Canonical base: `https://calculatorpro.world` + current pathname, no query string.
  - Tracking params stripped from canonicals: `ref`, `utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `fbclid`, `gclid`.
  - Canonical is set on initial load and on every route change via an SEO helper in the SPA, plus a fallback `<link rel="canonical">` in the `index.html` shell; `og:url` is kept in sync.
  - URL format matches `sitemap.xml` exactly: `/` (home), `/blog/` (blog index), `.html` endings for blog articles and privacy/terms/about, plain paths (no trailing slash) for calculator and contact pages.
  - Visitors arriving with tracking params are silently redirected to the clean URL (history replace) so users and crawlers see one consistent version.
- Architecture notes: Vite + React SPA; title/description were already managed per-route in an SEO effect; blog and legal pages are pre-rendered static HTML with their own static canonicals.
- Bolt workspace cannot push directly to GitHub (no git access); user must download/clone locally, then `git init`, commit, add remote, push. Bolt alternatives: Version History and publish/deploy.

## Open questions & assumptions

- Assumed trailing-slash rules inferred from `sitemap.xml` are correct for all pages.
- Assumed silent client-side cleanup of tracking params is acceptable; server-side redirects (hosting config) not yet addressed.
- Whether other tracking params beyond the listed eight exist is unknown.