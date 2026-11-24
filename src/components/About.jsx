import React from 'react';
import { motion } from 'framer-motion';
import SpotlightCard from './SpotlightCard';

const ABOUT_PILLARS = [
  {
    num: '01',
    title: 'Academic Excellence',
    desc: 'Maintaining an 8.5 CGPA in Master of Computer Applications at East Point College, Bangalore, with deep foundations in data structures, algorithms, and database systems.'
  },
  {
    num: '02',
    title: 'Full-Stack Execution',
    desc: 'Bridging responsive React interfaces with high-performance Python & Django backends, relational PostgreSQL schemas, and secure tokenized authentication pipelines.'
  },
  {
    num: '03',
    title: 'Practical AI & ML',
    desc: 'Building actionable machine learning solutions — from cryptocurrency time-series price models with LSTM to healthcare computer vision digital twins and blockchain provenance.'
  }
];

const About = () => {
  return (
    <section id="about" aria-labelledby="about-title" className="section" style={{ position: 'relative' }}>
      <div className="container">
        {/* Nuance Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginBottom: 'clamp(1.75rem, 3vw, 2.5rem)' }}
        >
          <div className="nuance-badge-row">
            <span className="nuance-section-badge">ABOUT ASHWIN</span>
          </div>
          <h2 id="about-title" className="nuance-section-title">
            Engineering software with <em>craft</em>, precision, and purpose.
          </h2>
          <p className="nuance-section-subtitle">
            I am currently in the final semester of my MCA at East Point College of Higher Education, Bangalore, actively seeking software developer roles where I can deliver production value.
          </p>
        </motion.div>

        {/* 3 Pillars Grid */}
        <div className="about-pillars-grid">
          {ABOUT_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{ height: '100%' }}
            >
              <SpotlightCard
                className="about-pillar-card nuance-corner-card"
                spotlightColor="rgba(0, 210, 255, 0.16)"
              >
                <div className="corner-bracket corner-tl" aria-hidden="true" />
                <div className="corner-bracket corner-tr" aria-hidden="true" />
                <div className="corner-bracket corner-bl" aria-hidden="true" />
                <div className="corner-bracket corner-br" aria-hidden="true" />

                <div className="pillar-header">
                  <span className="pillar-num">{pillar.num}</span>
                  <span className="pillar-dot">✦</span>
                </div>
                <h3 className="pillar-title">{pillar.title}</h3>
                <p className="pillar-desc">{pillar.desc}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Status Callout Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, delay: 0.2 }}
          style={{ marginTop: '1.5rem' }}
        >
          <div className="about-status-banner nuance-corner-card">
            <div className="corner-bracket corner-tl" aria-hidden="true" />
            <div className="corner-bracket corner-tr" aria-hidden="true" />
            <div className="corner-bracket corner-bl" aria-hidden="true" />
            <div className="corner-bracket corner-br" aria-hidden="true" />

            <div className="status-banner-content">
              <div className="status-banner-left">
                <span className="nuance-status-pill">
                  <span className="radar-dot" style={{ width: '7px', height: '7px' }} />
                  <span>IMMEDIATE AVAILABILITY</span>
                </span>
                <p className="status-banner-text">
                  Open to full-time Software Developer, Full-Stack Engineer, and AI/ML Associate opportunities across Bangalore or remote teams globally.
                </p>
              </div>

              <div className="status-banner-right">
                <a
                  href="/ASHWIN_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nuance-btn-primary"
                  aria-label="Download Ashwin E Resume"
                >
                  <span>Download Resume</span>
                  <span className="btn-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
