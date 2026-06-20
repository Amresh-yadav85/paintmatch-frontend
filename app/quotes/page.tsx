'use client'
import Link from 'next/link'
import { useState } from 'react'

const quotes = [
    { id: 1, init: 'RK', name: 'Ramesh Kumar', color: '#C45B2A', price: 36000, workers: 4, days: 3, travel: 2400, rating: 4.9, jobs: 156 },
    { id: 2, init: 'SP', name: 'Suresh Pawar', color: '#2A6B8A', price: 42000, workers: 5, days: 4, travel: 3200, rating: 4.8, jobs: 203 },
    { id: 3, init: 'AV', name: 'Anil Verma', color: '#4A8A5A', price: 28000, workers: 3, days: 4, travel: 1800, rating: 4.7, jobs: 98 },
]

export default function QuotesPage() {
    const [selected, setSelected] = useState<number | null>(null)

    return (
        <div style={{ minHeight: '100vh', background: '#FAF7F2', fontFamily: 'DM Sans,sans-serif', paddingTop: '90px' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 48px' }}>

                <div style={{ marginBottom: '32px' }}>
                    <div style={{ fontSize: '13px', color: '#6B6560', marginBottom: '8px' }}>
                        <Link href="/" style={{ color: '#C45B2A', textDecoration: 'none' }}>Home</Link>
                        {' › '}
                        <Link href="/post-project" style={{ color: '#C45B2A', textDecoration: 'none' }}>My Project</Link>
                        {' › '}Quotes
                    </div>
                    <h1 style={{ fontFamily: 'Georgia,serif', fontSize: '36px', fontWeight: 800, marginBottom: '6px' }}>
                        Your Quotes
                    </h1>
                    <p style={{ fontSize: '15px', color: '#6B6560' }}>
                        3 contractors responded to your project. Select one to proceed.
                    </p>
                </div>

                {/* PROJECT SUMMARY */}
                <div style={{
                    background: '#F5EDE3', borderRadius: '16px', padding: '20px 24px',
                    marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                }}>
                    <div>
                        <div style={{ fontSize: '14px', fontWeight: 700, marginBottom: '4px' }}>3BHK Interior Painting</div>
                        <div style={{ fontSize: '13px', color: '#6B6560' }}>Hazratganj, Lucknow · 1,800 sqft · Budget ₹30,000–₹45,000</div>
                    </div>
                    <div style={{
                        padding: '6px 16px', background: '#E8F5EE',
                        borderRadius: '100px', fontSize: '13px', color: '#1A8A4A', fontWeight: 600
                    }}>✓ 3 Quotes Received</div>
                </div>

                {/* QUOTE CARDS */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '28px' }}>
                    {quotes.map(q => (
                        <div
                            key={q.id}
                            onClick={() => setSelected(q.id)}
                            style={{
                                background: 'white', borderRadius: '16px', padding: '24px',
                                border: selected === q.id ? '2px solid #C45B2A' : '1px solid rgba(26,23,20,0.08)',
                                cursor: 'pointer', transition: 'all 0.2s',
                                boxShadow: selected === q.id ? '0 8px 32px rgba(196,91,42,0.12)' : 'none'
                            }}
                        >
                            <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: '16px', alignItems: 'center' }}>

                                {/* AVATAR */}
                                <div style={{
                                    width: '56px', height: '56px', borderRadius: '50%',
                                    background: `linear-gradient(135deg,${q.color},#1a1714)`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontFamily: 'Georgia,serif', fontSize: '18px', fontWeight: 800, color: 'white'
                                }}>{q.init}</div>

                                {/* INFO */}
                                <div>
                                    <div style={{ fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>{q.name}</div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                        <span style={{ color: '#E8A838', fontSize: '13px' }}>{'★'.repeat(Math.floor(q.rating))}</span>
                                        <span style={{ fontSize: '13px', fontWeight: 600 }}>{q.rating}</span>
                                        <span style={{ fontSize: '12px', color: '#6B6560' }}>({q.jobs} jobs)</span>
                                    </div>
                                    <div style={{ display: 'flex', gap: '16px', marginTop: '10px' }}>
                                        {[
                                            { label: 'Workers', val: `${q.workers} painters` },
                                            { label: 'Timeline', val: `${q.days} days` },
                                            { label: 'Travel', val: `₹${q.travel.toLocaleString('en-IN')}` },
                                        ].map(item => (
                                            <div key={item.label}>
                                                <div style={{ fontSize: '11px', color: '#6B6560', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{item.label}</div>
                                                <div style={{ fontSize: '13px', fontWeight: 600, marginTop: '2px' }}>{item.val}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* PRICE */}
                                <div style={{ textAlign: 'right' }}>
                                    {selected === q.id && (
                                        <div style={{
                                            fontSize: '11px', fontWeight: 700, color: '#C45B2A',
                                            textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px'
                                        }}>✓ Selected</div>
                                    )}
                                    <div style={{ fontFamily: 'Georgia,serif', fontSize: '28px', fontWeight: 800, color: '#C45B2A' }}>
                                        ₹{q.price.toLocaleString('en-IN')}
                                    </div>
                                    <div style={{ fontSize: '12px', color: '#6B6560' }}>total estimate</div>
                                    <Link href={`/contractor/${q.id}`}>
                                        <button
                                            onClick={e => e.stopPropagation()}
                                            style={{
                                                marginTop: '10px', padding: '7px 16px',
                                                border: '1.5px solid rgba(26,23,20,0.2)',
                                                borderRadius: '100px', background: 'transparent',
                                                fontSize: '12px', fontWeight: 600, cursor: 'pointer',
                                                fontFamily: 'DM Sans,sans-serif'
                                            }}
                                        >View Profile</button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* PROCEED BUTTON */}
                {selected && (
                    <div style={{
                        background: 'white', borderRadius: '16px', padding: '24px',
                        border: '1px solid rgba(26,23,20,0.08)',
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}>
                        <div>
                            <div style={{ fontSize: '14px', fontWeight: 700 }}>
                                Selected: {quotes.find(q => q.id === selected)?.name}
                            </div>
                            <div style={{ fontSize: '13px', color: '#6B6560', marginTop: '3px' }}>
                                Total: ₹{quotes.find(q => q.id === selected)?.price.toLocaleString('en-IN')}
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '12px' }}>
                            <Link href="/chat">
                                <button style={{
                                    padding: '12px 24px', border: '1.5px solid rgba(26,23,20,0.2)',
                                    borderRadius: '12px', background: 'transparent',
                                    fontFamily: 'DM Sans,sans-serif', fontSize: '14px',
                                    fontWeight: 600, cursor: 'pointer'
                                }}>💬 Chat First</button>
                            </Link>
                            <Link href="/payment">
                                <button style={{
                                    padding: '12px 28px', background: '#C45B2A', border: 'none',
                                    borderRadius: '12px', color: 'white',
                                    fontFamily: 'DM Sans,sans-serif', fontSize: '14px',
                                    fontWeight: 600, cursor: 'pointer'
                                }}>Proceed to Payment →</button>
                            </Link>
                        </div>
                    </div>
                )}

            </div>
        </div>
    )
}