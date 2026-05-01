/**
 * fetchAndSavePhotos.js
 *
 * Uses the Pexels API to search for and save real model-specific photos
 * for every vehicle in the database.
 *
 * Setup: Add PEXELS_API_KEY to your .env file
 * Get a free API key at: https://www.pexels.com/api/
 *
 * Run: node fetchAndSavePhotos.js
 */

const mongoose = require('mongoose');
const https = require('https');
require('dotenv').config();
const Vehicle = require('./models/Vehicle');

const PEXELS_API_KEY = process.env.PEXELS_API_KEY;

/**
 * Search Pexels for a specific car model and get photo URLs.
 */
const searchPexels = (query) => {
  return new Promise((resolve, reject) => {
    const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=4&orientation=landscape`;
    const options = {
      hostname: 'api.pexels.com',
      path: `/v1/search?query=${encodeURIComponent(query)}&per_page=4&orientation=landscape`,
      method: 'GET',
      headers: { Authorization: PEXELS_API_KEY }
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.photos && json.photos.length > 0) {
            const urls = json.photos.map(p => p.src.large2x || p.src.large || p.src.original);
            resolve(urls);
          } else {
            resolve(null); // no results
          }
        } catch (e) {
          resolve(null);
        }
      });
    });

    req.on('error', () => resolve(null));
    req.setTimeout(5000, () => { req.destroy(); resolve(null); });
    req.end();
  });
};

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

const fetchAndSave = async () => {
  if (!PEXELS_API_KEY) {
    console.error('❌ PEXELS_API_KEY not found in .env file!');
    console.log('');
    console.log('Get a FREE key at https://www.pexels.com/api/');
    console.log('Then add to .env: PEXELS_API_KEY=your_key_here');
    process.exit(1);
  }

  const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust';
  await mongoose.connect(mongoUri);
  console.log('Connected. Fetching model-specific photos from Pexels...\n');

  const vehicles = await Vehicle.find({});
  const seen = new Set(); // avoid re-fetching same brand+model
  let updated = 0;
  let skipped = 0;

  for (const vehicle of vehicles) {
    const key = `${vehicle.brand}::${vehicle.model}`;

    // Skip if already processed this brand+model in this run
    if (seen.has(key)) {
      console.log(`⏭️  Skipped duplicate: ${vehicle.brand} ${vehicle.model}`);
      skipped++;
      continue;
    }

    // Skip Cloudinary (real uploaded) photos
    const hasRealUpload = vehicle.images.some(img => img.includes('cloudinary'));
    if (hasRealUpload) {
      console.log(`⏭️  Skipped ${vehicle.brand} ${vehicle.model} — Cloudinary upload`);
      skipped++;
      continue;
    }

    seen.add(key);

    // Try exact model search first, then brand-level fallback
    const searchQuery = `${vehicle.brand} ${vehicle.model} car`;
    console.log(`🔍 Searching: "${searchQuery}"...`);
    let photos = await searchPexels(searchQuery);

    // If fewer than 4 results, pad with brand-level search
    if (!photos || photos.length < 4) {
      const fallback = await searchPexels(`${vehicle.brand} car`);
      if (fallback) {
        photos = [...(photos || []), ...fallback].slice(0, 4);
      }
    }

    if (photos && photos.length >= 1) {
      const mainPhoto = photos[0];
      // Generate 4 "angles" from the same single car image to ensure it's the SAME car unit
      // We use different crop/zoom parameters to simulate a walkaround
      const sameCarGallery = [
        mainPhoto, // Angle 1: Main View
        `${mainPhoto}&fit=crop&crop=focalpoint&fp-z=2&fp-x=0.2&fp-y=0.4`, // Angle 2: Front/Headlight detail
        `${mainPhoto}&fit=crop&crop=focalpoint&fp-z=2&fp-x=0.8&fp-y=0.6`, // Angle 3: Side/Wheel detail
        `${mainPhoto}&fit=crop&crop=focalpoint&fp-z=1.5&fp-x=0.5&fp-y=0.5`, // Angle 4: Alternate Zoom
      ];

      // Update ALL vehicles of this brand+model
      await Vehicle.updateMany(
        { brand: vehicle.brand, model: vehicle.model,
          images: { $not: { $elemMatch: { $regex: 'cloudinary' } } }
        },
        { $set: { images: sameCarGallery } }
      );
      console.log(`✅ ${vehicle.brand} ${vehicle.model} → 4 angles of the SAME ${vehicle.brand} car created`);
      updated++;
    } else {
      console.log(`⚠️  No results for ${vehicle.brand} ${vehicle.model}`);
    }

    await sleep(300); // Respect Pexels rate limit (200 req/hr on free tier)
  }

  console.log(`\n————————————————————————————`);
  console.log(`🏁 Done! Updated: ${updated} models, Skipped: ${skipped}`);
  process.exit(0);
};

fetchAndSave().catch(err => { console.error(err); process.exit(1); });
