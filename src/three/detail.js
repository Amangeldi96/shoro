// "Суусундук тууралуу" — drink details dialog with its own animated 3D bottle.
// Hero passes in the product list and its texture/geometry builders so the bottle
// here is exactly the one on the page.
import * as THREE from 'three'

const $ = (id) => document.getElementById(id)
const clamp01 = (n) => Math.max(0, Math.min(1, n))
const easeOutBack = (t) => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2) }
const easeOut = (t) => 1 - Math.pow(1 - t, 3)

const MOTIF = { grain: 'Дан мотиви', milk: 'Сүт толкуну', berry: 'Чычырканак' }
const SHAPE = { std: 'Классикалык бөтөлкө', sleeve: 'Жең этикетка' }

let current = null

export function closeDetail() {
  if (current) current.destroy()
}

export function openDetail({ index, products, makeTexture, makeBump, geo, onClose }) {
  closeDetail()
  const dlg = $('dialog')
  const canvas = $('dCanvas')
  const stage = dlg.querySelector('.detail-stage')
  const info = dlg.querySelector('.detail-info')
  const n = products.length
  const reduce = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const ac = new AbortController()
  const on = (t, ev, fn, o = {}) => t.addEventListener(ev, fn, { ...o, signal: ac.signal })

  let i = index
  let raf = 0, last = 0, alive = true
  let rot = 0, spinVel = 0.9, drag = null, enterT = 0, dir = 1
  let renderer = null, scene, camera, mesh, material, rings = [], glow, webgl = false

  // ── three.js scene ──────────────────────────────────────────
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2))
    renderer.outputEncoding = THREE.sRGBEncoding
    scene = new THREE.Scene()
    camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50)
    scene.add(new THREE.HemisphereLight(0xfaf5ed, 0x515568, 0.62))
    const light = (c, k, x, y, z) => { const l = new THREE.DirectionalLight(c, k); l.position.set(x, y, z); scene.add(l) }
    light(0xffffff, 0.7, -3, 6, 5)
    light(0xe1ebff, 0.25, 4, 2, 2)
    light(0xffffff, 0.35, 2, 3, -5)
    material = new THREE.MeshPhongMaterial({ color: 0xffffff, shininess: 70, specular: 0x4a4a4a, bumpScale: 0.01 })
    mesh = new THREE.Mesh(geo(products[i].kind), material)
    scene.add(mesh)
    for (let k = 0; k < 3; k++) {
      const r = 0.78 + k * 0.22
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(r, r + (k === 0 ? 0.03 : 0.012), 128),
        new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.6, side: THREE.DoubleSide, depthWrite: false }),
      )
      ring.rotation.x = -Math.PI / 2
      ring.position.y = -0.02
      scene.add(ring)
      rings.push(ring)
    }
    const g = document.createElement('canvas'); g.width = g.height = 256
    const gx = g.getContext('2d'), gr = gx.createRadialGradient(128, 128, 6, 128, 128, 128)
    gr.addColorStop(0, 'rgba(255,255,255,.5)'); gr.addColorStop(1, 'rgba(255,255,255,0)')
    gx.fillStyle = gr; gx.fillRect(0, 0, 256, 256)
    glow = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 3.4),
      new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(g), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
    )
    glow.rotation.x = -Math.PI / 2
    glow.position.y = -0.04
    scene.add(glow)
    webgl = true
  } catch (e) {
    console.warn('Detail 3D unavailable', e)
    canvas.style.display = 'none'
  }

  function resize() {
    if (!webgl) return
    const { width: w, height: h } = stage.getBoundingClientRect()
    if (w < 1 || h < 1) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const tall = w / h < 0.9
    camera.fov = tall ? 34 : 30
    camera.position.set(0, 2.6, tall ? 9.4 : 10.2)
    camera.lookAt(0, 1.8, 0)
    camera.updateProjectionMatrix()
  }

  function setTexture(p) {
    if (!webgl) return
    material.map?.dispose()
    material.bumpMap?.dispose()
    material.map = new THREE.CanvasTexture(makeTexture(p))
    material.map.encoding = THREE.sRGBEncoding
    material.map.anisotropy = Math.min(16, renderer.capabilities.getMaxAnisotropy())
    material.bumpMap = new THREE.CanvasTexture(makeBump(p))
    material.needsUpdate = true
    mesh.geometry = geo(p.kind)
    rings.forEach((r) => r.material.color.set(p.light))
    glow.material.color.set(p.color)
  }

  function fill(p) {
    const pad = (k) => String(k + 1).padStart(2, '0')
    $('dIndex').textContent = pad(i) + ' / ' + pad(n - 1)
    $('dName').textContent = p.name
    $('dName').classList.toggle('long', p.name.length > 9)
    $('dTag').textContent = p.tag
    $('dDesc').textContent = p.desc
    $('dShape').textContent = SHAPE[p.kind] || '—'
    $('dMotif').textContent = MOTIF[p.motif] || '—'
    $('dWord').textContent = p.short
    dlg.style.setProperty('--d-accent', p.color)
    dlg.style.setProperty('--d-light', p.light)
    // replay the staggered text entrance
    info.classList.remove('is-in')
    void info.offsetWidth
    info.classList.add('is-in')
    stage.classList.remove('is-in')
    void stage.offsetWidth
    stage.classList.add('is-in')
  }

  function show(k, d = 1) {
    i = (k + n) % n
    dir = d
    const p = products[i]
    fill(p)
    setTexture(p)
    enterT = 0
    rot = -d * Math.PI * 1.2
  }

  function frame(ms) {
    if (!alive) return
    raf = requestAnimationFrame(frame)
    const dt = last ? Math.min(0.05, (ms - last) / 1000) : 0
    last = ms
    if (!webgl) return
    enterT += dt
    const e = reduce ? 1 : clamp01(enterT / 1.1)
    if (!drag) rot += dt * (spinVel + (1 - easeOut(e)) * 5 * dir)
    const bob = Math.sin(ms / 900) * 0.06
    mesh.rotation.set(0, rot, (1 - easeOut(e)) * 0.35 * dir, 'ZXY')
    mesh.scale.setScalar(0.25 + 0.75 * easeOutBack(e))
    mesh.position.set(0, -1.6 * (1 - easeOut(e)) + bob * e + 0.05, 0)
    rings.forEach((r, k) => {
      const pulse = 1 + Math.sin(ms / 700 + k) * 0.02
      r.scale.setScalar((0.6 + 0.4 * easeOut(e)) * pulse)
      r.material.opacity = (0.55 - k * 0.14) * easeOut(e)
    })
    glow.material.opacity = 0.35 + 0.25 * (1 - e) + Math.sin(ms / 600) * 0.05
    renderer.render(scene, camera)
  }

  // drag to spin
  on(stage, 'pointerdown', (e) => { drag = { x: e.clientX }; stage.setPointerCapture(e.pointerId); stage.classList.add('is-drag') })
  on(stage, 'pointermove', (e) => { if (!drag) return; rot += (e.clientX - drag.x) * 0.014; drag.x = e.clientX })
  const end = () => { drag = null; stage.classList.remove('is-drag') }
  on(stage, 'pointerup', end)
  on(stage, 'pointercancel', end)

  on($('dPrev'), 'click', () => show(i - 1, -1))
  on($('dNext'), 'click', () => show(i + 1, 1))
  on($('close'), 'click', () => dlg.close())
  on(dlg, 'click', (e) => { if (e.target === dlg) dlg.close() }) // click on backdrop
  on(dlg, 'keydown', (e) => {
    if (e.key === 'ArrowLeft') show(i - 1, -1)
    if (e.key === 'ArrowRight') show(i + 1, 1)
  })
  const ro = new ResizeObserver(resize)
  ro.observe(stage)

  function destroy() {
    if (!alive) return
    alive = false
    cancelAnimationFrame(raf)
    ac.abort()
    ro.disconnect()
    if (webgl) {
      material.map?.dispose()
      material.bumpMap?.dispose()
      material.dispose()
      rings.forEach((r) => { r.geometry.dispose(); r.material.dispose() })
      glow.material.map?.dispose()
      renderer.dispose()
    }
    canvas.style.display = ''
    current = null
  }
  current = { destroy }

  on(dlg, 'close', () => { const at = i; destroy(); onClose?.(at) }, { once: true })

  dlg.classList.remove('is-closing')
  dlg.showModal()
  show(i, 1)
  resize()
  raf = requestAnimationFrame(frame)
}
