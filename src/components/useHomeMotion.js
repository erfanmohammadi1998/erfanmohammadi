import { useEffect, useRef } from 'react'

export function useHomeMotion() {
  const root=useRef(null)
  useEffect(()=>{
    const preference=matchMedia('(prefers-reduced-motion: reduce)')
    if (!root.current || preference.matches || typeof IntersectionObserver==='undefined') return
    const elements=root.current.querySelectorAll('[data-cinematic]')
    const observer=new IntersectionObserver(entries=>{
      for (const entry of entries) if(entry.isIntersecting) {
        entry.target.classList.add('is-revealed');observer.unobserve(entry.target)
      }
    },{threshold:.12,rootMargin:'0px 0px -30px 0px'})
    const positions=Array.from(elements).map(el=>[el,el.getBoundingClientRect().top>innerHeight])
    for (const [el,belowViewport] of positions) {
      if(belowViewport)el.classList.add('reveal-ready')
      else el.classList.add('is-revealed')
      observer.observe(el)
    }
    const reduce=()=>{
      if(preference.matches){observer.disconnect();elements.forEach(el=>el.classList.add('is-revealed'))}
    }
    preference.addEventListener('change',reduce)
    return ()=>{observer.disconnect();preference.removeEventListener('change',reduce)}
  },[])
  return root
}
