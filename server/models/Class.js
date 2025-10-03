const db = require('../config/db');

class Class {
  // Create new class
  static create(classData, callback) {
    const { class_name, course_code, lecturer_id, venue, scheduled_time, total_registered } = classData;
    
    const query = `
      INSERT INTO classes (class_name, course_code, lecturer_id, venue, scheduled_time, total_registered, created_at) 
      VALUES (?, ?, ?, ?, ?, ?, NOW())
    `;
    
    db.query(query, [class_name, course_code, lecturer_id, venue, scheduled_time, total_registered], callback);
  }

  // Get all classes with course and lecturer info
  static findAll(callback) {
    const query = `
      SELECT c.*, co.course_name, u.name as lecturer_name 
      FROM classes c 
      LEFT JOIN courses co ON c.course_code = co.course_code 
      LEFT JOIN users u ON c.lecturer_id = u.id
      ORDER BY c.class_name
    `;
    db.query(query, callback);
  }

  // Get classes by lecturer ID
  static findByLecturerId(lecturer_id, callback) {
    const query = `
      SELECT c.*, co.course_name 
      FROM classes c 
      LEFT JOIN courses co ON c.course_code = co.course_code 
      WHERE c.lecturer_id = ?
      ORDER BY c.class_name
    `;
    db.query(query, [lecturer_id], callback);
  }

  // Get class by ID
  static findById(class_id, callback) {
    const query = `
      SELECT c.*, co.course_name, u.name as lecturer_name 
      FROM classes c 
      LEFT JOIN courses co ON c.course_code = co.course_code 
      LEFT JOIN users u ON c.lecturer_id = u.id
      WHERE c.class_id = ?
    `;
    db.query(query, [class_id], callback);
  }

  // Get classes by course code
  static findByCourseCode(course_code, callback) {
    const query = `
      SELECT c.*, co.course_name, u.name as lecturer_name 
      FROM classes c 
      LEFT JOIN courses co ON c.course_code = co.course_code 
      LEFT JOIN users u ON c.lecturer_id = u.id
      WHERE c.course_code = ?
    `;
    db.query(query, [course_code], callback);
  }

  // Update class
  static update(class_id, classData, callback) {
    const { class_name, venue, scheduled_time, total_registered } = classData;
    const query = 'UPDATE classes SET class_name = ?, venue = ?, scheduled_time = ?, total_registered = ? WHERE class_id = ?';
    db.query(query, [class_name, venue, scheduled_time, total_registered, class_id], callback);
  }

  // Delete class
  static delete(class_id, callback) {
    const query = 'DELETE FROM classes WHERE class_id = ?';
    db.query(query, [class_id], callback);
  }
}

module.exports = Class;