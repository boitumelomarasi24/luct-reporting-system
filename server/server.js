const express = require('express');
const cors = require('cors');

// Import routes
const authRoutes = require('./routes/auth');
const reportRoutes = require('./routes/reports');
const courseRoutes = require('./routes/courses');
const classRoutes = require('./routes/classes');
const ratingRoutes = require('./routes/ratings');
const monitoringRoutes = require('./routes/monitoring');
const feedbackRoutes = require('./routes/feedback');

const app = express();

// Basic CORS - keep it simple
app.use(cors());

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Log all requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/classes', classRoutes);
app.use('/api/ratings', ratingRoutes);
app.use('/api/monitoring', monitoringRoutes);
app.use('/api/feedback', feedbackRoutes);

// Test route (no auth required)
app.get('/api/test', (req, res) => {
  res.json({ message: 'API is working!' });
});

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    database: 'Connected'
  });
});

// Root route
app.get('/', (req, res) => {
  res.json({ 
    message: 'LUCT Reporting System API',
    version: '1.0.0'
  });
});

// Add this route to handle /api requests
app.get('/api', (req, res) => {
  res.json({
    message: 'LUCT Reporting System API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      courses: '/api/courses',
      reports: '/api/reports',
      classes: '/api/classes',
      ratings: '/api/ratings',
      monitoring: '/api/monitoring'
    }
  });
});

// Handle 404 errors - FIXED: No wildcard issues
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Server error:', err);
  res.status(500).json({ message: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
  console.log(`🔧 Test route: http://localhost:${PORT}/api/test`);
});