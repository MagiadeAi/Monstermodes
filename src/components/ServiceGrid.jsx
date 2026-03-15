import { Settings, Droplet, Sun, Shield } from 'lucide-react'

const ServiceGrid = () => {
    const services = [
        {
            title: "Premium Styling",
            icon: <Settings size={40} className="text-accent" />,
            desc: "Custom body kits, alloy wheels, and aesthetic upgrades for a menacing look.",
            img: "/assets/services/premium-styling.jpg"
        },
        {
            title: "Custom Lighting",
            icon: <Sun size={40} className="text-accent" />,
            desc: "Ambient interior lighting, LED headlamps, and custom lightbar installations.",
            img: "/assets/services/custom-lighting-new.jpg"
        },
        {
            title: "Paint Protection",
            icon: <Shield size={40} className="text-accent" />,
            desc: "High-quality PPF and ceramic coating to keep your beast pristine.",
            img: "/assets/services/paint-protection.jpg"
        },
        {
            title: "Performance",
            icon: <Droplet size={40} className="text-accent" />,
            desc: "Engine tuning, exhaust systems, and brake upgrades.",
            img: "/assets/services/performance-upgrades.jpg"
        }
    ]

    return (
        <section className="section bg-card" id="services" style={{ padding: 'var(--section-padding) 0', backgroundColor: 'var(--bg-elevated)' }}>
            <div className="container">
                <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>Our <span className="text-accent">Expertise</span></h2>

                <div style={styles.grid}>
                    {services.map((srv, idx) => (
                        <div key={idx} className="product-card" style={styles.card}>
                            <div style={{ width: '100%', height: '200px', overflow: 'hidden', borderBottom: '1px solid var(--border-color)' }}>
                                <img 
                                    src={srv.img} 
                                    alt={srv.title} 
                                    onError={(e) => { e.target.onerror = null; e.target.src = '/assets/placeholders/service.jpg'; }}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
                                    loading="lazy"
                                />
                            </div>
                            <div style={{ padding: '2rem' }}>
                                <div style={styles.iconWrapper}>{srv.icon}</div>
                                <h3 style={styles.cardTitle}>{srv.title}</h3>
                                <p style={styles.cardDesc}>{srv.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem',
    },
    card: {
        backgroundColor: 'var(--bg-color)',
        borderRadius: 'var(--border-radius)',
        textAlign: 'center',
        border: '1px solid var(--border-color)',
        transition: 'transform 0.3s ease',
        overflow: 'hidden',
    },
    iconWrapper: {
        marginBottom: '1.5rem',
        display: 'flex',
        justifyContent: 'center',
    },
    cardTitle: {
        fontSize: '1.3rem',
        marginBottom: '1rem',
    },
    cardDesc: {
        color: 'var(--text-secondary)',
        fontSize: '0.95rem',
    }
}

export default ServiceGrid
