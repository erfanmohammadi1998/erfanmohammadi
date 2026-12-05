# Erfan Mohammadi | Portfolio V2

An independent static, three-language AI engineering and software portfolio. Development lives only in `D:/projects-new-erfan/ErfanMohammadi-New`. The original checkout and repository remain untouched. The owner authorized publishing this version to the new erfanmohammadi repository and its configured custom domain on 2026-12-05.

## Run locally

With Node 22.12+ and npm installed:

```sh
npm ci
npm run dev
npm run check
npm run preview
```

This machine also has a portable, SHA-256-verified Node 22.23.5 and npm in ignored `.tools/`. Use `powershell -File scripts/dev.ps1 -Task dev` (or `check`, `build`, `preview`, `typecheck`). Nothing was installed globally.

## Implemented

- English, Persian and German with RTL/LTR support; English root entry `/en/`; existing `/fa/` and `/de/` URLs retained.
- New dark-first homepage, lazy Three.js AI core, accessible static fallback, interactive neural/vector scenes and project architecture explorer.
- Existing portfolio, galleries, resume/print/PDF, work history and contact composer preserved. New confirmed/planned projects have honest statuses and labeled conceptual images.
- Browser-local retrieval/chunking/context assembly and sample-vector cosine experiment.
- Optional direct API requests: streaming/non-streaming chat, embeddings-based semantic search, read-only model tool workflow, prompt editing and measured monitoring. The owner explicitly enabled direct public Groq chat for the Pages release; no billed request runs automatically.
- AI engineering, services, engineering approach and a technical note in all three languages.
- Build-time HTML for 102 routes. Automated regression checks preserve all 51 legacy URLs.

## AI configuration

Visitors only ask questions or choose an experiment. Provider, model and four bounded fallback key slots are configured by the owner in ignored .env.local. See docs/OWNER_AI.md and .env.example. The local Groq chat integration has returned a real successful response. Automated checks use controlled responses. Ordinary local static builds exclude credentials; the owner explicitly opted the public Pages release in via repository Actions secrets; publishing direct browser keys requires explicit ALLOW_PUBLIC_AI_KEY opt-in and release approval.

The existing email and mailto contact composer remain. The homepage now includes a functional architecture builder and animated system concept. Current professional CV details enrich the existing history; project covers are unique labeled conceptual art, and Avana uses refreshed real Houshiva screenshots.

## SEO and release

Staging is **noindex by default**. See SEO_PLAN.md before changing `VITE_SITE_URL` or `VITE_ALLOW_INDEXING`. The active .github/workflows/deploy.yml builds and publishes main to the already configured custom domain after validation. Release indexing is enabled there; local staging remains noindex by default. Root-domain hosting is supported; repository-subpath hosting is not claimed. See docs/DEPLOYMENT.md for release and rollback details.

## Validation

`npm run check`: TypeScript, build, locale/assets/JSON-LD/legacy-route checks, retrieval and controlled provider/embedding/tool tests. `node scripts/browser-check.mjs` tests local Chrome against a static server on 4173; it never sends paid model calls. Chrome location is overrideable through CHROME_PATH. Screenshots are in docs/screenshots/v2-*.png.

The full cinematic master brief remains the design target. Current scenes are an initial working implementation, not a declaration that all artistic polish, accessibility review or performance tuning is finished. See PROJECT_STATUS.md for limits.

## Automatic conversation emails

Production sends each submitted question and resulting answer to the owner with FormSubmit, after displaying the response. No extra button, API key or visitor setup is needed. A localized privacy notice explains this. See docs/TRANSCRIPT_EMAIL.md for the HTML template, activation proof, configuration and delivery limits. Controlled browser checks: `node scripts/check-assistant.mjs` against a release-configured local server on 4173; all external requests are intercepted.

## Performance and visual delivery

The build generates lightweight project summaries before separate browser/SSR builds. Full case studies and AI code load on their routes; they remain complete in SEO HTML. WebGL starts when visible/idle, with native mobile scrolling and adaptive GPU work. `node scripts/check-performance.mjs` verifies lazy scene behavior and mobile byte budget on local 4173. `node scripts/seo-audit.mjs` audits all 102 production URLs; it does not claim Google account access. See docs/PERFORMANCE_COMPARISON.json for measured local bytes and limitations.
