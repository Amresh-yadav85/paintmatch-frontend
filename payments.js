const express = require('express')
const Razorpay = require('razorpay')
const crypto = require('crypto')
const db = require('../db')
const auth = require('../middleware/auth')
const router = express.Router()
require('dotenv').config()

const razorpay = new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_SECRET,
})

// POST — create Razorpay order
router.post('/create-order', auth, async (req, res) => {
    const { amount, quote_id } = req.body

    if (!amount) {
        return res.status(400).json({ error: 'Amount is required' })
    }

    try {
        const order = await razorpay.orders.create({
            amount: Math.round(amount * 100), // paise
            currency: 'INR',
            receipt: `receipt_${quote_id || 'na'}_${Date.now()}`,
        })
        res.json({ order_id: order.id, amount: order.amount, currency: order.currency })
    } catch (err) {
        console.error('Razorpay order error:', err.message)
        res.status(500).json({ error: 'Payment order creation failed' })
    }
})

// POST — verify payment signature after success
router.post('/verify', auth, async (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, quote_id } = req.body

    try {
        const body = razorpay_order_id + '|' + razorpay_payment_id
        const expected = crypto
            .createHmac('sha256', process.env.RAZORPAY_SECRET)
            .update(body)
            .digest('hex')

        if (expected !== razorpay_signature) {
            return res.status(400).json({ error: 'Payment verification failed' })
        }

        await db.query(
            `INSERT INTO payments (quote_id, razorpay_order_id, razorpay_payment_id, status)
       VALUES ($1,$2,$3,'paid')`,
            [quote_id || null, razorpay_order_id, razorpay_payment_id]
        )

        if (quote_id) {
            await db.query(`UPDATE quotes SET status='paid' WHERE id=$1`, [quote_id])
        }

        res.json({ message: 'Payment verified!', payment_id: razorpay_payment_id })
    } catch (err) {
        console.error('Verify error:', err.message)
        res.status(500).json({ error: 'Server error during verification' })
    }
})

module.exports = router