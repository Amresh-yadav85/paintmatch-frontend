'use client'
import { useState } from 'react'
import Link from 'next/link'

const contractor = {
    id: 1,
    initials: 'RK',
    name: 'Ramesh Kumar Painters',
    specialty: 'Interior & Texture Specialist',
    city: 'Lucknow, Uttar Pradesh',
    rating: 4.9,
    reviews: 156,
    jobs: 156,
    experience: 15,
    price: 12,
    responseTime: '30 min',
    verified: true,
    bio: `15+ years of experience in premium interior painting, Italian texture finishes, and designer wall effects. I have worked on 150+ homes across Lucknow and surrounding areas. My team of 6 trained painters ensures every project is completed on time, with zero mess and perfect finish.`,
    services: ['Interior Painting', 'Exterior Painting', 'Texture Finish', 'Waterproofing', 'Wood Polish', 'Designer Walls'],
    brands: ['Asian Paints', 'Berger', 'Nerolac', 'Dulux'],
    gallery: [
        { color: 'linear-gradient(135deg,#d4956a,#c26040)', label: 'Living Room Texture' },
        { color: 'linear-gradient(135deg,#2A6B8A,#1a3a4a)', label: 'Feature Wall' },
        { color: 'linear-gradient(135deg,#c8a882,#a07850)', label: 'Bedroom Finish' },
        { color: 'linear-gradient(135deg,#4A8A5A,#2a5a3a)', label: 'Kitchen' },
        { color: 'linear-gradient(135deg,#8A5A2A,#5a3a1a)', label: 'Exterior' },
        { color: 'linear-gradient(135deg,#C45B2A,#8a3a1a)', label: 'Kids Room' },
    ],
    reviews_list: [
        { name: 'Aarav Sharma', initColor: '#2A6B8A', rating: 5, date: '12 Nov 2025', text: 'Absolutely brilliant work! Painted our 3BHK in 3 days. Texture in living room is flawless. Team was punctual and cleaned up every day.', project: '3BHK Interior · ₹36,000' },
        { name: 'Priya Mehta', initColor: '#8A5A2A', rating: 5, date: '28 Oct 2025', text: 'Perfect finish on our new apartment. Color suggestions were spot on. No hidden charges — very professional!', project: '2BHK Interior · ₹22,000' },
        { name: 'Vikram Kapoor', initColor: '#4A8A5A', rating: 4, date: '14 Oct 2025', text: 'Good work overall. Exterior came out well. Small touch-up issue was fixed quickly when I raised it. Good communication.', project: 'Exterior · ₹48,000' },
    ]
}

