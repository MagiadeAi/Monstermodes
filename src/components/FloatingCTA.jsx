import { MessageCircle } from 'lucide-react'

const FloatingCTA = () => {
    return (
        <a href="#contact" style={styles.floatingBtn}>
            <MessageCircle size={24} />
            <span>Book Now</span>
        </a>
    )
}

const styles = {
    floatingBtn: {
        position: 'fixed',
        right: '2rem',
        bottom: '2rem',
        backgroundColor: 'var(--accent-red)',
        color: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '50px',
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        boxShadow: '0 10px 25px rgba(239, 68, 68, 0.4)',
        zIndex: 999,
        transition: 'transform 0.2s, background-color 0.2s',
    }
}

// Add global styles for hover via a simple class or directly if needed
// Actually we can just rely on the standard transition.

export default FloatingCTA
