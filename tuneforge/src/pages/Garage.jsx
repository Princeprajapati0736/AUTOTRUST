import { useState } from 'react'
import { useSelector } from 'react-redux'
import StatCard from '../components/StatCard'
import BoostGauge from '../components/BoostGauge'
import { Link } from 'react-router-dom'
import './Garage.css'

const mods = [
  { name: 'Turbocharger Kit', category: 'Engine', status: 'installed', hp: '+85', price: '₹1,40,000' },
  { name: 'Cat-Back Exhaust', category: 'Exhaust', status: 'installed', hp: '+18', price: '₹45,000' },
  { name: 'Cold Air Intake', category: 'Engine', status: 'installed', hp: '+12', price: '₹18,000' },
  { name: 'Coilover Kit', category: 'Suspension', status: 'installed', hp: null, price: '₹95,000' },
  { name: 'Brembo Brake Kit', category: 'Brakes', status: 'planned', hp: null, price: '₹1,20,000' },
  { name: 'Racing Intercooler', category: 'Engine', status: 'planned', hp: '+22', price: '₹55,000' },
]

export default function Garage() {
  const cars = useSelector((state) => state.garage?.savedCars || [])
  const [selectedCar, setSelectedCar] = useState(0)
  const car = cars[selectedCar] || { name: 'No Cars Saved', year: '', hp: 0, score: 0 }

  return (
    <div className="page garage-page carbon-bg">
      <div className="garage-layout">
        {/* LEFT PANEL */}
        <aside className="garage-left">
          <div className="panel-header">
            <span className="badge">Engine Stats</span>
          </div>
          <div className="stats-list">
            <StatCard label="Horsepower" value="565" unit="HP" icon="⚡" color="orange" trend={18} />
            <StatCard label="Torque" value="632" unit="Nm" icon="🔄" color="cyan" trend={12} />
            <StatCard label="0-60 mph" value="2.9" unit="sec" icon="🏁" color="orange" />
            <StatCard label="Top Speed" value="315" unit="km/h" icon="🚀" color="cyan" trend={5} />
          </div>
          <div className="gauge-row">
            <div className="gauge-wrap">
              <BoostGauge value={72} max={100} label="BOOST" color="orange" />
              <span className="gauge-label">Turbo Boost</span>
            </div>
            <div className="gauge-wrap">
              <BoostGauge value={88} max={100} label="RPM" color="cyan" />
              <span className="gauge-label">Engine Load</span>
            </div>
          </div>
        </aside>

        {/* CENTER */}
        <main className="garage-center">
          <div className="garage-car-selector">
            {cars.map((c, i) => (
              <button
                key={i}
                className={`car-tab ${selectedCar === i ? 'active' : ''}`}
                onClick={() => setSelectedCar(i)}
              >
                {c.name}
              </button>
            ))}
          </div>

          <div className="garage-car-display">
            <div className="car-score-ring">
              <svg viewBox="0 0 120 120" width="120" height="120">
                <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                <circle cx="60" cy="60" r="52" fill="none" stroke="#FF6B00" strokeWidth="8"
                  strokeDasharray={`${2 * Math.PI * 52 * car.score / 100} ${2 * Math.PI * 52}`}
                  strokeLinecap="round" transform="rotate(-90 60 60)"
                  style={{ filter: 'drop-shadow(0 0 6px #FF6B00)', transition: 'stroke-dasharray 0.8s ease' }} />
                <text x="60" y="55" textAnchor="middle" fill="white" fontSize="22" fontFamily="Orbitron" fontWeight="900">{car.score}</text>
                <text x="60" y="70" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="7" fontFamily="Orbitron" letterSpacing="2">SCORE</text>
              </svg>
            </div>

            <div className="garage-car-svg animate-float">
              <GarageCar />
            </div>

            <div className="car-info">
              <h2 className="car-name">{car.name}</h2>
              <span className="car-year badge-cyan badge">{car.year} MODEL</span>
              <div className="car-hp">{car.hp} <span>HP</span></div>
            </div>
          </div>

          <div className="quick-actions">
            <Link to="/studio" className="quick-btn quick-btn--orange">🎨 Visual Tuning</Link>
            <Link to="/performance" className="quick-btn quick-btn--cyan">📊 ECU Map</Link>
            <Link to="/planner" className="quick-btn quick-btn--ghost">📋 Build Planner</Link>
          </div>
        </main>

        {/* RIGHT PANEL */}
        <aside className="garage-right">
          <div className="panel-header">
            <span className="badge badge-cyan">Current Mods</span>
            <span className="mod-count">{mods.filter(m => m.status === 'installed').length} installed</span>
          </div>
          <div className="mods-list">
            {mods.map((mod, i) => (
              <div key={i} className={`mod-item ${mod.status}`}>
                <div className="mod-info">
                  <span className="mod-name">{mod.name}</span>
                  <span className="mod-cat">{mod.category}</span>
                </div>
                <div className="mod-meta">
                  {mod.hp && <span className="mod-hp">{mod.hp}</span>}
                  <span className={`mod-status ${mod.status}`}>
                    {mod.status === 'installed' ? '●' : '○'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="total-investment">
            <span className="invest-label">Total Investment</span>
            <span className="invest-value">₹4,73,000</span>
          </div>
        </aside>
      </div>
    </div>
  )
}

function GarageCar() {
  return (
    <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: '500px' }}>
      <defs>
        <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a1a2e" />
          <stop offset="50%" stopColor="#16213e" />
          <stop offset="100%" stopColor="#0f3460" />
        </linearGradient>
        <filter id="carGlow">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <path d="M60 170 L60 148 Q65 128 100 118 L195 90 Q255 70 340 68 Q420 66 480 76 L570 95 Q620 112 645 138 L660 158 L660 170 Z"
        fill="url(#bodyGrad)" stroke="#FF6B00" strokeWidth="1.5" filter="url(#carGlow)" />
      <path d="M215 118 Q258 80 340 64 L415 62 L390 112 Z" fill="rgba(0,212,255,0.12)" stroke="#00D4FF" strokeWidth="0.8" />
      <path d="M393 112 L418 62 L483 68 L505 90 L472 112 Z" fill="rgba(0,212,255,0.12)" stroke="#00D4FF" strokeWidth="0.8" />
      <circle cx="175" cy="170" r="34" fill="#111" stroke="#FF6B00" strokeWidth="1.8" filter="url(#carGlow)" />
      <circle cx="175" cy="170" r="22" fill="none" stroke="rgba(255,107,0,0.4)" strokeWidth="1" />
      <circle cx="175" cy="170" r="8" fill="rgba(255,107,0,0.4)" />
      <circle cx="570" cy="170" r="34" fill="#111" stroke="#FF6B00" strokeWidth="1.8" filter="url(#carGlow)" />
      <circle cx="570" cy="170" r="22" fill="none" stroke="rgba(255,107,0,0.4)" strokeWidth="1" />
      <circle cx="570" cy="170" r="8" fill="rgba(255,107,0,0.4)" />
      <ellipse cx="654" cy="143" rx="10" ry="7" fill="#FF6B00" opacity="0.95" filter="url(#carGlow)" />
      <ellipse cx="60" cy="143" rx="8" ry="5" fill="#00D4FF" opacity="0.8" filter="url(#carGlow)" />
      <path d="M 62 170 Q 340 185 660 170" stroke="rgba(255,107,0,0.15)" strokeWidth="1" fill="none" />
    </svg>
  )
}
