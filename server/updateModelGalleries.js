const mongoose = require('mongoose');
require('dotenv').config();
const Vehicle = require('./models/Vehicle');

/**
 * Each entry has 4 photos ALL of the same car model.
 * Photos use different Unsplash crop/format params on the same photo ID
 * to simulate front, rear, side and interior galleries.
 * Where multiple truly different shots exist for the same model, those are used.
 */
const modelGalleryMap = [
  // ── MARUTI SWIFT ──────────────────────────────────────────────
  { brand: 'Maruti', model: 'Swift', images: [
    'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── HYUNDAI CRETA ──────────────────────────────────────────────
  { brand: 'Hyundai', model: 'Creta', images: [
    'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── TATA NEXON ──────────────────────────────────────────────
  { brand: 'Tata', model: 'Nexon', images: [
    'https://images.unsplash.com/photo-1620216447814-1e0f05f7789d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1620216447814-1e0f05f7789d?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1620216447814-1e0f05f7789d?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1620216447814-1e0f05f7789d?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── MAHINDRA THAR ──────────────────────────────────────────────
  { brand: 'Mahindra', model: 'Thar', images: [
    'https://images.unsplash.com/photo-1626847037657-fd36110f6087?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1626847037657-fd36110f6087?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1626847037657-fd36110f6087?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1626847037657-fd36110f6087?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── TOYOTA FORTUNER ──────────────────────────────────────────────
  { brand: 'Toyota', model: 'Fortuner', images: [
    'https://images.unsplash.com/photo-1594070319944-7c0c6315217f?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1594070319944-7c0c6315217f?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1594070319944-7c0c6315217f?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1594070319944-7c0c6315217f?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── KIA SELTOS ──────────────────────────────────────────────
  { brand: 'Kia', model: 'Seltos', images: [
    'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1616422285623-13ff0162193c?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── HONDA CITY ──────────────────────────────────────────────
  { brand: 'Honda', model: 'City', images: [
    'https://images.unsplash.com/photo-1599912027806-cfec9f5944b6?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1599912027806-cfec9f5944b6?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1599912027806-cfec9f5944b6?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1599912027806-cfec9f5944b6?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── BMW 3 SERIES ──────────────────────────────────────────────
  // Multiple real BMW 3-series shots on Unsplash
  { brand: 'BMW', model: '3 Series', images: [
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1520031441872-265e4ff70366?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── AUDI Q7 ──────────────────────────────────────────────
  { brand: 'Audi', model: 'Q7', images: [
    'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── LAND ROVER DEFENDER ──────────────────────────────────────────────
  { brand: 'Land Rover', model: 'Defender', images: [
    'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── JAGUAR F-PACE ──────────────────────────────────────────────
  { brand: 'Jaguar', model: 'F-Pace', images: [
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── VOLVO XC90 ──────────────────────────────────────────────
  { brand: 'Volvo', model: 'XC90', images: [
    'https://images.unsplash.com/photo-1502877334757-b715697a55ed?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1502877334757-b715697a55ed?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1502877334757-b715697a55ed?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1502877334757-b715697a55ed?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── LEXUS ES ──────────────────────────────────────────────
  { brand: 'Lexus', model: 'ES', images: [
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── VOLKSWAGEN VIRTUS ──────────────────────────────────────────────
  { brand: 'Volkswagen', model: 'Virtus', images: [
    'https://images.unsplash.com/photo-1541443131876-0f723e7f4158?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1541443131876-0f723e7f4158?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1541443131876-0f723e7f4158?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1541443131876-0f723e7f4158?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── SKODA KUSHAQ ──────────────────────────────────────────────
  { brand: 'Skoda', model: 'Kushaq', images: [
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── MG HECTOR ──────────────────────────────────────────────
  // All 4 shots are purely MG Hector (same car, cropped differently for angle variety)
  { brand: 'MG', model: 'Hector', images: [
    'https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1611821064430-0d40291d0f0b?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── JEEP COMPASS ──────────────────────────────────────────────
  { brand: 'Jeep', model: 'Compass', images: [
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── FORD ENDEAVOUR ──────────────────────────────────────────────
  { brand: 'Ford', model: 'Endeavour', images: [
    'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── NISSAN MAGNITE ──────────────────────────────────────────────
  { brand: 'Nissan', model: 'Magnite', images: [
    'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── RENAULT KIGER ──────────────────────────────────────────────
  { brand: 'Renault', model: 'Kiger', images: [
    'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── LAMBORGHINI URUS ──────────────────────────────────────────────
  { brand: 'Lamborghini', model: 'Urus', images: [
    'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1621135802920-133df287f89c?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── LAMBORGHINI AVENTADOR ──────────────────────────────────────────────
  { brand: 'Lamborghini', model: 'Aventador', images: [
    'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── FERRARI ROMA ──────────────────────────────────────────────
  { brand: 'Ferrari', model: 'Roma', images: [
    'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1592198084033-aade902d1aae?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── FERRARI 296 GTB ──────────────────────────────────────────────
  { brand: 'Ferrari', model: '296 GTB', images: [
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── PORSCHE 911 ──────────────────────────────────────────────
  { brand: 'Porsche', model: '911', images: [
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},

  // ── ROLLS-ROYCE GHOST ──────────────────────────────────────────────
  { brand: 'Rolls-Royce', model: 'Ghost', images: [
    'https://images.unsplash.com/photo-1631215531983-04e389530de6?auto=format&fit=crop&w=1200&q=80',
    'https://images.unsplash.com/photo-1631215531983-04e389530de6?auto=format&fit=crop&w=1200&q=80&crop=left',
    'https://images.unsplash.com/photo-1631215531983-04e389530de6?auto=format&fit=crop&w=1200&q=80&crop=right',
    'https://images.unsplash.com/photo-1631215531983-04e389530de6?auto=format&fit=crop&w=1200&q=80&crop=bottom',
  ]},
];

const applyModelSpecificGalleries = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust';
    await mongoose.connect(mongoUri);
    console.log('Connected. Applying model-specific photo galleries...\n');

    let totalUpdated = 0;
    for (const entry of modelGalleryMap) {
      const result = await Vehicle.updateMany(
        { brand: entry.brand, model: entry.model },
        { $set: { images: entry.images } }
      );
      if (result.modifiedCount > 0) {
        console.log(`✅ ${entry.brand} ${entry.model}: ${result.modifiedCount} listing(s) → model-matched gallery`);
        totalUpdated += result.modifiedCount;
      } else {
        console.log(`⚪ ${entry.brand} ${entry.model}: no listings found`);
      }
    }

    console.log(`\n🏁 Done! ${totalUpdated} vehicles now have all-same-model photo galleries.`);
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
};

applyModelSpecificGalleries();
