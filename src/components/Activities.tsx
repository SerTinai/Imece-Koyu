
import '../styles/Activities.css'

const activities = [
  {
    number: '01',
    icon: '♧',
    title: 'Tarım & Doğal Yaşam',
    image: '/images/activities/tarim.jpg',
    description: 'Toprağın bereketini birlikte keşfedelim, sürdürülebilir tarımı öğrenelim.',
  },
  {
    number: '02',
    icon: '</>',
    title: 'Eğitimler',
    image: '/images/activities/egitimler.jpg',
    description: 'Yazılım ve teknoloji, doğa ve yaşam odaklı eğitimlerle geleceğe hazırlanın.',
  },
  {
    number: '03',
    icon: '◉',
    title: 'Sanat Atölyeleri',
    image: '/images/activities/sanat.jpg',
    description: 'Yaratıcılığınızı doğayla buluşturun, sanatla ifade edin.',
  },
  {
    number: '04',
    icon: '✿',
    title: 'Yoga & Meditasyon',
    image: '/images/activities/yoga.jpg',
    description: 'Zihin ve beden dengenizi doğanın huzurunda bulun.',
  },
  {
    number: '05',
    icon: '△',
    title: 'Doğa Kampları',
    image: '/images/activities/kamp.jpg',
    description: 'Şehrin stresinden uzaklaşın, doğanın kucağında yenilenin.',
  },
  {
    number: '06',
    icon: '↗',
    title: 'Kişisel Gelişim',
    image: '/images/activities/gelisim.jpg',
    description: 'Kendinizi keşfedin, potansiyelinizi ortaya çıkarın.',
  },
]

export default function Activities() {
  return (
    <section className="activities-section" id="faaliyetler">
      <div className="activities-content">
        <div className="activities-heading">
          <span className="activities-label">İMECE KÖYÜ</span>

          <h2>
            <span className="activities-leaf">🌿</span>
            Faaliyetler
          </h2>

          <p className="activities-intro">
            Doğayla iç içe, üretimle güçlenen, öğrenmeyle zenginleşen
            <br />
            bir yaşam için birbirinden özel faaliyetler sizi bekliyor.
          </p>
        </div>

        <div className="activities-grid">
          {activities.map((activity) => (
            <article className="activity-card" key={activity.number}>
              <img
                className="activity-image"
                src={activity.image}
                alt={activity.title}
              />

              <div className="activity-info">
                <span className="activity-number">{activity.number}</span>
                <span className="activity-icon">{activity.icon}</span>
                <h3>{activity.title}</h3>
                <p>{activity.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="activities-slogan">
          <span>Birlikte Üret, Birlikte Yaşa, Kendini Keşfet.</span>
        </div>
      </div>

      <div className="activities-next" aria-hidden="true">
        <span className="activities-down">⌄</span>
        <span>Diğer<br />Faaliyetler</span>
        <i />
      </div>
    </section>
  )
}
