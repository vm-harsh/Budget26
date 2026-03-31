const Scheme = require('../models/Scheme');
const User = require('../models/User');
const { evaluateEligibility } = require('../utils/eligibilityEngine');
const { decodeBudgetImpact } = require('../utils/budgetParser');

// @desc    Get recommended schemes for logged in user
// @route   GET /api/recommendations
// @access  Private
const getRecommendations = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const allSchemes = await Scheme.find({});
    const eligibleSchemes = allSchemes.filter(scheme => evaluateEligibility(user, scheme));

    res.json(eligibleSchemes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get AI Budget Impact
// @route   GET /api/recommendations/budget-impact
// @access  Private
const getBudgetImpact = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    // Fetch schemes that are 'new' or updated this budget year
    const allSchemes = await Scheme.find({ isNewScheme: true });
    const eligibleSchemes = allSchemes.filter(scheme => evaluateEligibility(user, scheme));

    const lang = req.query.lang || 'en';
    const analysis = await decodeBudgetImpact(user, eligibleSchemes, lang);
    
    res.json({ analysis, schemes: eligibleSchemes });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getRecommendations, getBudgetImpact };
