const Feedback = require('../models/Feedback');

// Add PRL feedback
const addPRLFeedback = (req, res) => {
  const { report_id, feedback } = req.body;

  Feedback.addPRLFeedback({ report_id, feedback }, (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Error adding feedback' });
    }
    res.json({ message: 'Feedback added successfully' });
  });
};

module.exports = { addPRLFeedback };