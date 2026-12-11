import { useState } from 'react'
import Icon from '../Icon.jsx'
import PackViewer from './PackViewer.jsx'
import { packPreview } from '../../three/packArt.js'
import './products.css'

const CATS = [
  {
    id: 'water',
    tab: 'Суу',
    title: 'Legend',
    kicker: 'Тянь-Шандын суусу',
    lead: 'Тоонун таза суусу — газсыз, спорт жана түнкү версиялары, жемиш даамдары менен.',
    word: 'LEGEND',
    glow: '#3f8cff',
    items: [
      { id: 'w-classic', name: 'Legend Classic', note: 'Газсыз ичүүчү суу', size: '1,5 л', tags: ['Газсыз', 'Тянь-Шань'], kind: 'bottle' },
      { id: 'w-sport', name: 'Legend Sport', note: 'Спорт капкагы менен', size: '0,5 л', tags: ['Машыгууга', 'Спорт капкак'], kind: 'bottle' },
      { id: 'w-night', name: 'Legend Night', note: 'Түнкү чектелген чыгарылыш', size: '0,5 л', tags: ['Limited', 'Газдалган'], kind: 'bottle' },
      { id: 'w-mango', name: 'Манго · маракуйя', note: 'Жемиш даамы менен суу', size: '1 л', tags: ['Жемиш даамы', 'Газсыз'], kind: 'bottle' },
      { id: 'w-straw', name: 'Кулпунай', note: 'Жеңил кулпунай даамы', size: '0,5 л', tags: ['Жемиш даамы', 'Healthy'], kind: 'bottle' },
      { id: 's-straw', name: 'Legend Suiu', note: 'Кулпунай даамы менен суу', tags: ['Кулпунай'], kind: 'bottle' },
      { id: 'w-mint', name: 'Жалбыз', note: 'Сергитүүчү жалбыз даамы', size: '0,5 л', tags: ['Жемиш даамы', 'Сергек'], kind: 'bottle' },
    ],
  },
  {
    id: 'lemonade',
    tab: 'Лимонад',
    title: 'Legend Lemonade',
    kicker: 'Жакында · скоро',
    lead: 'Ачык түстөр, жаркыраган даамдар. Төрт лимонад — жакында текчелерде.',
    word: 'LEMONADE',
    glow: '#ff4f9a',
    items: [
      { id: 'l-barb', name: 'Барбарис · кулпунай', note: 'Газдалган лимонад', size: '1 л', tags: ['Жакында', 'Газдалган'], kind: 'bottle' },
      { id: 'l-duchess', name: 'Дюшес', note: 'Классикалык алмурут даамы', size: '1 л', tags: ['Жакында', 'Газдалган'], kind: 'bottle' },
      { id: 'l-passion', name: 'Маракуйя', note: 'Тропикалык даам', size: '1 л', tags: ['Жакында', 'Газдалган'], kind: 'bottle' },
      { id: 'l-snow', name: 'Снежок', note: 'Каймактуу ак лимонад', size: '1 л', tags: ['Жакында', 'Газдалган'], kind: 'bottle' },
    ],
  },
  {
    id: 'momo',
    tab: 'Момо',
    title: 'Момо',
    kicker: 'Пайдалуу батончиктер',
    lead: 'Момонун мөмө-жемиш жана протеин батончиктери.',
    word: 'МОМО',
    glow: '#a565ff',
    items: [
      { id: 'm-prune', name: 'Кара өрүк', note: 'Энерджи', size: '35 г', tags: ['Кантсыз', 'Глютенсиз', 'Vegan'], kind: 'bar' },
      { id: 'm-apricot', name: 'Өрүк · чиа', note: 'Фитнес', size: '35 г', tags: ['Кантсыз', 'Глютенсиз', 'Чиа уругу'], kind: 'bar' },
      { id: 'm-mulberry', name: 'Тут', note: 'Иммунитет', size: '35 г', tags: ['Кантсыз', 'Глютенсиз', 'Vegan'], kind: 'bar' },
      { id: 'm-choc', name: 'Шоколад · жер жаңгак', note: 'Протеин батончиги', size: '40 г', tags: ['Шоколад', 'Курма', 'Жер жаңгак'], kind: 'bar' },
      { id: 'm-berry', name: 'Мөмө-жемиш', note: 'Протеин батончиги', size: '40 г', tags: ['Мөмө-жемиш'], kind: 'bar' },
      { id: 'm-banana', name: 'Банан', note: 'Протеин батончиги', size: '40 г', tags: ['Банан'], kind: 'bar' },
      { id: 'm-fig', name: 'Анжир', note: 'Детокс', size: '35 г', tags: ['Кантсыз', 'Глютенсиз', 'Vegan'], kind: 'bar' },
    ],
  },
  {
    id: 'kurut',
    tab: 'Курут',
    title: 'Курут',
    kicker: 'Салттуу тамак-аш',
    lead: 'Чоң энелердин куруту — азыр ыңгайлуу пакетте. Кальцийге бай, жолго ыңгайлуу.',
    word: 'КУРУТ',
    glow: '#7cc8f0',
    items: [
      { id: 'k-classic', name: 'Курут классикалык', note: 'Ак, салттуу даам', size: '15 г', tags: ['Кальций', 'Салттуу'], kind: 'pack' },
      { id: 'k-color', name: 'Курутики', note: 'Түстүү курут', size: '50 г', tags: ['Кальций', 'Балдарга'], kind: 'pack' },
      { id: 'k-blue', name: 'Классикалык курут', note: 'Көк таңгак', size: '15 г', tags: ['Классикалык'], kind: 'pack' },
      { id: 'k-light', name: 'Курут Лайт', note: 'Жашыл таңгак', size: '15 г', tags: ['Лайт'], kind: 'pack' },
      { id: 'k-family', name: 'Классикалык курут · чоң таңгак', note: 'Ичинде өзүнчө таңгакталган куруттар', tags: ['Классикалык'], kind: 'pack' },
      { id: 'k-mix', name: 'Курут Микс', note: 'Классикалык, Лайт жана Курутики', size: '45 г', tags: ['3 таңгак'], kind: 'pack' },
    ],
  },
  {
    id: 'ghee',
    tab: 'Сары май',
    title: 'Сары май',
    kicker: 'Эритилген май · гхи',
    lead: '99,3% таза сары май. Кыргызстанда жасалган, 100% табигый.',
    word: 'САРЫ МАЙ',
    glow: '#ffc21a',
    items: [
      { id: 'g-ghee', name: 'Сары май гхи', note: 'Эритилген сары май', size: '200 г', tags: ['99,3%', '100% Natural', 'Made in KG'], kind: 'jar' },
    ],
  },
]

