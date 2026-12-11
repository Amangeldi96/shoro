import { legendBodyOutline, legendCapOutline, legendLabelRows, legendNeckRing, legendPath, legendRibs, legendWaistRings, legendHeelRings, legendFootEdge, legendCornerInset } from './legendMold.js'

const BOTTLES = {
  'w-classic': ['#c7e6ee', '#edf2f5', '#114faa', '#8ce8ff', 'ТЯНЬ-ШАНЬ'],
  'w-sport': ['#c8edf8', '#f0f1f7', '#6e8594', '#a6f1ff', 'SPORT'],
  'w-night': ['#97c8e8', '#141a24', '#131c5c', '#547dff', 'NIGHT'],
  'w-mango': ['#a5dcf8', '#f6a51c', '#085db7', '#ffbb22', 'МАНГО · МАРАКУЙЯ'],
  'w-straw': ['#addff9', '#de1d32', '#114fa7', '#ff435c', 'КУЛПУНАЙ'],
  'w-mint': ['#9ed5f0', '#6dca31', '#114d9a', '#70d13f', 'ЖАЛБЫЗ'],
  's-straw': ['#a4dcfa', '#ee1427', '#d40036', '#ff8f92', 'SUIU · КУЛПУНАЙ'],
  'l-barb': ['#f34d4b', '#ee2734', '#ff8c93', '#ffd33d', 'БАРБАРИС · КУЛПУНАЙ'],
  'l-duchess': ['#ffc64a', '#ffac19', '#ffcd46', '#f8ef96', 'ДЮШЕС'],
  'l-passion': ['#e33471', '#a81e58', '#f36299', '#f9da54', 'МАРАКУЙЯ'],
  'l-snow': ['#e0f4fb', '#17aadd', '#249bd1', '#e9fbff', 'СНЕЖОК'],
}
const BARS = {
  'm-prune': ['#7a2097', '#a83dd2', 'КАРА ӨРҮК', 'ЭНЕРДЖИ'],
  'm-apricot': ['#ed7714', '#ffb92c', 'ӨРҮК · ЧИА', 'ФИТНЕС'],
  'm-mulberry': ['#047aba', '#3d62cf', 'ТУТ', 'ИММУНИТЕТ'],
  'm-fig': ['#63a915', '#e64583', 'АНЖИР', 'ДЕТОКС'],
}

const PROTEIN_BARS = {
  'm-choc': { body: '#803e21', ink: '#6b2b16', accent: '#ffb535', end: '#a9572b', flavor: 'ШОКОЛАД', detail: 'КУРМА · ЖЕР ЖАҢГАК' },
  'm-berry': { body: '#ffd0ae', ink: '#7d268f', accent: '#c7449d', end: '#6b2186', flavor: 'МӨМӨ-ЖЕМИШ', detail: 'ЖЕМИШ ДААМЫ' },
  'm-banana': { body: '#ffdc48', ink: '#a11a60', accent: '#ffbc25', end: '#a21b5a', flavor: 'БАНАН', detail: 'БАНАН ДААМЫ' },
}
const KURUT = {
  'k-blue': { body: '#e6edf5', ink: '#0365ae', accent: '#00a9eb', flavor: 'КУРУТ', detail: 'КЛАССИКАЛЫК' },
  'k-light': { body: '#eaf3df', ink: '#178136', accent: '#76c92b', flavor: 'КУРУТ', detail: 'ЛАЙТ' },
  'k-family': { body: '#a8dfff', ink: '#0577be', accent: '#16bcf1', flavor: 'КУРУТ', detail: 'КЛАССИКАЛЫК' },
  'k-mix-yellow': { body: '#e7edf3', ink: '#e7a90b', accent: '#ffd941', flavor: 'КУРУТИКИ', detail: 'ТҮСТҮҮ' },
  'k-mix': { body: '#a4d9ff', ink: '#046fbd', accent: '#ffd329', flavor: 'КУРУТ', detail: 'МИКС' },
}

export const kurutMixItems = ['k-light', 'k-blue', 'k-mix-yellow'].map((id) => ({ id, kind: 'pack' }))

export function packStyle(item) {
  if (item.kind === 'bottle') {
    const [body, cap, ink, accent, flavor] = BOTTLES[item.id]
    return { body, cap, ink, accent, flavor }
  }
  if (item.kind === 'bar') {
    if (PROTEIN_BARS[item.id]) return PROTEIN_BARS[item.id]
    const [ink, accent, flavor, line] = BARS[item.id]
    return { body: '#e2e6ef', ink, accent, flavor, line }
  }
  if (item.kind === 'jar') return { body: '#e7a019', cap: '#171614', ink: '#ffb900', accent: '#177541' }
  if (KURUT[item.id]) return KURUT[item.id]
  if (item.id === 'k-color') return { body: '#e72341', ink: '#e72341', accent: '#ffce19', flavor: 'КУРУТИКИ' }
  return { body: '#f2f4fa', ink: '#049cde', accent: '#d7efff', flavor: 'КУРУТ' }
}

