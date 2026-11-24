import React, { useState, useEffect, useRef } from 'react';
import SpotlightCard from './SpotlightCard';
import ProjectVisualCard from './ProjectVisualCard';
import { motion, AnimatePresence } from 'framer-motion';
import { projects, projectCategories as categories } from '../data/projects';

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeModalProject, setActiveModalProject] = useState(null);
  const triggerRef = useRef(null);
  const modalRef = useRef(null);

  const openModal = (project, e) => {
    triggerRef.current = e?.currentTarget;
    setActiveModalProject(project);
  };

  const closeModal = () => {
    setActiveModalProject(null);
    if (triggerRef.current) triggerRef.current.focus();
  };

  useEffect(() => {
    if (!activeModalProject) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalProject]);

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
                  spotlightColor="rgba(0, 168, 37, 0.08)"
                >
                  <div className="corner-bracket corner-tl" aria-hidden="true" />
                  <div className="corner-bracket corner-tr" aria-hidden="true" />
                  <div className="corner-bracket corner-bl" aria-hidden="true" />
                  <div className="corner-bracket corner-br" aria-hidden="true" />

                  <div className="work-card-inner">
                    {/* Visual Banner Preview */}
                    <div
                      className="work-visual-banner"
                      onClick={(e) => openModal(project, e)}
                      title={`Click to view architectural case study for ${project.title}`}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openModal(project, e);
                        }
                      }}
                    >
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

                    {/* Actions */}
                    <div className="work-actions-row">
                      <button
                        onClick={(e) => openModal(project, e)}
                        className="nuance-btn-outline-sm"
                        aria-label={`View details for ${project.title}`}
                      >
                        <span>Case Study</span>
                        <span className="cta-arrow" aria-hidden="true">↗</span>
                      </button>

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

      {/* Nuance Accessible Case Study Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div
            className="nuance-modal-overlay"
            onClick={closeModal}
          >
            <motion.div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="nuance-modal-box"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="corner-bracket corner-tl" aria-hidden="true" />
              <div className="corner-bracket corner-tr" aria-hidden="true" />
              <div className="corner-bracket corner-bl" aria-hidden="true" />
              <div className="corner-bracket corner-br" aria-hidden="true" />

              <button
                onClick={closeModal}
                aria-label="Close modal"
                className="modal-close-cross"
              >
                ✕
              </button>

              <div style={{ marginBottom: '1.25rem', width: '100%' }}>
                <ProjectVisualCard project={activeModalProject} isModal={true} />
              </div>

              <h3 id="modal-project-title" className="modal-title-text">
                {activeModalProject.title}
              </h3>

              <div className="modal-info-block">
                <span className="modal-block-label label-red">Problem Addressed</span>
                <p className="modal-block-desc">{activeModalProject.problem}</p>
              </div>

              <div className="modal-info-block">
                <span className="modal-block-label">Architecture &amp; Implementation</span>
                <p className="modal-block-desc">{activeModalProject.built}</p>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <span className="modal-block-label">Key Engineering Highlights</span>
                <ul className="modal-highlights-stack">
                  {activeModalProject.highlights.map((h, i) => (
                    <li key={i} className="modal-highlight-row">
                      <span className="check-green">✓</span> {h}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="modal-info-block block-success">
                <span className="modal-block-label label-green">Result &amp; Impact</span>
                <p className="modal-block-desc">{activeModalProject.result}</p>
              </div>

              <div className="modal-footer-cta">
                <a
                  href={activeModalProject.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nuance-cta-btn-dark"
                  style={{ flex: 1, justifyContent: 'center' }}
                >
                  <span>Explore on GitHub</span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </a>
                <button
                  onClick={closeModal}
                  className="nuance-cta-btn-outline"
                  style={{ flex: '0 0 auto', padding: '0.6rem 1.4rem' }}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
