import ServiceGrid from '../components/ServiceGrid'
import ContactCTA from '../components/ContactCTA'

const Services = () => {
    return (
        <>
            <section style={styles.header}>
                <div className="container" style={styles.container}>
                    <h1 style={styles.title}>Our <span className="text-accent">Services</span></h1>
                    <p style={styles.subtitle}>Comprehensive automotive customization for true enthusiasts.</p>
                </div>
            </section>

            <ServiceGrid />

            <section className="section">
                <div className="container" style={styles.textSection}>
                    <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem' }}>Why Choose <span className="text-accent">Monster Mods?</span></h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                        We don't just bolt parts onto cars. We engineer experiences. Our state-of-the-art facility is equipped with the latest diagnostic tools, tuning software, and precision fabrication equipment.
                    </p>
                    <p style={{ color: 'var(--text-secondary)' }}>
                        Every build that leaves our shop carries the Monster Mods guarantee of quality, performance, and head-turning aesthetics.
                    </p>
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
    textSection: {
        maxWidth: '800px',
        textAlign: 'center',
    }
}

export default Services