const defs = `<linearGradient id="shine"><stop stop-color="#030c24" stop-opacity=".37"/><stop offset=".14" stop-color="#fff" stop-opacity=".1"/><stop offset=".27" stop-color="#fff" stop-opacity=".46"/><stop offset=".47" stop-color="#fff" stop-opacity="0"/><stop offset=".75" stop-color="#fff" stop-opacity=".13"/><stop offset="1" stop-color="#061129" stop-opacity=".44"/></linearGradient>
<linearGradient id="foil" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#9ea7b7"/><stop offset=".22" stop-color="#f5f7fa"/><stop offset=".44" stop-color="#b7bfcc"/><stop offset=".7" stop-color="#eef2f6"/><stop offset="1" stop-color="#a9b1bf"/></linearGradient>
<pattern id="veins" width="38" height="33" patternUnits="userSpaceOnUse"><path d="M-4 35Q16 31 24-4M1 36Q1 22 14 17Q25 5 40 4M14 24l13-2m-7-8 14-3" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="1.5"/></pattern>`
const bold = 'font-family="Arial,sans-serif" font-weight="900"'
const script = 'font-family="Georgia,serif" font-weight="bold" font-style="italic"'
const brand = `<text x="120" y="26" text-anchor="middle" fill="currentColor" ${script} font-size="16">Шоро</text><path d="M105 30l31-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`
const mountains = 'M0 74 24 55 39 62 67 40 91 62 128 30 152 44 174 31 214 57 240 42V84H0Z'

function fruit(style) {
  return `<g transform="translate(188 72)"><path d="M-11-11q-4-23 16-21Q6-17-11-11M-9-12q13-20 26-10Q5-10-9-12" fill="#39a53c"/><ellipse cx="-9" cy="1" rx="17" ry="15" fill="${style.accent}"/><ellipse cx="9" cy="4" rx="14" ry="13" fill="${style.accent}" stroke="#fff2c3" stroke-width="2"/><path d="m8-4 3 2m-8 3 3 3m5 3 3 1m0-7 3 2" stroke="#fff7d7" stroke-width="1.8" stroke-linecap="round"/></g>`
}

function bottleLabel(item, style) {
  const lemonade = item.id.startsWith('l-')
  if (!lemonade) {
    const flavored = ['w-mango','w-straw','w-mint','s-straw'].includes(item.id)
    const sport = item.id === 'w-sport'
    const night = item.id === 'w-night'
    const ink = sport ? '#536c7d' : style.ink
    const water = sport ? '#96d8e9' : item.id === 's-straw' ? '#ff6884' : '#087dd9'
    const title = sport ? '#e5fbff' : '#ffffff'
    return `<defs><linearGradient id="legend-ink" x1="0%" y1="0%" x2="100%" y2="10%"><stop stop-color="#071738" stop-opacity=".54"/><stop offset=".28" stop-color="#fff" stop-opacity=".08"/><stop offset=".54" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#071738" stop-opacity=".46"/></linearGradient><linearGradient id="legend-water" x2="0%" y2="100%"><stop stop-color="${water}"/><stop offset="1" stop-color="${ink}"/></linearGradient></defs>
      <rect width="240" height="104" fill="${ink}"/><path d="M0 57 30 50 50 56 72 47 89 59 111 42 146 52 160 44 191 59 222 46 240 51v53H0Z" fill="url(#legend-water)"/><path d="M-12 77Q34 57 64 73t66 2q29-14 66-5t63-9M-8 88Q32 70 62 84t68-2q32-15 65-7t57-7" stroke="#68d9ff" stroke-opacity=".56" stroke-width="1.2" fill="none"/><path d="m5 2 230 0m-230 100h230" stroke="#c7f1ff" stroke-opacity=".38"/>
      <rect width="240" height="104" fill="url(#legend-ink)"/><g color="#eff9ff" transform="translate(-82 -3) scale(.95)">${brand}</g><text x="103" y="32" ${bold} font-size="6" letter-spacing="1.5" fill="#c6e5ff">TIEN SHAN</text>
      <text x="124" y="72" text-anchor="middle" ${script} font-size="53" letter-spacing="-4" fill="${title}" stroke="#132643" stroke-width="2" paint-order="stroke" transform="rotate(-10 124 72)">Legend</text><path d="M60 74q46-11 101-6" stroke="#ecfbff" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      ${flavored ? `<g transform="translate(83 18) scale(.67)">${fruit(style)}</g>` : ''}<text x="119" y="94" text-anchor="middle" ${bold} letter-spacing="1.35" font-size="10" fill="${night ? '#ffd5ea' : '#e0f7ff'}">${style.flavor}</text>`
  }
  return `<path fill="${style.ink}" d="M0 0h240v104H0z"/><path fill="${style.accent}" opacity=".56" d="${mountains}"/><path d="M0 89q61-31 119-8t121 1v22H0" fill="#fff" opacity=".29"/><g color="${lemonade ? '#173b29' : '#fff'}">${brand}</g>
  ${lemonade ? `<text x="107" y="65" text-anchor="middle" ${bold} font-size="29" letter-spacing="-1.8" fill="#fffbbc" stroke="#164431" stroke-width="5" paint-order="stroke" transform="rotate(-7 107 65)">LEMONADE</text>` : `<text x="114" y="65" text-anchor="middle" ${script} font-size="44" letter-spacing="-3" fill="white" transform="rotate(-9 114 65)">Legend</text><path d="M53 72q61-11 115-7" stroke="white" stroke-width="2" fill="none"/>`}
  ${!['w-classic','w-night','w-sport'].includes(item.id) ? fruit(style) : ''}
  <text x="112" y="94" text-anchor="middle" ${bold} letter-spacing="1" font-size="9" fill="${lemonade ? '#163b2b' : '#fff'}">${style.flavor}</text>`
}

