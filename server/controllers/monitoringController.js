// Get student monitoring data
const getStudentMonitoring = (req, res) => {
  const studentId = req.user.id;
  const db = req.db;
  
  const query = `
    SELECT 
      c.course_name,
      c.course_code,
      COUNT(DISTINCT r.report_id) as classes_attended,
      AVG(rt.rating) as average_rating,
      (SELECT COUNT(*) FROM reports WHERE course_code = c.course_code) as total_classes
    FROM student_courses sc
    LEFT JOIN courses c ON sc.course_code = c.course_code
    LEFT JOIN reports r ON c.course_code = r.course_code
    LEFT JOIN ratings rt ON r.report_id = rt.report_id AND rt.student_id = sc.student_id
    WHERE sc.student_id = ?
    GROUP BY c.course_code, c.course_name
  `;
  
  db.query(query, [studentId], (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    
    // Calculate attendance rate
    const monitoringData = results.map(item => ({
      ...item,
      attendance_rate: item.total_classes > 0 ? Math.round((item.classes_attended / item.total_classes) * 100) : 0
    }));
    
    res.json(monitoringData);
  });
};

// Get lecturer monitoring data
const getLecturerMonitoring = (req, res) => {
  const lecturerId = req.user.id;
  const db = req.db;
  
  const query = `
    SELECT 
      c.class_name,
      c.course_code,
      co.course_name,
      COUNT(r.report_id) as reports_count,
      AVG(rt.rating) as average_rating,
      c.total_registered as total_students
    FROM classes c
    LEFT JOIN courses co ON c.course_code = co.course_code
    LEFT JOIN reports r ON c.class_id = r.class_id
    LEFT JOIN ratings rt ON r.report_id = rt.report_id
    WHERE c.lecturer_id = ?
    GROUP BY c.class_id, c.class_name, c.course_code, co.course_name, c.total_registered
  `;
  
  db.query(query, [lecturerId], (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(results);
  });
};

module.exports = { getStudentMonitoring, getLecturerMonitoring };