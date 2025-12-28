/**
 * Links Routes
 * CRUD operations for user links
 */

const express = require('express');
const router = express.Router();
const { dbWrapper: db } = require('../config/db');
const { authenticateToken } = require('../middleware/auth');

router.use(authenticateToken);

// Get all links
router.get('/', (req, res) => {
    const links = db.prepare('SELECT * FROM links WHERE user_id = ? ORDER BY created_at DESC').all(req.user.id);
    res.json(links);
});

// Search links
router.get('/search', (req, res) => {
    const { q } = req.query;
    if (!q) return res.status(400).json({ error: 'Search query required' });

    const searchTerm = `%${q}%`;
    const links = db.prepare(`
        SELECT * FROM links 
        WHERE user_id = ? AND (title LIKE ? OR url LIKE ? OR category LIKE ?)
        ORDER BY created_at DESC
    `).all(req.user.id, searchTerm, searchTerm, searchTerm);

    res.json(links);
});

// Get single link
router.get('/:id', (req, res) => {
    const link = db.prepare('SELECT * FROM links WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
    if (!link) return res.status(404).json({ error: 'Link not found' });
    res.json(link);
});

// Create link
router.post('/', (req, res) => {
    const { url, title, category, reminder, folderId } = req.body;
    if (!url) return res.status(400).json({ error: 'URL required' });

    // Handle reminder JSON
    const reminderVal = reminder ? JSON.stringify(reminder) : null;
    const folderVal = folderId || 0;

    const result = db.prepare(
        'INSERT INTO links (user_id, url, title, category, reminder, folder_id) VALUES (?, ?, ?, ?, ?, ?)'
    ).run(req.user.id, url, title || url, category || 'General', reminderVal, folderVal);

    const newLink = db.prepare('SELECT * FROM links WHERE id = ?').get(result.lastInsertRowid);
    // Parse reminder before sending back
    if (newLink.reminder) {
        try { newLink.reminder = JSON.parse(newLink.reminder); } catch (e) { }
    }
    res.status(201).json(newLink);
});

// Update link
router.put('/:id', (req, res) => {
    const { url, title, category, reminder, folderId } = req.body;
    const existing = db.prepare('SELECT * FROM links WHERE id = ? AND user_id = ?').get(req.params.id, req.user.id);
    if (!existing) return res.status(404).json({ error: 'Link not found' });

    // Handle reminder JSON
    let reminderVal = existing.reminder;
    if (reminder !== undefined) {
        reminderVal = reminder ? JSON.stringify(reminder) : null;
    }

    const folderVal = folderId !== undefined ? (folderId || 0) : (existing.folder_id || 0);

    db.prepare(
        'UPDATE links SET url = ?, title = ?, category = ?, reminder = ?, folder_id = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?'
    ).run(url || existing.url, title || existing.title, category || existing.category, reminderVal, folderVal, req.params.id);

    const updated = db.prepare('SELECT * FROM links WHERE id = ?').get(req.params.id);
    if (updated.reminder) {
        try { updated.reminder = JSON.parse(updated.reminder); } catch (e) { }
    }
    res.json(updated);
});

// Delete link
router.delete('/:id', (req, res) => {
    const result = db.prepare('DELETE FROM links WHERE id = ? AND user_id = ?').run(req.params.id, req.user.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Link not found' });
    res.json({ message: 'Link deleted' });
});

// Bulk import
router.post('/import', (req, res) => {
    const { links } = req.body;
    if (!Array.isArray(links)) return res.status(400).json({ error: 'Links array required' });

    const insert = db.prepare('INSERT INTO links (user_id, url, title, category, reminder) VALUES (?, ?, ?, ?, ?)');

    const userId = req.user.id;
    let count = 0;

    const transaction = db.transaction((items) => {
        items.forEach(link => {
            // Simple check to avoid duplicates by URL in same batch import?
            // For now just insert as requested
            const reminderVal = link.reminder ? JSON.stringify(link.reminder) : null;
            insert.run(userId, link.url, link.title || link.url, link.category || 'Imported', reminderVal);
            count++;
        });
    });

    try {
        transaction(links);
        res.json({ message: `${count} links imported` });
    } catch (err) {
        res.status(500).json({ error: 'Import failed: ' + err.message });
    }
});

// Sync links (Merge local with cloud)
router.post('/sync', (req, res) => {
    const { localLinks } = req.body; // Array of links from client
    const userId = req.user.id;

    if (!Array.isArray(localLinks)) return res.status(400).json({ error: 'Invalid data' });

    // Get all existing server links for user
    const serverLinks = db.prepare('SELECT * FROM links WHERE user_id = ?').all(userId);
    const serverMap = new Map(serverLinks.map(l => [l.url, l])); // Map by URL

    const insert = db.prepare('INSERT INTO links (user_id, url, title, category, reminder, created_at) VALUES (?, ?, ?, ?, ?, ?)');
    const update = db.prepare('UPDATE links SET title = ?, category = ?, reminder = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');

    const transaction = db.transaction((items) => {
        items.forEach(local => {
            const existing = serverMap.get(local.url);
            const reminderVal = local.reminder ? JSON.stringify(local.reminder) : null;

            if (existing) {
                // Determine which is newer? For MVP, we assume Sync pushes local changes to server if they differ
                // OR we can rely on `updated_at` if client sends it.
                // Let's implement: Client overwrites server if local has changes (simple merge)
                // Actually, let's keep it simple: If URL matches, we update the server entry with local data
                // BUT only if local data looks "valid"
                update.run(local.title || existing.title, local.category || existing.category, reminderVal, existing.id);
            } else {
                // New link from local
                insert.run(userId, local.url, local.title, local.category, reminderVal, local.created_at || new Date().toISOString());
            }
        });
    });

    try {
        transaction(localLinks);

        // Return latest state of all links
        const finalLinks = db.prepare('SELECT * FROM links WHERE user_id = ? ORDER BY created_at DESC').all(userId);

        // Parse reminders
        finalLinks.forEach(l => {
            if (l.reminder) try { l.reminder = JSON.parse(l.reminder); } catch (e) { }
        });

        res.json(finalLinks);
    } catch (err) {
        console.error('Sync failed:', err);
        res.status(500).json({ error: 'Sync failed' });
    }
});

module.exports = router;
