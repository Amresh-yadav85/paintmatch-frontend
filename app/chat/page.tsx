'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { getSocket } from '@/lib/socket'

// Generate room ID from two user IDs — always same regardless of order
function getRoomId(id1: number, id2: number) {
    return `room_${Math.min(id1, id2)}_${Math.max(id1, id2)}`
}

// Demo conversations
const demoConversations = [
    { id: 1, name: 'Ramesh Kumar', role: 'contractor', init: 'RK', color: '#C45B2A', lastMsg: 'I can start from Nov 18th', time: '10:38 AM', unread: 2, online: true },
    { id: 2, name: 'Suresh Pawar', role: 'contractor', init: 'SP', color: '#2A6B8A', lastMsg: 'Quote sent for your project', time: 'Yesterday', unread: 0, online: false },
    { id: 3, name: 'Priya Sharma', role: 'contractor', init: 'PS', color: '#8A5A2A', lastMsg: 'Photos uploaded to profile', time: 'Mon', unread: 1, online: true },
]

const demoMessages: Record<number, any[]> = {
    1: [
        { id: 1, sender_id: 1, sender_name: 'Ramesh Kumar', sender_role: 'contractor', message: 'Hello! I received your project details. I can start from November 18th.', created_at: '2025-11-15T10:30:00' },
        { id: 2, sender_id: 99, sender_name: 'You', sender_role: 'customer', message: 'Great! Can you confirm the texture finish in the living room?', created_at: '2025-11-15T10:32:00' },
        { id: 3, sender_id: 1, sender_name: 'Ramesh Kumar', sender_role: 'contractor', message: 'Yes absolutely. Italian sand texture on 2 accent walls, regular finish on rest.', created_at: '2025-11-15T10:35:00' },
        { id: 4, sender_id: 99, sender_name: 'You', sender_role: 'customer', message: 'Sounds perfect. What paint brand will you use?', created_at: '2025-11-15T10:36:00' },
        { id: 5, sender_id: 1, sender_name: 'Ramesh Kumar', sender_role: 'contractor', message: 'Asian Paints Royale for interior — excellent coverage and 7 year warranty! 👍', created_at: '2025-11-15T10:38:00' },
    ],
    2: [
        { id: 1, sender_id: 2, sender_name: 'Suresh Pawar', sender_role: 'contractor', message: 'Hi! I have sent you a detailed quote for exterior painting.', created_at: '2025-11-14T09:00:00' },
    ],
    3: [
        { id: 1, sender_id: 3, sender_name: 'Priya Sharma', sender_role: 'contractor', message: 'I have uploaded my latest mural work to my profile. Please check!', created_at: '2025-11-13T15:00:00' },
    ],
}

