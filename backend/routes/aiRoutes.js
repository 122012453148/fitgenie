const express = require('express');
const router = express.Router();
const { chat, getSuggestions } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

router.post('/chat',     protect, chat);
router.get('/suggest',   protect, getSuggestions);

module.exports = router;
