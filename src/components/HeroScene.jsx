import { useEffect, useRef, useState } from 'react'

/*
 * Hero portrait in three.js.
 * The original photo (background cut out, pixels untouched) is mapped onto a
 * displaced mesh so it stays sharp while tilting in real 3D. Particles sampled
 * from the same photo fly in on load and hand off to the sharp mesh; on scroll
 * the mesh fades and the particles scatter again.
 * Falls back to the plain photo when WebGL is unavailable.
 */

const PORTRAIT_HEIGHT = 2.1

/* Shared relief so the particles land exactly on the mesh surface. */
function relief(px, py) {
  const hx = px / 0.42
  const hy = (py - 0.35) / 0.62
  const head = Math.max(0, 1 - hx * hx - hy * hy)
  const t = Math.min(1, Math.max(0, (-0.25 - py) / 0.2))
  const shoulders = Math.max(0, 1 - px * px) * t * t * (3 - 2 * t)
  return Math.pow(head, 0.7) * 0.42 + shoulders * 0.18
}

const POINT_VERT = /* glsl */ `
  attribute vec3 aTarget;
  attribute vec3 aScatter;
  attribute vec3 aColor;
  attribute float aSeed;
  uniform float uTime;
  uniform float uAssemble;
  uniform float uScatter;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;

  float easeOutCubic(float t) { return 1.0 - pow(1.0 - t, 3.0); }

  void main() {
    float local = clamp(uAssemble * 1.6 - aSeed * 0.6, 0.0, 1.0);
    vec3 pos = mix(aScatter, aTarget, easeOutCubic(local));
    pos = mix(pos, aScatter * 1.4, uScatter * (0.4 + aSeed * 0.6));
    pos.x += sin(uTime * 1.3 + aSeed * 61.0) * 0.004;
    pos.y += cos(uTime * 1.1 + aSeed * 37.0) * 0.004;

    vColor = aColor;
    vAlpha = 0.92 * uOpacity;

    vec4 mv = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * uPixelRatio / -mv.z;
  }
`

const POINT_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    gl_FragColor = vec4(vColor, vAlpha * smoothstep(0.5, 0.15, r));
  }
`

const PHOTO_VERT = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormalView;
  void main() {
    vUv = uv;
    vNormalView = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

/* Texture is uploaded premultiplied, so the cut-out edge has no white fringe.
   Colours are passed through raw: the photo's pixels are shown as-is. */
const PHOTO_FRAG = /* glsl */ `
  uniform sampler2D uMap;
  uniform float uOpacity;
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vNormalView;
  void main() {
    vec4 c = texture2D(uMap, vUv);
    float rim = pow(1.0 - clamp(abs(vNormalView.z), 0.0, 1.0), 2.5);
    float sweep = fract(uTime * 0.09) * 2.6 - 0.8;
    float sheen = smoothstep(0.12, 0.0, abs((vUv.x + vUv.y * 0.6) - sweep));
    c.rgb += vec3(1.0, 0.62, 0.32) * rim * 0.2 * c.a;
    c.rgb += vec3(1.0, 0.92, 0.82) * sheen * 0.05 * c.a;
    gl_FragColor = c * uOpacity;
  }
`

const HALO_VERT = /* glsl */ `
  attribute float aSeed;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float a = uTime * (0.08 + aSeed * 0.05);
    float cs = cos(a), sn = sin(a);
    p.xz = mat2(cs, -sn, sn, cs) * p.xz;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = (2.0 + aSeed * 3.0) * uPixelRatio / -mv.z * 3.0;
    vAlpha = 0.25 + 0.5 * aSeed;
  }
`

const HALO_FRAG = /* glsl */ `
  varying float vAlpha;
  void main() {
    float r = length(gl_PointCoord - 0.5);
    if (r > 0.5) discard;
    gl_FragColor = vec4(1.0, 0.66, 0.36, vAlpha * smoothstep(0.5, 0.0, r));
  }
