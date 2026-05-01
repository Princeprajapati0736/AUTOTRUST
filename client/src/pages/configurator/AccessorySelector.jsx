import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toggleAccessory } from '../../store/configuratorSlice';

const ACCESSORIES = [
  { id: 'carbon_pack', name: 'Exterior Carbon Fiber Package', price: 6500 },
  { id: 'sport_exhaust', name: 'Titanium Sport Exhaust', price: 4800 },
  { id: 'telemetry', name: 'Track Telemetry System', price: 2100 },
  { id: 'cover', name: 'Premium Car Cover', price: 800 },
];

export default function AccessorySelector() {
  const dispatch = useDispatch();
  const { selectedAccessories } = useSelector((state) => state.configurator);

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 tracking-wide">Options & Accessories</h2>
      <p className="text-gray-400 text-sm mb-8">Add final touches and premium features to your build.</p>
      
      <div className="space-y-4">
        {ACCESSORIES.map((acc) => {
          const isSelected = selectedAccessories.some(a => a.id === acc.id);
          return (
            <div 
              key={acc.id}
              className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all duration-300
                ${isSelected ? 'bg-[#1E293B] border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.2)]' : 'bg-[#0F172A] border-gray-800 hover:border-gray-600'}`}
              onClick={() => dispatch(toggleAccessory(acc))}
            >
              <div className="flex items-center gap-4">
                <div className={`w-6 h-6 rounded border flex items-center justify-center transition-colors
                  ${isSelected ? 'bg-blue-600 border-blue-600' : 'bg-[#111] border-gray-600'}`}>
                  {isSelected && <span className="text-white text-xs">✓</span>}
                </div>
                <div>
                  <h4 className={`font-semibold ${isSelected ? 'text-white' : 'text-gray-300'}`}>{acc.name}</h4>
                </div>
              </div>
              <span className={`text-sm font-medium ${isSelected ? 'text-blue-400' : 'text-gray-500'}`}>
                +${acc.price.toLocaleString()}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
