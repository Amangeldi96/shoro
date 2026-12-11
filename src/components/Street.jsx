import { useEffect } from 'react'
import Icon from './Icon.jsx'
import streetUrl from '../assets/street.webp'
import { initStreet } from '../three/street.js'

const flavors = [
  { name: 'Максым', color: '#ec352b' },
  { name: 'Чалап', color: '#298ee7' },
  { name: 'Квас', color: '#a26440' },
]

// Street culture photo plus the interactive 3D barrels (driven by initStreet()).
export default function Street() {
  useEffect(() => initStreet(), [])

  return (
    <section id="street" className="street-v4">
      <div className="street-v4-head">
        <div className="street-v4-kicker"><i></i> ШОРО / КӨЧӨ МАДАНИЯТЫ</div>
        <div className="street-v4-headdesc">
          <h2 data-fit>Көчөнүн<br /><em>өз даамы.</em></h2>
          <p>Кызыл чатыр. Жылуу маанай. Кыргызстандын тааныш даамдары.<br />Салтты жаңы визуалдык дүйнөдө көр.</p>
        </div>
      </div>

      <div className="street-photo" id="streetPhoto">
        <img
          src={streetUrl}
          alt="Шоро көчө күркөсүнүн жаңы реалисттик концепти: эки сатуучу, кызыл чатыр жана Максым, Чалап, Квас бачоктору"
          loading="lazy"
        />
        <div className="street-photo-tag"><i></i> VISUAL CONCEPT · 01</div>
        <div className="street-photo-caption">
          <div><span>ШААРДЫН ДААМЫ</span><strong>Бир стакан — бир эскерүү.</strong></div>
          <a href="#street3d">3D көрүү <Icon name="arrow-down" /></a>
        </div>
      </div>

      <section className="street-3d-v4" id="street3d">
        <div className="street-3d-header">
          <div><span>02 / 3D ДИЗАЙН</span><h3 data-fit>Тааныш бачоктор.<br />Жаңы мүнөз.</h3></div>
          <p>Үч чоң бачокту каалаган тарапка айлантып көр. Каптын дизайны жана формасы өзүнчө моделденген.</p>
        </div>
        <div id="streetViewer" className="street-3d-stage">
          <div className="street-3d-rings"></div>
          <div className="street-3d-label" id="streetStatus"><i></i> 3D МОДЕЛЬ</div>
          <canvas id="streetCanvas" aria-label="Айлануучу үч Шоро бачогунун 3D модели"></canvas>
          <div className="street-3d-fallback" id="streetFallback">
            <img src={streetUrl} alt="Бачоктордун реалисттик дизайн концепти" />
          </div>
          <div className="street-3d-controls">
            <button id="streetOrbit" aria-pressed="true"><Icon name="pause" /> Авто</button>
            <button id="streetReset"><Icon name="reset" /> Баштапкы көрүнүш</button>
          </div>
          <div className="street-3d-hint"><Icon name="arrow-left" /> Сүйрөп айлант <Icon name="arrow-right" /></div>
        </div>
        <div className="street-3d-bottom">
          <div><strong id="streetMessage">Үч улуттук даам.</strong><span>Виртуалдуу дизайн көрсөтүүсү</span></div>
          <div className="street-v4-flavors">
            {flavors.map((f, i) => (
              <button key={f.name} data-street={i} style={{ '--drink': f.color }}><i></i>{f.name}</button>
            ))}
            <button id="streetPour" className="street-pour">Куюп көр <Icon name="arrow-up-right" /></button>
          </div>
        </div>
      </section>
    </section>
  )
}
