const fs = require('fs');
const path = require('path');
const https = require('https');

const brands = [
  { name: 'Maruti Suzuki', url: 'https://img.icons8.com/color/144/suzuki.png' },
  { name: 'Hyundai', url: 'https://img.icons8.com/color/144/hyundai.png' },
  { name: 'Tata', url: 'https://carlogos.org/car-logos/tata-logo-2000.png' },
  { name: 'Mahindra', url: 'https://carlogos.org/logo/Mahindra-logo.png' },
  { name: 'Toyota', url: 'https://img.icons8.com/color/144/toyota.png' },
  { name: 'Kia', url: 'https://img.icons8.com/color/144/kia.png' },
  { name: 'Honda', url: 'https://img.icons8.com/color/144/honda.png' },
  { name: 'BMW', url: 'https://img.icons8.com/color/144/bmw.png' }
];

const cars = [
  { name: 'Swift', url: 'https://stimg.cardekho.com/images/car-images/large/Maruti/Swift/10543/1715243171120/front-left-side-47.jpg' },
  { name: 'Nexon', url: 'https://stimg.cardekho.com/images/car-images/large/Tata/Nexon/11104/1697697204901/front-left-side-47.jpg' },
  { name: 'Creta', url: 'https://stimg.cardekho.com/images/car-images/large/Hyundai/Creta/10255/1705465225091/front-left-side-47.jpg' },
  { name: 'XUV700', url: 'https://stimg.cardekho.com/images/car-images/large/Mahindra/XUV700/8627/1628859002220/front-left-side-47.jpg' },
  { name: 'Seltos', url: 'https://stimg.cardekho.com/images/car-images/large/Kia/Seltos/10534/1689926880290/front-left-side-47.jpg' },
  { name: 'Innova', url: 'https://stimg.cardekho.com/images/car-images/large/Toyota/Innova-Crysta/9612/1682502693822/front-left-side-47.jpg' },
  { name: 'City', url: 'https://stimg.cardekho.com/images/car-images/large/Honda/City/9710/1677755673059/front-left-side-47.jpg' },
  { name: 'Baleno', url: 'https://stimg.cardekho.com/images/car-images/large/Maruti/Baleno/8674/1645688537533/front-left-side-47.jpg' },
  { name: 'Punch', url: 'https://stimg.cardekho.com/images/car-images/large/Tata/Punch/10681/1691392651467/front-left-side-47.jpg' },
  { name: 'Thar', url: 'https://stimg.cardekho.com/images/car-images/large/Mahindra/Thar/11644/1712580145293/front-left-side-47.jpg' },
  { name: 'i20', url: 'https://stimg.cardekho.com/images/car-images/large/Hyundai/i20/10903/1697262024445/front-left-side-47.jpg' },
  { name: 'Fortuner', url: 'https://stimg.cardekho.com/images/car-images/large/Toyota/Fortuner/8241/1609921660871/front-left-side-47.jpg' },
  { name: 'Sonet', url: 'https://stimg.cardekho.com/images/car-images/large/Kia/Sonet/11516/1705037142436/front-left-side-47.jpg' },
  { name: 'X1', url: 'https://stimg.cardekho.com/images/car-images/large/BMW/X1/10571/1689673322194/front-left-side-47.jpg' },
  { name: 'Wagon R', url: 'https://stimg.cardekho.com/images/car-images/large/Maruti/Wagon-R/10363/1677321528430/front-left-side-47.jpg' }
];

const downloadImage = (urlStr, filepath) => {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
      }
    };
    
    https.get(urlStr, options, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302 || res.statusCode === 308) {
        return downloadImage(res.headers.location, filepath).then(resolve).catch(reject);
      }
      if (res.statusCode !== 200) {
        return reject(new Error(`Failed to get '${urlStr}' (${res.statusCode})`));
      }
      const stream = fs.createWriteStream(filepath);
      res.pipe(stream);
      stream.on('finish', () => { stream.close(resolve); });
      stream.on('error', reject);
    }).on('error', reject);
  });
};

const main = async () => {
  const publicPath = path.join(__dirname, 'client', 'public', 'assets');
  fs.mkdirSync(path.join(publicPath, 'brands'), { recursive: true });
  fs.mkdirSync(path.join(publicPath, 'cars'), { recursive: true });

  for (const item of brands) {
    console.log(`Downloading ${item.name}...`);
    try {
      await downloadImage(item.url, path.join(publicPath, 'brands', `${item.name}.png`));
    } catch (e) {
      console.log(`Failed ${item.name}: ${e.message}`);
    }
  }

  for (const item of cars) {
    console.log(`Downloading ${item.name}...`);
    try {
      await downloadImage(item.url, path.join(publicPath, 'cars', `${item.name}.jpg`));
    } catch (e) {
      console.log(`Failed ${item.name}: ${e.message}`);
    }
  }
  console.log('All done!');
};

main();
