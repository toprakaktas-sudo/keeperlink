/**
 * Auth Routes
 * Register, Login, Profile
 */

const express = require('express');
const bcrypt = require('bcryptjs');
const router = express.Router();
const { dbWrapper: db } = require('../config/db');
const { authenticateToken, generateToken } = require('../middleware/auth');

// Register
router.post('/register', async (req, res) => {
    try {
        const { email, password, name } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password required' });
        }

        // Check if user exists
        const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
        if (existing) {
            return res.status(409).json({ error: 'Email already registered' });
        }

        // Hash password
        const passwordHash = await bcrypt.hash(password, 10);

        // Insert user
        const result = db.prepare(
            'INSERT INTO users (email, password_hash, name) VALUES (?, ?, ?)'
        ).run(email, passwordHash, name || email.split('@')[0]);

        const user = { id: result.lastInsertRowid, email, name: name || email.split('@')[0] };
        const token = generateToken(user);

        // Add default category
        db.prepare('INSERT INTO categories (user_id, name, type) VALUES (?, ?, ?)').run(user.id, 'General', 'default');

        res.status(201).json({ user, token });
    } catch (err) {
        console.error('Register error:', err);
        res.status(500).json({ error: 'Registration failed' });
    }
});

// Login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Email and password required' });
        }

        const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
        if (!user) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const validPassword = await bcrypt.compare(password, user.password_hash);
        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = generateToken({ id: user.id, email: user.email });
        res.json({
            user: { id: user.id, email: user.email, name: user.name },
            token
        });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Login failed' });
    }
});

// Get profile
router.get('/me', authenticateToken, (req, res) => {
    const user = db.prepare('SELECT id, email, name, created_at FROM users WHERE id = ?').get(req.user.id);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
});

// Update profile
router.put('/me', authenticateToken, (req, res) => {
    const { name } = req.body;
    db.prepare('UPDATE users SET name = ? WHERE id = ?').run(name, req.user.id);
    res.json({ message: 'Profile updated' });
});

module.exports = router;
