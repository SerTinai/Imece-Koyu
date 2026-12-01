
import { useEffect, useRef, useState } from 'react'
import '../styles/SustainableEnergy.css'

const energyItems = [
  {
    number: '01',
    title: 'Güneşten Gelen Enerji',
    text: 'Güneş panelleriyle temiz ve yenilenebilir elektrik enerjisi elde ediyoruz.',
  },
  {
    number: '02',
    title: 'Enerji Depolama',
    text: 'Üretilen enerjiyi batarya sistemlerinde depolayarak ihtiyaç duyulan anlarda kullanıyoruz.',
  },
  {
    number: '03',
    title: 'Doğayla Uyumlu Konaklama',
    text: 'Bungalovlarımızda sürdürülebilir enerji çözümleriyle doğaya duyarlı bir konaklama deneyimi sunuyoruz.',
  },
  {
    number: '04',
    title: 'Agro Turizm ve Üretim',
    text: 'Tarım, doğa ve yaşamı bir araya getirerek ziyaretçilerimizi üretimin bir parçası olmaya davet ediyoruz.',
  },
]

function SustainableEnergy() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visibleCount, setVisibleCount] = useState(1)

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      const section = sectionRef.current
      if (!section) return

      const rect = section.getBoundingClientRect()
      const insideSection =
        rect.top <= window.innerHeight * 0.35 &&
        rect.bottom >= window.innerHeight * 0.65

      if (!insideSection) return

      if (event.deltaY > 0 && visibleCount < energyItems.length) {
        event.preventDefault()
        setVisibleCount(current =>
          Math.min(current + 1, energyItems.length)
        )
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })

    return () => window.removeEventListener('wheel', handleWheel)
  }, [visibleCount])

  return (
    <section
      className="sustainable-section"
      id="surdurulebilir-enerji"
      ref={sectionRef}
    >
      <div className="sustainable-container">
        <div className="sustainable-heading">
          <span>SÜRDÜRÜLEBİLİR YAŞAM</span>
          <h2>Sürdürülebilir Enerji ve Agro Turizm</h2>
          <p>
            Doğayla uyumlu yaşam, yenilenebilir enerji ve üretimle
            geleceğe birlikte değer katıyoruz.
          </p>
        </div>

        <div className="sustainable-content">
          <div className="sustainable-image">
            <img
              src="/images/solar-agro.webp"
              alt="Güneş enerjisiyle desteklenen agro turizm yaşam alanı"
            />
          </div>

          <div className="sustainable-details">
            {energyItems.map((item, index) => (
              <div
                className={`energy-item ${index < visibleCount ? 'visible' : ''}`}
                key={item.number}
              >
                <span>{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default SustainableEnergy
