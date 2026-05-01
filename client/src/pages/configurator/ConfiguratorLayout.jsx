import React from 'react';
import VehiclePreview from './VehiclePreview';

export default function ConfiguratorLayout({ optionsPanel }) {
  return (
    <div className="flex flex-col lg:flex-row w-full h-full relative">
      {/* Left Section - Edge to Edge 3D Preview */}
      <div className="w-full lg:w-3/4 bg-black relative min-h-[60vh] lg:min-h-0 lg:h-[calc(100vh-144px)] border-r border-white/5">
        <VehiclePreview />
      </div>

      {/* Right Section - Floating Options Panel */}
      <div className="w-full lg:w-1/4 bg-[#0a0a0a] flex flex-col lg:h-[calc(100vh-144px)] relative z-20 shadow-[-10px_0_30px_rgba(0,0,0,0.5)]">
        {/* Subtle top gradient for depth */}
        <div className="absolute top-0 left-0 right-0 h-4 bg-gradient-to-b from-black/20 to-transparent pointer-events-none z-10" />
        
        <div className="flex-1 p-6 overflow-y-auto custom-scrollbar">
          {optionsPanel}
        </div>
        
        {/* Subtle bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />
      </div>
    </div>
  );
}
