'use client'
import { useState } from 'react'
import Link from 'next/link'
import { initiatePayment } from '@/lib/razorpay'

export default function PaymentPage() {
    const [paid, setPaid] = useState(false)
    const [loading, setLoading] = useState(false)
    const [method, setMethod] = useState<'card' | 'upi' | 'netbanking'>('upi')
    const [upi, setUpi] = useState('')

    async function handlePay() {
        setLoading(true)

        // Get logged in user details
        const userStr = localStorage.getItem('user')
        const user = userStr ? JSON.parse(userStr) : {}

        await initiatePayment({
            amount: 36000,
            name: user.name || 'Customer',
            email: user.email || '',
            phone: user.phone || '',
            description: '3BHK Interior Painting by Ramesh Kumar',

            onSuccess: (paymentId) => {
                setLoading(false)
                setPaid(true)
                console.log('✅ Payment successful! ID:', paymentId)
            },

            onFailure: (error) => {
                setLoading(false)
                alert('Payment failed: ' + error)
            }
        })
    }

    if (paid) return (
        <div style={{
            minHeight: '100vh', background: '#F5EDE3', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            fontFamily: 'DM Sans,sans-serif'
        }}>
            <div style={{
                background: 'white', borderRadius: '24px', padding: '56px 48px',
                textAlign: 'center', maxWidth: '440px', width: '90%',
                boxShadow: '0 20px 60px rgba(26,23,20,0.12)'
            }}>
                <div style={{ fontSize: '72px', marginBottom: '20px' }}>🎉</div>
                <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '30px', fontWeight: 800, marginBottom: '10px' }}>
                    Payment Successful!
                </h2>
                <p style={{ fontSize: '15px', color: '#6B6560', lineHeight: 1.7, marginBottom: '24px' }}>
                    Your booking is confirmed. Ramesh Kumar will arrive on <strong>Nov 18, 2025</strong> at 9:00 AM.
                </p>
                <div style={{
                    background: '#F5EDE3', borderRadius: '12px',
                    padding: '16px', marginBottom: '28px', fontSize: '14px'
                }}>
                    Transaction ID: <strong>RZP2025PM8821XQ</strong><br />
                    Amount Paid: <strong>₹36,000</strong>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <Link href="/chat">
                        <button style={{
                            width: '100%', padding: '13px', background: '#C45B2A',
                            border: 'none', borderRadius: '12px', color: 'white',
                            fontFamily: 'DM Sans,sans-serif', fontSize: '15px',
                            fontWeight: 600, cursor: 'pointer'
                        }}>💬 Chat with Contractor</button>
                    </Link>
                    <Link href="/reviews">
                        <button style={{
                            width: '100%', padding: '13px', background: 'transparent',
                            border: '1.5px solid rgba(26,23,20,0.2)', borderRadius: '12px',
                            fontFamily: 'DM Sans,sans-serif', fontSize: '15px',
                            fontWeight: 500, cursor: 'pointer'
                        }}>⭐ Leave a Review</button>
                    </Link>
                    <Link href="/">
                        <button style={{
                            width: '100%', padding: '13px', background: 'transparent',
                            border: 'none', borderRadius: '12px',
                            fontFamily: 'DM Sans,sans-serif', fontSize: '14px',
                            color: '#6B6560', cursor: 'pointer'
                        }}>← Back to Home</button>
                    </Link>
                </div>
            </div>
        </div>
    )

    return (
        <div style={{ minHeight: '100vh', background: '#FAF7F2', fontFamily: 'DM Sans,sans-serif', paddingTop: '90px' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 48px' }}>

                <div style={{ marginBottom: '32px' }}>
                    <div style={{ fontSize: '13px', color: '#6B6560', marginBottom: '8px' }}>
                        <Link href="/" style={{ color: '#C45B2A', textDecoration: 'none' }}>Home</Link>
                        {' › '}
                        <Link href="/quotes" style={{ color: '#C45B2A', textDecoration: 'none' }}>Quotes</Link>
                        {' › '}Payment
                    </div>
                    <h1 style={{ fontFamily: 'Georgia,serif', fontSize: '36px', fontWeight: 800, marginBottom: '6px' }}>
                        Complete Payment
                    </h1>
                    <p style={{ fontSize: '15px', color: '#6B6560' }}>
                        🔒 100% secure payment. Funds held in escrow until project is complete.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '24px' }}>

                    {/* PAYMENT METHODS */}
                    <div style={{ background: 'white', borderRadius: '20px', border: '1px solid rgba(26,23,20,0.08)', overflow: 'hidden' }}>

                        {/* TABS */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', borderBottom: '1px solid rgba(26,23,20,0.08)' }}>
                            {(['upi', 'card', 'netbanking'] as const).map(m => (
                                <button key={m} onClick={() => setMethod(m)} style={{
                                    padding: '16px 8px', border: 'none', background: 'transparent',
                                    fontFamily: 'DM Sans,sans-serif', fontSize: '13px', fontWeight: 600,
                                    cursor: 'pointer', transition: 'all 0.2s',
                                    borderBottom: method === m ? '2px solid #C45B2A' : '2px solid transparent',
                                    color: method === m ? '#C45B2A' : '#6B6560',
                                }}>
                                    {m === 'upi' ? '📱 UPI' : m === 'card' ? '💳 Card' : '🏦 Net Banking'}
                                </button>
                            ))}
                        </div>

                        <div style={{ padding: '28px' }}>
                            {/* UPI */}
                            {method === 'upi' && (
                                <>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px', marginBottom: '20px' }}>
                                        {['🟢 PhonePe', '🔵 GPay', '🟡 Paytm', '🔴 BHIM'].map(app => (
                                            <div key={app} style={{
                                                border: '1.5px solid rgba(26,23,20,0.12)', borderRadius: '12px',
                                                padding: '12px 6px', textAlign: 'center', cursor: 'pointer',
                                                fontSize: '12px', fontWeight: 600
                                            }}
                                                onMouseEnter={e => e.currentTarget.style.borderColor = '#C45B2A'}
                                                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(26,23,20,0.12)'}
                                            >{app}</div>
                                        ))}
                                    </div>
                                    <div style={{ fontSize: '13px', color: '#6B6560', marginBottom: '8px' }}>Or enter UPI ID</div>
                                    <input
                                        value={upi} onChange={e => setUpi(e.target.value)}
                                        placeholder="yourname@upi"
                                        style={{
                                            width: '100%', padding: '12px 16px',
                                            border: '1.5px solid rgba(26,23,20,0.15)',
                                            borderRadius: '12px', fontSize: '14px', outline: 'none',
                                            fontFamily: 'DM Sans,sans-serif', background: '#FAF7F2'
                                        }}
                                    />
                                </>
                            )}

                            {/* CARD */}
                            {method === 'card' && (
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                    {[
                                        { label: 'Cardholder Name', placeholder: 'As on card', type: 'text' },
                                        { label: 'Card Number', placeholder: '0000 0000 0000 0000', type: 'tel' },
                                    ].map(f => (
                                        <div key={f.label}>
                                            <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>{f.label}</div>
                                            <input type={f.type} placeholder={f.placeholder} style={{
                                                width: '100%', padding: '12px 16px',
                                                border: '1.5px solid rgba(26,23,20,0.15)', borderRadius: '12px',
                                                fontSize: '14px', outline: 'none', fontFamily: 'DM Sans,sans-serif',
                                                background: '#FAF7F2'
                                            }} />
                                        </div>
                                    ))}
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                        <div>
                                            <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>Expiry</div>
                                            <input placeholder="MM / YY" style={{ width: '100%', padding: '12px 16px', border: '1.5px solid rgba(26,23,20,0.15)', borderRadius: '12px', fontSize: '14px', outline: 'none', fontFamily: 'DM Sans,sans-serif', background: '#FAF7F2' }} />
                                        </div>
                                        <div>
                                            <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}>CVV</div>
                                            <input placeholder="•••" type="password" maxLength={3} style={{ width: '100%', padding: '12px 16px', border: '1.5px solid rgba(26,23,20,0.15)', borderRadius: '12px', fontSize: '14px', outline: 'none', fontFamily: 'DM Sans,sans-serif', background: '#FAF7F2' }} />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* NET BANKING */}
                            {method === 'netbanking' && (
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                    {['SBI', 'HDFC Bank', 'ICICI Bank', 'Axis Bank', 'Kotak Bank', 'PNB'].map(bank => (
                                        <label key={bank} style={{
                                            display: 'flex', alignItems: 'center', gap: '10px',
                                            padding: '12px', border: '1.5px solid rgba(26,23,20,0.12)',
                                            borderRadius: '10px', cursor: 'pointer', fontSize: '14px'
                                        }}>
                                            <input type="radio" name="bank" style={{ accentColor: '#C45B2A' }} />
                                            🏦 {bank}
                                        </label>
                                    ))}
                                </div>
                            )}

                            {/* PAY BUTTON */}
                            <button
                                onClick={handlePay} disabled={loading}
                                style={{
                                    width: '100%', marginTop: '24px', padding: '16px',
                                    background: loading ? '#d4956a' : '#1A8A4A',
                                    border: 'none', borderRadius: '12px', color: 'white',
                                    fontFamily: 'DM Sans,sans-serif', fontSize: '16px',
                                    fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer'
                                }}
                            >
                                {loading ? 'Processing...' : '🔒 Pay ₹36,000 Securely'}
                            </button>

                            <div style={{
                                textAlign: 'center', marginTop: '16px', fontSize: '12px', color: '#6B6560',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'
                            }}>
                                <span style={{ background: '#072654', color: 'white', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: 700 }}>razorpay</span>
                                <span>· PCI DSS Compliant · 256-bit SSL</span>
                            </div>
                        </div>
                    </div>

                    {/* ORDER SUMMARY */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        <div style={{ background: 'white', borderRadius: '16px', border: '1px solid rgba(26,23,20,0.08)', overflow: 'hidden' }}>
                            <div style={{ background: '#1A1714', padding: '16px 20px' }}>
                                <div style={{ color: 'white', fontWeight: 700, fontSize: '15px' }}>Order Summary</div>
                                <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: '12px', marginTop: '2px' }}>#PM-2025-8821</div>
                            </div>
                            <div style={{ padding: '20px' }}>
                                <div style={{
                                    display: 'flex', alignItems: 'center', gap: '12px',
                                    background: '#F5EDE3', borderRadius: '10px',
                                    padding: '12px', marginBottom: '16px'
                                }}>
                                    <div style={{
                                        width: '40px', height: '40px', borderRadius: '50%',
                                        background: 'linear-gradient(135deg,#C45B2A,#8a3a1a)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: 'white', fontSize: '14px', fontWeight: 700
                                    }}>RK</div>
                                    <div>
                                        <div style={{ fontSize: '14px', fontWeight: 600 }}>Ramesh Kumar</div>
                                        <div style={{ fontSize: '12px', color: '#6B6560' }}>★★★★★ 4.9</div>
                                    </div>
                                </div>
                                {[
                                    { label: 'Painting Work', val: '₹28,800' },
                                    { label: 'Materials', val: '₹4,200' },
                                    { label: 'Travel', val: '₹2,400' },
                                    { label: 'Platform Fee', val: '₹708' },
                                    { label: 'Discount', val: '-₹108', green: true },
                                ].map(row => (
                                    <div key={row.label} style={{
                                        display: 'flex', justifyContent: 'space-between',
                                        fontSize: '14px', padding: '7px 0',
                                        borderBottom: '1px solid rgba(26,23,20,0.06)'
                                    }}>
                                        <span style={{ color: '#6B6560' }}>{row.label}</span>
                                        <span style={{ fontWeight: 600, color: row.green ? '#1A8A4A' : '#1A1714' }}>{row.val}</span>
                                    </div>
                                ))}
                                <div style={{
                                    display: 'flex', justifyContent: 'space-between',
                                    fontSize: '16px', fontWeight: 700, marginTop: '12px',
                                    paddingTop: '12px', borderTop: '2px solid rgba(26,23,20,0.1)'
                                }}>
                                    <span>Total</span>
                                    <span style={{ color: '#C45B2A' }}>₹36,000</span>
                                </div>
                            </div>
                        </div>

                        <div style={{
                            background: '#E8F5EE', borderRadius: '12px',
                            padding: '14px', display: 'flex', gap: '10px'
                        }}>
                            <span style={{ fontSize: '20px' }}>🔒</span>
                            <div>
                                <div style={{ fontSize: '13px', fontWeight: 700, color: '#1A8A4A', marginBottom: '3px' }}>Escrow Protection</div>
                                <div style={{ fontSize: '12px', color: '#6B6560', lineHeight: 1.6 }}>
                                    Money released to contractor only after you confirm job completion.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}