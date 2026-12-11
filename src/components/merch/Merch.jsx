import { useState } from 'react'
import Icon from '../Icon.jsx'
import capUrl from '../../assets/merch/shoro-cap.webp'
import teeUrl from '../../assets/merch/shoro-tee.webp'
import hoodieUrl from '../../assets/merch/shoro-hoodie.webp'
import './merch.css'

// The photos are red. Other flavour colours are made by rotating the hue,
// which keeps the white logo white.
const COLORS = [
  { name: 'Максым', swatch: '#d1302a', accent: '#ffd27d', filter: 'none' },
  { name: 'Бозо', swatch: '#e0702a', accent: '#ffe2a8', filter: 'hue-rotate(24deg) saturate(1.1) brightness(1.08)' },
  { name: 'Чалап', swatch: '#1f63c4', accent: '#9cc7ff', filter: 'hue-rotate(215deg) saturate(.95)' },
  { name: 'Чалап · 2', swatch: '#0a95bb', accent: '#9ff0ff', filter: 'hue-rotate(190deg) saturate(.95)' },
  { name: 'Жарма', swatch: '#2a8a45', accent: '#bdf0a4', filter: 'hue-rotate(130deg) saturate(.8) brightness(.9)' },
  { name: 'Таң', swatch: '#7a55c2', accent: '#d6c4ff', filter: 'hue-rotate(282deg) saturate(.62) brightness(1.06)' },
]

const ITEMS = [
  {
    id: 'hoodie',
    kind: 'Толстовка',
    title: 'Шоро Classic Hoodie',
    note: 'Oversize · жылуу флис · капюшон',
    badge: 'LIMITED',
    img: hoodieUrl,
    color: 0,
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    wide: true,
  },
  {
    id: 'tee',
    kind: 'Футболка',
    title: 'Шоро Classic Tee',
    note: '100% пахта · классикалык кесим',
    badge: 'ДРОП 01',
    img: teeUrl,
    color: 0,
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'cap',
    kind: 'Кепка',
    title: 'Шоро Classic Cap',
    note: 'Сайма логотип · бир өлчөм',
    badge: 'NEW',
    img: capUrl,
    color: 0,
    sizes: ['ONE SIZE'],
  },
]

function MerchCard({ item }) {
  const [color, setColor] = useState(item.color)
  const [size, setSize] = useState(item.sizes.length > 1 ? 'L' : item.sizes[0])
  const [liked, setLiked] = useState(false)
  const c = COLORS[color]

  return (
    <article className={'merch-card' + (item.wide ? ' merch-card--wide' : '')} style={{ '--fabric': c.swatch, '--pop': c.accent }}>
      <div className="merch-stage">
        <span className="merch-badge">{item.badge}</span>
        <div className="merch-art" key={item.id + color}>
          <img
            className={'merch-photo merch-photo--' + item.id}
            src={item.img}
            alt={item.kind + ' — ' + c.name}
            style={{ filter: c.filter }}
            draggable="false"
          />
        </div>
      </div>

      <div className="merch-info">
        <div className="merch-kind">{item.kind}</div>
        <h3>{item.title}</h3>
        <p>{item.note}</p>

        <div className="merch-row">
          <div className="merch-swatches" role="radiogroup" aria-label="Түсү">
            {COLORS.map((col, i) => (
              <button
                key={col.name}
                role="radio"
                aria-checked={i === color}
                aria-label={col.name}
                title={col.name}
                style={{ '--sw': col.swatch }}
                onClick={() => setColor(i)}
              />
            ))}
          </div>
          <span className="merch-colorname">{c.name}</span>
        </div>

        <div className="merch-sizes" role="radiogroup" aria-label="Өлчөмү">
          {item.sizes.map((s) => (
            <button key={s} role="radio" aria-checked={s === size} onClick={() => setSize(s)}>{s}</button>
          ))}
        </div>

        <button className={'merch-want' + (liked ? ' is-on' : '')} onClick={() => setLiked(!liked)}>
          {liked ? <><Icon name="check" stroke={2.6} /> Белгиленди</> : <>Мага да керек <Icon name="arrow-up-right" /></>}
        </button>
      </div>
    </article>
  )
}

export default function Merch() {
  return (
    <section id="merch" className="merch">
      <div className="shell">
        <div className="merch-content">
          <div className="merch-head">
            <div className="merch-kicker"><i></i> ШОРО / МЕРЧ · ДРОП 01</div>
            <div className="merch-headrow">
              <h2 data-fit>Улуттук мүнөз.<br /><em>Заманбап стиль.</em></h2>
              <p>
                Бөтөлкөдөгү түстөр эми көчөдө. Кепка, футболка жана толстовка — ар бири даамдардын
                өңүндө. Түсүн тандап көр.
              </p>
            </div>
          </div>

          <div className="merch-grid">
            {ITEMS.map((item) => (
              <MerchCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>

      <div className="merch-strip" aria-hidden="true">
        <span>ШОРО МУУНУ</span>
        <span>ШОРО МУУНУ</span>
        <span>ШОРО МУУНУ</span>
      </div>
      <p className="merch-note">Дизайн концепти · сатыкта жок · баалары азырынча белгисиз</p>
    </section>
  )
}
