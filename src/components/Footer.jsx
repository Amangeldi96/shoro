import Icon from './Icon.jsx'

function StreetEnd() {
  return (
    <section className="street-v4-end">
      <span>ШОРО / DESIGN CONCEPT</span>
      <h2 data-fit>Өзүбүздүн даам.<br /><em>Өзүбүздүн мүнөз.</em></h2>
      <a href="#hero">Жогору <Icon name="arrow-up" /></a>
    </section>
  )
}

export default function Footer() {
  return (
    <footer className="site-footer">
      <StreetEnd />
      <div className="site-footer-meta">
        <div className="shell">
          <div className="foot">
            <span>Шоро · көз карандысыз дизайн концепти</span>
            <span>Маалымат жана этикеткалар расмий эмес.</span>
            <a href="#hero">Жогору <Icon name="arrow-up" /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
