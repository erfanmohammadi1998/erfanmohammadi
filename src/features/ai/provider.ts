export type ProviderName = 'openai' | 'groq' | 'compatible'
export interface ProviderSettings {
  provider: ProviderName; endpoint: string; key: string; model: string;
  temperature?: number; maxTokens: number; stream: boolean;
  reasoningEffort?: string;
  fallbackKeys?: readonly string[];
}
export interface Message { role: 'system' | 'user' | 'assistant' | 'tool'; content: string | null; tool_call_id?: string; tool_calls?: ToolCall[] }
export interface ToolCall { id: string; type: 'function'; function: { name: string; arguments: string } }
export interface Usage { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number }
export interface Completion { text: string; elapsedMs: number; usage?: Usage; toolCalls?: ToolCall[]; attempts?: number }
export const endpoints = {
  openai: 'https://api.openai.com/v1/chat/completions',
  groq: 'https://api.groq.com/openai/v1/chat/completions',
  compatible: '',
}
export class ProviderError extends Error {
  constructor(public code: 'configuration' | 'network' | 'http' | 'protocol' | 'empty', public status?: number) { super(code) }
}
// No storage and no automatic requests/retries: the caller owns the session key.
async function completeWithKey(settings: ProviderSettings, messages: Message[], signal: AbortSignal,
  onText?: (text: string) => void, tools?: object[]): Promise<Completion> {
  let url: URL
  try { url = new URL(settings.endpoint) } catch { throw new ProviderError('configuration') }
  if (!Number.isFinite(settings.maxTokens) || (settings.temperature !== undefined && !Number.isFinite(settings.temperature)) || url.protocol !== 'https:' || !settings.key.trim() || !settings.model.trim() || !messages.length) throw new ProviderError('configuration')
  const started = performance.now()
  const stream = settings.stream && !tools
  const payload = {
    model: settings.model.trim(), messages, stream,
    max_completion_tokens: Math.min(2048, Math.max(32, Math.round(settings.maxTokens))),
    ...(settings.temperature === undefined ? {} : { temperature: Math.min(2, Math.max(0, settings.temperature)) }),
    ...(settings.reasoningEffort ? { reasoning_effort: settings.reasoningEffort } : {}),
    ...(stream ? { stream_options: { include_usage: true } } : {}),
    ...(tools ? { tools, tool_choice: 'auto' } : {}),
  }
  let response: Response
  try {
    response = await fetch(url.href, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${settings.key}` }, body: JSON.stringify(payload), signal, credentials: 'omit', redirect: 'error' })
  } catch (e) {
    if (signal.aborted) throw e
    throw new ProviderError('network')
  }
  if (!response.ok) throw new ProviderError('http', response.status)
  let text = '', usage: Usage | undefined
  if (!stream) {
    const data = await response.json()
    const message = data.choices?.[0]?.message
    if (!message || (typeof message.content !== 'string' && !message.tool_calls?.length)) throw new ProviderError('protocol')
    text = message.content ?? ''
    if (!text.trim() && !message.tool_calls?.length) throw new ProviderError('empty')
    onText?.(text)
    return { text, usage: data.usage, toolCalls: message.tool_calls, elapsedMs: performance.now() - started }
  }
  if (!response.body || !response.headers.get('content-type')?.includes('text/event-stream')) throw new ProviderError('protocol')
  const reader = response.body.getReader(), decoder = new TextDecoder()
  let buffer = '', doneEvent = false
  const consume = (event: string) => {
    const raw = event.split('\n').filter(l => l.startsWith('data:')).map(l => l.slice(5).trimStart()).join('\n')
    if (!raw) return
    if (raw.trim() === '[DONE]') { doneEvent = true; return }
    let data
    try { data = JSON.parse(raw) } catch { throw new ProviderError('protocol') }
    if (data.error) throw new ProviderError('protocol')
    const delta = data.choices?.[0]?.delta?.content
    if (typeof delta === 'string') { text += delta; onText?.(text) }
    if (data.usage) usage = data.usage
  }
  try {
    while (true) {
      const { value, done } = await reader.read()
      buffer += decoder.decode(value, { stream: !done })
      // Normalize complete CRLF pairs while retaining a trailing split CR.
      buffer = buffer.replace(/\r\n/g, '\n')
      let end
      while ((end = buffer.indexOf('\n\n')) >= 0) { consume(buffer.slice(0, end)); buffer = buffer.slice(end + 2) }
      if (done) { if (buffer.trim()) consume(buffer); break }
      if (text.length > 50000 || buffer.length > 1000000) throw new ProviderError('protocol')
    }
    if (!doneEvent) throw new ProviderError('protocol')
    if (!text.trim()) throw new ProviderError('empty')
  } finally { await reader.cancel().catch(() => {}); reader.releaseLock() }
  return { text, usage, elapsedMs: performance.now() - started }
}

const preferredKeys = new Map<string, number>()
export async function complete(settings: ProviderSettings, messages: Message[], signal: AbortSignal,
  onText?: (text: string) => void, tools?: object[]): Promise<Completion> {
  const keys = [...new Set([settings.key, ...(settings.fallbackKeys ?? []).slice(0, 3)].filter(Boolean))]
  if (!keys.length) throw new ProviderError('configuration')
  const identity = `${settings.provider}:${settings.endpoint}`
  const first = (preferredKeys.get(identity) ?? 0) % keys.length
  const started = performance.now()
  for (let attempt = 0; attempt < keys.length; attempt++) {
    const index = (first + attempt) % keys.length
    try {
      const result = await completeWithKey({ ...settings, key: keys[index] }, messages, signal, onText, tools)
      preferredKeys.set(identity, index)
      return { ...result, attempts: attempt + 1, elapsedMs: performance.now() - started }
    } catch (error) {
      // Only rejected requests are eligible. Never retry a network failure,
      // a partially streamed answer, malformed input or a model error.
      const eligible = error instanceof ProviderError && error.code === 'http' && [401, 402, 429].includes(error.status ?? 0)
      if (signal.aborted || !eligible || attempt + 1 === keys.length) throw error
    }
  }
  throw new ProviderError('configuration')
}
