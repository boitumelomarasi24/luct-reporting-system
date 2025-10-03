const db = require('../config/db');

class Feedback {
  // Add PRL feedback
  static addPRLFeedback(feedbackData, callback) {
    const { report_id, feedback } = feedbackData;
    
    const query = 'UPDATE reports SET feedback = ? WHERE report_id = ?';
    db.query(query, [feedback, report_id], callback);
  }

  // Get feedback by report ID
  static getByReportId(report_id, callback) {
    const query = 'SELECT feedback FROM reports WHERE report_id = ?';
    db.query(query, [report_id], callback);
  }

  // Get all feedback for a lecturer
  static getByLecturerName(lecturer_name, callback) {
    const query = `
      SELECT r.report_id, r.course_name, r.course_code, r.lecture_date, r.feedback
      FROM reports r
      WHERE r.lecturer_name = ? AND r.feedback IS NOT NULL
      ORDER BY r.lecture_date DESC
    `;
    db.query(query, [lecturer_name], callback);
  }

  // Get feedback statistics
  static getStatistics(callback) {
    const query = `
      SELECT 
        COUNT(*) as total_reports,
        COUNT(CASE WHEN feedback IS NOT NULL THEN 1 END) as reports_with_feedback,
        (COUNT(CASE WHEN feedback IS NOT NULL THEN 1 END) / COUNT(*) * 100) as feedback_percentage
      FROM reports
    `;
    db.query(query, callback);
  }
}

module.exports = Feedback;