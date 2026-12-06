import { chromium, expect } from '@playwright/test'
import assert from 'node:assert/strict'

const base=process.env.BROWSER_BASE_URL||'http://127.0.0.1:4173'
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,args:['--enable-unsafe-swiftshader']})
try {
  const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
  const page=await context.newPage()
  page.on('pageerror',error=>console.error('Page runtime error:',error.message))
  await page.goto(`${base}/en/`,{waitUntil:'networkidle'})
  await expect(page.locator('html')).toHaveAttribute('data-app-ready','true',{timeout:20000})
  const initial=await page.evaluate(()=>performance.getEntriesByType('resource').filter(r=>r.name.endsWith('.js')).map(r=>({name:r.name,bytes:r.decodedBodySize})))
  assert(initial.reduce((n,r)=>n+r.bytes,0)<450000,'Mobile entry script budget exceeded')
  assert(!initial.some(r=>/three-runtime|EngineeringLab|projects-/.test(r.name)),'Below-fold or unrelated code loaded too early')
  assert.equal(await page.locator('.system-canvas canvas').count(),0)
  await page.locator('.system-canvas').scrollIntoViewIfNeeded()
  await expect(page.locator('.system-canvas .universe')).toHaveAttribute('data-ready','true',{timeout:15000})
  assert.equal(await page.getByRole('button',{name:'Pause motion',exact:true}).count(),0)
  await page.emulateMedia({reducedMotion:'reduce'})
  await expect(page.locator('.system-canvas canvas')).toHaveCount(0)
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  await context.close()
  const plain=await browser.newContext({javaScriptEnabled:false}),staticPage=await plain.newPage()
  await staticPage.goto(`${base}/fa/`)
  assert.equal(await staticPage.locator('.space-statement').evaluate(el=>getComputedStyle(el).opacity),'1')
  assert((await staticPage.locator('h1').innerText()).includes('سیستم هوشمند'))
  await plain.close()
  console.log('PASS: mobile script budget, deferred WebGL, removed motion button, dynamic reduced motion, overflow and visible no-JS content.')
} finally {await browser.close()}
