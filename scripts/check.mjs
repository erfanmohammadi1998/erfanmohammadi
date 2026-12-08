import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { allRoutes, routeMeta, chunkText, retrieve, cosine, complete, searchTool, runAgent, semanticSearch, knowledgeFor, answerSources, contextFor, sendTranscript, transcriptPayload, questionLanguage } from '../dist-ssr/entry-server.js'

const root=process.cwd(), routes=allRoutes(), legacy=JSON.parse(fs.readFileSync('docs/legacy-routes.json','utf8'))
const routeSet=new Set(routes.map(r=>`/${r.lang}/${r.path?r.path+'/':''}`))
for(const url of legacy) assert(routeSet.has(url), `Lost legacy route: ${url}`)
const seenTitles=new Set(), sitemap=fs.readFileSync('dist/sitemap.xml','utf8')
const sitemapEntries=new Map([...sitemap.matchAll(/<url>\s*<loc>([^<]+)<\/loc>([\s\S]*?)<\/url>/g)].map(([,url,block])=>[url,block]))
assert.equal(sitemapEntries.size,routes.length,'Sitemap URLs must match the generated routes')
for(const {lang,path:p} of routes){
  const file=path.join(root,'dist',lang,p,'index.html'), html=fs.readFileSync(file,'utf8'), meta=routeMeta(lang,p)
  assert(html.includes(`<html lang="${lang}" dir="${lang==='fa'?'rtl':'ltr'}"`), `Wrong language: ${file}`)
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,`Expected one heading: ${file}`)
  assert(!html.includes('???'), `Corrupt localized content: ${file}`)
  assert(html.includes(`rel="canonical" href="${meta.canonical}"`), `Wrong canonical: ${file}`)
  const title=html.match(/<title>([^<]+)<\/title>/)?.[1]
  assert(title&&!seenTitles.has(`${lang}:${title}`), `Missing or duplicate title: ${file}`)
  seenTitles.add(`${lang}:${title}`)
  assert.equal(/name="robots" content="[^"]*noindex/.test(html),meta.noindex,`Wrong indexing directive: ${file}`)
  for(const {hreflang,href} of meta.alternates) {
    const alternate=`rel="alternate" hreflang="${hreflang}" href="${href}"`
    assert(html.includes(alternate), `Wrong HTML alternate: ${file} for ${hreflang}`)
    assert(sitemapEntries.get(meta.canonical)?.includes(alternate), `Wrong sitemap alternate: ${file} for ${hreflang}`)
    if(hreflang!=='x-default') {
      const expectedPath=new URL(href).pathname
      const links=html.match(/<a\b[^>]*>/g)||[]
      assert(links.some(link=>link.includes(`href="${expectedPath}"`) && link.toLowerCase().includes(`hreflang="${hreflang}"`)), `Missing crawlable language navigation: ${file} for ${hreflang}`)
      assert(routeSet.has(expectedPath),`Missing candidate page: ${expectedPath}`)
    }
  }
  const ld=html.match(/<script type="application\/ld\+json" id="ld-json">([\s\S]*?)<\/script>/)
  assert(ld,`Missing structured data: ${file}`)
  assert(JSON.parse(ld[1])['@graph'].some(item=>item['@type']==='Person'),`Missing Person: ${file}`)
  for(const match of html.matchAll(/(?:src|href)="(\/(?:portfolio|og|cv|assets)\/[^"?#]+)"/g)) assert(fs.existsSync(path.join(root,'dist',decodeURIComponent(match[1]))), `Missing asset ${match[1]}`)
}
for(const lang of ['en','fa','de']) {
  const lab=fs.readFileSync(`dist/${lang}/ai-lab/rag-playground/index.html`,'utf8')
  assert(lab.includes('class="document-workbench" data-nosnippet=""'),`RAG sample must stay out of search snippets: ${lang}`)
  const section=fs.readFileSync(`dist/${lang}/insights/index.html`,'utf8')
  assert(section.includes(`href="/${lang}/insights/rag-retrieval-evaluation/"`),`Unlinked RAG article: ${lang}`)
}
const faAbout=fs.readFileSync('dist/fa/about/index.html','utf8')
const faContact=fs.readFileSync('dist/fa/contact/index.html','utf8')
assert(/<a\b[^>]*href="https:\/\/houshiva\.ir\/services\/"[^>]*>خدمات طراحی سایت و نرم‌افزار هوشیوا<\/a>/.test(faAbout),'Missing descriptive Houshiva services link on Persian about page')
assert(faContact.includes('href="https://houshiva.ir/contact/"') && faContact.includes('درخواست مشاوره از هوشیوا'),'Missing Persian Houshiva consultation link')
for(const lang of ['en','de']){
  const contact=fs.readFileSync(`dist/${lang}/contact/index.html`,'utf8')
  assert(contact.includes('href="https://houshiva.ir"') && !contact.includes('href="https://houshiva.ir/contact/"'),`Unexpected Houshiva contact localization: ${lang}`)
}
const fa=fs.readFileSync('dist/fa/index.html','utf8')
const responsive=JSON.parse(fs.readFileSync('src/data/responsive-images.json','utf8'))
for(const image of Object.values(responsive)) {
  let previous=0
  for(const variant of image.variants) {
    assert(variant.width>previous&&variant.width<=image.width,'Invalid responsive image widths')
    assert(fs.existsSync(path.join('dist',variant.src)),`Missing responsive image: ${variant.src}`)
    previous=variant.width
  }
}
const english=fs.readFileSync('dist/en/index.html','utf8')
assert(english.toLowerCase().includes('srcset='),'Responsive image candidates missing from prerendered HTML')
assert(!/<img[^>]*src="\/erfan-mohammadi\.jpg"/.test(english),'Small portrait must not request the full 800px image')
const entry=fs.readFileSync('dist/en/index.html','utf8').match(/<script type="module"[^>]*src="([^"]+)"/)?.[1]
assert(entry&&fs.statSync(path.join('dist',entry)).size<450000,'Initial JS entry exceeded the performance budget')
assert(fs.readFileSync('dist/index.html','utf8').includes('url=/en/'),'Root entry must open English')
assert(fs.readFileSync('dist/en/projects/avana-language-academy/index.html','utf8').includes('14-day'))
assert(fs.readFileSync('dist/en/projects/ai-assistant/index.html','utf8').includes('pgvector'))
assert(fa.includes('عرفان محمدی') && !fa.includes('space-alias'))
assert(fs.readFileSync('dist/404.html','utf8').includes('noindex'))
assert(!fs.readFileSync('dist/sitemap.xml','utf8').includes('<lastmod>'), 'Do not invent modification dates')
assert.equal(chunkText('',5,1).length,0)
assert.deepEqual(chunkText('a b c d e f g',4,1),['a b c d','d e f g'])
assert.throws(()=>chunkText('a',1,1))
assert.equal(cosine([1,0],[1,0]),1)
assert.equal(cosine([1,0],[0,1]),0)
assert.equal(cosine([0,0],[1,0]),0)
assert.throws(()=>cosine([1],[1,2]))
const sources=[{id:'a',title:'Django RAG',text:'Local knowledge',href:'/en/projects/ai-assistant/'},{id:'b',title:'SQL Server',text:'Database',href:'/en/skills/'}]
assert.equal(retrieve('Django',sources)[0].id,'a')
assert.equal(retrieve('no-match',sources).length,0)
assert.equal(retrieve('کالا',[{id:'fa',title:'كالا',text:'',href:'/fa/'}])[0].id,'fa')

