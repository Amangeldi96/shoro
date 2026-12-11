import { useEffect } from 'react'
import Icon from './Icon.jsx'
import { initHero } from '../three/hero.js'
import './detail.css'

// Hero bottle (360° three.js viewer), flavour selector and details dialog.
// Text, buttons and colours here are driven by initHero(), as in the original page.
export default function Hero() {
  useEffect(() => initHero(), [])

  return (
    <>
      <section id="hero" className="hero">
        <div className="copy">
          <div className="eyebrow">9 ДААМ · БИР МУРАС</div>
          <h1 id="name" data-fit>МАКСЫМ</h1>
          <div className="subtitle" id="subtitle">Салттын жаңы деми.</div>
          <p className="desc" id="desc"></p>
          <div className="actions">
            <button className="primary" id="details">Суусундук тууралуу <span><Icon name="arrow-up-right" /></span></button>
          </div>
          <div className="meta">
            <span><strong>360°</strong>3D көрүү</span>
            <span><strong>09</strong>Өзгөчө дизайн</span>
            <span><strong>KG</strong>Дизайн концепти</span>
          </div>
        </div>
        <div className="product-stage" id="viewer">
          <div className="halo"></div>
          <div className="stage-grid"></div>
          <div className="orb"></div>
          <div className="orbit-dots"></div>
          <div className="stage-word" id="word">МАКСЫМ</div>
          <div className="stage-index"><strong id="index">04</strong> / 09</div>
          <span className="stage-caption">SHORO / MOTION SERIES</span>
          <span className="stage-hint">360° / БӨТӨЛКӨНҮ СҮЙРӨ</span>
          <div className="loading" id="loading">3D жүктөлүүдө…</div>
          <canvas id="stage" aria-label="360 градуста айлануучу бөтөлкө"></canvas>
          <canvas id="fallback" className="fallback"></canvas>
          <div className="switch-flash" id="flash"></div>
          <div className="stage-arrows">
            <button id="stagePrev" aria-label="Мурунку суусундук"><Icon name="arrow-left" /></button>
            <button id="stageNext" aria-label="Кийинки суусундук"><Icon name="arrow-right" /></button>
          </div>
          <div className="stage-controls">
            <button id="front" aria-pressed="false">Алды</button>
            <button id="back" aria-pressed="false">Арты</button>
            <button id="auto" aria-pressed="true"><Icon name="pause" /> Авто</button>
          </div>
        </div>
      </section>

      <section id="catalog">
        <div className="catalog-top">
          <h2>ДААМДЫ ТАНДА</h2>
          <div className="nav-buttons">
            <button id="prev" aria-label="Мурунку"><Icon name="chevron-left" /></button>
            <button id="next" aria-label="Кийинки"><Icon name="chevron-right" /></button>
          </div>
        </div>
        <div className="selector" id="selector"></div>
      </section>

      {/* Drink details — filled and animated by three/detail.js */}
      <dialog id="dialog" className="detail" aria-labelledby="dName">
        <div className="detail-stage">
          <div className="detail-word" id="dWord" aria-hidden="true"></div>
          <div className="detail-orbit" aria-hidden="true"></div>
          <canvas id="dCanvas" aria-label="Суусундуктун айлануучу 3D бөтөлкөсү"></canvas>
          <span className="detail-hint"><Icon name="arrow-left" /> Сүйрөп айлант <Icon name="arrow-right" /></span>
        </div>

        <div className="detail-info">
          <div className="d-anim d-eyebrow"><i></i> ШОРО · <span id="dIndex">04 / 09</span></div>
          <h2 className="d-anim d-name" id="dName">Максым</h2>
          <p className="d-anim d-tag" id="dTag"></p>
          <p className="d-anim d-desc" id="dDesc"></p>

          <dl className="d-anim d-facts">
            <div><dt>Форма</dt><dd id="dShape"></dd></div>
            <div><dt>Мотив</dt><dd id="dMotif"></dd></div>
          </dl>

          <p className="d-anim d-note">
            Бул — оригиналдуу коллекциянын негизинде жасалган көз карандысыз дизайн концепти.
            Курамы, көлөмү жана сактоо шарттары оригиналдуу таңгактан текшерилет.
          </p>

          <div className="d-anim d-nav">
            <button id="dPrev" aria-label="Мурунку суусундук"><Icon name="arrow-left" /> Мурунку</button>
            <button id="dNext" aria-label="Кийинки суусундук">Кийинки <Icon name="arrow-right" /></button>
          </div>
        </div>

        <button className="detail-close" id="close" aria-label="Жабуу"><Icon name="close" stroke={2.4} /></button>
      </dialog>
    </>
  )
}
