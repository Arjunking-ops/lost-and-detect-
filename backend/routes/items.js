const express = require('express');
const multer = require('multer');
const path = require('path');
const db = require('../models/database');
const router = express.Router();

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|gif/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only images allowed.'));
    }
  }
});

// Report a lost item
router.post('/', upload.single('photo'), (req, res) => {
  const { user_id, title, description, category, location, date_lost } = req.body;
  const photo_url = req.file ? `/uploads/${req.file.filename}` : null;

  if (!title || !user_id) {
    return res.status(400).json({ error: 'Title and user_id are required' });
  }

  const sql = `
    INSERT INTO items (user_id, title, description, category, location, status, photo_url, date_lost)
    VALUES (?, ?, ?, ?, ?, 'lost', ?, ?)
  `;

  db.run(sql, [user_id, title, description, category, location, photo_url, date_lost], function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to report item' });
    }
    res.status(201).json({ 
      id: this.lastID, 
      message: 'Item reported successfully',
      photo_url
    });
  });
});

// Get all lost items
router.get('/', (req, res) => {
  const { status, category, search } = req.query;
  let sql = 'SELECT * FROM items WHERE 1=1';
  const params = [];

  if (status) {
    sql += ' AND status = ?';
    params.push(status);
  }

  if (category) {
    sql += ' AND category = ?';
    params.push(category);
  }

  if (search) {
    sql += ' AND (title LIKE ? OR description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  sql += ' ORDER BY created_at DESC';

  db.all(sql, params, (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to fetch items' });
    }
    res.json(rows);
  });
});

// Get item by ID
router.get('/:id', (req, res) => {
  const sql = 'SELECT * FROM items WHERE id = ?';
  db.get(sql, [req.params.id], (err, row) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to fetch item' });
    }
    if (!row) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json(row);
  });
});

// Update item
router.put('/:id', upload.single('photo'), (req, res) => {
  const { title, description, category, location, status } = req.body;
  const photo_url = req.file ? `/uploads/${req.file.filename}` : undefined;

  let sql = 'UPDATE items SET ';
  const updates = [];
  const params = [];

  if (title) updates.push('title = ?'), params.push(title);
  if (description) updates.push('description = ?'), params.push(description);
  if (category) updates.push('category = ?'), params.push(category);
  if (location) updates.push('location = ?'), params.push(location);
  if (status) updates.push('status = ?'), params.push(status);
  if (photo_url) updates.push('photo_url = ?'), params.push(photo_url);

  if (updates.length === 0) {
    return res.status(400).json({ error: 'No fields to update' });
  }

  sql += updates.join(', ') + ' WHERE id = ?';
  params.push(req.params.id);

  db.run(sql, params, function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to update item' });
    }
    res.json({ message: 'Item updated successfully' });
  });
});

// Delete item
router.delete('/:id', (req, res) => {
  const sql = 'DELETE FROM items WHERE id = ?';
  db.run(sql, [req.params.id], function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to delete item' });
    }
    res.json({ message: 'Item deleted successfully' });
  });
});

module.exports = router;
