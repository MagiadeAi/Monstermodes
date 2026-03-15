import React from 'react';
import { Shield, Zap, TrendingUp } from 'lucide-react';

export default function BrandIntro() {
    return (
        <section className="brand-intro" style={{ padding: '8rem 0', backgroundColor: 'var(--bg-elevated)' }}>
            <div className="container">
                <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                    <span className="section-subtitle">About Us</span>
                    <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>
                        PRECISION. <span className="text-accent">POWER.</span> PRESTIGE.
                    </h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', marginBottom: '3rem', lineHeight: '1.8' }}>
                        Monster Mods is your ultimate destination for premium automotive customization. We don't just modify cars; we elevate them. With years of experience and a passion for perfection, our team delivers unparalleled quality in styling, performance, and vehicle detailing.
                    </p>
                    
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
                        <div style={{ textAlign: 'center', flex: '1', minWidth: '150px' }}>
                            <div style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}><Shield size={32} style={{ margin: '0 auto' }} /></div>
                            <h4 style={{ textTransform: 'uppercase', marginBottom: '0.25rem' }}>Premium Parts</h4>
                        </div>
                        <div style={{ textAlign: 'center', flex: '1', minWidth: '150px' }}>
                            <div style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}><Zap size={32} style={{ margin: '0 auto' }} /></div>
                            <h4 style={{ textTransform: 'uppercase', marginBottom: '0.25rem' }}>Expert Install</h4>
                        </div>
                        <div style={{ textAlign: 'center', flex: '1', minWidth: '150px' }}>
                            <div style={{ color: 'var(--accent-color)', marginBottom: '0.5rem' }}><TrendingUp size={32} style={{ margin: '0 auto' }} /></div>
                            <h4 style={{ textTransform: 'uppercase', marginBottom: '0.25rem' }}>Peak Performance</h4>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
