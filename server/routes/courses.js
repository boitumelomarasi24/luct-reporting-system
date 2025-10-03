const express = require('express');
const { getCourses, addCourse, getPRLCourses, getPLCourses, assignCourse } = require('../controllers/courseController');
const { auth } = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getCourses);
router.post('/', auth, addCourse);
router.get('/prl', auth, getPRLCourses);
router.get('/pl', auth, getPLCourses);
router.post('/assign', auth, assignCourse);

module.exports = router;