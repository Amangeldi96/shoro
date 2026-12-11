import collectionUrl from '../assets/collection.webp'

export default function Collection() {
  return (
    <section className="collection" id="collection">
      <div>
        <div className="eyebrow">ОРИГИНАЛДУУ КОЛЛЕКЦИЯ</div>
        <h2 data-fit>Салттан жаралган.<br />Жаңыча көрүнүш.</h2>
        <p>
          Шоронун сүрөттөгү тогуз суусундугу жаңы визуалдык стилде: күчтүү түстөр, кыргыз
          оймо-чиймелеринен шыктанган формалар жана 360° интерактивдүү көрсөтүү.
        </p>
      </div>
      <img src={collectionUrl} alt="Шоронун оригиналдуу тогуз бөтөлкөсү" loading="lazy" />
    </section>
  )
}
