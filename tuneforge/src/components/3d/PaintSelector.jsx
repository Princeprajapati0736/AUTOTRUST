import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setColor, setMaterial } from '../../store/configuratorSlice';

const colors = [
  { name: 'Ice Cyan', value: '#00D4FF' },
  { name: 'Jet Black', value: '#111111' },
  { name: 'Pearl White', value: '#F0F0F0' },
  { name: 'Neon Orange', value: '#FF6B00' },
  { name: 'Racing Red', value: '#E53935' },
  { name: 'Midnight Purple', value: '#4A148C' },
];

const materials = [
  { id: 'matte', label: 'Matte' },
  { id: 'gloss', label: 'Gloss' },
  { id: 'metallic', label: 'Metallic' },
];

export default function PaintSelector() {
  const dispatch = useDispatch();
  const selectedColor = useSelector((state) => state.configurator.selectedColor);
  const selectedMaterial = useSelector((state) => state.configurator.selectedMaterial);

  return (
    <div className="mb-6">
      <h3 className="text-sm font-heading tracking-widest mb-3">BODY PAINT</h3>
      
      {/* Colors */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {colors.map((color) => (
          <button
            key={color.value}
            onClick={() => dispatch(setColor(color.value))}
            className={`h-10 rounded border-2 transition-all ${
              selectedColor === color.value 
                ? 'border-orange shadow-[0_0_10px_rgba(255,107,0,0.5)] scale-110 z-10' 
                : 'border-white/10 hover:border-white/30'
            }`}
            style={{ backgroundColor: color.value }}
            title={color.name}
          />
        ))}
      </div>

      {/* Materials */}
      <div className="flex bg-black/50 p-1 rounded border border-white/10">
        {materials.map((mat) => (
          <button
            key={mat.id}
            onClick={() => dispatch(setMaterial(mat.id))}
            className={`flex-1 py-1.5 text-xs font-heading tracking-widest rounded transition-colors ${
              selectedMaterial === mat.id
                ? 'bg-orange text-black'
                : 'text-muted hover:text-white hover:bg-white/5'
            }`}
          >
            {mat.label}
          </button>
        ))}
      </div>
    </div>
  );
}
