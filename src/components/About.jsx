import React from 'react';
import { motion } from 'framer-motion';
import SpotlightCard from './SpotlightCard';

const ABOUT_PILLARS = [
  {
    num: '01',
    title: 'Academic Excellence',
    desc: 'Graduated with an 8.5 CGPA in Master of Computer Applications at East Point College of Higher Education, Bangalore, with deep foundations in data structures, algorithms, and database systems.'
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
    <section id="about" aria-labelledby="about-title" className="nuance-section">
      <div className="nuance-section-container">
        {/* Nuance Section Header */}
        <div className="nuance-section-header">
          <div className="nuance-badge-wrap">
            <span className="nuance-micro-badge">ABOUT ASHWIN</span>
          </div>
          <h2 id="about-title" className="nuance-editorial-title">
            Engineering software with <em>craft</em>, precision, and purpose.
          </h2>
          <p className="nuance-editorial-sub">
            I am a passionate and motivated MCA graduate with a strong foundation in Full Stack Web Development, Artificial Intelligence, and emerging technologies. I enjoy building responsive, user-friendly web applications and developing innovative solutions to real-world problems. I have hands-on experience with various programming languages, frameworks, databases, and development tools, and I am always eager to learn new technologies and enhance my technical skills.
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="nuance-about-grid">
          {ABOUT_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              style={{ height: '100%' }}
            >
              <SpotlightCard
                className="about-pillar-card"
                spotlightColor="rgba(0, 168, 37, 0.08)"
              >
                <div className="corner-bracket corner-tl" aria-hidden="true" />
                <div className="corner-bracket corner-tr" aria-hidden="true" />
                <div className="corner-bracket corner-bl" aria-hidden="true" />
                <div className="corner-bracket corner-br" aria-hidden="true" />

                <div className="pillar-header-row">
                  <span className="pillar-num-badge">{pillar.num}</span>
                  <span className="pillar-sparkle">✦</span>
                </div>
                <h3 className="pillar-title-text">{pillar.title}</h3>
                <p className="pillar-desc-text">{pillar.desc}</p>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Status Callout Banner */}
        <div className="about-status-strip">
          <div className="corner-bracket corner-tl" aria-hidden="true" />
          <div className="corner-bracket corner-tr" aria-hidden="true" />
          <div className="corner-bracket corner-bl" aria-hidden="true" />
          <div className="corner-bracket corner-br" aria-hidden="true" />

          <div className="status-strip-inner">
            <div className="status-strip-text-col">
              <span className="nuance-role-badge">
                <span className="nuance-green-dot" aria-hidden="true" />
                <span>IMMEDIATE AVAILABILITY</span>
              </span>
              <p className="status-strip-lead">
                Actively seeking full-time Software Developer, Full-Stack Engineer, and AI/ML Associate opportunities across Bangalore or global remote teams.
              </p>
            </div>

            <div className="status-strip-cta-col">
              <a
                href="/ASHWIN_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="nuance-cta-btn-dark"
                aria-label="Download Ashwin E Resume PDF"
              >
                <span>Download Resume</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
