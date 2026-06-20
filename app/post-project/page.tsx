'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

const API = 'http://localhost:5001'

export default function PostProjectPage() {
    const router = useRouter()
    const [step, setStep] = useState(1)
    const [projType, setProjType] = useState('')
    const [area, setArea] = useState('')
    const [budget, setBudget] = useState('')
    const [timeline, setTimeline] = useState('')
    const [location, setLocation] = useState('')
    const [accom, setAccom] = useState('no')
    const [desc, setDesc] = useState('')
    const [submitted, setSubmitted] = useState(false)
    const [photos, setPhotos] = useState<File[]>([])
    const [previews, setPreviews] = useState<string[]>([])
    const [submitting, setSubmitting] = useState(false)
    const [errorMsg, setErrorMsg] = useState('')
    const [createdProject, setCreatedProject] = useState<any>(null)

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (!token) {
            alert('Please login first to post a project')
            router.push('/login')
        }
    }, [])

    function handlePhotoSelect(e: React.ChangeEvent<HTMLInputElement>) {
        const files = Array.from(e.target.files || [])
        if (photos.length + files.length > 6) {
            alert('Maximum 6 photos allowed')
            return
        }
        const validFiles = files.filter(f => {
            if (!f.type.startsWith('image/')) {
                alert(`${f.name} is not an image`)
                return false
            }
            if (f.size > 5 * 1024 * 1024) {
                alert(`${f.name} is too large (max 5MB)`)
                return false
            }
            return true
        })
        setPhotos(prev => [...prev, ...validFiles])
        setPreviews(prev => [...prev, ...validFiles.map(f => URL.createObjectURL(f))])
    }

    function removePhoto(index: number) {
        setPhotos(prev => prev.filter((_, i) => i !== index))
        setPreviews(prev => prev.filter((_, i) => i !== index))
    }

    const inputStyle = {
        width: '100%', padding: '12px 16px',
        border: '1.5px solid rgba(26,23,20,0.15)',
        borderRadius: '12px', fontSize: '14px', outline: 'none',
        fontFamily: 'DM Sans,sans-serif', background: '#FAF7F2',
        color: '#1A1714', boxSizing: 'border-box' as const
    }

    async function handleSubmit() {
        const token = localStorage.getItem('token')
        if (!token) {
            alert('Please login first')
            router.push('/login')
            return
        }

        if (!location.trim()) {
            setErrorMsg('Location is required')
            return
        }

        setSubmitting(true)
        setErrorMsg('')

        try {
            const title = `${projType ? projType.charAt(0).toUpperCase() + projType.slice(1) : 'Painting'} Project`

            const formData = new FormData()
            formData.append('title', title)
            formData.append('description', desc)
            if (area) formData.append('area', area)
            formData.append('budget', budget)
            formData.append('location', location)
            formData.append('timeline', timeline)
            formData.append('accommodation', accom)

            photos.forEach(photo => {
                formData.append('photos', photo)
            })

            const res = await fetch(`${API}/api/projects`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: formData
            })

            const data = await res.json()

            if (!res.ok) {
                setErrorMsg(data.error || 'Failed to post project')
                setSubmitting(false)
                return
            }

            setCreatedProject(data.project)
            setSubmitted(true)
            setSubmitting(false)

        } catch (err) {
            console.error(err)
            setErrorMsg('Cannot connect to server. Make sure backend is running.')
            setSubmitting(false)
        }
    }

    if (submitted) return (
        <div style={{
            minHeight: '100vh', background: '#F5EDE3',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'DM Sans,sans-serif'
        }}>
            <div style={{
                background: 'white', borderRadius: '24px', padding: '56px 48px',
                textAlign: 'center', maxWidth: '440px', width: '90%',
                boxShadow: '0 20px 60px rgba(26,23,20,0.12)'
            }}>
                <div style={{ fontSize: '64px', marginBottom: '20px' }}>🎉</div>
                <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '28px', fontWeight: 800, marginBottom: '10px' }}>
                    Project Posted!
                </h2>
                <p style={{ fontSize: '15px', color: '#6B6560', lineHeight: 1.7, marginBottom: '12px' }}>
                    Your project is live. Contractors near you will send quotes within 2 hours.
                </p>
                {createdProject && (
                    <div style={{
                        background: '#F5EDE3', borderRadius: '12px', padding: '14px',
                        marginBottom: '20px', textAlign: 'left', fontSize: '13px'
                    }}>
                        <div style={{ fontWeight: 700, marginBottom: '6px' }}>{createdProject.title}</div>
                        <div style={{ color: '#6B6560' }}>Project ID: #{createdProject.id}</div>
                        <div style={{ color: '#6B6560' }}>📍 {createdProject.location}</div>
                    </div>
                )}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <Link href="/quotes">
                        <button style={{
                            width: '100%', padding: '13px', background: '#C45B2A',
                            border: 'none', borderRadius: '12px', color: 'white',
                            fontFamily: 'DM Sans,sans-serif', fontSize: '15px',
                            fontWeight: 600, cursor: 'pointer'
                        }}>View Quotes →</button>
                    </Link>
                    <Link href="/">
                        <button style={{
                            width: '100%', padding: '13px', background: 'transparent',
                            border: '1.5px solid rgba(26,23,20,0.2)', borderRadius: '12px',
                            fontFamily: 'DM Sans,sans-serif', fontSize: '14px', cursor: 'pointer'
                        }}>← Back to Home</button>
                    </Link>
                </div>
            </div>
        </div>
    )

    return (
        <div style={{ minHeight: '100vh', background: '#FAF7F2', fontFamily: 'DM Sans,sans-serif', paddingTop: '90px' }}>
            <div style={{ maxWidth: '680px', margin: '0 auto', padding: '40px 48px' }}>

                <div style={{ marginBottom: '32px' }}>
                    <div style={{ fontSize: '13px', color: '#6B6560', marginBottom: '8px' }}>
                        <Link href="/" style={{ color: '#C45B2A', textDecoration: 'none' }}>Home</Link>
                        {' › '}Post a Project
                    </div>
                    <h1 style={{ fontFamily: 'Georgia,serif', fontSize: '36px', fontWeight: 800, marginBottom: '6px' }}>
                        Post Your Project
                    </h1>
                    <p style={{ fontSize: '15px', color: '#6B6560' }}>
                        Fill in the details and get quotes from verified contractors within 2 hours.
                    </p>
                </div>

                {errorMsg && (
                    <div style={{
                        background: '#FFF0F0', border: '1.5px solid #E53935',
                        borderRadius: '12px', padding: '14px 18px', marginBottom: '20px',
                        color: '#E53935', fontSize: '14px'
                    }}>⚠️ {errorMsg}</div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '32px' }}>
                    {[1, 2, 3].map(s => (
                        <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: s < 3 ? 1 : undefined }}>
                            <div style={{
                                width: '32px', height: '32px', borderRadius: '50%',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '13px', fontWeight: 700, flexShrink: 0,
                                background: step >= s ? '#C45B2A' : 'rgba(26,23,20,0.08)',
                                color: step >= s ? 'white' : '#6B6560',
                            }}>{step > s ? '✓' : s}</div>
                            <span style={{ fontSize: '13px', color: step === s ? '#1A1714' : '#6B6560', fontWeight: step === s ? 600 : 400 }}>
                                {s === 1 ? 'Project Type' : s === 2 ? 'Details' : 'Confirm'}
                            </span>
                            {s < 3 && <div style={{ flex: 1, height: '1px', background: 'rgba(26,23,20,0.12)' }} />}
                        </div>
                    ))}
                </div>

                <div style={{ background: 'white', borderRadius: '20px', padding: '32px', border: '1px solid rgba(26,23,20,0.08)' }}>

                    {step === 1 && (
                        <>
                            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px' }}>What type of painting do you need?</h3>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '24px' }}>
                                {[
                                    { val: 'interior', icon: '🏠', label: 'Interior Painting', desc: 'Rooms, halls, bedrooms' },
                                    { val: 'exterior', icon: '🏡', label: 'Exterior Painting', desc: 'Outside walls, gates' },
                                    { val: 'texture', icon: '🎨', label: 'Texture Finish', desc: 'Italian, sand, 3D effects' },
                                    { val: 'waterproof', icon: '💧', label: 'Waterproofing', desc: 'Roof, bathroom, walls' },
                                    { val: 'wood', icon: '🪵', label: 'Wood Polish', desc: 'Doors, furniture, cabinets' },
                                    { val: 'full', icon: '🏗️', label: 'Full House', desc: 'Interior + Exterior' },
                                ].map(t => (
                                    <div
                                        key={t.val}
                                        onClick={() => setProjType(t.val)}
                                        style={{
                                            padding: '16px', border: projType === t.val ? '2px solid #C45B2A' : '1.5px solid rgba(26,23,20,0.12)',
                                            borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s',
                                            background: projType === t.val ? 'rgba(196,91,42,0.04)' : 'white'
                                        }}
                                    >
                                        <div style={{ fontSize: '24px', marginBottom: '8px' }}>{t.icon}</div>
                                        <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '3px' }}>{t.label}</div>
                                        <div style={{ fontSize: '12px', color: '#6B6560' }}>{t.desc}</div>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}

                    {step === 2 && (
                        <>
                            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px' }}>Project Details</h3>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                                            Area (sqft)
                                        </label>
                                        <input value={area} onChange={e => setArea(e.target.value)} placeholder="e.g. 1800" style={inputStyle} />
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                                            Budget (₹)
                                        </label>
                                        <select value={budget} onChange={e => setBudget(e.target.value)} style={inputStyle}>
                                            <option value="">Select range...</option>
                                            {['Under ₹20,000', '₹20,000–₹40,000', '₹40,000–₹80,000', '₹80,000–₹1,50,000', 'Above ₹1,50,000'].map(b => (
                                                <option key={b} value={b}>{b}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Timeline</label>
                                        <select value={timeline} onChange={e => setTimeline(e.target.value)} style={inputStyle}>
                                            <option value="">When to start?</option>
                                            {['ASAP (within 3 days)', 'This week', 'Next week', 'This month', 'Flexible'].map(t => (
                                                <option key={t} value={t}>{t}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                                            City / Location <span style={{ color: '#C45B2A' }}>*</span>
                                        </label>
                                        <input value={location} onChange={e => setLocation(e.target.value)} placeholder="e.g. Hazratganj, Lucknow" style={inputStyle} />
                                    </div>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                                        Accommodation for workers?
                                    </label>
                                    <div style={{ display: 'flex', gap: '12px' }}>
                                        {[{ val: 'yes', label: '✓ Yes, available' }, { val: 'no', label: '✗ No, not available' }].map(o => (
                                            <button key={o.val} onClick={() => setAccom(o.val)} style={{
                                                flex: 1, padding: '10px', border: accom === o.val ? '2px solid #C45B2A' : '1.5px solid rgba(26,23,20,0.15)',
                                                borderRadius: '10px', background: accom === o.val ? 'rgba(196,91,42,0.06)' : 'white',
                                                fontFamily: 'DM Sans,sans-serif', fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                                                color: accom === o.val ? '#C45B2A' : '#6B6560'
                                            }}>{o.label}</button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Additional Notes</label>
                                    <textarea
                                        value={desc} onChange={e => setDesc(e.target.value)}
                                        placeholder="Describe any specific requirements, color preferences, problem areas..."
                                        rows={3}
                                        style={{ ...inputStyle, resize: 'vertical' as const, lineHeight: 1.6 }}
                                    />
                                </div>

                                {/* ── PHOTO UPLOAD BOX ── */}
                                <div>
                                    <label style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>
                                        Photos of Your Home <span style={{ color: '#6B6560', fontWeight: 400 }}>(optional, max 6)</span>
                                    </label>

                                    <div
                                        onClick={() => document.getElementById('homePhotoInput')?.click()}
                                        style={{
                                            border: '2px dashed rgba(196,91,42,0.3)', borderRadius: '12px',
                                            padding: '24px', textAlign: 'center', cursor: 'pointer',
                                            background: 'rgba(196,91,42,0.03)'
                                        }}
                                    >
                                        <div style={{ fontSize: '28px', marginBottom: '8px' }}>📷</div>
                                        <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '4px' }}>Click to add photos</div>
                                        <div style={{ fontSize: '12px', color: '#6B6560' }}>JPG, PNG up to 5MB each</div>
                                        <input
                                            id="homePhotoInput"
                                            type="file"
                                            accept="image/*"
                                            multiple
                                            style={{ display: 'none' }}
                                            onChange={handlePhotoSelect}
                                        />
                                    </div>

                                    {previews.length > 0 && (
                                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px', marginTop: '12px' }}>
                                            {previews.map((url, i) => (
                                                <div key={i} style={{ position: 'relative', borderRadius: '10px', overflow: 'hidden' }}>
                                                    <img src={url} alt={`Photo ${i + 1}`} style={{ width: '100%', height: '90px', objectFit: 'cover', display: 'block' }} />
                                                    <button
                                                        onClick={() => removePhoto(i)}
                                                        style={{
                                                            position: 'absolute', top: '4px', right: '4px',
                                                            width: '22px', height: '22px', borderRadius: '50%',
                                                            background: 'rgba(0,0,0,0.6)', color: 'white',
                                                            border: 'none', cursor: 'pointer', fontSize: '13px',
                                                            display: 'flex', alignItems: 'center', justifyContent: 'center'
                                                        }}
                                                    >×</button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                                {/* ── END PHOTO UPLOAD BOX ── */}

                            </div>
                        </>
                    )}

                    {step === 3 && (
                        <>
                            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px' }}>Confirm & Post</h3>
                            <div style={{ background: '#F5EDE3', borderRadius: '14px', padding: '20px', marginBottom: '20px' }}>
                                {[
                                    { label: 'Project Type', val: projType || '—' },
                                    { label: 'Area', val: area ? `${area} sqft` : '—' },
                                    { label: 'Budget', val: budget || '—' },
                                    { label: 'Timeline', val: timeline || '—' },
                                    { label: 'Location', val: location || '—' },
                                    { label: 'Accommodation', val: accom === 'yes' ? 'Yes, available' : 'Not available' },
                                    { label: 'Photos', val: photos.length > 0 ? `${photos.length} photo(s) attached` : 'No photos' },
                                ].map(row => (
                                    <div key={row.label} style={{
                                        display: 'flex', justifyContent: 'space-between',
                                        fontSize: '14px', padding: '8px 0',
                                        borderBottom: '1px solid rgba(26,23,20,0.08)'
                                    }}>
                                        <span style={{ color: '#6B6560' }}>{row.label}</span>
                                        <span style={{ fontWeight: 600, textTransform: 'capitalize' }}>{row.val}</span>
                                    </div>
                                ))}
                            </div>
                            <div style={{
                                background: '#E8F5EE', borderRadius: '12px',
                                padding: '14px', display: 'flex', gap: '10px', marginBottom: '8px'
                            }}>
                                <span style={{ fontSize: '18px' }}>💡</span>
                                <div style={{ fontSize: '13px', color: '#6B6560', lineHeight: 1.6 }}>
                                    Your project will be visible to verified contractors near <strong>{location || 'your location'}</strong>.
                                    Expect 2–5 quotes within 2 hours.
                                </div>
                            </div>
                        </>
                    )}

                    <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
                        {step > 1 && (
                            <button onClick={() => setStep(step - 1)} style={{
                                flex: 1, padding: '13px', border: '1.5px solid rgba(26,23,20,0.2)',
                                borderRadius: '12px', background: 'transparent',
                                fontFamily: 'DM Sans,sans-serif', fontSize: '15px',
                                fontWeight: 600, cursor: 'pointer'
                            }}>← Back</button>
                        )}
                        <button
                            onClick={() => {
                                if (step === 2 && !location.trim()) {
                                    setErrorMsg('Please enter your city/location')
                                    return
                                }
                                setErrorMsg('')
                                step < 3 ? setStep(step + 1) : handleSubmit()
                            }}
                            disabled={submitting}
                            style={{
                                flex: 2, padding: '13px',
                                background: submitting ? '#d4956a' : '#C45B2A',
                                border: 'none', borderRadius: '12px', color: 'white',
                                fontFamily: 'DM Sans,sans-serif', fontSize: '15px',
                                fontWeight: 600, cursor: submitting ? 'not-allowed' : 'pointer'
                            }}
                        >
                            {submitting ? 'Posting...' : step === 3 ? '🚀 Post Project Free' : 'Next →'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}