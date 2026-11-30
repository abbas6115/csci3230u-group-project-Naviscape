import express from 'express';
import cors from 'cors';
import bcrypt from 'bcrypt';
import db from './db.js';

// index.js: sets up Express API routes for the database on port 3001 (/api/login)

const app = express();                                  // create Express app instance
const PORT = 3001;

app.use(cors());                                        // handle cross-origin requests
app.use(express.json());                                // auto-parse incoming JSON requests

// POST /api/login
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {                       // throw an error if any field is empty
        res.status(400).json({ error: 'Username and password are required.' });
    }

    try {
        // case-insensitive username lookup
        const user = db
            .prepare('SELECT * FROM users WHERE LOWER(username) = LOWER(?)')
            .get(username.trim());
        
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
        res.json({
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

// start Express HTTP server, listening on port 3001
app.listen(PORT, () => {
    console.log(`Authentication API server running at http://localhost:${PORT}`);
});
