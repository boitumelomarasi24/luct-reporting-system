const Course = require('../models/Course');
const Assignment = require('../models/Assignment');

// Get all courses
const getCourses = (req, res) => {
  Course.findAll((err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(results);
  });
};

// Add new course
const addCourse = (req, res) => {
  const { code, name, faculty } = req.body;

  Course.create({ course_code: code, course_name: name, faculty }, (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Error adding course' });
    }
    res.json({ message: 'Course added successfully', courseId: result.insertId });
  });
};

// Get PRL courses
const getPRLCourses = (req, res) => {
  Course.getPRLCourses((err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(results);
  });
};

// Get PL courses
const getPLCourses = (req, res) => {
  Course.getCoursesWithLecturers((err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(results);
  });
};

// Assign course to lecturer
const assignCourse = (req, res) => {
  const { lecturer_id, course_code } = req.body;

  Assignment.create({ lecturer_id, course_code }, (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Error assigning course' });
    }
    res.json({ message: 'Course assigned successfully' });
  });
};

module.exports = { getCourses, addCourse, getPRLCourses, getPLCourses, assignCourse };