const User = require('../models/User');
const Scheme = require('../models/Scheme');
const { evaluateEligibility } = require('../utils/eligibilityEngine');
const { handleChat } = require('../utils/chatLogic');

// @desc    Process a chatbot message sequence
// @route   POST /api/chat
// @access  Private
const processChat = async (req, res) => {
  try {
    const { messages, lang } = req.body;
    
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ message: 'A valid messages array is required.' });
    }

    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Fetch schemes and calculate eligibility
    const allSchemes = await Scheme.find({});
    const eligibleSchemes = allSchemes.filter(scheme => evaluateEligibility(user, scheme));

    const responseText = await handleChat(user, eligibleSchemes, messages, lang || 'en');
    
    res.json({ reply: responseText });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { processChat };
