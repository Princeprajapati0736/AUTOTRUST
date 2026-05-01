import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import ThreeDViewer from './ThreeDViewer';

export default function VehiclePreview() {
  const { selectedColor, selectedWheel } = useSelector((state) => state.configurator);
  const [scenario, setScenario] = useState('day');

  return (
    <div className="w-full flex flex-col items-center justify-center relative h-full">
      {/* Scenario Toggle */}
      <div className="absolute top-6 right-6 z-20 flex gap-2 bg-black/50 backdrop-blur-md p-1 rounded-full border border-white/10">
        <button 
          onClick={() => setScenario('day')}
          className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all ${
            scenario === 'day' ? 'bg-white text-black' : 'text-gray-400 hover:text-white'
          }`}
        >
          Studio
        </button>
        <button 
          onClick={() => setScenario('night')}
          className={`px-4 py-1.5 rounded-full text-xs font-medium tracking-wider uppercase transition-all ${
            scenario === 'night' ? 'bg-[#00d4ff] text-black shadow-[0_0_10px_rgba(0,212,255,0.5)]' : 'text-gray-400 hover:text-white'
          }`}
        >
          Neon Night
        </button>
      </div>

      {/* 3D Viewer */}
      <ThreeDViewer selectedColor={selectedColor} scenario={scenario} />

      {/* Configuration Details Overlay */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20 pointer-events-none">
        <div className="bg-black/60 backdrop-blur-md border border-white/10 px-6 py-2 rounded-full shadow-2xl flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: selectedColor?.hex || '#fff' }} />
            <span className="text-xs font-medium tracking-widest text-gray-200 uppercase">
              {selectedColor?.name || 'Standard'}
            </span>
          </div>
          <div className="w-px h-4 bg-white/20" />
          <span className="text-xs font-medium tracking-widest text-gray-200 uppercase">
            {selectedWheel?.name || 'Standard Wheels'}
          </span>
        </div>
        <div className="text-white/40 text-[10px] tracking-[0.2em] uppercase">
          Drag to Rotate · Scroll to Zoom
        </div>
      </div>
    </div>
  );
}
