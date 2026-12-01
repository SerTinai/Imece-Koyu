
import { useState } from 'react'
import '../styles/ComingSoon.css'

interface ComingSoonProps {
  onEnter: () => void
}

function ComingSoon({ onEnter }: ComingSoonProps) {
  const [leaving, setLeaving] = useState(false)

  const handleEnter = () => {
    setLeaving(true)
    setTimeout(onEnter, 1000)
  }

  return (
    <div className={`coming-soon ${leaving ? 'leaving' : ''}`}>
      <button
        className="coming-soon-enter"
        onClick={handleEnter}
        aria-label="İmece Köyü sitesine giriş yap"
      >
        <span className="coming-soon-flower">❀</span>
        <span className="coming-soon-title">İMECE KÖYÜ</span>
        <span className="coming-soon-subtitle">DOĞAYLA YENİDEN</span>
        <span className="coming-soon-hint">KEŞFETMEK İÇİN TIKLA</span>
      </button>
    </div>
  )
}

export default ComingSoon
