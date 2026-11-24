import React, { useState } from 'react';
import SpotlightCard from './SpotlightCard';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories, filterTabs } from '../data/skills';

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

  const displayedCategories = activeTab === 'All'
    ? skillCategories
    : skillCategories.filter((cat) => cat.id === activeTab);

  return (
    <section id="design-tools" aria-labelledby="skills-title" className="nuance-section">
      <div className="nuance-section-container">
        {/* Nuance Section Header */}
        <div className="nuance-section-header">
          <div className="nuance-badge-wrap">
            <span className="nuance-micro-badge">EXPERTISE</span>
          </div>
          <h2 id="skills-title" className="nuance-editorial-title">
            I&apos;m highly skilled in the <em>technologies</em> that matter.
          </h2>
          <p className="nuance-editorial-sub">
            Engineering capabilities across modern web frontends, scalable server-side systems, and applied artificial intelligence.
          </p>

          {/* Filter Chips */}
          <div className="nuance-filter-row" role="tablist" aria-label="Filter skills by domain">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={activeTab === tab}
                onClick={() => setActiveTab(tab)}
                className={`nuance-tab-chip ${activeTab === tab ? 'active' : ''}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Categorized Skills Grid */}
        <div className="nuance-skills-grid">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="skills-cards-wrapper"
            >
              {displayedCategories.map((category) => (
                <div key={category.id} className="nuance-skill-category-card">
                  <div className="corner-bracket corner-tl" aria-hidden="true" />
                  <div className="corner-bracket corner-tr" aria-hidden="true" />
                  <div className="corner-bracket corner-bl" aria-hidden="true" />
                  <div className="corner-bracket corner-br" aria-hidden="true" />

                  <div className="category-card-header">
                    <span className="category-glyph-icon" aria-hidden="true">{category.icon}</span>
                    <div>
                      <h3 className="category-title-text">{category.title}</h3>
                      <span className="category-tech-count">{category.skills.length} Core Competencies</span>
                    </div>
                  </div>

                  {/* Strictly Zero Percentages */}
                  <div className="category-skills-chips-flow">
                    {category.skills.map((skillName, sIdx) => {
                      const icon = TECH_ICONS[skillName] || '🔹';
                      return (
                        <motion.div
                          key={sIdx}
                          whileHover={{ y: -3, scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          transition={{ type: 'spring', stiffness: 420, damping: 25 }}
                        >
                          <SpotlightCard
                            className="nuance-tech-pill-card"
                            spotlightColor="rgba(0, 168, 37, 0.12)"
                          >
                            <span className="tech-pill-icon" aria-hidden="true">{icon}</span>
                            <span className="tech-pill-name">{skillName}</span>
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
