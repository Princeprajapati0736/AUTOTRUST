import { useState, useRef } from 'react'
import { useToast } from '../context/ToastContext'
import './BuildPlanner.css'

const stageData = {
  'Stage 1': [
    { id: 's1-1', name: 'Cold Air Intake', category: 'Engine', hp: '+15', price: 18000, installed: true },
    { id: 's1-2', name: 'Cat-Back Exhaust', category: 'Exhaust', hp: '+18', price: 45000, installed: true },
    { id: 's1-3', name: 'ECU Remap', category: 'Electronics', hp: '+30', price: 35000, installed: false },
    { id: 's1-4', name: 'Performance Air Filter', category: 'Engine', hp: '+8', price: 8000, installed: false },
  ],
  'Stage 2': [
    { id: 's2-1', name: 'Turbocharger Upgrade', category: 'Engine', hp: '+85', price: 140000, installed: false },
    { id: 's2-2', name: 'Intercooler Kit', category: 'Engine', hp: '+22', price: 55000, installed: false },
    { id: 's2-3', name: 'Fuel Injector Set', category: 'Fuel', hp: '+15', price: 32000, installed: false },
    { id: 's2-4', name: 'Coilover Suspension', category: 'Suspension', hp: '—', price: 95000, installed: false },
  ],
  'Stage 3': [
    { id: 's3-1', name: 'Big Brake Kit (Brembo)', category: 'Brakes', hp: '—', price: 120000, installed: false },
    { id: 's3-2', name: 'Widebody Aero Kit', category: 'Aero', hp: '—', price: 280000, installed: false },
    { id: 's3-3', name: 'Racing Fuel System', category: 'Fuel', hp: '+40', price: 75000, installed: false },
    { id: 's3-4', name: 'Carbon Fiber Hood', category: 'Body', hp: '—', price: 62000, installed: false },
  ],
}

const BUDGET = 800000

