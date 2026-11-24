import React, { useState } from 'react';
import SpotlightCard from './SpotlightCard';
import { motion } from 'framer-motion';
import { educationData } from '../data/education';

const ENGINEERING_STEPS = [
  {
    step: '01',
    title: 'Discover',
    tagline: 'Analysis & Feasibility',
    desc: 'Unpacking problem statements, user requirements, and system constraints before writing a single line of code.',
    deliverables: ['System Scope & Goals', 'Tech Stack Selection', 'Feasibility Assessment']
  },
  {
    step: '02',
    title: 'Architect',
    tagline: 'System & Schema Design',
    desc: 'Structuring modular component hierarchies, database normalization, RESTful API contracts, and scalable data flows.',
    deliverables: ['Component Architecture', 'Database Schema (PostgreSQL/MongoDB)', 'API Contracts']
  },
  {
    step: '03',
    title: 'Develop',
    tagline: 'Clean Code & Implementation',
    desc: 'Building responsive React interfaces, secure Django/Node backends, and integrating robust AI/ML inference pipelines.',
    deliverables: ['Type-Safe Full Stack', 'AI Model Integration', 'REST APIs & WebSockets']
  },
  {
    step: '04',
    title: 'Validate',
    tagline: 'Testing & Optimization',
    desc: 'Rigorous validation through API endpoint testing, performance profiling, responsive cross-device audits, and debugging.',
    deliverables: ['Unit & Integration Tests', 'Lighthouse 95+ Audit', 'Cross-Device Responsiveness']
  },
  {
    step: '05',
    title: 'Deploy',
    tagline: 'Containerization & Delivery',
    desc: 'Packaging runtime environments with Docker, setting up CI/CD automation, and ensuring zero-downtime production builds.',
    deliverables: ['Docker Containers', 'CI/CD Pipeline', 'Production Monitoring']
  }
];

