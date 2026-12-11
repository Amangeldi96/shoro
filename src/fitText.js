// Shrinks every [data-fit] heading so each of its lines stays on one row.
// The CSS font-size is the maximum; we only ever scale down from it.
function fit(el) {
  el.style.fontSize = ''
  const max = parseFloat(getComputedStyle(el).fontSize)
  const room = el.clientWidth
  const need = el.scrollWidth
  if (room > 0 && need > room) {
    el.style.fontSize = Math.floor(max * (room / need) * 0.98 * 10) / 10 + 'px'
  }
}

export function fitHeadings() {
  const els = [...document.querySelectorAll('[data-fit]')]
  let frame = 0
  const run = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => els.forEach(fit))
  }
  const ro = new ResizeObserver(run)
  const mo = new MutationObserver(run)
  els.forEach((el) => {
    ro.observe(el.parentElement)
    mo.observe(el, { childList: true, characterData: true, subtree: true })
  })
  document.fonts?.ready.then(run)
  run()
  return () => {
    cancelAnimationFrame(frame)
    ro.disconnect()
    mo.disconnect()
  }
}
