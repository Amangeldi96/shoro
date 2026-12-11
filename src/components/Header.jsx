import { useEffect, useRef, useState } from 'react'
import Icon from './Icon.jsx'
import logoUrl from '../assets/logo.png'

const LINKS = [
  { href: '#hero', label: 'Башкы бет', note: '3D бөтөлкөлөр' },
  { href: '#catalog', label: 'Суусундуктар', note: '9 даам' },
  { href: '#collection', label: 'Коллекция', note: 'Салттан жаралган' },
  { href: '#street', label: 'Көчө бурчу', note: 'Бачоктор · 3D' },
  { href: '#products', label: 'Продукция', note: 'Legend · Момо · Курут' },
  { href: '#merch', label: 'Мерч', note: 'Дроп 01', hot: true },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const scrollY = useRef(0)

  // Lock the page under the menu. position:fixed on body is the only lock iOS Safari respects;
  // the scroll position is remembered and restored on close.
  useEffect(() => {
    const html = document.documentElement
    const body = document.body
    if (open) {
      scrollY.current = window.scrollY
      html.classList.add('menu-open')
      body.style.top = `-${scrollY.current}px`
      const onKey = (e) => e.key === 'Escape' && setOpen(false)
      window.addEventListener('keydown', onKey)
      return () => window.removeEventListener('keydown', onKey)
    }
    if (html.classList.contains('menu-open')) {
      html.classList.remove('menu-open')
      body.style.top = ''
      window.scrollTo({ top: scrollY.current, behavior: 'instant' })
    }
  }, [open])

  // Close the menu first, then scroll — scrolling while the page is locked does nothing on iOS.
  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const target = document.querySelector(href)
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        history.replaceState(null, '', href)
      }),
    )
  }

  return (
    <>
      <header>
        <a className="logo-link" href="#hero" onClick={(e) => go(e, '#hero')}>
          <img className="logo" src={logoUrl} alt="Шоро" />
          <span className="logo-caption">Кыргызстандын<br />даамы</span>
        </a>
        <nav>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className={l.hot ? 'nav-hot' : undefined}>{l.label}</a>
          ))}
        </nav>
        <span className="concept"><i></i> SHORO / 2026</span>

        <button
          type="button"
          className={'burger' + (open ? ' is-open' : '')}
          aria-label={open ? 'Менюну жабуу' : 'Менюну ачуу'}
          aria-expanded={open}
          aria-controls="mobileMenu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="burger-label">{open ? 'Жабуу' : 'Меню'}</span>
          <span className="burger-icon"><i></i><i></i></span>
        </button>
      </header>

      <div id="mobileMenu" className={'mmenu' + (open ? ' is-open' : '')} aria-hidden={!open} inert={open ? undefined : ''}>
        <div className="mmenu-word" aria-hidden="true">ШОРО</div>
        <div className="mmenu-tape" aria-hidden="true">
          <span>{[0, 1].map((r) => ['ЖАҢЫ ДЕМ', 'ДРОП 01', 'ШОРО МУУНУ'].map((w) => (<b key={r + w}>{w} <Icon name="spark" /> </b>)))}</span>
        </div>

        <ol>
          {LINKS.map((l, k) => (
            <li key={l.href} style={{ '--k': k }}>
              <a href={l.href} onClick={(e) => go(e, l.href)} className={l.hot ? 'is-hot' : undefined}>
                <small>{String(k + 1).padStart(2, '0')}</small>
                <span className="mmenu-text">
                  {l.label}
                  <b>{l.note}</b>
                </span>
                {l.hot ? <em>NEW</em> : <span className="mmenu-arrow" aria-hidden="true"><Icon name="arrow-up-right" /></span>}
              </a>
            </li>
          ))}
        </ol>

        <a className="mmenu-cta" href="#catalog" onClick={(e) => go(e, '#catalog')}>
          Даамыңды тап <Icon name="arrow-right" size="1.3em" />
        </a>
        <p className="mmenu-foot">Кыргызстандын даамы · SHORO / 2026</p>
      </div>
    </>
  )
}
