import { useEffect, useRef } from 'react'

/* Site-wide 3D ember field: amber points in a perspective volume.
   Depth drives size, brightness and parallax (scroll + cursor), so near
   embers sweep past while far ones barely move. One 2D canvas, fixed
   behind the page; pauses when hidden, static under reduced motion. */

const AMBER = [255, 138, 61]
const WARM = [255, 214, 170]

function makeSprite(rgb) {
  const s = 64
  const c = document.createElement('canvas')
  c.width = c.height = s
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
  grad.addColorStop(0, `rgba(${rgb},1)`)
  grad.addColorStop(0.18, `rgba(${rgb},0.85)`)
  grad.addColorStop(0.45, `rgba(${rgb},0.18)`)
  grad.addColorStop(1, `rgba(${rgb},0)`)
  g.fillStyle = grad
  g.fillRect(0, 0, s, s)
  return c
}

export function ParticleField() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sprites = [makeSprite(AMBER.join(',')), makeSprite(WARM.join(','))]

    let w = 0
    let h = 0
    let dpr = 1
    let points = []
    let raf = 0
    let running = true
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    let scroll = window.scrollY
    let smoothScroll = scroll

    const seed = () => {
      const count = Math.round(Math.min(320, Math.max(110, (w * h) / 5200)))
      points = Array.from({ length: count }, () => ({
        x: Math.random() * 2 - 1,
        y: Math.random() * 2 - 1,
        z: 0.15 + Math.random() * 0.85, // 0.15 = near, 1 = far
        vx: (Math.random() - 0.5) * 0.00012,
        vy: -0.00004 - Math.random() * 0.00012, // embers rise
        phase: Math.random() * Math.PI * 2,
        warm: Math.random() < 0.18,
      }))
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    const wrap = (v) => ((((v + 1) % 2) + 2) % 2) - 1

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04
      smoothScroll += (scroll - smoothScroll) * 0.08
      const scrollN = smoothScroll / h // viewport heights scrolled
      const near = []

      ctx.globalCompositeOperation = 'lighter'
      for (const p of points) {
        if (!reduce) {
          p.x = wrap(p.x + p.vx)
          p.y = wrap(p.y + p.vy)
        }
        const depth = 1 / p.z // near points move more
        const px = wrap(p.x + mouse.x * 0.04 * depth)
        const py = wrap(p.y - scrollN * 0.22 * depth + mouse.y * 0.03 * depth)
        const sx = (px * 0.5 + 0.5) * w
        const sy = (py * 0.5 + 0.5) * h
        const twinkle = reduce ? 1 : 0.7 + 0.3 * Math.sin(t * 0.0012 + p.phase)
        const size = (2.2 + 7 * (1 - p.z)) * (0.85 + 0.15 * twinkle)
        const alpha = (0.18 + 0.62 * (1 - p.z)) * twinkle
        ctx.globalAlpha = alpha
        ctx.drawImage(sprites[p.warm ? 1 : 0], sx - size, sy - size, size * 2, size * 2)
        if (p.z < 0.45) near.push(sx, sy, p.z)
      }

      // faint constellation threads between close near-layer embers
      ctx.globalCompositeOperation = 'source-over'
      ctx.lineWidth = 0.6
      const maxD = Math.min(150, w * 0.12)
      for (let i = 0; i < near.length; i += 3) {
        for (let j = i + 3; j < near.length; j += 3) {
          const dx = near[i] - near[j]
          const dy = near[i + 1] - near[j + 1]
          const d = Math.hypot(dx, dy)
          if (d < maxD) {
            ctx.globalAlpha = (1 - d / maxD) * 0.14
            ctx.strokeStyle = 'rgb(255,138,61)'
            ctx.beginPath()
            ctx.moveTo(near[i], near[i + 1])
            ctx.lineTo(near[j], near[j + 1])
            ctx.stroke()
          }
        }
      }
      ctx.globalAlpha = 1
    }

    const loop = (t) => {
      if (!running) return
      draw(t)
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e) => {
      mouse.tx = (e.clientX / w) * 2 - 1
      mouse.ty = (e.clientY / h) * 2 - 1
    }
    const onScroll = () => {
      scroll = window.scrollY
      if (reduce) draw(0)
    }
    const onVis = () => {
      running = !document.hidden && !reduce
      cancelAnimationFrame(raf)
      if (running) raf = requestAnimationFrame(loop)
    }
    const onResize = () => {
      resize()
      if (reduce) draw(0)
    }

    resize()
    if (reduce) {
      running = false
      draw(0)
    } else {
      raf = requestAnimationFrame(loop)
      window.addEventListener('pointermove', onMove, { passive: true })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize)
    document.addEventListener('visibilitychange', onVis)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} className="particle-field" aria-hidden="true" />
}
