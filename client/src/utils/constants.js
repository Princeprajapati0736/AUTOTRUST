/** Vehicle brands and their models */
export const BRANDS = {
  'Maruti': ['Swift', 'Baleno', 'Alto', 'Dzire', 'Wagon R', 'Vitara Brezza', 'Ertiga', 'Grand Vitara'],
  'Hyundai': ['i20', 'Creta', 'Venue', 'Verna', 'i10', 'Alcazar', 'Tucson', 'Exter'],
  'Honda': ['City', 'Amaze', 'WR-V', 'Jazz', 'Elevate'],
  'Tata': ['Nexon', 'Harrier', 'Punch', 'Safari', 'Altroz', 'Tiago', 'Tigor'],
  'Mahindra': ['XUV700', 'Scorpio', 'Thar', 'Bolero', 'XUV300', 'XUV400', 'Marazzo'],
  'Toyota': ['Fortuner', 'Innova Hycross', 'Innova Crysta', 'Glanza', 'Urban Cruiser', 'Hilux', 'Camry'],
  'Kia': ['Seltos', 'Sonet', 'Carens', 'EV6'],
  'MG': ['Hector', 'Astor', 'ZS EV', 'Gloster', 'Comet'],
  'Volkswagen': ['Polo', 'Vento', 'Taigun', 'Virtus', 'Tiguan'],
  'Skoda': ['Rapid', 'Kushaq', 'Slavia', 'Octavia', 'Superb', 'Kodiaq'],
  'Mercedes-Benz': ['C-Class', 'E-Class', 'S-Class', 'GLA', 'GLC', 'GLE', 'GLS', 'AMG GT'],
  'BMW': ['3 Series', '5 Series', '7 Series', 'X1', 'X3', 'X5', 'X7', 'Z4'],
  'Audi': ['A4', 'A6', 'A8', 'Q3', 'Q5', 'Q7', 'Q8', 'e-tron'],
  'Porsche': ['911', 'Cayenne', 'Macan', 'Panamera', 'Taycan', '718'],
  'Land Rover': ['Range Rover', 'Defender', 'Discovery', 'Velar', 'Evoque'],
  'Jaguar': ['F-PACE', 'I-PACE', 'XF', 'F-TYPE'],
  'Volvo': ['XC40', 'XC60', 'XC90', 'S60', 'S90'],
  'Lexus': ['ES', 'RX', 'NX', 'LX', 'LC'],
  'Jeep': ['Compass', 'Meridian', 'Wrangler', 'Grand Cherokee'],
  'Nissan': ['Magnite', 'Kicks', 'GTR'],
  'Renault': ['Kwid', 'Kiger', 'Triber', 'Duster'],
  'Ford': ['EcoSport', 'Endeavour', 'Figo', 'Aspire', 'Mustang'],
  'Lamborghini': ['Urus', 'Huracan', 'Aventador', 'Revuelto'],
  'Ferrari': ['296 GTB', 'SF90', 'Roma', 'Purosangue'],
  'Bentley': ['Continental GT', 'Bentayga', 'Flying Spur'],
  'Rolls-Royce': ['Ghost', 'Phantom', 'Cullinan'],
  'Aston Martin': ['DB11', 'Vantage', 'DBX'],
  'Maserati': ['Ghibli', 'Levante', 'Quattroporte', 'MC20']
};

export const BRAND_LIST = Object.keys(BRANDS);

export const FUEL_TYPES = ['Petrol', 'Diesel', 'Electric', 'CNG', 'Hybrid'];

export const TRANSMISSION_TYPES = ['Manual', 'Automatic'];

export const VEHICLE_STATUSES = ['pending', 'approved', 'rejected', 'sold'];

export const USER_ROLES = ['buyer', 'seller', 'inspector', 'admin'];

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Chandigarh', 'Puducherry'
];

export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'most_viewed', label: 'Most Viewed' }
];

export const STATUS_COLORS = {
  pending: { bg: 'bg-amber-100', text: 'text-amber-800', dot: 'bg-amber-500' },
  approved: { bg: 'bg-green-100', text: 'text-green-800', dot: 'bg-green-500' },
  rejected: { bg: 'bg-red-100', text: 'text-red-800', dot: 'bg-red-500' },
  sold: { bg: 'bg-gray-100', text: 'text-gray-800', dot: 'bg-gray-500' }
};

export const RISK_COLORS = {
  Low: { bg: 'bg-green-100', text: 'text-green-700', ring: '#22C55E' },
  Medium: { bg: 'bg-amber-100', text: 'text-amber-700', ring: '#F59E0B' },
  High: { bg: 'bg-red-100', text: 'text-red-700', ring: '#EF4444' }
};

export const CITY_HUBS = [
  {
    code: 'AMD',
    city: 'Ahmedabad',
    address: 'AutoTrust Hub, SG Highway, Prahlad Nagar, Ahmedabad, Gujarat – 380015',
    phone: '+91 79001 10001',
    email: 'ahmedabad@autotrust.in',
    map: 'https://maps.google.com/?q=SG+Highway+Ahmedabad',
    timings: 'Mon–Sat: 10am–7pm',
    tags: ['Inspection Centre', 'Test Drive', 'Service'],
    accent: 'from-blue-500 to-indigo-600',
  },
  {
    code: 'DEL',
    city: 'Delhi NCR',
    address: 'AutoTrust Hub, Sector 44, Gurugram, Haryana – 122003',
    phone: '+91 11001 10001',
    email: 'delhi@autotrust.in',
    map: 'https://maps.google.com/?q=Sector+44+Gurugram',
    timings: 'Mon–Sat: 10am–7pm',
    tags: ['Inspection Centre', 'Modifications', 'Finance'],
    accent: 'from-rose-500 to-red-600',
  },
  {
    code: 'BOM',
    city: 'Mumbai',
    address: 'AutoTrust Hub, Andheri East, Mumbai, Maharashtra – 400069',
    phone: '+91 22001 10001',
    email: 'mumbai@autotrust.in',
    map: 'https://maps.google.com/?q=Andheri+East+Mumbai',
    timings: 'Mon–Sat: 10am–7pm',
    tags: ['Detailing', 'Test Drive', 'Finance'],
    accent: 'from-orange-500 to-amber-600',
  },
  {
    code: 'BLR',
    city: 'Bengaluru',
    address: 'AutoTrust Hub, Residency Road, Richmond Town, Bengaluru – 560025',
    phone: '+91 80001 10001',
    email: 'bengaluru@autotrust.in',
    map: 'https://maps.google.com/?q=Residency+Road+Bengaluru',
    timings: 'Mon–Sat: 10am–7pm',
    tags: ['Inspection Centre', 'Modifications', 'EV Support'],
    accent: 'from-green-500 to-emerald-600',
  },
  {
    code: 'HYD',
    city: 'Hyderabad',
    address: 'AutoTrust Hub, Banjara Hills, Road No. 2, Hyderabad – 500034',
    phone: '+91 40001 10001',
    email: 'hyderabad@autotrust.in',
    map: 'https://maps.google.com/?q=Banjara+Hills+Hyderabad',
    timings: 'Mon–Sat: 10am–7pm',
    tags: ['Test Drive', 'Service', 'Finance'],
    accent: 'from-purple-500 to-violet-600',
  },
];

