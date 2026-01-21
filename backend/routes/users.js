const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../models/database');
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET || 'your_secret_key_change_in_production';

// Register user
router.post('/register', (req, res) => {
  const { name, email, password, phone, college_id } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required' });
  }

  const hashedPassword = bcrypt.hashSync(password, 10);

  const sql = `
    INSERT INTO users (name, email, password, phone, college_id)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.run(sql, [name, email, hashedPassword, phone, college_id], function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Email already exists or registration failed' });
    }

    const token = jwt.sign({ id: this.lastID, email }, JWT_SECRET, { expiresIn: '7d' });
    res.status(201).json({ 
      message: 'User registered successfully',
      userId: this.lastID,
      token
    });
  });
});

// Login user
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  const sql = 'SELECT * FROM users WHERE email = ?';
  db.get(sql, [email], (err, user) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }

    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    if (!bcrypt.compareSync(password, user.password)) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '7d' });
    res.json({ 
      message: 'Login successful',
      userId: user.id,
      name: user.name,
      email: user.email,
      token
    });
  });
});

// Get user profile
router.get('/:id', (req, res) => {
  const sql = 'SELECT id, name, email, phone, college_id, created_at FROM users WHERE id = ?';
  db.get(sql, [req.params.id], (err, user) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Database error' });
    }

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  });
});

// Update user profile
router.put('/:id', (req, res) => {
  const { name, phone, college_id } = req.body;
  const updates = [];
  const params = [];

  if (name) updates.push('name = ?'), params.push(name);
  if (phone) updates.push('phone = ?'), params.push(phone);
  if (college_id) updates.push('college_id = ?'), params.push(college_id);

  if (updates.length === 0) {
    return res.status(400).json({ error: 'No fields to update' });
  }

  const sql = 'UPDATE users SET ' + updates.join(', ') + ' WHERE id = ?';
  params.push(req.params.id);

  db.run(sql, params, function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to update user' });
    }
    res.json({ message: 'User profile updated successfully' });
  });
});

module.exports = router;
