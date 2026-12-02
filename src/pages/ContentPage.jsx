import { Link } from 'react-router-dom'
import { contentPages } from '../data/content-pages'
import { useLanguage } from '../i18n/LanguageContext'
import { useV2 } from '../i18n/useV2'
export default function ContentPage({page}) {
  const {tx,to}=useLanguage(), C=useV2(), content=contentPages[page]
  return <article className="container content-page"><p className="space-kicker">AI ENGINEERING / SOFTWARE</p><h1>{tx(content.title)}</h1><p className="content-lead">{tx(content.lead)}</p><div className="content-sections">{content.sections.map(([title,body],i)=><section key={i}><h2>{tx(title)}</h2><p>{tx(body)}</p></section>)}</div><nav className="content-related">{page==='ai-engineering'&&<Link className="btn btn-ghost" to={to('projects/ai-assistant')}>{C.explore}</Link>}<Link className="btn btn-accent" to={to(content.link)}>{content.link==='contact'?C.contact:content.link==='projects'?C.all:content.link.startsWith('insights')?C.read:C.enter}</Link><Link className="btn btn-ghost" to={to('projects')}>{C.all}</Link></nav></article>
}
