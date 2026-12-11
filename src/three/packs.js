import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { kurutMixItems, packStyle } from './packArt.js'
import { legendBodyOutline, legendCapOutline, legendHeight, legendLabelRows, legendNeckRing, legendProfile, legendRibs, legendFootEdge, legendCornerInset, legendHeelStart, legendScale, legendBaseRow, legendWaistRings, legendHeelRings, legendY } from './legendMold.js'

const SIDES = 144
const TWO_PI = Math.PI * 2
const legendBody = legendProfile([[44,0], ...legendBodyOutline])
const jarBody = [
  [0,0],[.04,.76],[.072,.99],[.12,1.05],[.18,1.09],[.31,1.11],[1.17,1.11],
  [1.28,1.092],[1.38,1.04],[1.45,.955],[1.53,.937],[1.61,.95],[1.71,.95],[1.72,0],
]

function revolved(profile, shape, uAt = (angle) => .5 + Math.sin(angle) * .5) {
  const position = []
  const uv = []
  const indices = []
  const low = profile[0][0]
  const height = profile.at(-1)[0] - low
  const rowWidth = SIDES + 1
  for (const [row, [y, radius]] of profile.entries()) {
    for (let i = 0; i <= SIDES; i++) {
      const angle = i / SIDES * TWO_PI - Math.PI
      const [x, z, rise = 0] = shape(angle, y, radius)
      position.push(x, y + rise, z)
      uv.push(uAt(angle), (y - low) / height)
      if (row && i) {
        const current = row * rowWidth + i
        const lower = current - rowWidth
        indices.push(lower - 1, lower, current, lower - 1, current, current - 1)
      }
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(position, 3))
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

function cylindrical(angle, y, radius) {
  return [radius * Math.sin(angle), radius * Math.cos(angle)]
}

function densify(profile, detail) {
  const points = [profile[0]]
  for (let i = 1; i < profile.length; i++) {
    const [y, r] = profile[i - 1]
    const [end, radius] = profile[i]
    const steps = Math.max(1, Math.ceil((end - y) / detail))
    for (let step = 1; step <= steps; step++) {
      const t = step / steps
      points.push([THREE.MathUtils.lerp(y, end, t), THREE.MathUtils.lerp(r, radius, t)])
    }
  }
  return points
}

const ribSegments = legendRibs.flatMap((rib) => rib.slice(1).map(([x,y], i) => {
  const [startX,startY] = rib[i]
  const dx = x - startX
  const dy = y - startY
  return { x: startX, y: startY, dx, dy, lengthSquared: dx * dx + dy * dy }
}))

function grooveProfile(x, row) {
  let nearest = 14
  for (const segment of ribSegments) {
    if (Math.abs(segment.y - row) > 30 || Math.abs(segment.x - x) > 25) continue
    const dx = x - segment.x
    const dy = row - segment.y
    const t = THREE.MathUtils.clamp((dx * segment.dx + dy * segment.dy) / segment.lengthSquared, 0, 1)
    nearest = Math.min(nearest, (dx - t * segment.dx) ** 2 + (dy - t * segment.dy) ** 2)
  }
  return 1 - THREE.MathUtils.smoothstep(Math.sqrt(nearest), .38, 3.65)
}

function ringRelief(row, rings) {
  const distance = Math.min(...rings.map((ring) => Math.abs(row - ring)))
  return 1 - THREE.MathUtils.smoothstep(distance, .2, 2.9)
}

function edgeTangent(index) {
  if (index === 0 || index === legendFootEdge.length - 1) return 0
  const [x,y] = legendFootEdge[index]
  const [left,previous] = legendFootEdge[index - 1]
  const [right,next] = legendFootEdge[index + 1]
  const a = (y - previous) / (x - left)
  const b = (next - y) / (right - x)
  return a * b > 0 ? 2 * a * b / (a + b) : 0
}

const footTangents = legendFootEdge.map((_, index) => edgeTangent(index))

function footContactRow(x) {
  for (let i = 1; i < legendFootEdge.length; i++) {
    const [right, rowRight] = legendFootEdge[i]
    if (x > right) continue
    const [left, rowLeft] = legendFootEdge[i - 1]
    const width = right - left
    const t = THREE.MathUtils.clamp((x - left) / width, 0, 1)
    const a = (1 - t) ** 2
    const b = t ** 2
    return (1 + 2 * t) * a * rowLeft + (3 - 2 * t) * b * rowRight
      + width * (t * a * footTangents[i - 1] - (1 - t) * b * footTangents[i])
  }
  return legendFootEdge.at(-1)[1]
}

function legendBase(angle, row) {
  const [startRow, radius] = legendHeelStart
  const t = THREE.MathUtils.clamp((row - startRow) / (legendBaseRow - startRow), 0, 1)
  const side = Math.sin(angle)
  const facing = Math.cos(angle)
  const tipX = side * 61
  const contact = footContactRow(tipX)
  const surfaceRow = THREE.MathUtils.lerp(startRow, contact, t)
  const outerWall = THREE.MathUtils.lerp(radius, 61, t ** 3)
  // The front and rear meet at the same edge. The rounded depth tapers into
  // that edge while the sampled front outline stays independent of shading.
  const roundness = Math.sqrt(Math.max(0, 1 - t ** 4))
  const feet = (.5 + .5 * Math.cos(5 * angle)) ** 1.4
  const sculpt = 4 * t * (1 - t)
  const wallDepth = radius * (1 - (1 - feet) * sculpt * .19)
  return [
    (outerWall * side - Math.sign(side) * legendCornerInset(tipX, t)) * legendScale,
    wallDepth * facing * roundness * legendScale,
    legendY(surfaceRow) - legendY(row),
  ]
}

function legendShape(angle, y, radius) {
  const row = legendBaseRow - y / legendScale
  const side = Math.sin(angle)
  const envelope = THREE.MathUtils.smoothstep(row, 62, 79) * (1 - THREE.MathUtils.smoothstep(row, 232, 247))
  const bevel = 1 - THREE.MathUtils.smoothstep(Math.abs(side), .83, .995)
  const shoulder = envelope > 0 ? envelope * bevel * grooveProfile(side * radius / legendScale, row) * .017 : 0
  const waist = row > 244 && row < 319 ? .010 * ringRelief(row, legendWaistRings) : 0
  const heel = row > 423 && row < 442 ? .006 * ringRelief(row, legendHeelRings) : 0
  if (row > legendHeelStart[0]) return legendBase(angle, row)
  const [x, z] = cylindrical(angle, y, radius - (waist + heel) * .72)
  return [x, z - Math.cos(angle) * shoulder]
}

function material(color, roughness, options = {}) {
  return new THREE.MeshPhysicalMaterial({ color, roughness, clearcoat: .75, clearcoatRoughness: .15, ...options })
}

function mesh(group, profile, finish, shape = cylindrical, uAt) {
  const part = new THREE.Mesh(revolved(profile, shape, uAt), finish)
  group.add(part)
  return part
}

function lidShape(angle, y, radius) {
  const r = radius * (1 + .014 * Math.cos(angle * 48))
  return cylindrical(angle, y, r)
}

// One mold for every bottle. Studio reflections follow the embossed surface
// normals while the PET tint stays independent of the scene's exposure.
function petFinish(tint) {
  const color = new THREE.Color(tint)
  const highlight = new THREE.Color('#e8f7ff')
  if (THREE.ColorManagement.legacyMode) {
    color.convertSRGBToLinear()
    highlight.convertSRGBToLinear()
  }
  return new THREE.ShaderMaterial({
    toneMapped: false,
    transparent: true,
    uniforms: {
      tint: { value: color },
      edgeTint: { value: color.clone().multiplyScalar(.36) },
      glossTint: { value: highlight },
    },
    vertexShader: `
      varying vec3 surfaceNormal;
      varying vec3 modelPosition;
      void main() {
        surfaceNormal = normalize(normalMatrix * normal);
        modelPosition = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform vec3 tint;
      uniform vec3 edgeTint;
      uniform vec3 glossTint;
      varying vec3 surfaceNormal;
      varying vec3 modelPosition;

      void main() {
        vec3 n = normalize(surfaceNormal);
        float facing = clamp(n.z, 0.0, 1.0);
        float edge = pow(1.0 - facing, 2.0);
        float windowDistance = (n.x + 0.43) * 5.8;
        float windowShape = exp(-windowDistance * windowDistance);
        float windowReflection = windowShape * smoothstep(0.25, 0.8, n.z);
        float glint = pow(max(dot(n, normalize(vec3(0.64, 0.41, 1.0))), 0.0), 40.0);
        float foot = 1.0 - smoothstep(0.04, 0.29, modelPosition.y);
        float bevelShade = smoothstep(0.05, 0.75, -n.y);
        float heelReflection = foot * pow(max(dot(n, normalize(vec3(-0.22, 0.69, .59))), 0.0), 8.0);
        vec3 color = mix(tint, edgeTint, 0.58 * edge + bevelShade * 0.37 + foot * 0.10);
        color = mix(color, glossTint, windowReflection * 0.25 + glint * 0.25 + heelReflection * 0.28);
        color = mix(color, glossTint, 0.24 * smoothstep(0.13, 0.73, max(0.0, n.y)));
        float sole = 1.0 - smoothstep(0.20, 0.327, modelPosition.y);
        float polishedEdge = pow(1.0 - facing, 3.0);
        float refraction = max(0.0, -n.y) * 0.35 + polishedEdge * 0.28;
        vec3 cleanBase = mix(color, edgeTint, refraction);
        cleanBase = mix(cleanBase, glossTint, heelReflection * .23 + polishedEdge * .17);
        float opacity = 1.0 - sole * (.12 + facing * .09);
        gl_FragColor = vec4(mix(color, cleanBase, sole), opacity);
        #include <encodings_fragment>
      }
    `,
  })
}

function bottle(group, style, printed) {
  mesh(group, densify(legendBody, .007), petFinish(style.body), legendShape)
  const [top, bottom] = legendLabelRows
  mesh(group, [[legendY(bottom), .391], [legendY(top), .390]], printed)
  const polymer = material(style.cap, .32, { toneMapped: false })
  mesh(group, legendProfile(legendCapOutline), polymer, lidShape)
  mesh(group, legendProfile(legendNeckRing), petFinish(style.body))
  group.position.y = -legendHeight / 2
  return [legendHeight, .85]
}

function jar(group, style, printed) {
  const butter = material(style.body, .30, { clearcoat: .52, clearcoatRoughness: .21 })
  mesh(group, densify(jarBody, .023), butter)
  mesh(group, [[.244,1.098],[.31,1.113],[1.17,1.113],[1.25,1.108]], printed)
  const glassRim = material('#efb94f', .15, { clearcoat: 1, clearcoatRoughness: .08 })
  mesh(group, [[.054,.86],[.077,1.006],[.119,1.052],[.172,1.09],[.199,1.092]], glassRim)
  mesh(group, [[1.438,.968],[1.465,.981],[1.487,.986],[1.506,.956],[1.531,.980],[1.55,.967]], glassRim)
  mesh(group, [[1.568,0],[1.568,.978],[1.586,1.069],[1.602,1.088],[1.749,1.089],[1.778,1.071],[1.803,1.02],[1.81,0]], material(style.cap, .20, { metalness: .29, clearcoat: .8 }), lidShape)
  group.position.y = -.905
  return [1.81, 2.24]
}

function wrapper(group, item, printed) {
  const bar = item.kind === 'bar'
  const family = item.id === 'k-family'
  const height = bar ? 3.17 : family ? 2.82 : 2.60
  const width = bar ? .96 : family ? 1.83 : 1.72
  const depth = bar ? .106 : .245
  const sectionPower = bar ? .79 : .77
  const faceX = (angle) => {
    const side = Math.sin(angle)
    return Math.sign(side) * Math.abs(side) ** sectionPower
  }
  const rows = Array.from({ length: 145 }, (_, index) => {
    const t = index / 144
    const edge = Math.abs(.5 - t) * 2
    const press = THREE.MathUtils.smoothstep(edge, .72, .94)
    const bodyWidth = bar ? .426 : family ? .468 : .452
    return [height * t, width * (bodyWidth + (bar ? .048 : .027) * edge + .022 * press)]
  })
  mesh(group, rows, printed, (angle, y, radius) => {
    const side = Math.sin(angle)
    const front = Math.cos(angle)
    const edge = Math.abs(y / height - .5) * 2
    const crimp = THREE.MathUtils.smoothstep(edge, .78, .96)
    const fold = Math.sin(y * 28 + side * 14) * Math.sin(side * 10 - y * 8) * (bar ? .002 : .004)
    const ripple = (bar ? .0035 : .009) * crimp * Math.cos(y * 218)
    const faceDepth = THREE.MathUtils.lerp(depth, .022, crimp) + fold + ripple
    return [
      faceX(angle) * radius,
      Math.sign(front) * Math.pow(Math.abs(front), .46) * faceDepth,
      (bar ? .006 : .012) * crimp * Math.cos(side * 60) * Math.sign(y - height / 2),
    ]
  }, (angle) => .5 + faceX(angle) * .5)
  group.position.y = -height / 2
  return [height, width]
}

function printedMaterial(artwork, item) {
  const texture = new THREE.Texture(artwork)
  texture.encoding = THREE.sRGBEncoding
  texture.anisotropy = 8
  texture.needsUpdate = true
  return new THREE.MeshBasicMaterial({
    map: texture,
    toneMapped: false,
    transparent: item.id === 'k-family',
  })
}

export function buildPackage(item, artwork) {
  const group = new THREE.Group()
  if (item.id === 'k-mix') {
    const layout = [
      { x: .32, y: .39, z: -.27, size: .73, lean: 0 },
      { x: -.48, y: -.09, z: .01, size: .72, lean: .13 },
      { x: .53, y: -.35, z: .28, size: .64, lean: -.11 },
    ]
    kurutMixItems.forEach((member, index) => {
      const { x, y, z, size, lean } = layout[index]
      const holder = new THREE.Group()
      const pouch = new THREE.Group()
      wrapper(pouch, member, printedMaterial(artwork[index], member))
      holder.add(pouch)
      holder.position.set(x, y, z)
      holder.scale.setScalar(size)
      holder.rotation.z = lean
      group.add(holder)
    })
    return { group, dimensions: [2.65, 2.39] }
  }

  const style = packStyle(item)
  const printed = printedMaterial(artwork, item)
  const dimensions = item.kind === 'bottle' ? bottle(group, style, printed)
    : item.kind === 'jar' ? jar(group, style, printed) : wrapper(group, item, printed)
  return { group, dimensions }
}

export function createPackScene(canvas, host, item, artwork, requestRender) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2))
  renderer.outputEncoding = THREE.sRGBEncoding
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.16
  const scene = new THREE.Scene()
  const room = new RoomEnvironment()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const environment = pmrem.fromScene(room, .035)
  scene.environment = environment.texture
  room.dispose()
  pmrem.dispose()

  const [key, fill] = [new THREE.DirectionalLight('#fff7ec', 1.13), new THREE.DirectionalLight('#b0dbff', .82)]
  key.position.set(-3, 5, 5)
  fill.position.set(3, 2, -3)
  scene.add(key, fill)
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 30)
  camera.position.z = 9

  const { group, dimensions: [height, width] } = buildPackage(item, artwork)
  const mount = new THREE.Group()
  mount.add(group)
  scene.add(mount)
  let halfWidth = 1
  let halfHeight = 1

  function resize(bounds) {
    const { width: viewportWidth, height: viewportHeight } = bounds
    if (!viewportWidth || !viewportHeight) return
    const aspect = viewportWidth / viewportHeight
    halfHeight = Math.max(height / 1.67, width / (1.45 * aspect))
    halfWidth = halfHeight * aspect
    Object.assign(camera, { left: -halfWidth, right: halfWidth, top: halfHeight, bottom: -halfHeight })
    camera.updateProjectionMatrix()
    renderer.setSize(viewportWidth, viewportHeight, false)
    requestRender()
  }
  const observer = new ResizeObserver(([entry]) => resize(entry.contentRect))
  observer.observe(host)
  resize(host.getBoundingClientRect())

  return {
    draw(x, y) {
      mount.position.set(x * halfWidth, y * halfHeight, 0)
      renderer.render(scene, camera)
    },
    dispose() {
      observer.disconnect()
      group.traverse((part) => {
        part.geometry?.dispose()
        part.material?.map?.dispose()
        part.material?.dispose()
      })
      environment.dispose()
      renderer.dispose()
      renderer.forceContextLoss()
    },
  }
}
