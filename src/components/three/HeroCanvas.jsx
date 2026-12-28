import { useEffect, useRef } from 'react'
import site from '../../data/site'

/* ------------------------------------------------------------------ */
/*  The first screen's field: a light sheet with soft drifting forms   */
/*  and the name set as a big sliced bitmap, drawn in one shader pass. */
/* ------------------------------------------------------------------ */

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`

const FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform vec2  uRes;
  uniform float uTime;
  uniform float uScroll;     // 0 at the top of the page, 1 after one screen
  uniform vec2  uPointer;    // -1..1
  uniform float uSpeed;      // pointer speed, eased 0..1
  uniform sampler2D uName;
  uniform float uNameY;      // centre of the name band, in uv
  uniform float uNameH;      // height of that band, in uv
  uniform float uNameW;      // width of the name, as a share of the screen
  uniform float uReveal;     // 0..1 intro
  uniform float uBurst;      // 0..1 hover burst on the name

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 d = abs(p) - b + r;
    return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - r;
  }

  // a soft-edged organic form: a rounded box, turned, feathered
  float form(vec2 p, vec2 c, vec2 b, float rot, float soft) {
    vec2 q = p - c;
    float s = sin(rot);
    float co = cos(rot);
    q = vec2(co * q.x - s * q.y, s * q.x + co * q.y);
    float d = sdRoundBox(q, b, min(b.x, b.y) * 0.62);
    return smoothstep(soft, -soft, d);
  }

  float formEdge(vec2 p, vec2 c, vec2 b, float rot, float w) {
    vec2 q = p - c;
    float s = sin(rot);
    float co = cos(rot);
    q = vec2(co * q.x - s * q.y, s * q.x + co * q.y);
    float d = sdRoundBox(q, b, min(b.x, b.y) * 0.62);
    return smoothstep(w, 0.0, abs(d));
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    float t = uTime;

    // the sheet itself: barely there, a touch deeper at the bottom
    vec3 col = mix(vec3(0.980), vec3(0.945), smoothstep(0.0, 1.0, uv.y));
    col = mix(col, vec3(0.905), smoothstep(0.55, 1.25, uScroll) * 0.55);

    vec2 par = uPointer * 0.014;

    // the forms
    float ink = 0.0;
    float edge = 0.0;
    for (int i = 0; i < 4; i++) {
      float fi = float(i);
      float ph = fi * 2.11;
      float spread = (fi - 1.5) * 0.38 * aspect;
      vec2 c = vec2(
        spread + sin(t * 0.055 + ph) * 0.20 * aspect,
        cos(t * 0.043 + ph * 1.31) * 0.22 + (fi - 1.5) * 0.14
      );
      c += par * (0.55 + fi * 0.12);
      c.y += uScroll * (0.30 + fi * 0.05);
      vec2 b = vec2(
        0.36 + 0.10 * sin(ph + 0.7),
        0.30 + 0.08 * cos(ph * 1.7)
      );
      b *= 1.0 + uScroll * 0.45;
      float rot = ph * 0.8 + t * 0.026;
      float soft = 0.0060 + uScroll * 0.075;
      ink += form(p, c, b, rot, soft) * (0.030 + 0.010 * sin(ph * 1.9));
      if (i == 0 || i == 2 || i == 3) {
        edge += formEdge(p, c, b, rot, 0.0013) * 0.085;
      }
    }

    col -= clamp(ink, 0.0, 0.16);
    col -= clamp(edge, 0.0, 0.05);

    // the name, sliced into rows so its edges fringe
    vec2 nuv;
    nuv.x = (uv.x - 0.5) / uNameW + 0.5;
    nuv.y = (uv.y - (uNameY - uNameH * 0.5)) / uNameH;
    nuv.x += uPointer.x * 0.0035;
    nuv.y += uPointer.y * 0.0015 - uScroll * 0.055;

    float rows = 190.0;
    float row = floor(nuv.y * rows);
    float g = hash(vec2(row, floor(t * 9.0)));
    float amp = (0.0032 + uSpeed * 0.014 + 0.0016 * sin(t * 0.6)) * step(0.74, g);
    float sx = (g - 0.5) * amp;

    // the burst: on a hover the rows fly apart and settle back
    float bj = hash(vec2(row, 7.31));
    float bk = hash(vec2(row, 21.7));
    sx += (bj - 0.5) * 0.048 * uBurst * uBurst;
    float sy = (bk - 0.5) * 0.020 * uBurst * uBurst;

    vec2 nq = vec2(nuv.x + sx, nuv.y + sy);
    float a = 0.0;
    if (nq.y > 0.0 && nq.y < 1.0 && nq.x > 0.0 && nq.x < 1.0) {
      a  = texture2D(uName, vec2(nq.x, nq.y)).a;
      a += texture2D(uName, vec2(nq.x + 0.0018, nq.y)).a * 0.42;
      a += texture2D(uName, vec2(nq.x - 0.0018, nq.y)).a * 0.42;
      a += texture2D(uName, vec2(nq.x + 0.0040, nq.y)).a * 0.16;
      a += texture2D(uName, vec2(nq.x - 0.0040, nq.y)).a * 0.16;
      a += texture2D(uName, vec2(nq.x, nq.y + 0.0016)).a * 0.18;
      a += texture2D(uName, vec2(nq.x, nq.y - 0.0016)).a * 0.18;
      a = clamp(a, 0.0, 1.0);
    }
    float nameFade = (1.0 - smoothstep(0.015, 0.34, uScroll)) * uReveal;
    col = mix(col, vec3(0.13), a * nameFade);

    // a little film
    float grain = (hash(uv * uRes + vec2(t * 40.0, t * 17.0)) - 0.5) * 0.010;
    col += grain;

    gl_FragColor = vec4(col, 1.0);
  }
`

