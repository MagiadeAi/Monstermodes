import { Link } from 'react-router-dom'

const SpotlightBanner = ({ title, subtitle, bgImage, ctaText, ctaLink }) => {
    return (
        <section style={{ ...styles.banner, backgroundImage: `url(${bgImage})` }}>
            <div style={styles.overlay}></div>
            <div className="container" style={styles.content}>
                <h2 style={styles.title}>{title}</h2>
                <p style={styles.subtitle}>{subtitle}</p>
                <Link to={ctaLink} className="btn btn-primary">{ctaText}</Link>
            </div>
        </section>
    )
}

const styles = {
    banner: {
        padding: '6rem 0',
        position: 'relative',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed', // Parallax effect
        textAlign: 'center',
    },
    overlay: {
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundColor: 'rgba(9, 9, 11, 0.85)',
    },
    content: {
        position: 'relative',
        zIndex: 2,
        maxWidth: '700px',
        margin: '0 auto',
    },
    title: {
        fontSize: '2.5rem',
        marginBottom: '1rem',
    },
    subtitle: {
        color: 'var(--text-secondary)',
    }
}

export default SpotlightBanner
