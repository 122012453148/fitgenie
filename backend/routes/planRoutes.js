const express = require('express');
const router = express.Router();
const { generatePlan, getPlan, getTodayPlan } = require('../controllers/planController');
const { protect, requireProfile } = require('../middleware/authMiddleware');

router.post('/generate', protect, requireProfile, generatePlan);
router.get('/',          protect, requireProfile, getPlan);
router.get('/today',     protect, requireProfile, getTodayPlan);

module.exports = router;
