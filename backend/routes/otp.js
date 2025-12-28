const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const { sendOTPEmail } = require('../utils/emailService');
const { storeOTP, verifyOTP, getOTPInfo } = require('../utils/otpStorage');
const pool = require('../config/database');

// Send OTP Route
router.post('/send', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('prn').notEmpty().withMessage('PRN is required'),
  body('mobile').notEmpty().withMessage('Mobile number is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Extract email from request body first
    const { email, prn, mobile, password } = req.body;
    
    // Normalize email to lowercase
    const normalizedEmail = email.toLowerCase().trim();

    // Check for duplicate PRN, mobile, or email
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
      if (duplicate.email.toLowerCase() === normalizedEmail) {
        return res.status(400).json({ error: 'Email already registered' });
      }
    }

    // Check if OTP was recently sent (prevent spam)
    const otpInfo = getOTPInfo(normalizedEmail);
    if (otpInfo && otpInfo.timeLeft > 8 * 60) { // Less than 2 minutes since last OTP
      return res.status(429).json({ 
        error: 'Please wait before requesting a new OTP',
        timeLeft: otpInfo.timeLeft 
      });
    }

    // Store user data temporarily with OTP (use normalized email)
    const userData = { prn, mobile, email: normalizedEmail, password };
    const otp = storeOTP(normalizedEmail, userData);

    // Send OTP email (use original email for sending, but store with normalized)
    const emailResult = await sendOTPEmail(email, otp);
    
    if (!emailResult.success) {
      return res.status(500).json({ 
        error: 'Failed to send OTP email. Please check your email configuration.' 
      });
    }

    res.json({
      message: 'OTP sent successfully to your email',
      email: email,
      expiresIn: 600 // 10 minutes in seconds
    });
  } catch (error) {
    console.error('Send OTP error:', error);
    res.status(500).json({ error: 'Server error while sending OTP' });
  }
});

// Verify OTP Route (doesn't delete OTP - just checks if valid)
router.post('/verify', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('otp').isLength({ min: 6, max: 6 }).withMessage('OTP must be 6 digits')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, otp } = req.body;

    // Normalize email to lowercase for consistency
    const normalizedEmail = email.toLowerCase().trim();

    // Verify OTP but don't delete it (signup route will delete it)
    const verification = verifyOTP(normalizedEmail, otp, false);

    if (!verification.valid) {
      return res.status(400).json({ 
        error: verification.error,
        attemptsLeft: verification.attemptsLeft
      });
    }

    // OTP is valid, but DON'T delete it yet - signup route will delete it
    // Just return success
    res.json({
      message: 'OTP verified successfully',
      verified: true
    });
  } catch (error) {
    console.error('Verify OTP error:', error);
    res.status(500).json({ error: 'Server error while verifying OTP' });
  }
});

// Resend OTP Route
router.post('/resend', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('prn').notEmpty().withMessage('PRN is required'),
  body('mobile').notEmpty().withMessage('Mobile number is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    // Extract email from request body first
    const { email, prn, mobile, password } = req.body;
    
    // Normalize email to lowercase
    const normalizedEmail = email.toLowerCase().trim();

    // Store new OTP
    const userData = { prn, mobile, email: normalizedEmail, password };
    const otp = storeOTP(normalizedEmail, userData);

    // Send OTP email (use original email for sending)
    const emailResult = await sendOTPEmail(email, otp);
    
    if (!emailResult.success) {
      return res.status(500).json({ 
        error: 'Failed to send OTP email. Please check your email configuration.' 
      });
    }

    res.json({
      message: 'OTP resent successfully to your email',
      email: email,
      expiresIn: 600
    });
  } catch (error) {
    console.error('Resend OTP error:', error);
    res.status(500).json({ error: 'Server error while resending OTP' });
  }
});

module.exports = router;

