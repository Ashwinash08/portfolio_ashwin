import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="nuance-small-footer" role="contentinfo">
      <div className="small-footer-container">
        <div className="small-footer-left">
          <span className="small-footer-brand">
            Ashwin E<span className="brand-dot">.</span>
          </span>
          <span className="small-footer-sep">/</span>
          <span className="small-footer-copy">© {currentYear}</span>
          <span className="small-footer-sep">•</span>
          <span className="small-footer-location">Bangalore, India</span>
        </div>

        <button
          onClick={scrollToTop}
          className="small-footer-top-btn"
          aria-label="Back to top"
        >
          <span>Back to top</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </button>
      </div>
    </footer>
  );
};

export default Footer;
