import BuildCard from './BuildCard'

const GalleryGrid = ({ limit }) => {
    // Placeholder images for builds
    const builds = [
        { title: "Satin Black Thar", category: "SUV Styling", img: "/assets/projects/thar-black.jpg" },
        { title: "Verna Aero Kit", category: "Sedan Performance", img: "/assets/projects/verna-aero-kit.jpg" },
        { title: "Polo GTI Wrap", category: "Hatchback", img: "/assets/projects/polo-gti-wrap.jpg" },
        { title: "Defender Expedition", category: "Off-Road", img: "/assets/gallery/build-1.jpg" },
        { title: "M3 Competition", category: "Performance Tuning", img: "/assets/gallery/build-2.jpg" },
        { title: "Creta Knight Edition", category: "Custom Lighting", img: "/assets/gallery/build-3.jpg" },
    ]

    const displayBuilds = limit ? builds.slice(0, limit) : builds;

    return (
        <section className="section">
            <div className="container">
                <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>Latest <span className="text-accent">Builds</span></h2>
                <div style={styles.grid}>
                    {displayBuilds.map((build, idx) => (
                        <BuildCard
                            key={idx}
                            title={build.title}
                            category={build.category}
                            imgUrl={build.img}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

const styles = {
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
        gap: '2rem',
    }
}

export default GalleryGrid
