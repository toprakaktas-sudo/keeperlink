/**
 * Categories Routes
 */

const express = require('express');
const router = express.Router();
const { dbWrapper: db } = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

router.use(authenticateToken);

// Get all categories
router.get('/', (req, res) => {
    const cats = db.prepare('SELECT * FROM categories WHERE user_id = ? ORDER BY type DESC, name ASC').all(req.user.id);
    res.json(cats);
});

// Create category
router.post('/', (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Category name required' });

    try {
        const result = db.prepare('INSERT INTO categories (user_id, name, type) VALUES (?, ?, ?)').run(req.user.id, name, 'custom');
        const newCat = db.prepare('SELECT * FROM categories WHERE id = ?').get(result.lastInsertRowid);
        res.status(201).json(newCat);
    } catch (err) {
        res.status(409).json({ error: 'Category already exists' });
    }
});

// Delete category
router.delete('/:id', (req, res) => {
    const cat = db.prepare('SELECT * FROM categories WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
    if (!cat) return res.status(404).json({ error: 'Category not found' });
    if (cat.type === 'default') return res.status(403).json({ error: 'Cannot delete default category' });

    db.prepare("UPDATE links SET category = 'General' WHERE user_id = ? AND category = ?").run(req.user.id, cat.name);
    db.prepare('DELETE FROM categories WHERE id = ?').run(req.params.id);
    res.json({ message: 'Category deleted' });
});

module.exports = router;
