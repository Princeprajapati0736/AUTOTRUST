import { useToast } from '../context/ToastContext'
import './Toast.css'

const icons = {
  default: '🔧',
  success: '✅',
  error: '❌',
  info: 'ℹ️',
}

export default function ToastContainer() {
  const { toasts } = useToast()

  return (
    <div className="toast-container">
      {toasts.map(t => (
        <div key={t.id} className={`toast ${t.type}`}>
          <span className="toast-icon">{icons[t.type] || icons.default}</span>
          <span className="toast-msg">{t.message}</span>
        </div>
      ))}
    </div>
  )
}