export default function BuildPlanner() {
  const [stages, setStages] = useState(stageData)
  const [dragItem, setDragItem] = useState(null)
  const [dragStage, setDragStage] = useState(null)
  const [installedIds, setInstalledIds] = useState(new Set(['s1-1', 's1-2']))
  const { addToast } = useToast()
  const dragOverItem = useRef(null)

  const allMods = Object.values(stages).flat()
  const installedTotal = allMods.filter(m => installedIds.has(m.id)).reduce((s, m) => s + m.price, 0)
  const plannedTotal = allMods.reduce((s, m) => s + m.price, 0)
  const budgetPct = Math.min((plannedTotal / BUDGET) * 100, 100)

  const toggleInstalled = (id) => {
    const isCurrentlyInstalled = installedIds.has(id)
    
    // Update state
    setInstalledIds(prev => {
      const next = new Set(prev)
      if (isCurrentlyInstalled) next.delete(id)
      else next.add(id)
      return next
    })

    // Trigger side effect (toast) outside of the updater
    if (isCurrentlyInstalled) {
      addToast('Mod unmarked', 'info')
    } else {
      addToast('✓ Mod marked installed!', 'success')
    }
  }

  const handleDragStart = (stage, id) => {
    setDragItem(id)
    setDragStage(stage)
  }

  const handleDrop = (targetStage, targetId) => {
    if (dragStage !== targetStage || dragItem === targetId) return
    setStages(prev => {
      const list = [...prev[dragStage]]
      const from = list.findIndex(m => m.id === dragItem)
      const to = list.findIndex(m => m.id === targetId)
      if (from === -1 || to === -1) return prev
      const [moved] = list.splice(from, 1)
      list.splice(to, 0, moved)
      return { ...prev, [dragStage]: list }
    })
    addToast('Mods reordered', 'info')
  }

  const handleExport = () => {
    addToast('📄 Generating PDF export...', 'info')
    setTimeout(() => window.print(), 500)
  }

  return (
    <div className="page planner-page carbon-bg">
      <div className="container">
        <div className="section planner-header">
          <div className="badge" style={{ marginBottom: 12 }}>Stage-Based Planning</div>
          <h1 className="section-title">Build <span className="text-orange">Planner</span></h1>
          <p className="section-sub">Drag to reorder. Click to mark installed. Plan your stages and track your budget.</p>
        </div>

        {/* Budget Bar */}
        <div className="budget-bar-card">
          <div className="budget-row">
            <div className="budget-info">
              <span className="budget-label">Budget Used</span>
              <span className="budget-amounts">
                <span className="budget-spent">₹{plannedTotal.toLocaleString('en-IN')}</span>
                <span className="budget-sep"> / </span>
                <span className="budget-total">₹{BUDGET.toLocaleString('en-IN')}</span>
              </span>
            </div>
            <div className="budget-pct" style={{ color: budgetPct > 90 ? '#ff3355' : 'var(--accent-orange)' }}>
              {budgetPct.toFixed(0)}%
            </div>
          </div>
          <div className="progress-track">
            <div
              className="progress-fill"
              style={{
                width: `${budgetPct}%`,
                background: budgetPct > 90
                  ? 'linear-gradient(90deg, #ff3355, #ff6680)'
                  : 'linear-gradient(90deg, var(--accent-orange), #ffaa00)',
              }}
            />
          </div>
          <div className="budget-installed">
            <span>Installed so far: </span>
            <span className="text-cyan">₹{installedTotal.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Stage Columns */}
        <div className="stages-grid">
          {Object.entries(stages).map(([stageName, mods]) => {
            const stageTotal = mods.reduce((s, m) => s + m.price, 0)
            const stageInstalled = mods.filter(m => installedIds.has(m.id)).length
            return (
              <div key={stageName} className="stage-column">
                <div className="stage-header">
                  <div className="stage-name">{stageName}</div>
                  <div className="stage-meta">
                    <span className="stage-count">{stageInstalled}/{mods.length} done</span>
                    <span className="stage-cost">₹{stageTotal.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="stage-progress">
                    <div className="progress-track" style={{ height: '3px' }}>
                      <div className="progress-fill" style={{ width: `${(stageInstalled / mods.length) * 100}%` }} />
                    </div>
                  </div>
                </div>

                <div className="mod-cards">
                  {mods.map(mod => (
                    <div
                      key={mod.id}
                      className={`mod-card ${installedIds.has(mod.id) ? 'installed' : ''}`}
                      draggable
                      onDragStart={() => handleDragStart(stageName, mod.id)}
                      onDragOver={(e) => { e.preventDefault(); dragOverItem.current = mod.id }}
                      onDrop={() => handleDrop(stageName, dragOverItem.current)}
                    >
                      <div className="mod-card__drag">⋮⋮</div>
                      <div className="mod-card__body">
                        <div className="mod-card__name">{mod.name}</div>
                        <div className="mod-card__cat">{mod.category}</div>
                      </div>
                      <div className="mod-card__right">
                        {mod.hp !== '—' && <span className="mod-card__hp">{mod.hp} HP</span>}
                        <span className="mod-card__price">₹{mod.price.toLocaleString('en-IN')}</span>
                        <button
                          className={`mod-card__check ${installedIds.has(mod.id) ? 'on' : ''}`}
                          onClick={() => toggleInstalled(mod.id)}
                          title={installedIds.has(mod.id) ? 'Mark as planned' : 'Mark as installed'}
                        >
                          {installedIds.has(mod.id) ? '✓' : '○'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        <div className="planner-actions">
          <button className="btn-ghost">+ Add Custom Mod</button>
          <button className="btn-secondary" onClick={() => addToast('💾 Plan saved!', 'success')}>💾 Save Plan</button>
          <button className="btn-primary" onClick={handleExport}>📄 Export PDF</button>
        </div>
      </div>
    </div>
  )
}
