import { useState, useMemo } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import BoostGauge from '../components/BoostGauge'
import './PerformanceCalc.css'

const generateCurve = (boost, fuel, timing) => {
  const boostMult = 1 + boost / 200
  const fuelMult = 0.85 + fuel / 300
  const timingMult = 0.9 + timing / 200
  return Array.from({ length: 9 }, (_, i) => {
    const rpm = 1000 + i * 750
    const base = -0.000012 * (rpm - 5800) ** 2 + 1
    const hp = Math.max(0, Math.round(base * 520 * boostMult * fuelMult * timingMult))
    const torque = Math.max(0, Math.round(base * 620 * boostMult * fuelMult * (1 + (8 - i) * 0.02)))
    const stockHp = Math.max(0, Math.round(base * 300))
    const stockTorque = Math.max(0, Math.round(base * 380))
    return { rpm: `${rpm}`, hp, torque, stockHp, stockTorque }
  })
}

const estimate060 = (boost, fuel, timing) => {
  const base = 4.2
  return (base - boost * 0.018 - fuel * 0.006 - timing * 0.005).toFixed(1)
}

export default function PerformanceCalc() {
  const [boost, setBoost] = useState(40)
  const [fuel, setFuel] = useState(50)
  const [timing, setTiming] = useState(45)
  const [compare, setCompare] = useState(false)

  const data = useMemo(() => generateCurve(boost, fuel, timing), [boost, fuel, timing])
  const zeroSixty = useMemo(() => estimate060(boost, fuel, timing), [boost, fuel, timing])
  const peakHp = useMemo(() => Math.max(...data.map(d => d.hp)), [data])
  const peakTorque = useMemo(() => Math.max(...data.map(d => d.torque)), [data])

  return (
    <div className="page perf-page carbon-bg">
      <div className="container">
        <div className="perf-header section">
          <div className="badge" style={{ marginBottom: 12 }}>Real-Time Simulation</div>
          <h1 className="section-title">Performance <span className="text-orange">Calculator</span></h1>
          <p className="section-sub">Adjust parameters and see HP & torque curves update instantly.</p>
        </div>

        <div className="perf-layout">
          {/* LEFT — Sliders */}
          <div className="perf-controls">
            <div className="control-card">
              <div className="control-header">
                <span className="control-icon">🌀</span>
                <span className="control-label">Turbo Boost</span>
                <span className="control-value">{boost} PSI</span>
              </div>
              <input type="range" min="0" max="100" value={boost} onChange={e => setBoost(+e.target.value)} />
              <div className="control-range-labels"><span>0 PSI</span><span>100 PSI</span></div>
            </div>

            <div className="control-card">
              <div className="control-header">
                <span className="control-icon">⛽</span>
                <span className="control-label">Fuel Mix</span>
                <span className="control-value">{fuel}%</span>
              </div>
              <input type="range" min="0" max="100" value={fuel} onChange={e => setFuel(+e.target.value)} />
              <div className="control-range-labels"><span>Lean</span><span>Rich</span></div>
            </div>

            <div className="control-card">
              <div className="control-header">
                <span className="control-icon">⚡</span>
                <span className="control-label">Ignition Timing</span>
                <span className="control-value">{timing}°</span>
              </div>
              <input type="range" min="0" max="100" value={timing} onChange={e => setTiming(+e.target.value)} />
              <div className="control-range-labels"><span>Retard</span><span>Advance</span></div>
            </div>

            <div className="gauges-row">
              <div className="gauge-block">
                <BoostGauge value={boost} max={100} label="BOOST" color="orange" />
                <span className="gauge-block-label">Turbo Boost</span>
              </div>
              <div className="gauge-block">
                <BoostGauge value={fuel} max={100} label="FUEL" color="cyan" />
                <span className="gauge-block-label">Fuel Mix</span>
              </div>
            </div>

            <div className="compare-toggle">
              <label className="toggle-label">
                <span>Compare: Stock vs Tuned</span>
                <button
                  className={`toggle-btn ${compare ? 'on' : ''}`}
                  onClick={() => setCompare(!compare)}
                >
                  <span className="toggle-knob" />
                </button>
              </label>
            </div>
          </div>

          {/* RIGHT — Graph + Stats */}
          <div className="perf-graph-area">
            <div className="zero-sixty-badge">
              <span className="zs-label">0 — 60 mph</span>
              <span className="zs-value">{zeroSixty}s</span>
              <span className="zs-sub">Estimated</span>
            </div>

            <div className="peak-stats">
              <div className="peak-stat">
                <span className="ps-val text-orange">{peakHp}</span>
                <span className="ps-label">Peak HP</span>
              </div>
              <div className="peak-stat">
                <span className="ps-val text-cyan">{peakTorque}</span>
                <span className="ps-label">Peak Torque (Nm)</span>
              </div>
            </div>

            <div className="graph-card">
              <div className="graph-title">HP & Torque Curves</div>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="rpm" stroke="#555" tick={{ fill: '#777', fontSize: 11, fontFamily: 'Rajdhani' }} label={{ value: 'RPM', position: 'insideRight', fill: '#555', fontSize: 11 }} />
                  <YAxis stroke="#555" tick={{ fill: '#777', fontSize: 11, fontFamily: 'Rajdhani' }} />
                  <Tooltip
                    contentStyle={{ background: '#1a1a1a', border: '1px solid rgba(255,107,0,0.3)', borderRadius: '8px', fontFamily: 'Rajdhani' }}
                    labelStyle={{ color: '#FF6B00', fontWeight: 700 }}
                    itemStyle={{ color: '#ccc' }}
                  />
                  <Legend wrapperStyle={{ fontFamily: 'Rajdhani', fontSize: '0.85rem', paddingTop: '8px' }} />
                  <Line type="monotone" dataKey="hp" stroke="#FF6B00" strokeWidth={2.5} dot={false} name="Tuned HP"
                    style={{ filter: 'drop-shadow(0 0 4px #FF6B00)' }} />
                  <Line type="monotone" dataKey="torque" stroke="#00D4FF" strokeWidth={2.5} dot={false} name="Tuned Torque"
                    style={{ filter: 'drop-shadow(0 0 4px #00D4FF)' }} />
                  {compare && <>
                    <Line type="monotone" dataKey="stockHp" stroke="#FF6B00" strokeWidth={1.5} dot={false} strokeDasharray="5 5" name="Stock HP" opacity={0.5} />
                    <Line type="monotone" dataKey="stockTorque" stroke="#00D4FF" strokeWidth={1.5} dot={false} strokeDasharray="5 5" name="Stock Torque" opacity={0.5} />
                  </>}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
