const cron = require('node-cron');
const Vehicle = require('../models/Vehicle');
const User = require('../models/User');
const { sendNotification } = require('../utils/sendNotification');

/**
 * Price drop alert job — runs daily at 9 AM IST.
 * Checks wishlisted vehicles and notifies buyers of potential price changes.
 */
cron.schedule('0 9 * * *', async () => {
  console.log('[AutoTrust] Running price drop alert job...');
  try {
    const users = await User.find({
      role: 'buyer',
      wishlist: { $exists: true, $ne: [] }
    }).populate('wishlist');

    let notificationCount = 0;

    for (const user of users) {
      for (const vehicle of user.wishlist) {
        if (vehicle && vehicle.status === 'approved') {
          await sendNotification({
            userId: user._id,
            type: 'price_drop',
            title: 'Price Drop Alert!',
            message: `Check out "${vehicle.title}" — prices may have changed!`,
            link: `/vehicles/${vehicle._id}`
          });
          notificationCount++;
        }
      }
    }

    console.log(`[AutoTrust] Price drop alerts sent: ${notificationCount}`);
  } catch (error) {
    console.error('[AutoTrust] Cron job error:', error.message);
  }
});

console.log('[AutoTrust] Price drop alert cron job scheduled (daily at 9 AM)');
