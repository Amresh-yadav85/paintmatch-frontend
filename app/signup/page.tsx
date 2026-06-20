'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

export default function SignupPage() {
    const router = useRouter()

    const [role, setRole] = useState<'customer' | 'contractor'>('customer')
    const [step, setStep] = useState(1)
    const [loading, setLoading] = useState(false)
    const [showPass, setShowPass] = useState(false)
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [city, setCity] = useState('')
    const [specialty, setSpecialty] = useState('')
    const [experience, setExperience] = useState('')
    const [pricePerSqft, setPrice] = useState('')
    const [bio, setBio] = useState('')

    useEffect(() => {
        const user = localStorage.getItem('user')
        if (user) router.push('/')
    }, [])

    const passwordStrength = () => {
        if (password.length === 0) return { label: '', color: 'transparent', width: '0%' }
        if (password.length < 6) return { label: 'Weak', color: '#E53935', width: '25%' }
        if (password.length < 10) return { label: 'Fair', color: '#E8A838', width: '55%' }
        if (!/[A-Z]/.test(password) || !/[0-9]/.test(password))
            return { label: 'Good', color: '#2A8A5A', width: '75%' }
        return { label: 'Strong', color: '#1A6A3A', width: '100%' }
    }
    const strength = passwordStrength()

    const inputStyle = {
        width: '100%', padding: '13px 16px',
        border: '1.5px solid rgba(26,23,20,0.15)',
        borderRadius: '12px', fontSize: '14px', outline: 'none',
        fontFamily: 'DM Sans,sans-serif', background: '#FAF7F2',
        color: '#1A1714', boxSizing: 'border-box' as const
    }

    async function handleSubmit() {
        if (!name || !email || !password || !city) {
            alert('Please fill all required fields')
            return
        }
        if (password.length < 6) {
            alert('Password must be at least 6 characters')
            return
        }
        setLoading(true)
        try {
            const res = await fetch('http://localhost:5001/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name, email, phone, password, city, role,
                    ...(role === 'contractor' && { specialty, experience, pricePerSqft, bio })
                })
            })
            const data = await res.json()
            if (!res.ok) {
                alert(data.error || 'Signup failed')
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
            padding: '24px', fontFamily: 'DM Sans,sans-serif'
        }}>
            <div style={{
                background: 'white', borderRadius: '24px', padding: '48px',
                width: '100%', maxWidth: '500px',
                boxShadow: '0 20px 60px rgba(26,23,20,0.12)'
            }}>

                {/* LOGO */}
                <div style={{ textAlign: 'center', marginBottom: '28px' }}>
                    <Link href="/" style={{
                        fontFamily: 'Georgia,serif', fontSize: '28px', fontWeight: 800,
                        color: '#1A1714', textDecoration: 'none'
                    }}>
                        Paint<span style={{ color: '#C45B2A' }}>Match</span>
                    </Link>
                    <p style={{ fontSize: '15px', color: '#6B6560', marginTop: '8px' }}>
                        Create your free account in 2 minutes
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
                            onClick={() => { setRole(r); setStep(1) }}
                            style={{
                                padding: '10px', border: 'none', borderRadius: '10px', cursor: 'pointer',
                                fontFamily: 'DM Sans,sans-serif', fontSize: '14px', fontWeight: 600,
                                background: role === r ? 'white' : 'transparent',
                                color: role === r ? '#1A1714' : '#6B6560',
                                boxShadow: role === r ? '0 2px 8px rgba(26,23,20,0.1)' : 'none',
                            }}
                        >
                            {r === 'customer' ? '🏠 I need painting' : '👷 I am a contractor'}
                        </button>
                    ))}
                </div>

                {/* STEP 1 — BASIC INFO */}
                {step === 1 && (
                    <>
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                                Full Name <span style={{ color: '#C45B2A' }}>*</span>
                            </label>
                            <input
                                value={name} onChange={e => setName(e.target.value)}
                                placeholder="Rahul Sharma" style={inputStyle}
                                onFocus={e => e.target.style.borderColor = '#C45B2A'}
                                onBlur={e => e.target.style.borderColor = 'rgba(26,23,20,0.15)'}
                            />
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                                    Email <span style={{ color: '#C45B2A' }}>*</span>
                                </label>
                                <input
                                    type="email" value={email} onChange={e => setEmail(e.target.value)}
                                    placeholder="you@email.com" style={inputStyle}
                                    onFocus={e => e.target.style.borderColor = '#C45B2A'}
                                    onBlur={e => e.target.style.borderColor = 'rgba(26,23,20,0.15)'}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Phone</label>
                                <input
                                    type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                                    placeholder="+91 98765 43210" style={inputStyle}
                                    onFocus={e => e.target.style.borderColor = '#C45B2A'}
                                    onBlur={e => e.target.style.borderColor = 'rgba(26,23,20,0.15)'}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                                City <span style={{ color: '#C45B2A' }}>*</span>
                            </label>
                            <select
                                value={city} onChange={e => setCity(e.target.value)} style={inputStyle}
                                onFocus={e => e.target.style.borderColor = '#C45B2A'}
                                onBlur={e => e.target.style.borderColor = 'rgba(26,23,20,0.15)'}
                            >
                                <option value="">Select your city...</option>
                                {['Lucknow', 'Delhi', 'Mumbai', 'Bangalore', 'Hyderabad',
                                    'Chennai', 'Pune', 'Kolkata', 'Jaipur', 'Ahmedabad'].map(c => (
                                        <option key={c}>{c}</option>
                                    ))}
                            </select>
                        </div>

                        <div style={{ marginBottom: '8px' }}>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                                Password <span style={{ color: '#C45B2A' }}>*</span>
                            </label>
                            <div style={{ position: 'relative' }}>
                                <input
                                    type={showPass ? 'text' : 'password'}
                                    value={password} onChange={e => setPassword(e.target.value)}
                                    placeholder="Min 6 characters"
                                    style={{ ...inputStyle, paddingRight: '48px' }}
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
                                >{showPass ? '🙈' : '👁️'}</button>
                            </div>
                        </div>

                        {password.length > 0 && (
                            <div style={{ marginBottom: '20px' }}>
                                <div style={{ height: '4px', background: 'rgba(26,23,20,0.08)', borderRadius: '4px', overflow: 'hidden', marginBottom: '4px' }}>
                                    <div style={{ height: '100%', width: strength.width, background: strength.color, borderRadius: '4px', transition: 'all 0.3s' }} />
                                </div>
                                <span style={{ fontSize: '12px', color: strength.color, fontWeight: 600 }}>{strength.label} password</span>
                            </div>
                        )}
                    </>
                )}

                {/* STEP 2 — CONTRACTOR DETAILS */}
                {step === 2 && role === 'contractor' && (
                    <>
                        <div style={{ marginBottom: '16px' }}>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Specialty</label>
                            <select value={specialty} onChange={e => setSpecialty(e.target.value)} style={inputStyle}>
                                <option value="">Select specialty...</option>
                                {['Interior Painting', 'Exterior Painting', 'Texture Finish',
                                    'Waterproofing', 'Wood Polish', 'Wall Murals', 'Full House'].map(s => (
                                        <option key={s}>{s}</option>
                                    ))}
                            </select>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '16px' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Years Experience</label>
                                <input type="number" value={experience} onChange={e => setExperience(e.target.value)} placeholder="e.g. 8" style={inputStyle} />
                            </div>
                            <div>
                                <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Rate (₹/sqft)</label>
                                <input type="number" value={pricePerSqft} onChange={e => setPrice(e.target.value)} placeholder="e.g. 12" style={inputStyle} />
                            </div>
                        </div>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Bio</label>
                            <textarea
                                value={bio} onChange={e => setBio(e.target.value)}
                                placeholder="Describe your experience..."
                                rows={3} style={{ ...inputStyle, resize: 'vertical' as const }}
                            />
                        </div>
                    </>
                )}

                {/* BUTTON */}
                <button
                    onClick={() => {
                        if (role === 'contractor' && step === 1) {
                            if (!name || !email || !password || !city) {
                                alert('Please fill all required fields')
                                return
                            }
                            setStep(2)
                        } else {
                            handleSubmit()
                        }
                    }}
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
                    {loading ? 'Creating account...' :
                        role === 'contractor' && step === 1 ? 'Next →' :
                            '🎉 Create My Account'}
                </button>

                <p style={{ textAlign: 'center', fontSize: '14px', color: '#6B6560' }}>
                    Already have an account?{' '}
                    <Link href="/login" style={{ color: '#C45B2A', fontWeight: 600, textDecoration: 'none' }}>
                        Sign in →
                    </Link>
                </p>

            </div>
        </div>
    )
}