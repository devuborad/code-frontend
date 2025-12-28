const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const pool = require('../config/database');
const auth = require('../middleware/auth');

// Apply authentication middleware to all admin routes
router.use(auth);

// ==================== EVENTS ROUTES ====================

// Get all events
router.get('/events', async (req, res) => {
  try {
    const [events] = await pool.execute(
      'SELECT * FROM events ORDER BY date DESC, created_at DESC'
    );
    res.json({ events });
  } catch (error) {
    console.error('Error fetching events:', error);
    res.status(500).json({ error: 'Server error while fetching events' });
  }
});

// Get single event
router.get('/events/:id', async (req, res) => {
  try {
    const [events] = await pool.execute('SELECT * FROM events WHERE id = ?', [req.params.id]);
    if (events.length === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json({ event: events[0] });
  } catch (error) {
    console.error('Error fetching event:', error);
    res.status(500).json({ error: 'Server error while fetching event' });
  }
});

// Create event
router.post('/events', [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('date').isDate().withMessage('Valid date is required'),
  body('time').notEmpty().withMessage('Time is required'),
  body('location').notEmpty().withMessage('Location is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, date, time, location, image_url } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO events (title, description, date, time, location, image_url) VALUES (?, ?, ?, ?, ?, ?)',
      [title, description, date, time, location, image_url || null]
    );

    const [events] = await pool.execute('SELECT * FROM events WHERE id = ?', [result.insertId]);
    res.status(201).json({ event: events[0], message: 'Event created successfully' });
  } catch (error) {
    console.error('Error creating event:', error);
    res.status(500).json({ error: 'Server error while creating event' });
  }
});

// Update event
router.put('/events/:id', [
  body('title').notEmpty().withMessage('Title is required'),
  body('description').notEmpty().withMessage('Description is required'),
  body('date').isDate().withMessage('Valid date is required'),
  body('time').notEmpty().withMessage('Time is required'),
  body('location').notEmpty().withMessage('Location is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, date, time, location, image_url } = req.body;
    const [result] = await pool.execute(
      'UPDATE events SET title = ?, description = ?, date = ?, time = ?, location = ?, image_url = ? WHERE id = ?',
      [title, description, date, time, location, image_url || null, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }

    const [events] = await pool.execute('SELECT * FROM events WHERE id = ?', [req.params.id]);
    res.json({ event: events[0], message: 'Event updated successfully' });
  } catch (error) {
    console.error('Error updating event:', error);
    res.status(500).json({ error: 'Server error while updating event' });
  }
});

// Delete event
router.delete('/events/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM events WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Event not found' });
    }
    res.json({ message: 'Event deleted successfully' });
  } catch (error) {
    console.error('Error deleting event:', error);
    res.status(500).json({ error: 'Server error while deleting event' });
  }
});

// ==================== GALLERY ROUTES ====================

// Get all gallery items
router.get('/gallery', async (req, res) => {
  try {
    const [items] = await pool.execute(
      'SELECT * FROM gallery ORDER BY created_at DESC'
    );
    res.json({ items });
  } catch (error) {
    console.error('Error fetching gallery items:', error);
    res.status(500).json({ error: 'Server error while fetching gallery items' });
  }
});

// Get single gallery item
router.get('/gallery/:id', async (req, res) => {
  try {
    const [items] = await pool.execute('SELECT * FROM gallery WHERE id = ?', [req.params.id]);
    if (items.length === 0) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }
    res.json({ item: items[0] });
  } catch (error) {
    console.error('Error fetching gallery item:', error);
    res.status(500).json({ error: 'Server error while fetching gallery item' });
  }
});

// Create gallery item
router.post('/gallery', [
  body('title').notEmpty().withMessage('Title is required'),
  body('image_url').notEmpty().withMessage('Image URL is required'),
  body('category').isIn(['event', 'workshop', 'hackathon', 'meetup', 'other']).withMessage('Valid category is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, image_url, category } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO gallery (title, description, image_url, category) VALUES (?, ?, ?, ?)',
      [title, description || null, image_url, category]
    );

    const [items] = await pool.execute('SELECT * FROM gallery WHERE id = ?', [result.insertId]);
    res.status(201).json({ item: items[0], message: 'Gallery item created successfully' });
  } catch (error) {
    console.error('Error creating gallery item:', error);
    res.status(500).json({ error: 'Server error while creating gallery item' });
  }
});

