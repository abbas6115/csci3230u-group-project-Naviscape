import pg from 'pg';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

// db.js: initializes the hosted Postgre database, creates the users table, and initializes two mock users with hashed passwords if the table is empty

dotenv.config();

// construct database object
const { Pool } = pg;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL, // connect to the Neon-hosted database
    ssl: process.env.DATABASE_URL?.includes('localhost') ? false : { rejectUnauthorized: false }
});

// create users table
export async function initDb() {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            username TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL,
            name TEXT NOT NULL,
            avatar TEXT
        );
    `);

    // insert (seed) initial users if database is empty
    const { rows } = await pool.query('SELECT COUNT(*)::int AS count FROM users');

    if (rows[0].count == 0) {
        // hashing the password 'password123' for default seeded accounts
        // second parameter for password hashing computation (determines how expensive it should be); default is 10
        const defaultHash = await bcrypt.hash('password123', 10);
        
        const seedQuery = `
            INSERT INTO users (username, password_hash, name, avatar)
            VALUES ($1, $2, $3, $4)
            ON CONFLICT (username) DO NOTHING
        `;

        // inserting accounts
        await pool.query(seedQuery, [
            'alex',
            defaultHash,
            'Alex',
            '/default_avatar.png'
        ]);

        await pool.query(seedQuery, [
            'sam',
            defaultHash,
            'Sam',
            '/default_avatar.png'
        ]);

        console.log('Seeded initial default Postgres accounts: alex, sam');
    }
}

export default pool;