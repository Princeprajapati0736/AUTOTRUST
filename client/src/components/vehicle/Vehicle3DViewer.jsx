import { useState, useEffect } from 'react';

/**
 * Vehicle3DViewer – uses Google <model-viewer> web component.
 * Maps car brand/body-type to the closest free open-source .glb model.
 * Supports AR ("View in Your Space") on supported Android/iOS devices.
 */

// Inject Google model-viewer script once
let scriptInjected = false;
const injectScript = () => {
  if (scriptInjected || document.querySelector('script[data-model-viewer]')) return;
  scriptInjected = true;
  const s = document.createElement('script');
  s.type = 'module';
  s.setAttribute('data-model-viewer', '1');
  s.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/3.4.0/model-viewer.min.js';
  document.head.appendChild(s);
};

// Map brand/body keywords → free public .glb models
const resolveModel = (brand = '', bodyType = '', modelName = '') => {
  const b = `${brand} ${bodyType} ${modelName}`.toLowerCase();

  if (b.includes('ferrari') || b.includes('lamborghini') || b.includes('porsche'))
    return 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/ferrari.glb';

  if (b.includes('buggy') || b.includes('thar') || b.includes('jeep') || b.includes('defender') || b.includes('4x4'))
    return 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/Buggy/glTF-Binary/Buggy.glb';

  if (b.includes('truck') || b.includes('pickup') || b.includes('fortuner') || b.includes('innova') || b.includes('suv'))
    return 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/CesiumMilkTruck/glTF-Binary/CesiumMilkTruck.glb';

  if (b.includes('bmw') || b.includes('mercedes') || b.includes('audi') || b.includes('sedan') || b.includes('honda') || b.includes('city'))
    return 'https://raw.githubusercontent.com/mrdoob/three.js/master/examples/models/gltf/ferrari.glb';

  if (b.includes('hatchback') || b.includes('swift') || b.includes('baleno') || b.includes('i20') || b.includes('altroz'))
    return 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/ToyCar/glTF-Binary/ToyCar.glb';

  // Default – compact sports car
  return 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/ToyCar/glTF-Binary/ToyCar.glb';
};

const CAMERA_PRESETS = [
  { label: 'Front', orbit: '0deg 80deg auto' },
  { label: 'Side', orbit: '90deg 75deg auto' },
  { label: 'Rear', orbit: '180deg 80deg auto' },
  { label: 'Top', orbit: '45deg 30deg auto' },
];

const Vehicle3DViewer = ({ modelUrl, make, bodyType, modelName }) => {
  const [ready, setReady] = useState(false);
  const [orbit, setOrbit] = useState('45deg 75deg auto');
  const [loadError, setLoadError] = useState(false);

  useEffect(() => { injectScript(); }, []);

  const glbSrc = modelUrl || resolveModel(make, bodyType, modelName);

  return (
    <div className="w-full relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 shadow-2xl"
      style={{ aspectRatio: '16/10' }}>

      {/* Loading overlay */}
      {!ready && !loadError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin shadow-lg" />
          <p className="text-white/80 text-sm font-semibold animate-pulse">Loading 3D Model…</p>
          <div className="flex gap-1 mt-1">
            {[0, 1, 2].map(i => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/40 animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
            ))}
          </div>
        </div>
      )}

      {loadError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 text-white">
          <span className="text-4xl">🚗</span>
          <p className="font-bold text-lg">3D Model Unavailable</p>
          <p className="text-sm text-white/60">Upload a .glb model to enable full 3D view</p>
        </div>
      )}

      {/* Badges */}
      <div className="absolute top-4 left-4 z-20 flex gap-2">
        <div className="bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-extrabold px-3 py-1.5 rounded-full flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          INTERACTIVE 3D
        </div>
      </div>

      {/* Camera Presets */}
      <div className="absolute top-4 right-4 z-20 flex flex-col gap-1">
        {CAMERA_PRESETS.map(p => (
          <button
            key={p.label}
            onClick={() => setOrbit(p.orbit)}
            className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border transition backdrop-blur-sm
              ${orbit === p.orbit
                ? 'bg-blue-500 border-blue-400 text-white'
                : 'bg-black/40 border-white/10 text-white/70 hover:bg-white/10'}`}
          >
            {p.label}
          </button>
        ))}
      </div>

      {/* Controls hint */}
      <div className="absolute bottom-4 left-4 z-20 flex gap-2 text-white/60 text-[10px] font-semibold pointer-events-none">
        <span>🖱️ Drag = Rotate</span>
        <span>🔍 Scroll = Zoom</span>
      </div>

      {/* model-viewer */}
      {!loadError && (
        <model-viewer
          src={glbSrc}
          auto-rotate
          rotation-per-second="20deg"
          camera-controls
          touch-action="pan-y"
          shadow-intensity="1.2"
          shadow-softness="0.6"
          exposure="1.3"
          environment-image="neutral"
          camera-orbit={orbit}
          interaction-prompt="none"
          ar
          ar-modes="webxr scene-viewer quick-look"
          onLoad={() => setReady(true)}
          onError={() => setLoadError(true)}
          style={{
            width: '100%',
            height: '100%',
            outline: 'none',
            background: 'transparent',
          }}
        >
          {/* AR button */}
          <button
            slot="ar-button"
            style={{
              position: 'absolute',
              bottom: '16px',
              right: '16px',
              background: 'linear-gradient(135deg, #3B82F6, #6366F1)',
              color: 'white',
              border: 'none',
              borderRadius: '12px',
              padding: '10px 18px',
              fontWeight: '700',
              fontSize: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 4px 12px rgba(59,130,246,0.5)',
            }}
          >
            👁️ View in AR
          </button>
        </model-viewer>
      )}
    </div>
  );
};

export default Vehicle3DViewer;
