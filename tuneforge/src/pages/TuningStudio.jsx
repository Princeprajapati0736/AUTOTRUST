import React, { Suspense, useRef, Component, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, ContactShadows, useProgress, Html } from '@react-three/drei';
import CarModel from '../components/3d/CarModel';
import PaintSelector from '../components/3d/PaintSelector';
import WheelSelector from '../components/3d/WheelSelector';
import { useToast } from '../context/ToastContext';
import { useDispatch } from 'react-redux';
import { addCarToGarage } from '../store/garageSlice';
import './TuningStudio.css';

const CAR_MODELS = [
  // ─── STREET ──────────────────────────────────────────────
  {
    id: 'generic',
    label: 'Sport Coupe',
    brand: 'AutoTrust',
    type: 'glb',
    badge: 'STREET',
    badgeColor: '#22C55E',
    category: 'STREET',
    specs: { engine: '2.0L Turbo', power: '250 HP', acceleration: '5.5s', topSpeed: '155 MPH' }
  },
  {
    id: 'creta',
    label: 'Creta',
    brand: 'Hyundai',
    type: 'sketchfab',
    sketchfabId: '67645b6f549441a786e2b4050dc0268b',
    badge: 'STREET',
    badgeColor: '#22C55E',
    category: 'STREET',
    specs: { engine: '1.5L MPi', power: '115 HP', acceleration: '10.5s', topSpeed: '118 MPH' }
  },
  {
    id: 'mustang',
    label: 'Mustang 2015',
    brand: 'Ford',
    type: 'sketchfab',
    sketchfabId: 'f85660d0d7be459ca0f2723f540c3c89',
    badge: 'STREET',
    badgeColor: '#22C55E',
    category: 'STREET',
    specs: { engine: '5.0L Coyote V8', power: '435 HP', acceleration: '4.5s', topSpeed: '164 MPH' }
  },
  {
    id: 'charger',
    label: 'Charger Hellcat 2020',
    brand: 'Dodge',
    type: 'sketchfab',
    sketchfabId: '490d1e5233dd4d8f96704f046b665e31',
    badge: 'STREET',
    badgeColor: '#22C55E',
    category: 'STREET',
    specs: { engine: '6.2L HEMI V8', power: '707 HP', acceleration: '3.6s', topSpeed: '196 MPH' }
  },

  // ─── JDM ────────────────────────────────────────────────
  {
    id: 'gtr',
    label: 'GT-R R35',
    brand: 'Nissan',
    type: 'sketchfab',
    sketchfabId: 'd7bb335d0b9147b4a2ba1b6c5f5e475e',
    badge: 'JDM',
    badgeColor: '#FF3366',
    category: 'JDM',
    specs: { engine: '3.8L VR38DETT V6', power: '565 HP', acceleration: '2.9s', topSpeed: '196 MPH' }
  },
  {
    id: 'supra',
    label: 'Supra MK4 1998',
    brand: 'Toyota',
    type: 'sketchfab',
    sketchfabId: '2400cd5b8f0b446bb10bdea3436a572b',
    badge: 'JDM',
    badgeColor: '#FF3366',
    category: 'JDM',
    specs: { engine: '3.0L 2JZ-GTE I6', power: '320 HP', acceleration: '4.6s', topSpeed: '155 MPH' }
  },
  {
    id: 'rx7',
    label: 'RX-7 FD',
    brand: 'Mazda',
    type: 'sketchfab',
    sketchfabId: '45cb02e634ed477a9a04bb19813443f2',
    badge: 'JDM',
    badgeColor: '#FF3366',
    category: 'JDM',
    specs: { engine: '1.3L 13B-REW Rotary', power: '255 HP', acceleration: '5.3s', topSpeed: '155 MPH' }
  },
  {
    id: 'evo',
    label: 'Lancer Evo X 2022',
    brand: 'Mitsubishi',
    type: 'sketchfab',
    sketchfabId: '963b8275e8c940d390ccff5abeb0ce7e',
    badge: 'JDM',
    badgeColor: '#FF3366',
    category: 'JDM',
    specs: { engine: '2.0L 4B11T I4', power: '291 HP', acceleration: '4.5s', topSpeed: '155 MPH' }
  },
  {
    id: 'civic',
    label: 'Civic Si',
    brand: 'Honda',
    type: 'sketchfab',
    sketchfabId: 'a0ab182170ed4f2785edbf1d4de347c1',
    badge: 'JDM',
    badgeColor: '#FF3366',
    category: 'JDM',
    specs: { engine: '1.5L L15CA I4', power: '200 HP', acceleration: '6.8s', topSpeed: '137 MPH' }
  },

  // ─── EURO ───────────────────────────────────────────────
  {
    id: 'bmwm4',
    label: 'M4 F82',
    brand: 'BMW',
    type: 'sketchfab',
    sketchfabId: '8e87379f40fd40dcac0a751e22c1a188',
    badge: 'EURO',
    badgeColor: '#4488FF',
    category: 'EURO',
    specs: { engine: '3.0L S55 Twin-Turbo I6', power: '425 HP', acceleration: '3.9s', topSpeed: '155 MPH' }
  },
  {
    id: 'porsche911',
    label: '911 GT3 RS',
    brand: 'Porsche',
    type: 'sketchfab',
    sketchfabId: 'e738eae819c34d19a31dd066c45e0f3d',
    badge: 'EURO',
    badgeColor: '#4488FF',
    category: 'EURO',
    specs: { engine: '4.0L Naturally Aspirated Flat-6', power: '520 HP', acceleration: '3.0s', topSpeed: '193 MPH' }
  },
  {
    id: 'amggt',
    label: 'AMG GT3',
    brand: 'Mercedes',
    type: 'sketchfab',
    sketchfabId: '6a3f7e3455064721b74b7f0b66427a07',
    badge: 'EURO',
    badgeColor: '#4488FF',
    category: 'EURO',
    specs: { engine: '6.2L M159 V8', power: '550 HP', acceleration: '3.0s', topSpeed: '200+ MPH' }
  },
  {
    id: 'audi_r8',
    label: 'R8',
    brand: 'Audi',
    type: 'sketchfab',
    sketchfabId: 'e17e438f076f4427a58d93aa779edaed',
    badge: 'EURO',
    badgeColor: '#4488FF',
    category: 'EURO',
    specs: { engine: '5.2L FSI V10', power: '562 HP', acceleration: '3.4s', topSpeed: '201 MPH' }
  },
  {
    id: 'lambo',
    label: 'Huracán EVO 2019',
    brand: 'Lamborghini',
    type: 'sketchfab',
    sketchfabId: '1e01bcc6aac94b6194979a542f7acd05',
    badge: 'EURO',
    badgeColor: '#4488FF',
    category: 'EURO',
    specs: { engine: '5.2L V10', power: '631 HP', acceleration: '2.9s', topSpeed: '202 MPH' }
  },

  // ─── TRACK ──────────────────────────────────────────────
  {
    id: 'mclaren',
    label: 'McLaren P1 MSO',
    brand: 'McLaren',
    type: 'sketchfab',
    sketchfabId: 'c7687064e08c4be9a0af88e98bcf0a8e',
    badge: 'TRACK',
    badgeColor: '#FFAA00',
    category: 'TRACK',
    specs: { engine: '3.8L Twin-Turbo V8 Hybrid', power: '903 HP', acceleration: '2.8s', topSpeed: '217 MPH' }
  },
  {
    id: 'ferrari488',
    label: '488 GTB 2015',
    brand: 'Ferrari',
    type: 'sketchfab',
    sketchfabId: 'f523b51c1c4a4a8d8b04773aa54efde9',
    badge: 'TRACK',
    badgeColor: '#FFAA00',
    category: 'TRACK',
    specs: { engine: '3.9L F154 Twin-Turbo V8', power: '661 HP', acceleration: '3.0s', topSpeed: '205 MPH' }
  },
  {
    id: 'gt3',
    label: '992 GT3 R',
    brand: 'Porsche',
    type: 'sketchfab',
    sketchfabId: 'e9ca2851f3e140dc85c3d50e6f746211',
    badge: 'TRACK',
    badgeColor: '#FFAA00',
    category: 'TRACK',
    specs: { engine: '4.2L Naturally Aspirated Flat-6', power: '565 HP', acceleration: '2.8s', topSpeed: '185 MPH' }
  },

  // ─── DRIFT ──────────────────────────────────────────────
  {
    id: 'silvia',
    label: 'LB Silhouette S15 2023',
    brand: 'Nissan',
    type: 'sketchfab',
    sketchfabId: '702d9937d68b4542929dfef59d1079cd',
    badge: 'DRIFT',
    badgeColor: '#AA44FF',
    category: 'DRIFT',
    specs: { engine: '2.0L SR20DET (Tuned)', power: '500+ HP', acceleration: 'N/A (Drift)', topSpeed: 'N/A' }
  },
  {
    id: 'ae86',
    label: 'AE86 Sprinter Trueno',
    brand: 'Toyota',
    type: 'sketchfab',
    sketchfabId: 'a5737bf3cc9b4179a6e5ebe173ff70d9',
    badge: 'DRIFT',
    badgeColor: '#AA44FF',
    category: 'DRIFT',
    specs: { engine: '1.6L 4A-GE I4', power: '112 HP', acceleration: '8.5s', topSpeed: '120 MPH' }
  },
  {
    id: 'gtr_drift',
    label: 'Skyline R34 GTR Z-Tune 2005',
    brand: 'Nissan',
    type: 'sketchfab',
    sketchfabId: '6a0e311f8c404fbaad783ed587014c1d',
    badge: 'DRIFT',
    badgeColor: '#AA44FF',
    category: 'DRIFT',
    specs: { engine: '2.8L RB28DETT Twin-Turbo I6', power: '500 HP', acceleration: '3.8s', topSpeed: '203 MPH' }
  },
  {
    id: 'rx7_drift',
    label: 'Veilside RX-7 FD Tokyo Drift 1997',
    brand: 'Mazda',
    type: 'sketchfab',
    sketchfabId: '7db6bd58bb8f405abeb5ed02bcabc960',
    badge: 'DRIFT',
    badgeColor: '#AA44FF',
    category: 'DRIFT',
    specs: { engine: '1.3L 13B-REW Rotary', power: '~300 HP', acceleration: '5.0s', topSpeed: '160 MPH' }
  },
];

