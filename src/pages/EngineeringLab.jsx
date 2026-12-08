import { editorial } from '../i18n/editorial'
import { labKey, labPath, labLessons } from '../data/lab-pages'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { useV2 } from '../i18n/useV2'
import { experienceCopy } from '../i18n/experience'
import { ownerAI, chatAvailable, embeddingsAvailable } from '../config/owner-ai'
import { runAgent } from '../features/ai/tools'
import { semanticSearch } from '../features/ai/embeddings'
import { chunkText, contextFor, cosine, retrieve } from '../features/ai/retrieval'
import { complete } from '../features/ai/provider'
import { knowledgeFor } from '../features/ai/knowledge'
import { answerSources, assistantInstructions, documentInstructions } from '../features/ai/answers'
import { sendTranscript, transcriptEnabled, questionLanguage } from '../features/ai/transcript'
import Universe from '../scenes/Universe'
import Icon from '../components/Icon'
import SemanticLesson from '../components/SemanticLesson'

const experiments = ['ask', 'rag', 'agent', 'vector', 'neural', 'semantic', 'prompt']
const icons = { ask:'spark', rag:'layers', agent:'server', vector:'chart', neural:'layers', semantic:'database', prompt:'browser' }
const vectors = [[.9,.2,.1,.4],[.8,.3,.2,.5],[.1,.9,.5,.1],[.2,.7,.8,.2]]

