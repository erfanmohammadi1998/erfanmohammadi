import { avanaCopy } from './avana-current'
import { editorial } from '../i18n/editorial'
import { additionCopy } from './portfolio-additions'
import { newProjectCopy } from './projects.v2-copy'
import fa from './projects.fa'
import en from './projects.en'
import de from './projects.de'
export { projects, categories, getProject, relatedProjects } from './project-catalog'
const copy = { fa, en, de }
export function projectCopy(project, lang) {
  const addition = additionCopy(project.slug,lang)
  if (addition) return editorial(addition)
  if (project.slug === 'avana-language-academy') return editorial(avanaCopy[lang] || avanaCopy.en)
  return editorial(newProjectCopy[lang]?.[project.slug] ?? copy[lang]?.[project.slug] ?? copy.en[project.slug] ?? copy.fa[project.slug])
}