const CATEGORIES = ['ALL', 'JDM', 'EURO', 'TRACK', 'STREET', 'DRIFT'];


// Error Boundary to catch WebGL context failures
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("WebGL Error Caught:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-black/80">
          <div className="text-4xl mb-4">⚠️</div>
          <h2 className="text-xl font-heading text-orange mb-2">3D RENDERER FAILED</h2>
          <p className="text-sm text-muted max-w-md">
            WebGL is not supported or hardware acceleration is disabled in your browser. 
            Please check your browser settings to enable 3D features.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}

function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div className="text-orange font-heading text-xl">{progress.toFixed(0)}% loaded</div>
    </Html>
  );
}

export default function TuningStudio() {
  const controlsRef = useRef();
  const { addToast } = useToast();
  const dispatch = useDispatch();
  const [selectedModel, setSelectedModel] = useState(CAR_MODELS[0]);
  const [activeCategory, setActiveCategory] = useState('ALL');

  const filteredModels = activeCategory === 'ALL'
    ? CAR_MODELS
    : CAR_MODELS.filter(m => m.category === activeCategory);

  const handleCameraChange = (view) => {
    if (!controlsRef.current) return;
    const camera = controlsRef.current.object;
    switch (view) {
      case 'FRONT': camera.position.set(0, 1, 6); break;
      case 'SIDE':  camera.position.set(7, 1, 0); break;
      case 'REAR':  camera.position.set(0, 1, -6); break;
      default: break;
    }
  };

  const isSketchfab = selectedModel.type === 'sketchfab';

  return (
    <div className="page studio-page carbon-bg">

      {/* CATEGORY FILTER TABS */}
      <div style={{
        display: 'flex', gap: '8px', padding: '10px 24px',
        background: 'rgba(0,0,0,0.8)', borderBottom: '1px solid rgba(255,255,255,0.06)',
        zIndex: 21, position: 'relative', alignItems: 'center', flexWrap: 'wrap'
      }}>
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => {
              setActiveCategory(cat);
              // Auto-select first model in new category
              const first = cat === 'ALL' ? CAR_MODELS[0] : CAR_MODELS.find(m => m.category === cat);
              if (first) setSelectedModel(first);
            }}
            style={{
              padding: '5px 18px',
              borderRadius: '20px',
              border: `1px solid ${activeCategory === cat ? '#00D4FF' : 'rgba(255,255,255,0.15)'}`,
              background: activeCategory === cat ? 'rgba(0,212,255,0.15)' : 'transparent',
              color: activeCategory === cat ? '#00D4FF' : '#888',
              fontFamily: 'Orbitron, monospace',
              fontSize: '11px',
              letterSpacing: '1.5px',
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: activeCategory === cat ? '0 0 10px rgba(0,212,255,0.25)' : 'none',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* CAR MODEL SELECTOR BAR */}
      <div style={{
        display: 'flex', gap: '12px', padding: '10px 24px',
        background: 'rgba(0,0,0,0.7)', borderBottom: '1px solid rgba(255,255,255,0.08)',
        overflowX: 'auto', zIndex: 20, position: 'relative'
      }}>
        <span style={{ color: '#aaa', fontSize: '11px', fontFamily: 'Orbitron, monospace', letterSpacing: '2px', alignSelf: 'center', marginRight: '8px', whiteSpace: 'nowrap' }}>SELECT MODEL:</span>
        {filteredModels.map((car) => (
          <button
            key={car.id}
            onClick={() => setSelectedModel(car)}
            style={{
              display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
              padding: '8px 16px', border: `1px solid ${selectedModel.id === car.id ? car.badgeColor : 'rgba(255,255,255,0.1)'}`,
              background: selectedModel.id === car.id ? `${car.badgeColor}22` : 'rgba(0,0,0,0.5)',
              borderRadius: '6px', cursor: 'pointer', transition: 'all 0.2s',
              minWidth: '120px', boxShadow: selectedModel.id === car.id ? `0 0 12px ${car.badgeColor}44` : 'none'
            }}
          >
            <span style={{ fontSize: '10px', color: car.badgeColor, fontFamily: 'Orbitron', letterSpacing: '1px' }}>{car.badge}</span>
            <span style={{ fontSize: '14px', color: '#fff', fontWeight: 700 }}>{car.label}</span>
            <span style={{ fontSize: '11px', color: '#aaa' }}>{car.brand}</span>
          </button>
        ))}
      </div>

      <div className="studio-layout">
        
        {/* LEFT PANEL */}
        <aside className="studio-left">
          <div className="studio-panel-title">
            <span className="badge">3D Configuration</span>
          </div>
          
          <div className="p-4">
            {!isSketchfab ? (
              <>
                <PaintSelector />
                <div className="divider my-4 opacity-20"></div>
                <WheelSelector />
              </>
            ) : (
              <div style={{ color: '#aaa', fontSize: '13px', padding: '8px 0', lineHeight: '1.6' }}>
                <p style={{ color: selectedModel.badgeColor, fontFamily: 'Orbitron', fontSize: '11px', marginBottom: '8px', letterSpacing: '1px' }}>
                  SKETCHFAB MODEL
                </p>
                <p><strong style={{ color: '#fff' }}>{selectedModel.brand} {selectedModel.label}</strong></p>
                <p style={{ marginTop: '8px' }}>Use the interactive 3D viewer to rotate, zoom, and inspect the model from all angles.</p>
                <p style={{ marginTop: '12px', fontSize: '11px', color: '#666' }}>Paint & wheel customization available for GLB models only.</p>
              </div>
            )}
          </div>

          <div className="p-4 mt-auto">
            <div className="p-3 bg-black/40 rounded border border-white/10">
              <p className="text-xs text-muted mb-2 font-heading">ACTIVE MODEL</p>
              <p className="text-xs text-white/70">
                <span style={{ color: selectedModel.badgeColor }}>● </span>
                {selectedModel.brand} {selectedModel.label}
              </p>
            </div>
          </div>
        </aside>

        {/* CENTER PANEL: 3D Viewer */}
        <main className="studio-center" style={{ padding: 0, position: 'relative' }}>
          {isSketchfab ? (
            /* Sketchfab Embed */
            <div style={{ width: '100%', height: '100%', position: 'relative' }}>
              <iframe
                title={`${selectedModel.brand} ${selectedModel.label} 3D Model`}
                src={`https://sketchfab.com/models/${selectedModel.sketchfabId}/embed?autostart=1&ui_theme=dark&ui_controls=1&ui_infos=0&ui_watermark=0&ui_watermark_link=0&dnt=1`}
                style={{ width: '100%', height: '100%', border: 'none', display: 'block' }}
                allow="autoplay; fullscreen; xr-spatial-tracking"
                allowFullScreen
              />
              <div style={{
                position: 'absolute', bottom: '16px', left: '50%', transform: 'translateX(-50%)',
                background: 'rgba(0,0,0,0.7)', padding: '6px 16px', borderRadius: '20px',
                color: selectedModel.badgeColor, fontSize: '11px', fontFamily: 'Orbitron',
                letterSpacing: '1px', border: `1px solid ${selectedModel.badgeColor}44`,
                pointerEvents: 'none'
              }}>
                DRAG TO ROTATE · SCROLL TO ZOOM
              </div>
            </div>
          ) : (
            /* GLB R3F Canvas */
            <div style={{ width: '100%', height: '100%', position: 'relative' }}>
              <div className="view-tabs" style={{ position: 'absolute', bottom: '40px', left: '50%', transform: 'translateX(-50%)', zIndex: 10 }}>
                {['FRONT', 'SIDE', 'REAR'].map(v => (
                  <button key={v} className="view-tab" onClick={() => handleCameraChange(v)}>{v}</button>
                ))}
              </div>
              <WebGLErrorBoundary>
                <Canvas shadows camera={{ position: [5, 2, 5], fov: 45 }} onError={(e) => console.error("Canvas error", e)}>
                  <color attach="background" args={['#0d0d0d']} />
                  <ambientLight intensity={0.7} />
                  <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} castShadow />
                  <Suspense fallback={<Loader />}>
                    <CarModel />
                    <Environment preset="city" />
                    <ContactShadows resolution={1024} scale={15} blur={1.5} opacity={0.6} far={10} color="#000000" />
                  </Suspense>
                  <OrbitControls 
                    ref={controlsRef}
                    enablePan={false}
                    minPolarAngle={Math.PI / 4}
                    maxPolarAngle={Math.PI / 2.1}
                    minDistance={4}
                    maxDistance={10}
                  />
                </Canvas>
              </WebGLErrorBoundary>
            </div>
          )}
        </main>

        {/* RIGHT PANEL */}
        <aside className="studio-right">
          <div className="studio-panel-title">
            <span className="badge badge-cyan">Build Summary</span>
          </div>
          <div className="p-4 flex flex-col gap-4">
            <div style={{ padding: '12px', background: 'rgba(255,255,255,0.03)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.06)' }}>
              <p style={{ fontSize: '10px', color: '#aaa', fontFamily: 'Orbitron', marginBottom: '6px', letterSpacing: '1px' }}>VEHICLE</p>
              <p style={{ color: '#fff', fontWeight: 700 }}>{selectedModel.brand}</p>
              <p style={{ color: '#aaa', fontSize: '13px', marginBottom: selectedModel.specs ? '12px' : '0' }}>{selectedModel.label}</p>
              
              {selectedModel.specs && (
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '12px', marginTop: '4px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                  <div>
                    <p style={{ fontSize: '9px', color: '#888', textTransform: 'uppercase', marginBottom: '2px' }}>Engine</p>
                    <p style={{ fontSize: '11px', color: '#ddd' }}>{selectedModel.specs.engine}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '9px', color: '#888', textTransform: 'uppercase', marginBottom: '2px' }}>Power</p>
                    <p style={{ fontSize: '11px', color: '#ddd' }}>{selectedModel.specs.power}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '9px', color: '#888', textTransform: 'uppercase', marginBottom: '2px' }}>0-60 MPH</p>
                    <p style={{ fontSize: '11px', color: '#ddd' }}>{selectedModel.specs.acceleration}</p>
                  </div>
                  <div>
                    <p style={{ fontSize: '9px', color: '#888', textTransform: 'uppercase', marginBottom: '2px' }}>Top Speed</p>
                    <p style={{ fontSize: '11px', color: '#ddd' }}>{selectedModel.specs.topSpeed}</p>
                  </div>
                </div>
              )}
            </div>
            <p className="text-sm text-muted">Your real-time 3D configuration syncs automatically.</p>
            <button
              className="btn-primary w-full justify-center mt-4"
              onClick={() => {
                dispatch(addCarToGarage({
                  name: selectedModel.label,
                  year: new Date().getFullYear(),
                  hp: selectedModel.specs ? parseInt(selectedModel.specs.power) : 300,
                  score: Math.floor(Math.random() * 20) + 75,
                  brand: selectedModel.brand
                }));
                addToast(`${selectedModel.brand} ${selectedModel.label} saved to Garage!`, 'success');
              }}
            >
              ✓ Save to Garage
            </button>
          </div>
        </aside>
      </div>

      {/* BOTTOM BAR */}
      <div className="studio-bottombar">
        <div className="bottombar-cost">
          <span className="cost-label">Active Model</span>
          <span className="cost-value text-cyan">{selectedModel.brand.toUpperCase()} {selectedModel.label.toUpperCase()}</span>
        </div>
        <div className="bottombar-actions">
          <button className="btn-ghost" onClick={() => addToast('🔗 Link copied!', 'info')}>🔗 Share</button>
          <button className="btn-primary" onClick={() => addToast('📄 Exporting...', 'info')}>📄 Export Spec</button>
        </div>
      </div>
    </div>
  );
}
