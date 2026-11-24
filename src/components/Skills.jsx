import React, { useState } from 'react';
import SpotlightCard from './SpotlightCard';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories, filterTabs } from '../data/skills';

// Tech icon glyph map for visual appeal
const TECH_ICONS = {
  React: '⚛️',
  'JavaScript (ES6+)': '⚡',
  HTML5: '🌐',
  'CSS3 / Modern Styling': '🎨',
  'Responsive UI Design': '📱',
  Python: '🐍',
  Django: '🎯',
  'RESTful APIs': '🔌',
  MySQL: '🐬',
  MongoDB: '🍃',
  SQLite: '💾',
  'Pandas & NumPy': '📊',
  'Matplotlib Data Viz': '📈',
  'Scikit-Learn': '🤖',
  'Regression & Time-Series': '⏱️',
  'Neural Networks / Deep Learning': '🧠',
  'Blockchain Fundamentals': '⛓️',
  'Git & GitHub': '🐙',
  'VS Code': '💻',
  Postman: '🚀',
  'C / Java (OOP Core)': '☕'
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState('All');

  // Filter skills based on tab
  const displayedCategories = activeTab === 'All'
    ? skillCategories
    : skillCategories.filter(cat => cat.id === activeTab);

  return (
    <section id="skills" aria-labelledby="skills-title" className="section" style={{ position: 'relative' }}>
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
            <span className="nuance-section-badge">TECHNICAL EXPERTISE</span>
          </div>
          <h2 id="skills-title" className="nuance-section-title">
            I&apos;m highly skilled in the <em>technologies</em> that matter.
          </h2>
          <p className="nuance-section-subtitle">
            A comprehensive toolkit across full-stack engineering, AI/ML pipelines, database architecture, and production tooling.
          </p>

          {/* Interactive Filter Pills */}
          <div className="nuance-filter-bar" role="tablist" aria-label="Filter skills by domain">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`nuance-tab-pill ${activeTab === tab ? 'active' : ''}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Categorized Architectural Skills Grid */}
        <div className="skills-categories-wrapper">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="skills-category-grid"
            >
              {displayedCategories.map((category) => (
                <div key={category.id} className="skills-category-card nuance-corner-card">
                  {/* Corner Brackets */}
                  <div className="corner-bracket corner-tl" aria-hidden="true" />
                  <div className="corner-bracket corner-tr" aria-hidden="true" />
                  <div className="corner-bracket corner-bl" aria-hidden="true" />
                  <div className="corner-bracket corner-br" aria-hidden="true" />

                  {/* Category Header */}
                  <div className="skills-cat-header">
                    <span className="cat-icon-symbol" aria-hidden="true">{category.icon}</span>
                    <div>
                      <h3 className="cat-title">{category.title}</h3>
                      <span className="cat-count">{category.skills.length} Core Capabilities</span>
                    </div>
                  </div>

                  {/* Skill Badges (NO percentages, strictly high-aesthetic badges with glow) */}
                  <div className="skills-badge-list">
                    {category.skills.map((skillName, sIdx) => {
                      const icon = TECH_ICONS[skillName] || '🔹';
                      return (
                        <motion.div
                          key={sIdx}
                          whileHover={{ y: -4, scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                        >
                          <SpotlightCard
                            className="nuance-skill-chip"
                            spotlightColor="rgba(0, 210, 255, 0.25)"
                          >
                            <span className="chip-icon" aria-hidden="true">{icon}</span>
                            <span className="chip-label">{skillName}</span>
                          </SpotlightCard>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Skills;
