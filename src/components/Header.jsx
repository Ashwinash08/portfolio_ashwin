import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = ({ currentPage = 'hero', onNavigate, pages = [], theme = 'dark', onToggleTheme }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        if (toggleBtnRef.current) toggleBtnRef.current.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleNavClick = (pageId) => {
    if (onNavigate) {
      onNavigate(pageId);
    } else {
      const element = document.getElementById(pageId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setMenuOpen(false);
    if (toggleBtnRef.current) toggleBtnRef.current.focus();
  };

  return (
    <>
      <header className="nuance-header-bar" role="banner">
        <div className="nuance-header-content">
          {/* Brand Logo / Identity */}
          <button
            onClick={() => handleNavClick('hero')}
            className="nuance-brand-link"
            aria-label="Ashwin E Homepage"
          >
            <div className="brand-monogram-box">A</div>
            <div className="brand-name-group">
              <span className="brand-full-name">
                Ashwin E<span className="brand-dot">.</span>
              </span>
              <span className="brand-sub-title">Software &amp; AI</span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="nuance-nav-menu" aria-label="Main navigation">
            {pages.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`nuance-nav-btn ${isActive ? 'active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavTab"
                      className="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className="nav-btn-text">{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="nuance-header-right">
            {/* Live Green Status Badge (Exact Nuance) */}
            <div className="status-live-pill" title="Ready for full-time opportunities">
              <span className="nuance-green-dot" aria-hidden="true" />
              <span className="status-live-text">AVAILABLE FOR WORK</span>
            </div>

            {/* Dark / Light Theme Toggle Button */}
            {onToggleTheme && (
              <button
                type="button"
                onClick={onToggleTheme}
                className="theme-toggle-btn"
                aria-label={theme === 'dark' ? "Switch to light theme" : "Switch to dark theme"}
                title={theme === 'dark' ? "Switch to light theme" : "Switch to dark theme"}
              >
                {theme === 'dark' ? (
                  /* Sun Icon */
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="5" />
                    <line x1="12" y1="1" x2="12" y2="3" />
                    <line x1="12" y1="21" x2="12" y2="23" />
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                    <line x1="1" y1="12" x2="3" y2="12" />
                    <line x1="21" y1="12" x2="23" y2="12" />
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                  </svg>
                ) : (
                  /* Moon Icon */
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  </svg>
                )}
              </button>
            )}

            {/* Resume Button */}
            <a
              href="/ASHWIN_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="nuance-header-cta"
              aria-label="View Resume PDF"
            >
              <span>Resume</span>
              <span className="cta-arrow" aria-hidden="true">↗</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              ref={toggleBtnRef}
              className="nuance-hamburger-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <div className="nuance-drawer-overlay" onClick={() => setMenuOpen(false)}>
            <motion.div
              ref={menuRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation Drawer"
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="nuance-drawer-sheet"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="corner-bracket corner-tl" aria-hidden="true" />
              <div className="corner-bracket corner-tr" aria-hidden="true" />
              <div className="corner-bracket corner-bl" aria-hidden="true" />
              <div className="corner-bracket corner-br" aria-hidden="true" />

              <div className="drawer-top-row">
                <span className="drawer-heading-text">Menu</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {onToggleTheme && (
                    <button
                      type="button"
                      onClick={onToggleTheme}
                      className="theme-toggle-btn"
                      aria-label={theme === 'dark' ? "Switch to light theme" : "Switch to dark theme"}
                      style={{ width: '34px', height: '34px' }}
                    >
                      {theme === 'dark' ? (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                          <circle cx="12" cy="12" r="5" />
                          <line x1="12" y1="1" x2="12" y2="3" />
                          <line x1="12" y1="21" x2="12" y2="23" />
                          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                          <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                          <line x1="1" y1="12" x2="3" y2="12" />
                          <line x1="21" y1="12" x2="23" y2="12" />
                          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                          <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                        </svg>
                      ) : (
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                        </svg>
                      )}
                    </button>
                  )}
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="drawer-close-cross"
                    aria-label="Close menu"
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="drawer-links-column">
                {pages.map((link) => {
                  const isActive = currentPage === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleNavClick(link.id)}
                      className={`drawer-nav-item ${isActive ? 'active' : ''}`}
                    >
                      <span>{link.label}</span>
                      <span className="cta-arrow">↗</span>
                    </button>
                  );
                })}
              </div>

              <div className="drawer-action-block">
                <a
                  href="/ASHWIN_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nuance-cta-btn-dark"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <span>Download Resume PDF</span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
