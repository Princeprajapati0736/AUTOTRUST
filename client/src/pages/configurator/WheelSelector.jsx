import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setWheel } from '../../store/configuratorSlice';

const WHEELS = [
  { id: 'standard', name: '20" Standard Alloy', price: 0 },
  { id: 'sport', name: '21" Sport Forged', price: 2500 },
  { id: 'carbon', name: '21" Carbon Fiber', price: 8500 },
];

export default function WheelSelector() {
  const dispatch = useDispatch();
  const { selectedWheel } = useSelector((state) => state.configurator);

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 tracking-wide">Rims & Tires</h2>
      <p className="text-gray-400 text-sm mb-8">Select wheels to enhance performance and aesthetics.</p>
      
      <div className="space-y-4">
        {WHEELS.map((wheel) => {
          const isSelected = selectedWheel.id === wheel.id;
          return (
            <div 
              key={wheel.id}
              className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all duration-300
                ${isSelected ? 'bg-[#1E293B] border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.2)]' : 'bg-[#0F172A] border-gray-800 hover:border-gray-600'}`}
              onClick={() => dispatch(setWheel(wheel))}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-black rounded-full border border-gray-700 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full border border-gray-500 opacity-50" />
                </div>
                <div>
                  <h4 className={`font-semibold ${isSelected ? 'text-white' : 'text-gray-300'}`}>{wheel.name}</h4>
                </div>
              </div>
              <span className={`text-sm font-medium ${isSelected ? 'text-blue-400' : 'text-gray-500'}`}>
                {wheel.price === 0 ? 'Included' : `+$${wheel.price.toLocaleString()}`}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
