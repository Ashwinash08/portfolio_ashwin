import React, { useState } from 'react';
import SpotlightCard from './SpotlightCard';
import { motion } from 'framer-motion';
import { educationData } from '../data/education';

const ENGINEERING_STEPS = [
  {
    step: '01',
    title: 'Discover',
    tagline: 'Analysis & Feasibility',
    desc: 'Unpacking problem statements, gathering requirements, and analyzing system constraints before writing a single line of code.'
  },
  {
    step: '02',
    title: 'Architect',
    tagline: 'System & Schema Design',
    desc: 'Structuring modular component hierarchies, database normalization, REST API contracts, and state management flow.'
  },
  {
    step: '03',
    title: 'Develop',
    tagline: 'Clean Code & Full-Stack Implementation',
    desc: 'Building responsive React interfaces, secure Django/Node backends, and integrating robust AI/ML inference pipelines.'
  },
  {
    step: '04',
    title: 'Validate',
    tagline: 'Testing & Optimization',
    desc: 'Rigorous validation through API endpoint testing, performance profiling, responsive cross-device audits, and debugging.'
  },
  {
    step: '05',
    title: 'Deploy',
    tagline: 'Containerization & Delivery',
    desc: 'Packaging environments with Docker, automating deployment workflows, and delivering zero-downtime production software.'
  }
];

const Education = () => {
  const [activeStep, setActiveStep] = useState(2); // default to 'Develop'

  return (
    <section id="education" aria-labelledby="education-title" className="section" style={{ position: 'relative' }}>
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
            <span className="nuance-section-badge">ACADEMIC JOURNEY &amp; PROCESS</span>
          </div>
          <h2 id="education-title" className="nuance-section-title">
            Foundation built on <em>rigor</em>, executed with discipline.
          </h2>
          <p className="nuance-section-subtitle">
            My formal computer applications education alongside a battle-tested software engineering process.
          </p>
        </motion.div>

        {/* Bento Grid: Left Column (Education) | Right Column (Engineering Process & Philosophy) */}
        <div className="nuance-bento-grid">
          {/* Left Column: Academic Credentials */}
          <div className="nuance-bento-col-edu">
            <h3 className="bento-col-heading">
              <span className="bento-badge-bullet">◆</span> Academic Milestones
            </h3>

            <div className="education-cards-stack">
              {educationData.map((item, index) => {
                const isPursuing = item.status === 'Pursuing';
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ y: -3 }}
                  >
                    <SpotlightCard
                      className="education-nuance-card nuance-corner-card"
                      spotlightColor="rgba(0, 210, 255, 0.18)"
                    >
                      <div className="corner-bracket corner-tl" aria-hidden="true" />
                      <div className="corner-bracket corner-tr" aria-hidden="true" />
                      <div className="corner-bracket corner-bl" aria-hidden="true" />
                      <div className="corner-bracket corner-br" aria-hidden="true" />

                      <div className="edu-card-top">
                        <div className="edu-icon-badge">{item.icon}</div>
                        <div className="edu-header-meta">
                          <div className="edu-title-row">
                            <h4 className="edu-degree-title">{item.degree}</h4>
                            {isPursuing && <span className="edu-live-tag">CURRENT</span>}
                          </div>
                          <span className="edu-institution-name">{item.institution}</span>
                        </div>
                      </div>

                      <div className="edu-card-divider" />

                      <div className="edu-card-bottom">
                        <div className="edu-score-pill">
                          <span className="edu-score-label">{item.gradeType}</span>
                          <span className="edu-score-val">{item.score}</span>
                        </div>
                        <span className="edu-period-text">{item.period}</span>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Engineering Process & Craft */}
          <div className="nuance-bento-col-process">
            <h3 className="bento-col-heading">
              <span className="bento-badge-bullet">◆</span> Software Engineering Lifecycle
            </h3>

            {/* Interactive Process Stepper Card */}
            <div className="process-tracker-card nuance-corner-card">
              <div className="corner-bracket corner-tl" aria-hidden="true" />
              <div className="corner-bracket corner-tr" aria-hidden="true" />
              <div className="corner-bracket corner-bl" aria-hidden="true" />
              <div className="corner-bracket corner-br" aria-hidden="true" />

              <div className="process-stepper-nav">
                {ENGINEERING_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    onClick={() => setActiveStep(idx)}
                    className={`step-nav-btn ${activeStep === idx ? 'active' : ''}`}
                    aria-label={`View step ${s.step}: ${s.title}`}
                  >
                    <span className="step-nav-num">{s.step}</span>
                    <span className="step-nav-label">{s.title}</span>
                  </button>
                ))}
              </div>

              {/* Active Step Showcase */}
              <div className="active-step-content">
                <div className="step-badge-row">
                  <span className="active-step-index">PHASE {ENGINEERING_STEPS[activeStep].step}</span>
                  <span className="active-step-tagline">{ENGINEERING_STEPS[activeStep].tagline}</span>
                </div>
                <h4 className="active-step-title">{ENGINEERING_STEPS[activeStep].title}</h4>
                <p className="active-step-desc">{ENGINEERING_STEPS[activeStep].desc}</p>
              </div>
            </div>

            {/* Philosophy Card */}
            <div className="philosophy-card nuance-corner-card" style={{ marginTop: '1.25rem' }}>
              <div className="corner-bracket corner-tl" aria-hidden="true" />
              <div className="corner-bracket corner-tr" aria-hidden="true" />
              <div className="corner-bracket corner-bl" aria-hidden="true" />
              <div className="corner-bracket corner-br" aria-hidden="true" />

              <span className="philosophy-micro-label">ENGINEERING PHILOSOPHY</span>
              <p className="philosophy-quote">
                &ldquo;I don&apos;t build software merely to add complexity. I build to solve real friction, architect clean systems, and deliver enduring reliability.&rdquo;
              </p>
              <div className="philosophy-author">
                <span className="author-name">Ashwin E</span>
                <span className="author-role">• Full Stack &amp; AI Developer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
