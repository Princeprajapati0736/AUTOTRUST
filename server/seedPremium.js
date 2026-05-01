const mongoose = require('mongoose');
require('dotenv').config();

const Vehicle = require('./models/Vehicle');

const SELLER_ID = '69e5be6a82a2047ac6f8984b'; // Found Prince Prajapati

const premiumCars = [
  {
    sellerId: SELLER_ID,
    title: 'Lamborghini Aventador LP 780-4 Ultimae',
    description: 'The swan song of a legend. The Ultimae combines the purest DNA of the Aventador with the performance of the SVJ. 0-100 in 2.8s. Pristine condition.',
    brand: 'Lamborghini',
    model: 'Aventador',
    year: 2022,
    price: 65000000,
    km_driven: 1200,
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    color: 'Grigio Acheso',
    owners: 1,
    images: [
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80'
    ],
    location: { city: 'Mumbai', state: 'Maharashtra', address: 'Bandra West' },
    status: 'approved',
    isFeatured: true,
    isInspected: true
  },
  {
    sellerId: SELLER_ID,
    title: 'Rolls-Royce Ghost Series II',
    description: 'Post-Opulence at its finest. Minimalism meets grand luxury. Starlight headliner, rear theater configuration, and lambwool rugs.',
    brand: 'Rolls-Royce',
    model: 'Ghost',
    year: 2021,
    price: 58000000,
    km_driven: 3500,
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    color: 'Artic White',
    owners: 1,
    images: [
      'https://images.unsplash.com/photo-1631215531983-04e389530de6?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80'
    ],
    location: { city: 'Gurgaon', state: 'Haryana', address: 'DLF Phase 5' },
    status: 'approved',
    isFeatured: true,
    isInspected: true
  },
  {
    sellerId: SELLER_ID,
    title: 'Mercedes-Benz G63 AMG Magno Edition',
    description: 'The ultimate off-road icon. Matte finish, red pepper interior, and the unmistakable roar of the V8 biturbo.',
    brand: 'Mercedes-Benz',
    model: 'G63 AMG',
    year: 2023,
    price: 32000000,
    km_driven: 800,
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    color: 'Night Black Magno',
    owners: 1,
    images: [
      'https://images.unsplash.com/photo-1541443131876-0f723e7f4158?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&w=1200&q=80'
    ],
    location: { city: 'Bengaluru', state: 'Karnataka', address: 'Lavelle Road' },
    status: 'approved',
    isFeatured: true,
    isInspected: true
  },
  {
    sellerId: SELLER_ID,
    title: 'Porsche 911 GT3 RS (992)',
    description: 'A street-legal race car. Extreme aerodynamics, naturally aspirated 4.0L flat-six. Weissach package included.',
    brand: 'Porsche',
    model: '911 GT3 RS',
    year: 2023,
    price: 34500000,
    km_driven: 500,
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    color: 'Guards Red',
    owners: 1,
    images: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1200&q=80'
    ],
    location: { city: 'Delhi', state: 'Delhi', address: 'Vasant Vihar' },
    status: 'approved',
    isFeatured: true,
    isInspected: true
  },
  {
    sellerId: SELLER_ID,
    title: 'Ferrari Roma V8 Coupé',
    description: 'La Nuova Dolce Vita. Minimalist Italian design with 612 horses. Sophisticated and insanely fast.',
    brand: 'Ferrari',
    model: 'Roma',
    year: 2022,
    price: 41000000,
    km_driven: 2100,
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    color: 'Rosso Corsa',
    owners: 1,
    images: [
      'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80'
    ],
    location: { city: 'Ahmedabad', state: 'Gujarat', address: 'Sindhu Bhavan Road' },
    status: 'approved',
    isFeatured: true,
    isInspected: true
  }
];

const seedPremiumData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust');
    console.log('Connected to MongoDB for seeding...');

    // Optionally clear existing featured cars from this seller to make room
    // await Vehicle.deleteMany({ sellerId: SELLER_ID }); 
    
    const count = await Vehicle.countDocuments();
    console.log(`Current vehicles: ${count}`);

    await Vehicle.insertMany(premiumCars);
    console.log('Successfully added 5 premium luxury cars to the showroom floor! 🏁');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedPremiumData();
