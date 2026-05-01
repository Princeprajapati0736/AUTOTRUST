const Vehicle = require('../models/Vehicle');
const User = require('../models/User');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

/**
 * @desc    Handle incoming messages to the AI Assistant
 * @route   POST /api/chat/ai
 * @access  Public
 */
exports.handleAIChat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // 1. Gather Context from Database (RAG approach)
    const count = await Vehicle.countDocuments({ status: 'approved' });
    const distinctBrands = await Vehicle.distinct('brand', { status: 'approved' });
    const cheapest = await Vehicle.findOne({ status: 'approved' }).sort('price');
    const expensive = await Vehicle.findOne({ status: 'approved' }).sort('-price');

    // Create a robust context string for the AI
    let dbContext = `
      CURRENT AUTOTRUST DATABASE STATUS:
      - Total approved vehicles available for sale: ${count}
      - Brands currently in inventory: ${distinctBrands.join(', ')}
    `;

    if (cheapest) {
      dbContext += `- Cheapest vehicle available: ${cheapest.year} ${cheapest.brand} ${cheapest.model} for ₹${cheapest.price.toLocaleString('en-IN')}\n`;
    }
    if (expensive) {
      dbContext += `- Most expensive vehicle available: ${expensive.year} ${expensive.brand} ${expensive.model} for ₹${expensive.price.toLocaleString('en-IN')}\n`;
    }

    const systemPrompt = `
      You are the AutoTrust Super Agent, the world's most advanced automotive AI expert. 
      You are elite, professional, and possess deep knowledge of every car in our inventory and every service on our platform.
      Your goal is to provide a premium, white-glove experience to every user.

      Website Features: 
      - We offer 360-degree virtual test drives (Tuning Studio).
      - We offer rigorous multi-point vehicle inspections.
      - We facilitate secure buying and selling with a small commission.
      - We offer premium auto financing and loan calculation.
      - We offer Corporate Sales (customized fleet solutions for businesses).
      - Our Toll-Free Support Number is 1800 24 24 24.
      - Users can find physical dealerships across India via our Showrooms page.
      - We provide Real-time Notifications for price drops and new matching listings.

      Exclusive Current Offers:
      - 0% Processing Fee on Luxury Car Loans.
      - ₹50,000 Exchange Bonus on SUVs.
      - 1-Year Comprehensive Warranty on BMW & Mercedes.
      - Free Ceramic Coating with any Sedan purchase.

      Here is the real-time data from our database right now:
      ${dbContext}

      Use this data to answer accurately as the world's leading car super agent.
      User's Message: "${message}"
    `;

    // 2. Call Gemini API
    const result = await model.generateContent(systemPrompt);
    const aiResponse = result.response.text();

    // 3. Return response
    res.status(200).json({
      success: true,
      reply: aiResponse
    });

  } catch (error) {
    console.error('AI Chat Error (Gemini):', error);
    
    // Ultimate Fallback if Gemini fails
    res.status(500).json({ 
      success: false, 
      reply: "I'm experiencing a temporary network issue, but I am AutoTrust's AI assistant. Please try asking your question again in a moment!"
    });
  }
};
