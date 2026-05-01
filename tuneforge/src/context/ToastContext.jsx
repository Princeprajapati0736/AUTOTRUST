import { createContext, useContext, useState, useCallback, useRef } from 'react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])
  const lastToastRef = useRef({ time: 0, message: '' })
  const idCounter = useRef(0)

  const addToast = useCallback((message, type = 'default', duration = 3000) => {
    const now = Date.now()
    
    // Simple throttle: don't show the exact same message twice within 500ms
    if (now - lastToastRef.current.time < 500 && message === lastToastRef.current.message) {
      return
    }
    
    lastToastRef.current = { time: now, message }
    const id = ++idCounter.current

    setToasts(prev => {
      const next = [...prev, { id, message, type }]
      // Strictly enforce maximum of 3 toasts
      return next.slice(-3)
    })

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id))
    }, duration)
  }, [])

  return (
    <ToastContext.Provider value={{ toasts, addToast }}>
      {children}
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}
