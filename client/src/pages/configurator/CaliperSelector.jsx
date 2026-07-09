import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setCaliper } from '../../store/configuratorSlice';

const CALIPERS = [
  { id: 'black', name: 'Nero Black', hex: '#111111', price: 0 },
  { id: 'yellow', name: 'Giallo Auge (Yellow)', hex: '#FFD700', price: 1200 },
  { id: 'red', name: 'Rosso Mars (Red)', hex: '#CC0000', price: 1200 },
  { id: 'green', name: 'Verde Mantis (Green)', hex: '#00FF00', price: 1200 },
  { id: 'orange', name: 'Arancio Borealis', hex: '#FF8C00', price: 1200 },
];

export default function CaliperSelector() {
  const dispatch = useDispatch();
  const { selectedCaliper } = useSelector((state) => state.configurator);

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h3 className="text-[10px] font-bold tracking-[0.3em] text-white/40 uppercase mb-6">
          Brake Caliper Color
        </h3>
        <div className="grid grid-cols-2 gap-4">
          {CALIPERS.map((caliper) => {
            const isSelected = selectedCaliper.id === caliper.id;
            return (
              <button
                key={caliper.id}
                onClick={() => dispatch(setCaliper(caliper))}
                className={`group relative flex flex-col p-4 rounded-xl border transition-all duration-500 ${
                  isSelected 
                    ? 'bg-white/10 border-white/40 shadow-[0_0_20px_rgba(255,255,255,0.05)]' 
                    : 'bg-black/20 border-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div 
                    className="w-8 h-8 rounded-full border border-white/20 shadow-inner"
                    style={{ backgroundColor: caliper.hex }}
                  />
                  <div className="text-left">
                    <div className="text-xs font-bold text-white tracking-wider">
                      {caliper.name}
                    </div>
                    <div className="text-[10px] text-white/40 font-mono mt-0.5">
                      {caliper.price === 0 ? 'COMPLIMENTARY' : `+$${caliper.price.toLocaleString()}`}
                    </div>
                  </div>
                </div>
                
                {isSelected && (
                  <div className="absolute top-3 right-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 p-6 rounded-2xl">
        <p className="text-[10px] leading-loose text-white/40 tracking-widest uppercase">
          Precision-engineered calipers featuring high-performance ceramic coatings.
          Designed to maintain thermal efficiency while providing an iconic aesthetic accent.
        </p>
      </div>
    </div>
  );
}
