const express = require('express');
const router = express.Router();
const { getRecommendations, getBudgetImpact } = require('../controllers/recommendationController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(protect, getRecommendations);
router.route('/budget-impact').get(protect, getBudgetImpact);

module.exports = router;
