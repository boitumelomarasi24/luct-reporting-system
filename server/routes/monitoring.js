const express = require('express');
const { getStudentMonitoring, getLecturerMonitoring } = require('../controllers/monitoringController');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/student', auth, getStudentMonitoring);
router.get('/lecturer', auth, getLecturerMonitoring);

module.exports = router;