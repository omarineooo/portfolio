import { useEffect, useRef } from 'react'

/**
 * The footer's mark, built to the reference's contact figure.
 *
 * A cube drawn as twelve hairlines in real perspective, turning slowly on its
 * own and leaning a little toward the pointer. Inside it a flat black circle,
 * always square to the camera, so it reads as a circle and never as an ellipse.
 * As the section is scrolled through, the circle breaks into dots that fall and
 * settle along the floor of the cube. The fall is driven by scroll position, so
 * it runs backwards cleanly when the page is scrolled back up.
 */
export default function ContactCube({ progress }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined

    let cancelled = false
    let stop = () => {}

    // same as the hero: three.js arrives as its own chunk, never on the
    // critical path. This block sits at the foot of the page, so by the time
    // it is on screen the module is already in memory.
    import('three').then((THREE) => {
    if (cancelled) return

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
    renderer.setClearAlpha(0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
    camera.position.set(0, 0, 4.35)
    camera.lookAt(0, 0, 0)

    // the cube: edges only, one hairline, near-black ink on the paper
    const group = new THREE.Group()
    scene.add(group)
    const box = new THREE.BoxGeometry(2, 2, 2)
    const edges = new THREE.LineSegments(
      new THREE.EdgesGeometry(box),
      new THREE.LineBasicMaterial({ color: 0x121813, transparent: true, opacity: 0.82 }),
    )
    group.add(edges)
    box.dispose()

    // the circle: 42% of the cube's width, flat to the camera
    const disc = new THREE.Mesh(
      new THREE.CircleGeometry(0.42, 72),
      new THREE.MeshBasicMaterial({ color: 0x121813, transparent: true, opacity: 1 }),
    )
    scene.add(disc)

    // the dots it breaks into
    const N = 56
    const dotGeo = new THREE.CircleGeometry(0.034, 10)
    const dotMat = new THREE.MeshBasicMaterial({ color: 0x121813, transparent: true, opacity: 0 })
    const dots = new THREE.InstancedMesh(dotGeo, dotMat, N)
    dots.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    dots.frustumCulled = false
    scene.add(dots)

    // where each dot starts: packed into the circle, golden angle
    const start = []
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < N; i += 1) {
      const r = 0.40 * Math.sqrt((i + 0.5) / N)
      const a = i * golden
      start.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0))
    }

    // where each dot comes to rest: on the floor of the cube, along its near edge
    const rest = []
    for (let i = 0; i < N; i += 1) {
      const k = i / (N - 1)
      const jx = (Math.random() - 0.5) * 0.13
      const jz = (Math.random() - 0.5) * 0.30
      const lift = Math.floor(Math.random() * 3) * 0.055
      rest.push(new THREE.Vector3(-0.72 + k * 1.44 + jx, -0.97 + lift, 0.42 + jz))
    }

    const delays = rest.map(() => Math.random() * 0.38)
    const m = new THREE.Matrix4()
    const q = new THREE.Quaternion()
    const pos = new THREE.Vector3()
    const one = new THREE.Vector3(1, 1, 1)
    const tmp = new THREE.Vector3()

    const resize = () => {
      const w = canvas.clientWidth || 1
      const h = canvas.clientHeight || 1
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)

    let px = 0
    let py = 0
    let tx = 0
    let ty = 0
    const onMove = (e) => {
      tx = (e.clientX / window.innerWidth) * 2 - 1
      ty = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove, { passive: true })

    let visible = true
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    io.observe(canvas)

    let raf = 0
    let t = 0
    let last = performance.now()

    const frame = () => {
      raf = requestAnimationFrame(frame)
      const now = performance.now()
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!visible) return
      t += dt

      px += (tx - px) * 0.05
      py += (ty - py) * 0.05

      // the cube turns on its own and leans toward the pointer
      group.rotation.y = 0.62 + Math.sin(t * 0.19) * 0.10 + px * 0.30
      group.rotation.x = 0.30 + Math.sin(t * 0.14) * 0.035 - py * 0.16
      group.updateMatrixWorld()

      // the circle stays square to the camera
      disc.quaternion.copy(camera.quaternion)
      // the circle holds while the cube arrives, then the fall owns the rest
      const p = Math.min(1, Math.max(0, progress ? progress.current : 0))
      const f = Math.min(1, Math.max(0, (p - 0.42) / 0.58))
      const discOut = Math.min(1, Math.max(0, f / 0.08))
      disc.material.opacity = 1 - discOut
      disc.visible = disc.material.opacity > 0.01
      disc.scale.setScalar(1 - discOut * 0.06)

      // the dots: hidden inside the circle, then falling to the floor
      dotMat.opacity = discOut
      if (dotMat.opacity > 0.01) {
        for (let i = 0; i < N; i += 1) {
          const k = Math.min(1, Math.max(0, (f - delays[i] * 0.45) / 0.55))
          const e = k * k
          tmp.copy(rest[i]).applyMatrix4(group.matrixWorld)
          pos.copy(start[i]).lerp(tmp, e)
          // a small arc out of the circle before it drops
          pos.z += Math.sin(e * Math.PI) * 0.06
          m.compose(pos, q.copy(camera.quaternion), one)
          dots.setMatrixAt(i, m)
        }
        dots.instanceMatrix.needsUpdate = true
        dots.visible = true
      } else {
        dots.visible = false
      }

      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(frame)

    stop = () => {
      cancelled = true
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      dotGeo.dispose()
      dotMat.dispose()
      disc.geometry.dispose()
      disc.material.dispose()
      edges.geometry.dispose()
      edges.material.dispose()
      renderer.dispose()
    }
    }).catch(() => {})

    return () => {
      cancelled = true
      stop()
    }
  }, [progress])

  return <canvas ref={ref} className="h-full w-full" aria-hidden="true" />
}