function jarLabel(style) {
  return `<defs>
    <linearGradient id="gheeGold" x2="100%" y2="4%"><stop stop-color="#d98a00"/><stop offset=".27" stop-color="${style.ink}"/><stop offset=".68" stop-color="#ffca1a"/><stop offset="1" stop-color="#e29400"/></linearGradient>
    <pattern id="gheeHatch" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M-1 4 4-1M2 6l4-4" stroke="#625e62" stroke-opacity=".38" stroke-width=".5"/></pattern>
  </defs>
  <rect width="240" height="105" fill="#fff5da"/>
  <path d="M0 50 22 43 38 23l16 14 27-9 24-18 10 9 20-13 31 17 12-11 27 22 14-5 21 15v17H0Z" fill="#e8dbc1" stroke="#675f5c" stroke-width="1.1"/>
  <path d="M0 50 22 43 38 23l9 27 12-9 17 9 29-40-2 30 15-10 17-24 2 33 15-17 14 1 12-11 3 24 15 4 9-6 14-5 21 15v17H0Z" fill="url(#gheeHatch)"/>
  <path d="M0 48h240v48H0z" fill="url(#gheeGold)"/><path d="M0 98h240" stroke="#47392c" stroke-opacity=".46"/>
  <ellipse cx="81" cy="38" rx="15" ry="13" fill="#be182a"/><g color="#fff3dd" transform="translate(-11 21) scale(.76)">${brand}</g>
  <ellipse cx="153" cy="32" rx="24" ry="10" fill="${style.accent}" stroke="#c89d2e" stroke-width="2"/><text x="153" y="34.5" ${bold} text-anchor="middle" fill="#fff0bc" font-size="7.4">NATURAL</text>
  <text x="120" y="68" text-anchor="middle" ${bold} letter-spacing="-.9" font-size="24" fill="#20190d">САРЫ МАЙ</text>
  <path d="M62 72h116v12H62z" fill="${style.accent}"/><text x="120" y="80.6" text-anchor="middle" ${bold} fill="#fff5cc" font-size="8.3">ЭРИТИЛГЕН САРЫ МАЙ</text>
  <rect x="139" y="86" width="29" height="9.5" fill="#ce2135"/><text x="153" y="93" text-anchor="middle" ${bold} fill="#fff3d5" font-size="7.5">99,3%</text><text x="115" y="93.5" text-anchor="middle" ${bold} fill="#241a0e" font-size="9">200 г</text>`
}


