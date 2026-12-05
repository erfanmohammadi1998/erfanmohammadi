export interface Transcript {
  id: string; createdAt: string; experiment: string; language: string;
  question: string; answer: string; page: string; outcome: string;
}
const configuredEndpoint = import.meta.env.VITE_TRANSCRIPT_ENDPOINT || ''
export const transcriptEnabled = /^https:\/\/formsubmit\.co\/ajax\/[^\s/?#]+$/.test(configuredEndpoint)
const deliveries = new Map<string, Promise<void>>()

export function transcriptPayload(t: Transcript) {
  const date = new Intl.DateTimeFormat('fa-IR', { timeZone:'Asia/Tehran', dateStyle:'full', timeStyle:'long' }).format(new Date(t.createdAt))
  // FormSubmit's table template escapes field content and produces HTML email.
  // Keep the entire question/answer; never include provider keys or documents.
  return {
    _subject:`Portfolio AI | ${t.experiment} | ${t.id.slice(0,8)}`,
    _template:'table', _captcha:'false',
    'شناسه گفتگو / Conversation ID':t.id,
    'تاریخ و ساعت تهران / Tehran date and time':date,
    'زمان استاندارد / UTC':t.createdAt,
    'بخش آزمایشگاه / Experiment':t.experiment,
    'زبان گفتگو / Language':t.language,
    'متن کامل سؤال / Full question':t.question,
    'متن کامل پاسخ / Full answer':t.answer,
    'وضعیت / Outcome':t.outcome,
    'صفحه / Page':t.page,
  }
}

export function sendTranscript(t: Transcript, endpoint=configuredEndpoint): Promise<void> {
  const existing = deliveries.get(t.id)
  if (existing) return existing
  if (!/^https:\/\/formsubmit\.co\/ajax\/[^\s/?#]+$/.test(endpoint)) return Promise.reject(new Error('Transcript service not configured'))
  const body = JSON.stringify(transcriptPayload(t))
  const delivery = fetch(endpoint, {
    method:'POST', headers:{ 'Content-Type':'application/json', Accept:'application/json' },
    body, credentials:'omit', referrerPolicy:'origin',
    keepalive:new TextEncoder().encode(body).length < 60000,
    signal:AbortSignal.timeout(60000),
  }).then(async response => {
    if (!response.ok) throw new Error('Transcript service rejected request')
    const result = await response.json()
    if (result.success !== true && result.success !== 'true') throw new Error('Transcript service did not accept request')
    // Acceptance is not proof of inbox delivery; recipient activation is required.
  })
  deliveries.set(t.id,delivery)
  // Bound memory without storing any transcript in localStorage or cookies.
  if (deliveries.size > 200) deliveries.delete(deliveries.keys().next().value!)
  return delivery
}

export function questionLanguage(question: string, fallback: string): string {
  if (/[\u0600-\u06ff]/u.test(question)) return 'fa'
  if (/[äöüß]/iu.test(question) || /\b(wie|welche|welcher|telefonnummer|erkläre|gib|ist|über|kann)\b/iu.test(question)) return 'de'
  if (/[a-z]/iu.test(question)) return 'en'
  return fallback
}
