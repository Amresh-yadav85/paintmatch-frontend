'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function Navbar() {
    const pathname = usePathname()
    const [user, setUser] = useState<any>(null)
    const [mounted, setMounted] = useState(false)
    const [dropdown, setDropdown] = useState(false)

    useEffect(() => {
        setMounted(true)
        try {
            const stored = localStorage.getItem('user')
            if (stored) setUser(JSON.parse(stored))
        } catch (err) { }
    }, [pathname])

    function logout() {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        setUser(null)
        window.location.href = '/'
    }

    const linkStyle = (href: string) => ({
        textDecoration: 'none',
        color: pathname === href ? '#C45B2A' : '#6B6560',
        fontSize: '14px',
        fontWeight: pathname === href ? 600 : 500,
    })

    // Show only logo while loading
    if (!mounted) return (
        <nav style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '18px 48px',
            background: 'rgba(250,247,242,0.95)', backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(26,23,20,0.08)',
            fontFamily: 'DM Sans,sans-serif'
        }}>
            <Link href="/" style={{
                fontFamily: 'Georgia,serif', fontSize: '24px', fontWeight: 800,
                color: '#1A1714', textDecoration: 'none'
            }}>
                Paint<span style={{ color: '#C45B2A' }}>Match</span>
            </Link>
        </nav>
    )

    return (
        <nav style={{
            position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '18px 48px',
            background: 'rgba(250,247,242,0.95)', backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(26,23,20,0.08)',
            fontFamily: 'DM Sans,sans-serif'
        }}>

            {/* LOGO */}
            <Link href="/" style={{
                fontFamily: 'Georgia,serif', fontSize: '24px', fontWeight: 800,
                color: '#1A1714', textDecoration: 'none'
            }}>
                Paint<span style={{ color: '#C45B2A' }}>Match</span>
            </Link>

            {/* NAV LINKS */}
            <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
                <Link href="/search" style={linkStyle('/search')}>Find Painters</Link>
                <Link href="/search" style={linkStyle('/gallery')}>Design Gallery</Link>
                <Link href="/post-project" style={linkStyle('/post-project')}>Post Project</Link>
                <Link href="/quotes" style={linkStyle('/quotes')}>Quotes</Link>
                <Link href="/chat" style={linkStyle('/chat')}>💬 Chat</Link>
            </div>

            {/* RIGHT SIDE */}
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>

                {user ? (
                    /* ── LOGGED IN ── */
                    <div style={{ position: 'relative' }}>
                        {/* USER PILL — click to open dropdown */}
                        <div
                            onClick={() => setDropdown(!dropdown)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '10px',
                                background: '#F5EDE3', borderRadius: '100px',
                                padding: '6px 16px 6px 8px', cursor: 'pointer',
                                border: '1.5px solid rgba(26,23,20,0.1)',
                                transition: 'all 0.2s'
                            }}
                        >
                            {/* AVATAR */}
                            <div style={{
                                width: '30px', height: '30px', borderRadius: '50%',
                                background: 'linear-gradient(135deg,#C45B2A,#8a3a1a)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                color: 'white', fontSize: '12px', fontWeight: 700, flexShrink: 0
                            }}>
                                {user.name?.charAt(0).toUpperCase()}
                            </div>

                            {/* NAME */}
                            <span style={{
                                fontSize: '14px', fontWeight: 600, color: '#1A1714'
                            }}>
                                {user.name?.split(' ')[0]}
                            </span>

                            {/* ROLE BADGE */}
                            <span style={{
                                fontSize: '11px', padding: '2px 8px',
                                background: user.role === 'contractor' ? '#E8F0F8' : 'rgba(196,91,42,0.1)',
                                borderRadius: '100px',
                                color: user.role === 'contractor' ? '#2A6B8A' : '#C45B2A',
                                fontWeight: 600
                            }}>
                                {user.role}
                            </span>

                            {/* ARROW */}
                            <span style={{
                                fontSize: '10px', color: '#6B6560',
                                transform: dropdown ? 'rotate(180deg)' : 'rotate(0)',
                                transition: 'transform 0.2s'
                            }}>▼</span>
                        </div>

                        {/* DROPDOWN MENU */}
                        {dropdown && (
                            <div style={{
                                position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                                background: 'white', borderRadius: '14px', padding: '8px',
                                boxShadow: '0 8px 32px rgba(26,23,20,0.14)',
                                border: '1px solid rgba(26,23,20,0.08)',
                                minWidth: '200px', zIndex: 200
                            }}>
                                {/* USER INFO */}
                                <div style={{
                                    padding: '12px 14px 14px',
                                    borderBottom: '1px solid rgba(26,23,20,0.08)',
                                    marginBottom: '6px'
                                }}>
                                    <div style={{ fontSize: '14px', fontWeight: 700 }}>{user.name}</div>
                                    <div style={{ fontSize: '12px', color: '#6B6560', marginTop: '2px' }}>{user.email}</div>
                                </div>

                                {/* MENU ITEMS */}
                                {[
                                    { icon: '🏠', label: 'My Projects', href: '/post-project' },
                                    { icon: '💬', label: 'My Chats', href: '/chat' },
                                    { icon: '💰', label: 'My Quotes', href: '/quotes' },
                                    { icon: '⭐', label: 'My Reviews', href: '/reviews' },
                                ].map(item => (
                                    <Link
                                        key={item.label}
                                        href={item.href}
                                        onClick={() => setDropdown(false)}
                                        style={{
                                            display: 'flex', alignItems: 'center', gap: '10px',
                                            padding: '10px 14px', borderRadius: '8px',
                                            textDecoration: 'none', color: '#1A1714',
                                            fontSize: '14px', transition: 'background 0.15s'
                                        }}
                                        onMouseEnter={e => e.currentTarget.style.background = '#F5EDE3'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                    >
                                        <span>{item.icon}</span>
                                        <span>{item.label}</span>
                                    </Link>
                                ))}

                                {/* DIVIDER */}
                                <div style={{
                                    height: '1px', background: 'rgba(26,23,20,0.08)',
                                    margin: '6px 0'
                                }} />

                                {/* SIGN OUT */}
                                <button
                                    onClick={logout}
                                    style={{
                                        width: '100%', display: 'flex', alignItems: 'center', gap: '10px',
                                        padding: '10px 14px', borderRadius: '8px',
                                        background: 'transparent', border: 'none',
                                        fontSize: '14px', color: '#E53935', cursor: 'pointer',
                                        fontFamily: 'DM Sans,sans-serif', transition: 'background 0.15s'
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#FFF0F0'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                >
                                    <span>🚪</span>
                                    <span>Sign Out</span>
                                </button>
                            </div>
                        )}
                    </div>

                ) : (
                    /* ── NOT LOGGED IN ── */
                    <>
                        <Link href="/login">
                            <button style={{
                                padding: '9px 22px',
                                border: '1.5px solid #1A1714',
                                borderRadius: '100px', background: 'transparent',
                                fontSize: '14px', fontWeight: 500,
                                cursor: 'pointer', fontFamily: 'DM Sans,sans-serif'
                            }}>Sign In</button>
                        </Link>
                        <Link href="/signup">
                            <button style={{
                                padding: '10px 24px', border: 'none',
                                borderRadius: '100px', background: '#C45B2A',
                                color: 'white', fontSize: '14px', fontWeight: 600,
                                cursor: 'pointer', fontFamily: 'DM Sans,sans-serif'
                            }}>Get Started</button>
                        </Link>
                    </>
                )}

            </div>
        </nav>
    )
}