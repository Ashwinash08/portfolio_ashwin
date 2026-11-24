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

    // Escape listener and focus restore for accessible dialog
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

    const handleTabKeyDown = (e, index) => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            const nextIdx = (index + 1) % categories.length;
            setSelectedCategory(categories[nextIdx]);
            const nextEl = document.getElementById(`project-tab-${categories[nextIdx].replace(/\s+/g, '-').toLowerCase()}`);
            if (nextEl) nextEl.focus();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            const prevIdx = (index - 1 + categories.length) % categories.length;
            setSelectedCategory(categories[prevIdx]);
            const prevEl = document.getElementById(`project-tab-${categories[prevIdx].replace(/\s+/g, '-').toLowerCase()}`);
            if (prevEl) prevEl.focus();
        }
    };

    const filteredProjects = selectedCategory === 'All'
        ? projects
        : projects.filter(p => p.category === selectedCategory);

    return (
        <section id="projects" aria-labelledby="projects-title" className="section" style={{ position: 'relative' }}>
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
                        <span className="nuance-section-badge">PORTFOLIO</span>
                    </div>
                    <h2 id="projects-title" className="nuance-section-title">
                        Selected <em>Works</em> &amp; Engineering Case Studies
                    </h2>
                    <p className="nuance-section-subtitle">
                        End-to-end full stack web platforms, machine learning forecast systems, and cryptographic provenance platforms.
                    </p>

                    {/* Filter Pills */}
                    <div className="nuance-filter-bar" role="tablist" aria-label="Filter projects by category">
                        {categories.map((cat, catIdx) => {
                            const isSelected = selectedCategory === cat;
                            const tabId = `project-tab-${cat.replace(/\s+/g, '-').toLowerCase()}`;
                            return (
                                <button
                                    key={cat}
                                    id={tabId}
                                    role="tab"
                                    aria-selected={isSelected}
                                    aria-controls="projects-grid"
                                    tabIndex={isSelected ? 0 : -1}
                                    onKeyDown={(e) => handleTabKeyDown(e, catIdx)}
                                    onClick={() => setSelectedCategory(cat)}
                                    className={`nuance-tab-pill ${isSelected ? 'active' : ''}`}
                                >
                                    {cat === 'All' ? '✦ All Works' : cat}
                                </button>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Projects 2x2 Architectural Grid */}
                <div id="projects-grid" className="projects-grid" role="region" aria-live="polite" aria-label="Featured projects display">
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, idx) => (
                            <motion.div
                                key={project.title}
                                layout
                                initial={{ opacity: 0, y: 18 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                                style={{ height: '100%' }}
                            >
                                <SpotlightCard
                                    className="project-nuance-card nuance-corner-card"
                                    spotlightColor="rgba(0, 210, 255, 0.16)"
                                >
                                    {/* Nuance Corner Brackets */}
                                    <div className="corner-bracket corner-tl" aria-hidden="true" />
                                    <div className="corner-bracket corner-tr" aria-hidden="true" />
                                    <div className="corner-bracket corner-bl" aria-hidden="true" />
                                    <div className="corner-bracket corner-br" aria-hidden="true" />

                                    <div className="project-card-layout">
                                        {/* Visual Top Preview */}
                                        <div
                                            className="project-visual-container"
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

                                        {/* Content Block */}
                                        <div className="project-details-block">
                                            {/* Meta Header */}
                                            <div className="project-meta-row">
                                                <span className="project-category-badge">{project.category}</span>
                                                <span className="project-index-num">#{idx + 1}</span>
                                            </div>

                                            {/* Title in Merriweather Serif */}
                                            <h3 className="project-editorial-title">
                                                {project.title}
                                            </h3>

                                            {/* Summary */}
                                            <p className="project-editorial-desc">
                                                {project.built}
                                            </p>

                                            {/* Tech Stack Pills */}
                                            <div className="project-tech-pills">
                                                {project.tech.map((skill, sIdx) => (
                                                    <span key={sIdx} className="tech-micro-pill">
                                                        {skill}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Action Buttons with Nuance Arrow Links */}
                                            <div className="project-action-row">
                                                <button
                                                    onClick={(e) => openModal(project, e)}
                                                    className="project-btn-detail"
                                                    aria-label={`View details for ${project.title}`}
                                                >
                                                    <span>Case Study</span>
                                                    <span className="action-arrow" aria-hidden="true">↗</span>
                                                </button>

                                                {project.liveDemo && (
                                                    <a
                                                        href={project.liveDemo}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="project-btn-demo"
                                                        aria-label={`Live demo for ${project.title}`}
                                                    >
                                                        <span>Live Demo</span>
                                                        <span className="action-arrow" aria-hidden="true">↗</span>
                                                    </a>
                                                )}

                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="project-btn-code"
                                                    aria-label={`Source code on GitHub for ${project.title}`}
                                                >
                                                    <span>Source Code</span>
                                                    <span className="action-arrow" aria-hidden="true">↗</span>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Modal Dialog for Project Deep Dive */}
            <AnimatePresence>
                {activeModalProject && (
                    <div
                        style={{
                            position: 'fixed',
                            inset: 0,
                            zIndex: 2000,
                            background: 'rgba(4, 7, 17, 0.75)',
                            backdropFilter: 'blur(16px)',
                            WebkitBackdropFilter: 'blur(16px)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            padding: '1rem'
                        }}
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
                            className="nuance-modal-card nuance-corner-card"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Corner Brackets */}
                            <div className="corner-bracket corner-tl" aria-hidden="true" />
                            <div className="corner-bracket corner-tr" aria-hidden="true" />
                            <div className="corner-bracket corner-bl" aria-hidden="true" />
                            <div className="corner-bracket corner-br" aria-hidden="true" />

                            <button
                                onClick={closeModal}
                                aria-label="Close modal"
                                className="modal-close-btn"
                            >
                                ✕
                            </button>

                            {/* Modal Visual Banner */}
                            <div style={{ marginBottom: '1.25rem', width: '100%' }}>
                                <ProjectVisualCard project={activeModalProject} isModal={true} />
                            </div>

                            <h3 id="modal-project-title" className="modal-headline">
                                {activeModalProject.title}
                            </h3>

                            {/* Problem */}
                            <div className="modal-section-box">
                                <span className="modal-label modal-label-problem">Problem Addressed</span>
                                <p className="modal-text">{activeModalProject.problem}</p>
                            </div>

                            {/* What I Built */}
                            <div className="modal-section-box">
                                <span className="modal-label">Architecture &amp; Implementation</span>
                                <p className="modal-text">{activeModalProject.built}</p>
                            </div>

                            {/* Highlights */}
                            <div style={{ marginBottom: '1rem' }}>
                                <span className="modal-label">Key Engineering Highlights</span>
                                <ul className="modal-highlights-list">
                                    {activeModalProject.highlights.map((h, i) => (
                                        <li key={i} className="modal-highlight-item">
                                            <span className="check-cyan">✓</span> {h}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Outcome / Result */}
                            <div className="modal-section-box modal-box-result">
                                <span className="modal-label modal-label-success">Result &amp; Impact</span>
                                <p className="modal-text">{activeModalProject.result}</p>
                            </div>

                            {/* Actions */}
                            <div className="modal-actions-row">
                                {activeModalProject.liveDemo && (
                                    <a
                                        href={activeModalProject.liveDemo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="nuance-btn-ghost"
                                        style={{ flex: 1, textAlign: 'center', justifyContent: 'center' }}
                                    >
                                        <span>Live Demo</span>
                                        <span className="btn-arrow" aria-hidden="true">↗</span>
                                    </a>
                                )}
                                <a
                                    href={activeModalProject.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="nuance-btn-primary"
                                    style={{ flex: 1, textAlign: 'center', justifyContent: 'center' }}
                                >
                                    <span>GitHub Code</span>
                                    <span className="btn-arrow" aria-hidden="true">↗</span>
                                </a>
                                <button
                                    onClick={closeModal}
                                    className="nuance-btn-ghost"
                                    style={{ flex: '0 0 auto', padding: '0.6rem 1.2rem' }}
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
