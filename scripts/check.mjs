import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { allRoutes, routeMeta, chunkText, retrieve, cosine, complete, searchTool, runAgent, semanticSearch } from '../dist-ssr/entry-server.js'

const root=process.cwd(), routes=allRoutes(), legacy=JSON.parse(fs.readFileSync('docs/legacy-routes.json','utf8'))
const routeSet=new Set(routes.map(r=>`/${r.lang}/${r.path?r.path+'/':''}`))
for(const url of legacy) assert(routeSet.has(url), `Lost legacy route: ${url}`)
for(const {lang,path:p} of routes){
  const file=path.join(root,'dist',lang,p,'index.html'), html=fs.readFileSync(file,'utf8')
  assert(html.includes(`<html lang="${lang}" dir="${lang==='fa'?'rtl':'ltr'}"`), `Wrong language: ${file}`)
  assert(/<h1[\s>]/.test(html), `Missing prerendered heading: ${file}`)
  assert(!html.includes('???'), `Corrupt localized content: ${file}`)
  assert(html.includes('rel="canonical"'), `Missing canonical: ${file}`)
  for(const l of ['fa','en','de','x-default']) assert(html.includes(`hreflang="${l}"`), `Missing alternate: ${file}`)
  for(const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(match[1])
  for(const match of html.matchAll(/(?:src|href)="(\/(?:portfolio|og|cv|assets)\/[^"?#]+)"/g)) assert(fs.existsSync(path.join(root,'dist',decodeURIComponent(match[1]))), `Missing asset ${match[1]}`)
  if(routeMeta(lang,p).noindex) assert(html.includes('noindex'), `Unsafe staging index: ${file}`)
}
const fa=fs.readFileSync('dist/fa/index.html','utf8')
assert(fa.includes('ششکل') && fa.includes('عرفان محمدی'))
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
