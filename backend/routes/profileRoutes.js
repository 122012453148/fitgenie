const express = require('express');
const router = express.Router();
const { createOrUpdateProfile, getProfile, getMetrics } = require('../controllers/profileController');
const { protect } = require('../middleware/authMiddleware');

router.post('/',         protect, createOrUpdateProfile);
router.put('/',          protect, createOrUpdateProfile);
router.get('/',          protect, getProfile);
router.get('/metrics',   protect, getMetrics);

module.exports = router;
