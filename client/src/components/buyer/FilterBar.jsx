import { useState } from 'react';
import { BRANDS, BRAND_LIST, FUEL_TYPES, TRANSMISSION_TYPES, SORT_OPTIONS } from '../../utils/constants';
import { FunnelIcon, XMarkIcon, MapPinIcon } from '@heroicons/react/24/outline';
import useGeoLocation from '../../hooks/useGeoLocation';

/**
 * Sidebar filter bar for vehicle browsing.
 * @param {{ filters: Object, setFilters: Function, onApply: Function, onReset: Function, onNearby: Function }} props
 */
const FilterBar = ({ filters, setFilters, onApply, onReset, onNearby }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lat, lng, loading: geoLoading, getLocation } = useGeoLocation();

  const update = (key, value) => setFilters(prev => ({ ...prev, [key]: value }));

  const handleNearby = () => {
    if (lat && lng) {
      onNearby({ lat, lng });
    } else {
      getLocation();
      // Will trigger once location is available
    }
  };

  const activeCount = Object.entries(filters).filter(([k, v]) => v && v !== '' && v !== false && k !== 'sortBy').length;

  const filterContent = (
    <div className="space-y-5">
      {/* Brand */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Brand</label>
        <select
          value={filters.brand || ''}
          onChange={e => { update('brand', e.target.value); update('model', ''); }}
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        >
          <option value="">All Brands</option>
          {BRAND_LIST.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>

      {/* Model */}
      {filters.brand && (
        <div>
          <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Model</label>
          <select
            value={filters.model || ''}
            onChange={e => update('model', e.target.value)}
            className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          >
            <option value="">All Models</option>
            {(BRANDS[filters.brand] || []).map(m => <option key={m} value={m}>{m}</option>)}
          </select>
        </div>
      )}

      {/* Price Range */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Price Range</label>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min"
            value={filters.minPrice || ''}
            onChange={e => update('minPrice', e.target.value)}
            className="w-1/2 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="number"
            placeholder="Max"
            value={filters.maxPrice || ''}
            onChange={e => update('maxPrice', e.target.value)}
            className="w-1/2 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      {/* Year Range */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Year</label>
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="From"
            value={filters.minYear || ''}
            onChange={e => update('minYear', e.target.value)}
            className="w-1/2 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="number"
            placeholder="To"
            value={filters.maxYear || ''}
            onChange={e => update('maxYear', e.target.value)}
            className="w-1/2 border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      {/* KM Driven */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">KM Driven (max)</label>
        <div className="flex flex-wrap gap-2">
          {['30000', '60000', '100000', '150000'].map(km => (
            <button
              key={km}
              onClick={() => update('maxKm', filters.maxKm === km ? '' : km)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full border transition ${
                filters.maxKm === km
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
              }`}
            >
              {parseInt(km).toLocaleString('en-IN')} km
            </button>
          ))}
        </div>
      </div>

      {/* Owner Count */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Owner</label>
        <div className="flex flex-wrap gap-2">
          {['1', '2', '3'].map(o => (
            <button
              key={o}
              onClick={() => update('owner', filters.owner === o ? '' : o)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full border transition ${
                filters.owner === o
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
              }`}
            >
              {o === '3' ? '3+' : o} Owner{o !== '1' ? 's' : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Body Type */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Body Type</label>
        <div className="flex flex-wrap gap-2">
          {['SUV', 'Sedan', 'Hatchback', 'MUV', 'Luxury'].map(bt => (
            <button
              key={bt}
              onClick={() => update('bodyType', filters.bodyType === bt ? '' : bt)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full border transition ${
                filters.bodyType === bt
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
              }`}
            >
              {bt}
            </button>
          ))}
        </div>
      </div>

      {/* Fuel Type */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Fuel Type</label>
        <div className="flex flex-wrap gap-2">
          {FUEL_TYPES.map(fuel => (
            <button
              key={fuel}
              onClick={() => update('fuel_type', filters.fuel_type === fuel ? '' : fuel)}
              className={`px-3 py-1.5 text-xs font-medium rounded-full border transition ${
                filters.fuel_type === fuel
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-blue-300'
              }`}
            >
              {fuel}
            </button>
          ))}
        </div>
      </div>

      {/* Transmission */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Transmission</label>
        <div className="flex gap-2">
          <button
            onClick={() => update('transmission', '')}
            className={`px-4 py-2 text-xs font-medium rounded-xl border transition ${!filters.transmission ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-200 hover:border-blue-300'}`}
          >All</button>
          {TRANSMISSION_TYPES.map(t => (
            <button
              key={t}
              onClick={() => update('transmission', t)}
              className={`px-4 py-2 text-xs font-medium rounded-xl border transition ${filters.transmission === t ? 'bg-blue-600 text-white border-blue-600' : 'border-gray-200 hover:border-blue-300'}`}
            >{t}</button>
          ))}
        </div>
      </div>

      {/* City */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">City</label>
        <input
          type="text"
          placeholder="e.g. Mumbai"
          value={filters.city || ''}
          onChange={e => update('city', e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* Nearby */}
      <button
        onClick={handleNearby}
        disabled={geoLoading}
        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 border-2 border-blue-600 text-blue-600 font-medium text-sm rounded-xl hover:bg-blue-50 transition disabled:opacity-50"
      >
        <MapPinIcon className="w-4 h-4" />
        {geoLoading ? 'Getting location...' : 'Near Me'}
      </button>

      {/* Toggles */}
      <div className="space-y-3">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm text-gray-700">Verified Only</span>
          <div className="relative">
            <input
              type="checkbox"
              checked={filters.isInspected || false}
              onChange={e => update('isInspected', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-10 h-5 bg-gray-200 rounded-full peer-checked:bg-green-500 transition" />
            <div className="absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition peer-checked:translate-x-5 shadow" />
          </div>
        </label>
      </div>

      {/* Sort */}
      <div>
        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Sort By</label>
        <select
          value={filters.sortBy || 'newest'}
          onChange={e => update('sortBy', e.target.value)}
          className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:ring-2 focus:ring-blue-500 outline-none"
        >
          {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-2">
        <button
          onClick={onApply}
          className="flex-1 bg-blue-600 text-white font-semibold py-2.5 rounded-xl hover:bg-blue-700 transition text-sm"
        >
          Apply Filters
        </button>
        <button
          onClick={onReset}
          className="px-4 py-2.5 border border-gray-200 text-gray-600 font-medium rounded-xl hover:bg-gray-50 transition text-sm"
        >
          Reset
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile filter toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium hover:bg-gray-50 transition"
      >
        <FunnelIcon className="w-4 h-4" /> Filters
      </button>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-20 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <FunnelIcon className="w-4 h-4 text-blue-600" /> Filters
              {activeCount > 0 && (
                <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{activeCount}</span>
              )}
            </h3>
          </div>
          {filterContent}
        </div>
      </aside>

      {/* Mobile slide-over */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-80 bg-white p-5 overflow-y-auto animate-fade-in">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Filters</h3>
              <button onClick={() => setMobileOpen(false)}><XMarkIcon className="w-6 h-6" /></button>
            </div>
            {filterContent}
          </div>
        </div>
      )}
    </>
  );
};

export default FilterBar;
