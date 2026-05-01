import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import SidebarNav from './components/SidebarNav'
import ToastContainer from './components/Toast'
import Landing from './pages/Landing'
import Garage from './pages/Garage'
import TuningStudio from './pages/TuningStudio'
import PerformanceCalc from './pages/PerformanceCalc'
import BuildPlanner from './pages/BuildPlanner'
import Gallery from './pages/Gallery'
import Marketplace from './pages/Marketplace'
import { ToastProvider } from './context/ToastContext'
import { Provider } from 'react-redux'
import { store } from './store'
import './App.css'

function App() {
  return (
    <>
      <Provider store={store}>
        <ToastProvider>
          <BrowserRouter>
        <Navbar />
        <ToastContainer />
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="*" element={
            <div className="app-layout">
              <SidebarNav />
              <div className="content-area">
                <Routes>
                  <Route path="/garage" element={<Garage />} />
                  <Route path="/studio" element={<TuningStudio />} />
                  <Route path="/performance" element={<PerformanceCalc />} />
                  <Route path="/planner" element={<BuildPlanner />} />
                  <Route path="/gallery" element={<Gallery />} />
                  <Route path="/marketplace" element={<Marketplace />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </div>
            </div>
          } />
        </Routes>
          </BrowserRouter>
        </ToastProvider>
      </Provider>
    </>
  )
}

export default App
