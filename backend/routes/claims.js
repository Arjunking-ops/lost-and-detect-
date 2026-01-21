const express = require('express');
const db = require('../models/database');
const router = express.Router();

// Submit a claim for an item
router.post('/', (req, res) => {
  const { item_id, claimer_id, description } = req.body;

  if (!item_id || !claimer_id) {
    return res.status(400).json({ error: 'Item ID and claimer ID are required' });
  }

  const sql = `
    INSERT INTO claims (item_id, claimer_id, description, status)
    VALUES (?, ?, ?, 'pending')
  `;

  db.run(sql, [item_id, claimer_id, description], function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to submit claim' });
    }
    res.status(201).json({ 
      id: this.lastID, 
      message: 'Claim submitted successfully'
    });
  });
});

// Get claims for an item
router.get('/item/:item_id', (req, res) => {
  const sql = `
    SELECT c.*, u.name, u.email, u.phone 
    FROM claims c
    JOIN users u ON c.claimer_id = u.id
    WHERE c.item_id = ?
    ORDER BY c.created_at DESC
  `;

  db.all(sql, [req.params.item_id], (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to fetch claims' });
    }
    res.json(rows);
  });
});

// Get claims made by a user
router.get('/user/:user_id', (req, res) => {
  const sql = `
    SELECT c.*, i.title, i.photo_url, u.name as reporter_name
    FROM claims c
    JOIN items i ON c.item_id = i.id
    JOIN users u ON i.user_id = u.id
    WHERE c.claimer_id = ?
    ORDER BY c.created_at DESC
  `;

  db.all(sql, [req.params.user_id], (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to fetch claims' });
    }
    res.json(rows);
  });
});

// Update claim status
router.put('/:id', (req, res) => {
  const { status } = req.body;

  if (!status) {
    return res.status(400).json({ error: 'Status is required' });
  }

  const resolved_at = status === 'approved' || status === 'rejected' ? new Date().toISOString() : null;
  
  let sql = 'UPDATE claims SET status = ?';
  const params = [status];

  if (resolved_at) {
    sql += ', resolved_at = ?';
    params.push(resolved_at);
  }

  sql += ' WHERE id = ?';
  params.push(req.params.id);

  db.run(sql, params, function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to update claim' });
    }

    // Update item status if claim is approved
    if (status === 'approved') {
      db.run('UPDATE items SET status = ? WHERE id = (SELECT item_id FROM claims WHERE id = ?)', 
        ['found', req.params.id], (err) => {
          if (err) console.error(err);
        }
      );
    }

    res.json({ message: 'Claim updated successfully' });
  });
});

// Delete claim
router.delete('/:id', (req, res) => {
  const sql = 'DELETE FROM claims WHERE id = ?';
  db.run(sql, [req.params.id], function(err) {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: 'Failed to delete claim' });
    }
    res.json({ message: 'Claim deleted successfully' });
  });
});

module.exports = router;
