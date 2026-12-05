import summaries from './project-summaries.json'
export function projectCopy(project, lang) {
  return summaries[lang]?.[project.slug] || summaries.en?.[project.slug] || { title:project.name || project.slug, lead:'', overview:'', keywords:[] }
}
