/* Front-view measurements of the shared mold, expressed as [image row, half-width].
   The original image is a sizing reference. All curves are rebuilt from these points. */
export const legendHeight = 3.08
export const legendTopRow = 7
export const legendBaseRow = 494
export const legendLabelRows = [320, 424]
export const legendHeelStart = [441, 62.27]
export const legendBodyOutline = [
  [44,24],[48,27.5],[53,25.5],[59,26],[64,29.5],[71,32.5],
  [80,38.5],[90,41],[100,45.5],[112,50.5],[125,54.5],[140,57],
  [155,59],[172,61],[188,62],[203,61],[220,61.5],[235,62],
  [244,61.5],[248,59.5],[253,56.5],[259,53],[265,49.8],
  [270,47.2],[275,47.2],[282,51.2],[288,55],[295,59],[302,61.5],
  [313,60.7],[320,61],[340,61],[370,61],[400,61.5],[424,61.5],
  [431,62.5],[439,62.5],legendHeelStart,[494,0],
]
export const legendCapOutline = [
  [7,0],[7,17],[8,22],[10,27],[13,29.5],[20,30.5],[29,30.7],[36,31],[39,31.4],[41,30],[44,28],[44,0],
]
export const legendNeckRing = [[41,28],[42.2,30],[43.5,32.8],[44.5,33],[45.4,31],[47.2,29]]
export const legendScale = legendHeight / (legendBaseRow - legendTopRow)

// Each recessed sweep follows the same curve, with a constant vertical pitch.
const shoulderSweep = [[-68,38],[-51,31],[-34,22],[-17,12],[0,0],[17,-13],[34,-27],[51,-42],[68,-58]]
export const legendRibs = Array.from({ length: 8 }, (_, index) =>
  shoulderSweep.map(([x, row]) => [x, row + 57 + 28 * index])
)
export const legendWaistRings = [248,254,260,266,272,278,284,290,296,302,308,314]
export const legendHeelRings = [427,432,437]

// Repeat the same contact curve across all three visible feet.
const footWidth = 122 / 3
const footProfile = [
  [0,477],[.10,479],[.20,484],[.34,489],[.43,491],[.57,491],
  [.66,489],[.80,484],[.90,479],[1,477],
]
export const legendFootEdge = Array.from({ length: 3 }, (_, foot) =>
  footProfile.slice(foot === 0 ? 0 : 1).map(([t, row]) => [(foot + t) * footWidth - 61, row])
).flat()


export function legendY(row) {
  return (legendBaseRow - row) * legendScale
}

export function legendProfile(outline) {
  return [...outline].reverse().map(([row, radius]) => [legendY(row), radius * legendScale])
}

export function legendPath(outline, center) {
  const right = outline.map(([y, r]) => [center + r, y])
  const left = [...outline].reverse().map(([y, r]) => [center - r, y])
  return 'M' + [...right, ...left].map(([x, y]) => x + ' ' + y).join('L') + 'Z'
}

// Round just the exposed outer corners as the wall meets the foot edge.
export function legendCornerInset(x, progress) {
  const edge = Math.max(0, Math.min(1, (Math.abs(x) - 49) / 12))
  const base = Math.max(0, Math.min(1, (progress - .40) / .60))
  return 2.2 * edge * edge * (3 - 2 * edge) * base * base
}
