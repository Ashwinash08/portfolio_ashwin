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

        {/* Bento Grid: Academic Journey on Left | Engineering Lifecycle on Right */}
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
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: index * 0.08 }}
                  >
                    <SpotlightCard
                      className="bento-edu-card"
                      spotlightColor="rgba(0, 168, 37, 0.08)"
                    >
                      <div className="corner-bracket corner-tl" aria-hidden="true" />
                      <div className="corner-bracket corner-tr" aria-hidden="true" />
                      <div className="corner-bracket corner-bl" aria-hidden="true" />
                      <div className="corner-bracket corner-br" aria-hidden="true" />

                      <div className="edu-top-flex">
                        <div className="edu-icon-container">{item.icon}</div>
                        <div className="edu-info-group">
                          <div className="edu-heading-row">
                            <h4 className="edu-degree-heading">{item.degree}</h4>
                            {isPursuing && <span className="edu-current-badge">CURRENT</span>}
                          </div>
                          <span className="edu-college-name">{item.institution}</span>
                        </div>
                      </div>

                      <div className="edu-card-divider-line" />

                      <div className="edu-bottom-flex">
                        <div className="edu-score-chip">
                          <span className="score-type-label">{item.gradeType}:</span>
                          <span className="score-value-bold">{item.score}</span>
                        </div>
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

              <div className="stepper-buttons-row">
                {ENGINEERING_STEPS.map((s, idx) => (
                  <button
                    key={s.step}
                    onClick={() => setActiveStep(idx)}
                    className={`stepper-btn-chip ${activeStep === idx ? 'active' : ''}`}
                    aria-label={`Select phase ${s.step}: ${s.title}`}
                  >
                    <span className="chip-phase-num">{s.step}</span>
                    <span className="chip-phase-label">{s.title}</span>
                  </button>
                ))}
              </div>

              {/* Active Step Details */}
              <div className="stepper-active-box">
                <div className="stepper-meta-row">
                  <span className="phase-indicator">PHASE {ENGINEERING_STEPS[activeStep].step}</span>
                  <span className="phase-tagline">{ENGINEERING_STEPS[activeStep].tagline}</span>
                </div>
                <h4 className="active-phase-title">{ENGINEERING_STEPS[activeStep].title}</h4>
                <p className="active-phase-desc">{ENGINEERING_STEPS[activeStep].desc}</p>
              </div>
            </div>

            {/* Craftsmanship Philosophy Card (Directly from Nuance) */}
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
