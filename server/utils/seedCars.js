const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Vehicle = require('../models/Vehicle');
const User = require('../models/User');

// Load env
dotenv.config({ path: __dirname + '/../.env' });

const indianCarsData = [
  {
    title: 'Maruti Suzuki Swift LXi',
    brand: 'Maruti Suzuki',
    model: 'Swift',
    year: 2022,
    price: 550000,
    km_driven: 15000,
    fuel_type: 'Petrol',
    transmission: 'Manual',
    color: 'Red',
    status: 'approved',
    isInspected: true,
    views: 120,
    images: ['https://tse1.mm.bing.net/th?q=Maruti+Suzuki+Swift+exterior+red+car&w=640&h=480&c=7']
  },
  {
    title: 'Tata Nexon XZ+',
    brand: 'Tata',
    model: 'Nexon',
    year: 2023,
    price: 1150000,
    km_driven: 8000,
    fuel_type: 'Petrol',
    transmission: 'Manual',
    color: 'White',
    status: 'approved',
    isInspected: true,
    isFeatured: true,
    views: 310,
    images: ['https://tse1.mm.bing.net/th?q=Tata+Nexon+exterior+white+suv&w=640&h=480&c=7']
  },
  {
    title: 'Hyundai Creta SX (O)',
    brand: 'Hyundai',
    model: 'Creta',
    year: 2021,
    price: 1650000,
    km_driven: 32000,
    fuel_type: 'Diesel',
    transmission: 'Automatic',
    color: 'Black',
    status: 'approved',
    isInspected: true,
    isFeatured: true,
    views: 450,
    images: ['https://tse1.mm.bing.net/th?q=Hyundai+Creta+2021+exterior+suv+car&w=640&h=480&c=7']
  },
  {
    title: 'Mahindra XUV700 AX7',
    brand: 'Mahindra',
    model: 'XUV700',
    year: 2023,
    price: 2100000,
    km_driven: 12000,
    fuel_type: 'Diesel',
    transmission: 'Automatic',
    color: 'White',
    status: 'approved',
    isInspected: true,
    views: 520,
    images: ['https://tse1.mm.bing.net/th?q=Mahindra+XUV700+exterior+car&w=640&h=480&c=7']
  },
  {
    title: 'Kia Seltos HTX',
    brand: 'Kia',
    model: 'Seltos',
    year: 2022,
    price: 1400000,
    km_driven: 21000,
    fuel_type: 'Petrol',
    transmission: 'Manual',
    color: 'Silver',
    status: 'approved',
    isInspected: true,
    views: 290,
    images: ['https://tse1.mm.bing.net/th?q=Kia+Seltos+exterior+suv&w=640&h=480&c=7']
  },
  {
    title: 'Toyota Innova Crysta ZX',
    brand: 'Toyota',
    model: 'Innova Crysta',
    year: 2019,
    price: 1950000,
    km_driven: 65000,
    fuel_type: 'Diesel',
    transmission: 'Manual',
    color: 'Grey',
    status: 'approved',
    isInspected: true,
    views: 410,
    images: ['https://tse1.mm.bing.net/th?q=Toyota+Innova+Crysta+exterior+grey&w=640&h=480&c=7']
  },
  {
    title: 'Honda City ZX CVT',
    brand: 'Honda',
    model: 'City',
    year: 2021,
    price: 1350000,
    km_driven: 28000,
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    color: 'Brown',
    status: 'approved',
    isInspected: true,
    views: 180,
    images: ['https://tse1.mm.bing.net/th?q=Honda+City+2021+exterior+sedan&w=640&h=480&c=7']
  },
  {
    title: 'Maruti Suzuki Baleno Alpha',
    brand: 'Maruti Suzuki',
    model: 'Baleno',
    year: 2023,
    price: 850000,
    km_driven: 10000,
    fuel_type: 'Petrol',
    transmission: 'Manual',
    color: 'Blue',
    status: 'approved',
    isInspected: true,
    views: 200,
    images: ['https://tse1.mm.bing.net/th?q=Maruti+Suzuki+Baleno+exterior+blue+car&w=640&h=480&c=7']
  },
  {
    title: 'Tata Punch Accomplished',
    brand: 'Tata',
    model: 'Punch',
    year: 2022,
    price: 780000,
    km_driven: 18000,
    fuel_type: 'Petrol',
    transmission: 'Manual',
    color: 'Orange',
    status: 'approved',
    isInspected: true,
    isFeatured: true,
    views: 310,
    images: ['https://tse1.mm.bing.net/th?q=Tata+Punch+exterior+orange&w=640&h=480&c=7']
  },
  {
    title: 'Mahindra Thar LX 4x4',
    brand: 'Mahindra',
    model: 'Thar',
    year: 2021,
    price: 1550000,
    km_driven: 25000,
    fuel_type: 'Diesel',
    transmission: 'Manual',
    color: 'Red',
    status: 'approved',
    isInspected: true,
    isFeatured: true,
    views: 600,
    images: ['https://tse1.mm.bing.net/th?q=Mahindra+Thar+2021+exterior+red&w=640&h=480&c=7']
  },
  {
    title: 'Hyundai i20 Asta',
    brand: 'Hyundai',
    model: 'i20',
    year: 2022,
    price: 920000,
    km_driven: 22000,
    fuel_type: 'Petrol',
    transmission: 'Manual',
    color: 'White',
    status: 'approved',
    isInspected: true,
    views: 190,
    images: ['https://tse1.mm.bing.net/th?q=Hyundai+i20+exterior+car+white&w=640&h=480&c=7']
  },
  {
    title: 'Toyota Fortuner Legender',
    brand: 'Toyota',
    model: 'Fortuner',
    year: 2022,
    price: 4200000,
    km_driven: 35000,
    fuel_type: 'Diesel',
    transmission: 'Automatic',
    color: 'Pearl White',
    status: 'approved',
    isInspected: true,
    views: 800,
    images: ['https://tse1.mm.bing.net/th?q=Toyota+Fortuner+Legender+exterior&w=640&h=480&c=7']
  },
  {
    title: 'Kia Sonet GTX+',
    brand: 'Kia',
    model: 'Sonet',
    year: 2023,
    price: 1250000,
    km_driven: 11000,
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    color: 'Black',
    status: 'approved',
    isInspected: true,
    views: 260,
    images: ['https://tse1.mm.bing.net/th?q=Kia+Sonet+exterior+car&w=640&h=480&c=7']
  },
  {
    title: 'BMW X1 sDrive20d',
    brand: 'BMW',
    model: 'X1',
    year: 2018,
    price: 2400000,
    km_driven: 55000,
    fuel_type: 'Diesel',
    transmission: 'Automatic',
    color: 'White',
    status: 'approved',
    isInspected: true,
    views: 450,
    images: ['https://tse1.mm.bing.net/th?q=BMW+X1+white+exterior&w=640&h=480&c=7']
  },
  {
    title: 'Maruti Suzuki Wagon R VXi',
    brand: 'Maruti Suzuki',
    model: 'Wagon R',
    year: 2021,
    price: 480000,
    km_driven: 30000,
    fuel_type: 'CNG',
    transmission: 'Manual',
    color: 'Grey',
    status: 'approved',
    isInspected: false,
    views: 110,
    images: ['https://tse1.mm.bing.net/th?q=Maruti+Suzuki+Wagon+R+exterior&w=640&h=480&c=7']
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('MongoDB Connected...');

    // Delete existing vehicles
    await Vehicle.deleteMany();
    console.log('Cleared existing vehicles.');

    // Create a dummy seller if none exists
    let seller = await User.findOne({ email: 'seller_dummy@test.com' });
    if (!seller) {
      seller = await User.create({
        name: 'AutoTrust Dealer',
        email: 'seller_dummy@test.com',
        password: 'password123',
        role: 'seller',
        isVerified: true
      });
      console.log('Created dummy seller user.');
    }

    // Insert cars
    const seededCars = indianCarsData.map(car => ({
      ...car,
      sellerId: seller._id,
      location: {
         type: 'Point',
         coordinates: [77.2090, 28.6139], // New Delhi coordinates
         city: 'New Delhi',
         state: 'Delhi',
         address: 'Connaught Place'
      }
    }));

    await Vehicle.insertMany(seededCars);
    console.log('Successfully seeded 15 popular Indian cars!');

    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedData();
