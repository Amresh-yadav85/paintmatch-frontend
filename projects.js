const express = require('express')
const cloudinary = require('cloudinary').v2
const multer = require('multer')
const db = require('../db')
const auth = require('../middleware/auth')
const router = express.Router()
require('dotenv').config()

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
})

const storage = multer.memoryStorage()
const upload = multer({
    storage,
    limits: { fileSize: 5 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith('image/')) cb(null, true)
        else cb(new Error('Only image files are allowed'))
    }
})

// POST — create new project WITH optional photos
router.post('/', auth, upload.array('photos', 6), async (req, res) => {
    const { title, description, area, budget, location, timeline, accommodation } = req.body

    if (!title || !location) {
        return res.status(400).json({ error: 'Title and location are required' })
    }

    try {
        // Upload all photos to Cloudinary (if any)
        let photoUrls = []

        if (req.files && req.files.length > 0) {
            const uploadPromises = req.files.map(file => {
                return new Promise((resolve, reject) => {
                    const stream = cloudinary.uploader.upload_stream(
                        { folder: 'paintmatch/projects', transformation: [{ width: 1000, height: 750, crop: 'fill', quality: 'auto' }] },
                        (error, result) => {
                            if (error) reject(error)
                            else resolve(result.secure_url)
                        }
                    )
                    stream.end(file.buffer)
                })
            })
            photoUrls = await Promise.all(uploadPromises)
        }

        const result = await db.query(
            `INSERT INTO projects
        (customer_id, title, description, area, budget, location, timeline, accommodation, photo_urls)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       RETURNING *`,
            [req.user.id, title, description, area || null, budget, location, timeline, accommodation, JSON.stringify(photoUrls)]
        )

        res.status(201).json({
            message: 'Project posted successfully!',
            project: result.rows[0]
        })
    } catch (err) {
        console.error('Post project error:', err.message)
        res.status(500).json({ error: err.message || 'Server error' })
    }
})

// GET — all open projects (for contractors to browse)
router.get('/', auth, async (req, res) => {
    try {
        const result = await db.query(
            `SELECT p.*, u.name as customer_name, u.city
       FROM projects p
       JOIN users u ON p.customer_id = u.id
       WHERE p.status = 'open'
       ORDER BY p.created_at DESC`
        )
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: 'Server error' })
    }
})

// GET — my own posted projects (for customer)
router.get('/my', auth, async (req, res) => {
    try {
        const result = await db.query(
            `SELECT * FROM projects WHERE customer_id = $1 ORDER BY created_at DESC`,
            [req.user.id]
        )
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: 'Server error' })
    }
})

// GET — single project by id
router.get('/:id', async (req, res) => {
    try {
        const result = await db.query(
            `SELECT p.*, u.name as customer_name
       FROM projects p
       JOIN users u ON p.customer_id = u.id
       WHERE p.id = $1`,
            [req.params.id]
        )
        if (result.rows.length === 0) {
            return res.status(404).json({ error: 'Project not found' })
        }
        res.json(result.rows[0])
    } catch (err) {
        res.status(500).json({ error: 'Server error' })
    }
})

module.exports = router