const barFruits = {
  'm-prune': `<ellipse cx="-7" cy="0" rx="12" ry="16" transform="rotate(26)" fill="#4b1d72"/><ellipse cx="-9" cy="-5" rx="4" ry="7" fill="#a55ac6" opacity=".55"/><ellipse cx="9" cy="5" rx="12" ry="13" transform="rotate(-23 9 5)" fill="#69258d"/><ellipse cx="10" cy="5" rx="9" ry="10" fill="#ffcc46"/><ellipse cx="11" cy="6" rx="5" ry="7" fill="#a63b49"/>`,
  'm-apricot': `<circle cx="-7" cy="0" r="13" fill="#ee7914"/><ellipse cx="-10" cy="-5" rx="5" ry="8" fill="#ffc04d"/><circle cx="10" cy="4" r="13" fill="#ffc247" stroke="#fa8019" stroke-width="2"/><ellipse cx="10" cy="5" rx="6" ry="8" fill="#a95525"/><path d="M-22 10l2-1m-1 6 2-1m40-2 2 1m-5 4 2 1" stroke="#743f2b" stroke-width="1.8" stroke-linecap="round"/>`,
  'm-mulberry': `<g fill="#432257" stroke="#8058a1" stroke-width=".65">${Array.from({length: 18}, (_, i) => {
    const row=Math.floor(i/4)
    const col=i%4
    return `<circle cx="${(col-1.5)*(7-row*.59) + row * 1.6 - 3}" cy="${row*5.4-11+(col%2)*1.7}" r="4.4"/>`
  }).join('')}</g>`,
  'm-fig': `<path d="M-14 15C-32 10-16-7-11-9l5-9L0-9C18 5 7 18-14 15Z" fill="#79365f"/><path d="M5 18C-11 12 0 1 6-5l6-11 4 12c20 14 8 24-11 22Z" fill="#51922b"/><path d="M7 16C-5 12 2 4 7-2l5-9 3 9c15 10 8 21-8 18Z" fill="#ec6494"/><path d="M5 9l1-1m1-5 1-1m4 9 1-1m3-6 1 1m2 5 1 1m-6-9 1 1" stroke="#ffd3a3" stroke-width="1.2" stroke-linecap="round"/>`,
}

function proteinLabel(item, style) {
  const chocolate = item.id === 'm-choc'
  const banana = item.id === 'm-banana'
  const text = chocolate ? '#fff6d3' : '#572131'
  const illustration = chocolate
    ? `<g transform="translate(51 211) rotate(-16)"><rect x="-14" y="-14" width="27" height="27" rx="3" fill="#542216" stroke="#bd6d39" stroke-width="2"/><path d="M0-13v25M-13-1h25" stroke="#c07945"/><ellipse cx="15" cy="10" rx="13" ry="6" fill="#f3c573"/><ellipse cx="-17" cy="10" rx="11" ry="6" fill="#ffdf96"/></g>`
    : banana
      ? `<g transform="translate(48 213) rotate(-15)"><path d="M-22 0q17 12 39-13l5 4q-9 36-37 26l-9-9z" fill="#ffcb32" stroke="#d68c20" stroke-width="2"/><ellipse cx="17" cy="13" rx="12" ry="8" fill="#fff2ac" stroke="#eea72e" stroke-width="2"/></g>`
      : `<g transform="translate(50 213)"><path d="M-18 4q3-24 20-17-4 15-20 17m32 4q3-17 15-19-1 12-15 19" fill="#4caa37"/><circle cx="-10" cy="3" r="12" fill="#dc4778"/><circle cx="8" cy="-2" r="12" fill="#613b93"/><circle cx="22" cy="9" r="9" fill="#3a4e9b"/><path d="M-14-3l2-2m19-2 2 1m9 11 2-2" stroke="#f9c0dd" stroke-width="2" stroke-linecap="round"/></g>`
  const seams = Array.from({ length: 6 }, (_, i) => `<path d="M0 ${3+i*2.5}h100M0 ${317-i*2.5}h100" stroke="#ffe8cb" stroke-opacity=".35" stroke-width=".8"/>`).join('')
  return `<rect width="100" height="320" fill="${style.body}"/><path d="M0 0h100v66L0 49Zm0 267 100-18v71H0Z" fill="${style.end}"/>
    <path d="m0 60 100 21v7L0 69zM0 254l100-17v8L0 267z" fill="${style.accent}" opacity=".75"/>
    <g color="#fff6db" transform="translate(-57 8) scale(.90)">${brand}</g>
    <text x="50" y="96" text-anchor="middle" ${bold} font-size="7" fill="${text}">ПРОТЕИН БАТОНЧИГИ</text>
    <g transform="rotate(-17 50 153)" fill="${chocolate ? '#ffd35c' : style.ink}"><text x="50" y="152" text-anchor="middle" ${script} font-size="35" letter-spacing="-2.7">МоМо</text><text x="73" y="177" text-anchor="middle" ${script} font-size="19">bar</text></g>
    ${illustration}
    <text x="50" y="246" text-anchor="middle" ${bold} font-size="9" fill="${text}">${style.flavor}</text><text x="50" y="259" text-anchor="middle" ${bold} font-size="5.6" fill="${text}">${style.detail}</text>
    <text x="50" y="293" text-anchor="middle" ${bold} font-size="11" fill="#fff4db">40 г</text>
    <rect width="100" height="320" fill="url(#shine)" opacity=".28"/>${seams}`
}

