import './StatCard.css'

export default function StatCard({ label, value, unit, icon, color = 'orange', trend }) {
  return (
    <div className={`stat-card stat-card--${color}`}>
      <div className="stat-card__header">
        <span className="stat-card__icon">{icon}</span>
        <span className="stat-card__label">{label}</span>
        {trend && (
          <span className={`stat-card__trend ${trend > 0 ? 'up' : 'down'}`}>
            {trend > 0 ? '▲' : '▼'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      <div className="stat-card__value">
        <span className="stat-card__number">{value}</span>
        <span className="stat-card__unit">{unit}</span>
      </div>
      <div className="stat-card__glow" />
    </div>
  )
}
