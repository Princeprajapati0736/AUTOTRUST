import { NavLink } from 'react-router-dom'
import './SidebarNav.css'

const navItems = [
  { path: '/garage', label: 'Garage', icon: '🏎️' },
  { path: '/studio', label: 'Tuning Studio', icon: '🎨' },
  { path: '/performance', label: 'Performance', icon: '📊' },
  { path: '/planner', label: 'Build Planner', icon: '📋' },
  { path: '/gallery', label: 'Gallery', icon: '🖼️' },
  { path: '/marketplace', label: 'Tuners', icon: '🔩' },
]

export default function SidebarNav() {
  return (
    <aside className="sidebar-nav">
      {navItems.map(item => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
          title={item.label}
        >
          <span className="sidebar-icon">{item.icon}</span>
          <span className="sidebar-label">{item.label}</span>
        </NavLink>
      ))}
    </aside>
  )
}