function barLabel(item, style) {
  if (PROTEIN_BARS[item.id]) return proteinLabel(item, style)
  const footer = item.id === 'm-apricot' ? 'ӨРҮК · ЧИА' : style.flavor
  const seams = Array.from({ length: 6 }, (_, i) => `<path d="M0 ${3+i*2.3}h100M0 ${317-i*2.3}h100" stroke="#f4f7ff" stroke-opacity=".62" stroke-width=".76"/>`).join('')
  return `<defs>
    <linearGradient id="barSilver"><stop stop-color="#8c96aa"/><stop offset=".13" stop-color="#bdc6d5"/><stop offset=".29" stop-color="#e2e8f2"/><stop offset=".56" stop-color="#ced6e3"/><stop offset=".77" stop-color="#e5ebf4"/><stop offset="1" stop-color="#8d9aad"/></linearGradient>
    <linearGradient id="barInk" x2="100%" y2="100%"><stop stop-color="#12131c"/><stop offset=".5" stop-color="#242637"/><stop offset="1" stop-color="#0f111b"/></linearGradient>
    <linearGradient id="barAccent" x2="100%" y2="88%"><stop stop-color="${style.accent}"/><stop offset=".52" stop-color="${style.ink}"/><stop offset="1" stop-color="${style.ink}"/></linearGradient>
    <pattern id="barPattern" width="23" height="26" patternUnits="userSpaceOnUse"><path d="M0 20Q8 7 12 2M4 14q-3-6-5-7m8 3q7-2 9-7m-4 21q6-13 12-16m-9 11q5-1 7-4" stroke="#f5f2f2" stroke-opacity=".36" stroke-width=".68" fill="none"/></pattern>
  </defs>
  <rect width="100" height="320" fill="url(#barSilver)"/>
  <rect width="100" height="320" fill="url(#barPattern)"/>
  <path d="M0 60 100 106v135L0 196Z" fill="url(#barAccent)"/>
  <path d="M0 117 100 92v111L0 224Z" fill="url(#barInk)"/>
  <path d="M0 117 100 92v111L0 224Z" fill="url(#barPattern)" opacity=".35"/>
  <g color="#181b24" transform="translate(-64 18) scale(.95)">${brand}</g>
  <text x="10" y="98" ${bold} font-size="8.5" fill="white" transform="rotate(11 10 98)">${style.line}</text>
  <text x="50" y="166" text-anchor="middle" ${script} font-size="30" letter-spacing="-2.1" fill="#fff9df" transform="rotate(-13 50 166)">МоМо</text>
  <g transform="translate(67 222) rotate(-9)"><path d="M-6-13q-13-17-23-13 3 14 21 17m4-6Q2-29 16-24 10-14-4-11" fill="#48a631"/>${barFruits[item.id]}</g>
  <text x="50" y="262" text-anchor="middle" ${bold} font-size="10.5" fill="#151523">${footer}</text>
  <text x="50" y="277" text-anchor="middle" ${bold} font-size="5.1" letter-spacing=".3" fill="#333a52">ФРУКТ БАТОНЧИГИ</text>
  <text x="50" y="294" text-anchor="middle" ${bold} font-size="7" fill="#171c29">35 г</text>
  ${seams}`
}

const kurutArtDefs = `<linearGradient id="kurutFoil" x2="100%" y2="0%"><stop stop-color="#a9b1bb"/><stop offset=".18" stop-color="#e9ecf1"/><stop offset=".46" stop-color="#f5f6f7"/><stop offset=".83" stop-color="#e2e6ed"/><stop offset="1" stop-color="#a8b2bf"/></linearGradient>
<linearGradient id="kurutBag" x2="100%" y2="10%"><stop stop-color="#a8c7dd" stop-opacity=".76"/><stop offset=".23" stop-color="#eef8ff" stop-opacity=".75"/><stop offset=".58" stop-color="#d9eefc" stop-opacity=".54"/><stop offset=".95" stop-color="#a3c5de" stop-opacity=".68"/></linearGradient>
<radialGradient id="kurutBall" cx="34%" cy="23%" r="76%"><stop stop-color="#fffbe6"/><stop offset=".53" stop-color="#e2dbc5"/><stop offset="1" stop-color="#a89c81"/></radialGradient>
<pattern id="kurutGrain" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M1 2h1m2 4h1M6 0h1M0 6h.6" stroke="#736958" stroke-opacity=".43" stroke-width=".6" stroke-linecap="round"/></pattern>`

