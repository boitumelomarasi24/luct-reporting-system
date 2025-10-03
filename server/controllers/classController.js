const Class = require('../models/Class');

// Get all classes
const getClasses = (req, res) => {
  Class.findAll((err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(results);
  });
};

// Get lecturer classes
const getLecturerClasses = (req, res) => {
  const lecturerId = req.user.id;
  
  Class.findByLecturerId(lecturerId, (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(results);
  });
};

// Add new class
const addClass = (req, res) => {
  const classData = req.body;

  Class.create(classData, (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Error adding class' });
    }
    res.json({ message: 'Class added successfully', classId: result.insertId });
  });
};

// Get class by ID
const getClassById = (req, res) => {
  const { id } = req.params;
  
  Class.findById(id, (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    
    if (results.length === 0) {
      return res.status(404).json({ message: 'Class not found' });
    }
    
    res.json(results[0]);
  });
};

module.exports = { getClasses, getLecturerClasses, addClass, getClassById };