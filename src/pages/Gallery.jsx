import GalleryGrid from '../components/GalleryGrid'
import ContactCTA from '../components/ContactCTA'

const Gallery = () => {
    return (
        <>
            <section style={styles.header}>
                <div className="container" style={styles.container}>
                    <h1 style={styles.title}>Build <span className="text-accent">Gallery</span></h1>
                    <p style={styles.subtitle}>Explore our latest projects and get inspired for your own build.</p>
                </div>
            </section>

            {/* We don't pass limit, so it shows all */}
            <GalleryGrid />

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
    }
}

export default Gallery