`

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

/* Flood-fill the near-white studio background from the top and side edges
   (not the bottom, where the white shirt meets the frame). */
function backgroundMask(data, w, h) {
  const isBg = new Uint8Array(w * h)
  const nearWhite = (i) => data[i * 4] > 228 && data[i * 4 + 1] > 228 && data[i * 4 + 2] > 228
  const stack = []
  for (let x = 0; x < w; x++) stack.push(x)
  for (let y = 0; y < h; y++) stack.push(y * w, y * w + w - 1)
  while (stack.length) {
    const i = stack.pop()
    if (isBg[i] || !nearWhite(i)) continue
    isBg[i] = 1
    const x = i % w
    if (x > 0) stack.push(i - 1)
    if (x < w - 1) stack.push(i + 1)
    if (i >= w) stack.push(i - w)
    if (i < w * (h - 1)) stack.push(i + w)
  }
  return isBg
}

/* Full-resolution cut-out: original pixels, alpha from the mask, edge feathered. */
function buildCutout(img) {
  const w = img.naturalWidth
  const h = img.naturalHeight
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0)
  const image = ctx.getImageData(0, 0, w, h)
  const { data } = image
  const bg = backgroundMask(data, w, h)

  // separable 5-tap box blur on alpha only → ~2px soft edge
  const a = new Float32Array(w * h)
  for (let i = 0; i < a.length; i++) a[i] = bg[i] ? 0 : 1
  const tmp = new Float32Array(w * h)
  const R = 2
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let s = 0, n = 0
      for (let k = -R; k <= R; k++) { const xx = x + k; if (xx >= 0 && xx < w) { s += a[y * w + xx]; n++ } }
      tmp[y * w + x] = s / n
    }
  }
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let s = 0, n = 0
      for (let k = -R; k <= R; k++) { const yy = y + k; if (yy >= 0 && yy < h) { s += tmp[yy * w + x]; n++ } }
      data[(y * w + x) * 4 + 3] = Math.round((s / n) * 255)
    }
  }
  ctx.putImageData(image, 0, 0)
  return { canvas, mask: bg, w, h }
}

function buildParticles(img, cols) {
  const aspect = img.naturalHeight / img.naturalWidth
  const w = cols
  const h = Math.round(cols * aspect)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.drawImage(img, 0, 0, w, h)
  const { data } = ctx.getImageData(0, 0, w, h)
  const bg = backgroundMask(data, w, h)

  const target = []
  const scatter = []
  const color = []
  const seed = []
  const scale = PORTRAIT_HEIGHT / h

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x
      if (bg[i]) continue
      const r = data[i * 4] / 255
      const g = data[i * 4 + 1] / 255
      const b = data[i * 4 + 2] / 255
      const px = (x + 0.5 - w / 2) * scale
      const py = (h / 2 - y - 0.5) * scale
      target.push(px, py, relief(px, py) + 0.004)

      const th = Math.random() * Math.PI * 2
      const ph = Math.acos(2 * Math.random() - 1)
      const rad = 2.2 + Math.random() * 2.2
      scatter.push(rad * Math.sin(ph) * Math.cos(th), rad * Math.sin(ph) * Math.sin(th), rad * Math.cos(ph) - 1)

      // slight lift so dark suit/beard particles read on the dark canvas
      color.push(
        Math.min(1, Math.pow(r, 0.75) * 1.2 + 0.05),
        Math.min(1, Math.pow(g, 0.75) * 1.22 + 0.07),
        Math.min(1, Math.pow(b, 0.75) * 1.25 + 0.1),
      )
      seed.push(Math.random())
    }
  }
  return { target, scatter, color, seed }
}

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)))
  return t * t * (3 - 2 * t)
}

export function HeroScene({ src = '/profile-photo.jpeg', alt }) {
  const mountRef = useRef(null)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined
    let disposed = false
    let cleanup = () => {}

    const probe = document.createElement('canvas')
    if (!probe.getContext('webgl2') && !probe.getContext('webgl')) {
      setFailed(true)
      return undefined
    }

    ;(async () => {
      try {
        const [THREE, img] = await Promise.all([import('three'), loadImage(src)])
        if (disposed) return

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const small = window.innerWidth < 768

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
        const dpr = Math.min(window.devicePixelRatio || 1, 2)
        renderer.setPixelRatio(dpr)
        renderer.setClearColor(0x000000, 0)
        mount.appendChild(renderer.domElement)

        const scene = new THREE.Scene()
        const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50)
        camera.position.set(0, 0, 4.3)
        const group = new THREE.Group()
        scene.add(group)

        const time = { value: 0 }
        const disposables = []

        /* ── sharp photo mesh ─────────────────────────────── */
        const cut = buildCutout(img)
        const tex = new THREE.CanvasTexture(cut.canvas)
        tex.colorSpace = THREE.NoColorSpace // pass original pixel values through untouched
        tex.premultiplyAlpha = true
        tex.anisotropy = renderer.capabilities.getMaxAnisotropy()
        tex.minFilter = THREE.LinearMipmapLinearFilter
        tex.magFilter = THREE.LinearFilter
        tex.generateMipmaps = true

        const photoW = PORTRAIT_HEIGHT * (cut.w / cut.h)
        const photoGeo = new THREE.PlaneGeometry(photoW, PORTRAIT_HEIGHT, small ? 120 : 200, small ? 120 : 200)
        const pos = photoGeo.attributes.position
        for (let i = 0; i < pos.count; i++) pos.setZ(i, relief(pos.getX(i), pos.getY(i)))
        photoGeo.computeVertexNormals()

        const photoUniforms = { uMap: { value: tex }, uOpacity: { value: reduceMotion ? 1 : 0 }, uTime: time }
        const photoMat = new THREE.ShaderMaterial({
          vertexShader: PHOTO_VERT,
          fragmentShader: PHOTO_FRAG,
          uniforms: photoUniforms,
          transparent: true,
          premultipliedAlpha: true,
          depthWrite: false,
        })
        const photo = new THREE.Mesh(photoGeo, photoMat)
        group.add(photo)
        disposables.push(tex, photoGeo, photoMat)

        /* ── particles: intro + scroll only ──────────────── */
        const pts = buildParticles(img, small ? 95 : 120)
        const ptGeo = new THREE.BufferGeometry()
        ptGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts.target, 3))
        ptGeo.setAttribute('aTarget', new THREE.Float32BufferAttribute(pts.target, 3))
        ptGeo.setAttribute('aScatter', new THREE.Float32BufferAttribute(pts.scatter, 3))
        ptGeo.setAttribute('aColor', new THREE.Float32BufferAttribute(pts.color, 3))
        ptGeo.setAttribute('aSeed', new THREE.Float32BufferAttribute(pts.seed, 1))
        const ptUniforms = {
          uTime: time,
          uAssemble: { value: reduceMotion ? 1 : 0 },
          uScatter: { value: 0 },
          uSize: { value: small ? 20 : 16 },
          uPixelRatio: { value: dpr },
          uOpacity: { value: reduceMotion ? 0 : 1 },
        }
        const ptMat = new THREE.ShaderMaterial({
          vertexShader: POINT_VERT,
          fragmentShader: POINT_FRAG,
          uniforms: ptUniforms,
          transparent: true,
          depthWrite: false,
        })
        const points = new THREE.Points(ptGeo, ptMat)
        points.frustumCulled = false
        points.visible = !reduceMotion
        group.add(points)
        disposables.push(ptGeo, ptMat)

        /* ── orbiting halo ───────────────────────────────── */
        const haloCount = small ? 260 : 520
        const halo = new Float32Array(haloCount * 3)
        const haloSeed = new Float32Array(haloCount)
        for (let i = 0; i < haloCount; i++) {
          const a = Math.random() * Math.PI * 2
          const r = 1.25 + Math.random() * 0.55
          halo[i * 3] = Math.cos(a) * r
          halo[i * 3 + 1] = (Math.random() - 0.5) * 0.18 - 0.15
          halo[i * 3 + 2] = Math.sin(a) * r
          haloSeed[i] = Math.random()
        }
        const haloGeo = new THREE.BufferGeometry()
        haloGeo.setAttribute('position', new THREE.BufferAttribute(halo, 3))
        haloGeo.setAttribute('aSeed', new THREE.BufferAttribute(haloSeed, 1))
        const haloMat = new THREE.ShaderMaterial({
          vertexShader: HALO_VERT,
          fragmentShader: HALO_FRAG,
          uniforms: { uTime: time, uPixelRatio: { value: dpr } },
          transparent: true,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
        const haloPoints = new THREE.Points(haloGeo, haloMat)
        haloPoints.rotation.x = 0.28
        haloPoints.frustumCulled = false
        group.add(haloPoints)
        disposables.push(haloGeo, haloMat)

        const resize = () => {
          const { clientWidth: w, clientHeight: h } = mount
          if (!w || !h) return
          renderer.setSize(w, h, false)
          camera.aspect = w / h
          camera.updateProjectionMatrix()
          if (reduceMotion) renderer.render(scene, camera)
        }
        resize()
        const ro = new ResizeObserver(resize)
        ro.observe(mount)

        const pointer = { x: 0, y: 0, inside: false }
        const onMove = (e) => {
          const rect = mount.getBoundingClientRect()
          pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
          pointer.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
          pointer.inside = Math.abs(pointer.x) < 1.15 && Math.abs(pointer.y) < 1.15
        }
        const onLeave = () => { pointer.inside = false }
        window.addEventListener('pointermove', onMove, { passive: true })
        document.addEventListener('pointerleave', onLeave)

        let visible = true
        const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting }, { threshold: 0 })
        io.observe(mount)

        const clock = new THREE.Clock()
        let raf = 0
        let rotX = 0
        let rotY = 0
        const introStart = performance.now()

        const frame = () => {
          raf = requestAnimationFrame(frame)
          if (!visible || document.hidden) return
          const t = clock.getElapsedTime()
          time.value = t

          // wall-clock intro (~2.4s) so slow frame rates still finish the handoff
          ptUniforms.uAssemble.value = Math.min(1, (performance.now() - introStart) / 2400)

          const rect = mount.getBoundingClientRect()
          const progress = Math.min(1, Math.max(0, -rect.top / (rect.height * 0.9)))
          ptUniforms.uScatter.value += (progress - ptUniforms.uScatter.value) * 0.12

          // handoff: particles → sharp photo, and back on scroll
          const photoOpacity =
            smoothstep(0.8, 1.0, ptUniforms.uAssemble.value) * (1 - smoothstep(0.0, 0.25, ptUniforms.uScatter.value))
          photoUniforms.uOpacity.value = photoOpacity
          ptUniforms.uOpacity.value = 1 - photoOpacity
          points.visible = photoOpacity < 0.999

          // tilt toward the cursor (idle sway otherwise); depth gives the parallax
          const tx = pointer.inside ? pointer.y * 0.2 : Math.sin(t * 0.3) * 0.04
          const ty = pointer.inside ? pointer.x * 0.45 : Math.sin(t * 0.22) * 0.14
          rotX += (-tx - rotX) * 0.06
          rotY += (ty - rotY) * 0.06
          group.rotation.x = rotX
          group.rotation.y = rotY

          renderer.render(scene, camera)
        }

        if (!reduceMotion) frame()

        cleanup = () => {
          cancelAnimationFrame(raf)
          ro.disconnect()
          io.disconnect()
          window.removeEventListener('pointermove', onMove)
          document.removeEventListener('pointerleave', onLeave)
          disposables.forEach((d) => d.dispose())
          renderer.dispose()
          renderer.domElement.remove()
        }
        setReady(true)
      } catch (err) {
        console.warn('HeroScene fallback:', err)
        if (!disposed) setFailed(true)
      }
    })()

    return () => {
      disposed = true
      cleanup()
    }
  }, [src])

  return (
    <figure className={`hero-scene ${ready ? 'is-ready' : ''}`} role="img" aria-label={alt}>
      {failed ? (
        <img src={src} alt="" className="hero-scene-fallback" width="420" height="425" />
      ) : (
        <div ref={mountRef} className="hero-scene-canvas" aria-hidden="true" />
      )}
      <figcaption className="hero-scene-caption">
        <span className="hero-scene-dot" aria-hidden="true" />
        Available for full-time roles
        <span className="hero-scene-hint">· rendered in 3D from my photo — move your cursor</span>
      </figcaption>
    </figure>
  )
}
