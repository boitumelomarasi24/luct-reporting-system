const express = require('express');
const { getClasses, getLecturerClasses, addClass, getClassById } = require('../controllers/classController');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getClasses);
router.get('/lecturer', auth, getLecturerClasses);
router.post('/', auth, addClass);
router.get('/:id', auth, getClassById);

module.exports = router;