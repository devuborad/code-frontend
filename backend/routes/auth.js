const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const pool = require('../config/database');
const { verifyOTP } = require('../utils/otpStorage');

// Signup Route (with OTP verification)
router.post('/signup', [
  body('prn').notEmpty().withMessage('PRN is required'),
  body('mobile').notEmpty().isMobilePhone().withMessage('Valid mobile number is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  body('confirmPassword').custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error('Passwords do not match');
    }
    return true;
  }),
  body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP is required and must be 6 digits')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Extract fields and normalize email to lowercase
    const { prn, mobile, password, otp, email } = req.body;
    const normalizedEmail = email.toLowerCase().trim();

    // Verify OTP first (this will delete it after successful verification)
    const otpVerification = verifyOTP(normalizedEmail, otp, true);
    if (!otpVerification.valid) {
      return res.status(400).json({ 
        error: otpVerification.error,
        attemptsLeft: otpVerification.attemptsLeft 
      });
    }

    // Check for duplicate PRN, mobile, or email (double check)
    const [existingUsers] = await pool.execute(
      'SELECT * FROM users WHERE prn = ? OR mobile = ? OR email = ?',
      [prn, mobile, normalizedEmail]
    );

    if (existingUsers.length > 0) {
      const duplicate = existingUsers[0];
      if (duplicate.prn === prn) {
        return res.status(400).json({ error: 'PRN already registered' });
      }
      if (duplicate.mobile === mobile) {
        return res.status(400).json({ error: 'Mobile number already registered' });
      }
      if (duplicate.email === normalizedEmail) {
        return res.status(400).json({ error: 'Email already registered' });
      }
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user (use normalized email)
    const [result] = await pool.execute(
      'INSERT INTO users (prn, mobile, email, password) VALUES (?, ?, ?, ?)',
      [prn, mobile, normalizedEmail, hashedPassword]
    );

    // Generate JWT token
    const token = jwt.sign(
      { userId: result.insertId, prn, email: normalizedEmail },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: result.insertId,
        prn,
        email: normalizedEmail,
        mobile
      }
    });
  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ error: 'Server error during signup' });
  }
});

// Login Route
router.post('/login', [
  body('identifier').notEmpty().withMessage('PRN, Mobile, or Email is required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { identifier, password } = req.body;

    // Find user by PRN, mobile, or email
    const [users] = await pool.execute(
      'SELECT * FROM users WHERE prn = ? OR mobile = ? OR email = ?',
      [identifier, identifier, identifier]
    );

    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = users[0];

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, prn: user.prn, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        prn: user.prn,
        email: user.email,
        mobile: user.mobile
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Server error during login' });
  }
});

module.exports = router;

