const express = require('express');
const { addPRLFeedback } = require('../controllers/feedbackController');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.post('/prl', auth, addPRLFeedback);

module.exports = router;