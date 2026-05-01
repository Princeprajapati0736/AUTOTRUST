import { useState } from 'react';
import { Link } from 'react-router-dom';

const brands = [
  { name: 'Maruti Suzuki', iconUrl: 'https://img.icons8.com/color/144/suzuki.png', link: '/browse?brand=Maruti' },
  { name: 'Hyundai', iconUrl: 'https://img.icons8.com/color/144/hyundai.png', link: '/browse?brand=Hyundai' },
  { name: 'Tata', iconUrl: 'https://img.icons8.com/color/144/tata-motors.png', link: '/browse?brand=Tata' },
  { name: 'Mahindra', iconUrl: 'https://tse1.mm.bing.net/th?q=Mahindra+New+Logo+PNG+Transparent&w=150&h=150&c=7', link: '/browse?brand=Mahindra' },
  { name: 'Toyota', iconUrl: 'https://img.icons8.com/color/144/toyota.png', link: '/browse?brand=Toyota' },
  { name: 'Kia', iconUrl: 'https://img.icons8.com/color/144/kia.png', link: '/browse?brand=Kia' },
  { name: 'Honda', iconUrl: 'https://img.icons8.com/color/144/honda.png', link: '/browse?brand=Honda' },
  { name: 'BMW', iconUrl: 'https://img.icons8.com/color/144/bmw.png', link: '/browse?brand=BMW' },
  { name: 'Mercedes-Benz', iconUrl: 'https://img.icons8.com/color/144/mercedes-benz.png', link: '/browse?brand=Mercedes-Benz' },
  { name: 'Audi', iconUrl: 'https://img.icons8.com/color/144/audi.png', link: '/browse?brand=Audi' },
  { name: 'Porsche', iconUrl: 'https://img.icons8.com/color/144/porsche.png', link: '/browse?brand=Porsche' },
  { name: 'Land Rover', iconUrl: 'https://img.icons8.com/color/144/land-rover.png', link: '/browse?brand=Land Rover' },
  { name: 'Jaguar', iconUrl: 'https://img.icons8.com/color/144/jaguar-cars.png', link: '/browse?brand=Jaguar' },
  { name: 'Volvo', iconUrl: 'https://img.icons8.com/color/144/volvo.png', link: '/browse?brand=Volvo' },
  { name: 'Lexus', iconUrl: 'https://img.icons8.com/color/144/lexus.png', link: '/browse?brand=Lexus' },
  { name: 'Jeep', iconUrl: 'https://img.icons8.com/color/144/jeep.png', link: '/browse?brand=Jeep' },
  { name: 'Volkswagen', iconUrl: 'https://img.icons8.com/color/144/volkswagen.png', link: '/browse?brand=Volkswagen' },
  { name: 'Skoda', iconUrl: 'https://www.carlogos.org/car-logos/skoda-logo.png', link: '/browse?brand=Skoda' },
  { name: 'MG', iconUrl: 'https://www.carlogos.org/car-logos/mg-logo.png', link: '/browse?brand=MG' },
  { name: 'Nissan', iconUrl: 'https://img.icons8.com/color/144/nissan.png', link: '/browse?brand=Nissan' },
  { name: 'Renault', iconUrl: 'https://img.icons8.com/color/144/renault.png', link: '/browse?brand=Renault' },
  { name: 'Ford', iconUrl: 'https://img.icons8.com/color/144/ford.png', link: '/browse?brand=Ford' },
  { name: 'Lamborghini', iconUrl: 'https://img.icons8.com/color/144/lamborghini.png', link: '/browse?brand=Lamborghini' },
  { name: 'Ferrari', iconUrl: 'https://www.carlogos.org/car-logos/ferrari-logo.png', link: '/browse?brand=Ferrari' }
];

const budgets = [
  { name: 'Under 5 Lakhs', link: '/browse?maxPrice=500000' },
  { name: 'Under 10 Lakhs', link: '/browse?maxPrice=1000000' },
  { name: 'Under 15 Lakhs', link: '/browse?maxPrice=1500000' },
  { name: 'Under 20 Lakhs', link: '/browse?maxPrice=2000000' },
  { name: 'Over 20 Lakhs', link: '/browse?minPrice=2000000' }
];

