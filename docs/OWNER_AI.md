# Owner-managed AI

Updated 2026-12-05. The visitor never enters an API key, model or endpoint. Configuration belongs to the owner in ignored .env.local; see .env.example. Keys are never stored in visitor localStorage or rendered in a form.

## Current local integration

Groq with openai/gpt-oss-20b and low reasoning effort. One short real chat request returned HTTP 200 and actual text. All four configured owner slots passed the authenticated models-list check and expose the selected model; this does not prove that every slot has independent remaining quota. OpenAI candidates returned exhausted-credit errors and are not used by the selected Groq adapter.

## Bounded fallback

The adapter keeps a preferred successful key in browser memory. A rejected request with HTTP 401, 402 or 429 can move to another distinct configured key, with at most four attempts for one model operation. There is no infinite retry or automatic background request. HTTP 400/model errors, unknown network outcomes and partially delivered streams do not rotate/retry, preventing hidden duplicate completions. A model tool workflow has at most three model turns, each subject to this bound. Shared project/organization quotas may affect several keys together.

Controlled tests cover four-key rotation, healthy-key reuse, invalid input and network failures without paid calls. Do not write credentials or Authorization headers into logs, screenshots, manifests, commits or reports.

## Static hosting boundary

The development server reads owner configuration automatically. Regular production builds strip real keys by default. ALLOW_PUBLIC_AI_KEY=true is an explicit opt-in for direct static browser operation; then all bundled keys are extractable from the browser. Ignoring .env.local in Git does not make a client bundle secret. The owner explicitly requested public activation on 2026-12-05 after disclosure of browser visibility. The Pages workflow now opts in and reads four Groq inputs from repository Actions secrets. Secrets protect source/build configuration; the resulting browser bundle exposes the configured keys. Ordinary local builds remain opted out. An alternative future relay would require a separately agreed hosting choice; no backend/relay is silently introduced.

The local 5173 preview remains available at the user's request. Automated browser checks intercept model requests; do not run a broad live-key load test.

## Public activation

The deployment workflow validates that all four configured slots and the selected model reach the browser bundle. Chat powers Ask Erfan, RAG answers, tool workflows and Prompt Lab without visitor credentials. Semantic search still needs a compatible embedding service; Groq chat keys alone do not enable embeddings. Live activation is verified with one short real prompt after deployment, not a broad billed load test.
