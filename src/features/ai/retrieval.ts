export interface Source { id: string; title: string; text: string; href: string; searchText?: string }
export interface Match extends Source { score: number }
const tokens = (s: string): string[] => Array.from(s.normalize('NFKC').toLocaleLowerCase().replace(/[يى]/g, 'ی').replace(/ك/g, 'ک').replace(/\u200c/g, ' ').match(/[\p{L}\p{N}]+/gu) ?? [])
const stopWords = new Set(['the','what','which','does','has','have','with','about','tell','built','find','and','for','from','that','this','me','an','is','of','to','in','on','are','can','how','his','erfan','mohammadi','چه','درباره','از','با','در','را','که','به','یک','ها','های','است','کن','بگو','عرفان','محمدی','welche','welchen','hat','mit','und','über','von','erzähl','erzähle','mir','ein','eine','der','die','das','ist'])
export function chunkText(text: string, size = 90, overlap = 15): string[] {
  if (!Number.isInteger(size) || size < 2 || overlap < 0 || overlap >= size) throw new Error('Invalid chunk settings')
  const words = text.trim().split(/\s+/).filter(Boolean)
  const chunks: string[] = []
  for (let i = 0; i < words.length; i += size - overlap) {
    chunks.push(words.slice(i, i + size).join(' '))
    if (i + size >= words.length) break
  }
  return chunks
}
// Lexical retrieval: real local computation, deliberately not called embeddings.
export function retrieve(query: string, sources: Source[], limit = 3): Match[] {
  const terms = [...new Set(tokens(query))].filter(t => t.length > 1 && !stopWords.has(t))
  if (!terms.length) return []
  return sources.map(source => {
    const words = tokens(source.title + ' ' + source.text + ' ' + (source.searchText || ''))
    const found = terms.reduce((n, term) => n + (words.includes(term) ? 1 : 0), 0)
    return { ...source, score: found / terms.length }
  }).filter(s => s.score > 0).sort((a, b) => b.score - a.score).slice(0, limit)
}
export function cosine(a: number[], b: number[]): number {
  if (!a.length || a.length !== b.length || [...a, ...b].some(x => !Number.isFinite(x))) throw new Error('Invalid vectors')
  const norm = Math.hypot(...a) * Math.hypot(...b)
  return norm ? a.reduce((n, x, i) => n + x * b[i], 0) / norm : 0
}
export function contextFor(matches: Source[]): string {
  const budget = Math.min(2500, Math.floor(10000 / Math.max(1, matches.length)) - 120)
  return matches.map((s, i) => `[${i + 1}] ${s.title}\n${s.text.slice(0, budget)}`).join('\n\n').slice(0, 10000)
}
