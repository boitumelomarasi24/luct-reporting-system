const db = require('../config/db');

class Course {
  // Create new course
  static create(courseData, callback) {
    const { course_code, course_name, faculty } = courseData;
    
    const query = 'INSERT INTO courses (course_code, course_name, faculty, created_at) VALUES (?, ?, ?, NOW())';
    db.query(query, [course_code, course_name, faculty], callback);
  }

  // Get all courses
  static findAll(callback) {
    const query = 'SELECT * FROM courses ORDER BY course_name';
    db.query(query, callback);
  }

  // Get course by code
  static findByCode(course_code, callback) {
    const query = 'SELECT * FROM courses WHERE course_code = ?';
    db.query(query, [course_code], callback);
  }

  // Get courses with lecturer info
  static getCoursesWithLecturers(callback) {
    const query = `
      SELECT c.*, u.name as lecturer_name, 
             COUNT(DISTINCT r.report_id) as reports_count
      FROM courses c
      LEFT JOIN class_assignments ca ON c.course_code = ca.course_code
      LEFT JOIN users u ON ca.lecturer_id = u.id
      LEFT JOIN reports r ON c.course_code = r.course_code
      GROUP BY c.course_code
    `;
    db.query(query, callback);
  }

  // Get PRL courses (with monitoring data)
  static getPRLCourses(callback) {
    const query = `
      SELECT c.*, u.name as lecturer_name,
             COUNT(DISTINCT r.report_id) as reports_count,
             AVG(r.students_present / r.total_registered * 100) as avg_attendance,
             COUNT(DISTINCT CASE WHEN r.feedback IS NOT NULL THEN r.report_id END) as feedback_count
      FROM courses c
      LEFT JOIN class_assignments ca ON c.course_code = ca.course_code
      LEFT JOIN users u ON ca.lecturer_id = u.id
      LEFT JOIN reports r ON c.course_code = r.course_code
      GROUP BY c.course_code, u.name
    `;
    db.query(query, callback);
  }

  // Update course
  static update(course_code, courseData, callback) {
    const { course_name, faculty } = courseData;
    const query = 'UPDATE courses SET course_name = ?, faculty = ? WHERE course_code = ?';
    db.query(query, [course_name, faculty, course_code], callback);
  }

  // Delete course
  static delete(course_code, callback) {
    const query = 'DELETE FROM courses WHERE course_code = ?';
    db.query(query, [course_code], callback);
  }
}

module.exports = Course;