export default function ContractorProfile() {
    const [activeTab, setActiveTab] = useState<'portfolio' | 'reviews' | 'about'>('portfolio')
    const [showContact, setShowContact] = useState(false)

    const tabStyle = (t: string) => ({
        padding: '12px 24px', border: 'none', background: 'transparent',
        fontFamily: 'DM Sans,sans-serif', fontSize: '14px', fontWeight: 600,
        cursor: 'pointer', transition: 'all 0.2s',
        borderBottom: activeTab === t ? '2px solid #C45B2A' : '2px solid transparent',
        color: activeTab === t ? '#C45B2A' : '#6B6560',
    })

    return (
        <div style={{ minHeight: '100vh', background: '#FAF7F2', fontFamily: 'DM Sans,sans-serif' }}>

            {/* NAVBAR */}
            <nav style={{
                position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '18px 48px',
                background: 'rgba(250,247,242,0.95)', backdropFilter: 'blur(12px)',
                borderBottom: '1px solid rgba(26,23,20,0.08)'
            }}>
                <Link href="/" style={{
                    fontFamily: 'Georgia,serif', fontSize: '24px', fontWeight: 800,
                    color: '#1A1714', textDecoration: 'none'
                }}>Paint<span style={{ color: '#C45B2A' }}>Match</span></Link>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <Link href="/login"><button style={{ padding: '9px 22px', border: '1.5px solid #1A1714', borderRadius: '100px', background: 'transparent', fontSize: '14px', fontWeight: 500, cursor: 'pointer' }}>Sign In</button></Link>
                    <Link href="/post-project"><button style={{ padding: '10px 24px', border: 'none', borderRadius: '100px', background: '#C45B2A', color: 'white', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>Post Project</button></Link>
                </div>
            </nav>

            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '100px 48px 60px' }}>

                {/* BREADCRUMB */}
                <div style={{ fontSize: '13px', color: '#6B6560', marginBottom: '24px' }}>
                    <Link href="/" style={{ color: '#C45B2A', textDecoration: 'none' }}>Home</Link>
                    {' › '}
                    <Link href="/search" style={{ color: '#C45B2A', textDecoration: 'none' }}>Contractors</Link>
                    {' › '}{contractor.name}
                </div>

                {/* PROFILE HEADER */}
                <div style={{
                    background: 'white', borderRadius: '20px', padding: '36px',
                    border: '1px solid rgba(26,23,20,0.08)',
                    display: 'grid', gridTemplateColumns: 'auto 1fr auto',
                    gap: '28px', alignItems: 'start', marginBottom: '24px'
                }}>
                    {/* AVATAR */}
                    <div style={{
                        width: '100px', height: '100px', borderRadius: '50%',
                        background: 'linear-gradient(135deg,#C45B2A,#8a3a1a)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontFamily: 'Georgia,serif', fontSize: '32px', fontWeight: 800, color: 'white',
                        flexShrink: 0
                    }}>{contractor.initials}</div>

                    {/* INFO */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '6px', flexWrap: 'wrap' }}>
                            <h1 style={{ fontFamily: 'Georgia,serif', fontSize: '28px', fontWeight: 800 }}>{contractor.name}</h1>
                            {contractor.verified && (
                                <span style={{
                                    display: 'inline-flex', alignItems: 'center', gap: '4px',
                                    padding: '4px 12px', background: '#E8F5EE',
                                    borderRadius: '100px', fontSize: '12px', color: '#1A8A4A', fontWeight: 600
                                }}>✓ Verified Pro</span>
                            )}
                            <span style={{
                                padding: '4px 12px', background: 'rgba(196,91,42,0.1)',
                                borderRadius: '100px', fontSize: '12px', color: '#C45B2A', fontWeight: 600
                            }}>🏅 Top Rated</span>
                        </div>

                        <p style={{ fontSize: '15px', color: '#6B6560', marginBottom: '12px' }}>
                            {contractor.specialty} · 📍 {contractor.city}
                        </p>

                        {/* RATING */}
                        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <span style={{ color: '#E8A838', fontSize: '16px' }}>★★★★★</span>
                                <span style={{ fontSize: '16px', fontWeight: 700 }}>{contractor.rating}</span>
                                <span style={{ fontSize: '14px', color: '#6B6560' }}>({contractor.reviews} reviews)</span>
                            </div>
                            <div style={{ width: '1px', height: '20px', background: 'rgba(26,23,20,0.1)' }} />
                            <span style={{ fontSize: '14px', color: '#6B6560' }}>🏠 {contractor.jobs} projects</span>
                            <div style={{ width: '1px', height: '20px', background: 'rgba(26,23,20,0.1)' }} />
                            <span style={{ fontSize: '14px', color: '#6B6560' }}>⏱ {contractor.experience} yrs experience</span>
                            <div style={{ width: '1px', height: '20px', background: 'rgba(26,23,20,0.1)' }} />
                            <span style={{ fontSize: '14px', color: '#6B6560' }}>💬 Replies in {contractor.responseTime}</span>
                        </div>

                        {/* SERVICE TAGS */}
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '14px' }}>
                            {contractor.services.map(s => (
                                <span key={s} style={{
                                    padding: '4px 12px', background: '#F5EDE3',
                                    borderRadius: '100px', fontSize: '12px', color: '#6B6560'
                                }}>{s}</span>
                            ))}
                        </div>
                    </div>

                    {/* PRICE + CTA */}
                    <div style={{
                        textAlign: 'right', display: 'flex',
                        flexDirection: 'column', gap: '12px', alignItems: 'flex-end', flexShrink: 0
                    }}>
                        <div style={{
                            background: '#F5EDE3', borderRadius: '14px',
                            padding: '16px 20px', textAlign: 'center'
                        }}>
                            <div style={{ fontSize: '12px', color: '#6B6560' }}>Starting from</div>
                            <div style={{ fontFamily: 'Georgia,serif', fontSize: '32px', fontWeight: 800, color: '#C45B2A', lineHeight: 1 }}>₹{contractor.price}</div>
                            <div style={{ fontSize: '13px', color: '#6B6560' }}>per sqft</div>
                        </div>
                        <Link href="/quotes" style={{ width: '100%' }}>
                            <button style={{
                                width: '100%', padding: '13px 28px', background: '#C45B2A',
                                border: 'none', borderRadius: '12px', color: 'white',
                                fontFamily: 'DM Sans,sans-serif', fontSize: '14px',
                                fontWeight: 600, cursor: 'pointer'
                            }}>Get Free Quote</button>
                        </Link>
                        <button
                            onClick={() => setShowContact(!showContact)}
                            style={{
                                width: '100%', padding: '12px 28px', background: 'transparent',
                                border: '1.5px solid rgba(26,23,20,0.2)', borderRadius: '12px',
                                fontFamily: 'DM Sans,sans-serif', fontSize: '14px',
                                fontWeight: 500, cursor: 'pointer'
                            }}
                        >💬 Send Message</button>
                    </div>
                </div>

                {/* CONTACT POPUP */}
                {showContact && (
                    <div style={{
                        background: 'white', borderRadius: '16px', padding: '24px',
                        border: '1.5px solid #C45B2A', marginBottom: '24px'
                    }}>
                        <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px' }}>Send a Message</h3>
                        <textarea
                            placeholder="Hi Ramesh, I need interior painting for my 3BHK..."
                            rows={3}
                            style={{
                                width: '100%', padding: '12px', border: '1.5px solid rgba(26,23,20,0.15)',
                                borderRadius: '10px', fontFamily: 'DM Sans,sans-serif', fontSize: '14px',
                                outline: 'none', resize: 'vertical', background: '#FAF7F2', marginBottom: '12px'
                            }}
                        />
                        <div style={{ display: 'flex', gap: '10px' }}>
                            <Link href="/chat" style={{ flex: 1 }}>
                                <button style={{
                                    width: '100%', padding: '11px', background: '#C45B2A', border: 'none',
                                    borderRadius: '10px', color: 'white', fontFamily: 'DM Sans,sans-serif',
                                    fontSize: '14px', fontWeight: 600, cursor: 'pointer'
                                }}>Send & Open Chat →</button>
                            </Link>
                            <button
                                onClick={() => setShowContact(false)}
                                style={{
                                    padding: '11px 20px', border: '1.5px solid rgba(26,23,20,0.15)',
                                    borderRadius: '10px', background: 'transparent', cursor: 'pointer',
                                    fontFamily: 'DM Sans,sans-serif', fontSize: '14px'
                                }}
                            >Cancel</button>
                        </div>
                    </div>
                )}

                {/* STATS BAR */}
                <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
                    gap: '16px', marginBottom: '24px'
                }}>
                    {[
                        { icon: '⭐', val: '4.9/5', label: 'Rating' },
                        { icon: '🏠', val: '156', label: 'Projects Done' },
                        { icon: '📅', val: '15 yrs', label: 'Experience' },
                        { icon: '💰', val: '₹12/sqft', label: 'Starting Price' },
                    ].map(s => (
                        <div key={s.label} style={{
                            background: 'white', borderRadius: '14px', padding: '18px',
                            border: '1px solid rgba(26,23,20,0.08)', textAlign: 'center'
                        }}>
                            <div style={{ fontSize: '24px', marginBottom: '6px' }}>{s.icon}</div>
                            <div style={{ fontFamily: 'Georgia,serif', fontSize: '20px', fontWeight: 800 }}>{s.val}</div>
                            <div style={{ fontSize: '12px', color: '#6B6560', marginTop: '3px' }}>{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* TABS */}
                <div style={{
                    background: 'white', borderRadius: '20px',
                    border: '1px solid rgba(26,23,20,0.08)', overflow: 'hidden'
                }}>
                    <div style={{
                        display: 'flex', borderBottom: '1px solid rgba(26,23,20,0.08)',
                        padding: '0 24px'
                    }}>
                        <button style={tabStyle('portfolio')} onClick={() => setActiveTab('portfolio')}>🖼 Portfolio</button>
                        <button style={tabStyle('reviews')} onClick={() => setActiveTab('reviews')}>⭐ Reviews ({contractor.reviews})</button>
                        <button style={tabStyle('about')} onClick={() => setActiveTab('about')}>ℹ About</button>
                    </div>

                    <div style={{ padding: '32px' }}>

                        {/* PORTFOLIO TAB */}
                        {activeTab === 'portfolio' && (
                            <>
                                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '20px' }}>Recent Work</h3>
                                <div style={{
                                    display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px'
                                }}>
                                    {contractor.gallery.map((item, i) => (
                                        <div key={i} style={{
                                            borderRadius: '14px', overflow: 'hidden', cursor: 'pointer',
                                            transition: 'transform 0.2s'
                                        }}
                                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                        >
                                            <div style={{
                                                height: '160px', background: item.color,
                                                display: 'flex', alignItems: 'flex-end', padding: '14px'
                                            }}>
                                                <span style={{
                                                    background: 'rgba(255,255,255,0.9)', borderRadius: '8px',
                                                    padding: '4px 10px', fontSize: '12px', fontWeight: 600
                                                }}>{item.label}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}

                        {/* REVIEWS TAB */}
                        {activeTab === 'reviews' && (
                            <>
                                {/* RATING SUMMARY */}
                                <div style={{
                                    display: 'grid', gridTemplateColumns: 'auto 1fr',
                                    gap: '32px', alignItems: 'center', marginBottom: '28px',
                                    background: '#F5EDE3', borderRadius: '14px', padding: '24px'
                                }}>
                                    <div style={{ textAlign: 'center' }}>
                                        <div style={{ fontFamily: 'Georgia,serif', fontSize: '56px', fontWeight: 800, color: '#1A1714', lineHeight: 1 }}>4.9</div>
                                        <div style={{ color: '#E8A838', fontSize: '20px', margin: '6px 0' }}>★★★★★</div>
                                        <div style={{ fontSize: '13px', color: '#6B6560' }}>156 reviews</div>
                                    </div>
                                    <div>
                                        {[5, 4, 3, 2, 1].map((star, i) => (
                                            <div key={star} style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                                                <span style={{ fontSize: '13px', color: '#6B6560', width: '16px' }}>{star}</span>
                                                <div style={{ flex: 1, height: '8px', background: 'rgba(26,23,20,0.08)', borderRadius: '4px', overflow: 'hidden' }}>
                                                    <div style={{
                                                        height: '100%', background: '#E8A838', borderRadius: '4px',
                                                        width: ['85%', '10%', '3%', '1%', '0%'][i]
                                                    }} />
                                                </div>
                                                <span style={{ fontSize: '12px', color: '#6B6560', width: '28px' }}>{[133, 16, 5, 2, 0][i]}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* REVIEW CARDS */}
                                {contractor.reviews_list.map((rev, i) => (
                                    <div key={i} style={{
                                        borderBottom: '1px solid rgba(26,23,20,0.07)',
                                        paddingBottom: '24px', marginBottom: '24px'
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                                <div style={{
                                                    width: '44px', height: '44px', borderRadius: '50%',
                                                    background: `linear-gradient(135deg,${rev.initColor},#1a1714)`,
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                    color: 'white', fontSize: '14px', fontWeight: 700, flexShrink: 0
                                                }}>{rev.name.split(' ').map(n => n[0]).join('')}</div>
                                                <div>
                                                    <div style={{ fontSize: '15px', fontWeight: 600 }}>{rev.name}</div>
                                                    <div style={{ fontSize: '12px', color: '#6B6560' }}>{rev.project}</div>
                                                </div>
                                            </div>
                                            <div style={{ textAlign: 'right' }}>
                                                <div style={{ color: '#E8A838', fontSize: '14px' }}>{'★'.repeat(rev.rating)}</div>
                                                <div style={{ fontSize: '12px', color: '#6B6560' }}>{rev.date}</div>
                                            </div>
                                        </div>
                                        <p style={{ fontSize: '14px', color: '#1A1714', lineHeight: 1.75 }}>{rev.text}</p>
                                    </div>
                                ))}

                                <Link href="/reviews" style={{
                                    fontSize: '14px', fontWeight: 600, color: '#C45B2A', textDecoration: 'none'
                                }}>View all 156 reviews →</Link>
                            </>
                        )}

                        {/* ABOUT TAB */}
                        {activeTab === 'about' && (
                            <>
                                <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>About Ramesh Kumar</h3>
                                <p style={{ fontSize: '15px', color: '#6B6560', lineHeight: 1.8, marginBottom: '28px' }}>{contractor.bio}</p>

                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                                    <div>
                                        <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6B6560' }}>Services Offered</h4>
                                        {contractor.services.map(s => (
                                            <div key={s} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0', borderBottom: '1px solid rgba(26,23,20,0.06)' }}>
                                                <span style={{ color: '#C45B2A' }}>✓</span>
                                                <span style={{ fontSize: '14px' }}>{s}</span>
                                            </div>
                                        ))}
                                    </div>
                                    <div>
                                        <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6B6560' }}>Paint Brands Used</h4>
                                        {contractor.brands.map(b => (
                                            <div key={b} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 0', borderBottom: '1px solid rgba(26,23,20,0.06)' }}>
                                                <span style={{ color: '#2A6B8A' }}>🎨</span>
                                                <span style={{ fontSize: '14px' }}>{b}</span>
                                            </div>
                                        ))}
                                        <div style={{ marginTop: '20px' }}>
                                            <h4 style={{ fontSize: '14px', fontWeight: 700, marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#6B6560' }}>Working Hours</h4>
                                            <div style={{ fontSize: '14px', color: '#6B6560', lineHeight: 1.8 }}>
                                                <div>Mon – Sat: 8:00 AM – 7:00 PM</div>
                                                <div>Sunday: By appointment</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* BOTTOM CTA */}
                <div style={{
                    background: '#1A1714', borderRadius: '20px',
                    padding: '32px', marginTop: '24px',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}>
                    <div>
                        <div style={{ fontFamily: 'Georgia,serif', fontSize: '22px', fontWeight: 800, color: 'white', marginBottom: '6px' }}>
                            Ready to hire Ramesh?
                        </div>
                        <div style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>
                            Get a free quote in under 30 minutes
                        </div>
                    </div>
                    <div style={{ display: 'flex', gap: '12px' }}>
                        <Link href="/chat">
                            <button style={{ padding: '13px 28px', border: '1.5px solid rgba(255,255,255,0.3)', borderRadius: '12px', background: 'transparent', color: 'white', fontFamily: 'DM Sans,sans-serif', fontSize: '14px', fontWeight: 500, cursor: 'pointer' }}>💬 Chat First</button>
                        </Link>
                        <Link href="/quotes">
                            <button style={{ padding: '13px 28px', background: '#C45B2A', border: 'none', borderRadius: '12px', color: 'white', fontFamily: 'DM Sans,sans-serif', fontSize: '14px', fontWeight: 600, cursor: 'pointer' }}>Get Free Quote →</button>
                        </Link>
                    </div>
                </div>

            </div>
        </div>
    )
}