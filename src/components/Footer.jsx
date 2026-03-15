import { Link } from 'react-router-dom'
import { Instagram, MapPin, Phone, Mail } from 'lucide-react'

const Footer = () => {
    return (
        <footer style={styles.footer}>
            <div className="container" style={styles.grid}>

                {/* Column 1: Brand */}
                <div style={styles.col}>
                    <Link to="/" style={styles.logo}>
                        <span className="text-accent">MONSTER</span> MODS
                    </Link>
                    <p style={styles.brandDesc}>
                        Elevating automotive performance and aesthetics with premium custom modifications, lighting, and protection.
                    </p>
                    <div style={styles.socials}>
                        <a href="#" style={styles.socialIcon}><Instagram size={20} /></a>
                    </div>
                </div>

                {/* Column 2: Information */}
                <div style={styles.col}>
                    <h4 style={styles.title}>Company</h4>
                    <ul style={styles.list}>
                        <li><Link to="/" style={styles.link}>Home</Link></li>
                        <li><Link to="/about" style={styles.link}>About Us</Link></li>
                        <li><Link to="/services" style={styles.link}>Services</Link></li>
                        <li><Link to="/contact" style={styles.link}>Contact</Link></li>
                    </ul>
                </div>

                {/* Column 3: Categories */}
                <div style={styles.col}>
                    <h4 style={styles.title}>Categories</h4>
                    <ul style={styles.list}>
                        <li><Link to="/services" style={styles.link}>SUV Modifications</Link></li>
                        <li><Link to="/services" style={styles.link}>Performance Tuning</Link></li>
                        <li><Link to="/services" style={styles.link}>Custom Lighting</Link></li>
                        <li><Link to="/services" style={styles.link}>Premium Detailing</Link></li>
                    </ul>
                </div>

                {/* Column 4: Contact/Location */}
                <div style={styles.col}>
                    <h4 style={styles.title}>Contact Us</h4>
                    <ul style={styles.contactList}>
                        <li style={styles.contactItem}>
                            <Phone size={16} className="text-accent" />
                            <span>+1 (555) 123-4567</span>
                        </li>
                        <li style={styles.contactItem}>
                            <Mail size={16} className="text-accent" />
                            <span>info@monstermods.com</span>
                        </li>
                        <li style={styles.contactItem}>
                            <MapPin size={16} className="text-accent" />
                            <span>123 Performance Blvd.<br />Auto City, ST 12345</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div style={styles.bottomBar}>
                <p className="container" style={styles.bottomText}>
                    &copy; {new Date().getFullYear()} Monster Mods. All Rights Reserved.
                </p>
            </div>
        </footer>
    )
}

const styles = {
    footer: {
        backgroundColor: 'var(--card-bg)',
        paddingTop: '6rem',
        borderTop: '1px solid var(--border-color)',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '3rem',
        marginBottom: '4rem',
    },
    col: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
    },
    logo: {
        fontFamily: 'var(--font-heading)',
        fontSize: '2rem',
        fontWeight: 900,
    },
    brandDesc: {
        color: 'var(--text-secondary)',
        fontSize: '0.95rem',
    },
    socials: {
        display: 'flex',
        gap: '1rem',
    },
    socialIcon: {
        background: 'var(--border-color)',
        padding: '0.75rem',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        transition: 'background 0.2s',
    },
    title: {
        fontSize: '1.25rem',
        marginBottom: '0.5rem',
    },
    list: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
    },
    link: {
        color: 'var(--text-secondary)',
        transition: 'color 0.2s',
        fontWeight: 500,
    },
    contactList: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
    },
    contactItem: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '1rem',
        color: 'var(--text-secondary)',
        fontSize: '0.95rem',
    },
    bottomBar: {
        borderTop: '1px solid var(--border-color)',
        padding: '1.5rem 0',
    },
    bottomText: {
        color: 'var(--text-secondary)',
        fontSize: '0.85rem',
        textAlign: 'center',
    }
}

export default Footer
