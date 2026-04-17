const express = require('express');
const router = express.Router();
const { logProgress, getProgress, getWeeklyProgress, getStats, deleteProgress } = require('../controllers/progressController');
const { protect, requireProfile } = require('../middleware/authMiddleware');

router.post('/',         protect, requireProfile, logProgress);
router.get('/',          protect, requireProfile, getProgress);
router.get('/weekly',    protect, requireProfile, getWeeklyProgress);
router.get('/stats',     protect, requireProfile, getStats);
router.delete('/:id',    protect, requireProfile, deleteProgress);

module.exports = router;
