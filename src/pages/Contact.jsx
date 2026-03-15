import { MapPin, Phone, Mail, Clock } from 'lucide-react'

const Contact = () => {
    return (
        <>
            <section style={styles.header}>
                <div className="container" style={styles.container}>
                    <h1 style={styles.title}>Contact <span className="text-accent">Us</span></h1>
                    <p style={styles.subtitle}>Get in touch to discuss your next big build.</p>
                </div>
            </section>

            <section className="section">
                <div className="container" style={styles.content}>
                    {/* Contact Info */}
                    <div style={styles.infoCol}>
                        <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Let's <span className="text-accent">Talk</span></h2>

                        <div style={styles.infoBlock}>
                            <div style={styles.iconBox}><Phone className="text-accent" /></div>
                            <div>
                                <h4 style={styles.infoTitle}>Call Us</h4>
                                <p style={styles.infoText}>+1 (555) 123-4567</p>
                            </div>
                        </div>

                        <div style={styles.infoBlock}>
                            <div style={styles.iconBox}><Mail className="text-accent" /></div>
                            <div>
                                <h4 style={styles.infoTitle}>Email</h4>
                                <p style={styles.infoText}>info@monstermods.com</p>
                            </div>
                        </div>

                        <div style={styles.infoBlock}>
                            <div style={styles.iconBox}><MapPin className="text-accent" /></div>
                            <div>
                                <h4 style={styles.infoTitle}>Visit Us</h4>
                                <p style={styles.infoText}>123 Performance Blvd.<br />Auto City, ST 12345</p>
                            </div>
                        </div>

                        <div style={styles.infoBlock}>
                            <div style={styles.iconBox}><Clock className="text-accent" /></div>
                            <div>
                                <h4 style={styles.infoTitle}>Business Hours</h4>
                                <p style={styles.infoText}>Mon - Sat: 9:00 AM - 7:00 PM<br />Sunday: Closed</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div style={styles.formCol}>
                        <form style={styles.form} onSubmit={(e) => e.preventDefault()}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Send a Message</h3>

                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Name</label>
                                <input type="text" style={styles.input} placeholder="John Doe" />
                            </div>

                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Phone / Email</label>
                                <input type="text" style={styles.input} placeholder="+1 234 567 8900" />
                            </div>

                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Vehicle Model</label>
                                <input type="text" style={styles.input} placeholder="e.g. 2023 BMW M3" />
                            </div>

                            <div style={styles.inputGroup}>
                                <label style={styles.label}>Message</label>
                                <textarea style={{ ...styles.input, minHeight: '150px', resize: 'vertical' }} placeholder="What do you want to build?"></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '1rem' }}>
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </section>

            {/* Map Placeholder */}
            <div style={styles.mapContainer}>
                <div style={styles.mapOverlay}>
                    <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Interactive Map Placeholder</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>Embed Google Maps iframe here.</p>
                </div>
            </div>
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
    },
    infoCol: {
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
    },
    infoBlock: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: '1.5rem',
    },
    iconBox: {
        backgroundColor: 'var(--card-bg)',
        padding: '1rem',
        borderRadius: 'var(--border-radius)',
        border: '1px solid var(--border-color)',
    },
    infoTitle: {
        fontSize: '1.1rem',
        marginBottom: '0.25rem',
    },
    infoText: {
        color: 'var(--text-secondary)',
        lineHeight: 1.5,
    },
    formCol: {
        backgroundColor: 'var(--card-bg)',
        padding: '3rem 2rem',
        borderRadius: 'var(--border-radius)',
        border: '1px solid var(--border-color)',
    },
    form: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
    },
    inputGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.5rem',
    },
    label: {
        fontSize: '0.9rem',
        fontWeight: 600,
        color: 'var(--text-secondary)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
    },
    input: {
        backgroundColor: 'var(--bg-elevated)',
        border: '1px solid var(--border-color)',
        padding: '1rem',
        borderRadius: '6px',
        color: 'white',
        fontFamily: 'var(--font-sans)',
        outline: 'none',
        transition: 'border-color 0.2s',
    },
    mapContainer: {
        height: '400px',
        backgroundColor: 'var(--card-bg)',
        borderTop: '1px solid var(--border-color)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    mapOverlay: {
        textAlign: 'center',
    }
}

export default Contact
