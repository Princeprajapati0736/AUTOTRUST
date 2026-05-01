/**
 * checkFinal.js
 */
const mongoose = require('mongoose');
require('dotenv').config();
const Vehicle = require('./models/Vehicle');

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust');
  const luxury = await Vehicle.find({brand: {$in: ['Rolls-Royce', 'Ferrari', 'Lamborghini']}}, 'brand model images');
  luxury.forEach(v => {
    console.log(`\n${v.brand} ${v.model}`);
    v.images.forEach((img, i) => console.log(`  [${i}] ${img}`));
  });
  process.exit(0);
};

run();
