import { contentPages } from './data/content-pages'
import { Suspense, useEffect, useRef } from 'react'
import { Routes, Route, Navigate, Outlet, useParams, useLocation } from 'react-router-dom'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext'
import { supportedLangs, defaultLang } from './i18n/translations'
import { startSmoothScroll, scrollToTop } from './smooth'
import { routeMeta, applyHead } from './seo'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Backdrop from './components/Backdrop'
import ScrollProgress from './components/ScrollProgress'

function LangGate({ NotFound }) {
  const { lang } = useParams()
  if (!supportedLangs.includes(lang)) {
    return <LanguageProvider><Layout invalidPage={<NotFound />} /></LanguageProvider>
  }
  return (
    <LanguageProvider>
      <Layout />
    </LanguageProvider>
  )
}

function Layout({ invalidPage }) {
  const { t } = useLanguage()
  return (
    <>
      <SyncDocument notFound={Boolean(invalidPage)} />
      <a className="skip-link" href="#main">{t('nav.skip')}</a>
      
      <Backdrop />
      
      <ScrollProgress />
      <Navbar />
      <PageTransition invalidPage={invalidPage} />
    </>
  )
}

function SyncDocument({ notFound=false }) {
  const { lang, dir } = useLanguage()
  const { pathname, hash } = useLocation()

  useEffect(() => {
    document.documentElement.dataset.appReady = 'true'
    document.documentElement.lang = lang
    document.documentElement.dir = dir
  }, [lang, dir])

  useEffect(() => {
    startSmoothScroll()
    // Card hover glow: one listener feeds the pointer position to whichever
    // [data-spot] element is under it.
    function onMove(e) {
      const el = e.target.closest?.('[data-spot]')
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [])

  useEffect(() => {
    applyHead(routeMeta(lang, notFound ? '__not-found__' : pathname.split('/').slice(2).join('/')))
  }, [pathname, lang, notFound])

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null
      if (target) target.scrollIntoView({ block: 'start' })
      else scrollToTop(true)
    })
    return () => cancelAnimationFrame(frame)
  }, [pathname, hash])

  return null
}

function PageTransition({ invalidPage }) {
  const { pathname } = useLocation()
  const initialPath=useRef(pathname)
  return (
    <>
      <div key={`curtain-${pathname}`} className="curtain" aria-hidden="true" />
      <main id="main" key={pathname} className={`page${pathname!==initialPath.current?' page-navigation':''}`}>
        <Suspense fallback={<div className="route-loading" role="status" aria-label="Loading"><i/><i/><i/></div>}>{invalidPage || <Outlet />}</Suspense>
      </main>
      <Footer />
    </>
  )
}

export default function App({ pages }) {
  const { Home, AiLab, Architecture, About, Projects, ProjectDetail, Skills, Resume, Contact, ContentPage, NotFound } = pages
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en/" replace />} />
      <Route path="/:lang" element={<LangGate NotFound={NotFound} />}>
        <Route index element={<Home />} />
        {Object.keys(contentPages).map(page => <Route key={page} path={page} element={<ContentPage page={page} />} />)}
        <Route path="ai-lab" element={<AiLab />} />
        <Route path="ai-lab/:labExperiment" element={<AiLab />} />
        <Route path="architecture" element={<Architecture />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="skills" element={<Skills />} />
        <Route path="resume" element={<Resume />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
      <Route path="*" element={<Navigate to={`/${defaultLang}/`} replace />} />
    </Routes>
  )
}
