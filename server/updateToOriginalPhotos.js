const mongoose = require('mongoose');
require('dotenv').config();
const Vehicle = require('./models/Vehicle');

const originalPhotoMap = {
  'Maruti': 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80',
  'Mahindra': 'https://images.unsplash.com/photo-1626847037657-fd36110f6087?auto=format&fit=crop&w=1200&q=80',
  'Tata': 'https://images.unsplash.com/photo-1620216447814-1e0f05f7789d?auto=format&fit=crop&w=1200&q=80',
  'Porsche': 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
  'Ferrari': 'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=80',
  'Lamborghini': 'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80',
  'BMW': 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
  'Mercedes-Benz': 'https://images.unsplash.com/photo-1541443131876-0f723e7f4158?auto=format&fit=crop&w=1200&q=80',
  'Land Rover': 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80'
};

const updatePhotos = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust';
    await mongoose.connect(mongoUri);
    console.log('Connected for photo update...');

    let updateCount = 0;
    for (const [brand, url] of Object.entries(originalPhotoMap)) {
      const result = await Vehicle.updateMany(
        { brand: brand },
        { $set: { images: [url] } }
      );
      console.log(`Updated ${brand}: ${result.modifiedCount} cars`);
      updateCount += result.modifiedCount;
    }

    console.log(`Total vehicles updated with 'Original' photos: ${updateCount}`);
    process.exit(0);
  } catch (error) {
    console.error('Update error:', error);
    process.exit(1);
  }
};

updatePhotos();
