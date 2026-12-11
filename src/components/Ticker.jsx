import Icon from './Icon.jsx'
const words = ['Максым', 'Чалап', 'Бозо', 'Квас', 'Жарма', 'Таң', 'Аралаш', 'Чычырканак']

// Running strip of flavour names between the hero and the catalogue.
export default function Ticker() {
  const row = words.flatMap((w) => [<b key={w}>{w}</b>, <i key={w + '-dot'}><Icon name="spark" /></i>])
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        <span>{row}</span>
        <span>{row}</span>
      </div>
    </div>
  )
}
