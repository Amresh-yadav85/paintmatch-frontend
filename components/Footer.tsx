import Link from 'next/link'

export default function Footer() {
    return (
        <footer style={{
            background: '#120f0c',
            padding: '48px',
            fontFamily: 'DM Sans,sans-serif'
        }}>
            <div style={{
                maxWidth: '1200px', margin: '0 auto',
                display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr',
                gap: '48px', marginBottom: '40px'
            }}>
                {/* BRAND */}
                <div>
                    <div style={{
                        fontFamily: 'Georgia,serif', fontSize: '22px',
                        fontWeight: 800, color: 'white', marginBottom: '12px'
                    }}>
                        Paint<span style={{ color: '#C45B2A' }}>Match</span>
                    </div>
                    <p style={{
                        fontSize: '13px', color: 'rgba(255,255,255,0.4)',
                        lineHeight: 1.8, maxWidth: '240px'
                    }}>
                        India's most trusted platform for home painting.
                        Connect with verified contractors and get beautiful results.
                    </p>
                </div>

                {/* PLATFORM */}
                <div>
                    <h4 style={{
                        fontSize: '13px', fontWeight: 600, color: 'white',
                        textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px'
                    }}>Platform</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {[
                            { label: 'Find Painters', href: '/search' },
                            { label: 'Post Project', href: '/post-project' },
                            { label: 'Get Quotes', href: '/quotes' },
                            { label: 'Design Gallery', href: '/search' },
                        ].map(l => (
                            <Link key={l.label} href={l.href} style={{
                                fontSize: '13px', color: 'rgba(255,255,255,0.4)',
                                textDecoration: 'none'
                            }}>{l.label}</Link>
                        ))}
                    </div>
                </div>

                {/* COMPANY */}
                <div>
                    <h4 style={{
                        fontSize: '13px', fontWeight: 600, color: 'white',
                        textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px'
                    }}>Company</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {[
                            { label: 'About Us', href: '/' },
                            { label: 'Blog', href: '/' },
                            { label: 'Careers', href: '/' },
                            { label: 'Contact', href: '/' },
                        ].map(l => (
                            <Link key={l.label} href={l.href} style={{
                                fontSize: '13px', color: 'rgba(255,255,255,0.4)',
                                textDecoration: 'none'
                            }}>{l.label}</Link>
                        ))}
                    </div>
                </div>

                {/* CONTRACTORS */}
                <div>
                    <h4 style={{
                        fontSize: '13px', fontWeight: 600, color: 'white',
                        textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '16px'
                    }}>For Contractors</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                        {[
                            { label: 'Join as Contractor', href: '/signup' },
                            { label: 'How Bidding Works', href: '/' },
                            { label: 'Contractor Support', href: '/' },
                            { label: 'Verification', href: '/' },
                        ].map(l => (
                            <Link key={l.label} href={l.href} style={{
                                fontSize: '13px', color: 'rgba(255,255,255,0.4)',
                                textDecoration: 'none'
                            }}>{l.label}</Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* BOTTOM BAR */}
            <div style={{
                maxWidth: '1200px', margin: '0 auto',
                borderTop: '1px solid rgba(255,255,255,0.08)',
                paddingTop: '24px',
                display: 'flex', justifyContent: 'space-between',
                fontSize: '12px', color: 'rgba(255,255,255,0.3)'
            }}>
                <span>© 2025 PaintMatch India Pvt. Ltd.</span>
                <div style={{ display: 'flex', gap: '24px' }}>
                    <Link href="/" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>Privacy Policy</Link>
                    <Link href="/" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>Terms of Service</Link>
                    <Link href="/" style={{ color: 'rgba(255,255,255,0.3)', textDecoration: 'none' }}>Support</Link>
                </div>
            </div>
        </footer>
    )
}