const mongoose = require('mongoose');
require('dotenv').config();
const Vehicle = require('./models/Vehicle');

// High quality automotive stock IDs from Unsplash
const genericInteriors = [
  'https://images.unsplash.com/photo-1550345091-ebd17fa918b9?auto=format&fit=crop&w=1200&q=80', // dashboard
  'https://images.unsplash.com/photo-1600706432502-77a0e2e32729?auto=format&fit=crop&w=1200&q=80', // steering wheel close up
  'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80', // interior dash
];

const genericRears = [
  'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1200&q=80', // generic rear / taillights
  'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80', // dynamic blur tail
];

const genericSide = [
  'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80',
  'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
]

// Mapping to preserve the PRIMARY accurate photo of the exact model,
// but padding it with 3 other high-quality realistic automotive shots 
// to simulate a multi-photo gallery for each fake listing.
const modelPhotoMap = [
  { brand: 'Jeep', model: 'Compass', original: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Mahindra', model: 'Thar', original: 'https://images.unsplash.com/photo-1626847037657-fd36110f6087?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Tata', model: 'Nexon', original: 'https://images.unsplash.com/photo-1620216447814-1e0f05f7789d?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Maruti', model: 'Swift', original: 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Toyota', model: 'Fortuner', original: 'https://images.unsplash.com/photo-1594070319944-7c0c6315217f?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Kia', model: 'Seltos', original: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'BMW', model: '3 Series', original: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Porsche', model: '911', original: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Ferrari', model: 'Roma', original: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Ferrari', model: '296 GTB', original: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Lamborghini', model: 'Urus', original: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Lamborghini', model: 'Aventador', original: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Audi', model: 'Q7', original: 'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Land Rover', model: 'Defender', original: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Jaguar', model: 'F-Pace', original: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'MG', model: 'Hector', original: 'https://images.unsplash.com/photo-1541443131876-0f723e7f4158?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Volkswagen', model: 'Virtus', original: 'https://images.unsplash.com/photo-1541443131876-0f723e7f4158?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Honda', model: 'City', original: 'https://images.unsplash.com/photo-1599912027806-cfec9f5944b6?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Lexus', model: 'ES', original: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Skoda', model: 'Kushaq', original: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Ford', model: 'Endeavour', original: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Nissan', model: 'Magnite', original: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Renault', model: 'Kiger', original: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Rolls-Royce', model: 'Ghost', original: 'https://images.unsplash.com/photo-1631215531983-04e389530de6?auto=format&fit=crop&w=1200&q=80' }
];

const appendMultiPhotos = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust';
    await mongoose.connect(mongoUri);
    console.log('Connected to DB. Applying multiple photos to fake data...');

    let updateCount = 0;
    
    // Pass 1: Apply specifically to the mapped authentic models
    for (const item of modelPhotoMap) {
      // Create a gallery of 4 images: Primary (Original), Random Side, Random Rear, Random Interior
      const gallery = [
        item.original,
        genericSide[Math.floor(Math.random() * genericSide.length)],
        genericRears[Math.floor(Math.random() * genericRears.length)],
        genericInteriors[Math.floor(Math.random() * genericInteriors.length)]
      ];

      const result = await Vehicle.updateMany(
        { brand: item.brand, model: item.model },
        { $set: { images: gallery } }
      );
      
      if (result.modifiedCount > 0) {
        updateCount += result.modifiedCount;
      }
    }
    
    // Pass 2: Catch any outliers not in the map and give them multiple photos too
    const remainingVehicles = await Vehicle.find({ images: { $size: 1 } });
    if (remainingVehicles.length > 0) {
        let outlierCount = 0;
        for (const v of remainingVehicles) {
            const primary = v.images[0];
            const gallery = [
                primary,
                genericSide[Math.floor(Math.random() * genericSide.length)],
                genericRears[Math.floor(Math.random() * genericRears.length)],
                genericInteriors[Math.floor(Math.random() * genericInteriors.length)]
            ];
            v.images = gallery;
            await v.save();
            outlierCount++;
        }
        console.log(`Updated ${outlierCount} unmapped vehicles with multiple photos.`);
        updateCount += outlierCount;
    }

    console.log(`Successfully attached multiple photos to ${updateCount} vehicles in the database! 📸`);
    process.exit(0);
  } catch (error) {
    console.error('Update error:', error);
    process.exit(1);
  }
};

appendMultiPhotos();
