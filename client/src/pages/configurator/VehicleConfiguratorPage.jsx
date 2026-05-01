import React, { useState } from 'react';
import ConfiguratorLayout from './ConfiguratorLayout';
import ColorSelector from './ColorSelector';
import WheelSelector from './WheelSelector';
import InteriorSelector from './InteriorSelector';
import AccessorySelector from './AccessorySelector';
import SummaryPanel from './SummaryPanel';

const MAIN_TABS = ['EXTERIOR', 'INTERIOR', 'EQUIPMENT', 'SUMMARY'];

export default function VehicleConfiguratorPage() {
  const [activeTab, setActiveTab] = useState('EXTERIOR');
  // For sub-navigation within a tab
  const [subTab, setSubTab] = useState('PAINT'); 

  const renderOptions = () => {
    switch (activeTab) {
      case 'EXTERIOR':
        return (
          <div className="flex flex-col h-full animate-fade-in">
            <div className="flex gap-6 mb-6 border-b border-gray-800 pb-2">
              {['PAINT', 'WHEELS', 'CALIPERS'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setSubTab(tab)}
                  className={`text-xs font-bold tracking-widest transition-colors ${
                    subTab === tab ? 'text-white' : 'text-gray-600 hover:text-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
              {subTab === 'PAINT' && <ColorSelector />}
              {subTab === 'WHEELS' && <WheelSelector />}
              {subTab === 'CALIPERS' && <div className="text-gray-400 text-sm p-4">Caliper options coming soon.</div>}
            </div>
          </div>
        );
      case 'INTERIOR':
        return (
          <div className="flex flex-col h-full animate-fade-in">
            <div className="flex gap-6 mb-6 border-b border-gray-800 pb-2">
              {['COLORS', 'MATERIALS', 'SEATS'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setSubTab(tab)}
                  className={`text-xs font-bold tracking-widest transition-colors ${
                    subTab === tab ? 'text-white' : 'text-gray-600 hover:text-gray-300'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
              <InteriorSelector />
            </div>
          </div>
        );
      case 'EQUIPMENT':
        return <AccessorySelector />;
      case 'SUMMARY':
        return <SummaryPanel />;
      default:
        return <ColorSelector />;
    }
  };

  return (
    <div className="bg-[#050505] text-white min-h-[calc(100vh-80px)] flex flex-col font-sans selection:bg-[#00d4ff] selection:text-black">
      {/* Premium Header */}
      <div className="border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md sticky top-0 z-30">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="text-sm font-bold tracking-[0.2em] text-white/90">
              CONFIGURATOR
            </div>
            <div className="hidden md:flex items-center gap-1">
              {MAIN_TABS.map((tab, idx) => (
                <React.Fragment key={tab}>
                  <button
                    onClick={() => {
                      setActiveTab(tab);
                      setSubTab(tab === 'EXTERIOR' ? 'PAINT' : tab === 'INTERIOR' ? 'COLORS' : '');
                    }}
                    className={`px-4 py-2 text-xs font-semibold tracking-widest uppercase transition-all duration-300 ${
                      activeTab === tab 
                        ? 'text-white bg-white/5 rounded-sm' 
                        : 'text-gray-500 hover:text-gray-200'
                    }`}
                  >
                    {tab}
                  </button>
                  {idx < MAIN_TABS.length - 1 && <span className="text-gray-800">/</span>}
                </React.Fragment>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-4">
             <button className="text-xs tracking-widest text-gray-400 hover:text-white uppercase transition-colors">
               Save Code
             </button>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex-1 flex overflow-hidden">
        <ConfiguratorLayout optionsPanel={renderOptions()} />
      </div>
    </div>
  );
}
