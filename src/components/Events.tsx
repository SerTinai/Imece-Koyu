import '../styles/Events.css'

const categories = [
  { icon: '🗓️', title: 'Doğa', detail: 'Etkinlikleri' },
  { icon: '👥', title: 'Topluluk', detail: 'Etkinlikleri' },
  { icon: '🎨', title: 'Atölye', detail: 'Çalışmaları' },
  { icon: '⛺', title: 'Festivaller', detail: '' },
]

const events = [
  {
    image: '/images/events/dogal-hasat.jpg',
    alt: 'Doğal hasat etkinliği',
    date: '15',
    month: 'Kasım',
    title: 'Doğal Hasat',
    description: 'Doğanın bereketini birlikte kutluyoruz.',
  },
  {
    image: '/images/events/yildizlar-altinda-kamp.jpg',
    alt: 'Yıldızlar altında kamp',
    date: '22-23',
    month: 'Kasım',
    title: 'Yıldızlar Altında Kamp',
    description: 'Doğayla baş başa, yıldızların altında unutulmaz bir deneyim.',
  },
  {
    image: '/images/events/seramik-atolye.jpg',
    alt: 'Seramik atölyesi',
    date: '29',
    month: 'Kasım',
    title: 'Seramik Atölye',
    description: 'Toprağın sanatla buluştuğu özel bir atölye.',
  },
]

function Events() {
  return (
    <section className="events-section" id="etkinlikler">
      <div className="events-hero">
        <div className="events-copy">
          <div className="events-title-label">
            <span />
            İMECE KÖYÜ
            <span />
          </div>

          <h2>
            <span className="events-title-leaf">🌿</span>
            Etkinlikler
          </h2>

          <p>
            Doğanın kalbinde, yıl boyunca süren
            <br />
            <strong>özel etkinliklerle</strong> hayatın tadını çıkarın.
          </p>

          <div className="events-categories">
            {categories.map((category) => (
              <div className="events-category" key={category.title}>
                <span>{category.icon}</span>
                <p>{category.title}<br />{category.detail}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="events-hero-image" />
      </div>

      <div className="events-lower">
        <div className="events-grid">
          {events.map((event) => (
            <article className="event-card" key={event.title}>
              <img src={event.image} alt={event.alt} />

              <div className="event-card-content">
                

                <h3>{event.title}</h3>
                <p>{event.description}</p>

                <a href="#iletisim" className="event-detail-link">
                  Detayları Gör <span>➜</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <aside className="upcoming-events">
          <h3><span>🌿</span> Yaklaşan Etkinlikler</h3>

          <div className="upcoming-event-list">
            {events.map((event) => (
              <div className="upcoming-event" key={event.title}>
                <span className="upcoming-event-dot" />
                <p>
                  <strong>{event.date} {event.month}</strong>
                  <br />
                  {event.title}
                </p>
              </div>
            ))}
          </div>

          <a href="#iletisim" className="all-events-link">
            🗓️ Tüm Etkinlikleri Gör <span>→</span>
          </a>
        </aside>
      </div>

      <div className="events-slogan">
        <span />
        Doğada kal, etkinliklerle yaşa...
        <span />
      </div>
    </section>
  )
}

export default Events