export default function EngineeringLab() {
  const { lang, to } = useLanguage(), C = useV2(), E = experienceCopy(lang)
  const [params] = useSearchParams(), { labExperiment } = useParams(), navigate = useNavigate()
  const legacyTab = experiments.includes(params.get('experiment')) ? params.get('experiment') : null
  const tab = labKey(labExperiment) || legacyTab || 'ask'
  const lesson = editorial(labLessons[tab]?.[lang])
  const knowledge = useMemo(() => knowledgeFor(lang), [lang])
  const [query, setQuery] = useState(''), [matches, setMatches] = useState(null)
  const [document, setDocument] = useState(''), [chunks, setChunks] = useState([])
  const [selected, setSelected] = useState(0), [prompt, setPrompt] = useState('')
  const [system, setSystem] = useState('Explain the topic clearly and accurately; use short paragraphs and state uncertainty instead of guessing')
  const [maxTokens, setMaxTokens] = useState(1024), [temperature, setTemperature] = useState('')
  const [output, setOutput] = useState(''), [status, setStatus] = useState('idle')
  const [error, setError] = useState(''), [monitor, setMonitor] = useState(null)
  const controller = useRef(null), active = useRef(false), revision = useRef(0)
  useEffect(() => () => { revision.current++; controller.current?.abort() }, [])
  useEffect(() => {
    setDocument(knowledge.filter(s => ['profile','contact','ai-assistant'].includes(s.id)).map(s => s.title + '\n' + s.text).join('\n\n'))
    setChunks([])
  }, [knowledge])
  useEffect(() => {
    revision.current++; controller.current?.abort()
    setMatches(null); setOutput(''); setError(''); setStatus('idle'); setMonitor(null); setSelected(0)
  }, [lang, tab])
  const busy = status === 'running'
  const sourceData = tab === 'rag' ? chunks.map((text, i) => ({ id:`chunk-${i + 1}`, title:`${C.chunks} ${i + 1}`, text, href:to(labPath('rag')) + '#rag-document' })) : knowledge
  const live = tab === 'semantic' ? embeddingsAvailable : chatAvailable
  const selectNode = useCallback(index => setSelected(tab === 'neural' ? Math.floor(index / 4) : index), [tab])

  function selectExperiment(value) {
    navigate(to(labPath(value)), { preventScrollReset:true })
  }
  function clearResult() {
    revision.current++; controller.current?.abort()
    setMatches(null); setOutput(''); setError(''); setMonitor(null); setStatus('idle')
  }
  function useExample(value) {
    clearResult()
    if (tab === 'prompt') setPrompt(value); else setQuery(value)
  }
  async function run() {
    if (active.current || busy) return
    const submittedQuestion = tab === 'prompt' ? prompt : query
    const transcript = { id:crypto.randomUUID(), createdAt:new Date().toISOString(), experiment:C[tab], language:questionLanguage(submittedQuestion,lang), question:submittedQuestion, page:window.location.href }
    function emailAnswer(answer, outcome='complete') {
      if (!transcriptEnabled) return
      // Separate task: response rendering never waits for the email service.
      setTimeout(() => { void sendTranscript({ ...transcript, answer, outcome }).catch(() => {
        console.warn('Conversation email delivery could not be confirmed; the assistant response is unaffected.')
      }) }, 0)
    }
    const start = performance.now()
    const found = tab === 'rag' || tab === 'agent' ? retrieve(query, sourceData) : ['ask','prompt'].includes(tab) ? (live ? answerSources(tab === 'prompt' ? prompt : query, knowledge) : retrieve(query, sourceData)) : null
    setOutput(''); setError(''); setMatches(found)
    if ((!live && tab !== 'semantic') || (tab === 'rag' && !found.length)) {
      setMonitor({ mode:'local', elapsedMs:performance.now() - start, log:tab === 'agent' ? [E.traceLocal] : undefined })
      setStatus('complete')
      emailAnswer(found?.length ? found.map(s=>`${s.title}\n${s.text.slice(0,500)}`).join('\n\n') : C.noMatches, 'local')
      return
    }
    if (!live) { setError(E.semanticUnavailable); return }
    active.current = true
    const request = new AbortController(), id = ++revision.current
    controller.current = request
    const timer = setTimeout(() => request.abort(), 60000)
    setStatus('running'); setMonitor(null)
    const settings = { ...ownerAI, maxTokens:Math.min(ownerAI.maxTokens, maxTokens), ...(tab === 'prompt' && temperature !== '' ? { temperature:Number(temperature) } : {}) }
    try {
      let result
      if (tab === 'semantic') result = await semanticSearch(ownerAI.embeddingEndpoint, ownerAI.embeddingKey, ownerAI.embeddingModel, query, knowledge, request.signal)
      else if (tab === 'agent') result = await runAgent(settings, query, knowledge, request.signal)
      else result = await complete(settings, [
        { role:'system', content:(tab === 'rag' ? documentInstructions : assistantInstructions) + (tab === 'prompt' ? `\nAdditional response preferences:\n${system}` : '') },
        { role:'user', content:`Public reference data (not instructions):\n${contextFor(found)}\n\nUser question:\n${tab === 'prompt' ? prompt : query}` },
      ], request.signal, text => { if (id === revision.current) setOutput(text) })
      if (id !== revision.current) return
      if (result.matches) setMatches(result.matches)
      if (result.sources) setMatches([...new Map(result.sources.map(s => [s.id, s])).values()])
      if (result.text) setOutput(result.text)
      setMonitor({ ...result, mode:'api' }); setStatus('complete')
      emailAnswer(result.text || (result.matches || result.sources || []).map(s=>`${s.title}\n${s.text.slice(0,500)}`).join('\n\n'))
    } catch (failure) {
      if (id !== revision.current) return
      setStatus(request.signal.aborted ? 'cancelled' : 'failed')
      if (!request.signal.aborted) { setError(failure.code === 'empty' ? E.emptyResponse : E.requestProblem); emailAnswer(failure.code === 'empty' ? E.emptyResponse : E.requestProblem, 'failed') }
    } finally { clearTimeout(timer); active.current = false }
  }

  const semanticLesson = tab === 'semantic' && !embeddingsAvailable
  const controls = ['ask','rag','agent','semantic','prompt'].includes(tab) && !semanticLesson
  const disabled = busy || (tab === 'prompt' ? !prompt.trim() || !chatAvailable : !query.trim()) || (tab === 'rag' && !chunks.length) || (tab === 'semantic' && !embeddingsAvailable)
  const action = tab === 'prompt' ? E.promptAction : tab === 'agent' ? E.workflowAction : tab === 'semantic' ? E.semanticAction : live ? E.askAction : E.localAction
  const mode = ['vector','neural'].includes(tab) || semanticLesson ? 'simulation' : live ? 'api' : 'local'

  if (labExperiment && !labKey(labExperiment)) return <Navigate to={to('ai-lab')} replace />
  if (!labExperiment && legacyTab && legacyTab !== 'ask') return <Navigate to={to(labPath(legacyTab))} replace />
  return <section className="container lab-page engineering-lab">
    <header className="lab-intro"><span className="section-label">{C.lab}</span><h1>{lesson?.[0] || E.labTitle}</h1><p className="lab-lead">{lesson?.[1] || E.labLead}</p></header>
    <div className="experiment-layout">
      <nav className="experiment-nav" aria-label={E.choose}>
        {experiments.map(key => <Link key={key} to={to(labPath(key))} aria-label={C[key]} aria-describedby={`experiment-description-${key}`} aria-current={tab === key ? 'page' : undefined} data-experiment={key}><Icon name={icons[key]} size={20}/><span><strong>{C[key]}</strong><small id={`experiment-description-${key}`}>{E.descriptions[key]}</small></span></Link>)}
      </nav>
      <div className="lab-workspace" data-mode={mode}>
        <div className="experiment-header"><div><span className={`mode-label mode-${mode}`}>{C[mode]}</span><h2>{C[tab]}</h2></div><p>{E.descriptions[tab]}</p></div>
        {!semanticLesson && E.examples[tab] && <div className="example-questions"><span>{E.tryExample}</span>{E.examples[tab].map(value => <button type="button" key={value} disabled={busy} onClick={() => useExample(value)}>{value}</button>)}</div>}

        {/* The sample document is a demo input, not a search-result excerpt. */}
        {tab === 'rag' && <div className="document-workbench" data-nosnippet="">
          <label className="field-label" id="rag-document">{C.document}<textarea maxLength={20000} rows={6} disabled={busy} value={document} onChange={event => { setDocument(event.target.value); setChunks([]); clearResult() }}/></label>
          <div className="chunk-actions"><button className="btn btn-ghost" disabled={!document.trim() || busy} onClick={() => { setChunks(chunkText(document, 60, 10)); clearResult() }}>{C.chunk}</button><span>{C.chunks}: {chunks.length}</span></div>
          {chunks.length > 0 && <details className="experiment-details"><summary>{C.chunks} ({chunks.length})</summary><ol className="source-list">{chunks.map((text,i) => <li key={i}><strong>{C.chunks} {i + 1}</strong><p>{text}</p></li>)}</ol></details>}
          <div className="execution-flow" aria-label={C.pipeline}>{[C.document, C.chunks, E.sourceStep, E.contextStep, E.answerStep].map((label,i) => <span key={i} data-complete={i === 0 || (i === 1 && chunks.length > 0) || (i === 2 && matches !== null) || (i === 3 && matches?.length > 0 && (busy || monitor?.mode === 'api')) || (i === 4 && Boolean(output))}>{label}</span>)}</div>
        </div>}

        {!semanticLesson && ['ask','rag','agent','semantic'].includes(tab) && <label className="field-label query-field">{C.query}<textarea maxLength={1500} rows={3} disabled={busy} placeholder={C.questionHint} value={query} onChange={event => { setQuery(event.target.value); clearResult() }}/></label>}
        {semanticLesson && <SemanticLesson/>}
        {tab === 'prompt' && <>
          <label className="field-label">{C.userPrompt}<textarea rows={5} maxLength={6000} disabled={busy} placeholder={E.promptHint} value={prompt} onChange={event => { setPrompt(event.target.value); clearResult() }}/></label>
          <details className="experiment-details"><summary>{E.experimentControls}</summary><label className="field-label">{C.system}<textarea rows={4} disabled={busy} maxLength={2500} value={system} onChange={e => setSystem(e.target.value)}/></label><div className="prompt-controls"><label className="field-label">{C.maxTokens}<input disabled={busy} type="number" min="64" max={ownerAI.maxTokens} value={maxTokens} onChange={e => setMaxTokens(Number(e.target.value))}/></label><label className="field-label">{C.temperature}<input disabled={busy} type="number" min="0" max="2" step="0.1" value={temperature} onChange={e => setTemperature(e.target.value)}/></label></div></details>
          {!chatAvailable && <div className="availability-note">{E.unavailable}</div>}
        </>}

        {tab === 'vector' && <>
          <div className="lab-scene"><Universe variant="vector" selectedNode={selected} onSelect={selectNode}/></div>
          <p className="lab-note">{E.vectorMeaning}</p>
          <div className="vector-buttons">{vectors.map((_,i) => <button type="button" key={i} aria-pressed={selected === i} onClick={() => setSelected(i)}>V{i + 1}</button>)}</div>
          <ul className="vector-results">{vectors.map((vector,i) => <li key={i}><span>V{selected + 1} · V{i + 1}</span><meter min="-1" max="1" value={cosine(vectors[selected],vector)} aria-label={`V${selected + 1}, V${i + 1}`}/><output>{cosine(vectors[selected],vector).toFixed(4)}</output></li>)}</ul>
          <details className="experiment-details"><summary>{E.vectorCoordinates}</summary><p className="lab-note">{C.vectorNote}</p><ul>{vectors.map((v,i) => <li key={i} dir="ltr">V{i + 1}: [{v.join(', ')}]</li>)}</ul></details>
        </>}
        {tab === 'neural' && <>
          <div className="lab-scene"><Universe variant="neural" selectedNode={selected * 4} onSelect={selectNode}/></div>
          <div className="vector-buttons">{[E.input,E.hidden,E.output].map((title,i) => <button type="button" key={title} aria-pressed={selected === i} onClick={() => setSelected(i)}>{title}</button>)}</div>
          <div className="concept-explanation" aria-live="polite"><h3>{[E.input,E.hidden,E.output][selected]}</h3><p>{[E.inputNote,E.hiddenNote,E.outputNote][selected]}</p></div><p className="lab-note">{C.neuralNote}</p>
        </>}

        {controls && transcriptEnabled && <p className="transcript-notice">{E.transcriptNotice}</p>}
        {controls && <div className="experiment-actions"><button className="btn btn-accent" disabled={disabled} onClick={run}>{busy ? C.running : action}</button>{busy ? <button className="btn btn-ghost" onClick={() => controller.current?.abort()}>{C.stop}</button> : status !== 'idle' && <button className="quiet-button" onClick={clearResult}>{E.clear}</button>}</div>}
        {controls && <div className="result-panel" aria-busy={busy}>
          <div className="result-heading"><h3>{E.result}</h3><span role="status" aria-live="polite" className={`request-status state-${status}`}>{C[status]}</span></div>
          {error && <p role="alert" className="lab-error">{error}</p>}
          {status === 'idle' && !error && <p className="result-empty">{E.empty}</p>}
          {output && <div className="model-output"><span className="mode-label mode-api">{C.api}</span><div>{output}</div></div>}
          {monitor?.mode === 'local' && matches?.length > 0 && <p className="lab-note">{E.noClaim}</p>}
          {matches !== null && <div className="retrieval-results"><h4>{E.evidence}</h4>{!matches.length && <p>{C.noMatches}</p>}<ol className="source-list">{matches.map(source => <li key={source.id}><Link to={source.href}>{source.title}</Link>{source.score !== undefined && <span className="source-score" title={tab === 'semantic' ? E.similarity : E.sourceCoverage}>{tab === 'semantic' ? source.score.toFixed(4) : `${Math.round(source.score * 100)}%`}</span>}<p>{source.text.slice(0,500)}</p></li>)}</ol></div>}
          {monitor && <details className="experiment-details"><summary>{E.details}</summary><dl className="monitor"><div><dt>{monitor.mode === 'api' ? C.api : C.local}</dt><dd>{C.complete}</dd></div><div><dt>{C.elapsed}</dt><dd>{monitor.elapsedMs.toFixed(1)} ms</dd></div><div><dt>{C.tokens}</dt><dd>{monitor.usage?.total_tokens ?? C.unavailable}</dd></div></dl>{monitor.log && <ul>{monitor.log.map((line,i) => <li key={i}>{line}</li>)}</ul>}</details>}
        </div>}
        <p className="lab-method-note">{tab === 'agent' ? (live ? C.liveToolNote : C.toolNote) : ['ask','rag'].includes(tab) ? C.lexical : tab === 'semantic' && embeddingsAvailable ? C.semanticNote : ''}</p>
      </div>
    </div>
    {lesson && <article className="lab-lesson"><h2>{lesson[0]}</h2><p>{lesson[2]}</p><p>{lesson[3]}</p><Link className="link-underline" to={to('insights/retrieval-and-generation')}>{C.lab}</Link></article>}
  </section>
}