const kurutContour = 'M0 2 8 0 15 2 24 0 33 2 42 0 51 2 60 0 69 2 78 0 87 2 96 0 105 2 114 0 123 2 132 0 141 2 150 0 159 2 168 0 180 2v19c0 12-12 24-13 48l-4 114c0 27 6 53 17 76v19l-9 2-10-2-9 2-10-2-10 2-10-2-10 2-10-2-10 2-10-2-10 2-10-2-10 2-10-2-10 2-10-2-10 2-10-2-10 2-10-2v-19c11-23 17-49 17-76L13 69C12 45 0 33 0 21Z'
const sealLines = Array.from({length: 7}, (_, i) => `<path d="M0 ${4+i*2.45}h180M0 ${275-i*2.45}h180" stroke="#fff" stroke-opacity=".46" stroke-width=".75"/><path d="M0 ${5+i*2.45}h180M0 ${276-i*2.45}h180" stroke="#354762" stroke-opacity=".17" stroke-width=".48"/>`).join('')
const printDots = [[34,183,17],[62,166,14],[89,136,8],[116,145,15],[143,174,10],[110,190,12],[70,211,7],[118,229,18],[154,235,11],[86,248,7]]

function kurutBall(x,y,r,color) {
  return `<circle cx="${x}" cy="${y}" r="${r}" fill="${color || 'url(#kurutBall)'}" stroke="#8c8777" stroke-opacity=".39" stroke-width=".7"/><circle cx="${x}" cy="${y}" r="${r}" fill="url(#kurutGrain)" opacity=".63"/>`
}

function kurutLogo(x,y,scale=1) {
  return `<g transform="translate(${x} ${y}) scale(${scale})"><path d="M0 2q21-5 62-2l-4 26q-34-4-58 0z" fill="#b41027"/><text x="29" y="17" text-anchor="middle" ${script} font-size="16" fill="#fff7ed" transform="rotate(-7 29 17)">Шоро</text><path d="M15 21l26-4" stroke="#fff7ed" stroke-width="1" stroke-linecap="round"/></g>`
}

function classicKurutLabel(item,style) {
  const color = item.id === 'k-color'
  return `<rect width="180" height="280" fill="url(#kurutFoil)"/>
    <path d="M0 0h180v${color ? 135 : 125}L90 ${color ? 157 : 178} 0 ${color ? 127 : 143}Z" fill="${style.ink}"/>
    <path d="M0 18Q30 36 180 19l-13 42Q63 49 0 38Z" fill="#fff" opacity=".2"/>
    <path d="M23 116 90 69l68 45-68 42Z" fill="${color ? '#ffd54b' : '#91deff'}" stroke="#fff7e5" stroke-width="2.8"/>
    <path d="m24 121 65-44 67 42-66 34z" fill="#fff2c7" stroke="#665631" stroke-width="2"/>
    <path d="m40 110 17-10m-14 16 30-19m-11 28 36-23m-27 28 33-20m-23 25 32-19" stroke="#a69265" stroke-width=".65"/>
    <text x="89" y="130" text-anchor="middle" ${bold} font-style="italic" font-size="33" letter-spacing="-2" paint-order="stroke" stroke="#453621" stroke-width="2.4" fill="#d4aa58" transform="rotate(-10 89 130)">Шоро</text>
    ${color ? '<path d="M0 155l88 20 92-21v126H0Z" fill="#ffd329"/><path d="M0 261h180v19H0Z" fill="#e82b42"/>' : ''}
    <circle cx="34" cy="170" r="11" fill="#e64f86"/><text x="34" y="173" text-anchor="middle" ${bold} font-size="8" fill="white">Ca</text>
    <text x="92" y="181" text-anchor="middle" ${script} font-size="8.2" fill="#262326">на здоровье!</text>
    ${[[72,219,14],[90,205,15],[105,220,14],[118,210,10],[93,225,10]].map(([x,y,r],i)=>kurutBall(x,y,r,color ? ['#ef8581','#fff0ac','#f8dc87','#b3d872'][i%4] : '')).join('')}
    <text x="90" y="250" text-anchor="middle" ${bold} font-size="16" fill="#252123">${style.flavor}</text>
    <text x="90" y="262" text-anchor="middle" ${bold} font-size="7" fill="#322e30">${color ? 'ЦВЕТНОЙ КУРУТ' : 'КЛАССИЧЕСКИЙ'}</text>${sealLines}`
}

