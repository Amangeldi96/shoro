// Content protection — a strong deterrent, not a guarantee.
// A browser must download the page to show it, and screenshots are taken by the
// operating system, so nothing here can make copying truly impossible.
//
// What it does:
//  • no text selection, copy, cut, paste, right-click menu, dragging images out
//  • blocks Ctrl/Cmd + C X V A S U P and the dev-tools shortcuts (F12, Ctrl+Shift+I/J/C/K)
//  • PrintScreen: wipes the clipboard and flashes a cover over the page
//  • when the window loses focus (snipping tools, switching apps) the page is covered
//  • printing shows nothing (see theme.css @media print)

const SHIELD_CLASS = 'is-shielded'

function makeShield() {
  const el = document.createElement('div')
  el.className = 'shield'
  el.setAttribute('aria-hidden', 'true')
  el.innerHTML = '<span>ШОРО</span><small>Мазмун корголгон</small>'
  document.body.append(el)
  return el
}

export function protectContent() {
  const shield = makeShield()
  const root = document.documentElement
  let flashTimer = 0

  const cover = () => root.classList.add(SHIELD_CLASS)
  const uncover = () => root.classList.remove(SHIELD_CLASS)
  const flash = () => {
    cover()
    clearTimeout(flashTimer)
    flashTimer = setTimeout(() => { if (document.hasFocus()) uncover() }, 1500)
  }
  const wipeClipboard = () => {
    try { navigator.clipboard?.writeText('') } catch { /* not allowed — ignore */ }
  }

  const block = (e) => e.preventDefault()
  const blocked = ['copy', 'cut', 'paste', 'contextmenu', 'dragstart', 'selectstart']
  blocked.forEach((ev) => document.addEventListener(ev, block, true))

  const onKeyDown = (e) => {
    const k = (e.key || '').toLowerCase()
    const mod = e.ctrlKey || e.metaKey
    const devtools =
      k === 'f12' ||
      (mod && e.shiftKey && ['i', 'j', 'c', 'k'].includes(k)) ||
      (e.metaKey && e.altKey && ['i', 'j', 'c', 'u'].includes(k))
    const copyish = mod && ['c', 'x', 'v', 'a', 's', 'u', 'p'].includes(k)
    if (devtools || copyish) {
      e.preventDefault()
      e.stopPropagation()
    }
    if (k === 'printscreen') { wipeClipboard(); flash() }
  }
  // Windows only reports PrintScreen on key-up.
  const onKeyUp = (e) => {
    if ((e.key || '').toLowerCase() === 'printscreen') { wipeClipboard(); flash() }
  }
  window.addEventListener('keydown', onKeyDown, true)
  window.addEventListener('keyup', onKeyUp, true)

  // Snipping tools (Win+Shift+S, macOS screenshot UI) and app switching take focus away.
  const onBlur = () => cover()
  const onFocus = () => uncover()
  const onVisibility = () => (document.hidden ? cover() : uncover())
  window.addEventListener('blur', onBlur)
  window.addEventListener('focus', onFocus)
  document.addEventListener('visibilitychange', onVisibility)

  const onBeforePrint = () => cover()
  const onAfterPrint = () => uncover()
  window.addEventListener('beforeprint', onBeforePrint)
  window.addEventListener('afterprint', onAfterPrint)

  return () => {
    blocked.forEach((ev) => document.removeEventListener(ev, block, true))
    window.removeEventListener('keydown', onKeyDown, true)
    window.removeEventListener('keyup', onKeyUp, true)
    window.removeEventListener('blur', onBlur)
    window.removeEventListener('focus', onFocus)
    document.removeEventListener('visibilitychange', onVisibility)
    window.removeEventListener('beforeprint', onBeforePrint)
    window.removeEventListener('afterprint', onAfterPrint)
    clearTimeout(flashTimer)
    uncover()
    shield.remove()
  }
}