const Education = () => {
  const [activeStep, setActiveStep] = useState(2); // default to Phase 03: Develop

  return (
    <section id="bento" aria-labelledby="education-title" className="nuance-section">
      <div className="nuance-section-container">
        {/* Nuance Section Header */}
        <div className="nuance-section-header">
          <div className="nuance-badge-wrap">
            <span className="nuance-micro-badge">MY PROCESS &amp; JOURNEY</span>
          </div>
          <h2 id="education-title" className="nuance-editorial-title">
            Academic rigor paired with <em>structured</em> discipline.
          </h2>
          <p className="nuance-editorial-sub">
            Formal Master of Computer Applications grounding combined with an agile, end-to-end software development lifecycle.
          </p>
        </div>

        {/* Bento Grid: Academic Milestones on Left | Engineering Lifecycle on Right */}
        <div className="nuance-bento-layout">
          {/* Left Column: Academic Credentials */}
          <div className="bento-column-left">
            <div className="bento-column-header">
              <span className="bento-bullet">◆</span>
              <h3 className="bento-title-text">Academic Milestones</h3>
            </div>

            <div className="bento-edu-cards-stack">
              {educationData.map((item, index) => {
                const isPursuing = item.status === 'Pursuing';
                const hasBoth = Boolean(item.gradeType === 'CGPA' && item.percentage);

                return (
                  <motion.div
                    key={item.degree}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
                  >
                    <SpotlightCard
                      className="bento-edu-card"
                      spotlightColor="var(--card-hover-glow)"
                    >
                      <div className="corner-bracket corner-tl" aria-hidden="true" />
                      <div className="corner-bracket corner-tr" aria-hidden="true" />
                      <div className="corner-bracket corner-bl" aria-hidden="true" />
                      <div className="corner-bracket corner-br" aria-hidden="true" />

                      {/* Top Info Row */}
                      <div className="edu-top-flex">
                        <div className="edu-icon-container" aria-hidden="true">
                          {item.icon}
                        </div>
                        <div className="edu-info-group">
                          <div className="edu-heading-row">
                            <h4 className="edu-degree-heading">{item.degree}</h4>
                            {isPursuing && <span className="edu-current-badge">PURSUING</span>}
                          </div>
                          <span className="edu-college-name">{item.institution}</span>
                        </div>
                      </div>

                      {/* CGPA AND PERCENTAGE ON THE NEXT LINE (Strictly separate line) */}
                      <div className="edu-scores-next-line">
                        {hasBoth ? (
                          <>
                            <div className="edu-score-chip">
                              <span className="score-type-label">CGPA:</span>
                              <span className="score-value-bold">{item.score}</span>
                            </div>
                            <div className="edu-score-chip">
                              <span className="score-type-label">Percentage:</span>
                              <span className="score-value-bold">{item.percentage}</span>
                            </div>
                          </>
                        ) : (
                          <div className="edu-score-chip">
                            <span className="score-type-label">Score:</span>
                            <span className="score-value-bold">{item.score}</span>
                          </div>
                        )}
                      </div>

                      <div className="edu-card-divider-line" />

                      {/* Card Bottom Meta */}
                      <div className="edu-bottom-flex">
                        <span className="edu-meta-field">Computer Science &amp; Engineering</span>
                        <span className="edu-period-badge">{item.period}</span>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Engineering Lifecycle Tracker & Craftsmanship */}
          <div className="bento-column-right">
            <div className="bento-column-header">
              <span className="bento-bullet">◆</span>
              <h3 className="bento-title-text">Software Engineering Process</h3>
            </div>

            {/* Stepper Card */}
            <div className="nuance-process-card">
              <div className="corner-bracket corner-tl" aria-hidden="true" />
              <div className="corner-bracket corner-tr" aria-hidden="true" />
              <div className="corner-bracket corner-bl" aria-hidden="true" />
              <div className="corner-bracket corner-br" aria-hidden="true" />

              <div className="stepper-buttons-row" role="tablist" aria-label="Software engineering phases">
                {ENGINEERING_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    role="tab"
                    id={`phase-tab-${s.step}`}
                    aria-selected={activeStep === idx}
                    aria-controls={`phase-panel-${s.step}`}
                    onClick={() => setActiveStep(idx)}
                    className={`stepper-btn-chip ${activeStep === idx ? 'active' : ''}`}
                  >
                    <span className="chip-phase-num">{s.step}</span>
                    <span className="chip-phase-label">{s.title}</span>
                  </button>
                ))}
              </div>

              {/* Active Step Details */}
              <div
                id={`phase-panel-${ENGINEERING_STEPS[activeStep].step}`}
                role="tabpanel"
                aria-labelledby={`phase-tab-${ENGINEERING_STEPS[activeStep].step}`}
                className="stepper-active-box"
              >
                <div className="stepper-meta-row">
                  <span className="phase-indicator">PHASE {ENGINEERING_STEPS[activeStep].step}</span>
                  <span className="phase-tagline">{ENGINEERING_STEPS[activeStep].tagline}</span>
                </div>
                <h4 className="active-phase-title">{ENGINEERING_STEPS[activeStep].title}</h4>
                <p className="active-phase-desc">{ENGINEERING_STEPS[activeStep].desc}</p>

                <div className="stepper-deliverables-wrap">
                  <span className="deliverables-heading">Key Deliverables:</span>
                  <div className="deliverables-chips-row">
                    {ENGINEERING_STEPS[activeStep].deliverables.map((item) => (
                      <span key={item} className="deliverable-chip">
                        ✓ {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Craftsmanship Philosophy Card (Nuance Exact) */}
            <div className="nuance-craft-card">
              <div className="corner-bracket corner-tl" aria-hidden="true" />
              <div className="corner-bracket corner-tr" aria-hidden="true" />
              <div className="corner-bracket corner-bl" aria-hidden="true" />
              <div className="corner-bracket corner-br" aria-hidden="true" />

              <span className="craft-eyebrow">ENGINEERING CRAFTSMANSHIP</span>
              <blockquote className="craft-quote-text">
                &ldquo;I don&apos;t build software to impress. I build to express, solve real friction, and architect enduring reliability.&rdquo;
              </blockquote>
              <div className="craft-author-tag">
                <span className="author-bold">Ashwin E</span>
                <span className="author-role-sub">• Full-Stack &amp; AI Engineer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
