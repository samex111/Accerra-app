# Aceraa SEO

What is set up in code, and what has to be done by hand in Google and Bing.
Keyword research: [keywords.md](keywords.md).

## Set up in code

| What | Where | Live URL |
|---|---|---|
| Title, description, canonical, Open Graph, Twitter card, robots directives | `app/layout.tsx`, values in `lib/seo.ts` | every page |
| Structured data (Organization, WebSite, WebPage, WebApplication, FAQPage, VideoObject) | `lib/seo.ts` → `jsonLd()` | in the page `<head>` |
| robots.txt (everything allowed, including AI-search crawlers) | `app/robots.ts` | /robots.txt |
| sitemap.xml | `app/sitemap.ts` | /sitemap.xml |
| Web app manifest and Apple touch icon | `app/manifest.ts`, `app/apple-icon.jpg` | /manifest.webmanifest |
| llms.txt (a plain summary for AI agents; Google ignores it, it costs nothing) | `public/llms.txt` | /llms.txt |

Canonical URL is `https://www.aceraa.in` (the bare domain 308-redirects there).

When you add a page: add it to `app/sitemap.ts`, give it its own `metadata` title and
description, and one `<h1>`.

### Chapter guides

`/physics` lists every chapter; `/physics/<slug>` is a guide. To publish a new chapter:

1. Copy `lib/guides/laws-of-motion.ts`, fill it from aceraa-core (`data/kg/chapters/*.json`,
   `data/questions/*.json`, the NCERT chapter), and add it to `guides` in `lib/guides/index.ts`.
2. That is all: the page, sitemap entry, structured data, the `/physics` link and the
   home-page Syllabus link appear automatically.
3. After deploying, Search Console → URL Inspection → the new URL → Request indexing.

Live: Laws of Motion (2026-12-19).

## By hand, once (needs your Google account)

1. **Google Search Console** (search.google.com/search-console)
   - Add property → **Domain** → `aceraa.in`. Verify with the TXT record it shows, added in your DNS provider. This covers www, app and every subdomain.
   - Sitemaps → submit `https://www.aceraa.in/sitemap.xml`.
   - URL Inspection → `https://www.aceraa.in/` → **Request indexing**.
   - Settings → check that "Search generative AI features" is **on** (it decides whether Aceraa can appear in AI Overviews and AI Mode).
2. **Bing Webmaster Tools** (bing.com/webmasters) → "Import from Google Search Console". Bing's index feeds ChatGPT search and Copilot, so this matters for AI search as much as Google does.
3. **Rich Results Test** (search.google.com/test/rich-results) on `https://www.aceraa.in/`: the structured data should parse with no errors. (Google shows FAQ rich results only for government and health sites, so no FAQ dropdown will appear in results; Bing and AI assistants still read the FAQ.)
4. **PageSpeed Insights** (pagespeed.web.dev) on `https://www.aceraa.in/`, mobile and desktop.
5. **The app subdomain**: already fine. `app.aceraa.in/sign-in` sends `noindex, nofollow` (checked 2026-12-19), so login screens stay out of Google.

## Every week, 10 minutes

- Search Console → Performance → Queries: which keywords already bring impressions. Write for those first.
- Search Console → Pages: anything "Crawled – currently not indexed" usually means the page is too thin.

## What will actually move rankings

The technical side is now done; from here rankings come from content and links.

1. **Chapter guide pages** (cluster 6 in keywords.md): one public page per JEE Physics chapter, built from Aceraa's own knowledge graph, with NCERT definitions, worked PYQs, common mistakes and one interactive animation. This is first-hand content nobody else has, which is what Google's 2026 AI-search guide says it rewards.
2. **Comparison page**: Aceraa vs ChatGPT study mode vs coaching, the same fair table as the home page.
3. **Links and mentions**: YouTube (the film's description should link to www.aceraa.in), LinkedIn, X, Product Hunt, Reddit r/JEENEETards, Quora answers, student and teacher blogs. Real mentions, never bought ones.
4. **Same name everywhere**: "Aceraa" with the same logo and the same one-line description on every profile.
