import { chromium, expect } from '@playwright/test'
import assert from 'node:assert/strict'

const base=process.env.BROWSER_BASE_URL||'http://127.0.0.1:4173'
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true})
try {
  const context = await browser.newContext(), page = await context.newPage()
  page.setDefaultTimeout(20000)
  const emails=[], requests=[]
  let releaseFirstEmail
  await context.route('https://formsubmit.co/ajax/**',async route => {
    emails.push(route.request().postDataJSON())
    if (emails.length === 1) {
      await new Promise(resolve => { releaseFirstEmail=resolve })
      return route.fulfill({status:503,body:'test service unavailable'})
    }
    return route.fulfill({status:200,contentType:'application/json',body:'{"success":"true"}'})
  })
  await context.route('https://api.groq.com/**',route => {
    const body=route.request().postDataJSON();requests.push(body)
    const references=body.messages.at(-1).content
    assert(references.includes('+989377747217'),'Public contact missing from model context')
    assert(!body.messages.some(m=>/Answer in English\./.test(m.content)),'UI locale must not force answer language')
    return route.fulfill({status:200,contentType:'text/event-stream',body:'data: {"choices":[{"delta":{"content":"شماره تماس عمومی عرفان: +989377747217 [1]"}}]}\n\ndata: [DONE]\n\n'})
  })
  await page.goto(`${base}/en/ai-lab/`)
  await expect(page.locator('.transcript-notice')).toBeVisible()
  const question='شماره تماس عرفان رو بده'
  await page.locator('.query-field textarea').fill(question)
  await page.getByRole('button',{name:'Find an answer',exact:true}).click()
  await expect(page.locator('.model-output')).toContainText('+989377747217')
  await expect(page.locator('.request-status')).toHaveClass(/state-complete/)
  await expect.poll(()=>emails.length).toBe(1)
  assert(releaseFirstEmail,'Email should still be pending after the answer is displayed')
  assert.equal(emails[0]['متن کامل سؤال / Full question'],question)
  assert.equal(emails[0]['زبان گفتگو / Language'],'fa')
  assert(emails[0]['متن کامل پاسخ / Full answer'].includes('+989377747217'))
  assert.equal(emails[0]._template,'table')
  releaseFirstEmail()
  // A failed email must not affect the displayed answer or the next question.
  await page.locator('.query-field textarea').fill('Explain algorithmic time complexity in a simple example.')
  await page.getByRole('button',{name:'Find an answer',exact:true}).click()
  await expect.poll(()=>requests.length).toBe(2)
  await expect.poll(()=>emails.length).toBe(2)
  assert.notEqual(emails[0]['شناسه گفتگو / Conversation ID'],emails[1]['شناسه گفتگو / Conversation ID'])
  await expect(page.locator('.request-status')).toHaveClass(/state-complete/)
  await page.goto(`${base}/fa/ai-lab/prompt-lab/`)
  await page.locator('.lab-workspace textarea').first().fill('ایمیل و شماره تماس عرفان را بده')
  await page.locator('.experiment-actions .btn-accent').click()
  await expect.poll(()=>emails.length).toBe(3)
  await expect(page.locator('.model-output')).toContainText('+989377747217')
  assert.equal(await page.locator('input[type=password]').count(),0)
  console.log('PASS: cross-language public facts and prompt context, general-question execution, one automatic email per response, full text/HTML table, privacy notice and non-blocking email failure. No real API/email sent.')
  await context.close()
} finally { await browser.close() }
