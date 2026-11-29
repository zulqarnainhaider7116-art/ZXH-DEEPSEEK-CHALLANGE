const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./zxh_database.db');
const bcrypt = require('bcryptjs');

db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS contacts (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT, email TEXT, message TEXT, date DATETIME DEFAULT CURRENT_TIMESTAMP)`);
    db.run(`CREATE TABLE IF NOT EXISTS projects (id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT, description TEXT, image_url TEXT)`);
    db.run(`CREATE TABLE IF NOT EXISTS admin (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT UNIQUE, password TEXT)`);
    
    // Default Admin: zulqarnain / ZXH2024
    const hash = bcrypt.hashSync('ZXH2024', 10);
    db.run(`INSERT OR IGNORE INTO admin (id, username, password) VALUES (1, 'zulqarnain', '${hash}')`);
    
    // Seed initial projects
    db.run(`INSERT OR IGNORE INTO projects (id, title, description) VALUES (1, 'MYRA APK', 'Next-gen Android ecosystem.')`);
    db.run(`INSERT OR IGNORE INTO projects (id, title, description) VALUES (2, 'ZXH Ludo', 'Multiplayer gaming platform.')`);
});

module.exports = db;