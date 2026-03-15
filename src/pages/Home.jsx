import Hero from '../components/Hero'
import ServiceGrid from '../components/ServiceGrid'
import GalleryGrid from '../components/GalleryGrid'
import SpotlightBanner from '../components/SpotlightBanner'
import TestimonialSlider from '../components/TestimonialSlider'
import ContactCTA from '../components/ContactCTA'
import BrandIntro from '../components/BrandIntro'
import FeaturedProducts from '../components/FeaturedProducts'

const Home = () => {
    return (
        <>
            <Hero />
            <BrandIntro />
            <ServiceGrid />
            <FeaturedProducts />
            <GalleryGrid limit={4} />
            <SpotlightBanner
                title="ELEVATE YOUR INTERIOR"
                subtitle="Premium starlight headliners and ambient lighting kits custom fitted for your vehicle."
                bgImage="https://images.unsplash.com/photo-1543486958-d783bfbf7f8e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
                ctaText="View Lighting Options"
                ctaLink="/services"
            />
            <TestimonialSlider />
            <ContactCTA />
        </>
    )
}

export default Home
