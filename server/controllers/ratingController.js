const Rating = require('../models/Rating');

// Submit rating
const submitRating = (req, res) => {
  const { report_id, rating, comment } = req.body;
  const studentId = req.user.id;

  // Check if already rated
  Rating.exists(report_id, studentId, (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }

    if (results.length > 0) {
      return res.status(400).json({ message: 'You have already rated this lecture' });
    }

    // Insert rating
    Rating.create({ report_id, student_id: studentId, rating, comment }, (err, result) => {
      if (err) {
        return res.status(500).json({ message: 'Error submitting rating' });
      }
      res.json({ message: 'Rating submitted successfully' });
    });
  });
};

// Get student ratings
const getStudentRatings = (req, res) => {
  const studentId = req.user.id;
  
  Rating.findByStudentId(studentId, (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(results);
  });
};

// Get lecturer ratings
const getLecturerRatings = (req, res) => {
  const lecturerName = req.user.name;
  
  Rating.findByLecturerName(lecturerName, (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(results);
  });
};

// Get all ratings
const getAllRatings = (req, res) => {
  Rating.findAll((err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(results);
  });
};

module.exports = { submitRating, getStudentRatings, getLecturerRatings, getAllRatings };