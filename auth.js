const express = require('express')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const db = require('../db')
const router = express.Router()
require('dotenv').config()

// ─── SIGNUP ───────────────────────────────────────
router.post('/signup', async (req, res) => {
    const { name, email, phone, password, city, role } = req.body

    // Validate
    if (!name || !email || !password) {
        return res.status(400).json({ error: 'Name, email and password are required' })
    }

    try {
        // Check if user exists
        const exists = await db.query(
            'SELECT id FROM users WHERE email = $1', [email]
        )
        if (exists.rows.length > 0) {
            return res.status(400).json({ error: 'Email already registered' })
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12)

        // Save user
        const result = await db.query(
            `INSERT INTO users (name, email, phone, password, city, role)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, name, email, role`,
            [name, email, phone, hashedPassword, city, role || 'customer']
        )

        const user = result.rows[0]

        // Create JWT token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.status(201).json({
            message: 'Account created successfully!',
            token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role }
        })

    } catch (err) {
        console.error('Signup error:', err.message)
        res.status(500).json({ error: 'Server error during signup' })
    }
})

// ─── LOGIN ────────────────────────────────────────
router.post('/login', async (req, res) => {
    const { email, password } = req.body

    if (!email || !password) {
        return res.status(400).json({ error: 'Email and password are required' })
    }

    try {
        // Find user
        const result = await db.query(
            'SELECT * FROM users WHERE email = $1', [email]
        )

        if (result.rows.length === 0) {
            return res.status(400).json({ error: 'No account found with this email' })
        }

        const user = result.rows[0]

        // Check password
        const validPassword = await bcrypt.compare(password, user.password)
        if (!validPassword) {
            return res.status(400).json({ error: 'Incorrect password' })
        }

        // Create token
        const token = jwt.sign(
            { id: user.id, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        )

        res.json({
            message: 'Login successful!',
            token,
            user: { id: user.id, name: user.name, email: user.email, role: user.role }
        })

    } catch (err) {
        console.error('Login error:', err.message)
        res.status(500).json({ error: 'Server error during login' })
    }
})

// ─── GET CURRENT USER ────────────────────────────
router.get('/me', require('../middleware/auth'), async (req, res) => {
    try {
        const result = await db.query(
            'SELECT id, name, email, phone, city, role FROM users WHERE id = $1',
            [req.user.id]
        )
        res.json(result.rows[0])
    } catch (err) {
        res.status(500).json({ error: 'Server error' })
    }
})

module.exports = router