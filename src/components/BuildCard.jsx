import { Link } from 'react-router-dom'

const BuildCard = ({ title, imgUrl, category }) => {
    return (
        <div className="build-card" style={styles.card}>
            <div style={styles.imgContainer}>
                <img 
                    src={imgUrl} 
                    alt={title} 
                    className="build-card-img" 
                    style={styles.img} 
                    onError={(e) => { e.target.onerror = null; e.target.src = '/assets/placeholders/car.jpg'; }}
                    loading="lazy"
                />
                <div className="build-card-overlay" style={styles.overlay}>
                    <Link to="/gallery" className="btn btn-primary">View Build</Link>
                </div>
            </div>
            <div style={styles.content}>
                <div style={styles.category}>{category}</div>
                <h3 style={styles.title}>{title}</h3>
            </div>
        </div>
    )
}

const styles = {
    card: {
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'var(--card-bg)',
        borderRadius: 'var(--border-radius)',
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
    },
    imgContainer: {
        position: 'relative',
        paddingTop: '66%', // 3:2 aspect ratio
        overflow: 'hidden',
        group: 'hover',
    },
    img: {
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.5s ease',
    },
    overlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 0,
        transition: 'opacity 0.3s ease',
    },
    content: {
        padding: '1.5rem',
    },
    category: {
        color: 'var(--accent-color)',
        fontSize: '0.8rem',
        textTransform: 'uppercase',
        fontWeight: 700,
        marginBottom: '0.5rem',
        letterSpacing: '0.05em',
    },
    title: {
        fontSize: '1.4rem',
        margin: 0,
    }
}

export default BuildCard
