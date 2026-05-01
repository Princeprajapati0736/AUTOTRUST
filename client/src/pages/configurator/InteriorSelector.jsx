import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setInterior } from '../../store/configuratorSlice';

const INTERIORS = [
  { id: 'black_leather', name: 'Nero Ade Leather', price: 0 },
  { id: 'white_leather', name: 'Bianco Leda Leather', price: 1500 },
  { id: 'alcantara', name: 'Nero Cosmus Alcantara', price: 3200 },
];

export default function InteriorSelector() {
  const dispatch = useDispatch();
  const { selectedInterior } = useSelector((state) => state.configurator);

  return (
    <div className="animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 tracking-wide">Interior Trim</h2>
      <p className="text-gray-400 text-sm mb-8">Customize the cabin materials and color scheme.</p>
      
      <div className="space-y-4">
        {INTERIORS.map((interior) => {
          const isSelected = selectedInterior.id === interior.id;
          return (
            <div 
              key={interior.id}
              className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all duration-300
                ${isSelected ? 'bg-[#1E293B] border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.2)]' : 'bg-[#0F172A] border-gray-800 hover:border-gray-600'}`}
              onClick={() => dispatch(setInterior(interior))}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded shadow-inner ${interior.id.includes('white') ? 'bg-gray-200' : 'bg-[#222]'}`} />
                <div>
                  <h4 className={`font-semibold ${isSelected ? 'text-white' : 'text-gray-300'}`}>{interior.name}</h4>
                </div>
              </div>
              <span className={`text-sm font-medium ${isSelected ? 'text-blue-400' : 'text-gray-500'}`}>
                {interior.price === 0 ? 'Included' : `+$${interior.price.toLocaleString()}`}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
