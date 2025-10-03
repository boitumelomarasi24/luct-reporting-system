const Report = require('../models/Report');

// Get all reports (with search)
const getReports = (req, res) => {
  const { search } = req.query;
  
  Report.findAll(search, (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(results);
  });
};

// Get lecturer reports
const getLecturerReports = (req, res) => {
  const { search } = req.query;
  const lecturerName = req.user.name;
  
  Report.findByLecturer(lecturerName, search, (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(results);
  });
};

// Submit report
const submitReport = (req, res) => {
  const reportData = req.body;

  Report.create(reportData, (err, result) => {
    if (err) {
      return res.status(500).json({ message: 'Error submitting report' });
    }
    res.json({ message: 'Report submitted successfully', reportId: result.insertId });
  });
};

// Export reports to Excel
const exportReports = (req, res) => {
  const { search } = req.query;
  
  Report.findAll(search, (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }

    // Simple CSV export
    const csv = convertToCSV(results);
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=reports.csv');
    res.send(csv);
  });
};

const convertToCSV = (data) => {
  if (data.length === 0) return '';
  
  const headers = Object.keys(data[0]);
  const csvRows = [headers.join(',')];
  
  for (const row of data) {
    const values = headers.map(header => {
      const escaped = ('' + row[header]).replace(/"/g, '\\"');
      return `"${escaped}"`;
    });
    csvRows.push(values.join(','));
  }
  
  return csvRows.join('\n');
};

module.exports = { getReports, getLecturerReports, submitReport, exportReports };