import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { useV2 } from '../i18n/useV2'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import Universe from '../scenes/Universe'
import ProjectCard from '../components/ProjectCard'
export default function HomeV2() {
  const { lang, tx, to } = useLanguage(), C = useV2()
  return <>
    <section className="space-hero"><div className="space-hero-grid container"><div className="space-copy">
      <p className="space-kicker">{C.eyebrow}</p><p className="space-name">{tx(profile.name)}</p><p className="space-role">{tx(profile.role)}</p>
      <h1>{C.headline}<br/><em>{C.headline2}</em></h1><p className="space-intro">{C.intro}</p>
      <div className="space-actions"><Link className="btn btn-accent" to={to('projects')}>{C.explore}</Link><Link className="btn btn-ghost" to={to('ai-lab')}>{C.enter}</Link></div>
      <a className="space-download" href={lang==='de'?profile.cv.de:profile.cv.en} download>{C.resume}</a>
      {lang==='fa'&&<p className="space-alias">عرفان محمدی، برنامه‌نویس و مهندس هوش مصنوعی؛ با نام «ششکل» هم شناخته می‌شوم.</p>}
    </div><div className="space-visual"><Universe/><span className="space-orbit-label">LLM · DATA · SOFTWARE</span><p>{C.core}</p></div></div>
      <div className="container space-foot"><span>AI ENGINEERING / SOFTWARE / SYSTEMS</span><span>TEHRAN · IRAN</span></div>
    </section>
    <section className="container space-statement"><p className="space-kicker">{C.expertise}</p><h2>{C.principle}</h2><p>{C.principleBody}</p></section>
    <section className="container disciplines">{[[C.aiTitle,C.aiBody,['LLM','RAG','Ollama']],[C.backendTitle,C.backendBody,['Python','Django','REST APIs']],[C.databaseTitle,C.databaseBody,['SQL Server','PostgreSQL','T-SQL']]].map(([title,body,tags])=><article key={title}><span className="discipline-line"/><h2>{title}</h2><p>{body}</p><ul>{tags.map(tag=><li key={tag}>{tag}</li>)}</ul></article>)}</section>
    <section className="container section space-work"><div className="section-head is-row"><h2 className="section-title">{C.selected}</h2><Link className="link-underline" to={to('projects')}>{C.all}</Link></div><div className="pgrid">{projects.filter(p=>p.featured).slice(0,4).map((p,i)=><ProjectCard key={p.slug} project={p} index={i}/>)}</div></section>
    <section className="container lab-invitation"><div><p className="space-kicker">{C.lab}</p><h2>{C.principle}</h2><p>{C.labIntro}</p></div><Link className="btn btn-accent" to={to('ai-lab')}>{C.enter}</Link></section>
  </>
}
