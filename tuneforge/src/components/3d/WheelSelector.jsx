import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setWheel } from '../../store/configuratorSlice';

const wheels = [
  { id: 'wheel1', name: 'Forged Split 5-Spoke', style: 'Track', color: 'Gloss Black' },
  { id: 'wheel2', name: 'Aero Disc', style: 'Drag', color: 'Machined Silver' },
  { id: 'wheel3', name: 'Deep Dish Mesh', style: 'Street', color: 'Bronze' },
];

export default function WheelSelector() {
  const dispatch = useDispatch();
  const selectedWheel = useSelector((state) => state.configurator.selectedWheel);

  return (
    <div className="mb-6">
      <h3 className="text-sm font-heading tracking-widest mb-3">WHEELS</h3>
      
      <div className="flex flex-col gap-2">
        {wheels.map((wheel) => (
          <button
            key={wheel.id}
            onClick={() => dispatch(setWheel(wheel.id))}
            className={`flex flex-col items-start p-3 rounded border text-left transition-all ${
              selectedWheel === wheel.id
                ? 'bg-orange/10 border-orange shadow-[0_0_15px_rgba(255,107,0,0.2)]'
                : 'bg-black/40 border-white/10 hover:border-white/30 hover:bg-white/5'
            }`}
          >
            <div className="flex justify-between w-full items-center mb-1">
              <span className={`font-heading text-sm ${selectedWheel === wheel.id ? 'text-orange' : 'text-white'}`}>
                {wheel.name}
              </span>
              {selectedWheel === wheel.id && (
                <span className="text-xs text-orange">●</span>
              )}
            </div>
            <div className="flex gap-2 text-[10px] uppercase tracking-wider text-muted font-heading">
              <span className="bg-white/10 px-1.5 py-0.5 rounded">{wheel.style}</span>
              <span className="bg-white/10 px-1.5 py-0.5 rounded">{wheel.color}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
