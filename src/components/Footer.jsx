import React from 'react';

const Footer = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const handleNav = (id, e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(id);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="nuance-footer" role="contentinfo">
      <div className="container">
        {/* Nuance Large Callout Banner */}
        <div className="nuance-footer-banner nuance-corner-card">
          <div className="corner-bracket corner-tl" aria-hidden="true" />
          <div className="corner-bracket corner-tr" aria-hidden="true" />
          <div className="corner-bracket corner-bl" aria-hidden="true" />
          <div className="corner-bracket corner-br" aria-hidden="true" />

          <div className="footer-banner-inner">
            <span className="nuance-section-badge">NEXT STEPS</span>
            <h3 className="footer-callout-heading">
              Ready to engineer something <span className="nuance-italic-accent">extraordinary</span> together?
            </h3>
            <p className="footer-callout-sub">
              Whether you are hiring for full-stack engineering, AI/ML development, or technical problem-solving, let&apos;s build software that makes an impact.
            </p>

            <div className="footer-banner-actions">
              <a
                href="#contact"
                onClick={(e) => handleNav('contact', e)}
                className="nuance-btn-primary"
              >
                <span>Initiate Conversation</span>
                <span className="btn-arrow" aria-hidden="true">↗</span>
              </a>

              <a
                href="/ASHWIN_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="nuance-btn-ghost"
              >
                <span>Download Resume</span>
                <span className="btn-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* Footer Meta Row */}
        <div className="nuance-footer-meta">
          <div className="footer-brand-col">
            <span className="footer-logo-text">Ashwin E<span className="text-cyan">.</span></span>
            <span className="footer-role-text">Full-Stack &amp; AI/ML Software Developer • Bangalore, India</span>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer Quick Navigation" className="footer-nav-col">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'services', label: 'What I Do' },
              { id: 'projects', label: 'Works' },
              { id: 'education', label: 'Education' },
              { id: 'skills', label: 'Skills' },
              { id: 'faq', label: 'FAQ' },
              { id: 'contact', label: 'Contact' }
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNav(link.id, e)}
                className="footer-nav-link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="footer-back-to-top"
            aria-label="Back to top of page"
          >
            <span>Back to top</span>
            <span className="top-arrow" aria-hidden="true">↑</span>
          </button>
        </div>

        <div className="nuance-footer-bottom">
          <span className="copyright-text">
            © {currentYear} Ashwin E. Designed &amp; engineered with React, Framer Motion, and Nuance architectural aesthetics.
          </span>
          <span className="footer-location-pill">📍 Bangalore, KA, India</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
