import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ashwinProfile from '../assets/ashwin-profile.jpg';

const ROTATING_PHRASES = [
  'delivers impact.',
  'scales effortlessly.',
  'solves real problems.',
  'creates enduring value.'
];

const METRICS = [
  { value: '8.5', label: 'CGPA', sub: 'East Point College' },
  { value: '5+', label: 'Projects', sub: 'Full-Stack & AI/ML' },
  { value: '2026', label: 'Grad Class', sub: 'Available to Join' }
];

const Hero = ({ onNavigate }) => {
  const [currentPhraseIdx, setCurrentPhraseIdx] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Exact Nuance Typewriter Animation Loop
  useEffect(() => {
    const fullText = ROTATING_PHRASES[currentPhraseIdx];
    let timeout;

    if (!isDeleting) {
      if (displayedText.length < fullText.length) {
        timeout = setTimeout(() => {
          setDisplayedText(fullText.slice(0, displayedText.length + 1));
        }, 75);
      } else {
        // Pause at complete word before backspacing
        timeout = setTimeout(() => {
          setIsDeleting(true);
        }, 2200);
      }
    } else {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(fullText.slice(0, displayedText.length - 1));
        }, 40);
      } else {
        timeout = setTimeout(() => {
          setIsDeleting(false);
          setCurrentPhraseIdx((prev) => (prev + 1) % ROTATING_PHRASES.length);
        }, 300);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, currentPhraseIdx]);

  const handleNav = (pageId) => {
    if (onNavigate) {
      onNavigate(pageId);
    } else {
      const el = document.getElementById(pageId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Generate 100 tiles (10x10) for Nuance portrait grid reveal
  const tiles = Array.from({ length: 100 }, (_, i) => {
    // Deterministic pseudo-random delay based on tile index
    const delay = ((i * 37) % 70) / 100;
    return delay;
  });

  return (
    <header id="hero" className="nuance-hero-section">
      <div className="nuance-hero-wrap">
        {/* Left Column: Hero Text & Typewriter */}
        <div className="nuance-hero-left">
          <div className="nuance-hero-text">
            {/* Top Pill / Role Label */}
            <div className="nuance-hero-role-row">
              <span className="nuance-role-badge">
                <span className="nuance-green-dot" aria-hidden="true" />
                <span>Full-Stack &amp; AI Developer</span>
              </span>
            </div>

            {/* Typewriter Heading */}
            <div className="nuance-hero-title-stack">
              <h1 className="nuance-hero-eyebrow">
                Ashwin E
              </h1>
              <h2 className="nuance-typewriter-heading">
                <span>I build software that </span>
                <span className="nuance-typewriter-text">{displayedText}</span>
                <span className="nuance-blinking-cursor" aria-hidden="true">|</span>
              </h2>
            </div>

            {/* Lead Description */}
            <p className="nuance-hero-paragraph">
              Final-semester MCA student at <strong>East Point College of Higher Education, Bangalore (8.5 CGPA)</strong>.
              I architect production-grade web systems with React, Python, and Django, and engineer practical AI/ML solutions built for scale and enduring performance.
            </p>

            {/* Download Resume / Explore CTA */}
            <div className="nuance-hero-cta-group">
              <a
                href="/ASHWIN_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="nuance-cta-btn-dark"
                aria-label="Download Ashwin E Resume"
              >
                <span>Download Resume</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </a>

              <button
                onClick={() => handleNav('works')}
                className="nuance-cta-btn-outline"
                aria-label="View Selected Works"
              >
                <span>View Works</span>
                <span className="cta-arrow" aria-hidden="true">↗</span>
              </button>
            </div>
          </div>

          {/* Metrics Row (Nuance exact 3-box metrics with borders) */}
          <div className="nuance-metrics-row">
            {METRICS.map((m, i) => (
              <div key={i} className="nuance-metric-box">
                <span className="metric-val">{m.value}</span>
                <span className="metric-tag">{m.label}</span>
                <span className="metric-subtext">{m.sub}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Hero Portrait with Nuance 10x10 Tile Reveal & Corner Brackets */}
        <div className="nuance-hero-right">
          <div className="nuance-portrait-container">
            {/* Architectural Corner Brackets */}
            <div className="corner-bracket corner-tl" aria-hidden="true" />
            <div className="corner-bracket corner-tr" aria-hidden="true" />
            <div className="corner-bracket corner-bl" aria-hidden="true" />
            <div className="corner-bracket corner-br" aria-hidden="true" />

            <div className="portrait-inner-frame">
              {!imgError ? (
                <img
                  src={ashwinProfile}
                  alt="Ashwin E - Full Stack & AI Software Developer"
                  className="portrait-photo"
                  onError={() => setImgError(true)}
                  width="440"
                  height="520"
                  loading="eager"
                  fetchPriority="high"
                />
              ) : (
                <div className="portrait-fallback-box">
                  <span className="fallback-initial">AE</span>
                </div>
              )}

              {/* Nuance Exact 10x10 Grid Tile Reveal Animation */}
              <div className="nuance-tile-grid-overlay" aria-hidden="true">
                {tiles.map((delay, idx) => (
                  <div
                    key={idx}
                    className="tile-pixel"
                    style={{
                      transitionDelay: `${delay}s`
                    }}
                  />
                ))}
              </div>

              {/* Floating Status Pill */}
              <div className="portrait-bottom-pill">
                <span className="nuance-green-dot" aria-hidden="true" />
                <span className="pill-text">Available for Opportunities</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Hero;
