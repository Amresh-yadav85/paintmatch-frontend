'use client'
import Link from 'next/link'
import { useState } from 'react'

export default function HomePage() {
  const [search, setSearch] = useState('')

  return (
    <>
      {/* NAVBAR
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
        }}>
          Paint<span style={{ color: '#C45B2A' }}>Match</span>
        </Link>
        <div style={{ display: 'flex', gap: '32px' }}>
          {['Find Painters', 'Design Gallery', 'Post Project', 'How it Works'].map(item => (
            <Link key={item} href="/search" style={{
              textDecoration: 'none', color: '#6B6560', fontSize: '14px', fontWeight: 500
            }}>{item}</Link>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <Link href="/login"><button style={{
            padding: '9px 22px', border: '1.5px solid #1A1714', borderRadius: '100px',
            background: 'transparent', fontSize: '14px', fontWeight: 500, cursor: 'pointer'
          }}>Sign In</button></Link>
          <Link href="/signup"><button style={{
            padding: '10px 24px', border: 'none', borderRadius: '100px',
            background: '#C45B2A', color: 'white', fontSize: '14px', fontWeight: 600, cursor: 'pointer'
          }}>Get Started</button></Link>
        </div>
      </nav> */}

      {/* HERO */}
      <section style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        background: '#F5EDE3', padding: '120px 48px 80px'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            padding: '6px 16px', background: 'rgba(196,91,42,0.1)',
            borderRadius: '100px', color: '#C45B2A', fontSize: '13px',
            fontWeight: 600, marginBottom: '24px'
          }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#C45B2A', display: 'inline-block' }}></span>
            India's #1 Home Painting Platform
          </div>

          <h1 style={{
            fontFamily: 'Georgia,serif', fontSize: '58px', lineHeight: 1.1,
            fontWeight: 800, marginBottom: '20px', maxWidth: '700px'
          }}>
            Transform Your Home with the{' '}
            <em style={{ color: '#C45B2A', fontStyle: 'normal' }}>Perfect Painter</em>
          </h1>

          <p style={{
            fontSize: '17px', color: '#6B6560', lineHeight: 1.7,
            marginBottom: '36px', maxWidth: '480px'
          }}>
            Connect with verified painting contractors near you. Get quotes, compare prices, and bring your dream home to life.
          </p>

          {/* SEARCH BAR */}
          <div style={{
            background: 'white', borderRadius: '100px',
            padding: '8px 8px 8px 24px', display: 'flex',
            alignItems: 'center', gap: '12px', maxWidth: '600px',
            boxShadow: '0 4px 24px rgba(26,23,20,0.12)', marginBottom: '20px'
          }}>
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search painters, designs or areas..."
              style={{
                flex: 1, border: 'none', outline: 'none',
                fontSize: '15px', color: '#1A1714', background: 'transparent'
              }}
            />
            <select style={{ border: 'none', outline: 'none', fontSize: '14px', padding: '0 12px', borderLeft: '1px solid rgba(26,23,20,0.1)', background: 'transparent', cursor: 'pointer' }}>
              <option>All Cities</option>
              <option>Lucknow</option>
              <option>Delhi</option>
              <option>Mumbai</option>
              <option>Bangalore</option>
            </select>
            <Link href="/search">
              <button style={{
                padding: '12px 28px', background: '#C45B2A', border: 'none',
                borderRadius: '100px', color: 'white', fontSize: '15px',
                fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap'
              }}>Search →</button>
            </Link>
          </div>

          {/* TAGS */}
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', color: '#6B6560' }}>Popular:</span>
            {['Interior Painting', 'Texture Walls', 'Waterproofing', 'Wood Polish'].map(tag => (
              <button key={tag} style={{
                padding: '5px 14px', border: '1px solid rgba(26,23,20,0.15)',
                borderRadius: '100px', fontSize: '13px', background: 'white',
                cursor: 'pointer', color: '#1A1714'
              }}>{tag}</button>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <div style={{ background: '#1A1714', padding: '40px 48px' }}>
        <div style={{
          maxWidth: '1200px', margin: '0 auto',
          display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '32px'
        }}>
          {[
            { num: '2.4k+', label: 'Verified Contractors' },
            { num: '48k+', label: 'Projects Completed' },
            { num: '180+', label: 'Cities Covered' },
            { num: '4.9★', label: 'Average Rating' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'Georgia,serif', fontSize: '40px',
                fontWeight: 800, color: '#C45B2A'
              }}>
                {s.num}
              </div>
              <div style={{
                fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginTop: '4px'
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CONTRACTORS SECTION */}
      <section style={{ padding: '88px 48px', background: '#F5EDE3' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px' }}>
            <div>
              <div style={{ display: 'inline-block', padding: '4px 14px', borderRadius: '100px', background: 'rgba(196,91,42,0.1)', color: '#C45B2A', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>Top Professionals</div>
              <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '40px', fontWeight: 800, marginBottom: '8px' }}>Highly Rated Contractors</h2>
              <p style={{ fontSize: '16px', color: '#6B6560' }}>All contractors are background-verified and insured.</p>
            </div>
            <Link href="/search" style={{ fontSize: '14px', fontWeight: 600, color: '#C45B2A', textDecoration: 'none' }}>See all →</Link>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '24px' }}>
            {[
              { init: 'RK', name: 'Ramesh Kumar', spec: 'Interior & Texture', rating: '4.9', jobs: 156, price: '₹12', city: 'Lucknow', color: '#C45B2A' },
              { init: 'SP', name: 'Suresh Pawar', spec: 'Exterior & Waterproofing', rating: '4.8', jobs: 203, price: '₹15', city: 'Delhi', color: '#2A6B8A' },
              { init: 'AV', name: 'Anil Verma', spec: 'Wood Polish & Varnish', rating: '4.7', jobs: 98, price: '₹18', city: 'Mumbai', color: '#4A8A5A' },
              { init: 'PS', name: 'Priya Sharma', spec: 'Designer Walls & Murals', rating: '5.0', jobs: 67, price: '₹25', city: 'Pune', color: '#8A5A2A' },
            ].map(c => (
              <Link key={c.name} href={`/contractor/1`} style={{ textDecoration: 'none', color: 'inherit' }}>
                <div style={{
                  background: 'white', borderRadius: '16px', padding: '24px',
                  border: '1.5px solid transparent', transition: 'all 0.2s',
                  cursor: 'pointer'
                }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = '#C45B2A')}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'transparent')}
                >
                  <div style={{
                    width: '64px', height: '64px', borderRadius: '50%',
                    background: `linear-gradient(135deg, ${c.color}, #1a1714)`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'white', fontSize: '20px', fontWeight: 700,
                    fontFamily: 'Georgia,serif', marginBottom: '14px'
                  }}>{c.init}</div>
                  <div style={{ fontSize: '16px', fontWeight: 600 }}>{c.name}</div>
                  <div style={{ fontSize: '13px', color: '#6B6560', marginTop: '3px', marginBottom: '10px' }}>{c.spec}</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '12px' }}>
                    <span style={{ color: '#E8A838', fontSize: '13px' }}>★★★★★</span>
                    <span style={{ fontSize: '13px', fontWeight: 600 }}>{c.rating}</span>
                    <span style={{ fontSize: '12px', color: '#6B6560' }}>({c.jobs} jobs)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '14px', borderTop: '1px solid rgba(26,23,20,0.08)' }}>
                    <div>
                      <div style={{ fontSize: '12px', color: '#6B6560' }}>From</div>
                      <div style={{ fontSize: '15px', fontWeight: 700 }}>{c.price}/sqft</div>
                    </div>
                    <button style={{
                      padding: '8px 18px', background: '#C45B2A', border: 'none',
                      borderRadius: '100px', color: 'white', fontSize: '13px',
                      fontWeight: 600, cursor: 'pointer'
                    }}>Hire</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: '88px 48px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <div style={{ display: 'inline-block', padding: '4px 14px', borderRadius: '100px', background: 'rgba(196,91,42,0.1)', color: '#C45B2A', fontSize: '12px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '12px' }}>Simple Process</div>
            <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '40px', fontWeight: 800 }}>How PaintMatch Works</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '32px' }}>
            {[
              { num: '01', icon: '🔍', title: 'Post Your Project', desc: 'Describe your home, upload photos, set budget. Takes 2 minutes.' },
              { num: '02', icon: '📋', title: 'Receive Quotes', desc: 'Verified contractors send detailed quotes with pricing and schedule.' },
              { num: '03', icon: '💬', title: 'Chat & Compare', desc: 'Chat directly with contractors and choose the best fit.' },
              { num: '04', icon: '🎨', title: 'Get It Done', desc: 'Pay securely via Razorpay. Rate and review after completion.' },
            ].map(s => (
              <div key={s.num}>
                <div style={{ fontFamily: 'Georgia,serif', fontSize: '64px', fontWeight: 800, color: 'rgba(196,91,42,0.12)', lineHeight: 1, marginBottom: '16px' }}>{s.num}</div>
                <div style={{ width: '52px', height: '52px', background: 'white', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', marginBottom: '16px', boxShadow: '0 4px 16px rgba(26,23,20,0.08)' }}>{s.icon}</div>
                <h3 style={{ fontSize: '17px', fontWeight: 600, marginBottom: '8px' }}>{s.title}</h3>
                <p style={{ fontSize: '14px', color: '#6B6560', lineHeight: 1.7 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <div style={{ background: '#1A1714', padding: '80px 48px', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'Georgia,serif', fontSize: '42px', color: 'white', marginBottom: '16px' }}>
          Ready to Transform <span style={{ color: '#E8A838' }}>Your Home?</span>
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.55)', fontSize: '16px', marginBottom: '36px' }}>
          Join 48,000+ happy homeowners who found their perfect painter on PaintMatch.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
          <Link href="/post-project"><button style={{ padding: '14px 32px', background: '#C45B2A', border: 'none', borderRadius: '100px', color: 'white', fontSize: '15px', fontWeight: 600, cursor: 'pointer' }}>Post a Project Free</button></Link>
          <Link href="/search"><button style={{ padding: '14px 32px', background: 'transparent', border: '1.5px solid rgba(255,255,255,0.3)', borderRadius: '100px', color: 'white', fontSize: '15px', cursor: 'pointer' }}>Browse Contractors</button></Link>
        </div>
      </div>

      {/* FOOTER */}
      <footer style={{ background: '#120f0c', padding: '32px 48px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>
          <span style={{ fontFamily: 'Georgia,serif', fontSize: '20px', fontWeight: 800, color: 'white' }}>Paint<span style={{ color: '#C45B2A' }}>Match</span></span>
          <span>© 2025 PaintMatch India Pvt. Ltd.</span>
        </div>
      </footer>
    </>
  )
}