function PackThumbnail({ item }) {
  return <img className="pack-photo" src={packPreview(item)} alt="" />
}

export default function Products() {
  const [catId, setCatId] = useState('water')
  const cat = CATS.find((c) => c.id === catId)
  const [picked, setPicked] = useState({})
  const item = cat.items.find((i) => i.id === picked[catId]) || cat.items[0]
  const index = cat.items.indexOf(item)
  const pick = (id) => setPicked((previous) => ({ ...previous, [catId]: id }))
  const step = (direction) => {
    pick(cat.items[(index + direction + cat.items.length) % cat.items.length].id)
  }

  return (
    <section className="prod" id="products" style={{ '--p-glow': cat.glow }}>
      <div className="prod-head">
        <div>
          <div className="eyebrow">ШОРО / ПРОДУКЦИЯ</div>
          <h2 data-fit>Шоронун<br /><em>даамдары.</em></h2>
        </div>
        <p>Тянь-Шандын суусунан тартып Момо батончиктерине, курутка жана сары майга чейин.</p>
      </div>
      <div className="prod-tabs" role="group" aria-label="Продукция түрлөрү">
        {CATS.map((category) => (
          <button
            key={category.id}
            aria-pressed={category.id === catId}
            style={{ '--tab': category.glow }}
            onClick={() => setCatId(category.id)}
          >{category.tab}</button>
        ))}
      </div>

      <div className="prod-main">
        <div className="prod-stage">
          <div className="prod-word" aria-hidden="true">{cat.word}</div>
          <PackViewer key={item.id} item={item} />
          <div className="prod-count"><b>{String(index + 1).padStart(2, '0')}</b> / {String(cat.items.length).padStart(2, '0')}</div>
          {cat.items.length > 1 && (
            <div className="stage-arrows">
              <button onClick={() => step(-1)} aria-label="Мурунку продукт"><Icon name="arrow-left" /></button>
              <button onClick={() => step(1)} aria-label="Кийинки продукт"><Icon name="arrow-right" /></button>
            </div>
          )}
        </div>

        <div className="prod-info" key={item.id} aria-live="polite">
          <div className="prod-kicker">{cat.kicker}</div>
          <div className="prod-brand">{cat.title}</div>
          <h3>{item.name}</h3>
          <p className="prod-note">{item.note}{item.size && <> · <b>{item.size}</b></>}</p>
          <p className="prod-lead">{cat.lead}</p>
          <ul className="prod-tags">
            {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
          </ul>

          {cat.items.length > 1 && (
            <div className="prod-thumbs" role="group" aria-label={cat.title + ' түрлөрү'}>
              {cat.items.map((product) => (
                <button key={product.id} aria-pressed={product.id === item.id} onClick={() => pick(product.id)}>
                  <PackThumbnail item={product} />
                  <small>{product.name}</small>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
