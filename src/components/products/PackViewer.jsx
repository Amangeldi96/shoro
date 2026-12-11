import { useEffect, useRef, useState } from 'react'
import { kurutMixItems, packLabel, packPreview } from '../../three/packArt.js'

export default function PackViewer({ item }) {
  const host = useRef(null)
  const canvas = useRef(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const element = host.current
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    let disposed = false
    let scene
    let frame = 0
    let loading = false
    let visible = false
    let x = 0
    let y = 0
    let targetX = 0
    let targetY = 0

    function render() {
      frame = 0
      x += (targetX - x) * .18
      y += (targetY - y) * .18
      const moving = Math.abs(targetX - x) + Math.abs(targetY - y) > .0002
      if (!moving) {
        x = targetX
        y = targetY
      }
      if (scene) scene.draw(x, y)
      else {
        element.style.setProperty('--pack-x', x * 50 + '%')
        element.style.setProperty('--pack-y', -y * 50 + '%')
      }
      if (moving) requestRender()
    }

    function requestRender() {
      if (visible && !disposed && !frame) frame = requestAnimationFrame(render)
    }

    function reset() {
      targetX = 0
      targetY = 0
      if (motion.matches) {
        x = 0
        y = 0
      }
      requestRender()
    }

    function follow(event) {
      if (event.pointerType !== 'mouse' || motion.matches) return
      const bounds = element.getBoundingClientRect()
      targetX = ((event.clientX - bounds.left) / bounds.width - .5) * .06
      targetY = (.5 - (event.clientY - bounds.top) / bounds.height) * .035
      requestRender()
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (!visible) {
        cancelAnimationFrame(frame)
        frame = 0
        targetX = targetY = x = y = 0
        return
      }
      requestRender()
      if (loading) return
      loading = true
      const packs = item.id === 'k-mix' ? kurutMixItems : [item]
      const artwork = Promise.all(packs.map(async (pack) => {
        const image = new Image()
        image.src = packLabel(pack)
        await image.decode()
        return image
      }))
      Promise.all([import('../../three/packs.js'), artwork]).then(([module, images]) => {
        if (disposed) return
        scene = module.createPackScene(canvas.current, element, item, images.length === 1 ? images[0] : images, requestRender)
        scene.draw(x, y)
        setStatus('ready')
      }).catch((error) => {
        if (disposed) return
        setStatus('fallback')
        console.warn('Product 3D preview unavailable', error)
      })
    })
    observer.observe(element)
    element.addEventListener('pointermove', follow)
    element.addEventListener('pointerleave', reset)
    motion.addEventListener('change', reset)

    return () => {
      disposed = true
      observer.disconnect()
      cancelAnimationFrame(frame)
      element.removeEventListener('pointermove', follow)
      element.removeEventListener('pointerleave', reset)
      motion.removeEventListener('change', reset)
      scene?.dispose()
    }
  }, [item])

  return (
    <div className="prod-model" ref={host}>
      {status === 'fallback' && <img className="prod-model-fallback" src={packPreview(item)} alt={item.name} />}
      <canvas ref={canvas} className={status === 'ready' ? 'is-ready' : ''} aria-hidden={status !== 'ready'} role="img" aria-label={item.name + ' — 3D модель'} />
    </div>
  )
}
