import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode, command }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const provider = env.OWNER_AI_PROVIDER || 'groq'
  // Owner-only configuration. Direct browser credentials are intentionally
  // excluded from ordinary static builds; publication needs explicit opt-in.
  const enabled = command === 'serve' || env.ALLOW_PUBLIC_AI_KEY === 'true'
  const key = enabled ? (provider === 'groq' ? env.GROQ_API_KEY : env.OPENAI_API_KEY) || '' : ''
  const config = {
    provider,
    endpoint: env.OWNER_AI_ENDPOINT || (provider === 'groq' ? 'https://api.groq.com/openai/v1/chat/completions' : 'https://api.openai.com/v1/chat/completions'),
    key,
    fallbackKeys: enabled && provider === 'groq' ? [env.GROQ_FALLBACK_API_KEY, env.GROQ_FALLBACK_API_KEY_2, env.GROQ_FALLBACK_API_KEY_3].filter(Boolean) : [],
    model: env.OWNER_AI_MODEL || '',
    reasoningEffort: env.OWNER_AI_REASONING_EFFORT || undefined,
    maxTokens: 1024,
    stream: true,
    embeddingEndpoint: env.OWNER_EMBEDDING_ENDPOINT || '',
    embeddingModel: env.OWNER_EMBEDDING_MODEL || '',
    embeddingKey: enabled ? env.OWNER_EMBEDDING_API_KEY || '' : '',
  }
  return {
    plugins:[react()], build:{manifest:true},
    // Preloaded self-hosted faces remain available without a late layout swap.
    css:{postcss:{plugins:[{
      postcssPlugin:'stable-font-display',
      Declaration(declaration) { if(declaration.prop==='font-display'&&declaration.value!=='optional')declaration.value='optional' },
    }]}},
    define:{__OWNER_AI_CONFIG__:JSON.stringify(config)},
  }
})
