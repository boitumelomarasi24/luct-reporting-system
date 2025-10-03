const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../middleware/auth');
const User = require('../models/User');

// Register user
const register = async (req, res) => {
  try {
    const { name, email, password, role, student_id, employee_id, program } = req.body;

    console.log('Registration attempt:', { name, email, role });

    // Check if user already exists
    User.findByEmail(email, (err, results) => {
      if (err) {
        console.error('Database error:', err);
        return res.status(500).json({ message: 'Database error' });
      }

      if (results.length > 0) {
        return res.status(400).json({ message: 'User already exists' });
      }

      // Hash password
      const saltRounds = 10;
      bcrypt.hash(password, saltRounds, (err, hashedPassword) => {
        if (err) {
          console.error('Password hash error:', err);
          return res.status(500).json({ message: 'Error hashing password' });
        }

        // Create user
        User.create({
          name,
          email,
          password: hashedPassword,
          role,
          student_id,
          employee_id,
          program
        }, (err, result) => {
          if (err) {
            console.error('User creation error:', err);
            return res.status(500).json({ message: 'Error creating user' });
          }
          
          console.log('User created successfully:', result.insertId);
          res.status(201).json({ message: 'User registered successfully' });
        });
      });
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
};

// Login user
const login = (req, res) => {
  const { email, password } = req.body;

  console.log('Login attempt:', { email });

  User.findByEmail(email, (err, results) => {
    if (err) {
      console.error('Database error:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    if (results.length === 0) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const user = results[0];

    // Check password
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        console.error('Password compare error:', err);
        return res.status(500).json({ message: 'Error comparing passwords' });
      }

      if (!isMatch) {
        return res.status(400).json({ message: 'Invalid credentials' });
      }

      // Create token
      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        JWT_SECRET,
        { expiresIn: '24h' }
      );

      console.log('Login successful for user:', user.email);
      
      res.json({
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
          student_id: user.student_id,
          employee_id: user.employee_id
        }
      });
    });
  });
};

// Get current user
const getMe = (req, res) => {
  User.findById(req.user.id, (err, results) => {
    if (err) {
      return res.status(500).json({ message: 'Database error' });
    }

    if (results.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(results[0]);
  });
};

module.exports = { register, login, getMe };