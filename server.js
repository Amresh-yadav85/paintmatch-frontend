const express = require('express')
const cors = require('cors')
const http = require('http')
const { Server } = require('socket.io')
const db = require('./db')
require('dotenv').config()

const app = express()
const server = http.createServer(app)

const io = new Server(server, {
    cors: { origin: 'http://localhost:3000', methods: ['GET', 'POST'] }
})

app.use(cors({ origin: 'http://localhost:3000' }))
app.use(express.json())

app.use('/api/auth', require('./routes/auth'))
app.use('/api/contractors', require('./routes/contractors'))
app.use('/api/projects', require('./routes/projects'))
app.use('/api/quotes', require('./routes/quotes'))
app.use('/api/payments', require('./routes/payments'))
app.use('/api/reviews', require('./routes/reviews'))

app.get('/', (req, res) => {
    res.json({ message: '🎨 PaintMatch Backend Running!' })
})

// ── CHAT API — get messages for a room ──
app.get('/api/chat/:roomId', async (req, res) => {
    try {
        const result = await db.query(
            `SELECT m.*, u.name as sender_name, u.role as sender_role
       FROM messages m
       JOIN users u ON m.sender_id = u.id
       WHERE m.room_id = $1
       ORDER BY m.created_at ASC`,
            [req.params.roomId]
        )
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: 'Server error' })
    }
})

// ── CHAT API — get all conversations for a user ──
app.get('/api/chat/conversations/:userId', async (req, res) => {
    try {
        const result = await db.query(
            `SELECT DISTINCT ON (m.room_id)
        m.room_id, m.message, m.created_at,
        u.name as other_name, u.role as other_role
       FROM messages m
       JOIN users u ON (
         CASE WHEN m.sender_id = $1
           THEN m.receiver_id = u.id
           ELSE m.sender_id = u.id
         END
       )
       WHERE m.sender_id = $1 OR m.receiver_id = $1
       ORDER BY m.room_id, m.created_at DESC`,
            [req.params.userId]
        )
        res.json(result.rows)
    } catch (err) {
        res.status(500).json({ error: 'Server error' })
    }
})

// ── SOCKET.IO ──────────────────────────────────────
const onlineUsers = new Map()

io.on('connection', (socket) => {
    console.log('✅ Connected:', socket.id)

    // User comes online
    socket.on('user_online', (userId) => {
        onlineUsers.set(userId, socket.id)
        io.emit('online_users', Array.from(onlineUsers.keys()))
        console.log(`User ${userId} is online`)
    })

    // Join chat room
    socket.on('join_room', (roomId) => {
        socket.join(roomId)
        console.log(`Joined room: ${roomId}`)
    })

    // Send message
    socket.on('send_message', async (data) => {
        const { roomId, senderId, receiverId, message, senderName, senderRole } = data

        try {
            // Save to database
            const result = await db.query(
                `INSERT INTO messages
          (room_id, sender_id, receiver_id, message)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
                [roomId, senderId, receiverId, message]
            )

            const saved = result.rows[0]

            // Send to everyone in room
            io.to(roomId).emit('receive_message', {
                id: saved.id,
                room_id: roomId,
                sender_id: senderId,
                receiver_id: receiverId,
                message: message,
                sender_name: senderName,
                sender_role: senderRole,
                created_at: saved.created_at,
            })

            // Send notification to receiver if online
            const receiverSocket = onlineUsers.get(String(receiverId))
            if (receiverSocket) {
                io.to(receiverSocket).emit('new_message_notification', {
                    from: senderName,
                    message: message,
                    roomId: roomId,
                })
            }

        } catch (err) {
            console.error('Message save error:', err.message)
        }
    })

    // Typing indicator
    socket.on('typing', ({ roomId, userName }) => {
        socket.to(roomId).emit('user_typing', { userName })
    })

    // Stop typing
    socket.on('stop_typing', ({ roomId }) => {
        socket.to(roomId).emit('user_stop_typing')
    })

    // Disconnect
    socket.on('disconnect', () => {
        onlineUsers.forEach((socketId, userId) => {
            if (socketId === socket.id) {
                onlineUsers.delete(userId)
            }
        })
        io.emit('online_users', Array.from(onlineUsers.keys()))
        console.log('❌ Disconnected:', socket.id)
    })
})

const PORT = process.env.PORT || 5001
server.listen(PORT, () => {
    console.log(`🚀 Server on http://localhost:${PORT}`)
})