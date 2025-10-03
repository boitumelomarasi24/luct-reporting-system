const express = require('express');
const { getReports, getLecturerReports, submitReport, exportReports } = require('../controllers/reportController');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getReports);
router.get('/lecturer', auth, getLecturerReports);
router.post('/lecturer', auth, submitReport);
router.get('/export', auth, exportReports);

module.exports = router;