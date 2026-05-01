import { useEffect, useRef } from 'react'
import './BoostGauge.css'

export default function BoostGauge({ value = 0, max = 100, label = 'BOOST', color = 'orange' }) {
  const needleRef = useRef(null)
  const clampedVal = Math.min(Math.max(value, 0), max)
  const pct = clampedVal / max
  // needle: -130deg (0) → +130deg (max)
  const needleAngle = -130 + pct * 260

  useEffect(() => {
    if (needleRef.current) {
      needleRef.current.style.transform = `rotate(${needleAngle}deg)`
    }
  }, [needleAngle])

  // Arc path helpers
  const cx = 100, cy = 100, r = 75
  const toRad = d => (d * Math.PI) / 180
  const startAngle = -220
  const endAngle = 40

  const arcPath = (start, end) => {
    const s = { x: cx + r * Math.cos(toRad(start)), y: cy + r * Math.sin(toRad(start)) }
    const e = { x: cx + r * Math.cos(toRad(end)), y: cy + r * Math.sin(toRad(end)) }
    const large = Math.abs(end - start) > 180 ? 1 : 0
    return `M ${s.x} ${s.y} A ${r} ${r} 0 ${large} 1 ${e.x} ${e.y}`
  }

  const fillEnd = startAngle + pct * (endAngle - startAngle)

  return (
    <div className={`boost-gauge boost-gauge--${color}`}>
      <svg viewBox="0 0 200 200" className="gauge-svg">
        {/* Track */}
        <path d={arcPath(startAngle, endAngle)} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="8" strokeLinecap="round" />
        {/* Fill */}
        <path
          d={arcPath(startAngle, fillEnd)}
          fill="none"
          stroke={color === 'orange' ? '#FF6B00' : '#00D4FF'}
          strokeWidth="8"
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 6px ${color === 'orange' ? '#FF6B00' : '#00D4FF'})` }}
        />
        {/* Tick marks */}
        {[...Array(11)].map((_, i) => {
          const angle = startAngle + (i / 10) * (endAngle - startAngle)
          const ir = 62, or = 68
          return (
            <line
              key={i}
              x1={cx + ir * Math.cos(toRad(angle))} y1={cy + ir * Math.sin(toRad(angle))}
              x2={cx + or * Math.cos(toRad(angle))} y2={cy + or * Math.sin(toRad(angle))}
              stroke={i <= Math.round(pct * 10) ? (color === 'orange' ? '#FF6B00' : '#00D4FF') : 'rgba(255,255,255,0.15)'}
              strokeWidth={i % 5 === 0 ? 2 : 1}
            />
          )
        })}
        {/* Needle */}
        <g ref={needleRef} style={{ transformOrigin: `${cx}px ${cy}px`, transition: 'transform 0.5s ease' }}>
          <line x1={cx} y1={cy} x2={cx} y2={cy - 55} stroke="white" strokeWidth="2" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r="5" fill={color === 'orange' ? '#FF6B00' : '#00D4FF'} />
          <circle cx={cx} cy={cy} r="3" fill="#111" />
        </g>
        {/* Center value */}
        <text x={cx} y={cy + 30} textAnchor="middle" fill="white" fontSize="18" fontFamily="Orbitron" fontWeight="700">
          {Math.round(clampedVal)}
        </text>
        <text x={cx} y={cy + 46} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="8" fontFamily="Orbitron" letterSpacing="3">
          {label}
        </text>
      </svg>
    </div>
  )
}
