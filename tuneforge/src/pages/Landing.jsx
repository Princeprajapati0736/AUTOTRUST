import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './Landing.css'

const tagline = ['Build.', 'Tune.', 'Dominate.']

const features = [
  { icon: '🔧', title: 'Virtual Garage', desc: 'Manage and visualize your full build in one cinematic dashboard.' },
  { icon: '🎨', title: 'Tuning Studio', desc: 'Swap parts, paint, wheels and aero in real-time 3D preview.' },
  { icon: '📊', title: 'Performance Calc', desc: 'Simulate HP, torque and 0-60 with live interactive graphs.' },
  { icon: '📋', title: 'Build Planner', desc: 'Stage your mods, track budget, and export your plan as PDF.' },
  { icon: '🖼️', title: 'Community Gallery', desc: 'Explore thousands of builds from tuners around the world.' },
  { icon: '🔩', title: 'Tuner Marketplace', desc: 'Find and book professional tuners by specialty and region.' },
]

const stats = [
  { value: '47K+', label: 'Active Builds' },
  { value: '1,200+', label: 'Pro Tuners' },
  { value: '98%', label: 'Satisfaction Rate' },
  { value: '320+', label: 'Car Models' },
]

export default function Landing() {
  const [visibleWords, setVisibleWords] = useState([])
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    tagline.forEach((word, i) => {
      setTimeout(() => {
        setVisibleWords(prev => [...prev, i])
      }, 400 + i * 350)
    })
    const onScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="landing-page">
      {/* ---- Hero ---- */}
      <section className="hero">
        {/* Parallax bg */}
        <div className="hero-bg" style={{ transform: `translateY(${scrollY * 0.4}px)` }}>
          <div className="hero-grid" />
          <div className="hero-glow hero-glow--orange" />
          <div className="hero-glow hero-glow--cyan" />
          {/* SVG Car silhouette */}
          <div className="hero-car-wrap animate-float">
            <CarSilhouette />
          </div>
        </div>

        <div className="hero-overlay" />

        <div className="hero-content container">
          <div className="hero-badge badge">⚡ Next-Gen Tuning Platform</div>
          <h1 className="hero-tagline">
            {tagline.map((word, i) => (
              <span
                key={i}
                className={`tagline-word ${visibleWords.includes(i) ? 'visible' : ''} ${i === 2 ? 'text-orange' : ''}`}
              >
                {word}
              </span>
            ))}
          </h1>
          <p className="hero-sub">
            The most immersive car customization and performance tuning platform ever built.
            Design your machine. Push your limits. Leave everyone behind.
          </p>
          <div className="hero-actions">
            <Link to="/garage" className="btn-primary">
              🚀 Start Your Build
            </Link>
            <Link to="/gallery" className="btn-secondary">
              🖼️ Explore Builds
            </Link>
          </div>

          <div className="hero-stats">
            {stats.map((s, i) => (
              <div key={i} className="hero-stat">
                <span className="hero-stat__value">{s.value}</span>
                <span className="hero-stat__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-scroll-hint">
          <div className="scroll-mouse">
            <div className="scroll-dot" />
          </div>
          <span>Scroll</span>
        </div>
      </section>

      {/* ---- Features ---- */}
      <section className="section landing-features" id="features">
        <div className="container">
          <div className="badge badge-cyan" style={{ marginBottom: '16px' }}>What We Offer</div>
          <h2 className="section-title">
            The Complete Tuner's <span className="text-orange">Arsenal</span>
          </h2>
          <p className="section-sub">Six powerful tools built for drivers who refuse to be ordinary.</p>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="feature-icon">{f.icon}</div>
                <h3 className="feature-title">{f.title}</h3>
                <p className="feature-desc">{f.desc}</p>
                <div className="feature-line" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- CTA Banner ---- */}
      <section className="cta-banner">
        <div className="cta-bg" />
        <div className="container cta-content">
          <h2 className="cta-title">Ready to forge your legend?</h2>
          <p className="cta-sub">Join 47,000+ builders already pushing their machines to the limit.</p>
          <Link to="/garage" className="btn-primary" style={{ fontSize: '1rem', padding: '16px 36px' }}>
            ⚡ Enter TuneForge
          </Link>
        </div>
      </section>
    </div>
  )
}

function CarSilhouette() {
  return (
    <svg viewBox="0 0 800 280" className="car-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="carGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FF6B00" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#ffffff" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#00D4FF" stopOpacity="0.6" />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      {/* Body */}
      <path d="M 80 200 L 80 170 Q 85 150 120 140 L 220 110 Q 280 85 360 82 Q 440 80 500 88 L 600 110 Q 660 128 690 150 L 720 170 L 720 200 Z"
        fill="none" stroke="url(#carGrad)" strokeWidth="2" filter="url(#glow)" />
      {/* Roof */}
      <path d="M 240 140 Q 280 90 360 78 Q 440 68 500 80 L 570 110"
        fill="none" stroke="url(#carGrad)" strokeWidth="1.5" opacity="0.7" />
      {/* Windows */}
      <path d="M 255 135 Q 290 100 360 86 L 420 84 L 400 130 Z" fill="rgba(0,212,255,0.08)" stroke="rgba(0,212,255,0.3)" strokeWidth="1" />
      <path d="M 405 130 L 425 84 L 490 86 L 520 108 L 490 130 Z" fill="rgba(0,212,255,0.08)" stroke="rgba(0,212,255,0.3)" strokeWidth="1" />
      {/* Wheels */}
      <circle cx="200" cy="200" r="38" fill="none" stroke="rgba(255,107,0,0.6)" strokeWidth="2" />
      <circle cx="200" cy="200" r="26" fill="none" stroke="rgba(255,107,0,0.4)" strokeWidth="1" />
      <circle cx="200" cy="200" r="10" fill="rgba(255,107,0,0.3)" />
      <circle cx="600" cy="200" r="38" fill="none" stroke="rgba(255,107,0,0.6)" strokeWidth="2" />
      <circle cx="600" cy="200" r="26" fill="none" stroke="rgba(255,107,0,0.4)" strokeWidth="1" />
      <circle cx="600" cy="200" r="10" fill="rgba(255,107,0,0.3)" />
      {/* Ground line */}
      <line x1="100" y1="238" x2="700" y2="238" stroke="rgba(255,107,0,0.2)" strokeWidth="1" />
      {/* Headlights */}
      <ellipse cx="720" cy="165" rx="8" ry="6" fill="#FF6B00" opacity="0.9" filter="url(#glow)" />
      <ellipse cx="80" cy="165" rx="8" ry="6" fill="#00D4FF" opacity="0.7" filter="url(#glow)" />
      {/* Exhaust */}
      <rect x="76" y="195" width="18" height="6" rx="3" fill="rgba(255,107,0,0.5)" />
    </svg>
  )
}
