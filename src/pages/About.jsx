import ContactCTA from '../components/ContactCTA'

const About = () => {
    return (
        <>
            <section style={styles.header}>
                <div className="container" style={styles.container}>
                    <h1 style={styles.title}>About <span className="text-accent">Monster Mods</span></h1>
                    <p style={styles.subtitle}>Passion for performance. Obsession with perfection.</p>
                </div>
            </section>

            <section className="section">
                <div className="container" style={styles.content}>
                    <div style={styles.imageBox}>
                        <img
                            src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Workshop"
                            style={styles.image}
                        />
                    </div>
                    <div style={styles.textContainer}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Our <span className="text-accent">Story</span></h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                            Founded with a rebel spirit and a lofty objective: to offer premium automotive modifications while leading the way for socially conscious businesses.
                        </p>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                            We started in a small standalone garage with nothing but a set of tools and a vision. Today, Monster Mods is a premier destination for automotive enthusiasts seeking to elevate their vehicles beyond stock capabilities.
                        </p>
                        <div style={styles.statsRow}>
                            <div style={styles.statBox}>
                                <h3 style={styles.statNumber}>10+</h3>
                                <p style={styles.statLabel}>Years Experience</p>
                            </div>
                            <div style={styles.statBox}>
                                <h3 style={styles.statNumber}>500+</h3>
                                <p style={styles.statLabel}>Builds Completed</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <ContactCTA />
        </>
    )
}

const styles = {
    header: {
        padding: '8rem 0 4rem',
        backgroundColor: 'var(--card-bg)',
        borderBottom: '1px solid var(--border-color)',
        textAlign: 'center',
    },
    container: {
        maxWidth: '800px',
    },
    title: {
        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
        marginBottom: '1rem',
    },
    subtitle: {
        color: 'var(--text-secondary)',
        fontSize: '1.2rem',
    },
    content: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '4rem',
        alignItems: 'center',
    },
    imageBox: {
        borderRadius: '12px',
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
    },
    image: {
        width: '100%',
        display: 'block',
    },
    textContainer: {
        display: 'flex',
        flexDirection: 'column',
    },
    statsRow: {
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '2rem',
        marginTop: '2rem',
        paddingTop: '2rem',
        borderTop: '1px solid var(--border-color)',
    },
    statBox: {
        textAlign: 'left',
    },
    statNumber: {
        fontSize: '2.5rem',
        color: 'var(--accent-color)',
        marginBottom: '0.2rem',
    },
    statLabel: {
        color: 'var(--text-secondary)',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        fontSize: '0.85rem',
    }
}

export default About
