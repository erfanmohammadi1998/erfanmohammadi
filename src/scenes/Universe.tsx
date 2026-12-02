import { useEffect, useRef, useState } from 'react'
export default function Universe({ variant = 'core', onSelect, nodeCount = 12 }: { variant?: string; onSelect?: (n: number) => void; nodeCount?: number }) {
  const host = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const el = host.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let disposed = false, cleanup = () => {}
    import('three').then(T => {
      if (disposed) return
      let renderer: InstanceType<typeof T.WebGLRenderer>
      try { renderer = new T.WebGLRenderer({ alpha: true, antialias: innerWidth > 700, powerPreference: 'low-power' }) } catch { return }
      const scene = new T.Scene(), camera = new T.PerspectiveCamera(42, 1, .1, 100)
      camera.position.set(0, 0, 9)
      renderer.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 700 ? 1 : 1.5))
      el.appendChild(renderer.domElement)
      const group = new T.Group(); scene.add(group)
      const blue = new T.MeshBasicMaterial({ color: '#87b9ff', wireframe: true, transparent: true, opacity: .48 })
      const core = new T.Mesh(new T.IcosahedronGeometry(1.15, 2), blue); group.add(core)
      const glow = new T.Mesh(new T.IcosahedronGeometry(.78, 1), new T.MeshBasicMaterial({ color: '#a295f6', wireframe: true, transparent: true, opacity: .25 })); group.add(glow)
      for (let i = 0; i < 3; i++) {
        const ring = new T.Mesh(new T.TorusGeometry(1.8 + i * .38, .006, 4, 100), new T.MeshBasicMaterial({ color: i === 1 ? '#a7a0ed' : '#72c7e4', transparent: true, opacity: .32 }))
        ring.rotation.set(.7 + i * .7, .3 + i, .3 * i); group.add(ring)
      }
      const count = innerWidth < 700 ? 100 : 250, positions = new Float32Array(count * 3)
      // Deterministic decorative points, never presented as model data.
      for (let i = 0; i < count; i++) { const a = i * 2.39996, z = (i / count - .5) * 10, radius = 3 + (i % 7) * .55; positions.set([Math.cos(a) * radius, Math.sin(a) * radius, z], i * 3) }
      const geometry = new T.BufferGeometry(); geometry.setAttribute('position', new T.BufferAttribute(positions, 3))
      const stars = new T.Points(geometry, new T.PointsMaterial({ size: .022, color: '#b3c9e6', transparent: true, opacity: .6 })); scene.add(stars)
      const nodes: InstanceType<typeof T.Mesh>[] = []
      if (variant !== 'core') {
        core.visible = false; glow.visible = false
        const total = variant === 'vector' ? 4 : variant === 'neural' ? 12 : Math.max(0, nodeCount)
        const samples = [[.9,.2,.1],[.8,.3,.2],[.1,.9,.5],[.2,.7,.8]]
        for (let i = 0; i < total; i++) {
          const a = i * Math.PI * 2 / Math.max(1, total)
          const node = new T.Mesh(new T.SphereGeometry(.09, 12, 8), new T.MeshBasicMaterial({ color: i % 3 ? '#80bded' : '#b5a0f4' }))
          node.position.set(Math.cos(a) * 2.1, Math.sin(a) * 1.5, Math.sin(a * 2) * .7)
          if (variant === 'vector') node.position.set(...samples[i].map(x => (x - .5) * 5) as [number, number, number])
          if (variant === 'neural') node.position.set((Math.floor(i / 4) - 1) * 2, (i % 4 - 1.5) * .8, 0)
          node.userData.index = i; nodes.push(node); group.add(node)
          if (variant === 'architecture') {
            const line = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(), node.position]), new T.LineBasicMaterial({ color: '#6f8eb9', transparent: true, opacity: .22 })); group.add(line)
          }
        }
        if (variant === 'neural') for (let layer = 0; layer < 2; layer++) for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) {
          group.add(new T.Line(new T.BufferGeometry().setFromPoints([nodes[layer * 4 + a].position, nodes[(layer + 1) * 4 + b].position]), new T.LineBasicMaterial({ color: '#6f8eb9', transparent: true, opacity: .2 })))
        }
      }
      let frame = 0, visible = true, px = 0, py = 0
      const render = (time = 0) => {
        if (disposed) return
        if (visible && !document.hidden) {
          group.rotation.y += ((px * .22 + time * .000035) - group.rotation.y) * .025
          group.rotation.x += (py * .15 - group.rotation.x) * .025
          core.rotation.z = time * .00006
          stars.rotation.z = time * .000007
          renderer.render(scene, camera)
        }
        frame = requestAnimationFrame(render)
      }
      const resize = new ResizeObserver(() => { const { width, height } = el.getBoundingClientRect(); if (!width || !height) return; renderer.setSize(width, height); camera.aspect = width / height; camera.updateProjectionMatrix() }); resize.observe(el)
      const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting }); intersection.observe(el)
      const move = (e: PointerEvent) => { const r = el.getBoundingClientRect(); px = ((e.clientX - r.left) / r.width - .5) * 2; py = ((e.clientY - r.top) / r.height - .5) * 2 }
      const click = (e: MouseEvent) => {
        const r = el.getBoundingClientRect(), ray = new T.Raycaster()
        ray.setFromCamera(new T.Vector2((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1), camera)
        const hit = ray.intersectObjects(nodes)[0]; if (hit) onSelect?.(hit.object.userData.index)
      }
      const lost = (e: Event) => { e.preventDefault(); setReady(false); visible = false }
      el.addEventListener('pointermove', move); el.addEventListener('click', click); renderer.domElement.addEventListener('webglcontextlost', lost)
      setReady(true); render()
      cleanup = () => {
        cancelAnimationFrame(frame); resize.disconnect(); intersection.disconnect(); el.removeEventListener('pointermove', move); el.removeEventListener('click', click); renderer.domElement.removeEventListener('webglcontextlost', lost)
        scene.traverse(o => { const mesh = o as InstanceType<typeof T.Mesh>; mesh.geometry?.dispose(); const m = mesh.material; if (Array.isArray(m)) m.forEach(x => x.dispose()); else m?.dispose() })
        renderer.dispose(); renderer.domElement.remove()
      }
    }).catch(() => { /* Keep the HTML/CSS fallback if WebGL or chunk loading fails. */ })
    return () => { disposed = true; cleanup() }
  }, [variant, onSelect, nodeCount])
  return <div className="universe" ref={host} data-ready={ready} aria-hidden="true"><div className="universe-fallback"><i /><i /><i /><span /></div></div>
}
