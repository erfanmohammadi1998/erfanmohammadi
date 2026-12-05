import { lazy } from 'react'
import Home from './pages/HomeV2'
import { contentPages } from './data/content-pages'
const loaders={
  AiLab:()=>import('./pages/EngineeringLab'), Architecture:()=>import('./pages/Architecture'),
  About:()=>import('./pages/About'), Projects:()=>import('./pages/Projects'),
  ProjectDetail:()=>import('./pages/ProjectDetail'), Skills:()=>import('./pages/Skills'),
  Resume:()=>import('./pages/Resume'), Contact:()=>import('./pages/Contact'),
  ContentPage:()=>import('./pages/ContentPage'), NotFound:()=>import('./pages/NotFound'),
}
const pending={}
const load=name=>pending[name] ||= loaders[name]()
export const clientPages={Home,...Object.fromEntries(Object.keys(loaders).map(name=>[name,lazy(()=>load(name))]))}

// Keep prerendered content on screen until the initial route is ready.
export async function preloadCurrentPage(pathname) {
  const [,lang,section,slug]=pathname.split('/')
  if (!section) return
  const name=section==='projects'?(slug?'ProjectDetail':'Projects'):
    ({'ai-lab':'AiLab',architecture:'Architecture',about:'About',skills:'Skills',resume:'Resume',contact:'Contact'})[section] || (contentPages[pathname.split('/').slice(2).filter(Boolean).join('/')]?'ContentPage':'NotFound')
  const module=await load(name)
  clientPages[name]=module.default
}
