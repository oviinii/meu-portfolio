import * as THREE from 'three'

const ACCENT = 0x6c63ff
const SECONDARY = 0x00d4ff
const WARM = 0xfeca57
const MINT = 0x00ff88

/**
 * Jornada 3D dirigida pelo scroll.
 *
 * A câmera percorre uma curva (CatmullRom) conforme a página rola: começa
 * olhando o núcleo, passa por estações (anel, enxame de octaedros, portal)
 * e termina diante de um portal iluminado. O campo de estrelas reage à
 * velocidade do scroll (efeito de warp).
 *
 * Respeita `prefers-reduced-motion`: renderiza um frame estático.
 */
export function createPortfolioScene(canvas) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const isNarrow = window.innerWidth < 768

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 220)

  const disposables = []
  const track = (obj) => {
    disposables.push(obj)
    return obj
  }

  // ---------------------------------------------------------------- trajeto
  const drift = isNarrow ? 0.55 : 1
  const camWaypoints = [
    new THREE.Vector3(0, 0, 13),
    new THREE.Vector3(3.2 * drift, 1.2, 3),
    new THREE.Vector3(-3.6 * drift, -0.8, -8),
    new THREE.Vector3(2.4 * drift, 2.2, -21),
    new THREE.Vector3(-1.6 * drift, -0.6, -33),
    new THREE.Vector3(0, 0, -44),
  ]
  const lookWaypoints = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.5, 0, -6),
    new THREE.Vector3(-6, 1.5, -14),
    new THREE.Vector3(4, 0.5, -28),
    new THREE.Vector3(0, 0.5, -42),
    new THREE.Vector3(0, 0, -50),
  ]
  const camPath = new THREE.CatmullRomCurve3(camWaypoints)
  const lookPath = new THREE.CatmullRomCurve3(lookWaypoints)
  camPath.arcLengthDivisions = 400
  lookPath.arcLengthDivisions = 400

  // ---------------------------------------------------------------- estrelas
  const STAR_COUNT = 1700
  const starPositions = new Float32Array(STAR_COUNT * 3)
  for (let i = 0; i < STAR_COUNT; i++) {
    // corredor ao longo do eixo z (de 12 até -60), mais largo no fundo
    const z = 12 - Math.random() * 72
    const spread = 10 + Math.abs(z) * 0.45
    starPositions[i * 3] = (Math.random() - 0.5) * spread * 2
    starPositions[i * 3 + 1] = (Math.random() - 0.5) * spread
    starPositions[i * 3 + 2] = z
  }
  const starGeo = track(new THREE.BufferGeometry())
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
  const starMat = track(
    new THREE.PointsMaterial({
      color: 0x9aa4ff,
      size: 0.055,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
      depthWrite: false,
    }),
  )
  const stars = new THREE.Points(starGeo, starMat)
  scene.add(stars)

  // ---------------------------------------------------------------- estações
  const wire = (geo, color, opacity) =>
    new THREE.Mesh(
      track(geo),
      track(new THREE.MeshBasicMaterial({ color, wireframe: true, transparent: true, opacity })),
    )

  // Estação 0 - núcleo (origem)
  const core = new THREE.Group()
  core.add(wire(new THREE.IcosahedronGeometry(2.2, 1), ACCENT, 0.5))
  const coreInner = wire(new THREE.IcosahedronGeometry(1.05, 0), SECONDARY, 0.35)
  core.add(coreInner)
  const glowMat = track(new THREE.MeshBasicMaterial({ color: SECONDARY, transparent: true, opacity: 0.9 }))
  core.add(new THREE.Mesh(track(new THREE.SphereGeometry(0.15, 20, 20)), glowMat))
  scene.add(core)

  // Estação 1 - anel (lado direito, z=-12)
  const ringGroup = new THREE.Group()
  ringGroup.position.set(5.5, -1, -12)
  const ring1 = wire(new THREE.TorusGeometry(3.4, 0.02, 8, 160), WARM, 0.45)
  ring1.rotation.set(1.2, 0.3, 0)
  const ring2 = wire(new THREE.TorusGeometry(2.6, 0.015, 8, 140), ACCENT, 0.4)
  ring2.rotation.set(1.9, -0.4, 0.5)
  ringGroup.add(ring1, ring2)
  scene.add(ringGroup)

  // Estação 2 - enxame (lado esquerdo, z=-24)
  const swarm = new THREE.Group()
  swarm.position.set(-5.5, 1.5, -24)
  const swarmMats = [
    track(new THREE.MeshBasicMaterial({ color: SECONDARY, wireframe: true, transparent: true, opacity: 0.55 })),
    track(new THREE.MeshBasicMaterial({ color: MINT, wireframe: true, transparent: true, opacity: 0.45 })),
  ]
  const swarmGeos = [track(new THREE.OctahedronGeometry(0.3)), track(new THREE.TetrahedronGeometry(0.35))]
  const swarmBits = []
  for (let i = 0; i < 10; i++) {
    const bit = new THREE.Mesh(swarmGeos[i % 2], swarmMats[i % 2])
    const a = (i / 10) * Math.PI * 2
    const r = 1.8 + (i % 3) * 0.8
    bit.position.set(Math.cos(a) * r, Math.sin(a * 2) * 0.9, Math.sin(a) * r)
    bit.userData.spin = 0.2 + (i % 4) * 0.15
    swarm.add(bit)
    swarmBits.push(bit)
  }
  scene.add(swarm)

  // Estação 3 - portal final (z=-50)
  const gate = new THREE.Group()
  gate.position.set(0, 0, -50)
  const gateRing = wire(new THREE.TorusGeometry(4.2, 0.03, 10, 180), ACCENT, 0.5)
  const gateRing2 = wire(new THREE.TorusGeometry(3.2, 0.02, 10, 160), SECONDARY, 0.4)
  gateRing2.rotation.z = 0.4
  const gateGlowMat = track(new THREE.MeshBasicMaterial({ color: SECONDARY, transparent: true, opacity: 0.5 }))
  const gateGlow = new THREE.Mesh(track(new THREE.SphereGeometry(1.2, 24, 24)), gateGlowMat)
  gate.add(gateRing, gateRing2, gateGlow)
  scene.add(gate)

  // ---------------------------------------------------------------- estado
  const pointer = { x: 0, y: 0 }
  let target = 0 // progresso alvo do scroll (0..1)
  let progress = 0 // progresso suavizado
  let lastScroll = window.scrollY
  let velocity = 0 // velocidade do scroll suavizada

  const readScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight
    target = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0
  }

  const onPointerMove = (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('scroll', readScroll, { passive: true })
  readScroll()

  // ---------------------------------------------------------------- resize
  const resize = () => {
    const w = window.innerWidth
    const h = window.innerHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
  }
  resize()
  window.addEventListener('resize', resize)

  // ---------------------------------------------------------------- loop
  const clock = new THREE.Clock()
  const camPos = new THREE.Vector3()
  const lookAt = new THREE.Vector3()

  const renderFrame = () => {
    const t = clock.getElapsedTime()

    // suaviza progresso e velocidade
    progress += (target - progress) * 0.075
    const scrollNow = window.scrollY
    velocity += (scrollNow - lastScroll - velocity) * 0.1
    lastScroll = scrollNow

    const p = Math.min(Math.max(progress, 0), 1)

    // câmera no trajeto
    camPath.getPointAt(p, camPos)
    lookPath.getPointAt(p, lookAt)
    camPos.x += pointer.x * 0.7
    camPos.y += -pointer.y * 0.45
    lookAt.x += pointer.x * 0.9
    lookAt.y += -pointer.y * 0.5
    camera.position.copy(camPos)
    camera.lookAt(lookAt)

    // warp das estrelas com a velocidade do scroll
    const warp = Math.min(Math.abs(velocity) / 60, 1)
    starMat.size = 0.055 + warp * 0.1
    starMat.opacity = 0.8 + warp * 0.2
    stars.rotation.z = t * 0.004

    // núcleo
    core.rotation.y = t * 0.15
    core.rotation.x = Math.sin(t * 0.2) * 0.15
    coreInner.rotation.y = -t * 0.35
    coreInner.rotation.z = t * 0.2
    const coreScale = 1 + Math.sin(t * 0.8) * 0.03
    core.scale.setScalar(coreScale)

    // estações
    ringGroup.rotation.x = t * 0.06
    ringGroup.rotation.y = t * 0.08
    swarm.rotation.y = t * 0.1
    swarmBits.forEach((bit) => {
      bit.rotation.x += 0.008 * bit.userData.spin
      bit.rotation.y += 0.01 * bit.userData.spin
      bit.position.y += Math.sin(t * 0.8 + bit.position.x) * 0.0015
    })
    gate.rotation.z = t * 0.05
    gateRing2.rotation.z = 0.4 - t * 0.08
    gateGlowMat.opacity = 0.4 + Math.sin(t * 0.9) * 0.15

    renderer.render(scene, camera)
  }

  if (reduced) {
    // um frame estático, sem animação
    progress = target
    renderFrame()
  } else {
    renderer.setAnimationLoop(renderFrame)
  }

  // ---------------------------------------------------------------- cleanup
  const dispose = () => {
    renderer.setAnimationLoop(null)
    window.removeEventListener('resize', resize)
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('scroll', readScroll)
    disposables.forEach((d) => d.dispose())
    renderer.dispose()
  }

  return { dispose }
}
