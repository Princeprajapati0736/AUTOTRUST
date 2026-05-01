/**
 * listModels.js
 */
const mongoose = require('mongoose');
require('dotenv').config();
const Vehicle = require('./models/Vehicle');

const run = async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust');
  const models = await Vehicle.aggregate([
    { $group: { _id: { brand: '$brand', model: '$model' } } }
  ]);
  console.log(JSON.stringify(models, null, 2));
  process.exit(0);
};

run();