// Update gallery item
router.put('/gallery/:id', [
  body('title').notEmpty().withMessage('Title is required'),
  body('image_url').notEmpty().withMessage('Image URL is required'),
  body('category').isIn(['event', 'workshop', 'hackathon', 'meetup', 'other']).withMessage('Valid category is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description, image_url, category } = req.body;
    const [result] = await pool.execute(
      'UPDATE gallery SET title = ?, description = ?, image_url = ?, category = ? WHERE id = ?',
      [title, description || null, image_url, category, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }

    const [items] = await pool.execute('SELECT * FROM gallery WHERE id = ?', [req.params.id]);
    res.json({ item: items[0], message: 'Gallery item updated successfully' });
  } catch (error) {
    console.error('Error updating gallery item:', error);
    res.status(500).json({ error: 'Server error while updating gallery item' });
  }
});

// Delete gallery item
router.delete('/gallery/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM gallery WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Gallery item not found' });
    }
    res.json({ message: 'Gallery item deleted successfully' });
  } catch (error) {
    console.error('Error deleting gallery item:', error);
    res.status(500).json({ error: 'Server error while deleting gallery item' });
  }
});

// ==================== ANNOUNCEMENTS ROUTES ====================

// Get all announcements
router.get('/announcements', async (req, res) => {
  try {
    const [announcements] = await pool.execute(
      'SELECT * FROM announcements ORDER BY created_at DESC'
    );
    res.json({ announcements });
  } catch (error) {
    console.error('Error fetching announcements:', error);
    res.status(500).json({ error: 'Server error while fetching announcements' });
  }
});

// Get single announcement
router.get('/announcements/:id', async (req, res) => {
  try {
    const [announcements] = await pool.execute('SELECT * FROM announcements WHERE id = ?', [req.params.id]);
    if (announcements.length === 0) {
      return res.status(404).json({ error: 'Announcement not found' });
    }
    res.json({ announcement: announcements[0] });
  } catch (error) {
    console.error('Error fetching announcement:', error);
    res.status(500).json({ error: 'Server error while fetching announcement' });
  }
});

// Create announcement
router.post('/announcements', [
  body('title').notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required'),
  body('priority').isIn(['normal', 'medium', 'high']).withMessage('Valid priority is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, content, priority, is_active } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO announcements (title, content, priority, is_active) VALUES (?, ?, ?, ?)',
      [title, content, priority || 'normal', is_active !== undefined ? is_active : true]
    );

    const [announcements] = await pool.execute('SELECT * FROM announcements WHERE id = ?', [result.insertId]);
    res.status(201).json({ announcement: announcements[0], message: 'Announcement created successfully' });
  } catch (error) {
    console.error('Error creating announcement:', error);
    res.status(500).json({ error: 'Server error while creating announcement' });
  }
});

// Update announcement
router.put('/announcements/:id', [
  body('title').notEmpty().withMessage('Title is required'),
  body('content').notEmpty().withMessage('Content is required'),
  body('priority').isIn(['normal', 'medium', 'high']).withMessage('Valid priority is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, content, priority, is_active } = req.body;
    const [result] = await pool.execute(
      'UPDATE announcements SET title = ?, content = ?, priority = ?, is_active = ? WHERE id = ?',
      [title, content, priority || 'normal', is_active !== undefined ? is_active : true, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Announcement not found' });
    }

    const [announcements] = await pool.execute('SELECT * FROM announcements WHERE id = ?', [req.params.id]);
    res.json({ announcement: announcements[0], message: 'Announcement updated successfully' });
  } catch (error) {
    console.error('Error updating announcement:', error);
    res.status(500).json({ error: 'Server error while updating announcement' });
  }
});

// Delete announcement
router.delete('/announcements/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM announcements WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Announcement not found' });
    }
    res.json({ message: 'Announcement deleted successfully' });
  } catch (error) {
    console.error('Error deleting announcement:', error);
    res.status(500).json({ error: 'Server error while deleting announcement' });
  }
});

