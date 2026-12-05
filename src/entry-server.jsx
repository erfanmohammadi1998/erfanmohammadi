import { serverPages } from './server-pages'
// Server entry used only at build time (scripts/prerender.mjs) to turn
// each route into static HTML that search engines and link previews read.
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import App from './App'
import { ThemeProvider } from './theme'

export { allRoutes, routeMeta, headTags, urlFor, SITE, ALLOW_INDEXING } from './seo'
export { projects } from './data/projects'

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <ThemeProvider>
        <App pages={serverPages} />
      </ThemeProvider>
    </StaticRouter>,
  )
}

export { chunkText, cosine, retrieve, contextFor } from './features/ai/retrieval'
export { complete, ProviderError } from './features/ai/provider'

export { searchTool, runAgent } from './features/ai/tools'
export { semanticSearch } from './features/ai/embeddings'
export { knowledgeFor } from './features/ai/knowledge'
export { answerSources } from './features/ai/answers'
export { sendTranscript, transcriptPayload, questionLanguage } from './features/ai/transcript'

export { projectCopy as fullProjectCopy } from './data/projects'
