# Erfan Mohammadi ? Portfolio V2

An independent static, three-language AI engineering and software portfolio. Development lives only in `D:/projects-new-erfan/ErfanMohammadi-New`. The original checkout, repository, DNS and live website remain untouched. No remote or deployment is configured.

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

- English, Persian and German with RTL/LTR support; legacy bare-domain destination `/fa/` retained for migration safety.
- New dark-first homepage, lazy Three.js AI core, accessible static fallback, interactive neural/vector scenes and project architecture explorer.
- Existing portfolio, galleries, resume/print/PDF, work history and contact composer preserved. New confirmed/planned projects have honest statuses and labeled conceptual images.
- Browser-local retrieval/chunking/context assembly and sample-vector cosine experiment.
- Optional direct API requests: streaming/non-streaming chat, embeddings-based semantic search, read-only model tool workflow, prompt editing and measured monitoring. Keys stay in tab memory; no billed request runs automatically.
- AI engineering, services, engineering approach and a technical note in all three languages.
- Build-time HTML for 84 routes. Automated regression checks preserve all 51 legacy URLs.

## AI configuration

Open AI Lab, select OpenAI/Groq/compatible, enter a valid HTTPS endpoint, key and supported model ID. No default paid model is silently selected. Embeddings use a separate endpoint/model; not every chat provider offers embeddings. Temperature and token parameters depend on model support. CORS/network/provider failures are shown as failures, never replaced with fake answers. See ARCHITECTURE.md and SECURITY.md.

External live API calls have not been tested with a real key. Provider contracts and UI are checked using controlled responses. Local experiments need no key. The latest user instruction retains the existing mailto contact composer; there is no external form account or form service dependency.

## SEO and release

Staging is **noindex by default**. See SEO_PLAN.md before changing `VITE_SITE_URL` or `VITE_ALLOW_INDEXING`. Production indexing was checked locally and the final output restored to staging. Root-domain deployment is supported; repository-subpath preview requires a separate base-path pass. The inactive release template in docs is not an active workflow. Publishing/replacing production requires explicit approval.

## Validation

`npm run check`: TypeScript, build, locale/assets/JSON-LD/legacy-route checks, retrieval and controlled provider/embedding/tool tests. `node scripts/browser-check.mjs` tests local Chrome against a static server on 4173; it never sends paid model calls. Chrome location is overrideable through CHROME_PATH. Screenshots are in docs/screenshots/v2-*.png.

The full cinematic master brief remains the design target. Current scenes are an initial working implementation, not a declaration that all artistic polish, accessibility review or performance tuning is finished. See PROJECT_STATUS.md for limits.
