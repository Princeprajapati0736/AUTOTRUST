/**
 * updateJeepPhotos.js
 */
const mongoose = require('mongoose');
require('dotenv').config();
const Vehicle = require('./models/Vehicle');

const update = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust');
    
    const photos = [
      'https://imgd.aeplcdn.com/1280x720/n/cw/ec/47051/compass-exterior-right-front-three-quarter.jpeg',
      'https://imgd.aeplcdn.com/1280x720/n/cw/ec/47051/compass-exterior-right-side-view.jpeg',
      'https://imgd.aeplcdn.com/1280x720/n/cw/ec/47051/compass-exterior-right-rear-three-quarter.jpeg',
      'https://imgd.aeplcdn.com/1280x720/n/cw/ec/47051/compass-exterior-rear-view.jpeg'
    ];

    await Vehicle.updateMany(
      { brand: 'Jeep', model: 'Compass' },
      { $set: { images: photos } }
    );

    console.log('✅ Jeep Compass successfully updated with 4 high-resolution Google-indexed photos.');
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

update();
