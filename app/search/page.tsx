'use client'
import { useState } from 'react'
import Link from 'next/link'

const contractors = [
    { id: 1, init: 'RK', name: 'Ramesh Kumar Painters', spec: 'Interior & Texture · Lucknow', rating: 4.9, jobs: 156, price: 12, dist: '3.2', color: '#C45B2A', tags: ['Interior', 'Texture', 'Asian Paints'], featured: true },
    { id: 2, init: 'SP', name: 'Suresh Painting Works', spec: 'Exterior & Waterproofing · Delhi', rating: 4.8, jobs: 203, price: 15, dist: '6.8', color: '#2A6B8A', tags: ['Exterior', 'Waterproofing'], featured: false },
    { id: 3, init: 'AV', name: 'Anil Home Painters', spec: 'Interior & Wood Polish · Mumbai', rating: 4.7, jobs: 98, price: 9, dist: '4.1', color: '#4A8A5A', tags: ['Interior', 'Wood Polish'], featured: false },
    { id: 4, init: 'PS', name: 'Priya Designer Walls', spec: 'Murals & Feature Walls · Pune', rating: 5.0, jobs: 67, price: 25, dist: '8.5', color: '#8A5A2A', tags: ['Murals', 'Designer', '3D Effects'], featured: false },
]

export default function SearchPage() {
    const [search, setSearch] = useState('')
    const [sort, setSort] = useState('Best Match')

    const filtered = contractors.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.spec.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div style={{ minHeight: '100vh', background: '#FAF7F2', fontFamily: 'DM Sans,sans-serif', paddingTop: '80px' }}>

            {/* SEARCH BAR */}
            <div style={{ background: '#F5EDE3', padding: '24px 48px', borderBottom: '1px solid rgba(26,23,20,0.08)' }}>
                <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'flex', gap: '12px' }}>
                    <input
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        placeholder="Search painters, cities, services..."
                        style={{
                            flex: 1, padding: '12px 20px',
                            border: '1.5px solid rgba(26,23,20,0.15)',
                            borderRadius: '100px', fontSize: '14px', outline: 'none',
                            fontFamily: 'DM Sans,sans-serif', background: 'white'
                        }}
                    />
                    <select
                        value={sort} onChange={e => setSort(e.target.value)}
                        style={{
                            padding: '12px 20px', border: '1.5px solid rgba(26,23,20,0.15)',
                            borderRadius: '100px', fontSize: '14px', outline: 'none',
                            fontFamily: 'DM Sans,sans-serif', background: 'white', cursor: 'pointer'
                        }}
                    >
                        {['Best Match', 'Highest Rated', 'Lowest Price', 'Most Jobs', 'Nearest'].map(o => (
                            <option key={o}>{o}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 48px' }}>
                <div style={{ marginBottom: '20px' }}>
                    <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '24px', fontWeight: 800 }}>
                        {filtered.length} Contractors Found
                    </h2>
                    <p style={{ fontSize: '14px', color: '#6B6560', marginTop: '4px' }}>
                        Verified painters near you
                    </p>
                </div>

                {/* RESULTS */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    {filtered.map(c => (
                        <div key={c.id} style={{
                            background: 'white', borderRadius: '16px', padding: '24px',
                            border: c.featured ? '1.5px solid #C45B2A' : '1px solid rgba(26,23,20,0.08)',
                            display: 'grid', gridTemplateColumns: 'auto 1fr auto',
                            gap: '20px', alignItems: 'start', position: 'relative'
                        }}>
                            {c.featured && (
                                <div style={{
                                    position: 'absolute', top: '-1px', left: '20px',
                                    background: '#C45B2A', color: 'white',
                                    fontSize: '11px', fontWeight: 700,
                                    padding: '4px 12px', borderRadius: '0 0 8px 8px'
                                }}>⭐ Top Rated</div>
                            )}

                            {/* AVATAR */}
                            <div style={{
                                width: '72px', height: '72px', borderRadius: '50%',
                                background: `linear-gradient(135deg,${c.color},#1a1714)`,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontFamily: 'Georgia,serif', fontSize: '22px', fontWeight: 800,
                                color: 'white', flexShrink: 0,
                                marginTop: c.featured ? '14px' : '0'
                            }}>{c.init}</div>

                            {/* INFO */}
                            <div style={{ marginTop: c.featured ? '10px' : '0' }}>
                                <div style={{ fontSize: '18px', fontWeight: 700, marginBottom: '4px' }}>{c.name}</div>
                                <div style={{ fontSize: '14px', color: '#6B6560', marginBottom: '10px' }}>{c.spec}</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                                    <span style={{ color: '#E8A838' }}>{'★'.repeat(Math.floor(c.rating))}</span>
                                    <span style={{ fontSize: '14px', fontWeight: 600 }}>{c.rating}</span>
                                    <span style={{ fontSize: '13px', color: '#6B6560' }}>({c.jobs} reviews)</span>
                                </div>
                                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                                    {c.tags.map(t => (
                                        <span key={t} style={{
                                            padding: '3px 10px', background: '#F5EDE3',
                                            borderRadius: '100px', fontSize: '12px', color: '#6B6560'
                                        }}>{t}</span>
                                    ))}
                                </div>
                            </div>

                            {/* PRICE + CTA */}
                            <div style={{
                                display: 'flex', flexDirection: 'column',
                                alignItems: 'flex-end', gap: '10px',
                                marginTop: c.featured ? '10px' : '0'
                            }}>
                                <span style={{
                                    padding: '4px 12px', background: '#E8F0F8',
                                    borderRadius: '100px', fontSize: '12px', color: '#2A6B8A', fontWeight: 600
                                }}>📍 {c.dist} km away</span>
                                <div style={{ textAlign: 'right' }}>
                                    <div style={{ fontSize: '12px', color: '#6B6560' }}>From</div>
                                    <div style={{ fontFamily: 'Georgia,serif', fontSize: '24px', fontWeight: 800 }}>₹{c.price}</div>
                                    <div style={{ fontSize: '13px', color: '#6B6560' }}>per sqft</div>
                                </div>
                                <Link href={`/contractor/${c.id}`}>
                                    <button style={{
                                        padding: '10px 22px', background: 'white',
                                        border: '1.5px solid rgba(26,23,20,0.2)',
                                        borderRadius: '100px', fontSize: '13px',
                                        fontWeight: 600, cursor: 'pointer',
                                        fontFamily: 'DM Sans,sans-serif'
                                    }}>View Profile</button>
                                </Link>
                                <Link href="/quotes">
                                    <button style={{
                                        padding: '10px 22px', background: '#C45B2A',
                                        border: 'none', borderRadius: '100px', color: 'white',
                                        fontSize: '13px', fontWeight: 600, cursor: 'pointer',
                                        fontFamily: 'DM Sans,sans-serif'
                                    }}>Get Quote</button>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}