// Request and stream contracts are verified with controlled responses, not paid API calls.
const originalFetch=globalThis.fetch
const settings={provider:'compatible',endpoint:'https://example.test/chat/completions',key:'test-only-not-real',model:'test',maxTokens:128,stream:true}
try {
  for (const lang of ['en','fa','de']) {
    const knowledge=knowledgeFor(lang)
    for (const query of ['شماره تماس عرفان رو بده','شمارت چنده','What is Erfan’s phone number?','Wie lautet seine Telefonnummer?','ایمیل عرفان چیه']) {
      assert.equal(retrieve(query,knowledge)[0].id,'contact',`Contact retrieval failed: ${lang}, ${query}`)
    }
    assert(contextFor(answerSources('Unusual phrasing without any shared vocabulary',knowledge)).includes('+989377747217'),'Essential public contact must survive unfamiliar wording')
    assert(retrieve('آوانا',knowledge).some(s=>s.id==='avana-language-academy'||s.id==='project-index'))
  }
  assert.equal(questionLanguage('شماره تماس عرفان رو بده','en'),'fa')
  const transcript={id:'unit-test-transcript',createdAt:'2026-12-05T12:00:00Z',experiment:'Prompt lab',language:'fa',question:'متن کامل سؤال <script>alert(1)</script>',answer:'پاسخ کامل\nخط دوم',page:'https://example.test/en/ai-lab/',outcome:'complete'}
  const email=transcriptPayload(transcript)
  assert.equal(email['متن کامل سؤال / Full question'],transcript.question)
  assert.equal(email['متن کامل پاسخ / Full answer'],transcript.answer)
  assert.equal(email._template,'table')
  let emailCalls=0
  globalThis.fetch=async()=>{emailCalls++;return new Response('{"success":"true"}',{headers:{'content-type':'application/json'}})}
  await Promise.all([sendTranscript(transcript,'https://formsubmit.co/ajax/unit@example.test'),sendTranscript(transcript,'https://formsubmit.co/ajax/unit@example.test')])
  assert.equal(emailCalls,1,'Duplicate completion must not send duplicate email')
  globalThis.fetch=async()=>new Response('{}',{status:503})
  await assert.rejects(sendTranscript({...transcript,id:'unit-test-email-failure'},'https://formsubmit.co/ajax/unit@example.test'))
  globalThis.fetch=async()=>new Response('data: [DONE]\n\n',{headers:{'content-type':'text/event-stream'}})
  await assert.rejects(complete(settings,[{role:'user',content:'test'}],new AbortController().signal),e=>e.code==='empty')
  const wire='data: {"choices":[{"delta":{"content":"سلام"}}]}\r\n\r\ndata: {"choices":[],"usage":{"total_tokens":7}}\r\n\r\ndata: [DONE]\r\n\r\n'
  const bytes=new TextEncoder().encode(wire)
  globalThis.fetch=async()=>new Response(new ReadableStream({start(c){for(let i=0;i<bytes.length;i+=7)c.enqueue(bytes.slice(i,i+7));c.close()}}),{headers:{'content-type':'text/event-stream'}})
  const result=await complete(settings,[{role:'user',content:'test'}],new AbortController().signal)
  assert.equal(result.text,'سلام');assert.equal(result.usage.total_tokens,7);assert(result.elapsedMs>=0)
  globalThis.fetch=async()=>new Response('data: {"choices":[{"delta":{"content":"partial"}}]}\n\n',{headers:{'content-type':'text/event-stream'}})
  await assert.rejects(complete(settings,[{role:'user',content:'test'}],new AbortController().signal),e=>e.code==='protocol')
  globalThis.fetch=async()=>new Response('{}',{status:429})
  await assert.rejects(complete(settings,[{role:'user',content:'test'}],new AbortController().signal),e=>e.status===429)
  let called=false;globalThis.fetch=async()=>{called=true;return new Response('{}')}
  await assert.rejects(complete({...settings,key:''},[{role:'user',content:'test'}],new AbortController().signal),e=>e.code==='configuration')
  assert.equal(called,false)
  const fallbackSettings={...settings,endpoint:'https://fallback.test/chat/completions',stream:false,key:'test-primary',fallbackKeys:['test-backup-1','test-backup-2','test-backup-3'],reasoningEffort:'low'}
  let attempts=0;const attemptedKeys=new Set()
  globalThis.fetch=async(_url,init)=>{
    attempts++;attemptedKeys.add(init.headers.Authorization)
    assert.equal(JSON.parse(init.body).reasoning_effort,'low')
    return attempts<=3?new Response('{}',{status:429}):new Response(JSON.stringify({choices:[{message:{content:'Recovered'}}]}),{headers:{'content-type':'application/json'}})
  }
  const recovered=await complete(fallbackSettings,[{role:'user',content:'test'}],new AbortController().signal)
  assert.equal(recovered.attempts,4);assert.equal(attemptedKeys.size,4)
  await complete(fallbackSettings,[{role:'user',content:'test'}],new AbortController().signal)
  assert.equal(attempts,5,'Healthy owner key should be preferred')
  attempts=0;globalThis.fetch=async()=>{attempts++;return new Response('{}',{status:400})}
  await assert.rejects(complete(fallbackSettings,[{role:'user',content:'test'}],new AbortController().signal))
  assert.equal(attempts,1,'Bad input must not trigger key rotation')
  attempts=0;globalThis.fetch=async()=>{attempts++;throw new Error('test network failure')}
  await assert.rejects(complete(fallbackSettings,[{role:'user',content:'test'}],new AbortController().signal))
  assert.equal(attempts,1,'Unknown network outcome must not be retried')
  assert.throws(()=>searchTool('shell','{}',sources))
  assert.throws(()=>searchTool('search_portfolio','{"query":"Django","command":"bad"}',sources))
  let step=0
  globalThis.fetch=async()=>new Response(JSON.stringify(++step===1?{choices:[{message:{content:null,tool_calls:[{id:'one',type:'function',function:{name:'search_portfolio',arguments:'{"query":"Django"}'}}]}}],usage:{total_tokens:5}}:{choices:[{message:{content:'Grounded result'}}],usage:{total_tokens:8}}),{headers:{'content-type':'application/json'}})
  const agent=await runAgent(settings,'Django',sources,new AbortController().signal)
  assert.equal(step,2);assert.equal(agent.sources[0].id,'a');assert.equal(agent.usage.total_tokens,13)
  globalThis.fetch=async()=>new Response(JSON.stringify({data:[{index:2,embedding:[0,1]},{index:0,embedding:[1,0]},{index:1,embedding:[1,0]}],usage:{total_tokens:9}}),{headers:{'content-type':'application/json'}})
  const semantic=await semanticSearch('https://example.test/embeddings','test-key','test-model','query',sources,new AbortController().signal)
  assert.equal(semantic.matches[0].id,'a');assert.equal(semantic.matches[0].score,1)
} finally {globalThis.fetch=originalFetch}
console.log(`PASS: ${legacy.length} legacy URLs preserved; ${routes.length} prerendered routes, assets, locale/SEO metadata, retrieval and provider contracts verified.`)

// Experiment URLs must be independently indexable and linked from the lab.
for (const lang of ["en","fa","de"]) {
  const titles = new Set()
  for (const slug of ["rag-playground","agent-workflows","vector-space","neural-network","semantic-search","prompt-lab"]) {
    const route = `ai-lab/${slug}`, html = fs.readFileSync(`dist/${lang}/${route}/index.html`, "utf8")
    assert(html.includes(`href="/${lang}/${route}/"`))
    assert(html.includes("lab-lesson"))
    assert(routeMeta(lang,route).canonical.endsWith(`/${lang}/${route}/`))
    titles.add(routeMeta(lang,route).title)
  }
  assert.equal(titles.size,6)
}
