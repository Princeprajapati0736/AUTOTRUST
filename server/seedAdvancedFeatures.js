const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load env vars
dotenv.config({ path: './.env' });

// Load models
const User = require('./models/User');
const Vehicle = require('./models/Vehicle');
const DnaReport = require('./models/DnaReport');
const FractionalShare = require('./models/FractionalShare');
const DealBattle = require('./models/DealBattle');
const QuizResult = require('./models/QuizResult');
const Auction = require('./models/Auction');
const GuaranteeContract = require('./models/GuaranteeContract');
const Loan = require('./models/Loan');

// Connect to DB
mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/autotrust');

const seedData = async () => {
  try {
    console.log('🌱 Starting advanced features seed...');
    
    // Check if we have users and vehicles
    let users = await User.find();
    let vehicles = await Vehicle.find();

    if (users.length < 2) {
      console.log('Creating dummy users...');
      const user1 = await User.create({ name: 'Rahul Sharma', email: 'rahul@example.com', password: 'password123', role: 'buyer', isVerified: true });
      const user2 = await User.create({ name: 'Vikram Singh', email: 'vikram@example.com', password: 'password123', role: 'seller', isVerified: true });
      users = [user1, user2];
    }
    
    if (vehicles.length < 5) {
      console.log('Not enough vehicles, please run seedAllBrands.js first');
      process.exit(1);
    }

    const buyerId = users[0]._id;
    const sellerId = users[1]._id;

    // 1. Seed DNA Reports (For first 10 cars)
    console.log('🧬 Seeding DNA Reports...');
    await DnaReport.deleteMany();
    const dnaReports = vehicles.slice(0, 10).map((v, i) => ({
      vehicleId: v._id,
      reportId: `DNA-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      scores: {
        inspection: 85 + Math.random() * 10,
        odometerAuth: 90 + Math.random() * 10,
        serviceHistory: 80 + Math.random() * 15,
        accidentFree: 100,
        obdHealth: 95,
        wearAndTear: 70 + Math.random() * 20
      },
      finalScore: 88 + i,
      grade: i % 2 === 0 ? 'S' : 'A',
      summaryText: 'This car has excellent engine health but shows signs of moderate tyre wear. Ideal for highway use.',
      ownershipTimeline: [
        { date: new Date('2022-01-15'), city: 'Delhi', eventType: 'Purchase' },
        { date: new Date('2023-01-15'), city: 'Delhi', eventType: 'Service' }
      ]
    }));
    await DnaReport.insertMany(dnaReports);

    // 2. Fractional Shares (5 opportunities)
    console.log('📈 Seeding Fractional Shares...');
    await FractionalShare.deleteMany();
    const fractionalShares = vehicles.slice(10, 15).map((v, i) => ({
      vehicleId: v._id,
      totalShares: 100,
      pricePerShare: Math.floor(v.price / 100),
      targetRaise: v.price,
      raisedAmount: Math.floor(v.price * (Math.random() * 0.8)), // Randomly funded 0-80%
      deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      status: 'Funding',
      investors: [{ userId: buyerId, sharesOwned: 5, investedAmount: 5 * Math.floor(v.price / 100) }]
    }));
    await FractionalShare.insertMany(fractionalShares);

    // 3. Deal Battles (3 active battles)
    console.log('⚔️ Seeding Deal Battles...');
    await DealBattle.deleteMany();
    const activeBattles = vehicles.slice(15, 18).map(v => ({
      vehicleId: v._id,
      sellerId: sellerId,
      participants: [buyerId],
      offers: [{ buyerId: buyerId, amount: v.price - 10000, isWinner: false }],
      durationMinutes: 20,
      endTime: new Date(Date.now() + 15 * 60 * 1000), // Ends in 15 mins
      status: 'Active'
    }));
    await DealBattle.insertMany(activeBattles);

    // 4. Quiz Results (20 records)
    console.log('📝 Seeding Quiz Results...');
    await QuizResult.deleteMany();
    const archetypes = ['HATCHBACK', 'SEDAN', 'SUV', 'MUV', 'COMPACT-SUV'];
    const quizzes = Array.from({ length: 20 }).map((_, i) => ({
      userId: i % 3 === 0 ? buyerId : null,
      guestId: `guest-${Math.random().toString(36).substring(7)}`,
      archetypeTag: archetypes[Math.floor(Math.random() * archetypes.length)],
      sharedVia: i % 2 === 0 ? 'WhatsApp' : 'None'
    }));
    await QuizResult.insertMany(quizzes);
    
    // 5. Auctions (2 Active Auctions)
    console.log('🔨 Seeding Auctions...');
    await Auction.deleteMany();
    const auctions = vehicles.slice(18, 20).map(v => ({
      vehicleId: v._id,
      sellerId: sellerId,
      startingPrice: v.price * 0.8,
      reservePrice: v.price * 0.9,
      currentHighestBid: v.price * 0.85,
      bids: [{ buyerId: buyerId, amount: v.price * 0.85 }],
      startTime: new Date(Date.now() - 24 * 60 * 60 * 1000), // Started yesterday
      endTime: new Date(Date.now() + 24 * 60 * 60 * 1000), // Ends tomorrow
      status: 'Active'
    }));
    await Auction.insertMany(auctions);

    console.log('✨ Advanced features seed completed successfully!');
    process.exit();
  } catch (error) {
    console.error(`❌ Error with seeder: ${error.message}`);
    process.exit(1);
  }
};

seedData();
