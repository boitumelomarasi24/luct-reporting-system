const db = require('../config/db');

class StudentCourse {
  // Enroll student in course
  static enroll(enrollmentData, callback) {
    const { student_id, course_code } = enrollmentData;
    
    const query = 'INSERT INTO student_courses (student_id, course_code, enrolled_at) VALUES (?, ?, NOW())';
    db.query(query, [student_id, course_code], callback);
  }

  // Get courses by student ID
  static findByStudentId(student_id, callback) {
    const query = `
      SELECT sc.*, c.course_name, c.faculty
      FROM student_courses sc
      LEFT JOIN courses c ON sc.course_code = c.course_code
      WHERE sc.student_id = ?
    `;
    db.query(query, [student_id], callback);
  }

  // Get students by course code
  static findByCourseCode(course_code, callback) {
    const query = `
      SELECT sc.*, u.name as student_name, u.email, u.student_id
      FROM student_courses sc
      LEFT JOIN users u ON sc.student_id = u.id
      WHERE sc.course_code = ?
    `;
    db.query(query, [course_code], callback);
  }

  // Check if enrollment exists
  static exists(student_id, course_code, callback) {
    const query = 'SELECT * FROM student_courses WHERE student_id = ? AND course_code = ?';
    db.query(query, [student_id, course_code], callback);
  }

  // Remove enrollment
  static unenroll(student_id, course_code, callback) {
    const query = 'DELETE FROM student_courses WHERE student_id = ? AND course_code = ?';
    db.query(query, [student_id, course_code], callback);
  }

  // Get enrollment statistics
  static getStatistics(callback) {
    const query = `
      SELECT 
        COUNT(DISTINCT student_id) as total_students,
        COUNT(DISTINCT course_code) as total_courses,
        COUNT(*) as total_enrollments
      FROM student_courses
    `;
    db.query(query, callback);
  }
}

module.exports = StudentCourse;