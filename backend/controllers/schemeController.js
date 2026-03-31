const Scheme = require('../models/Scheme');

// @desc    Fetch all schemes
// @route   GET /api/schemes
// @access  Public
const getSchemes = async (req, res) => {
  try {
    const { category, state } = req.query;
    let query = {};
    if (category && category !== 'all') query.category = category;
    if (state && state !== 'all') query.state = { $in: ['central', state] };

    const schemes = await Scheme.find(query);
    res.json(schemes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single scheme
// @route   GET /api/schemes/:id
// @access  Public
const getSchemeById = async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);
    if (scheme) {
      res.json(scheme);
    } else {
      res.status(404).json({ message: 'Scheme not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getSchemes, getSchemeById };
