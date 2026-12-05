import { avanaCopy } from './avana-current'
import { newProjectCopy } from './projects.v2-copy'
import fa from './projects.fa'
import en from './projects.en'
import de from './projects.de'
export { projects, categories, getProject, relatedProjects } from './project-catalog'
const copy = { fa, en, de }
export function projectCopy(project, lang) {
  if (project.slug === 'avana-language-academy') return avanaCopy[lang] || avanaCopy.en
  return newProjectCopy[lang]?.[project.slug] ?? copy[lang]?.[project.slug] ?? copy.en[project.slug] ?? copy.fa[project.slug]
}
