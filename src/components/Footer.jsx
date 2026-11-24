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
    <footer className="nuance-footer-wrapper" role="contentinfo">
      <div className="nuance-section-container">
        {/* Footer Navigation & Brand Row */}
        <div className="nuance-footer-meta-row">
          <div className="footer-identity-col">
            <span className="footer-brand-title">
              Ashwin E<span className="brand-dot">.</span>
            </span>
            <span className="footer-tagline">
              Full-Stack &amp; AI Software Developer • MCA 2026 • Bangalore, India
            </span>
          </div>

          <nav aria-label="Footer Quick Links" className="footer-links-row">
            {[
              { id: 'hero', label: 'Home' },
              { id: 'about', label: 'About' },
              { id: 'services', label: 'What I Do' },
              { id: 'bento', label: 'Education' },
              { id: 'design-tools', label: 'Skills' },
              { id: 'works', label: 'Projects' },
              { id: 'contact', label: 'Contact' }
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNav(link.id, e)}
                className="footer-nav-anchor"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            onClick={scrollToTop}
            className="footer-top-btn"
            aria-label="Back to top of page"
          >
            <span>Back to top</span>
            <span className="cta-arrow" aria-hidden="true">↑</span>
          </button>
        </div>

        {/* Bottom Copyright */}
        <div className="nuance-footer-bottom-row">
          <span className="copyright-label">
            © {currentYear} Ashwin E. Designed &amp; engineered in the Nuance architectural aesthetic.
          </span>
          <span className="location-chip">📍 Bangalore, Karnataka, India</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
