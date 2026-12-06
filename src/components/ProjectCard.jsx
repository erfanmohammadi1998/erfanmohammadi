import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/LanguageContext'
import { projectCopy } from '../data/project-summaries'
import Icon from './Icon'
import { useV2 } from '../i18n/useV2'
import { responsiveImage } from './responsiveImage'

// The portfolio card, laid out like houshiva.ir/portfolio:
// cover, category, title, one-line summary, "view details" link.
export default function ProjectCard({ project, index = 0, imageSizes = '(max-width:680px) calc(100vw - 32px), (max-width:960px) calc((100vw - 80px) / 2), (max-width:1320px) calc((100vw - 128px) / 3), 400px' }) {
  const { lang, t, tx, to, num } = useLanguage()
  const C = useV2()
  const c = projectCopy(project, lang)
  const href = to(`projects/${project.slug}`)
  const imageCount = 1 + project.gallery.length

  return (
    <article className="pcard" data-spot style={{ '--i': index }}>
      <Link to={href} className="pcard-cover" tabIndex={-1} aria-hidden="true" data-cursor={t('projects.cursor')}>
        <img {...responsiveImage(project.cover,imageSizes)} alt={project.illustration ? `${project.visualLabel ? tx(project.visualLabel) : C.diagram}: ${c.title}` : c.title} loading="lazy" decoding="async" width="1440" height="900" />
        <span className="pcard-shine" />
        {imageCount > 1 && (
          <span className="pcard-count">
            <Icon name="images" size={14} /> {num(imageCount)}
          </span>
        )}
      </Link>
      <div className="pcard-body">
        {project.status && <span className="project-status">{C[project.status]}</span>}
        <span className="pcard-cat">{t(`projects.categories.${project.category}`)}</span>
        <h3 className="pcard-title">
          <Link to={href}>{c.title}</Link>
        </h3>
        <p className="pcard-lead">{c.lead}</p>
        <Link to={href} className="pcard-link">
          {t('projects.view')}
        </Link>
      </div>
    </article>
  )
}