function coloredKurutLabel(item,style) {
  const light = item.id === 'k-light'
  const yellow = item.id === 'k-mix-yellow'
  return `<rect width="180" height="280" fill="url(#kurutFoil)"/>
    <path d="M0 245c32-6 36-43 47-81 7-26 23-80 52-82 41-3 52 60 60 100 7 31 14 53 21 64v34H0Z" fill="${style.ink}" stroke="${style.ink}" stroke-width="2"/>
    <path d="M8 248c32-7 37-50 51-91 13-39 27-62 43-64 28-1 47 62 54 115 4 20 11 30 17 41v31H8Z" fill="${style.accent}" opacity=".86"/>
    <path d="M40 175c9-43 28-91 59-92 15 0 23 8 31 23" fill="none" stroke="#093e53" stroke-opacity=".44" stroke-width="2"/>
    ${kurutLogo(105,31,1.13)}
    ${light ? `<text x="24" y="42" ${bold} font-size="13" fill="#b81026">лайт</text>` : ''}
    <text x="24" y="${light ? 61 : 56}" ${bold} font-size="${yellow ? 17 : 22}" letter-spacing="-.5" fill="#101217">${style.flavor}</text>
    ${!light ? `<text x="24" y="69" ${bold} font-size="8.1" fill="#171920">${yellow ? 'ФРУКТОВЫЕ' : 'КЛАССИЧЕСКИЙ'}</text>` : ''}
    ${printDots.map(([x,y,r],i)=>kurutBall(x,y,r,yellow ? ['#e99d2c','#ffe4a2','#e47d8d','#93c249'][i%4] : '')).join('')}
    <circle cx="57" cy="141" r="11" fill="#d83d54" stroke="#fff0d6" stroke-width="1.1"/>
    <text x="57" y="144" text-anchor="middle" ${bold} font-size="8" fill="#fff2de">Ca</text>${sealLines}`
}

function familyKurutLabel() {
  const pieces = [[40,148,-28],[80,132,26],[122,124,-18],[143,157,28],[56,184,22],[105,174,-25],[87,216,18],[133,221,-19],[50,233,22]]
  return `<rect width="180" height="280" fill="url(#kurutBag)"/>
    <path d="M7 31h166l-9 21 1 186-12 25H27L15 241l3-183Z" fill="#ebf8ff" opacity=".34"/>
    <path d="M4 36h172M13 250h154" stroke="#f8fcff" stroke-width="3" opacity=".76"/>
    <path d="M76 44q14-10 28 0" stroke="#779bb8" fill="none" stroke-width="2" opacity=".45"/>
    <text x="31" y="78" ${bold} font-size="19" fill="#121822">КУРУТ</text><text x="32" y="89" ${bold} font-size="7" fill="#182035">КЛАССИЧЕСКИЙ</text>
    ${kurutLogo(103,59,1)}
    ${pieces.map(([x,y,angle]) => `<g transform="translate(${x} ${y}) rotate(${angle})"><path d="M-22-16h44l-3 28q-17 6-38 0z" fill="#e5f2fa" stroke="#6fa0b9" stroke-opacity=".54"/><path d="M-21-15 21-14v6q-22 2-42 0z" fill="#87cbef"/><path d="M-21 8q21-4 42 0v5h-42z" fill="#47abd3" opacity=".72"/><text x="0" y="-1" text-anchor="middle" ${bold} font-size="6" fill="#293348">КУРУТ</text>${kurutBall(0,6,5.3)}</g>`).join('')}
    <circle cx="37" cy="203" r="12" fill="#e44b72"/><text x="37" y="206.5" text-anchor="middle" ${bold} font-size="8" fill="white">Ca</text>
    <path d="M17 90q20 30 4 64m141 48q-13 24-3 47" stroke="#fff" stroke-opacity=".52" stroke-width="2.2" fill="none"/>${sealLines}`
}

function wrapperLabel(item, style) {
  if (item.id === 'k-family') return familyKurutLabel()
  if (item.id === 'k-classic' || item.id === 'k-color') return classicKurutLabel(item, style)
  return coloredKurutLabel(item, style)
}

function svg(width, height, content, density = 1) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width * density}" height="${height * density}" viewBox="0 0 ${width} ${height}"><defs>${defs}</defs>${content}</svg>`)
}

export function packLabel(item) {
  const style = packStyle(item)
  if (item.kind === 'bottle') return svg(240,104,bottleLabel(item,style))
  if (item.kind === 'jar') return svg(240,105,jarLabel(style), 3)
  if (item.kind === 'bar') return svg(100,320,barLabel(item,style), 3)
  return svg(180,280,kurutArtDefs + wrapperLabel(item,style), 2)
}

