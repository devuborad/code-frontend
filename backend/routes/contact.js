const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const pool = require('../config/database');

// Contact form submission
router.post('/', [
  body('name').notEmpty().trim().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('subject').notEmpty().trim().withMessage('Subject is required'),
  body('details').notEmpty().trim().withMessage('Details are required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, email, subject, details } = req.body;

    const [result] = await pool.execute(
      'INSERT INTO contacts (name, email, subject, details) VALUES (?, ?, ?, ?)',
      [name, email, subject, details]
    );

    res.status(201).json({
      message: 'Contact form submitted successfully',
      contactId: result.insertId
    });
  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;

