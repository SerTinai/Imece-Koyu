
import { useEffect, useRef, useState } from 'react'
import '../styles/About.css'

const aboutItems = [
  {
    number: '01',
    text: 'İmece Köyü, doğayla insanı, üretimle dayanışmayı ve öğrenmeyle keşfetmeyi bir araya getirme hayaliyle yola çıkan bir yaşam projesidir.',
  },
  {
    number: '02',
    text: 'Amacımız; insanların doğayla yeniden bağ kurabildiği, yeteneklerini geliştirebildiği ve birlikte üretebildiği bir yaşam alanı oluşturmak.',
  },
  {
    number: '03',
    text: 'Tarım, teknoloji eğitimleri, sanat atölyeleri, kişisel gelişim çalışmaları ve doğa kampları gibi farklı alanlara ev sahipliği yapmayı hedefliyoruz.',
  },
  {
    number: '04',
    text: "İmece kültürünün paylaşma ve dayanışma ruhuyla Ağaçören'in kalkınmasına katkı sağlamayı istiyoruz.",
  },
]

export default function About() {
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

      if (event.deltaY > 0 && visibleCount < aboutItems.length) {
        event.preventDefault()
        setVisibleCount((current) =>
          Math.min(current + 1, aboutItems.length)
        )
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: false })

    return () => window.removeEventListener('wheel', handleWheel)
  }, [visibleCount])

  return (
    <section className="about-section" id="hakkimizda" ref={sectionRef}>
      <div className="about-content">
        <span className="about-label">BİZ KİMİZ?</span>
        <h2>Hakkımızda</h2>

        <div className="about-rows">
          {aboutItems.map((item, index) => (
            <div
              className={`about-row ${index < visibleCount ? 'visible' : ''}`}
              key={item.number}
            >
              <span>{item.number}</span>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
