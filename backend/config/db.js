/**
 * Database Configuration
 * Using sql.js (pure JavaScript SQLite)
 */

const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../data/keeperlink.db');

// Store db instance globally
let db = null;

// Initialize database
async function initDatabase() {
    const SQL = await initSqlJs();

    // Load existing database or create new
    if (fs.existsSync(dbPath)) {
        const buffer = fs.readFileSync(dbPath);
        db = new SQL.Database(buffer);
    } else {
        db = new SQL.Database();
    }

    // Create tables
    db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            name TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        CREATE TABLE IF NOT EXISTS links (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            url TEXT NOT NULL,
            title TEXT,
            category TEXT DEFAULT 'General',
            reminder INTEGER DEFAULT 0,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS categories (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            name TEXT NOT NULL,
            type TEXT DEFAULT 'custom',
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            UNIQUE(user_id, name)
        );

        CREATE TABLE IF NOT EXISTS groups (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            invite_code TEXT UNIQUE NOT NULL,
            owner_id INTEGER NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS group_members (
            group_id INTEGER NOT NULL,
            user_id INTEGER NOT NULL,
            joined_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (group_id, user_id),
            FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE CASCADE,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS shared_links (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            group_id INTEGER NOT NULL,
            link_id INTEGER NOT NULL,
            shared_by INTEGER NOT NULL,
            shared_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (group_id) REFERENCES groups(id) ON DELETE CASCADE,
            FOREIGN KEY (link_id) REFERENCES links(id) ON DELETE CASCADE,
            FOREIGN KEY (shared_by) REFERENCES users(id) ON DELETE CASCADE
        );

        CREATE TABLE IF NOT EXISTS domain_categories (
            domain TEXT PRIMARY KEY,
            category TEXT NOT NULL,
            sub_category TEXT,
            confidence INTEGER DEFAULT 100,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        );
        CREATE INDEX IF NOT EXISTS idx_domain ON domain_categories(domain);
    `);

    saveDatabase();
    console.log('📦 Database initialized');
    // Migration: Add folder_id if not exists
    try {
        const linkTableInfo = db.exec("PRAGMA table_info(links)");
        if (linkTableInfo.length > 0) {
            const linkCols = linkTableInfo[0].values.map(c => c[1]);
            if (!linkCols.includes('folder_id')) {
                console.log('Migrating: Adding folder_id to links table...');
                db.run("ALTER TABLE links ADD COLUMN folder_id TEXT");
                saveDatabase();
            }
        }
    } catch (e) {
        console.error('Migration error:', e);
    }

    return db;
}

// Save database to file
function saveDatabase() {
    if (db) {
        const data = db.export();
        const buffer = Buffer.from(data);
        fs.writeFileSync(dbPath, buffer);
    }
}

// Helper wrapper to match better-sqlite3 API style
const dbWrapper = {
    prepare: (sql) => ({
        run: (...params) => {
            db.run(sql, params);
            saveDatabase();
            return { lastInsertRowid: db.exec("SELECT last_insert_rowid()")[0]?.values[0]?.[0], changes: db.getRowsModified() };
        },
        get: (...params) => {
            const result = db.exec(sql, params);
            if (!result[0]?.values[0]) return undefined;
            const columns = result[0].columns;
            const row = result[0].values[0];
            return columns.reduce((obj, col, i) => ({ ...obj, [col]: row[i] }), {});
        },
        all: (...params) => {
            const result = db.exec(sql, params);
            if (!result[0]?.values) return [];
            const columns = result[0].columns;
            return result[0].values.map(row =>
                columns.reduce((obj, col, i) => ({ ...obj, [col]: row[i] }), {})
            );
        }
    }),
    exec: (sql) => {
        db.run(sql);
        saveDatabase();
    },
    transaction: (fn) => (items) => {
        fn(items);
        saveDatabase();
    }
};

module.exports = { initDatabase, dbWrapper, saveDatabase };
