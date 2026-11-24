import React from 'react';
import SpotlightCard from './SpotlightCard';
import { motion } from 'framer-motion';
import { educationData } from '../data/education';

const Education = () => {
    return (
        <section id="bento" aria-labelledby="education-title" className="nuance-section">
            <div className="nuance-section-container">
                {/* Nuance Section Header */}
                <div className="nuance-section-header">
                    <div className="nuance-badge-wrap">
                        <span className="nuance-micro-badge">EDUCATION &amp; QUALIFICATIONS</span>
                    </div>
                    <h2 id="education-title" className="nuance-editorial-title">
                        Academic rigor paired with <em>practical</em> execution.
                    </h2>
                    <p className="nuance-editorial-sub">
                        Formal Master of Computer Applications foundation, continuous technical problem-solving, and computer science grounding.
                    </p>
                </div>

                {/* 2x2 Architectural Grid for Academic Milestones */}
                <div className="nuance-education-grid">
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
                                style={{ height: '100%' }}
                            >
                                <SpotlightCard
                                    className="bento-edu-card"
                                    spotlightColor="var(--card-hover-glow)"
                                >
                                    <div className="corner-bracket corner-tl" aria-hidden="true" />
                                    <div className="corner-bracket corner-tr" aria-hidden="true" />
                                    <div className="corner-bracket corner-bl" aria-hidden="true" />
                                    <div className="corner-bracket corner-br" aria-hidden="true" />

                                    <div className="edu-card-content-top">
                                        {/* Top Info Row */}
                                        <div className="edu-top-flex">
                                            <div className="edu-icon-container" aria-hidden="true">
                                                {item.icon}
                                            </div>
                                            <div className="edu-info-group">
                                                <div className="edu-heading-row">
                                                    <div className="edu-title-wrap">
                                                        <h4 className="edu-degree-heading">{item.degree}</h4>
                                                        {isPursuing && <span className="edu-current-badge">PURSUING</span>}
                                                    </div>
                                                    <span className="edu-period-badge">{item.period}</span>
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
                                    </div>
                                </SpotlightCard>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Education;