export function packPreview(item) {
  const style = packStyle(item)
  if (item.kind === 'bottle') {
    const center = 70
    const upper = legendBodyOutline.filter(([row]) => row <= 448)
    const right = upper.map(([row, radius]) => [center + radius, row])
    const feet = [...legendFootEdge].reverse().map(([x, row]) => [center + x - Math.sign(x) * legendCornerInset(x, 1), row])
    const left = [...upper].reverse().map(([row, radius]) => [center - radius, row])
    const body = 'M' + [...right, ...feet, ...left].map(([x,y]) => x + ' ' + y).join('L') + 'Z'
    const cap = legendPath(legendCapOutline, center)
    const neckRing = legendPath(legendNeckRing, center)
    const [top, bottom] = legendLabelRows
    const ribs = legendRibs.map((rib) => {
      const path = 'M' + rib.map(([x,y]) => (x + center) + ' ' + y).join('L')
      return `<path d="${path}" stroke="#264e68" stroke-opacity=".52" stroke-width="3.1" fill="none"/><path d="${path}" stroke="#e7f9ff" stroke-opacity=".47" stroke-width="1.1" fill="none" transform="translate(0 1.5)"/>`
    }).join('')
    const rings = [...legendWaistRings, ...legendHeelRings].map(y => `<path d="M7 ${y}q63 4 126 0" fill="none" stroke="#e5f7ff" stroke-opacity=".64" stroke-width="2"/>`).join('')
    return svg(140,500,`<defs><clipPath id="mold"><path d="${body}"/></clipPath><clipPath id="cap"><path d="${cap}"/></clipPath><clipPath id="shoulder"><rect x="0" y="63" width="140" height="184"/></clipPath></defs><path d="${body}" fill="${style.body}" stroke="#7196ae" stroke-width=".8"/><g clip-path="url(#mold)"><g clip-path="url(#shoulder)">${ribs}</g>${rings}<path d="M21 444q17 9 26 44m17-56q16 27 15 61m15-52q8 10 12 42" fill="none" stroke="#fff" stroke-opacity=".43" stroke-width="5"/><rect width="140" height="500" fill="url(#shine)"/><g transform="translate(8.5 ${top}) scale(.5125 ${(bottom-top)/104})">${bottleLabel(item,style)}</g></g><path d="${neckRing}" fill="#a7c9dd"/><path d="${cap}" fill="${style.cap}"/><rect width="140" height="46" clip-path="url(#cap)" fill="url(#shine)"/>`)
  }
  if (item.kind === 'jar') return svg(240,218,`<defs><clipPath id="jar"><rect x="10" y="37" width="220" height="170" rx="28"/></clipPath></defs><g clip-path="url(#jar)"><rect width="240" height="218" fill="${style.body}"/><path d="M0 53h240m-240 8h240" stroke="#f7d48d" stroke-width="3"/><g transform="translate(0 80)">${jarLabel(style)}</g><rect width="240" height="218" fill="url(#shine)"/></g><rect x="8" y="17" width="224" height="32" rx="9" fill="${style.cap}"/><rect x="8" y="17" width="224" height="32" rx="9" fill="url(#shine)"/>`)
  if (item.kind === 'bar') {
    const cut = 'M0 2l4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2v24q-7 22-7 46l1 178q0 24 6 46v25H0v-25q7-23 7-46L8 70Q8 45 0 24Z'
    return svg(100,320,`<defs><clipPath id="barWrap"><path d="${cut}"/></clipPath></defs><g clip-path="url(#barWrap)">${barLabel(item,style)}</g>`)
  }
  if (item.id === 'k-mix') {
    const placements = [[61,3,110,168],[8,58,109,169],[104,99,91,142]]
    return svg(206,246, kurutArtDefs + kurutMixItems.map((pack, index) => {
      const [x,y,width,height] = placements[index]
      return `<svg x="${x}" y="${y}" width="${width}" height="${height}" viewBox="0 0 180 280"><defs><clipPath id="mixWrap${index}"><path d="${kurutContour}"/></clipPath></defs><g clip-path="url(#mixWrap${index})">${wrapperLabel(pack,packStyle(pack))}</g></svg>`
    }).join(''))
  }
  return svg(180,280,`<defs><clipPath id="kurutWrap"><path d="${kurutContour}"/></clipPath></defs>${kurutArtDefs}<g clip-path="url(#kurutWrap)">${wrapperLabel(item,style)}</g>`)
}
