const express = require('express')
const db = require('../db')
const auth = require('../middleware/auth')
const router = express.Router()

// POST — submit a review for a contractor
router.post('/', auth, async (req, res) => {
    const { contractor_id, rating, comment, quality, punctuality, cleanliness, value } = req.body

    if (!contractor_id || !rating) {
        return res.status(400).json({ error: 'Contractor and rating are required' })
    }

    try {
        const result = await db.query(
            `INSERT INTO reviews
        (contractor_id, customer_id, rating, comment, quality, punctuality, cleanliness, value)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)
       RETURNING *`,
            [contractor_id, req.user.id, rating, comment || '', quality || rating, punctuality || rating, cleanliness || rating, value || rating]
        )

        // Update contractor's average rating
        await db.query(
            `UPDATE contractors
       SET rating = (
         SELECT ROUND(AVG(rating)::numeric, 1)
         FROM reviews WHERE contractor_id = $1
       )
       WHERE id = $1`,
            [contractor_id]
        )

        res.status(201).json({
            message: 'Review submitted! Thank you.',
            review: result.rows[0]
        })
    } catch (err) {
        console.error('Submit review error:', err.message)
        res.status(500).json({ error: err.message || 'Server error' })
    }
})

// GET — all reviews for a specific contractor
router.get('/:contractorId', async (req, res) => {
    try {
        const result = await db.query(
            `SELECT r.*, u.name as customer_name, u.city
       FROM reviews r
       JOIN users u ON r.customer_id = u.id
       WHERE r.contractor_id = $1
       ORDER BY r.created_at DESC`,
            [req.params.contractorId]
        )
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: 'Server error' })
    }
})

// GET — reviews written by the logged-in customer
router.get('/my/written', auth, async (req, res) => {
    try {
        const result = await db.query(
            `SELECT r.*, u.name as contractor_name
       FROM reviews r
       JOIN contractors c ON r.contractor_id = c.id
       JOIN users u ON c.user_id = u.id
       WHERE r.customer_id = $1
       ORDER BY r.created_at DESC`,
            [req.user.id]
        )
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: 'Server error' })
    }
})

module.exports = router