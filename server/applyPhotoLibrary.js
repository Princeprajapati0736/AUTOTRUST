/**
 * applyPhotoLibrary.js
 * 
 * Scans every vehicle in the DB and assigns the correct
 * model-matched photo gallery from vehiclePhotoLibrary.js
 * 
 * Run with: node applyPhotoLibrary.js
 */
const mongoose = require('mongoose');
require('dotenv').config();
const Vehicle = require('./models/Vehicle');
const { getPhotoGallery } = require('./utils/vehiclePhotoLibrary');

const applyLibrary = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust';
    await mongoose.connect(mongoUri);
    console.log('Connected. Applying correct model-matched galleries to all vehicles...\n');

    const vehicles = await Vehicle.find({});
    console.log(`Found ${vehicles.length} total vehicles in DB.\n`);

    let updated = 0;
    let skipped = 0;

    for (const vehicle of vehicles) {
      const gallery = getPhotoGallery(vehicle.brand, vehicle.model);

      // Only update if the current images don't already match the library photo
      // (to preserve real seller-uploaded photos — check by URL pattern)
      const hasUserUpload = vehicle.images.some(url => 
        url.includes('cloudinary') || url.includes('res.cloudinary')
      );

      if (hasUserUpload) {
        console.log(`⏭️  Skipped ${vehicle.brand} ${vehicle.model} — has real uploaded photos`);
        skipped++;
        continue;
      }

      vehicle.images = gallery;
      await vehicle.save();
      console.log(`✅ ${vehicle.brand} ${vehicle.model} → matched gallery applied`);
      updated++;
    }

    console.log(`\n————————————————————————————————`);
    console.log(`🏁 Done!`);
    console.log(`  Updated : ${updated} vehicles`);
    console.log(`  Skipped : ${skipped} (have real Cloudinary uploads)`);
    console.log(`————————————————————————————————\n`);
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
};

applyLibrary();
