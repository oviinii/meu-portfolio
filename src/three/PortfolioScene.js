import * as THREE from 'three'

const ACCENT = 0x6c63ff
const SECONDARY = 0x00d4ff
const WARM = 0xfeca57

/**
 * Cena 3D de fundo do portfólio.
 * Campo de estrelas + icosaedro wireframe central + anéis e satélites,
 * com parallax de mouse e reação ao scroll.
 * Segue `prefers-reduced-motion`: nesse caso renderiza um frame estático.
 */
export function createPortfolioScene(canvas) {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100)
  camera.position.set(0, 0, 8)

  const world = new THREE.Group()
  scene.add(world)

  const disposables = []
  const track = (obj) => {
    disposables.push(obj)
    return obj
  }

  // ---------- campo de estrelas ----------
  const STAR_COUNT = 1400
  const starPositions = new Float32Array(STAR_COUNT * 3)
  for (let i = 0; i < STAR_COUNT; i++) {
    const r = 16 + Math.random() * 30
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    starPositions[i * 3 + 2] = r * Math.cos(phi)
  }
  const starGeo = track(new THREE.BufferGeometry())
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
  const starMat = track(
    new THREE.PointsMaterial({
      color: 0x9aa4ff,
      size: 0.06,
      transparent: true,
      opacity: 0.75,
      sizeAttenuation: true,
      depthWrite: false,
    }),
  )
  const stars = new THREE.Points(starGeo, starMat)
  scene.add(stars)

  // ---------- núcleo: icosaedro wireframe ----------
  const coreGroup = new THREE.Group()
  world.add(coreGroup)

  const shellGeo = track(new THREE.IcosahedronGeometry(2.15, 1))
  const shellMat = track(
    new THREE.MeshBasicMaterial({
      color: ACCENT,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    }),
  )
  const shell = new THREE.Mesh(shellGeo, shellMat)
  coreGroup.add(shell)

  const innerGeo = track(new THREE.IcosahedronGeometry(1.05, 0))
  const innerMat = track(
    new THREE.MeshBasicMaterial({
      color: SECONDARY,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    }),
  )
  const inner = new THREE.Mesh(innerGeo, innerMat)
  coreGroup.add(inner)

  // ponto de luz central (disco suave)
  const glowGeo = track(new THREE.SphereGeometry(0.16, 24, 24))
  const glowMat = track(new THREE.MeshBasicMaterial({ color: SECONDARY, transparent: true, opacity: 0.9 }))
  coreGroup.add(new THREE.Mesh(glowGeo, glowMat))

  // ---------- anéis ----------
  const rings = []
  const ringSpecs = [
    { radius: 3.2, tilt: [1.15, 0.2, 0], color: ACCENT, opacity: 0.55, speed: 0.12 },
    { radius: 3.9, tilt: [1.7, -0.4, 0.6], color: WARM, opacity: 0.3, speed: -0.08 },
  ]
  for (const spec of ringSpecs) {
    const geo = track(new THREE.TorusGeometry(spec.radius, 0.012, 8, 160))
    const mat = track(
      new THREE.MeshBasicMaterial({ color: spec.color, transparent: true, opacity: spec.opacity }),
    )
    const ring = new THREE.Mesh(geo, mat)
    ring.rotation.set(...spec.tilt)
    ring.userData.speed = spec.speed
    world.add(ring)
    rings.push(ring)
  }

  // ---------- satélites ----------
  const satellites = []
  const satGeos = [
    track(new THREE.OctahedronGeometry(0.22)),
    track(new THREE.TetrahedronGeometry(0.26)),
    track(new THREE.OctahedronGeometry(0.16)),
    track(new THREE.TetrahedronGeometry(0.18)),
  ]
  const satMats = [
    track(new THREE.MeshBasicMaterial({ color: SECONDARY, wireframe: true, transparent: true, opacity: 0.6 })),
    track(new THREE.MeshBasicMaterial({ color: ACCENT, wireframe: true, transparent: true, opacity: 0.6 })),
    track(new THREE.MeshBasicMaterial({ color: WARM, wireframe: true, transparent: true, opacity: 0.5 })),
    track(new THREE.MeshBasicMaterial({ color: 0x00ff88, wireframe: true, transparent: true, opacity: 0.5 })),
  ]
  for (let i = 0; i < 4; i++) {
    const sat = new THREE.Mesh(satGeos[i], satMats[i])
    const angle = (i / 4) * Math.PI * 2
    const radius = 4.6 + (i % 2) * 1.4
    sat.userData = {
      angle,
      radius,
      y: (i - 1.5) * 0.9,
      speed: 0.25 + i * 0.05,
      spin: 0.5 + i * 0.2,
    }
    world.add(sat)
    satellites.push(sat)
  }

  // ---------- interação ----------
  const pointer = { x: 0, y: 0 }
  let scrollProgress = 0

  const onPointerMove = (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1
  }
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    scrollProgress = max > 0 ? window.scrollY / max : 0
  }

  if (!prefersReducedMotion) {
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('scroll', onScroll, { passive: true })
  }
  onScroll()

  // ---------- resize ----------
  let baseZ = 8 // distância base da câmera (maior em telas estreitas)
  const resize = () => {
    const w = window.innerWidth
    const h = window.innerHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // afasta a câmera em telas estreitas para o núcleo não estourar
    baseZ = w < 768 ? 11 : 8
    camera.position.z = baseZ
    camera.updateProjectionMatrix()
  }
  resize()
  window.addEventListener('resize', resize)

  // ---------- loop ----------
  const clock = new THREE.Clock()
  const camTarget = new THREE.Vector3()

  const renderFrame = () => {
    const t = clock.getElapsedTime()

    // rotação base
    coreGroup.rotation.y = t * 0.12 + scrollProgress * Math.PI
    coreGroup.rotation.x = Math.sin(t * 0.2) * 0.15 + scrollProgress * 0.5
    inner.rotation.y = -t * 0.3
    inner.rotation.z = t * 0.18
    shell.rotation.z = Math.sin(t * 0.1) * 0.2

    rings.forEach((ring) => {
      ring.rotation.z += ring.userData.speed * 0.01
    })

    satellites.forEach((sat) => {
      const d = sat.userData
      const a = d.angle + t * d.speed * 0.2
      sat.position.set(Math.cos(a) * d.radius, d.y + Math.sin(t * 0.5 + d.angle) * 0.35, Math.sin(a) * d.radius * 0.7)
      sat.rotation.x += 0.01 * d.spin
      sat.rotation.y += 0.013 * d.spin
    })

    stars.rotation.y = t * 0.008
    stars.rotation.x = scrollProgress * 0.15

    // parallax suave
    camTarget.set(pointer.x * 0.9, -pointer.y * 0.5, baseZ + scrollProgress * 2.5)
    camera.position.lerp(camTarget, 0.04)
    camera.lookAt(0, 0, 0)

    renderer.render(scene, camera)
  }

  if (prefersReducedMotion) {
    renderFrame()
  } else {
    renderer.setAnimationLoop(renderFrame)
  }

  // ---------- cleanup ----------
  const dispose = () => {
    renderer.setAnimationLoop(null)
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('scroll', onScroll)
    disposables.forEach((d) => d.dispose())
    renderer.dispose()
  }

  return { dispose }
}
