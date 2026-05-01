const mongoose = require('mongoose');
require('dotenv').config();
const Vehicle = require('./models/Vehicle');

const modelPhotoMap = [
  { brand: 'Jeep', model: 'Compass', url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Mahindra', model: 'Thar', url: 'https://images.unsplash.com/photo-1626847037657-fd36110f6087?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Tata', model: 'Nexon', url: 'https://images.unsplash.com/photo-1620216447814-1e0f05f7789d?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Maruti', model: 'Swift', url: 'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Toyota', model: 'Fortuner', url: 'https://images.unsplash.com/photo-1594070319944-7c0c6315217f?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Kia', model: 'Seltos', url: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'BMW', model: '3 Series', url: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Porsche', model: '911', url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Ferrari', model: 'Roma', url: 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Ferrari', model: '296 GTB', url: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Lamborghini', model: 'Urus', url: 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Lamborghini', model: 'Aventador', url: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Audi', model: 'Q7', url: 'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Land Rover', model: 'Defender', url: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Jaguar', model: 'F-Pace', url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'MG', model: 'Hector', url: 'https://images.unsplash.com/photo-1541443131876-0f723e7f4158?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Volkswagen', model: 'Virtus', url: 'https://images.unsplash.com/photo-1541443131876-0f723e7f4158?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Honda', model: 'City', url: 'https://images.unsplash.com/photo-1599912027806-cfec9f5944b6?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Lexus', model: 'ES', url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Skoda', model: 'Kushaq', url: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Ford', model: 'Endeavour', url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Nissan', model: 'Magnite', url: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Renault', model: 'Kiger', url: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80' },
  { brand: 'Rolls-Royce', model: 'Ghost', url: 'https://images.unsplash.com/photo-1631215531983-04e389530de6?auto=format&fit=crop&w=1200&q=80' }
];

const updateExactPhotos = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust';
    await mongoose.connect(mongoUri);
    console.log('Connected for exact model photo update...');

    let updateCount = 0;
    for (const item of modelPhotoMap) {
      const result = await Vehicle.updateMany(
        { brand: item.brand, model: item.model },
        { $set: { images: [item.url] } }
      );
      if (result.modifiedCount > 0) {
        console.log(`Updated ${item.brand} ${item.model}: ${result.modifiedCount} cars`);
        updateCount += result.modifiedCount;
      }
    }

    console.log(`Successfully mapped ${updateCount} vehicles to their exact original models! 🏁`);
    process.exit(0);
  } catch (error) {
    console.error('Update error:', error);
    process.exit(1);
  }
};

updateExactPhotos();
