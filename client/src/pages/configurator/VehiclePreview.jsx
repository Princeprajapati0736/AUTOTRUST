import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import ThreeDViewer from './ThreeDViewer';

export default function VehiclePreview() {
  const { selectedColor, selectedWheel, selectedCaliper } = useSelector((state) => state.configurator);
  const [scenario, setScenario] = useState('day');

  return (
    <div className="w-full h-full relative">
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
      <ThreeDViewer 
        selectedColor={selectedColor} 
        selectedWheel={selectedWheel} 
        selectedCaliper={selectedCaliper}
        scenario={scenario} 
      />

      {/* Configuration Details Overlay */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20 pointer-events-none">
        <div className="bg-black/40 backdrop-blur-xl border border-white/10 px-8 py-3 rounded-2xl shadow-2xl flex items-center gap-6">
          <div className="flex flex-col gap-1 items-center">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedColor?.hex || '#fff' }} />
            <span className="text-[10px] font-bold tracking-widest text-white uppercase">{selectedColor?.name}</span>
          </div>
          <div className="w-px h-6 bg-white/10" />
          <div className="flex flex-col gap-1 items-center">
            <div className="text-[10px] font-bold tracking-widest text-white uppercase">{selectedWheel?.name}</div>
          </div>
          <div className="w-px h-6 bg-white/10" />
          <div className="flex flex-col gap-1 items-center">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedCaliper?.hex || '#fff' }} />
            <span className="text-[10px] font-bold tracking-widest text-white uppercase">Caliper</span>
          </div>
        </div>
        <div className="text-white/40 text-[10px] tracking-[0.2em] uppercase">
          Drag to Rotate · Scroll to Zoom
        </div>
      </div>
    </div>
  );
}
