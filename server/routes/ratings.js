const express = require('express');
const { submitRating, getStudentRatings, getLecturerRatings, getAllRatings } = require('../controllers/ratingController');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, submitRating);
router.get('/student', auth, getStudentRatings);
router.get('/lecturer', auth, getLecturerRatings);
router.get('/all', auth, getAllRatings);

module.exports = router;