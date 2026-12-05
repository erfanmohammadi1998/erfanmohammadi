
// One Lenis instance for the whole app. Desktop only: touch devices keep
// their native scrolling, which already feels right.
let lenis = null, pending = false, frame = 0

export function startSmoothScroll() {
  if (lenis || pending) return lenis
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const fine = window.matchMedia('(pointer: fine)').matches
  if (reduce || !fine) return null

  pending = true
  const activate = () => {
  window.removeEventListener('wheel',activate)
  import('lenis').then(({default:Lenis}) => {
    pending = false
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    lenis = new Lenis({ duration:1.05, easing:t=>1-Math.pow(1-t,4), smoothWheel:true })
    if (document.documentElement.classList.contains('is-locked')) lenis.stop()
    function raf(time) {
      frame = 0
      if (!lenis || document.hidden) return
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    const visibility = () => {
      cancelAnimationFrame(frame); frame = 0
      if (!document.hidden && lenis) frame = requestAnimationFrame(raf)
    }
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const reduceMotion = () => {
      if (!preference.matches) return
      cancelAnimationFrame(frame); lenis?.destroy(); lenis = null
      document.removeEventListener('visibilitychange',visibility)
      preference.removeEventListener('change',reduceMotion)
    }
    preference.addEventListener('change',reduceMotion)
    document.addEventListener('visibilitychange',visibility)
    frame = requestAnimationFrame(raf)
  }).catch(() => { pending = false })
  }
  window.addEventListener('wheel',activate,{passive:true})
  return lenis
}

export function scrollToTop(immediate = true) {
  if (lenis) lenis.scrollTo(0, { immediate })
  else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' })
}

export function lockScroll(locked) {
  if (lenis) (locked ? lenis.stop() : lenis.start())
  document.documentElement.classList.toggle('is-locked', locked)
}
