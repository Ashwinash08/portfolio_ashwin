import React from 'react';
import SpotlightCard from './SpotlightCard';
import { motion } from 'framer-motion';
import { experiences } from '../data/experience';

const Experience = () => {
  return (
    <section id="internship" aria-labelledby="internship-title" className="nuance-section">
      <div className="nuance-section-container">
        {/* Nuance Section Header */}
        <div className="nuance-section-header">
          <div className="nuance-badge-wrap">
            <span className="nuance-micro-badge">INTERNSHIPS &amp; INDUSTRY EXPERIENCE</span>
          </div>
          <h2 id="internship-title" className="nuance-editorial-title">
            Hands-on industry <em>experience</em> building software.
          </h2>
          <p className="nuance-editorial-sub">
            Practical internships in applied machine learning, neural networks, and production web engineering.
          </p>
        </div>

        {/* 2-Column Architectural Grid */}
        <div className="nuance-internship-grid">
          {experiences.map((exp, idx) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              style={{ height: '100%' }}
            >
              <SpotlightCard
                className="nuance-internship-card"
                spotlightColor="var(--card-hover-glow)"
              >
                <div className="corner-bracket corner-tl" aria-hidden="true" />
                <div className="corner-bracket corner-tr" aria-hidden="true" />
                <div className="corner-bracket corner-bl" aria-hidden="true" />
                <div className="corner-bracket corner-br" aria-hidden="true" />

                <div className="internship-top-group">
                  <div className="internship-meta-row">
                    <h3 className="internship-company-title">{exp.company}</h3>
                    <span className="internship-duration-badge">
                      {exp.duration} • {exp.period}
                    </span>
                  </div>

                  <h4 className="internship-role-title">{exp.position}</h4>
                  <p className="internship-desc">{exp.description}</p>
                </div>

                <div className="internship-bottom-group">
                  <div className="internship-tech-pills">
                    {exp.tech.map((skill, sIdx) => (
                      <span key={sIdx} className="internship-tech-tag">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="internship-actions-row">
                    {exp.certificateUrl ? (
                      <a
                        href={exp.certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nuance-btn-dark-sm"
                        aria-label={`View Certificate for ${exp.company}`}
                      >
                        <span>View Certificate</span>
                      </a>
                    ) : (
                      <span className="nuance-btn-outline-sm cert-placeholder">
                        <span>Certificate on Request</span>
                      </span>
                    )}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
