# Development

Use this checkout exclusively with independent node_modules. See ARCHITECTURE.md and docs/STATIC_ARCHITECTURE_UPDATE.txt; the static update and later chat clarifications override conflicting master-brief requirements.

Commands: npm ci; npm run dev; npm run build; npm run preview. Node is build tooling only. New logic belongs in typed modules; existing components can be migrated progressively. No backend installation or database setup.

Work order: static configuration and provider/mode contracts; design system and accessible AI core; portfolio/content; AI Lab local experiments; opt-in provider requests; architecture explorer; performance/accessibility/route checks; release documentation. Keep complete fa/en/de translations for new interface text.

No key/endpoint is required to build. No API credentials are available for live validation; do not fake a successful provider call. Formspree and Web3Forms were researched, but the user subsequently chose the old mailto contact behavior.
