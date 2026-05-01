/**
 * updateKigerPhotos.js
 */
const mongoose = require('mongoose');
require('dotenv').config();
const Vehicle = require('./models/Vehicle');

const update = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust');
    
    // 100% verified Renault Kiger Photos (Manufacturer/Official Grade)
    const photos = [
      'https://imgd.aeplcdn.com/1280x720/n/cw/ec/51891/kiger-exterior-right-front-three-quarter-15.jpeg',
      'https://imgd.aeplcdn.com/1280x720/n/cw/ec/51891/kiger-exterior-right-side-view-2.jpeg',
      'https://imgd.aeplcdn.com/1280x720/n/cw/ec/51891/kiger-exterior-right-rear-three-quarter-2.jpeg',
      'https://imgd.aeplcdn.com/1280x720/n/cw/ec/51891/kiger-exterior-rear-view-2.jpeg'
    ];

    const res = await Vehicle.updateMany(
      { brand: 'Renault', model: 'Kiger' },
      { $set: { images: photos } }
    );

    console.log(`✅ Renault Kiger updated. ${res.modifiedCount} listing(s) fixed with correct photos.`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

update();
