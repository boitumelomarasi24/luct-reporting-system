const db = require('../config/db');

class Report {
  // Create new report
  static create(reportData, callback) {
    const {
      faculty_name, class_id, week_no, lecture_date, course_name, course_code,
      lecturer_name, students_present, total_registered, venue, scheduled_time,
      topic_taught, learning_outcomes, recommendations
    } = reportData;
    
    const query = `
      INSERT INTO reports (
        faculty_name, class_id, week_no, lecture_date, course_name, course_code,
        lecturer_name, students_present, total_registered, venue, scheduled_time,
        topic_taught, learning_outcomes, recommendations, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NOW())
    `;
    
    db.query(query, [
      faculty_name, class_id, week_no, lecture_date, course_name, course_code,
      lecturer_name, students_present, total_registered, venue, scheduled_time,
      topic_taught, learning_outcomes, recommendations
    ], callback);
  }

  // Get all reports with search
  static findAll(search = '', callback) {
    let query = `
      SELECT r.*, c.course_name, u.name as lecturer_name 
      FROM reports r 
      LEFT JOIN courses c ON r.course_code = c.course_code 
      LEFT JOIN users u ON r.lecturer_name = u.name 
      WHERE 1=1
    `;
    const params = [];

    if (search) {
      query += ` AND (r.course_name LIKE ? OR r.course_code LIKE ? OR r.topic_taught LIKE ? OR r.lecturer_name LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY r.lecture_date DESC';
    
    db.query(query, params, callback);
  }

  // Get reports by lecturer name
  static findByLecturer(lecturer_name, search = '', callback) {
    let query = `
      SELECT r.*, c.course_name 
      FROM reports r 
      LEFT JOIN courses c ON r.course_code = c.course_code 
      WHERE r.lecturer_name = ?
    `;
    const params = [lecturer_name];

    if (search) {
      query += ` AND (r.course_name LIKE ? OR r.course_code LIKE ? OR r.topic_taught LIKE ?)`;
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }

    query += ' ORDER BY r.lecture_date DESC';
    
    db.query(query, params, callback);
  }

  // Get report by ID
  static findById(report_id, callback) {
    const query = `
      SELECT r.*, c.course_name, u.name as lecturer_name 
      FROM reports r 
      LEFT JOIN courses c ON r.course_code = c.course_code 
      LEFT JOIN users u ON r.lecturer_name = u.name 
      WHERE r.report_id = ?
    `;
    db.query(query, [report_id], callback);
  }

  // Get reports by course code
  static findByCourseCode(course_code, callback) {
    const query = `
      SELECT r.*, c.course_name, u.name as lecturer_name 
      FROM reports r 
      LEFT JOIN courses c ON r.course_code = c.course_code 
      LEFT JOIN users u ON r.lecturer_name = u.name 
      WHERE r.course_code = ?
      ORDER BY r.lecture_date DESC
    `;
    db.query(query, [course_code], callback);
  }

  // Add PRL feedback to report
  static addFeedback(report_id, feedback, callback) {
    const query = 'UPDATE reports SET feedback = ? WHERE report_id = ?';
    db.query(query, [feedback, report_id], callback);
  }

  // Update report
  static update(report_id, reportData, callback) {
    const {
      week_no, lecture_date, students_present, venue, scheduled_time,
      topic_taught, learning_outcomes, recommendations
    } = reportData;
    
    const query = `
      UPDATE reports SET 
        week_no = ?, lecture_date = ?, students_present = ?, venue = ?, 
        scheduled_time = ?, topic_taught = ?, learning_outcomes = ?, recommendations = ?
      WHERE report_id = ?
    `;
    
    db.query(query, [
      week_no, lecture_date, students_present, venue, scheduled_time,
      topic_taught, learning_outcomes, recommendations, report_id
    ], callback);
  }

  // Delete report
  static delete(report_id, callback) {
    const query = 'DELETE FROM reports WHERE report_id = ?';
    db.query(query, [report_id], callback);
  }

  // Get reports statistics
  static getStatistics(callback) {
    const query = `
      SELECT 
        COUNT(*) as total_reports,
        AVG(students_present / total_registered * 100) as avg_attendance_rate,
        COUNT(DISTINCT course_code) as unique_courses,
        COUNT(DISTINCT lecturer_name) as unique_lecturers
      FROM reports
    `;
    db.query(query, callback);
  }
}

module.exports = Report;