export default function ChatPage() {
    const [selectedConv, setSelectedConv] = useState(demoConversations[0])
    const [conversations, setConversations] = useState(demoConversations)
    const [messages, setMessages] = useState<any[]>(demoMessages[1])
    const [input, setInput] = useState('')
    const [typing, setTyping] = useState(false)
    const [onlineUsers, setOnlineUsers] = useState<string[]>([])
    const [connected, setConnected] = useState(false)
    const messagesEndRef = useRef<HTMLDivElement>(null)
    const typingTimeoutRef = useRef<any>(null)

    const userStr = typeof window !== 'undefined' ? localStorage.getItem('user') : null
    const currentUser = userStr ? JSON.parse(userStr) : { id: 99, name: 'You', role: 'customer' }

    useEffect(() => {
        const socket = getSocket()

        socket.on('connect', () => {
            setConnected(true)
            socket.emit('user_online', String(currentUser.id))
            const roomId = getRoomId(currentUser.id, selectedConv.id)
            socket.emit('join_room', roomId)
        })

        socket.on('receive_message', (msg) => {
            setMessages(prev => [...prev, msg])
        })

        socket.on('user_typing', ({ userName }) => {
            if (userName !== currentUser.name) setTyping(true)
        })

        socket.on('user_stop_typing', () => setTyping(false))

        socket.on('online_users', (users) => setOnlineUsers(users))

        socket.on('new_message_notification', ({ from, message, roomId }) => {
            setConversations(prev => prev.map(c => {
                const cRoomId = getRoomId(currentUser.id, c.id)
                if (cRoomId === roomId && c.id !== selectedConv.id) {
                    return { ...c, unread: c.unread + 1, lastMsg: message }
                }
                return c
            }))
        })

        return () => {
            socket.off('connect')
            socket.off('receive_message')
            socket.off('user_typing')
            socket.off('user_stop_typing')
            socket.off('online_users')
            socket.off('new_message_notification')
        }
    }, [selectedConv.id])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    function selectConversation(conv: any) {
        setSelectedConv(conv)
        setMessages(demoMessages[conv.id] || [])
        setConversations(prev => prev.map(c =>
            c.id === conv.id ? { ...c, unread: 0 } : c
        ))
        const socket = getSocket()
        const roomId = getRoomId(currentUser.id, conv.id)
        socket.emit('join_room', roomId)
    }

    function sendMessage() {
        if (!input.trim()) return
        const socket = getSocket()
        const roomId = getRoomId(currentUser.id, selectedConv.id)
        const newMsg = {
            roomId,
            senderId: currentUser.id,
            receiverId: selectedConv.id,
            message: input.trim(),
            senderName: currentUser.name,
            senderRole: currentUser.role,
        }
        // Optimistic update
        setMessages(prev => [...prev, {
            id: Date.now(),
            sender_id: currentUser.id,
            sender_name: currentUser.name,
            sender_role: currentUser.role,
            message: input.trim(),
            created_at: new Date().toISOString(),
        }])
        socket.emit('send_message', newMsg)
        socket.emit('stop_typing', { roomId })
        setConversations(prev => prev.map(c =>
            c.id === selectedConv.id ? { ...c, lastMsg: input.trim() } : c
        ))
        setInput('')
    }

    function handleTyping(val: string) {
        setInput(val)
        const socket = getSocket()
        const roomId = getRoomId(currentUser.id, selectedConv.id)
        socket.emit('typing', { roomId, userName: currentUser.name })
        clearTimeout(typingTimeoutRef.current)
        typingTimeoutRef.current = setTimeout(() => {
            socket.emit('stop_typing', { roomId })
        }, 1500)
    }

    function formatTime(dateStr: string) {
        return new Date(dateStr).toLocaleTimeString('en-IN', {
            hour: '2-digit', minute: '2-digit'
        })
    }

    const isOnline = (convId: number) =>
        onlineUsers.includes(String(convId)) || demoConversations.find(c => c.id === convId)?.online

    return (
        <div style={{
            height: '100vh', display: 'flex', flexDirection: 'column',
            background: '#FAF7F2', fontFamily: 'DM Sans,sans-serif', paddingTop: '72px'
        }}>
            <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

                {/* ── LEFT SIDEBAR — Conversations ── */}
                <div style={{
                    width: '320px', flexShrink: 0,
                    background: 'white', borderRight: '1px solid rgba(26,23,20,0.08)',
                    display: 'flex', flexDirection: 'column'
                }}>

                    {/* SIDEBAR HEADER */}
                    <div style={{ padding: '20px', borderBottom: '1px solid rgba(26,23,20,0.08)' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px' }}>
                            <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Messages</h2>
                            <div style={{
                                display: 'flex', alignItems: 'center', gap: '6px',
                                fontSize: '12px', color: connected ? '#1A8A4A' : '#6B6560'
                            }}>
                                <div style={{
                                    width: '7px', height: '7px', borderRadius: '50%',
                                    background: connected ? '#1A8A4A' : '#6B6560'
                                }} />
                                {connected ? 'Connected' : 'Connecting...'}
                            </div>
                        </div>
                        {/* SEARCH */}
                        <input
                            placeholder="Search conversations..."
                            style={{
                                width: '100%', padding: '10px 14px',
                                border: '1.5px solid rgba(26,23,20,0.12)',
                                borderRadius: '10px', fontSize: '14px', outline: 'none',
                                fontFamily: 'DM Sans,sans-serif', background: '#FAF7F2'
                            }}
                        />
                    </div>

                    {/* CONVERSATION LIST */}
                    <div style={{ flex: 1, overflowY: 'auto' }}>
                        {conversations.map(conv => (
                            <div
                                key={conv.id}
                                onClick={() => selectConversation(conv)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '12px',
                                    padding: '14px 20px', cursor: 'pointer',
                                    background: selectedConv.id === conv.id ? '#F5EDE3' : 'transparent',
                                    borderLeft: selectedConv.id === conv.id ? '3px solid #C45B2A' : '3px solid transparent',
                                    transition: 'all 0.15s'
                                }}
                                onMouseEnter={e => {
                                    if (selectedConv.id !== conv.id)
                                        e.currentTarget.style.background = '#FAF7F2'
                                }}
                                onMouseLeave={e => {
                                    if (selectedConv.id !== conv.id)
                                        e.currentTarget.style.background = 'transparent'
                                }}
                            >
                                {/* AVATAR + ONLINE DOT */}
                                <div style={{ position: 'relative', flexShrink: 0 }}>
                                    <div style={{
                                        width: '46px', height: '46px', borderRadius: '50%',
                                        background: `linear-gradient(135deg,${conv.color},#1a1714)`,
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: 'white', fontSize: '15px', fontWeight: 700
                                    }}>{conv.init}</div>
                                    {isOnline(conv.id) && (
                                        <div style={{
                                            position: 'absolute', bottom: '1px', right: '1px',
                                            width: '11px', height: '11px', borderRadius: '50%',
                                            background: '#1A8A4A', border: '2px solid white'
                                        }} />
                                    )}
                                </div>

                                {/* CONV INFO */}
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '3px' }}>
                                        <span style={{ fontSize: '14px', fontWeight: 600 }}>{conv.name}</span>
                                        <span style={{ fontSize: '11px', color: '#6B6560' }}>{conv.time}</span>
                                    </div>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                        <span style={{
                                            fontSize: '13px', color: '#6B6560',
                                            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                                            maxWidth: '160px'
                                        }}>{conv.lastMsg}</span>
                                        {conv.unread > 0 && (
                                            <div style={{
                                                background: '#C45B2A', color: 'white', borderRadius: '100px',
                                                fontSize: '11px', fontWeight: 700,
                                                padding: '2px 7px', flexShrink: 0
                                            }}>{conv.unread}</div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* NEW CHAT BUTTON */}
                    <div style={{ padding: '16px', borderTop: '1px solid rgba(26,23,20,0.08)' }}>
                        <Link href="/search">
                            <button style={{
                                width: '100%', padding: '12px', background: '#C45B2A',
                                border: 'none', borderRadius: '12px', color: 'white',
                                fontFamily: 'DM Sans,sans-serif', fontSize: '14px',
                                fontWeight: 600, cursor: 'pointer'
                            }}>+ Start New Chat</button>
                        </Link>
                    </div>
                </div>

                {/* ── RIGHT SIDE — Chat Window ── */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

                    {/* CHAT HEADER */}
                    <div style={{
                        background: 'white', padding: '16px 24px',
                        borderBottom: '1px solid rgba(26,23,20,0.08)',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                            <div style={{ position: 'relative' }}>
                                <div style={{
                                    width: '44px', height: '44px', borderRadius: '50%',
                                    background: `linear-gradient(135deg,${selectedConv.color},#1a1714)`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: 'white', fontSize: '14px', fontWeight: 700
                                }}>{selectedConv.init}</div>
                                {isOnline(selectedConv.id) && (
                                    <div style={{
                                        position: 'absolute', bottom: '1px', right: '1px',
                                        width: '11px', height: '11px', borderRadius: '50%',
                                        background: '#1A8A4A', border: '2px solid white'
                                    }} />
                                )}
                            </div>
                            <div>
                                <div style={{ fontSize: '15px', fontWeight: 700 }}>{selectedConv.name}</div>
                                <div style={{ fontSize: '12px', color: isOnline(selectedConv.id) ? '#1A8A4A' : '#6B6560' }}>
                                    {typing ? '✍️ typing...' : isOnline(selectedConv.id) ? '🟢 Online' : '⚫ Offline'}
                                </div>
                            </div>
                        </div>

                        {/* HEADER BUTTONS */}
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <Link href={`/contractor/${selectedConv.id}`}>
                                <button style={{
                                    padding: '8px 18px', border: '1.5px solid rgba(26,23,20,0.2)',
                                    borderRadius: '100px', background: 'transparent',
                                    fontFamily: 'DM Sans,sans-serif', fontSize: '13px',
                                    fontWeight: 600, cursor: 'pointer'
                                }}>👤 View Profile</button>
                            </Link>
                            <Link href="/quotes">
                                <button style={{
                                    padding: '8px 18px', background: '#C45B2A', border: 'none',
                                    borderRadius: '100px', color: 'white',
                                    fontFamily: 'DM Sans,sans-serif', fontSize: '13px',
                                    fontWeight: 600, cursor: 'pointer'
                                }}>💰 View Quote</button>
                            </Link>
                            <Link href="/payment">
                                <button style={{
                                    padding: '8px 18px', background: '#1A8A4A', border: 'none',
                                    borderRadius: '100px', color: 'white',
                                    fontFamily: 'DM Sans,sans-serif', fontSize: '13px',
                                    fontWeight: 600, cursor: 'pointer'
                                }}>💳 Pay Now</button>
                            </Link>
                        </div>
                    </div>

                    {/* PROJECT BANNER */}
                    <div style={{
                        background: '#F5EDE3', padding: '10px 24px',
                        borderBottom: '1px solid rgba(26,23,20,0.08)',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}>
                        <div style={{ fontSize: '13px', color: '#6B6560' }}>
                            📋 <strong style={{ color: '#1A1714' }}>3BHK Interior Painting</strong>
                            {' · '}Hazratganj, Lucknow{' · '}Quote: <strong>₹36,000</strong>
                        </div>
                        <div style={{ fontSize: '12px', color: '#C45B2A', fontWeight: 600 }}>
                            Quoted · Awaiting Payment
                        </div>
                    </div>

                    {/* MESSAGES AREA */}
                    <div style={{
                        flex: 1, overflowY: 'auto', padding: '24px',
                        display: 'flex', flexDirection: 'column', gap: '16px'
                    }}>

                        {/* DATE DIVIDER */}
                        <div style={{ textAlign: 'center' }}>
                            <span style={{
                                fontSize: '12px', color: '#6B6560',
                                background: '#F5EDE3', padding: '4px 14px', borderRadius: '100px'
                            }}>Today</span>
                        </div>

                        {messages.map((msg, i) => {
                            const isMe = msg.sender_id === currentUser.id
                            return (
                                <div key={msg.id || i} style={{
                                    display: 'flex',
                                    justifyContent: isMe ? 'flex-end' : 'flex-start',
                                    alignItems: 'flex-end', gap: '8px'
                                }}>
                                    {/* CONTRACTOR AVATAR */}
                                    {!isMe && (
                                        <div style={{
                                            width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0,
                                            background: `linear-gradient(135deg,${selectedConv.color},#1a1714)`,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: 'white', fontSize: '11px', fontWeight: 700
                                        }}>{selectedConv.init}</div>
                                    )}

                                    <div style={{ maxWidth: '65%' }}>
                                        {/* SENDER NAME */}
                                        {!isMe && (
                                            <div style={{ fontSize: '11px', color: '#6B6560', marginBottom: '4px', paddingLeft: '4px' }}>
                                                {msg.sender_name}
                                            </div>
                                        )}

                                        {/* MESSAGE BUBBLE */}
                                        <div style={{
                                            padding: '12px 16px',
                                            borderRadius: isMe ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
                                            background: isMe ? '#C45B2A' : 'white',
                                            color: isMe ? 'white' : '#1A1714',
                                            fontSize: '14px', lineHeight: 1.6,
                                            boxShadow: '0 2px 8px rgba(26,23,20,0.08)'
                                        }}>
                                            {msg.message}
                                        </div>

                                        {/* TIME + READ */}
                                        <div style={{
                                            fontSize: '11px', color: '#6B6560', marginTop: '4px',
                                            textAlign: isMe ? 'right' : 'left', paddingRight: isMe ? '4px' : '0'
                                        }}>
                                            {formatTime(msg.created_at)}
                                            {isMe && <span style={{ marginLeft: '4px' }}>✓✓</span>}
                                        </div>
                                    </div>

                                    {/* MY AVATAR */}
                                    {isMe && (
                                        <div style={{
                                            width: '32px', height: '32px', borderRadius: '50%', flexShrink: 0,
                                            background: 'linear-gradient(135deg,#1A1714,#4a4a4a)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: 'white', fontSize: '11px', fontWeight: 700
                                        }}>
                                            {currentUser.name?.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                </div>
                            )
                        })}

                        {/* TYPING INDICATOR */}
                        {typing && (
                            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
                                <div style={{
                                    width: '32px', height: '32px', borderRadius: '50%',
                                    background: `linear-gradient(135deg,${selectedConv.color},#1a1714)`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: 'white', fontSize: '11px', fontWeight: 700, flexShrink: 0
                                }}>{selectedConv.init}</div>
                                <div style={{
                                    background: 'white', borderRadius: '18px 18px 18px 4px',
                                    padding: '12px 18px', boxShadow: '0 2px 8px rgba(26,23,20,0.08)'
                                }}>
                                    <div style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                                        {[0, 1, 2].map(i => (
                                            <div key={i} style={{
                                                width: '7px', height: '7px', borderRadius: '50%',
                                                background: '#6B6560',
                                                animation: `bounce 1s infinite ${i * 0.2}s`
                                            }} />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* MESSAGE INPUT */}
                    <div style={{
                        background: 'white', padding: '16px 24px',
                        borderTop: '1px solid rgba(26,23,20,0.08)',
                        display: 'flex', gap: '12px', alignItems: 'center'
                    }}>
                        {/* ATTACH BUTTON */}
                        <button style={{
                            width: '42px', height: '42px', borderRadius: '50%', flexShrink: 0,
                            background: '#F5EDE3', border: 'none', fontSize: '18px', cursor: 'pointer'
                        }}>📎</button>

                        {/* INPUT */}
                        <input
                            value={input}
                            onChange={e => handleTyping(e.target.value)}
                            onKeyDown={e => e.key === 'Enter' && !e.shiftKey && sendMessage()}
                            placeholder={`Message ${selectedConv.name}...`}
                            style={{
                                flex: 1, padding: '12px 20px',
                                border: '1.5px solid rgba(26,23,20,0.15)',
                                borderRadius: '100px', fontSize: '14px', outline: 'none',
                                fontFamily: 'DM Sans,sans-serif', background: '#FAF7F2'
                            }}
                            onFocus={e => e.target.style.borderColor = '#C45B2A'}
                            onBlur={e => e.target.style.borderColor = 'rgba(26,23,20,0.15)'}
                        />

                        {/* EMOJI BUTTON */}
                        <button style={{
                            width: '42px', height: '42px', borderRadius: '50%', flexShrink: 0,
                            background: '#F5EDE3', border: 'none', fontSize: '18px', cursor: 'pointer'
                        }}>😊</button>

                        {/* SEND BUTTON */}
                        <button
                            onClick={sendMessage}
                            style={{
                                width: '46px', height: '46px', borderRadius: '50%', flexShrink: 0,
                                background: input.trim() ? '#C45B2A' : 'rgba(26,23,20,0.1)',
                                border: 'none', color: 'white', fontSize: '18px',
                                cursor: input.trim() ? 'pointer' : 'default',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                transition: 'background 0.2s'
                            }}
                        >→</button>
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-6px); }
        }
      `}</style>
        </div>
    )
}