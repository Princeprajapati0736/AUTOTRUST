const mongoose = require('mongoose');
require('dotenv').config();
const Vehicle = require('./models/Vehicle');

const SELLER_ID = '69e5be6a82a2047ac6f8984b'; // Prince Prajapati

const sampleVehicles = [
  // --- Indian Market Leaders ---
  {
    sellerId: SELLER_ID, title: 'Maruti Suzuki Swift VXI', brand: 'Maruti', model: 'Swift', year: 2021, price: 650000, km_driven: 18000, fuel_type: 'Petrol', transmission: 'Manual', color: 'Solid Fire Red', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Ahmedabad', state: 'Gujarat', address: 'Bopal' }, status: 'approved'
  },
  {
    sellerId: SELLER_ID, title: 'Hyundai Creta SX (O) Turbo', brand: 'Hyundai', model: 'Creta', year: 2022, price: 1850000, km_driven: 12000, fuel_type: 'Petrol', transmission: 'Automatic', color: 'Phantom Black', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600706432502-77a0e2e32729?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Pune', state: 'Maharashtra', address: 'Baner' }, status: 'approved', isFeatured: true
  },
  {
    sellerId: SELLER_ID, title: 'Tata Nexon EV Max', brand: 'Tata', model: 'Nexon', year: 2023, price: 1900000, km_driven: 5000, fuel_type: 'Electric', transmission: 'Automatic', color: 'Intense Teal', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1620216447814-1e0f05f7789d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1550345091-ebd17fa918b9?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Mumbai', state: 'Maharashtra', address: 'Andheri East' }, status: 'approved', isInspected: true
  },
  {
    sellerId: SELLER_ID, title: 'Mahindra Thar LX 4x4 Diesel', brand: 'Mahindra', model: 'Thar', year: 2022, price: 1650000, km_driven: 15000, fuel_type: 'Diesel', transmission: 'Manual', color: 'Galaxy Grey', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1626847037657-fd36110f6087?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Jaipur', state: 'Rajasthan', address: 'Malviya Nagar' }, status: 'approved', isFeatured: true
  },
  {
    sellerId: SELLER_ID, title: 'Toyota Fortuner Legender', brand: 'Toyota', model: 'Fortuner', year: 2022, price: 4800000, km_driven: 25000, fuel_type: 'Diesel', transmission: 'Automatic', color: 'White Pearl', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1594070319944-7c0c6315217f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600706432502-77a0e2e32729?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Delhi', state: 'Delhi', address: 'Rohini' }, status: 'approved'
  },
  {
    sellerId: SELLER_ID, title: 'Kia Seltos GTX Plus', brand: 'Kia', model: 'Seltos', year: 2021, price: 1780000, km_driven: 22000, fuel_type: 'Diesel', transmission: 'Automatic', color: 'Gravity Grey', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1550345091-ebd17fa918b9?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Hyderabad', state: 'Telangana', address: 'Hitech City' }, status: 'approved'
  },
  {
    sellerId: SELLER_ID, title: 'Honda City ZX VTEC', brand: 'Honda', model: 'City', year: 2020, price: 1250000, km_driven: 32000, fuel_type: 'Petrol', transmission: 'Manual', color: 'Golden Brown', owners: 2,
    images: [
      'https://images.unsplash.com/photo-1599912027806-cfec9f5944b6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Chennai', state: 'Tamil Nadu', address: 'Adyar' }, status: 'approved'
  },
  // --- Luxury Tier ---
  {
    sellerId: SELLER_ID, title: 'BMW 3 Series Gran Limousine', brand: 'BMW', model: '3 Series', year: 2022, price: 5400000, km_driven: 8000, fuel_type: 'Petrol', transmission: 'Automatic', color: 'Mineral White', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600706432502-77a0e2e32729?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Indiranagar' }, status: 'approved', isFeatured: true
  },
  {
    sellerId: SELLER_ID, title: 'Audi Q7 55 TFSI Quattro', brand: 'Audi', model: 'Q7', year: 2021, price: 7800000, km_driven: 14000, fuel_type: 'Petrol', transmission: 'Automatic', color: 'Navarra Blue', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1550345091-ebd17fa918b9?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Kolkata', state: 'West Bengal', address: 'Salt Lake' }, status: 'approved'
  },
  {
    sellerId: SELLER_ID, title: 'Land Rover Defender 110 HSE', brand: 'Land Rover', model: 'Defender', year: 2023, price: 11000000, km_driven: 2000, fuel_type: 'Petrol', transmission: 'Automatic', color: 'Pangea Green', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600706432502-77a0e2e32729?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Goa', state: 'Goa', address: 'Panjim' }, status: 'approved', isInspected: true
  },
  {
    sellerId: SELLER_ID, title: 'Jaguar F-PACE Prestige', brand: 'Jaguar', model: 'F-Pace', year: 2022, price: 6800000, km_driven: 9500, fuel_type: 'Diesel', transmission: 'Automatic', color: 'Fuji White', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Lucknow', state: 'Uttar Pradesh', address: 'Gomti Nagar' }, status: 'approved'
  },
  {
    sellerId: SELLER_ID, title: 'Volvo XC90 B6 Ultimate', brand: 'Volvo', model: 'XC90', year: 2021, price: 8500000, km_driven: 11000, fuel_type: 'Hybrid', transmission: 'Automatic', color: 'Denim Blue', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1502877334757-b715697a55ed?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600706432502-77a0e2e32729?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Chandigarh', state: 'Punjab', address: 'Sector 17' }, status: 'approved'
  },
  {
    sellerId: SELLER_ID, title: 'Lexus ES 300h Luxury', brand: 'Lexus', model: 'ES', year: 2022, price: 6200000, km_driven: 6000, fuel_type: 'Hybrid', transmission: 'Automatic', color: 'Sonic Quartz', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1550345091-ebd17fa918b9?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Ahmedabad', state: 'Gujarat', address: 'Satellite' }, status: 'approved'
  },
  // --- European & Global Brands ---
  {
    sellerId: SELLER_ID, title: 'Volkswagen Virtus GT Plus', brand: 'Volkswagen', model: 'Virtus', year: 2023, price: 1850000, km_driven: 3000, fuel_type: 'Petrol', transmission: 'Automatic', color: 'Wild Cherry Red', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1541443131876-0f723e7f4158?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Bhopal', state: 'Madhya Pradesh', address: 'Arera Colony' }, status: 'approved', isInspected: true
  },
  {
    sellerId: SELLER_ID, title: 'Skoda Kushaq Style 1.5 TSI', brand: 'Skoda', model: 'Kushaq', year: 2022, price: 1750000, km_driven: 11000, fuel_type: 'Petrol', transmission: 'Manual', color: 'Honey Orange', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600706432502-77a0e2e32729?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Surat', state: 'Gujarat', address: 'Vesu' }, status: 'approved'
  },
  {
    sellerId: SELLER_ID, title: 'MG Hector Sharp Pro', brand: 'MG', model: 'Hector', year: 2023, price: 2150000, km_driven: 4500, fuel_type: 'Petrol', transmission: 'Automatic', color: 'Dune Brown', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1541443131876-0f723e7f4158?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Nagpur', state: 'Maharashtra', address: 'Civil Lines' }, status: 'approved'
  },
  {
    sellerId: SELLER_ID, title: 'Jeep Compass Model S 4x4', brand: 'Jeep', model: 'Compass', year: 2022, price: 2950000, km_driven: 13000, fuel_type: 'Diesel', transmission: 'Automatic', color: 'Pearl White', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1550345091-ebd17fa918b9?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Shimla', state: 'Himachal Pradesh', address: 'Mall Road' }, status: 'approved'
  },
  {
    sellerId: SELLER_ID, title: 'Ford Endeavour 3.2 Sport', brand: 'Ford', model: 'Endeavour', year: 2021, price: 3800000, km_driven: 35000, fuel_type: 'Diesel', transmission: 'Automatic', color: 'Absolute Black', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600706432502-77a0e2e32729?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Indore', state: 'Madhya Pradesh', address: 'Vijay Nagar' }, status: 'approved'
  },
  {
    sellerId: SELLER_ID, title: 'Nissan Magnite Turbo CVT', brand: 'Nissan', model: 'Magnite', year: 2022, price: 1050000, km_driven: 16000, fuel_type: 'Petrol', transmission: 'Automatic', color: 'Flare Garnet Red', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Patna', state: 'Bihar', address: 'Kankarbagh' }, status: 'approved'
  },
  {
    sellerId: SELLER_ID, title: 'Renault Kiger RXZ Turbo', brand: 'Renault', model: 'Kiger', year: 2023, price: 1100000, km_driven: 4000, fuel_type: 'Petrol', transmission: 'Manual', color: 'Caspian Blue', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600706432502-77a0e2e32729?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Raipur', state: 'Chhattisgarh', address: 'Civil Lines' }, status: 'approved'
  },
  // --- High End Exotics ---
  {
    sellerId: SELLER_ID, title: 'Lamborghini Urus Pearl Capsule', brand: 'Lamborghini', model: 'Urus', year: 2022, price: 42000000, km_driven: 4500, fuel_type: 'Petrol', transmission: 'Automatic', color: 'Verde Mantis', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600706432502-77a0e2e32729?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Mumbai', state: 'Maharashtra', address: 'Worli' }, status: 'approved', isFeatured: true
  },
  {
    sellerId: SELLER_ID, title: 'Ferrari 296 GTB Hybrid', brand: 'Ferrari', model: '296 GTB', year: 2023, price: 54000000, km_driven: 1200, fuel_type: 'Hybrid', transmission: 'Automatic', color: 'Giallo Modena', owners: 1,
    images: [
      'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1550345091-ebd17fa918b9?auto=format&fit=crop&w=1200&q=80',
    ],
    location: { city: 'Delhi', state: 'Delhi', address: 'Prithviraj Road' }, status: 'approved', isFeatured: true
  }
];

const seedData = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust';
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB for all-brand seeding...');

    // Optionally keep existing data and just add more
    const countBefore = await Vehicle.countDocuments();
    console.log(`Vehicles in DB before: ${countBefore}`);

    await Vehicle.insertMany(sampleVehicles);
    
    const countAfter = await Vehicle.countDocuments();
    console.log(`Successfully added ${sampleVehicles.length} vehicles! Total now: ${countAfter}`);

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
