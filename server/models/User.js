const db = require('../config/db');

class User {
  // Create new user
  static create(userData, callback) {
    const { name, email, password, role, student_id, employee_id, program } = userData;
    
    const query = `
      INSERT INTO users (name, email, password, role, student_id, employee_id, program, created_at) 
      VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
    `;
    
    db.query(query, [name, email, password, role, student_id, employee_id, program], callback);
  }

  // Find user by email
  static findByEmail(email, callback) {
    const query = 'SELECT * FROM users WHERE email = ?';
    db.query(query, [email], callback);
  }

  // Find user by ID
  static findById(id, callback) {
    const query = 'SELECT id, name, email, role, student_id, employee_id, program FROM users WHERE id = ?';
    db.query(query, [id], callback);
  }

  // Get all lecturers
  static getLecturers(callback) {
    const query = `
      SELECT u.id, u.name, u.email, u.employee_id,
             GROUP_CONCAT(DISTINCT ca.course_code) as assigned_courses,
             COUNT(DISTINCT r.report_id) as total_reports
      FROM users u
      LEFT JOIN class_assignments ca ON u.id = ca.lecturer_id
      LEFT JOIN reports r ON u.name = r.lecturer_name
      WHERE u.role = 'lecturer'
      GROUP BY u.id
    `;
    db.query(query, callback);
  }

  // Get all students
  static getStudents(callback) {
    const query = 'SELECT id, name, email, student_id, program FROM users WHERE role = "student"';
    db.query(query, callback);
  }

  // Update user
  static update(id, userData, callback) {
    const { name, email, program } = userData;
    const query = 'UPDATE users SET name = ?, email = ?, program = ? WHERE id = ?';
    db.query(query, [name, email, program, id], callback);
  }

  // Delete user
  static delete(id, callback) {
    const query = 'DELETE FROM users WHERE id = ?';
    db.query(query, [id], callback);
  }
}

module.exports = User;