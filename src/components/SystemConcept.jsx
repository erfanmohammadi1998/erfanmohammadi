import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { experienceCopy } from '../i18n/experience'
import Universe from '../scenes/Universe'
import SystemBuilder, { builderMessages } from './SystemBuilder'
import Icon from './Icon'

export default function SystemConcept() {
  const { lang, to } = useLanguage(), E = experienceCopy(lang)
  const [selected, setSelected] = useState(1)
  const [mode,setMode] = useState('explore'), [paused,setPaused] = useState(false)
  const B = builderMessages[lang]
  const select = useCallback(index => setSelected(index), [])
  const stages = [
    { title:E.data, text:E.dataNote, href:to('skills'), tone:'data' },
    { title:E.retrieval, text:E.retrievalNote, href:to('ai-lab/rag-playground'), tone:'retrieval' },
    { title:E.model, text:E.modelNote, href:to('ai-engineering'), tone:'model' },
    { title:E.product, text:E.productNote, href:to('architecture'), tone:'software' },
  ]
  return <section className="system-concept" aria-label={E.sourceMap}>
    <div className="scene-controls"><button type="button" aria-pressed={mode==='explore'} onClick={()=>setMode('explore')}>{E.sourceMap}</button><button type="button" aria-pressed={mode==='build'} onClick={()=>setMode('build')}>{B.title}</button></div>
    {mode==='build'?<SystemBuilder/>:<>
    <div className="system-canvas" data-paused={paused}>
      <Universe selectedNode={selected} onSelect={select} paused={paused}/>
      <div className="scene-reticle" aria-hidden="true"><i/><i/><i/><i/></div>
      <div className="floating-modules">{stages.map((stage,index)=><button type="button" key={stage.tone} className={`floating-module module-${index}`} data-tone={stage.tone} aria-pressed={selected===index} onClick={()=>setSelected(index)}><span className="module-icon"><Icon name={['database','layers','spark','browser'][index]} size={17}/></span><span><small>{String(index+1).padStart(2,'0')}</small><strong>{stage.title}</strong></span></button>)}</div>
      <button className="motion-toggle" type="button" aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?B.play:B.pause}</button>
    </div>
    <div className="system-stages">{stages.map((stage,index) => <button key={stage.tone} type="button" data-tone={stage.tone} aria-pressed={selected === index} onClick={() => setSelected(index)}><span className="stage-dot"/>{stage.title}</button>)}</div>
    <div className="system-inspector" data-tone={stages[selected].tone} aria-live="polite"><div key={selected} className="inspector-copy"><strong>{stages[selected].title}</strong><p>{stages[selected].text}</p></div><Link to={stages[selected].href}>{E.seeHow}<span aria-hidden="true">↗</span></Link></div>
    </>}
  </section>
}
