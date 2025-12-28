/**
 * Keeperlink Backend Server
 * Express + SQLite (sql.js) + JWT + Socket.io
 */

const express = require('express');
const cors = require('cors');
const { Server } = require('socket.io');
const http = require('http');
const path = require('path');

// Database setup (async)
const { initDatabase, dbWrapper } = require('./config/db');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST']
    }
});

// Middleware
app.use(cors());
app.use(express.json());

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../')));

// Make db accessible to routes
app.set('db', dbWrapper);
app.set('io', io);

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Socket.io for real-time updates
io.on('connection', (socket) => {
    console.log('Client connected:', socket.id);

    socket.on('join-group', (groupId) => {
        socket.join(`group-${groupId}`);
    });

    socket.on('leave-group', (groupId) => {
        socket.leave(`group-${groupId}`);
    });

    socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 3000;

// Start server after db init
async function start() {
    await initDatabase();

    // Routes (loaded after db init)
    app.use('/api/auth', require('./routes/auth'));
    app.use('/api/links', require('./routes/links'));
    app.use('/api/categories', require('./routes/categories'));
    app.use('/api/groups', require('./routes/groups'));
    app.use('/api/preview', require('./routes/preview'));
    app.use('/api/analyze', require('./routes/analyze'));
    app.use('/api/chat', require('./routes/chat'));

    server.listen(PORT, () => {
        console.log(`🚀 Keeperlink Backend running on http://localhost:${PORT}`);
        console.log(`📂 Serving frontend from ${path.join(__dirname, '../')}`);
    });
}

start().catch(console.error);

module.exports = { app, io };
