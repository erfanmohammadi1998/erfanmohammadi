import { request } from '@playwright/test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import { allRoutes } from '../dist-ssr/entry-server.js'

const base=(process.env.AUDIT_BASE_URL||'https://erfanmohammadi.ir').replace(/\/$/,'')
const release=base==='https://erfanmohammadi.ir'
const http=await request.newContext({timeout:30000})
const results=[],titles=new Set(),routes=allRoutes(),legacy=JSON.parse(fs.readFileSync('docs/legacy-routes.json','utf8'))
try {
  let next=0
  await Promise.all(Array.from({length:4},async()=>{
    while(next<routes.length) {
      const {lang,path}=routes[next++],url=`/${lang}/${path?path+'/':''}`
      const response=await http.get(base+url),html=await response.text()
      assert.equal(response.status(),200,url)
      assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,`Heading count: ${url}`)
      assert(html.includes(`<html lang="${lang}" dir="${lang==='fa'?'rtl':'ltr'}"`),url)
      const title=html.match(/<title>([^<]+)<\/title>/)?.[1]
      assert(title&&!titles.has(lang+':'+title),`Missing/duplicate title: ${url}`);titles.add(lang+':'+title)
      if(release){assert(html.includes(`rel="canonical" href="${base}${url}"`),url);assert(!html.match(/name="robots" content="[^"]*noindex/),url)}
      for(const alt of ['en','fa','de','x-default'])assert(html.includes(`hreflang="${alt}"`),url)
      for(const [,json] of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g))JSON.parse(json)
      results.push({url,status:response.status(),title})
    }
  }))
  const sitemapResponse=await http.get(base+'/sitemap.xml'),sitemap=await sitemapResponse.text()
  assert.equal(sitemapResponse.status(),200)
  assert.equal((sitemap.match(/<loc>/g)||[]).length,routes.length)
  if(release)assert(sitemap.includes(base+'/en/ai-lab/rag-playground/'))
  const robots=await (await http.get(base+'/robots.txt')).text()
  assert(robots.includes('Allow: /')&&robots.includes('sitemap.xml'))
  const tested=new Set(results.map(r=>r.url));for(const url of legacy)assert(tested.has(url))
  const missing=await http.get(base+'/seo-verification-missing-page/')
  assert.equal(missing.status(),404)
  if(release)assert((await missing.text()).includes('noindex'))
  const report={checkedAt:new Date().toISOString(),base,result:'passed',pages:results.length,legacyPreserved:legacy.length,sitemapEntries:routes.length,searchConsole:'Not connected; index coverage and sitemap submission are not claimed',results:results.sort((a,b)=>a.url.localeCompare(b.url))}
  fs.writeFileSync(release?'docs/SEO_LIVE_AUDIT.json':'.tools/SEO_LOCAL_AUDIT.json',JSON.stringify(report,null,2)+'\n')
  console.log(`PASS: ${results.length} live HTML routes, ${legacy.length} legacy URLs, unique headings/titles, localized alternates, canonical/indexing, sitemap and real 404. Search Console account access is separate.`)
} finally {await http.dispose()}
