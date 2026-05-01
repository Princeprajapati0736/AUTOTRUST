const mongoose = require('mongoose');
require('dotenv').config();
const Vehicle = require('./models/Vehicle');
const https = require('https');

const fetchWikiImage = (title) => {
  return new Promise((resolve, reject) => {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
    https.get(url, { headers: { 'User-Agent': 'AutoTrustApp/1.0 (test@example.com)' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.originalimage && json.originalimage.source) {
            resolve(json.originalimage.source);
          } else if (json.thumbnail && json.thumbnail.source) {
            resolve(json.thumbnail.source);
          } else {
            resolve(null);
          }
        } catch (e) {
          resolve(null);
        }
      });
    }).on('error', () => resolve(null));
  });
};

const carWikiPages = {
  'Compass': 'Jeep_Compass',
  'Thar': 'Mahindra_Thar',
  'Nexon': 'Tata_Nexon',
  'Swift': 'Suzuki_Swift',
  'Fortuner': 'Toyota_Fortuner',
  'Seltos': 'Kia_Seltos',
  '3 Series': 'BMW_3_Series',
  '911': 'Porsche_911',
  'Roma': 'Ferrari_Roma',
  '296 GTB': 'Ferrari_296_GTB',
  'Urus': 'Lamborghini_Urus',
  'Aventador': 'Lamborghini_Aventador',
  'Q7': 'Audi_Q7',
  'Defender': 'Land_Rover_Defender',
  'F-Pace': 'Jaguar_F-Pace',
  'Hector': 'MG_Hector',
  'Virtus': 'Volkswagen_Virtus',
  'City': 'Honda_City',
  'ES': 'Lexus_ES',
  'Kushaq': 'Škoda_Kushaq',
  'Endeavour': 'Ford_Everest', // Known as Everest globally
  'Magnite': 'Nissan_Magnite',
  'Kiger': 'Renault_Kiger',
  'Ghost': 'Rolls-Royce_Ghost',
  'Creta': 'Hyundai_Creta'
};

const updateExactPhotos = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust';
    await mongoose.connect(mongoUri);
    console.log('Connected for Wikipedia exact photo update...');

    let updateCount = 0;
    
    for (const [modelName, wikiTitle] of Object.entries(carWikiPages)) {
      const imgUrl = await fetchWikiImage(wikiTitle);
      
      if (imgUrl) {
        const result = await Vehicle.updateMany(
          { model: modelName },
          { $set: { images: [imgUrl] } }
        );
        if (result.modifiedCount > 0) {
          console.log(`Updated ${modelName} with Wikipedia accurate image: ${imgUrl}`);
          updateCount += result.modifiedCount;
        }
      } else {
        console.log(`Could not fetch Wikipedia image for ${modelName}`);
      }
    }

    console.log(`Successfully mapped ${updateCount} vehicles to their exact Wikipedia models! 🏁`);
    process.exit(0);
  } catch (error) {
    console.error('Update error:', error);
    process.exit(1);
  }
};

updateExactPhotos();
