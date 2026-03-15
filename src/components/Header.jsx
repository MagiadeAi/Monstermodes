import { Link } from 'react-router-dom'
import { Search, User, MessageCircle, Menu } from 'lucide-react'
import { useState } from 'react'

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header style={styles.header}>
            <div className="container" style={styles.container}>
                {/* Logo */}
                <div style={styles.logoContainer}>
                    <Link to="/" style={styles.logo}>
                        <span className="text-accent">MONSTER</span> MODS
                    </Link>
                </div>

                {/* Desktop Nav */}
                <nav style={styles.navDesktop}>
                    <Link to="/" className="nav-link-item">Home</Link>
                    <Link to="/services" className="nav-link-item">Services</Link>
                    <Link to="/gallery" className="nav-link-item">Gallery</Link>
                    <Link to="/products" className="nav-link-item">Products</Link>
                    <Link to="/about" className="nav-link-item">About</Link>
                    <Link to="/contact" className="nav-link-item">Contact</Link>
                </nav>

                {/* Actions */}
                <div style={styles.actions}>
                    <button className="nav-icon-btn"><Search size={22} strokeWidth={1.5} /></button>
                    <button className="nav-icon-btn hide-mobile"><User size={22} strokeWidth={1.5} /></button>
                    <button className="nav-icon-btn hide-mobile"><MessageCircle size={22} strokeWidth={1.5} /></button>
                    <button
                        className="nav-icon-btn show-mobile"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        <Menu size={24} strokeWidth={1.5} />
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div style={styles.mobileMenu}>
                    <Link to="/" style={styles.mobileMenuLink} onClick={() => setIsMobileMenuOpen(false)}>Home</Link>
                    <Link to="/services" style={styles.mobileMenuLink} onClick={() => setIsMobileMenuOpen(false)}>Services</Link>
                    <Link to="/gallery" style={styles.mobileMenuLink} onClick={() => setIsMobileMenuOpen(false)}>Gallery</Link>
                    <Link to="/products" style={styles.mobileMenuLink} onClick={() => setIsMobileMenuOpen(false)}>Products</Link>
                    <Link to="/about" style={styles.mobileMenuLink} onClick={() => setIsMobileMenuOpen(false)}>About</Link>
                    <Link to="/contact" style={styles.mobileMenuLink} onClick={() => setIsMobileMenuOpen(false)}>Contact</Link>
                </div>
            )}
        </header>
    )
}

const styles = {
    header: {
        position: 'sticky',
        top: 0,
        backgroundColor: 'rgba(9, 9, 11, 0.95)',
        borderBottom: '1px solid var(--border-color)',
        zIndex: 1000,
        backdropFilter: 'blur(10px)',
    },
    container: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        height: '80px',
    },
    logo: {
        fontFamily: 'var(--font-heading)',
        fontSize: '1.5rem',
        fontWeight: 900,
        letterSpacing: '0.05em',
    },
    navDesktop: {
        display: 'flex',
        gap: '2rem',
    },
    actions: {
        display: 'flex',
        gap: '0.75rem',
        alignItems: 'center',
    },
    mobileMenu: {
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--bg-color)',
        padding: '1rem',
        position: 'absolute',
        top: '100%',
        left: 0,
        right: 0,
        borderBottom: '1px solid var(--border-color)',
    },
    mobileMenuLink: {
        padding: '1rem',
        fontWeight: 600,
        textTransform: 'uppercase',
        borderBottom: '1px solid var(--border-color)',
    }
}

export default Header
