import { projects, projectCopy } from './projects'
// Build-time only: homepage/navigation metadata never needs full case studies.
export const summaries = Object.fromEntries(['en','fa','de'].map(lang => [lang,
  Object.fromEntries(projects.map(project => {
    const c=projectCopy(project,lang)
    return [project.slug,{ title:c.title, lead:c.lead, overview:c.overview.slice(0,500), keywords:c.keywords || [] }]
  })),
]))
