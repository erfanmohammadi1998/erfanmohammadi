# Design system

Implemented in src/styles/v2.css over the reusable original CSS. Deep navy/black, pale blue accent and restrained violet. Self-hosted Manrope/Syne/Vazirmatn fonts support en/fa/de; RTL uses Vazirmatn. Responsive hero, two-column selected work, editorial content pages, tabbed AI Lab, source excerpts and request state use shared tokens.

The lazy Three.js core uses a wireframe polyhedron, thin orbit lines and capped deterministic decorative points. Neural graphs, sample-vector positions and project technology nodes use separate scene variants. Scene code lives in src/scenes/Universe.tsx. Interaction has HTML controls as an equivalent to pointer node selection. Reduced motion uses CSS fallback; failed WebGL/chunk loading keeps the fallback. Renderer resources are disposed on unmount, capped pixel ratio reduces mobile load, and drawing is skipped offscreen/in background.

Sample vectors and illustrative graphs are educational data, not model outputs. Local and API operations have separate labels. Screenshots live in docs/screenshots/v2-*.png. These are working visual studies; full cinematic art direction and detailed performance tuning remain open.
