import Database from 'better-sqlite3';
import bcrypt from 'bcrypt';
import path from 'path';
import { fileURLToPath } from 'url';

// db.js: initializes the database stored in "./server/database.sqlite", creates the users table, and initializes two mock users with hashed passwords if the table is empty

// construct database object
const dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(dirname, 'database.sqlite');
const db = new Database(dbPath);

// create users table
db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password_hash TEXT NOT NULL,
        name TEXT NOT NULL,
        avatar TEXT
    )
`);

// insert (seed) initial users if database is empty
const userCount = db.prepare('SELECT COUNT(*) AS count FROM users').get().count;

if (userCount == 0) {
    const rounds = 10;                                              // a parameter for password hashing computation (determines how expensive it should be); default is 10
    const defaultHash = bcrypt.hashSync('password123', rounds);     // hashing the password 'password123' for default seeded accounts

    const insertUser = db.prepare(`
        INSERT INTO users (username, password_hash, name, avatar)
        VALUES (@username, @password_hash, @name, @avatar)
    `);

    // inserting accounts

    insertUser.run({
        username: 'alex',
        password_hash: defaultHash,
        name: 'Alex',
        avatar: '/src/assets/default_avatar.png'
    });

    insertUser.run({
        username: 'sam',
        password_hash: defaultHash,
        name: 'Sam',
        avatar: '/src/assets/default_avatar.png'
    });

    console.log('Seeded initial SQLite accounts: alex, sam');
}

export default db;