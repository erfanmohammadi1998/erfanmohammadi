import { Link, useLocation } from 'react-router-dom'
import { supportedLangs } from '../i18n/translations'
import { useLanguage } from '../i18n/LanguageContext'

const labels = { fa: 'فا', en: 'EN', de: 'DE' }

export default function LanguageSwitcher() {
  const { lang } = useLanguage()
  const location = useLocation()
  const index = supportedLangs.indexOf(lang)

  function switchTo(next) {
    const segments = location.pathname.split('/')
    segments[1] = next
    return segments.join('/') + location.search + location.hash
  }

  return (
    <div className="lang" role="group" aria-label={{en:'Language',fa:'زبان',de:'Sprache'}[lang]} style={{ '--i': index }}>
      <span className="lang-pill" aria-hidden="true" />
      {supportedLangs.map((l) => (
        <Link
          key={l}
          to={switchTo(l)}
          hrefLang={l}
          lang={l}
          aria-label={{fa:'فارسی',en:'English',de:'Deutsch'}[l]}
          className={l === lang ? 'is-active' : ''}
          aria-current={l === lang ? 'page' : undefined}
        >
          {l==='fa' && lang!=='fa' ? 'FA' : labels[l]}
        </Link>
      ))}
    </div>
  )
}
