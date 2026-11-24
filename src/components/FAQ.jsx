import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SpotlightCard from './SpotlightCard';

const FAQ_ITEMS = [
  {
    q: 'What technical roles are you actively seeking?',
    a: 'I am actively seeking full-time Software Engineer, Full-Stack Developer, and AI/ML Associate roles, as well as high-impact engineering internships. As a final-semester MCA graduate (2026), I am prepared to join and contribute production value from day one.'
  },
  {
    q: 'What is your primary technology stack?',
    a: 'My core technical stack centers on React.js and modern JavaScript for reactive web frontends, paired with Python (Django, FastAPI) on the backend, PostgreSQL and MongoDB for databases, and TensorFlow / Scikit-learn for applied machine learning and data modeling.'
  },
  {
    q: 'Are you available for on-site roles in Bangalore or remote work?',
    a: 'Yes! I am located in Bangalore, India, and available for on-site roles throughout Bangalore, hybrid arrangements, or remote engineering teams across global timezones.'
  },
  {
    q: 'How do you approach software architecture and code quality?',
    a: 'I prioritize clean, modular code following SOLID principles, component reusability, normalized database schemas, and robust RESTful API design. Every system is built with maintainability, clear Git version history, and comprehensive error handling.'
  },
  {
    q: 'Can I inspect your code and project repositories?',
    a: 'All my featured projects, full-stack systems, machine learning notebooks, and blockchain implementations are open-source and hosted on my GitHub profile at github.com/Ashwinash08 with comprehensive README documentation.'
  }
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faq" aria-labelledby="faq-title" className="section" style={{ position: 'relative' }}>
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
            <span className="nuance-section-badge">FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 id="faq-title" className="nuance-section-title">
            Answers to common <em>questions</em> about working together.
          </h2>
          <p className="nuance-section-subtitle">
            Insights into my availability, development workflow, technology competencies, and collaboration style.
          </p>
        </motion.div>

        {/* FAQ Accordion Stack */}
        <div className="faq-accordion-stack">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              >
                <SpotlightCard
                  className={`faq-card nuance-corner-card ${isOpen ? 'active-faq' : ''}`}
                  spotlightColor="rgba(0, 210, 255, 0.14)"
                >
                  <div className="corner-bracket corner-tl" aria-hidden="true" />
                  <div className="corner-bracket corner-tr" aria-hidden="true" />
                  <div className="corner-bracket corner-bl" aria-hidden="true" />
                  <div className="corner-bracket corner-br" aria-hidden="true" />

                  <button
                    onClick={() => toggleItem(index)}
                    aria-expanded={isOpen}
                    className="faq-question-btn"
                  >
                    <span className="faq-question-text">{item.q}</span>
                    <span className={`faq-toggle-icon ${isOpen ? 'rotated' : ''}`} aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div className="faq-answer-inner">
                          <p className="faq-answer-text">{item.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
