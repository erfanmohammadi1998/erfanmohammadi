# Static deployment plan ? not deployed

GitHub Pages is the primary target. No VPS, runtime Node/Django/FastAPI server, database or serverless service is required. Node/npm are only development/build tools. Git remote and deployment remain unconfigured until explicit approval.

Build: npm ci; npm run build. Vite produces client assets and a temporary SSR build; prerender writes complete HTML for each language and known route into dist. Do not publish dist-ssr. Verify direct URLs, unknown-route 404, PDFs, images and fa/en/de alternates. Confirm base paths before a repository-subpath preview; custom-domain deployment uses root assets. Configure preview noindex and canonical origin separately. Prepare the final CNAME only at approved publication; never bind the live domain to staging.

Optional AI traffic goes directly to a user-configured compatible HTTPS provider. CORS, model access and billing are controlled by that provider. No request should run automatically. Contact uses the existing mailto approach at the user's latest request.

Before approval: build/test, confirm all old paths, capture screenshots and source status; create an independent release artifact. After explicit approval only: connect a chosen new repository and workflow, configure Pages/custom domain/HTTPS, verify deployment. Rollback by redeploying the previous known artifact or reverting the new release in its independent repository; leave the original project available. Do not modify the old repository during development.
