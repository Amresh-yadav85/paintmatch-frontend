const express = require('express')
const db = require('../db')
const auth = require('../middleware/auth')
const router = express.Router()

// POST — contractor submits a quote on a project
router.post('/', auth, async (req, res) => {
    const { project_id, total_price, workers_count, days_needed, travel_cost, message } = req.body

    if (!project_id || !total_price) {
        return res.status(400).json({ error: 'Project and price are required' })
    }

    try {
        // Get the contractor row linked to this logged-in user
        let contractorResult = await db.query(
            'SELECT id FROM contractors WHERE user_id = $1', [req.user.id]
        )

        let contractorId

        if (contractorResult.rows.length === 0) {
            // Auto-create a contractor profile row if missing (e.g. first quote)
            const newContractor = await db.query(
                `INSERT INTO contractors (user_id, specialty, experience, price_sqft, rating, jobs_done)
         VALUES ($1, 'General Painting', 1, 10, 0, 0)
         RETURNING id`,
                [req.user.id]
            )
            contractorId = newContractor.rows[0].id
        } else {
            contractorId = contractorResult.rows[0].id
        }

        const result = await db.query(
            `INSERT INTO quotes
        (project_id, contractor_id, total_price, workers_count, days_needed, travel_cost, message)
       VALUES ($1,$2,$3,$4,$5,$6,$7)
       RETURNING *`,
            [project_id, contractorId, total_price, workers_count || 1, days_needed || 1, travel_cost || 0, message || '']
        )

        res.status(201).json({
            message: 'Quote submitted successfully!',
            quote: result.rows[0]
        })

    } catch (err) {
        console.error('Submit quote error:', err.message)
        res.status(500).json({ error: err.message || 'Server error' })
    }
})

// GET — all quotes for a specific project (customer views these)
router.get('/project/:projectId', auth, async (req, res) => {
    try {
        const result = await db.query(
            `SELECT q.*, u.name as contractor_name, u.city, u.phone,
              c.rating, c.specialty, c.jobs_done
       FROM quotes q
       JOIN contractors c ON q.contractor_id = c.id
       JOIN users u ON c.user_id = u.id
       WHERE q.project_id = $1
       ORDER BY q.total_price ASC`,
            [req.params.projectId]
        )
        res.json(result.rows)
    } catch (err) {
        console.error(err.message)
        res.status(500).json({ error: 'Server error' })
    }
})

// GET — quotes submitted BY the logged-in contractor
router.get('/my-quotes', auth, async (req, res) => {
    try {
        const result = await db.query(
            `SELECT q.*, p.title as project_title, p.location as project_location
       FROM quotes q
       JOIN contractors c ON q.contractor_id = c.id
       JOIN projects p ON q.project_id = p.id
       WHERE c.user_id = $1
       ORDER BY q.created_at DESC`,
            [req.user.id]
        )
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: 'Server error' })
    }
})

// PUT — customer accepts a quote
router.put('/:id/accept', auth, async (req, res) => {
    try {
        const quote = await db.query('SELECT project_id FROM quotes WHERE id=$1', [req.params.id])
        if (quote.rows.length === 0) {
            return res.status(404).json({ error: 'Quote not found' })
        }

        await db.query(`UPDATE quotes SET status='accepted' WHERE id=$1`, [req.params.id])
        await db.query(
            `UPDATE quotes SET status='rejected' WHERE project_id=$1 AND id != $2`,
            [quote.rows[0].project_id, req.params.id]
        )
        await db.query(`UPDATE projects SET status='in_progress' WHERE id=$1`, [quote.rows[0].project_id])

        res.json({ message: 'Quote accepted!' })
    } catch (err) {
        res.status(500).json({ error: 'Server error' })
    }
})

module.exports = router