# SEO preservation and growth plan

Target identity and public aliases come from src/data/profile.js and the visible Persian biography. The search queries requested in chat are retained as natural entity references, never doorway pages or keyword repetition.

## Implemented safeguards

- Exact 51 legacy language/page/project paths recorded in docs/legacy-routes.json and verified against new generated routes.
- The owner explicitly changed the bare-domain destination to /en/; /fa/ remains available. Existing /en/ and /de/ remain unchanged. New pages are linked from navigation/footer and use their language prefixes.
- Actual prerendered HTML, h1, self canonical, reciprocal fa/en/de/x-default alternates, localized metadata, Person/WebSite/ProfilePage/CreativeWork/TechArticle/BreadcrumbList where relevant.
- Original project image/CV paths retained. Added projects use a labeled conceptual illustration and existing valid social images, never nonexistent files.
- Staging has noindex by default. VITE_ALLOW_INDEXING=true is an explicit release setting, never enable for staging. robots allows crawling so noindex can be seen. VITE_SITE_URL controls canonical and sitemap origin.
- No fabricated lastmod, dates, achievements, reviews, metrics or certifications. In-progress degree is excluded from alumniOf.
- Informative AI engineering, services, engineering approach and implementation notes supply useful contextual content and internal links.
- WebGL is optional, lazy loaded and paused offscreen; important content is HTML, including with reduced motion or JavaScript disabled.

## Release checks

1. Run npm run check and browser checks. Inspect real production-mode HTML using VITE_SITE_URL=https://erfanmohammadi.ir and VITE_ALLOW_INDEXING=true in an isolated output before deployment. Ensure /404 stays noindex. Check no staging canonical survives.
2. Compare old/new status codes, canonical/hreflang, titles, images, CV links and sitemaps. Keep old slugs. If a future URL must move, plan a specific permanent redirect at a host that supports it; GitHub Pages does not offer general server redirect rules. Never mass-redirect removed pages to the home page.
3. Preserve Search Console verification. The existing verification meta token is retained; no account or verification configuration has been changed. Verify ownership in the user's account before submitting the sitemap after approved publication.
4. Capture Search Console baseline (queries, pages, impressions, clicks, positions, coverage) before release. This data is not connected; do not claim current ranking, indexed-page counts or traffic gains from HTTP tests.
5. After approved release, inspect homepage and main project URLs, submit sitemap once, monitor indexing/404 and Core Web Vitals over time. Do not promise immediate indexing or a fixed Google position.
6. Use genuine GitHub/LinkedIn/Houshiva references and relevant technical writing for discoverability. External profile edits or backlink outreach require user authorization.

## Deployment limits

Root-domain paths are currently supported. Repository-subpath previews require a separate asset/router/prerender base-path pass before being claimed compatible. The owner approved publication to the new repository/custom domain on 2026-12-05. Local Groq integration has been checked with a real response; the owner later explicitly enabled Groq keys in public browser output.

## Official references

https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
https://developers.google.com/search/docs/appearance/structured-data/profile-page
https://developers.google.com/search/docs/specialty/international/localized-versions
https://developers.google.com/search/docs/fundamentals/seo-starter-guide

## AI Lab discoverability

Six experiments have independent translated URLs, unique titles/descriptions, visible explanatory lessons, canonical/hreflang, LearningResource structured data and real menu links. All 102 routes are prerendered and included in the sitemap. Existing query links select the canonical child route in the browser. Search Console access is not available; no submission or ranking improvement is claimed.

## Latest crawl and account status

The full 102-route local HTTP crawl passed, including 51 legacy paths, exactly one heading per page, unique titles, locale alternates, valid JSON-LD and sitemap counts. scripts/seo-audit.mjs repeats this against the live production domain with canonical/indexing assertions. Invalid language prefixes now render a noindex not-found page without a client redirect to home. Route code splitting preserves complete static HTML. Sitemap is already advertised in robots.txt; Google deprecated public sitemap ping, so no fake ping success is reported. Actual sitemap submission and index coverage require Search Console authorization. Gmail access does not grant that scope; OpenSEO connection is pending owner action.
