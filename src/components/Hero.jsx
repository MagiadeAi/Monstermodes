const Hero = () => {
    return (
        <section style={styles.hero}>
            <div style={styles.overlay}></div>
            <div className="container" style={styles.content}>
                <h1 style={styles.headline}>
                    UNLEASH YOUR <span className="text-accent">MONSTER</span>
                </h1>
                <p style={styles.subhead}>
                    Premium modifications, custom lighting, and performance tuning to make your vehicle stand out from the crowd.
                </p>
                <div style={styles.actions}>
                    <a href="#services" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>Explore Builds</a>
                    <a href="#contact" className="btn btn-outline" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>Book Consultation</a>
                </div>
            </div>
        </section>
    )
}

const styles = {
    hero: {
        height: '90vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        backgroundImage: 'url(https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.7)',
        zIndex: 1,
    },
    content: {
        position: 'relative',
        zIndex: 2,
        maxWidth: '800px',
        textAlign: 'center',
        margin: '0 auto',
    },
    headline: {
        fontSize: 'clamp(3rem, 8vw, 6rem)',
        marginBottom: '1rem',
        lineHeight: 1,
    },
    subhead: {
        fontSize: '1.25rem',
        color: 'var(--text-secondary)',
        marginBottom: '2.5rem',
    },
    actions: {
        display: 'flex',
        gap: '1rem',
        justifyContent: 'center',
        flexWrap: 'wrap',
    }
}

export default Hero
