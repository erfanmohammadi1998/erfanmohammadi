import { cosine, type Source } from './retrieval'
import { ProviderError } from './provider'
// An explicit optional API experiment, never a hidden model download or request.
export async function semanticSearch(endpoint: string, key: string, model: string, query: string, sources: Source[], signal: AbortSignal) {
  let url: URL
  try { url = new URL(endpoint) } catch { throw new ProviderError('configuration') }
  if (url.protocol !== 'https:' || !key.trim() || !model.trim() || !query.trim()) throw new ProviderError('configuration')
  const started = performance.now(), selected = sources.slice(0, 24)
  let response: Response
  try { response = await fetch(url.href, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` }, body: JSON.stringify({ model, input: [query.slice(0, 1000), ...selected.map(s => (s.title + '\n' + s.text).slice(0, 1200))] }), signal, credentials: 'omit', redirect: 'error' }) }
  catch(e) { if(signal.aborted) throw e; throw new ProviderError('network') }
  if (!response.ok) throw new ProviderError('http',response.status)
  const data = await response.json()
  if (!Array.isArray(data.data) || data.data.length !== selected.length + 1) throw new ProviderError('protocol')
  const rows = [...data.data].sort((a,b) => a.index - b.index)
  const vectors = rows.map((r,i) => { if(r.index!==i || !Array.isArray(r.embedding) || !r.embedding.length || r.embedding.some((x: unknown) => typeof x!=='number' || !Number.isFinite(x))) throw new ProviderError('protocol'); return r.embedding as number[] })
  if (vectors.some(v => v.length !== vectors[0].length)) throw new ProviderError('protocol')
  const matches = selected.map((s,i) => ({...s,score:cosine(vectors[0],vectors[i+1])})).sort((a,b) => b.score - a.score).slice(0,3)
  return { matches, elapsedMs: performance.now()-started, usage: data.usage }
}
