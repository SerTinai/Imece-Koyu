import { useState, useEffect } from 'react'
import './App.css'
import About from './components/About'
import Activities from './components/Activities'
import Konaklama from './components/Konaklama'
import Events from './components/Events'
import Contact from './components/Contact'
import SustainableEnergy from './components/SustainableEnergy'
import ComingSoon from './components/ComingSoon'
import WhoWeAre from './components/WhoWeAre'


const slides = [
  <>Doğayla Buluşma,<br /><span>Dayanışma ve</span><br />Kendini Keşfetme.</>,
  <>Doğanın İçinde<br /><span>Birlikte Üret,</span><br />Birlikte Yaşa.</>,
  <>Gürültüden Uzaklaş<br /><span>Doğayla Buluş,</span><br />Kendine Zaman Ayır.</>,
]

const features = [
  { icon: '♧', title: 'Doğa ve Orman', detail: 'Doğası' },
  { icon: '⌂', title: 'Ahşap Bungalov', detail: 'Konaklama' },
  { icon: '♣', title: 'Ceviz ve Üzüm', detail: 'Bağları' },
  { icon: '♧', title: 'Aileyle Huzurlu', detail: 'Vakitler' },
]

function App() {
  const [activeSlide, setActiveSlide] = useState(0)
  const [showComingSoon, setShowComingSoon] = useState(true)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length)
    }, 5000)

    return () => clearInterval(timer)
  }, [])

  const changeSlide = (direction: number) => {
    setActiveSlide((current) =>
      (current + direction + slides.length) % slides.length
    )
  }


return (
  <>
    {showComingSoon && (
      <ComingSoon onEnter={() => setShowComingSoon(false)} />
    )}

    <main className="home">
      <header className="site-header">
        <a className="brand" href="#anasayfa">
          <span className="brand-mark">⌂</span>
          <span className="brand-text">
            <span>İmece Köyü</span>
            <small>Doğayla Yeniden</small>
          </span>
        </a>

        <nav className="main-nav">
          <a className="active" href="#anasayfa"><span className="nav-icon">⌂</span><span>Ana Sayfa</span></a>
          <a href="#hakkimizda"><span className="nav-icon">♧</span><span>Hakkımızda</span></a>
          <a href="#faaliyetler"><span className="nav-icon">❧</span><span>Faaliyetler</span></a>
          <a href="#konaklama"><span className="nav-icon">⌂</span><span>Konaklama</span></a>
          <a href="#etkinlikler"><span className="nav-icon">▦</span><span>Etkinlikler</span></a>
          <a href="#iletisim"><span className="nav-icon">✉</span><span>İletişim</span></a>
          <a href="#surdurulebilir-enerji"><span className="nav-icon">☀</span><span>Sürdürülebilir Yaşam</span></a>
        </nav>

        <a className="login-button" href="#uye-girisi">♟ Üye Girişi⌄</a>
      </header>

      <section className="hero" id="anasayfa">
        <button className="slider-arrow left" onClick={() => changeSlide(-1)} aria-label="Önceki görsel">‹</button>

        <div className="hero-content" key={activeSlide}>
          <h1>{slides[activeSlide]}</h1>
          <div className="hero-underline" />
        </div>

        <button className="slider-arrow right" onClick={() => changeSlide(1)} aria-label="Sonraki görsel">›</button>

        <div className="slider-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={activeSlide === index ? 'dot selected' : 'dot'}
              onClick={() => setActiveSlide(index)}
              aria-label={`${index + 1}. slayt`}
            />
          ))}
        </div>

        <div className="features">
          {features.map((feature) => (
            <div className="feature" key={feature.title}>
              <div className="feature-icon">{feature.icon}</div>
              <p>{feature.title}<br />{feature.detail}</p>
            </div>
          ))}
        </div>
      </section>
      <About />
      <Activities />
      <Konaklama />
      <Events />
      <Contact />
      <SustainableEnergy />
      <WhoWeAre/>
      </main>
    </>
  )
}

export default App
