# Static portfolio architecture

Approved 2026-12-02. This supersedes the mandatory backend proposal. Work only in this independent checkout. Preserve English, Persian and German (RTL/LTR). English is the default professional language.

## Runtime

Static HTML/CSS/JavaScript served by GitHub Pages. React + Vite and existing build-time prerendering remain. Build-time Node is tooling, not a deployed Node server. New interactive modules use TypeScript; migrate existing JS progressively rather than replacing verified content. Three.js is lazy-loaded directly for cinematic scenes; a second renderer framework is unnecessary initially. Keep Three.js, scene lifecycle, retrieval, provider requests and React UI separated. Main HTML and navigation work independently of WebGL. Use reduced-motion and low-power fallbacks, capped pixel ratio, pause offscreen/in background and dispose GPU resources.

## Modules

`src/scenes/`: AI core, neural network, vector space and architecture scenes.
`src/features/ai/`: provider abstraction, request monitoring, local retrieval and controlled tools.
`src/pages/`: meaningful prerendered pages, AI Lab and architecture explorer.
`src/data/`: centralized verified content and translated project case studies.

## Execution modes

Browser-local: chunking, text matching, context assembly, measured elapsed time, allowlisted portfolio tools, architecture navigation, cosine similarity on explicitly labeled demo vectors.
Educational simulation: illustrative neural signals, RAG/agent stage animations, sample vectors and prompt previews. Never label lexical matching as embedding search or sample vectors as real model embeddings.
External API: optional model generation, actual streaming and tool calling where supported, optional embedding requests. The owner configures provider/model; visitors explicitly submit each question; no automatic billed calls. Only show token counts returned by the provider. Provider/model capabilities vary. Keep missing or unsupported values unavailable, not zero.

Ask Erfan grounds context in local verified portfolio data with source references. With no provider it offers retrieved excerpts, not a pretend LLM answer. The RAG playground has real local chunking/retrieval, an optional API answer and clear stage boundaries. A local deterministic workflow is not an autonomous agent. Only mark model-driven tool calling when a real response requests an allowlisted tool and the browser executes it.

## Providers and persistence

Interchangeable OpenAI/Groq/compatible HTTP adapters. HTTPS endpoints, AbortController, bounded context/output, explicit streaming, model-specific temperature/token options and neutral error handling. Direct browser requests require provider CORS; if blocked report it without no-cors, public proxies or silent simulation. Keys are configurable, never committed. Owner configuration is read from ignored environment settings. No visitor key fields exist. Development enables the owner integration; ordinary static builds exclude credentials unless ALLOW_PUBLIC_AI_KEY=true is explicitly set. Browser counters are convenience controls, not enforceable global quotas. Set provider-side spend limits for shared keys.

No remote database. Static content and temporary browser memory suffice. Preferences may use localStorage; conversations/documents are session-only unless a feature explicitly offers local persistence.

## Contact

Latest user decision: retain existing email and mailto composer as the primary experience. No external form service, account creation or paid dependency. Previous direct-submission preference is superseded.

## Hosting

Keep existing language/project paths. Generate actual HTML per route; do not rely on an SPA 404 workaround for known pages. Staging is noindex. Canonical origin and indexing are configurable. Root-domain hosting is supported; repository-subpath hosting is not implemented. On 2026-12-05 the owner authorized source upload and deployment to the new erfanmohammadi repository and its existing custom domain. No original repository mutation is authorized.

## 2026-12-05 updates

English is now the root entry and hreflang x-default. All old language/project routes remain. The hero includes a large animated concept scene and a functional local system builder (create, move, resize, edit, undo and JSON export). Site colors are mint and lime. Four Groq owner slots have bounded key fallback; see docs/OWNER_AI.md. Current CV evidence enriches content and confirms pgvector. Current Avana product images/details were refreshed from Houshiva; original project slug and old image URLs are retained.

Public AI activation was explicitly requested after the first release. deploy.yml now sets ALLOW_PUBLIC_AI_KEY=true and supplies four Groq keys through repository Actions secrets. This changes browser output visibility, not plaintext Git storage. No embedding service was inferred from chat credentials.

## Browser/SSR delivery

App receives an eager page registry at build time and a lazy registry in the browser. The browser preloads its initial page before replacing SSR content. The build first bundles the full project source into an ignored build-time catalog and generates public summaries; full case studies remain in detail/AI chunks while their HTML is always prerendered. Route imports and language-appropriate fonts are preloaded from the Vite manifest. WebGL and desktop smooth scrolling load conditionally; mobile and reduced-motion visitors keep native scrolling. No server runtime is added.