const bodyTypes = [
  { name: 'Hatchback', iconUrl: 'https://img.icons8.com/ios-filled/100/hatchback.png', link: '/browse?bodyType=Hatchback' },
  { name: 'Sedan', iconUrl: 'https://img.icons8.com/ios-filled/100/varica.png', link: '/browse?bodyType=Sedan' },
  { name: 'SUV', iconUrl: 'https://img.icons8.com/ios-filled/100/suv.png', link: '/browse?bodyType=SUV' },
  { name: 'MUV', iconUrl: 'https://img.icons8.com/ios-filled/100/minivan.png', link: '/browse?bodyType=MUV' },
  { name: 'Luxury', iconUrl: 'https://img.icons8.com/ios-filled/100/sports-car.png', link: '/browse?bodyType=Luxury' }
];

const SearchByCategory = () => {
  const [activeTab, setActiveTab] = useState('brand');
  const [showAll, setShowAll] = useState(false);

  const displayedBrands = showAll ? brands : brands.slice(0, 8);

  return (
    <section className="py-16 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <h2 className="text-2xl font-extrabold text-primary">Search cars by</h2>
          
          <div className="flex bg-gray-100 p-1 rounded-xl w-full md:w-auto overflow-x-auto scrollbar-hide">
            <button
              onClick={() => setActiveTab('brand')}
              className={`flex-1 md:flex-none whitespace-nowrap px-6 py-2.5 rounded-lg text-sm font-bold transition duration-200 ${
                activeTab === 'brand' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-primary hover:bg-gray-200/50'
              }`}
            >
              By brand
            </button>
            <button
              onClick={() => setActiveTab('budget')}
              className={`flex-1 md:flex-none whitespace-nowrap px-6 py-2.5 rounded-lg text-sm font-bold transition duration-200 ${
                activeTab === 'budget' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-primary hover:bg-gray-200/50'
              }`}
            >
              By budget
            </button>
            <button
              onClick={() => setActiveTab('bodyType')}
              className={`flex-1 md:flex-none whitespace-nowrap px-6 py-2.5 rounded-lg text-sm font-bold transition duration-200 ${
                activeTab === 'bodyType' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-primary hover:bg-gray-200/50'
              }`}
            >
              By body type
            </button>
          </div>
        </div>

        <div className="mt-8 transition-all duration-300">
          {activeTab === 'brand' && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-4 lg:grid-cols-8 gap-4">
                {displayedBrands.map((brand, i) => (
                  <Link
                    key={i}
                    to={brand.link}
                    className="group flex flex-col items-center justify-center p-4 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-transparent hover:border-gray-100 transition-all duration-300"
                  >
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-3xl shadow-sm mb-3 group-hover:scale-110 group-hover:text-accent transition-transform duration-300 p-2 border border-gray-100">
                      <img src={brand.iconUrl} alt={brand.name} className="w-full h-full object-contain" />
                    </div>
                    <span className="text-sm font-semibold text-gray-700 group-hover:text-primary text-center truncate w-full px-1">{brand.name}</span>
                  </Link>
                ))}
              </div>
              
              {brands.length > 8 && (
                <div className="mt-8 flex justify-center">
                  <button
                    onClick={() => setShowAll(!showAll)}
                    className="group flex items-center gap-2 px-8 py-3 bg-white border border-gray-200 rounded-full text-sm font-bold text-primary hover:border-accent hover:text-accent transition-all duration-300 shadow-sm"
                  >
                    {showAll ? 'Show Less Brands' : 'Show All Brands'}
                    <svg 
                      className={`w-4 h-4 transition-transform duration-300 ${showAll ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                </div>
              )}
            </>
          )}

          {activeTab === 'budget' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {budgets.map((budget, i) => (
                <Link
                  key={i}
                  to={budget.link}
                  className="group flex items-center justify-center p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-transparent hover:border-gray-100 transition-all duration-300"
                >
                  <span className="text-base font-bold text-gray-700 group-hover:text-accent">{budget.name}</span>
                </Link>
              ))}
            </div>
          )}

          {activeTab === 'bodyType' && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {bodyTypes.map((type, i) => (
                <Link
                  key={i}
                  to={type.link}
                  className="group flex flex-col items-center justify-center p-6 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-transparent hover:border-gray-100 transition-all duration-300"
                >
                  <div className="w-24 h-12 mb-4 group-hover:scale-110 transition-transform duration-300 flex items-center justify-center">
                    <img src={type.iconUrl} alt={type.name} className="w-full h-full object-contain" />
                  </div>
                  <span className="text-base font-bold text-gray-700 group-hover:text-primary">{type.name}</span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default SearchByCategory;
