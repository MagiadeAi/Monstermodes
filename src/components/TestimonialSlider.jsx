import { Quote } from 'lucide-react'

const TestimonialSlider = () => {
    const testimonials = [
        {
            text: "Monster Mods completely transformed my Thar. The build quality and attention to detail is unmatched in the city.",
            author: "Rahul S."
        },
        {
            text: "Got the custom ambient lighting and stage 2 tune for my Polo. These guys are absolute professionals.",
            author: "Vikram K."
        },
        {
            text: "The PPF job on my new Defender looks flawless. It's been 6 months and still shines like day one.",
            author: "Ananya D."
        }
    ]

    return (
        <section className="section bg-card">
            <div className="container" style={styles.container}>
                <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>Client <span className="text-accent">Stories</span></h2>

                <div style={styles.grid}>
                    {testimonials.map((test, idx) => (
                        <div key={idx} style={styles.card}>
                            <Quote size={40} className="text-accent" style={styles.icon} />
                            <p style={styles.text}>"{test.text}"</p>
                            <h4 style={styles.author}>- {test.author}</h4>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

const styles = {
    container: {
        textAlign: 'center',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '2rem',
    },
    card: {
        backgroundColor: 'var(--bg-elevated)',
        padding: '3rem 2rem',
        borderRadius: 'var(--border-radius)',
        border: '1px solid var(--border-color)',
        position: 'relative',
    },
    icon: {
        opacity: 0.2,
        position: 'absolute',
        top: '2rem',
        left: '2rem',
    },
    text: {
        fontSize: '1.1rem',
        fontStyle: 'italic',
        color: 'var(--text-secondary)',
        marginBottom: '1.5rem',
        position: 'relative',
        zIndex: 2,
    },
    author: {
        fontSize: '1rem',
        color: 'white',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
    }
}

export default TestimonialSlider
