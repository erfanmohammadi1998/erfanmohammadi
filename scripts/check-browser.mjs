import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const base=process.env.BROWSER_BASE_URL||'http://127.0.0.1:4173', owner=process.env.TEST_OWNER_AI==='true'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-unsafe-swiftshader']})
try{
  const context=await browser.newContext({viewport:{width:1440,height:1040}}), errors=[], credentials=new Set()
  let calls=0
  await context.route('https://api.groq.com/**',async route=>{
    calls++;credentials.add(route.request().headers().authorization)
    if(calls<=3)return route.fulfill({status:429,contentType:'application/json',body:'{"error":{"code":"rate_limit_exceeded"}}'})
    return route.fulfill({status:200,contentType:'text/event-stream',body:'data: {"choices":[{"delta":{"content":"Controlled test response [1]"}}]}\n\ndata: {"choices":[],"usage":{"total_tokens":12}}\n\ndata: [DONE]\n\n'})
  })
  await context.route('https://api.openai.com/**',route=>route.fulfill({status:503,body:'test-only'}))
  await context.route('https://formsubmit.co/ajax/**',route=>route.fulfill({status:200,contentType:'application/json',body:'{"success":"true"}'}))
  const page=await context.newPage();page.setDefaultTimeout(20000);
  const navigate=page.goto.bind(page);page.goto=async(url,options)=>{for(let attempt=0;;attempt++){try{return await navigate(url,options)}catch(error){if(attempt>=2||!String(error).includes('ERR_ADDRESS_IN_USE'))throw error;await page.waitForTimeout(500)}}};
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto(`${base}/`);await page.waitForURL('**/en/')
  for(const lang of ['en','fa','de']){
    await page.goto(`${base}/${lang}/`);await page.locator('h1').waitFor()
    assert.equal(await page.locator('html').getAttribute('dir'),lang==='fa'?'rtl':'ltr')
    assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  }
  fs.mkdirSync('docs/screenshots',{recursive:true})
  await page.goto(`${base}/en/`);await page.waitForTimeout(1000)
  await page.getByRole('button',{name:'Build a small system',exact:true}).click()
  await page.getByRole('button',{name:'+ Knowledge',exact:true}).click()
  assert.equal(await page.locator('.builder-node').count(),1)
  await page.getByLabel('Selected block label',{exact:true}).fill('Document source')
  await page.locator('.builder-node-title').focus();await page.keyboard.press('ArrowRight');await page.keyboard.press('Shift+ArrowRight')
  const design=await Promise.all([page.waitForEvent('download'),page.getByRole('button',{name:'Export design',exact:true}).click()])
  assert.equal(design[0].suggestedFilename(),'my-system-design.json')
  await page.getByRole('button',{name:'Reset',exact:true}).click();assert.equal(await page.locator('.builder-node').count(),0)
  await page.getByRole('button',{name:'From knowledge to useful software',exact:true}).click()
  await page.screenshot({path:'docs/screenshots/v2-home-en-firstfold.png',animations:'disabled'})
  await page.locator('.space-work').scrollIntoViewIfNeeded();await page.waitForTimeout(300);await page.evaluate(()=>scrollTo(0,0))
  await page.screenshot({path:'docs/screenshots/v2-home-en.png',fullPage:true,animations:'disabled'})
  await page.setViewportSize({width:390,height:844});await page.goto(`${base}/fa/`);await page.waitForTimeout(700)
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  assert(!(await page.locator('h1').innerText()).includes('.'),'Persian hero must have no trailing periods')
  await page.screenshot({path:'docs/screenshots/v2-mobile-fa-firstfold.png',animations:'disabled'})
  await page.screenshot({path:'docs/screenshots/v2-mobile-fa.png',fullPage:true,animations:'disabled'})
  await page.locator('.burger').click();await page.keyboard.press('Shift+Tab')
  assert(await page.evaluate(()=>document.querySelector('.menu').contains(document.activeElement)))
  await page.keyboard.press('Escape')
  await page.setViewportSize({width:1440,height:1040});await page.goto(`${base}/en/ai-lab/`)
  assert.equal(await page.locator('input[type=password]').count(),0)
  assert.equal(await page.getByLabel('API key',{exact:true}).count(),0)
  await page.locator('.query-field textarea').fill('Django RAG');assert.equal(calls,0)
  await page.getByRole('button',{name:owner?'Find an answer':'Find relevant passages',exact:true}).click()
  await page.locator('.retrieval-results .source-list li').first().waitFor()
  if(owner){await page.getByText('Controlled test response [1]',{exact:true}).waitFor();assert.equal(calls,4);assert.equal(credentials.size,4)}
  await page.getByRole('link',{name:'RAG playground',exact:true}).click()
  // Wait for the new panel before using it; changes do not share previous input state.
  await page.locator('.document-workbench textarea').waitFor()
  await page.getByRole('button',{name:'Split into chunks',exact:true}).click()
  assert(await page.locator('.document-workbench .source-list li').count()>0)
  await page.locator('.query-field textarea').fill('Ollama')
  await page.getByRole('button',{name:owner?'Find an answer':'Find relevant passages',exact:true}).click()
  await page.locator('.retrieval-results .source-list li').first().waitFor()
  if(owner){await page.getByText('Controlled test response [1]',{exact:true}).waitFor();assert.equal(calls,5)}
  await page.getByRole('link',{name:'Vector space',exact:true}).click();await page.getByRole('button',{name:'V2',exact:true}).click()
  assert.equal(await page.locator('.vector-results output').nth(1).innerText(),'1.0000')
  await page.getByRole('link',{name:'Neural network',exact:true}).click();await page.getByRole('button',{name:'Hidden layer',exact:true}).click()
  assert((await page.locator('.concept-explanation').innerText()).includes('Weighted connections'))
  await page.getByRole('link',{name:'Prompt lab',exact:true}).click();await page.getByLabel('User prompt',{exact:true}).fill('Explain RAG in a sentence.')
  if(owner){await page.getByRole('button',{name:'Try this prompt',exact:true}).click();await page.getByText('Controlled test response [1]',{exact:true}).waitFor()}
  else assert(await page.getByRole('button',{name:'Try this prompt',exact:true}).isDisabled())
  await page.screenshot({path:'docs/screenshots/v2-ai-lab-en.png',fullPage:true,animations:'disabled'})
  await page.getByRole('link',{name:'Semantic search',exact:true}).click()
  await page.locator('.semantic-lesson').waitFor()
  assert((await page.locator('.semantic-ranking li').first().innerText()).includes('Knowledge assistant'))
  await page.getByRole('button',{name:'How can we manage products and a store?',exact:true}).click()
  assert((await page.locator('.semantic-ranking li').first().innerText()).includes('Store:'))
  assert.equal(await page.getByRole('button',{name:'Search by meaning',exact:true}).count(),0)
  for(const lang of ['en','fa','de'])for(const route of ['ai-engineering','services','engineering','insights','insights/retrieval-and-generation']){
    await page.goto(`${base}/${lang}/${route}/`);assert((await page.locator('h1').innerText()).trim());assert(!(await page.locator('main').innerText()).includes('???'))
  }
  await page.goto(`${base}/en/projects/avana-language-academy/`);await page.locator('.pd-cover').click();await page.getByRole('dialog').waitFor();await page.keyboard.press('Escape')
  assert(await page.locator('.pd-cover').evaluate(el=>el===document.activeElement))
  assert((await page.locator('main').innerText()).includes('14-day'))
  await page.goto(`${base}/404.html`)
  await page.waitForTimeout(300)
  assert(page.url().endsWith('/404.html'),'Unknown URLs must not redirect to the homepage')
  assert((await page.locator('meta[name=robots]').getAttribute('content')).includes('noindex'))
  await context.close()
  const reduced=await browser.newContext({reducedMotion:'reduce'}),quiet=await reduced.newPage();await quiet.goto(`${base}/en/`);assert.equal(await quiet.locator('.universe canvas').count(),0);await reduced.close()
  if(!owner){const context=await browser.newContext({javaScriptEnabled:false}),page=await context.newPage();await page.goto(`${base}/fa/`);assert((await page.locator('h1').innerText()).trim());await context.close()}
  assert.deepEqual(errors,[])
  console.log(`PASS: visitor UI, locales, mobile, focus, experiments and ${owner?'controlled four-key failover':'static no-key mode'}. No real API called by this check.`)
}finally{await browser.close()}