function makeNameTexture(THREE) {
  const rawName = site.meta.name
  const text = String(typeof rawName === 'string' ? rawName : (rawName && rawName.en) || 'Omar Mahmoud').toUpperCase()
  const c = document.createElement('canvas')
  const ctx = c.getContext('2d')
  const track = -0.045
  const size = 400
  const font = `700 ${size}px "Inter Tight", "Inter", system-ui, sans-serif`

  const layout = () => {
    ctx.font = font
    const chars = [...text]
    let w = 0
    for (const ch of chars) w += ctx.measureText(ch).width + track * size
    const pad = size * 0.16
    return { chars, w, pad }
  }

  const build = () => {
    const { chars, w, pad } = layout()
    const H = Math.ceil(size * 1.02 + pad * 2)
    const W = Math.ceil(w + pad * 2)
    c.width = W
    c.height = H
    ctx.font = font
    ctx.textAlign = 'left'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#000'
    ctx.strokeStyle = '#000'
    ctx.lineWidth = size * 0.013
    ctx.lineJoin = 'round'
    let x = pad
    for (const ch of chars) {
      const cw = ctx.measureText(ch).width
      ctx.fillText(ch, x, H / 2)
      ctx.strokeText(ch, x, H / 2)
      x += cw + track * size
    }
    return { aspect: H / W, capHeight: size / H }
  }

  const info = build()
  const tex = new THREE.CanvasTexture(c)
  tex.wrapS = THREE.ClampToEdgeWrapping
  tex.wrapT = THREE.ClampToEdgeWrapping
  tex.minFilter = THREE.LinearFilter
  tex.magFilter = THREE.LinearFilter
  tex.generateMipmaps = false
  const out = { texture: tex, aspect: info.aspect, width: 0.87 }
  return out
}

