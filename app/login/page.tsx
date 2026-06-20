'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
    const router = useRouter()
    const [role, setRole] = useState<'customer' | 'contractor'>('customer')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPass, setShowPass] = useState(false)

    useEffect(() => {
        const user = localStorage.getItem('user')
        if (user) router.push('/')
    }, [])

    async function handleLogin() {
        if (!email || !password) {
            alert('Please fill in all fields')
            return
        }
        setLoading(true)
        try {
            const res = await fetch('http://localhost:5001/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            })
            const data = await res.json()
            if (!res.ok) {
                alert(data.error || 'Login failed')
                setLoading(false)
                return
            }
            localStorage.setItem('token', data.token)
            localStorage.setItem('user', JSON.stringify(data.user))
            setLoading(false)
            window.location.href = '/'
        } catch (err) {
            alert('Cannot connect to server. Make sure backend is running.')
            setLoading(false)
        }
    }

    return (
        <div style={{
            minHeight: '100vh', background: '#F5EDE3',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: '24px', fontFamily: 'DM Sans, sans-serif'
        }}>
            <div style={{
                background: 'white', borderRadius: '24px', padding: '48px',
                width: '100%', maxWidth: '460px',
                boxShadow: '0 20px 60px rgba(26,23,20,0.12)'
            }}>

                {/* LOGO */}
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <Link href="/" style={{
                        fontFamily: 'Georgia,serif', fontSize: '28px', fontWeight: 800,
                        color: '#1A1714', textDecoration: 'none'
                    }}>
                        Paint<span style={{ color: '#C45B2A' }}>Match</span>
                    </Link>
                    <p style={{ fontSize: '15px', color: '#6B6560', marginTop: '8px' }}>
                        Welcome back! Sign in to continue.
                    </p>
                </div>

                {/* ROLE TOGGLE */}
                <div style={{
                    display: 'grid', gridTemplateColumns: '1fr 1fr',
                    background: '#F5EDE3', borderRadius: '12px',
                    padding: '4px', marginBottom: '28px'
                }}>
                    {(['customer', 'contractor'] as const).map(r => (
                        <button
                            key={r}
                            onClick={() => setRole(r)}
                            style={{
                                padding: '10px', border: 'none', borderRadius: '10px', cursor: 'pointer',
                                fontFamily: 'DM Sans,sans-serif', fontSize: '14px', fontWeight: 600,
                                transition: 'all 0.2s',
                                background: role === r ? 'white' : 'transparent',
                                color: role === r ? '#1A1714' : '#6B6560',
                                boxShadow: role === r ? '0 2px 8px rgba(26,23,20,0.1)' : 'none',
                            }}
                        >
                            {r === 'customer' ? '🏠 Customer' : '👷 Contractor'}
                        </button>
                    ))}
                </div>

                {/* GOOGLE BUTTON */}
                <button
                    onClick={() => alert('Google Auth — connect Firebase!')}
                    style={{
                        width: '100%', padding: '13px', border: '1.5px solid rgba(26,23,20,0.15)',
                        borderRadius: '12px', background: 'white', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                        fontFamily: 'DM Sans,sans-serif', fontSize: '14px', fontWeight: 600,
                        marginBottom: '20px'
                    }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = '#C45B2A'}
                    onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(26,23,20,0.15)'}
                >
                    <svg width="18" height="18" viewBox="0 0 48 48">
                        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
                        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
                        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
                        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
                    </svg>
                    Continue with Google
                </button>

                {/* DIVIDER */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px'
                }}>
                    <div style={{ flex: 1, height: '1px', background: 'rgba(26,23,20,0.1)' }} />
                    <span style={{ fontSize: '13px', color: '#6B6560' }}>or sign in with email</span>
                    <div style={{ flex: 1, height: '1px', background: 'rgba(26,23,20,0.1)' }} />
                </div>

                {/* EMAIL */}
                <div style={{ marginBottom: '16px' }}>
                    <label style={{
                        display: 'block', fontSize: '13px', fontWeight: 600,
                        marginBottom: '6px', color: '#1A1714'
                    }}>Email Address</label>
                    <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        style={{
                            width: '100%', padding: '13px 16px',
                            border: '1.5px solid rgba(26,23,20,0.15)',
                            borderRadius: '12px', fontSize: '14px', outline: 'none',
                            fontFamily: 'DM Sans,sans-serif', background: '#FAF7F2',
                            color: '#1A1714'
                        }}
                        onFocus={e => e.target.style.borderColor = '#C45B2A'}
                        onBlur={e => e.target.style.borderColor = 'rgba(26,23,20,0.15)'}
                    />
                </div>

                {/* PASSWORD */}
                <div style={{ marginBottom: '12px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <label style={{ fontSize: '13px', fontWeight: 600, color: '#1A1714' }}>Password</label>
                        <Link href="#" style={{ fontSize: '13px', color: '#C45B2A', textDecoration: 'none' }}>
                            Forgot password?
                        </Link>
                    </div>
                    <div style={{ position: 'relative' }}>
                        <input
                            type={showPass ? 'text' : 'password'}
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            onKeyDown={e => e.key === 'Enter' && handleLogin()}
                            style={{
                                width: '100%', padding: '13px 48px 13px 16px',
                                border: '1.5px solid rgba(26,23,20,0.15)',
                                borderRadius: '12px', fontSize: '14px', outline: 'none',
                                fontFamily: 'DM Sans,sans-serif', background: '#FAF7F2',
                                color: '#1A1714'
                            }}
                            onFocus={e => e.target.style.borderColor = '#C45B2A'}
                            onBlur={e => e.target.style.borderColor = 'rgba(26,23,20,0.15)'}
                        />
                        <button
                            onClick={() => setShowPass(!showPass)}
                            style={{
                                position: 'absolute', right: '14px', top: '50%',
                                transform: 'translateY(-50%)', background: 'none',
                                border: 'none', cursor: 'pointer', fontSize: '16px', color: '#6B6560'
                            }}
                        >
                            {showPass ? '🙈' : '👁️'}
                        </button>
                    </div>
                </div>

                {/* REMEMBER ME */}
                <div style={{
                    display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px'
                }}>
                    <input
                        type="checkbox" id="remember"
                        style={{ accentColor: '#C45B2A', width: '16px', height: '16px', cursor: 'pointer' }}
                    />
                    <label htmlFor="remember" style={{ fontSize: '13px', color: '#6B6560', cursor: 'pointer' }}>
                        Remember me for 30 days
                    </label>
                </div>

                {/* LOGIN BUTTON */}
                <button
                    onClick={handleLogin}
                    disabled={loading}
                    style={{
                        width: '100%', padding: '14px',
                        background: loading ? '#d4956a' : '#C45B2A',
                        border: 'none', borderRadius: '12px', color: 'white',
                        fontFamily: 'DM Sans,sans-serif', fontSize: '15px',
                        fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
                        marginBottom: '20px'
                    }}
                    onMouseEnter={e => { if (!loading) e.currentTarget.style.background = '#a84a20' }}
                    onMouseLeave={e => { if (!loading) e.currentTarget.style.background = '#C45B2A' }}
                >
                    {loading ? 'Signing in...' : `Sign In as ${role === 'customer' ? 'Customer' : 'Contractor'}`}
                </button>

                {/* SIGNUP LINK */}
                <p style={{ textAlign: 'center', fontSize: '14px', color: '#6B6560' }}>
                    Don't have an account?{' '}
                    <Link href="/signup" style={{ color: '#C45B2A', fontWeight: 600, textDecoration: 'none' }}>
                        Create one free →
                    </Link>
                </p>

                <div style={{
                    marginTop: '28px', paddingTop: '24px',
                    borderTop: '1px solid rgba(26,23,20,0.08)',
                    textAlign: 'center'
                }}>
                    <p style={{ fontSize: '12px', color: '#6B6560', lineHeight: 1.7 }}>
                        By signing in you agree to PaintMatch's{' '}
                        <Link href="#" style={{ color: '#C45B2A', textDecoration: 'none' }}>Terms of Service</Link>
                        {' '}and{' '}
                        <Link href="#" style={{ color: '#C45B2A', textDecoration: 'none' }}>Privacy Policy</Link>
                    </p>
                </div>

            </div>
        </div>
    )
}