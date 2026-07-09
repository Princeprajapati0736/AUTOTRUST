import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import configuratorService from '../../services/configuratorService';

export default function SummaryPanel() {
  const [isSaving, setIsSaving] = useState(false);
  const { 
    selectedColor, 
    selectedWheel, 
    selectedCaliper,
    selectedInterior, 
    selectedAccessories,
    basePrice,
    totalPrice 
  } = useSelector((state) => state.configurator);

  const handleSaveBuild = async () => {
    try {
      setIsSaving(true);
      const configData = {
        selectedColor,
        selectedWheel,
        selectedCaliper,
        selectedInterior,
        selectedAccessories,
        totalPrice
      };
      
      await configuratorService.saveConfiguration('AutoTrust Dream Build', configData);
      toast.success('Configuration saved to your Garage!');
    } catch (error) {
      console.error('Save failed:', error);
      toast.error('Failed to save configuration. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="animate-fade-in flex flex-col h-full">
      <h2 className="text-2xl font-bold mb-6 tracking-wide">Configuration Summary</h2>
      
      <div className="flex-1 overflow-y-auto space-y-6 pr-2 custom-scrollbar">
        {/* Base Vehicle */}
        <div className="border-b border-gray-800 pb-4">
          <div className="flex justify-between items-start mb-2">
            <h3 className="font-semibold text-gray-300">Base Vehicle</h3>
            <span className="font-medium">${basePrice.toLocaleString()}</span>
          </div>
          <p className="text-sm text-gray-500">AutoTrust Sport Coupe - 2026 Model</p>
        </div>

        {/* Options */}
        <div className="border-b border-gray-800 pb-4 space-y-4">
          <h3 className="font-semibold text-gray-300">Selected Options</h3>
          
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full border border-gray-600" style={{ backgroundColor: selectedColor.hex }} />
              <span className="text-gray-400">Exterior: {selectedColor.name}</span>
            </div>
            <span className="text-gray-500">{selectedColor.price === 0 ? 'Included' : `+$${selectedColor.price.toLocaleString()}`}</span>
          </div>

          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-3">
              <span className="text-gray-400">Wheels: {selectedWheel.name}</span>
            </div>
            <span className="text-gray-500">{selectedWheel.price === 0 ? 'Included' : `+$${selectedWheel.price.toLocaleString()}`}</span>
          </div>

          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full border border-gray-600" style={{ backgroundColor: selectedCaliper.hex }} />
              <span className="text-gray-400">Calipers: {selectedCaliper.name}</span>
            </div>
            <span className="text-gray-500">{selectedCaliper.price === 0 ? 'Included' : `+$${selectedCaliper.price.toLocaleString()}`}</span>
          </div>

          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-3">
              <span className="text-gray-400">Interior: {selectedInterior.name}</span>
            </div>
            <span className="text-gray-500">{selectedInterior.price === 0 ? 'Included' : `+$${selectedInterior.price.toLocaleString()}`}</span>
          </div>
        </div>

        {/* Accessories */}
        {selectedAccessories.length > 0 && (
          <div className="border-b border-gray-800 pb-4 space-y-3">
            <h3 className="font-semibold text-gray-300">Accessories</h3>
            {selectedAccessories.map(acc => (
              <div key={acc.id} className="flex justify-between items-center text-sm">
                <span className="text-gray-400">{acc.name}</span>
                <span className="text-gray-500">+${acc.price.toLocaleString()}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer / Total */}
      <div className="mt-6 pt-6 border-t border-gray-800">
        <div className="flex justify-between items-end mb-6">
          <span className="text-gray-400 tracking-wide uppercase text-sm">Estimated Total</span>
          <span className="text-3xl font-bold text-blue-500">${totalPrice.toLocaleString()}</span>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={handleSaveBuild}
            disabled={isSaving}
            className={`flex-1 py-3 px-4 bg-gray-800 hover:bg-gray-700 text-white rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${isSaving ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {isSaving ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : null}
            {isSaving ? 'Saving...' : 'Save Build'}
          </button>
          <button className="flex-1 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold shadow-lg shadow-blue-600/30 transition-all duration-300">
            Proceed to Cart
          </button>
        </div>
        <div className="mt-4 text-center">
          <Link to="/" className="text-xs text-gray-500 hover:text-gray-300 underline underline-offset-4">
            Cancel & Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
