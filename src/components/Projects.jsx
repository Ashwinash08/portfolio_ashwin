import React, { useState } from 'react';
import SpotlightCard from './SpotlightCard';
import ProjectVisualCard from './ProjectVisualCard';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, projectCategories as categories } from '../data/projects';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredProjects = selectedCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="works" aria-labelledby="works-title" className="nuance-section">
      <div className="nuance-section-container">
        {/* Nuance Section Header */}
        <div className="nuance-section-header">
          <div className="nuance-badge-wrap">
            <span className="nuance-micro-badge">PROJECTS</span>
          </div>
          <h2 id="works-title" className="nuance-editorial-title">
            Selected Projects
          </h2>
          <p className="nuance-editorial-sub">
            A curated selection of software platforms, machine learning forecast systems, and cryptographic provenance platforms.
          </p>

          {/* Nuance Filter Pills */}
          <div className="nuance-filter-row" role="tablist" aria-label="Filter works by domain">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(cat)}
                  className={`nuance-tab-chip ${isSelected ? 'active' : ''}`}
                >
                  {cat === 'All' ? '✦ All Works' : cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Architectural Grid matching Nuance Works */}
        <div className="nuance-works-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                style={{ height: '100%' }}
              >
                <SpotlightCard
                  className="nuance-work-card"
                  spotlightColor="var(--card-hover-glow)"
                >
                  <div className="corner-bracket corner-tl" aria-hidden="true" />
                  <div className="corner-bracket corner-tr" aria-hidden="true" />
                  <div className="corner-bracket corner-bl" aria-hidden="true" />
                  <div className="corner-bracket corner-br" aria-hidden="true" />

                  <div className="work-card-inner">
                    {/* Visual Banner Preview */}
                    <div className="work-visual-banner">
                      <ProjectVisualCard project={project} isModal={false} />
                    </div>

                    {/* Metadata Row */}
                    <div className="work-meta-row">
                      <span className="work-category-pill">{project.category}</span>
                      <span className="work-index-id">#{idx + 1}</span>
                    </div>

                    {/* Editorial Heading */}
                    <h3 className="work-heading-title">{project.title}</h3>

                    {/* Summary */}
                    <p className="work-summary-text">{project.built}</p>

                    {/* Tech Pills */}
                    <div className="work-tech-pills">
                      {project.tech.map((skill, sIdx) => (
                        <span key={sIdx} className="work-tech-tag">
                          {skill}
                        </span>
                      ))}
                    </div>

                    {/* Direct Actions: Live Demo & Source Code */}
                    <div className="work-actions-row">
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="nuance-btn-outline-sm"
                          aria-label={`Live demo for ${project.title}`}
                        >
                          <span>Live Demo</span>
                          <span className="cta-arrow" aria-hidden="true">↗</span>
                        </a>
                      )}

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="nuance-btn-dark-sm"
                        aria-label={`Source code on GitHub for ${project.title}`}
                      >
                        <span>Source Code</span>
                        <span className="cta-arrow" aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Projects;