// ==================== TEAM ROUTES ====================

// Get all team members
router.get('/team', async (req, res) => {
  try {
    const [members] = await pool.execute(
      'SELECT * FROM team ORDER BY created_at DESC'
    );
    res.json({ members });
  } catch (error) {
    console.error('Error fetching team members:', error);
    res.status(500).json({ error: 'Server error while fetching team members' });
  }
});

// Get single team member
router.get('/team/:id', async (req, res) => {
  try {
    const [members] = await pool.execute('SELECT * FROM team WHERE id = ?', [req.params.id]);
    if (members.length === 0) {
      return res.status(404).json({ error: 'Team member not found' });
    }
    res.json({ member: members[0] });
  } catch (error) {
    console.error('Error fetching team member:', error);
    res.status(500).json({ error: 'Server error while fetching team member' });
  }
});

// Create team member
router.post('/team', [
  body('name').notEmpty().withMessage('Name is required'),
  body('role').isIn(['admin', 'member', 'mentor']).withMessage('Valid role is required'),
  body('position').notEmpty().withMessage('Position is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, role, position, bio, image_url, email, linkedin, github } = req.body;
    const [result] = await pool.execute(
      'INSERT INTO team (name, role, position, bio, image_url, email, linkedin, github) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [name, role, position, bio || null, image_url || null, email || null, linkedin || null, github || null]
    );

    const [members] = await pool.execute('SELECT * FROM team WHERE id = ?', [result.insertId]);
    res.status(201).json({ member: members[0], message: 'Team member added successfully' });
  } catch (error) {
    console.error('Error creating team member:', error);
    res.status(500).json({ error: 'Server error while creating team member' });
  }
});

// Update team member
router.put('/team/:id', [
  body('name').notEmpty().withMessage('Name is required'),
  body('role').isIn(['admin', 'member', 'mentor']).withMessage('Valid role is required'),
  body('position').notEmpty().withMessage('Position is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, role, position, bio, image_url, email, linkedin, github } = req.body;
    const [result] = await pool.execute(
      'UPDATE team SET name = ?, role = ?, position = ?, bio = ?, image_url = ?, email = ?, linkedin = ?, github = ? WHERE id = ?',
      [name, role, position, bio || null, image_url || null, email || null, linkedin || null, github || null, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Team member not found' });
    }

    const [members] = await pool.execute('SELECT * FROM team WHERE id = ?', [req.params.id]);
    res.json({ member: members[0], message: 'Team member updated successfully' });
  } catch (error) {
    console.error('Error updating team member:', error);
    res.status(500).json({ error: 'Server error while updating team member' });
  }
});

// Delete team member
router.delete('/team/:id', async (req, res) => {
  try {
    const [result] = await pool.execute('DELETE FROM team WHERE id = ?', [req.params.id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Team member not found' });
    }
    res.json({ message: 'Team member deleted successfully' });
  } catch (error) {
    console.error('Error deleting team member:', error);
    res.status(500).json({ error: 'Server error while deleting team member' });
  }
});

// ==================== USERS MANAGEMENT ROUTES ====================

// Get all users
router.get('/users', async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, prn, mobile, email, role, created_at FROM users ORDER BY created_at DESC'
    );
    res.json({ users });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Server error while fetching users' });
  }
});

// Update user role
router.put('/users/:id/role', [
  body('role').isIn(['user', 'admin']).withMessage('Valid role is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { role } = req.body;
    const [result] = await pool.execute(
      'UPDATE users SET role = ? WHERE id = ?',
      [role, req.params.id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    const [users] = await pool.execute('SELECT id, prn, mobile, email, role, created_at FROM users WHERE id = ?', [req.params.id]);
    res.json({ user: users[0], message: 'User role updated successfully' });
  } catch (error) {
    console.error('Error updating user role:', error);
    res.status(500).json({ error: 'Server error while updating user role' });
  }
});

module.exports = router;

