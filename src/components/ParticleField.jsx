import { useEffect, useRef } from 'react'

/* Site-wide orbiting ember field — the hero's halo, scaled up to the page.
   Thousands of amber points sit on a tilted 3D disc and orbit its centre
   (inner rings faster, like a galaxy). Perspective projection gives depth:
   near embers are larger and brighter. Scrolling spins the disc and eases
   its tilt; the cursor leans it. One fixed 2D canvas behind the page;
   pauses when hidden, renders one still frame under reduced motion. */

const AMBER = '255,138,61'
const WARM = '255,214,170'

function makeSprite(rgb) {
  const s = 64
  const c = document.createElement('canvas')
  c.width = c.height = s
  const g = c.getContext('2d')
  const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
  grad.addColorStop(0, `rgba(${rgb},1)`)
  grad.addColorStop(0.2, `rgba(${rgb},0.8)`)
  grad.addColorStop(0.5, `rgba(${rgb},0.15)`)
  grad.addColorStop(1, `rgba(${rgb},0)`)
  g.fillStyle = grad
  g.fillRect(0, 0, s, s)
  return c
}

// The orbit only shows behind these sections; the hero keeps its own scene.
const ORBIT_SECTIONS = ['hackathons', 'capabilities', 'about']

export function ParticleField() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const sprites = [makeSprite(AMBER), makeSprite(WARM)]

    let w = 0
    let h = 0
    let points = []
    let raf = 0
    let running = true
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    let scroll = window.scrollY
    let smoothScroll = scroll
    let fade = 0 // 0 hidden → 1 fully shown

    // share of the viewport covered by an orbit section (0..1)
    const orbitCoverage = () => {
      let covered = 0
      for (const id of ORBIT_SECTIONS) {
        const el = document.getElementById(id)
        if (!el) continue
        const r = el.getBoundingClientRect()
        covered += Math.max(0, Math.min(r.bottom, h) - Math.max(r.top, 0))
      }
      return Math.min(1, covered / h)
    }

    const seed = () => {
      const small = w < 700
      const count = small ? 520 : 1100
      points = Array.from({ length: count }, () => {
        // two bands like the hero halo: a dense inner ring and a wide outer disc
        const inner = Math.random() < 0.38
        const r = inner ? 0.55 + Math.random() * 0.25 : 0.8 + Math.pow(Math.random(), 0.7) * 1.1
        return {
          r,
          a: Math.random() * Math.PI * 2,
          y: (Math.random() - 0.5) * (inner ? 0.05 : 0.16),
          speed: 0.00016 / Math.pow(r, 1.5), // inner orbits faster
          phase: Math.random() * Math.PI * 2,
          warm: Math.random() < 0.15,
        }
      })
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed()
    }

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h)
      const target = orbitCoverage() > 0.35 ? 1 : 0
      fade = reduce ? target : fade + (target - fade) * 0.06
      if (fade < 0.01) return
      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04
      smoothScroll += (scroll - smoothScroll) * 0.08

      const page = Math.max(1, document.documentElement.scrollHeight - h)
      const progress = smoothScroll / page // 0 → 1 down the page
      const spin = smoothScroll * 0.0009 // scrolling turns the disc
      const tilt = 1.12 - 0.25 * Math.sin(progress * Math.PI) + mouse.y * 0.08 // ~64° seen edge-on-ish
      const roll = -0.22 + mouse.x * 0.1
      const cosT = Math.cos(tilt)
      const sinT = Math.sin(tilt)
      const cosR = Math.cos(roll)
      const sinR = Math.sin(roll)
      const cx = w * 0.5
      const cy = h * 0.52
      const R = w > h ? w * 0.29 : w * 0.5 // whole ring on screen, like the hero halo
      const cam = 3.2
      const near = []

      ctx.globalCompositeOperation = 'lighter'
      for (const p of points) {
        if (!reduce) p.a += p.speed * 16
        const a = p.a + spin
        // point on the disc
        const x0 = Math.cos(a) * p.r
        const z0 = Math.sin(a) * p.r
        const y0 = p.y
        // tilt around X, then roll around Z
        const y1 = y0 * cosT - z0 * sinT
        const z1 = y0 * sinT + z0 * cosT
        const x2 = x0 * cosR - y1 * sinR
        const y2 = x0 * sinR + y1 * cosR
        const persp = cam / (cam - z1)
        const sx = cx + x2 * persp * R
        const sy = cy + y2 * persp * R
        if (sx < -20 || sx > w + 20 || sy < -20 || sy > h + 20) continue
        const depth = Math.min(1, Math.max(0, (z1 + 1.9) / 3.8)) // 0 far → 1 near
        const twinkle = reduce ? 1 : 0.72 + 0.28 * Math.sin(t * 0.0013 + p.phase)
        const size = (2.6 + 7 * depth * depth) * persp
        ctx.globalAlpha = Math.min(1, (0.28 + 0.72 * depth) * twinkle) * fade
        ctx.drawImage(sprites[p.warm ? 1 : 0], sx - size, sy - size, size * 2, size * 2)
        if (depth > 0.72 && near.length < 270) near.push(sx, sy)
      }

      // faint threads between neighbouring near embers
      ctx.globalCompositeOperation = 'source-over'
      ctx.strokeStyle = 'rgb(255,138,61)'
      ctx.lineWidth = 0.6
      const maxD = Math.min(120, w * 0.09)
      for (let i = 0; i < near.length; i += 2) {
        for (let j = i + 2; j < near.length; j += 2) {
          const d = Math.hypot(near[i] - near[j], near[i + 1] - near[j + 1])
          if (d < maxD) {
            ctx.globalAlpha = (1 - d / maxD) * 0.12 * fade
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
      if (reduce) {
        smoothScroll = scroll
        draw(0)
      }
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
