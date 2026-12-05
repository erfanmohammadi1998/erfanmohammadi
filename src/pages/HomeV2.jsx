import { useHomeMotion } from '../components/useHomeMotion'
import { responsiveImage } from '../components/responsiveImage'
import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { useV2 } from '../i18n/useV2'
import { profile } from '../data/profile'
import { projects } from '../data/project-catalog'
import SystemConcept from '../components/SystemConcept'
import ProjectCard from '../components/ProjectCard'
import { resumeAdditions } from '../data/resume-evidence'
export default function HomeV2() {
  const { lang, tx, to } = useLanguage(), C = useV2()
  const motionRoot=useHomeMotion()
  return <div ref={motionRoot} className="home-cinematic">
    <section className="space-hero"><div className="space-hero-grid container"><div className="space-copy">
      <p className="space-kicker">{C.eyebrow}</p><div className="personal-intro"><Link to={to('about')} tabIndex={-1} aria-hidden="true"><img {...responsiveImage(profile.photo,'60px')} width="60" height="60" alt=""/></Link><div><p className="space-name">{tx(profile.name)}</p><p className="space-role">{tx(profile.role)}</p></div></div>
      <h1><span>{C.headline}</span><em>{C.headline2}</em></h1><p className="space-intro">{C.intro}</p>
      <div className="space-actions"><Link className="btn btn-accent" to={to('projects')}>{C.explore}</Link><Link className="btn btn-ghost" to={to('ai-lab')}>{C.enter}</Link></div>
      <a className="space-download" href={lang==='de'?profile.cv.de:profile.cv.en} download>{C.resume}</a>
      {lang==='fa'&&<p className="space-alias">عرفان محمدی، برنامه‌نویس و مهندس هوش مصنوعی؛ با نام «ششکل» هم شناخته می‌شوم.</p>}
    </div><div className="space-visual"><SystemConcept/></div></div>
      <div className="container space-foot"><span>AI ENGINEERING / SOFTWARE / SYSTEMS</span><span>TEHRAN · IRAN</span></div>
    </section>
    <section data-cinematic className="container space-statement"><p className="space-kicker">{C.expertise}</p><h2>{C.principle}</h2><p>{C.principleBody}</p></section>
    <section className="container disciplines">{[[C.aiTitle,C.aiBody,['LLM','RAG','Ollama'],'model','ai-engineering'],[C.backendTitle,C.backendBody,['Python','Django','REST APIs'],'software','services'],[C.databaseTitle,C.databaseBody,['SQL Server','PostgreSQL','T-SQL'],'data','skills']].map(([title,body,tags,tone,href])=><article data-cinematic key={title} data-tone={tone}><span className="discipline-line"/><h2><Link to={to(href)}>{title}</Link></h2><p>{body}</p><ul>{tags.map(tag=><li key={tag}>{tag}</li>)}</ul></article>)}</section>
    <section data-cinematic className="container work-proof"><div><span className="section-label">Alvan · {tx(profile.location)}</span><h2>{tx(resumeAdditions.role)}</h2><p>{tx(resumeAdditions.story[0])}</p><Link className="link-underline" to={to('about')+'#experience'}>{tx(resumeAdditions.experienceLink)}</Link></div><div><h3>{tx(resumeAdditions.modulesTitle)}</h3><ul>{resumeAdditions.modules.map(item=><li key={item.en}>{tx(item)}</li>)}</ul></div></section>
    <section data-cinematic className="container section space-work"><div className="section-head is-row"><h2 className="section-title">{C.selected}</h2><Link className="link-underline" to={to('projects')}>{C.all}</Link></div><div className="pgrid">{projects.filter(p=>p.featured).slice(0,4).map((p,i)=><ProjectCard key={p.slug} project={p} index={i} imageSizes="(max-width:680px) calc(100vw - 32px), (max-width:1320px) calc((100vw - 104px) / 2), 608px"/>)}</div></section>
    <section data-cinematic className="container lab-invitation"><div><p className="space-kicker">{C.lab}</p><h2>{C.principle}</h2><p>{C.labIntro}</p></div><Link className="btn btn-accent" to={to('ai-lab')}>{C.enter}</Link></section>
  </div>
}
