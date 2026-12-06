import assert from 'node:assert/strict'
import { chromium } from '@playwright/test'
const base=process.env.BROWSER_BASE_URL||'http://127.0.0.1:4174'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true})
try {
  const page=await browser.newPage(),errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.route('https://api.groq.com/**',r=>r.abort())
  await page.route('https://formsubmit.co/**',r=>r.abort())
  for(const lang of ['fa','en','de']) {
    for(const width of [1440,390]) {
      await page.setViewportSize({width,height:1040})
      await page.goto(`${base}/${lang}/`,{waitUntil:'networkidle'})
      assert.equal(await page.locator('.motion-toggle,.system-stages,.space-alias').count(),0)
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
      const lineCount=await page.locator('.space-copy h1').evaluate(e=>e.getBoundingClientRect().height/parseFloat(getComputedStyle(e).lineHeight))
      if(lang==='fa') assert(lineCount<2.6,'Persian hero must have two deliberate lines')
      if(lang==='fa') await page.screenshot({path:`docs/screenshots/content-fa-${width}.png`,animations:'disabled'})
    }
    await page.goto(`${base}/${lang}/about/`)
    const facts=await page.locator('.about-facts').innerText()
    assert(!facts.includes('?'))
    assert(lang==='fa'?facts.includes('شرکت رنگ الوان و هوشیوا'):facts.includes('Alvan Paint Company & Houshiva'))
    assert(!(await page.locator('.about-story').innerText()).includes('رزومه فعلی'))
    await page.goto(`${base}/${lang}/skills/`)
    const cards=page.locator('.skill-card')
    assert.equal(await cards.count(),await cards.locator('.skill-head .bento-icon').count())
    assert((await page.locator('.usage').innerText()).includes('pgvector'))
    assert((await page.locator('.usage').innerText()).includes('Ollama'))
    await page.goto(`${base}/${lang}/ai-lab/semantic-search/`)
    await page.locator('.semantic-lesson').waitFor()
    const first=await page.locator('.semantic-ranking li').first().innerText()
    await page.locator('.semantic-lesson fieldset button').nth(1).click()
    assert.notEqual(await page.locator('.semantic-ranking li').first().innerText(),first)
    await page.locator('.semantic-lesson fieldset button').nth(2).click()
    assert.notEqual(await page.locator('.semantic-ranking li').first().innerText(),first)
    assert.equal(await page.locator('.query-field,.transcript-notice,.experiment-actions').count(),0)
    for(const slug of ['shivaa-gallery','meeting-resolution-management']) {
      await page.goto(`${base}/${lang}/projects/${slug}/`)
      assert((await page.locator('.pd-overview').allTextContents()).join(' ').length>200)
      assert.equal(await page.locator('.pd-cover img').evaluate(i=>i.complete&&i.naturalWidth>0),true)
      assert((await page.locator('.pd-features li').count())>=5)
    }
  }
  assert.deepEqual(errors,[])
  console.log('PASS: three-language content, responsive Persian hero, company/focus facts, consistent skills, AI technology counts, semantic lesson interaction and new project assets')
} finally { await browser.close() }
