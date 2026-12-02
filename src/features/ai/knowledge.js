import { projects, projectCopy } from '../../data/projects'
import { profile } from '../../data/profile'
import { v2Copy } from '../../i18n/v2'
export function knowledgeFor(lang) {
  const C=v2Copy(lang), to=p=>`/${lang}/${p}/`
  return [{id:'profile',title:profile.name[lang],text:profile.role[lang]+' '+C.intro,href:to('about')},...projects.map(p=>{const c=projectCopy(p,lang);return {id:p.slug,title:c.title,text:[c.overview,c.problem,c.solution,...(c.build||[])].join('\n'),href:to(`projects/${p.slug}`)}})]
}
