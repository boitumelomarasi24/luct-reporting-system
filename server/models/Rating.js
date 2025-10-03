const db = require('../config/db');

class Rating {
  // Create new rating
  static create(ratingData, callback) {
    const { report_id, student_id, rating, comment } = ratingData;
    
    const query = 'INSERT INTO ratings (report_id, student_id, rating, comment, created_at) VALUES (?, ?, ?, ?, NOW())';
    db.query(query, [report_id, student_id, rating, comment], callback);
  }

  // Check if student already rated a report
  static exists(report_id, student_id, callback) {
    const query = 'SELECT * FROM ratings WHERE report_id = ? AND student_id = ?';
    db.query(query, [report_id, student_id], callback);
  }

  // Get ratings by student ID
  static findByStudentId(student_id, callback) {
    const query = `
      SELECT r.*, rep.course_name, rep.lecture_date, rep.lecturer_name
      FROM ratings r
      LEFT JOIN reports rep ON r.report_id = rep.report_id
      WHERE r.student_id = ?
      ORDER BY r.created_at DESC
    `;
    db.query(query, [student_id], callback);
  }

  // Get ratings by lecturer name
  static findByLecturerName(lecturer_name, callback) {
    const query = `
      SELECT rt.*, rep.course_name, rep.lecture_date, u.name as student_name
      FROM ratings rt
      LEFT JOIN reports rep ON rt.report_id = rep.report_id
      LEFT JOIN users u ON rt.student_id = u.id
      WHERE rep.lecturer_name = ?
      ORDER BY rt.created_at DESC
    `;
    db.query(query, [lecturer_name], callback);
  }

  // Get all ratings with report and user info
  static findAll(callback) {
    const query = `
      SELECT rt.*, rep.course_name, rep.lecture_date, rep.lecturer_name, u.name as student_name
      FROM ratings rt
      LEFT JOIN reports rep ON rt.report_id = rep.report_id
      LEFT JOIN users u ON rt.student_id = u.id
      ORDER BY rt.created_at DESC
    `;
    db.query(query, callback);
  }

  // Get average rating for a report
  static getAverageRating(report_id, callback) {
    const query = 'SELECT AVG(rating) as average_rating FROM ratings WHERE report_id = ?';
    db.query(query, [report_id], callback);
  }

  // Get ratings by course code
  static findByCourseCode(course_code, callback) {
    const query = `
      SELECT rt.*, rep.course_name, rep.lecture_date, rep.lecturer_name, u.name as student_name
      FROM ratings rt
      LEFT JOIN reports rep ON rt.report_id = rep.report_id
      LEFT JOIN users u ON rt.student_id = u.id
      WHERE rep.course_code = ?
      ORDER BY rt.created_at DESC
    `;
    db.query(query, [course_code], callback);
  }

  // Update rating
  static update(rating_id, ratingData, callback) {
    const { rating, comment } = ratingData;
    const query = 'UPDATE ratings SET rating = ?, comment = ? WHERE rating_id = ?';
    db.query(query, [rating, comment, rating_id], callback);
  }

  // Delete rating
  static delete(rating_id, callback) {
    const query = 'DELETE FROM ratings WHERE rating_id = ?';
    db.query(query, [rating_id], callback);
  }
}

module.exports = Rating;