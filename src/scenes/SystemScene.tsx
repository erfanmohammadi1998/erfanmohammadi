import { useEffect, useRef, useState } from 'react'
export default function SystemScene({ variant = 'core', onSelect, nodeCount = 12, selectedNode = 0, paused = false }: { variant?: string; onSelect?: (n: number) => void; nodeCount?: number; selectedNode?: number; paused?: boolean }) {
  const host = useRef<HTMLDivElement>(null)
  const selected = useRef(selectedNode), callback = useRef(onSelect)
  selected.current = selectedNode; callback.current = onSelect
  const [ready, setReady] = useState(false)
  const [reduced, setReduced] = useState(true)
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(preference.matches)
    sync(); preference.addEventListener('change', sync)
    return () => preference.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    setReady(false)
    const el = host.current
    if (!el || reduced || paused) return
    let disposed = false, cleanup = () => {}
    const start = () => {
    import('./three-runtime').then(T => {
      if (disposed) return
      let renderer: InstanceType<typeof T.WebGLRenderer>
      try { renderer = new T.WebGLRenderer({ alpha: true, antialias: innerWidth > 700, powerPreference: 'low-power' }) } catch { return }
      const scene = new T.Scene(), camera = new T.PerspectiveCamera(42, 1, .1, 100)
      camera.position.set(0, 0, variant === 'core' ? 5.7 : 9)
      renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1 : 1.25))
      el.appendChild(renderer.domElement)
      const group = new T.Group(); scene.add(group)
      scene.add(new T.AmbientLight('#a1e2cf', 1.8))
      const light = new T.PointLight('#72e3c9', 26); light.position.set(3, 3, 4); scene.add(light)
      const violet = new T.PointLight('#c5ef7e', 18); violet.position.set(-3, -1, 2); scene.add(violet)
      const core = new T.Mesh(new T.IcosahedronGeometry(1.03, 2), new T.MeshStandardMaterial({ color: '#205b55', metalness: .45, roughness: .32, emissive: '#12342d', flatShading: true })); group.add(core)
      const glow = new T.Mesh(new T.IcosahedronGeometry(1.06, 2), new T.MeshBasicMaterial({ color: '#c5eccb', wireframe: true, transparent: true, opacity: .2 })); group.add(glow)
      const rings: InstanceType<typeof T.Mesh>[] = []
      for (let i = 0; i < 5; i++) {
        const ring = new T.Mesh(new T.TorusGeometry(1.8 + i * .38, .008, 4, 72), new T.MeshBasicMaterial({ color: i === 1 ? '#c8ec7d' : '#62d8c6', transparent: true, opacity: .32 }))
        ring.rotation.set(.7 + i * .7, .3 + i, .3 * i); group.add(ring); rings.push(ring)
        ring.visible = variant === 'core'
      }
      const count = innerWidth < 700 ? 100 : 250, positions = new Float32Array(count * 3)
      // Deterministic decorative points, never presented as model data.
      for (let i = 0; i < count; i++) { const a = i * 2.39996, z = (i / count - .5) * 10, radius = 3 + (i % 7) * .55; positions.set([Math.cos(a) * radius, Math.sin(a) * radius, z], i * 3) }
      const geometry = new T.BufferGeometry(); geometry.setAttribute('position', new T.BufferAttribute(positions, 3))
      const stars = new T.Points(geometry, new T.PointsMaterial({ size: .022, color: '#b3c9e6', transparent: true, opacity: .6 })); scene.add(stars)
      const nodes: InstanceType<typeof T.Mesh>[] = []
      const signals: { mesh: InstanceType<typeof T.Mesh>; end: InstanceType<typeof T.Vector3>; offset: number }[] = []
      {
        core.visible = variant === 'core' || variant === 'architecture'; glow.visible = core.visible
        const total = variant === 'core' || variant === 'vector' ? 4 : variant === 'neural' ? 12 : Math.max(0, nodeCount)
        const samples = [[.9,.2,.1],[.8,.3,.2],[.1,.9,.5],[.2,.7,.8]]
        for (let i = 0; i < total; i++) {
          const a = i * Math.PI * 2 / Math.max(1, total)
          const node = new T.Mesh(new T.SphereGeometry(.085, 14, 10), new T.MeshBasicMaterial({ color: ['#52d7c3', '#b5e46d', '#a8d1bd', '#65cba9'][(variant === 'neural' ? Math.floor(i / 4) : i) % 4], transparent: true }))
          node.position.set(Math.cos(a) * 2.1, Math.sin(a) * 1.5, Math.sin(a * 2) * .7)
          if (variant === 'vector') node.position.set(...samples[i].map(x => (x - .5) * 5) as [number, number, number])
          if (variant === 'neural') node.position.set((Math.floor(i / 4) - 1) * 2, (i % 4 - 1.5) * .8, 0)
          node.userData.index = i; nodes.push(node); group.add(node)
          if (variant === 'architecture' || variant === 'core') {
            const line = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(), node.position]), new T.LineBasicMaterial({ color: '#6f8eb9', transparent: true, opacity: .22 })); group.add(line)
            if (variant === 'core') {
              const signal = new T.Mesh(new T.SphereGeometry(.035, 8, 6), new T.MeshBasicMaterial({ color: '#d3ef91' }))
              group.add(signal); signals.push({mesh: signal, end: node.position, offset: i / total})
            }
          }
        }
        if (variant === 'neural') for (let layer = 0; layer < 2; layer++) for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) {
          group.add(new T.Line(new T.BufferGeometry().setFromPoints([nodes[layer * 4 + a].position, nodes[(layer + 1) * 4 + b].position]), new T.LineBasicMaterial({ color: '#6f8eb9', transparent: true, opacity: .2 })))
        }
      }
      let frame = 0, visible = true, px = 0, py = 0, last = 0, failed = false, scroll = 0, slowFrames = 0, lowQuality = false
      const render = (time = 0) => {
        frame = 0
        if (disposed || failed || !visible || document.hidden) return
        if (time - last >= (innerWidth < 700 || lowQuality ? 32 : 16)) {
          if(last && time-last>70)slowFrames++; else slowFrames=Math.max(0,slowFrames-1)
          if(slowFrames>15 && !lowQuality){lowQuality=true;renderer.setPixelRatio(1);geometry.setDrawRange(0,Math.floor(count*.65))}
          camera.position.x += (px*.18-camera.position.x)*.025
          camera.position.y += ((-py*.12+scroll*.2)-camera.position.y)*.025
          camera.position.z += ((variant==='core'?5.7+scroll*1.1:9)-camera.position.z)*.025
          camera.lookAt(0,0,0)
          group.rotation.y += ((px * .22 + (variant === 'core' ? Math.sin(time * .00008) * .15 : 0)) - group.rotation.y) * .025
          group.rotation.x += (py * .15 - group.rotation.x) * .025
          core.rotation.z = time * .00006
          glow.rotation.copy(core.rotation)
          if (variant === 'core') {
            core.scale.setScalar(1 + Math.sin(time * .0009) * .035)
            rings.forEach((ring,i)=>{ring.rotation.z = time * .00004 * (i % 2 ? -1 : 1) + i * .3; (ring.material as InstanceType<typeof T.MeshBasicMaterial>).opacity = i === selected.current ? .6 : .2})
            signals.forEach(signal=>signal.mesh.position.copy(signal.end).multiplyScalar((time * .00018 + signal.offset) % 1))
          }
          stars.rotation.z = time * .000007
          for (let i = 0; i < nodes.length; i++) {
            const active = variant === 'neural' ? Math.floor(i / 4) === Math.floor(selected.current / 4) : selected.current === i
            const scale = active ? 1.6 : 1
            nodes[i].scale.setScalar(scale)
            ;(nodes[i].material as InstanceType<typeof T.MeshBasicMaterial>).opacity = active ? 1 : .55
          }
          renderer.render(scene, camera)
          last = time
        }
        frame = requestAnimationFrame(render)
      }
      const resize = new ResizeObserver(() => { const { width, height } = el.getBoundingClientRect(); if (!width || !height) return; renderer.setSize(width, height); camera.aspect = width / height; camera.updateProjectionMatrix() }); resize.observe(el)
      const resume = () => { if (!frame && visible && !document.hidden && !failed && !disposed) frame = requestAnimationFrame(render) }
      const pause = () => { cancelAnimationFrame(frame); frame = 0 }
      const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) resume(); else pause() }); intersection.observe(el)
      const visibility = () => { if (document.hidden) pause(); else resume() }
      const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); px = ((e.clientX - r.left) / r.width - .5) * 2; py = ((e.clientY - r.top) / r.height - .5) * 2 }
      const leave = () => { px = 0; py = 0 }
      const syncScroll = () => { if(visible)scroll=Math.max(0,Math.min(1,-el.getBoundingClientRect().top/innerHeight)) }
      const click = (e: MouseEvent) => {
        const r = el.getBoundingClientRect(), ray = new T.Raycaster()
        ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), camera)
        const hit = ray.intersectObjects(nodes)[0]; if (hit) callback.current?.(hit.object.userData.index)
      }
      const lost = (e: Event) => { e.preventDefault(); setReady(false); failed = true; pause() }
      el.addEventListener('pointermove', move); el.addEventListener('pointerleave', leave); window.addEventListener('scroll', syncScroll, {passive:true}); el.addEventListener('click', click); renderer.domElement.addEventListener('webglcontextlost', lost)
      document.addEventListener('visibilitychange', visibility)
      setReady(true); render()
      cleanup = () => {
        cancelAnimationFrame(frame); resize.disconnect(); intersection.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); window.removeEventListener('scroll', syncScroll); el.removeEventListener('click', click); renderer.domElement.removeEventListener('webglcontextlost', lost)
        document.removeEventListener('visibilitychange', visibility)
        scene.traverse(o => { const mesh = o as InstanceType<typeof T.Mesh>; mesh.geometry?.dispose(); const m = mesh.material; if (Array.isArray(m)) m.forEach(x => x.dispose()); else m?.dispose() })
        renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove()
      }
    }).catch(() => { /* Keep the HTML/CSS fallback if WebGL or chunk loading fails. */ })
    }
    let idle = 0, timer = 0
    const entering = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || entry.intersectionRatio < (innerWidth < 700 ? .45 : .1)) return
      entering.disconnect()
      if ('requestIdleCallback' in window) idle = window.requestIdleCallback(start, { timeout:1200 })
      else timer = Number(setTimeout(start, 120))
    }, { threshold:innerWidth < 700 ? .45 : .1 })
    entering.observe(el)
    return () => { disposed = true; entering.disconnect(); if (idle) window.cancelIdleCallback(idle); clearTimeout(timer); cleanup() }
  }, [variant, nodeCount, reduced, paused])
  return <div className="universe" ref={host} data-ready={ready} aria-hidden="true"><div className="universe-fallback"><i /><i /><i /><span /></div></div>
}
