import { useState, Suspense } from 'react'
import { useSelector } from 'react-redux'
import { Canvas } from '@react-three/fiber'
import { Environment, OrbitControls, ContactShadows, useProgress, Html } from '@react-three/drei'
import CarModel from '../components/3d/CarModel'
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

function Loader() {
  const { progress } = useProgress()
  return (
    <Html center>
      <div style={{
        fontFamily: 'Orbitron, sans-serif',
        color: '#FF6B00',
        fontSize: '14px',
        textShadow: '0 0 10px rgba(255,107,0,0.6)',
        whiteSpace: 'nowrap'
      }}>
        {progress.toFixed(0)}% loading...
      </div>
    </Html>
  )
}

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

            {/* 3D Car Model Viewer */}
            <div className="garage-3d-viewer">
              <Canvas
                shadows
                camera={{ position: [4, 2, 4], fov: 40 }}
                style={{ background: 'transparent' }}
                gl={{ alpha: true, antialias: true }}
              >
                <color attach="background" args={['#0a0a0a']} />
                <fog attach="fog" args={['#0a0a0a', 8, 20]} />

                {/* Lighting */}
                <ambientLight intensity={0.3} />
                <spotLight
                  position={[8, 8, 5]}
                  angle={0.2}
                  penumbra={1}
                  intensity={1.5}
                  castShadow
                  shadow-mapSize-width={2048}
                  shadow-mapSize-height={2048}
                />
                <spotLight
                  position={[-5, 5, -5]}
                  angle={0.3}
                  penumbra={1}
                  intensity={0.6}
                  color="#00D4FF"
                />
                <pointLight position={[0, 3, 0]} intensity={0.4} color="#FF6B00" />

                <Suspense fallback={<Loader />}>
                  <CarModel />
                  <Environment preset="studio" />
                  <ContactShadows
                    resolution={1024}
                    scale={12}
                    blur={2.5}
                    opacity={0.6}
                    far={10}
                    color="#000000"
                    position={[0, -0.3, 0]}
                  />
                </Suspense>

                <OrbitControls
                  enablePan={false}
                  autoRotate
                  autoRotateSpeed={1.2}
                  minPolarAngle={Math.PI / 4}
                  maxPolarAngle={Math.PI / 2.2}
                  minDistance={3.5}
                  maxDistance={8}
                />
              </Canvas>

              {/* Subtle border glow */}
              <div className="viewer-glow-border" />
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
