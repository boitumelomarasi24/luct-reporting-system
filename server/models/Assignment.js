const db = require('../config/db');

class Assignment {
  // Assign course to lecturer
  static create(assignmentData, callback) {
    const { lecturer_id, course_code } = assignmentData;
    
    const query = 'INSERT INTO class_assignments (lecturer_id, course_code, assigned_at) VALUES (?, ?, NOW())';
    db.query(query, [lecturer_id, course_code], callback);
  }

  // Get assignments by lecturer ID
  static findByLecturerId(lecturer_id, callback) {
    const query = `
      SELECT ca.*, c.course_name, c.faculty
      FROM class_assignments ca
      LEFT JOIN courses c ON ca.course_code = c.course_code
      WHERE ca.lecturer_id = ?
    `;
    db.query(query, [lecturer_id], callback);
  }

  // Get assignments by course code
  static findByCourseCode(course_code, callback) {
    const query = `
      SELECT ca.*, u.name as lecturer_name, u.email
      FROM class_assignments ca
      LEFT JOIN users u ON ca.lecturer_id = u.id
      WHERE ca.course_code = ?
    `;
    db.query(query, [course_code], callback);
  }

  // Get all assignments with details
  static findAll(callback) {
    const query = `
      SELECT ca.*, u.name as lecturer_name, c.course_name, c.faculty
      FROM class_assignments ca
      LEFT JOIN users u ON ca.lecturer_id = u.id
      LEFT JOIN courses c ON ca.course_code = c.course_code
      ORDER BY ca.assigned_at DESC
    `;
    db.query(query, callback);
  }

  // Remove assignment
  static delete(lecturer_id, course_code, callback) {
    const query = 'DELETE FROM class_assignments WHERE lecturer_id = ? AND course_code = ?';
    db.query(query, [lecturer_id, course_code], callback);
  }

  // Check if assignment exists
  static exists(lecturer_id, course_code, callback) {
    const query = 'SELECT * FROM class_assignments WHERE lecturer_id = ? AND course_code = ?';
    db.query(query, [lecturer_id, course_code], callback);
  }
}

module.exports = Assignment;