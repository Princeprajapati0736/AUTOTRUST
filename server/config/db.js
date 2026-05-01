const mongoose = require('mongoose');

/**
 * Connects to MongoDB Atlas using the MONGO_URI environment variable.
 * Exits the process on connection failure.
 * @returns {Promise<void>}
 */
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`[AutoTrust] MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[AutoTrust] MongoDB Error: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
