import '../styles/Konaklama.css'

const accommodationOptions = [
  { image: '/images/konaklama-ahsap.jpg', alt: 'Ahşap evler' },
  { image: '/images/konaklama-cadir.jpg', alt: 'Çadır alanları' },
  { image: '/images/konaklama-karavan.jpg', alt: 'Karavan alanı' },
  { image: '/images/konaklama-grup.jpg', alt: 'Grup evleri' },
]

const benefits = [
  'Doğayla iç içe huzurlu ortam',
  'Konforlu konaklama imkânları',
  'Güvenli ve sakin yaşam alanı',
  'Her mevsim farklı deneyim',
]

function Konaklama() {
  return (
    <section className="accommodation-section" id="konaklama">
      <div className="accommodation-hero">
        <div className="accommodation-copy">
          <div className="accommodation-title-label">
                <span />
                İMECE KÖYÜ
                <span />
            </div>
          <h2>
            <span className="accommodation-title-leaf">🌿</span>
            Konaklama
          </h2>
          <p>
            Doğanın kucağında, <strong>huzurlu ve konforlu</strong>
            <br />
            bir konaklama deneyimi sizi bekliyor.
          </p>

          <div className="accommodation-types">
            <div><span>⌂</span><p>Doğa İçinde<br />Ahşap Evler</p></div>
            <div><span>△</span><p>Çadır Alanları</p></div>
            <div><span>▣</span><p>Karavan<br />Park Alanı</p></div>
            <div><span>♟</span><p>Grup Konaklama<br />Alanları</p></div>
          </div>
        </div>

        <div className="accommodation-hero-image" />
      </div>

      <div className="accommodation-lower">
        <div className="accommodation-options">
          <h3><span>🌿</span> Konaklama Seçeneklerimiz</h3>
          <div className="accommodation-grid">
            {accommodationOptions.map((option) => (
              <div className="accommodation-card" key={option.alt}>
                <img src={option.image} alt={option.alt} />
              </div>
            ))}
          </div>
        </div>

        <aside className="accommodation-benefits">
          <h3><span>🌿</span> Neden İmece Köyü?</h3>
          <ul>
            {benefits.map((benefit) => (
              <li key={benefit}><span>✓</span>{benefit}</li>
            ))}
          </ul>
          <a className="accommodation-reserve" href="#iletisim">
            Rezervasyon Yap <span>→</span>
          </a>
        </aside>
      </div>

      <div className="accommodation-slogan">
        <span />
        Doğada kal, huzuru hisset...
        <span />
      </div>
    </section>
  )
}

export default Konaklama