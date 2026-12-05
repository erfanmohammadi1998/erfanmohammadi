// Release wiring check: never log keys or bundle contents.
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'

assert.equal(process.env.ALLOW_PUBLIC_AI_KEY, 'true', 'Owner AI release requires explicit opt-in')
const names = ['GROQ_API_KEY', 'GROQ_FALLBACK_API_KEY', 'GROQ_FALLBACK_API_KEY_2', 'GROQ_FALLBACK_API_KEY_3']
const keys = names.map(name => process.env[name] || '')
assert(keys.every(Boolean), 'All four owner AI slots must be configured')
assert.equal(new Set(keys).size, 4, 'Owner AI slots must be distinct')
const bundles = fs.readdirSync('dist/assets').filter(name => name.endsWith('.js'))
  .map(name => fs.readFileSync(path.join('dist/assets', name), 'utf8')).join('\n')
assert(keys.every(key => bundles.includes(key)), 'Owner AI configuration did not reach the browser bundle')
assert(process.env.OWNER_AI_MODEL && bundles.includes(process.env.OWNER_AI_MODEL), 'Release model is missing')
for (const lang of ['en', 'fa', 'de']) {
  const html = fs.readFileSync(`dist/${lang}/ai-lab/prompt-lab/index.html`, 'utf8')
  assert(!html.includes('availability-note'), `Prompt service unavailable in ${lang} release HTML`)
  assert(!keys.some(key => html.includes(key)), 'Credentials must not be rendered in page markup')
}
console.log('PASS: owner model and four fallback slots configured in static release; no credentials printed or rendered in HTML.')
