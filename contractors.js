const express = require('express')
const db = require('../db')
const auth = require('../middleware/auth')
const router = express.Router()

// GET all contractors with filters
router.get('/', async (req, res) => {
    const { city, specialty, sort } = req.query
    try {
        let query = `
      SELECT c.*, u.name, u.email, u.phone, u.city, u.photo_url
      FROM contractors c
      JOIN users u ON c.user_id = u.id
      WHERE 1=1
    `
        const params = []

        if (city) {
            params.push(`%${city}%`)
            query += ` AND u.city ILIKE $${params.length}`
        }
        if (specialty) {
            params.push(`%${specialty}%`)
            query += ` AND c.specialty ILIKE $${params.length}`
        }

        if (sort === 'price_low') query += ' ORDER BY c.price_sqft ASC'
        else if (sort === 'price_high') query += ' ORDER BY c.price_sqft DESC'
        else if (sort === 'jobs') query += ' ORDER BY c.jobs_done DESC'
        else query += ' ORDER BY c.rating DESC NULLS LAST'

        const result = await db.query(query, params)
        res.json(result.rows)
    } catch (err) {
        console.error(err.message)
        res.status(500).json({ error: 'Server error' })
    }
})

// GET single contractor by ID
router.get('/:id', async (req, res) => {
    try {
        const result = await db.query(
            `SELECT c.*, u.name, u.email, u.phone, u.city, u.photo_url
       FROM contractors c
       JOIN users u ON c.user_id = u.id
       WHERE c.id = $1`,
            [req.params.id]
        )
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Contractor not found' })
        }

        const contractor = result.rows[0]

        const photos = await db.query(
            `SELECT * FROM photos WHERE contractor_id = $1 ORDER BY created_at DESC`,
            [contractor.user_id]
        )
        const reviewStats = await db.query(
            `SELECT COUNT(*) as review_count, COALESCE(AVG(rating),0) as avg_rating
       FROM reviews WHERE contractor_id = $1`,
            [contractor.id]
        )

        res.json({
            ...contractor,
            photos: photos.rows,
            review_count: parseInt(reviewStats.rows[0].review_count),
            avg_rating: parseFloat(reviewStats.rows[0].avg_rating),
        })
    } catch (err) {
        console.error(err.message)
        res.status(500).json({ error: 'Server error' })
    }
})

// PUT update contractor profile
router.put('/profile', auth, async (req, res) => {
    const { specialty, price_sqft, experience, bio } = req.body
    try {
        const existing = await db.query(
            'SELECT id FROM contractors WHERE user_id=$1', [req.user.id]
        )
        if (existing.rows.length === 0) {
            await db.query(
                `INSERT INTO contractors (user_id, specialty, price_sqft, experience, bio)
         VALUES ($1,$2,$3,$4,$5)`,
                [req.user.id, specialty, price_sqft, experience, bio]
            )
        } else {
            await db.query(
                `UPDATE contractors SET specialty=$1, price_sqft=$2, experience=$3, bio=$4
         WHERE user_id=$5`,
                [specialty, price_sqft, experience, bio, req.user.id]
            )
        }
        res.json({ message: 'Profile updated!' })
    } catch (err) {
        res.status(500).json({ error: 'Server error' })
    }
})

module.exports = router