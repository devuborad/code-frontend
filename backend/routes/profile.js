const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const authenticateToken = require('../middleware/auth');
const pool = require('../config/database');

// Get user profile
router.get('/', authenticateToken, async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, prn, mobile, email, created_at FROM users WHERE id = ?',
      [req.user.userId]
    );

    if (users.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({ user: users[0] });
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

// Update user profile
router.put('/', authenticateToken, [
  body('mobile').optional().isMobilePhone().withMessage('Valid mobile number is required'),
  body('email').optional().isEmail().withMessage('Valid email is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { mobile, email } = req.body;
    const updates = {};
    const values = [];

    if (mobile) {
      // Check if mobile is already taken by another user
      const [existing] = await pool.execute(
        'SELECT id FROM users WHERE mobile = ? AND id != ?',
        [mobile, req.user.userId]
      );
      if (existing.length > 0) {
        return res.status(400).json({ error: 'Mobile number already in use' });
      }
      updates.mobile = mobile;
      values.push(mobile);
    }

    if (email) {
      // Check if email is already taken by another user
      const [existing] = await pool.execute(
        'SELECT id FROM users WHERE email = ? AND id != ?',
        [email, req.user.userId]
      );
      if (existing.length > 0) {
        return res.status(400).json({ error: 'Email already in use' });
      }
      updates.email = email;
      values.push(email);
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }

    const setClause = Object.keys(updates).map(key => `${key} = ?`).join(', ');
    values.push(req.user.userId);

    await pool.execute(
      `UPDATE users SET ${setClause} WHERE id = ?`,
      values
    );

    // Fetch updated user
    const [users] = await pool.execute(
      'SELECT id, prn, mobile, email, created_at FROM users WHERE id = ?',
      [req.user.userId]
    );

    res.json({
      message: 'Profile updated successfully',
      user: users[0]
    });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

