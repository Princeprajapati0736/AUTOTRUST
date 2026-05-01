import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setColor } from '../../store/configuratorSlice';

const COLOR_CATEGORIES = {
  SOLID: [
    { id: 'black', name: 'Nero Noctis', hex: '#0a0a0a', price: 0 },
    { id: 'white', name: 'Bianco Monocerus', hex: '#f0f0f0', price: 0 },
    { id: 'red', name: 'Rosso Mars', hex: '#9e0000', price: 3500 },
  ],
  METALLIC: [
    { id: 'yellow', name: 'Giallo Inti', hex: '#e6c820', price: 3500 },
    { id: 'blue', name: 'Blu Eleos', hex: '#0f204a', price: 4200 },
    { id: 'green', name: 'Verde Mantis', hex: '#588a1e', price: 5000 },
  ],
  MATTE: [
    { id: 'matte_black', name: 'Nero Nemesis', hex: '#1c1c1c', price: 10500 },
    { id: 'matte_grey', name: 'Grigio Titans', hex: '#404040', price: 10500 },
  ]
};

export default function ColorSelector() {
  const dispatch = useDispatch();
  const { selectedColor } = useSelector((state) => state.configurator);
  const [activeCategory, setActiveCategory] = useState('SOLID');

  return (
    <div className="animate-fade-in pb-20">
      <div className="mb-8">
        <h2 className="text-xl font-light tracking-[0.1em] text-white/90 mb-2">PAINTWORKS</h2>
        <p className="text-gray-500 text-xs tracking-wider uppercase">Select your expression</p>
      </div>
      
      {/* Category Pills */}
      <div className="flex gap-3 mb-8 overflow-x-auto pb-2 custom-scrollbar">
        {Object.keys(COLOR_CATEGORIES).map(cat => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs tracking-widest uppercase transition-all whitespace-nowrap ${
              activeCategory === cat 
                ? 'bg-white text-black font-semibold' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Colors Grid */}
      <div className="grid grid-cols-3 gap-x-4 gap-y-8">
        {COLOR_CATEGORIES[activeCategory].map((color) => {
          const isSelected = selectedColor?.id === color.id;
          return (
            <div 
              key={color.id}
              className="flex flex-col items-center cursor-pointer group"
              onClick={() => dispatch(setColor(color))}
            >
              <div 
                className={`w-14 h-14 rounded-full mb-4 shadow-[0_4px_15px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:scale-110 
                  ${isSelected ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0a0a0a]' : 'ring-1 ring-white/10'}`}
                style={{ backgroundColor: color.hex }}
              />
              <span className={`text-[10px] font-medium text-center tracking-widest uppercase transition-colors line-clamp-2 h-8 ${isSelected ? 'text-white' : 'text-gray-400 group-hover:text-gray-200'}`}>
                {color.name}
              </span>
              <span className="text-[10px] text-gray-600 tracking-wider mt-1 font-mono">
                {color.price === 0 ? 'INCL.' : `+$${color.price.toLocaleString()}`}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
