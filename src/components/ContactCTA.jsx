import { MessageCircle } from 'lucide-react'

const ContactCTA = () => {
    return (
        <section style={styles.section}>
            <div className="container" style={styles.content}>
                <h2 style={styles.title}>Need Expert Advice? <span className="text-accent">Let's Chat!</span></h2>
                <p style={styles.subtitle}>
                    Discuss your next build, get a quote, or simply ask us about our services. We are here to help you unleash your vehicle's full potential.
                </p>
                <a href="#contact" className="btn btn-primary" style={styles.btn}>
                    <MessageCircle size={20} />
                    Connect on WhatsApp
                </a>
            </div>
        </section>
    )
}

const styles = {
    section: {
        padding: '6rem 0',
        backgroundColor: 'var(--bg-elevated)',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
    },
    content: {
        textAlign: 'center',
        maxWidth: '800px',
        margin: '0 auto',
    },
    title: {
        fontSize: '2.5rem',
        marginBottom: '1rem',
    },
    subtitle: {
        color: 'var(--text-secondary)',
        fontSize: '1.2rem',
        marginBottom: '2rem',
    },
    btn: {
        fontSize: '1.1rem',
        padding: '1rem 2rem',
        gap: '0.5rem',
    }
}

export default ContactCTA
