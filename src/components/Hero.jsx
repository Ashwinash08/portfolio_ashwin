import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ashwinProfile from '../assets/ashwin-profile.jpg';

const METRICS = [
  { value: '8.5', label: 'CGPA in MCA', sub: 'East Point College' },
  { value: '5+', label: 'Projects Shipped', sub: 'Full-Stack & AI/ML' },
  { value: '2026', label: 'Graduating Class', sub: 'Available to Join' },
  { value: '100%', label: 'Code Quality', sub: 'Clean Architecture' }
];

const Hero = ({ onNavigate }) => {
  const [imgError, setImgError] = useState(false);

  const handleNav = (pageId) => {
    if (onNavigate) {
      onNavigate(pageId);
    } else {
      const el = document.getElementById(pageId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="hero-section"
      style={{
        position: 'relative',
        paddingTop: 'clamp(1rem, 2.5vw, 2.5rem)',
        paddingBottom: 'clamp(1.5rem, 3vw, 3rem)',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        {/* Nuance Architectural Hero Container */}
        <div className="nuance-hero-container">
          <div className="nuance-hero-grid">
            {/* Left Column: Editorial Headline & Identity */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="nuance-hero-content"
            >
              {/* Availability Status Badge */}
              <div className="hero-status-row">
                <span className="nuance-status-pill">
                  <span className="radar-dot" style={{ width: '8px', height: '8px' }} />
                  <span>AVAILABLE FOR FULL-TIME & INTERNSHIP ROLES</span>
                </span>
              </div>

              {/* Editorial Large Headline (Merriweather Serif) */}
              <h1 id="hero-title" className="nuance-hero-heading">
                I build <span className="nuance-italic-accent">software</span> that delivers measurable{' '}
                <span className="nuance-gradient-accent">impact</span>.
              </h1>

              {/* Sub-headline / Identity Lead */}
              <p className="nuance-hero-lead">
                Hello, I&apos;m <strong>Ashwin E</strong> — a final-semester MCA student at{' '}
                <strong>East Point College of Higher Education, Bangalore</strong>. I architect production-grade web systems
                with React, Python, and Django, and engineer practical AI/ML solutions built for scale and performance.
              </p>

              {/* CTA Action Buttons */}
              <div className="nuance-hero-actions">
                <button
                  onClick={() => handleNav('projects')}
                  className="nuance-btn-primary"
                  aria-label="View Selected Projects"
                >
                  <span>Explore Selected Works</span>
                  <span className="btn-arrow" aria-hidden="true">↗</span>
                </button>

                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav('contact');
                  }}
                  className="nuance-btn-ghost"
                  aria-label="Contact Ashwin E"
                >
                  <span>Get in Touch</span>
                  <span className="btn-arrow" aria-hidden="true">↗</span>
                </a>
              </div>

              {/* Metrics Strip (Space Grotesk typography) */}
              <div className="nuance-metrics-strip">
                {METRICS.map((metric, idx) => (
                  <div key={idx} className="nuance-metric-card">
                    <span className="metric-number">{metric.value}</span>
                    <span className="metric-label">{metric.label}</span>
                    <span className="metric-sub">{metric.sub}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Architectural Photo Frame with Corner Brackets */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="nuance-hero-portrait-col"
            >
              <div className="nuance-portrait-card">
                {/* Nuance Architectural Corner Brackets */}
                <div className="corner-bracket corner-tl" aria-hidden="true" />
                <div className="corner-bracket corner-tr" aria-hidden="true" />
                <div className="corner-bracket corner-bl" aria-hidden="true" />
                <div className="corner-bracket corner-br" aria-hidden="true" />

                <div className="portrait-image-wrapper">
                  {!imgError ? (
                    <img
                      src={ashwinProfile}
                      alt="Ashwin E - Full Stack & AI/ML Software Developer"
                      className="portrait-img"
                      onError={() => setImgError(true)}
                      width="380"
                      height="460"
                      loading="eager"
                      fetchPriority="high"
                    />
                  ) : (
                    <div className="portrait-fallback">
                      <span className="fallback-initials">AE</span>
                      <span className="fallback-name">Ashwin E</span>
                    </div>
                  )}

                  {/* Glassmorphic Overlay Badge */}
                  <div className="portrait-floating-tag">
                    <span className="radar-dot" style={{ width: '7px', height: '7px' }} />
                    <div className="tag-text-block">
                      <span className="tag-title">Ashwin E</span>
                      <span className="tag-subtitle">Software &amp; AI Engineer • MCA 2026</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
