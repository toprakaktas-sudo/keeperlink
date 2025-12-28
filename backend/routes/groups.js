/**
 * Groups Routes
 */

const express = require('express');
const router = express.Router();
const { dbWrapper: db } = require('../config/db');
const { authenticateToken } = require('../middleware/auth');
const crypto = require('crypto');

router.use(authenticateToken);

function generateInviteCode() {
    return crypto.randomBytes(3).toString('hex').toUpperCase();
}

// Get my groups
router.get('/', (req, res) => {
    const groups = db.prepare(`
        SELECT g.*, 
               (SELECT COUNT(*) FROM group_members WHERE group_id = g.id) as member_count,
               (SELECT COUNT(*) FROM shared_links WHERE group_id = g.id) as link_count
        FROM groups g
        JOIN group_members gm ON g.id = gm.group_id
        WHERE gm.user_id = ?
    `).all(req.user.id);
    res.json(groups);
});

// Get group details
router.get('/:id', (req, res) => {
    const membership = db.prepare('SELECT * FROM group_members WHERE group_id = ? AND user_id = ?').get(req.params.id, req.user.id);
    if (!membership) return res.status(403).json({ error: 'Not a member' });

    const group = db.prepare('SELECT * FROM groups WHERE id = ?').get(req.params.id);
    const members = db.prepare(`
        SELECT u.id, u.name, u.email FROM users u
        JOIN group_members gm ON u.id = gm.user_id
        WHERE gm.group_id = ?
    `).all(req.params.id);
    const links = db.prepare(`
        SELECT sl.*, l.url, l.title, l.category, u.name as shared_by_name
        FROM shared_links sl
        JOIN links l ON sl.link_id = l.id
        JOIN users u ON sl.shared_by = u.id
        WHERE sl.group_id = ?
    `).all(req.params.id);

    res.json({ ...group, members, links });
});

// Create group
router.post('/', (req, res) => {
    const { name } = req.body;
    if (!name) return res.status(400).json({ error: 'Group name required' });

    const inviteCode = generateInviteCode();
    const result = db.prepare('INSERT INTO groups (name, invite_code, owner_id) VALUES (?, ?, ?)').run(name, inviteCode, req.user.id);
    db.prepare('INSERT INTO group_members (group_id, user_id) VALUES (?, ?)').run(result.lastInsertRowid, req.user.id);

    const group = db.prepare('SELECT * FROM groups WHERE id = ?').get(result.lastInsertRowid);
    res.status(201).json(group);
});

// Join group
router.post('/join', (req, res) => {
    const { inviteCode } = req.body;
    if (!inviteCode) return res.status(400).json({ error: 'Invite code required' });

    const group = db.prepare('SELECT * FROM groups WHERE invite_code = ?').get(inviteCode.toUpperCase());
    if (!group) return res.status(404).json({ error: 'Invalid invite code' });

    const existing = db.prepare('SELECT * FROM group_members WHERE group_id = ? AND user_id = ?').get(group.id, req.user.id);
    if (existing) return res.status(409).json({ error: 'Already a member' });

    db.prepare('INSERT INTO group_members (group_id, user_id) VALUES (?, ?)').run(group.id, req.user.id);

    const io = req.app.get('io');
    io.to(`group-${group.id}`).emit('member-joined', { groupId: group.id, userId: req.user.id });

    res.json({ message: 'Joined group', group });
});

// Share link
router.post('/:id/share', (req, res) => {
    const { linkId } = req.body;
    const groupId = req.params.id;

    const membership = db.prepare('SELECT * FROM group_members WHERE group_id = ? AND user_id = ?').get(groupId, req.user.id);
    if (!membership) return res.status(403).json({ error: 'Not a member' });

    const link = db.prepare('SELECT * FROM links WHERE id = ? AND user_id = ?').get(linkId, req.user.id);
    if (!link) return res.status(404).json({ error: 'Link not found' });

    const existing = db.prepare('SELECT * FROM shared_links WHERE group_id = ? AND link_id = ?').get(groupId, linkId);
    if (existing) return res.status(409).json({ error: 'Link already shared' });

    db.prepare('INSERT INTO shared_links (group_id, link_id, shared_by) VALUES (?, ?, ?)').run(groupId, linkId, req.user.id);

    const io = req.app.get('io');
    io.to(`group-${groupId}`).emit('link-shared', { groupId, link, sharedBy: req.user.id });

    res.json({ message: 'Link shared' });
});

// Leave group
router.delete('/:id/leave', (req, res) => {
    const group = db.prepare('SELECT * FROM groups WHERE id = ?').get(req.params.id);
    if (!group) return res.status(404).json({ error: 'Group not found' });
    if (group.owner_id === req.user.id) return res.status(403).json({ error: 'Owner cannot leave' });

    db.prepare('DELETE FROM group_members WHERE group_id = ? AND user_id = ?').run(req.params.id, req.user.id);
    res.json({ message: 'Left group' });
});

// Delete group (cascade delete related data)
router.delete('/:id', (req, res) => {
    const group = db.prepare('SELECT * FROM groups WHERE id = ? AND owner_id = ?').get(req.params.id, req.user.id);
    if (!group) return res.status(404).json({ error: 'Group not found or not owner' });

    // Delete related data first (orphan cleanup)
    db.prepare('DELETE FROM shared_links WHERE group_id = ?').run(req.params.id);
    db.prepare('DELETE FROM group_members WHERE group_id = ?').run(req.params.id);
    db.prepare('DELETE FROM groups WHERE id = ?').run(req.params.id);

    res.json({ message: 'Group deleted' });
});

module.exports = router;