export default function HeroCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined

    let cancelled = false
    let stop = () => {}

    // three.js is the heaviest dependency on the page, so it is pulled in as
    // its own chunk after the first paint instead of blocking it. On a first
    // visit the intro panel covers the gap; a returning visitor sees the sheet
    // come up as it always did, a few frames later.
    import('three').then((THREE) => {
    if (cancelled) return

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
    })
    renderer.setClearColor(0xf7f7f6, 1)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    const uniforms = {
      uRes: { value: new THREE.Vector2(1, 1) },
      uTime: { value: 0 },
      uScroll: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uSpeed: { value: 0 },
      uName: { value: null },
      uNameY: { value: 0.815 },
      uNameW: { value: 0.87 },
      uNameH: { value: 0.30 },
      uReveal: { value: 0 },
      uBurst: { value: 0 },
    }

    let nameAspect = 0
    let nameTex = makeNameTexture(THREE)
    nameAspect = nameTex.aspect
    uniforms.uName.value = nameTex.texture

    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      depthTest: false,
      depthWrite: false,
    })
    scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material))

    const resize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
      renderer.setPixelRatio(dpr)
      renderer.setSize(w, h, false)
      uniforms.uRes.value.set(w, h)
      // the name keeps the same width share of the screen at every size, so it
      // never clips and reads whole; its band follows from that width
      const share = w < 768 ? 0.9 : 0.87
      uniforms.uNameW.value = share
      const namePx = share * w
      uniforms.uNameH.value = (namePx * nameAspect) / h
      uniforms.uNameY.value = w < 768 ? 0.70 : 0.815
    }
    resize()
    window.addEventListener('resize', resize)

    // The webfont is not there on the first frame, so the name is drawn with a
    // fallback face and then replaced. The replacement is built on a brand new
    // canvas and uploaded as a new texture: resizing a canvas that the GPU has
    // already uploaded leaves the shader reading stale texels past the old
    // width, which showed up as extra letters after the name.
    if (document.fonts && document.fonts.load) {
      document.fonts
        .load('700 400px "Inter Tight"')
        .then(() => document.fonts.ready)
        .then(() => {
          if (cancelled) return
          const next = makeNameTexture(THREE)
          const prev = uniforms.uName.value
          uniforms.uName.value = next.texture
          if (prev && prev !== next.texture) prev.dispose()
          nameTex = next
          nameAspect = next.aspect
          resize()
        })
        .catch(() => {})
    }

    let px = 0
    let py = 0
    let tx = 0
    let ty = 0
    let speed = 0
    let lastX = null
    let lastY = null

    let burst = 0
    let overName = false
    const inNameBand = (e) => {
      const w = window.innerWidth
      const h = window.innerHeight
      const namePx = uniforms.uNameW.value * w
      const bandPx = uniforms.uNameH.value * h
      const cx = w * 0.5
      const cy = h * (1 - uniforms.uNameY.value)
      return Math.abs(e.clientX - cx) < namePx * 0.5 && Math.abs(e.clientY - cy) < bandPx * 0.42
    }

    const onMove = (e) => {
      const over = inNameBand(e)
      if (over && !overName) burst = 1
      overName = over
      tx = (e.clientX / window.innerWidth) * 2 - 1
      ty = -((e.clientY / window.innerHeight) * 2 - 1)
      if (lastX !== null) {
        const d = Math.hypot(e.clientX - lastX, e.clientY - lastY)
        speed = Math.min(1, speed + d / 260)
      }
      lastX = e.clientX
      lastY = e.clientY
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let raf
    let t0 = performance.now()
    let visible = true
    const onVis = () => {
      visible = !document.hidden
      if (visible) {
        t0 = performance.now()
        raf = requestAnimationFrame(loop)
      }
    }
    document.addEventListener('visibilitychange', onVis)

    const loop = () => {
      if (!visible) return
      // the sheet is fully covered once the next section is on screen: stop
      // drawing there and pick up again on the way back, so the page does not
      // keep the GPU busy while the visitor reads further down
      if (window.scrollY > window.innerHeight * 1.05) {
        raf = 0
        return
      }
      const now = performance.now()
      const dt = Math.min(0.05, (now - t0) / 1000)
      t0 = now

      px += (tx - px) * 0.055
      py += (ty - py) * 0.055
      speed *= 0.94
      uniforms.uPointer.value.set(px, py)
      uniforms.uSpeed.value = speed
      uniforms.uTime.value += dt
      uniforms.uReveal.value = Math.min(1, uniforms.uReveal.value + dt * 1.6)
      burst *= Math.pow(0.05, dt)
      // under the pointer the name keeps a light shiver; it falls away on leave
      if (overName) burst = Math.max(burst, 0.34)
      uniforms.uBurst.value = burst
      const s = window.scrollY / Math.max(window.innerHeight, 1)
      uniforms.uScroll.value += (Math.min(s, 1.6) - uniforms.uScroll.value) * 0.12

      renderer.render(scene, camera)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onScroll = () => {
      if (!raf && !document.hidden && window.scrollY <= window.innerHeight * 1.05) {
        t0 = performance.now()
        raf = requestAnimationFrame(loop)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })

    stop = () => {
      cancelled = true
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', onScroll)
      document.removeEventListener('visibilitychange', onVis)
      if (uniforms.uName.value) uniforms.uName.value.dispose()
      material.dispose()
      renderer.dispose()
    }
    }).catch(() => {})

    return () => {
      cancelled = true
      stop()
    }
  }, [])

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  )
}
