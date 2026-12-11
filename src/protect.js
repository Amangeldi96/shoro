// Block the existing copying shortcuts and show a notice when printing.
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
    if (mod && e.shiftKey && k === 's') return
    const copyish = mod && ['c', 'x', 'v', 'a', 's', 'u', 'p'].includes(k)
    if (devtools || copyish) {
      e.preventDefault()
      e.stopPropagation()
    }
  }
  window.addEventListener('keydown', onKeyDown, true)

  return () => {
    blocked.forEach((ev) => document.removeEventListener(ev, block, true))
    window.removeEventListener('keydown', onKeyDown, true)
    shield.remove()
  }
}
