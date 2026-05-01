/**
 * Estimates fair market price for a used vehicle based on
 * brand, model, age, mileage, and condition.
 * @param {Object} params
 * @param {string} params.brand - Vehicle brand
 * @param {string} params.model - Vehicle model
 * @param {number} params.year - Manufacturing year
 * @param {number} params.km_driven - Kilometers driven
 * @param {number} params.condition_score - Condition score (1-10)
 * @returns {{ suggestedPrice: number, minPrice: number, maxPrice: number }}
 */
const BASE_PRICES = {
  'Maruti': { 'Swift': 700000, 'Baleno': 850000, 'Alto': 450000, 'Dzire': 900000, 'Wagon R': 600000, 'Vitara Brezza': 1100000 },
  'Hyundai': { 'i20': 900000, 'Creta': 1500000, 'Venue': 1200000, 'Verna': 1100000, 'i10': 600000 },
  'Honda': { 'City': 1100000, 'Amaze': 850000, 'WR-V': 1000000, 'Jazz': 800000 },
  'Tata': { 'Nexon': 1300000, 'Harrier': 1900000, 'Punch': 850000, 'Safari': 2200000, 'Altroz': 900000 },
  'Mahindra': { 'XUV500': 1800000, 'Scorpio': 1600000, 'Bolero': 1000000, 'XUV300': 1200000, 'Thar': 1700000 },
  'Toyota': { 'Fortuner': 3500000, 'Innova': 2200000, 'Glanza': 800000, 'Urban Cruiser': 1100000 },
  'Kia': { 'Seltos': 1400000, 'Sonet': 1100000, 'Carens': 1500000 },
  'MG': { 'Hector': 1800000, 'Astor': 1400000, 'ZS EV': 2200000 },
  'Volkswagen': { 'Polo': 900000, 'Vento': 1100000, 'Taigun': 1500000 },
  'Skoda': { 'Rapid': 1100000, 'Kushaq': 1400000, 'Slavia': 1300000 }
};

const priceEstimator = ({ brand, model, year, km_driven, condition_score }) => {
  const currentYear = new Date().getFullYear();
  const basePrice = BASE_PRICES[brand]?.[model] || 1000000;
  const age = currentYear - year;

  // Depreciation: 15% per year, max 70%
  const depreciationRate = Math.min(0.15 * age, 0.70);
  const depreciatedPrice = basePrice * (1 - depreciationRate);

  // KM penalty: ₹1 per km above 30,000
  const kmPenalty = Math.max(0, (km_driven - 30000) * 1);

  // Condition multiplier: 0.7 to 1.0
  const conditionMultiplier = 0.7 + ((condition_score || 7) / 10) * 0.3;

  const suggestedPrice = Math.round((depreciatedPrice - kmPenalty) * conditionMultiplier);

  return {
    suggestedPrice: Math.max(suggestedPrice, 50000),
    minPrice: Math.max(Math.round(suggestedPrice * 0.9), 40000),
    maxPrice: Math.round(suggestedPrice * 1.1)
  };
};

module.exports = priceEstimator;
