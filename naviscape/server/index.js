import express from 'express';
import cors from 'cors';
import bcrypt from 'bcrypt';
import pool, { initDb } from './db.js';

// index.js: sets up Express API routes for the database on port 3001 (/api/login and /api/register)

const app = express();                                  // create Express app instance
const PORT = 3001;

app.use(cors());                                        // handle cross-origin requests
app.use(express.json());                                // auto-parse incoming JSON requests

// initialize the database
let dbInitialized = false;
app.use(async (_req, res, next) => {
    try {
        if (!dbInitialized) {
            await initDb();
            dbInitialized = true;
        }
        next();
    } catch (err) {
        console.error('Database initialization error: ', err);
        res.status(500).json({ error: 'Database connection failed' });
    }
});

// POST /api/login
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {                       // throw an error if any field is empty
        res.status(400).json({ error: 'Username and password are required.' });
    }

    try {
        // case-insensitive username lookup
        const { rows } = await pool.query(
            'SELECT id, username, password_hash, name, avatar FROM users WHERE LOWER(username) = LOWER($1)',
            [username.trim()]
        );
        const user = rows[0];
        
        // if the user doesn't exist
        if (!user) {
            return res.status(401).json({ error: 'Invalid username or password.' });
        }

        // check if the password matches the encryption
        const passwordMatches = await bcrypt.compare(password, user.password_hash);
        if (!passwordMatches) {
            return res.status(401).json({ error: 'Invalid username or password.' });
        }

        // return safe user object (w/o password_hash)
        return res.json({
            id: user.id,
            username: user.username,
            name: user.name,
            avatar: user.avatar
        });
    } catch (err) {
        console.error('Login error: ', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});

// POST /api/register (for registering a new account)
app.post('/api/register', async (req, res) => {
    const { username, password, name } = req.body;

    if (!username || !password || !name) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    try {
        const cleanUsername = username.trim();
        const cleanName = name.trim();

        // check the database for account usernames that might already exist
        const existing = await pool.query(
            'SELECT id FROM users WHERE LOWER(username) = LOWER($1)',
            [cleanUsername]
        );
        
        if (existing.rows.length > 0) {
            return res.status(409).json({ error: 'Username is already taken.' });
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const defaultAvatar = '/default_avatar.png';

        const result = await pool.query(
            `INSERT INTO users (username, password_hash, name, avatar)
             VALUES ($1, $2, $3, $4)
             RETURNING id, username, name, avatar`,
            [cleanUsername, passwordHash, cleanName, defaultAvatar]
        );
        
        return res.status(201).json(result.rows[0]);
    } catch (err) {
        if (err.code === '23505') {
            return res.status(409).json({ error: 'Username is already taken.' });
        }
        console.error('Registration error: ', err);
        res.status(500).json({ error: 'Internal server error.' });
    }
});

// for running locally; if not on Vercel, start Express HTTP server listening on local port 3001
if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Authentication API server running at http://localhost:${PORT}`);
    });
}

export default app;
