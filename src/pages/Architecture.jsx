import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/project-catalog'
import { projectCopy } from '../data/project-summaries'
import { useLanguage } from '../i18n/LanguageContext'
import { useV2 } from '../i18n/useV2'
import Universe from '../scenes/Universe'
export default function Architecture() {
  const {lang,to}=useLanguage(), C=useV2(), [slug,setSlug]=useState(projects[0].slug)
  const [selectedIndex,setSelectedIndex]=useState(null), selectNode=useCallback(index=>setSelectedIndex(index),[])
  const project=projects.find(p=>p.slug===slug), copy=projectCopy(project,lang)
  return <section className="container lab-page"><p className="space-kicker">{C.local}</p><h1>{C.architecture}</h1><p className="lab-lead">{C.architectureNote}</p><div className="architecture-layout"><div><label className="field-label">{C.selected}<select value={slug} onChange={e=>{setSlug(e.target.value);setSelectedIndex(null)}}>{projects.map(p=><option key={p.slug} value={p.slug}>{projectCopy(p,lang).title}</option>)}</select></label><div className="architecture-map"><div className="architecture-center">{project.name||copy.title}</div><ul>{project.tech.map((tech,i)=><li key={tech}><button aria-pressed={i===selectedIndex} onClick={()=>setSelectedIndex(i)}>{tech}</button></li>)}</ul><output aria-live="polite">{project.tech[selectedIndex] || ''}</output></div><p>{copy.lead}</p><Link className="btn btn-ghost" to={to(`projects/${slug}`)}>{C.explore}</Link></div><div className="architecture-visual"><Universe variant="architecture" nodeCount={project.tech.length} selectedNode={selectedIndex ?? 0} onSelect={selectNode}/></div></div></section>
}
