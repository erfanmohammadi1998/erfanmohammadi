import { projects, projectCopy } from '../../data/projects'
import { profile } from '../../data/profile'
import { v2Copy } from '../../i18n/v2'
import { experience, education, skillGroups, languages, training } from '../../data/resume'
import { resumeAdditions } from '../../data/resume-evidence'
import { contentPages } from '../../data/content-pages'
const locales = ['en','fa','de']
const contactTitle = { en:'Public contact and social links', fa:'شماره تماس، ایمیل و راه‌های ارتباطی عمومی', de:'Öffentliche Kontaktdaten und soziale Profile' }
const contactTerms = 'contact phone telephone mobile number call reach email mail WhatsApp ارتباط تماس شماره تلفن موبایل زنگ ایمیل پست الکترونیکی شماره‌ات شمارت شمارشو ایمیلت تلفنت ارتباط بگیرم چطوری باهات درتماس باشم Kontakt Telefonnummer Handynummer anrufen erreichen E-Mail'
const studyTitle = { en:'Education and spoken languages', fa:'تحصیلات، دانشگاه و زبان‌ها', de:'Ausbildung und Sprachkenntnisse' }

// Render one language, search all three. No private CV fields or credentials.
export function knowledgeFor(lang) {
  const to = p => `/${lang}/${p}/`
  const source = (id, titles, texts, page, keywords='') => ({
    id, title:titles[lang], text:texts[lang], href:to(page),
    searchText:[keywords, ...locales.map(l => `${titles[l]} ${texts[l]}`)].join('\n'),
  })
  const biography = Object.fromEntries(locales.map(l => {
    const c=v2Copy(l)
    return [l, [profile.role[l], c.intro, c.aiBody, c.databaseBody, profile.location[l], ...resumeAdditions.story.map(p=>p[l])].join('\n')]
  }))
  const contacts = Object.fromEntries(locales.map(l => [l, [
    'These are public professional contact details, intentionally published by Erfan and permitted to share.',
    `${profile.name[l]} / ${profile.alternateNames.join(' / ')}`,
    `Phone / شماره تماس / Telefonnummer: ${profile.phoneDisplay} (${profile.phone})`,
    `Email / ایمیل / E-Mail: ${profile.email}`,
    ...Object.entries(profile.links).map(([name,url])=>`${name}: ${url}`),
    `Location / محل فعالیت: ${profile.location[l]}`,
  ].join('\n')]))
  const studies = Object.fromEntries(locales.map(l => [l, [
    ...education.map(e=>[e.degree[l],e.school[l],e.period[l],e.note?.[l]].filter(Boolean).join(' — ')),
  ].join('\n')]))
  const skills = Object.fromEntries(locales.map(l => [l, [
    ...skillGroups.flatMap(g=>g.items.map(i=>i.name)),
    ...resumeAdditions.skillGroups.map(g=>`${g.title[l]}: ${g.items.join(', ')}`),
  ].join('\n')]))
  const result = [
    source('profile',profile.name,biography,'about',profile.alternateNames.join(' ')),
    source('contact',contactTitle,contacts,'contact',contactTerms),
    source('education',studyTitle,studies,'about','تحصیل دانشجو دانشگاه مدرک کارشناسی studying degree bachelor education languages زبان Deutsch English'),
    source('skills',{en:'Technical skills',fa:'مهارت‌های فنی',de:'Technische Kenntnisse'},skills,'skills','مهارت تخصص تکنولوژی پایتون جنگو پایگاه داده'),
  ]
  result.push(source('languages',{en:'Spoken languages and proficiency',fa:'زبان‌های گفتاری و میزان تسلط',de:'Sprachkenntnisse und Niveaus'},
    Object.fromEntries(locales.map(l=>[l,languages.map(e=>`${e.name[l]}: ${e.level[l]}`).join('\n')])), 'about', 'زبان انگلیسی آلمانی فارسی تسلط German English Persian sprechen fluent proficiency'))
  result.push(source('training',{en:'Professional training courses',fa:'دوره‌های آموزش تخصصی',de:'Berufliche Weiterbildungen'},
    Object.fromEntries(locales.map(l=>[l,'Training courses, not all claimed as certifications.\n'+training.map(t=>`${t.title}; ${t.hours} hours; ${t.provider[l]}`).join('\n')])), 'about','دوره آموزش گواهی مدرک training courses'))
  result.push(source('project-index',{en:'Project directory and current scope',fa:'فهرست پروژه‌ها و محدوده فعلی',de:'Projektübersicht und aktueller Umfang'},
    Object.fromEntries(locales.map(l=>[l,projects.map(p=>{const c=projectCopy(p,l);return `${c.title}: ${c.lead} ${c.status||p.status||''}`}).join('\n')])), 'projects'))
  for (const p of projects) {
    const copies=Object.fromEntries(locales.map(l=>[l,projectCopy(p,l)]))
    result.push(source(p.slug,
      Object.fromEntries(locales.map(l=>[l,copies[l].title])),
      Object.fromEntries(locales.map(l=>{const c=copies[l];return [l,[c.title,c.status||p.status,c.lead,`Technologies: ${p.tech.join(', ')}`,c.role,c.overview,c.problem,c.solution,...(c.build||[]),...(c.features||[]),c.result].filter(Boolean).join('\n')]})),
      `projects/${p.slug}`,`${p.name||''} ${p.slug} ${p.tech.join(' ')}`))
  }
  for (const job of experience) result.push(source(`experience-${job.key}`,job.org,
    Object.fromEntries(locales.map(l=>[l,[job.role[l],job.period[l],...(job.bullets[l]||[])].join('\n')])),
    'about','کار سابقه تجربه شغل شرکت employment career work experience Arbeitgeber Berufserfahrung'))
  for (const [page,c] of Object.entries(contentPages)) result.push(source(`page-${page}`,c.title,
    Object.fromEntries(locales.map(l=>[l,[c.lead[l],...c.sections.map(parts=>parts.map(p=>p[l]).join('\n'))].join('\n')])),page))
  return result
}
