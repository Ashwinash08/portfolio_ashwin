import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = ({ currentPage = 'home', onNavigate, pages = [] }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const toggleBtnRef = useRef(null);

  // Lock body scroll and handle focus trap when mobile menu is open
  useEffect(() => {
    if (!menuOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      if (menuRef.current) {
        const firstFocusable = menuRef.current.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (firstFocusable) firstFocusable.focus();
      }
    }, 50);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMenuOpen(false);
        if (toggleBtnRef.current) toggleBtnRef.current.focus();
        return;
      }

      if (e.key === 'Tab' && menuRef.current) {
        const focusables = menuRef.current.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (focusables.length === 0) return;

        const firstElement = focusables[0];
        const lastElement = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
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
      <header className="nuance-site-header" role="banner">
        <div className="container nuance-header-inner">
          {/* Brand Logo / Identity */}
          <button
            onClick={() => handleNavClick('home')}
            className="nuance-logo-btn"
            aria-label="Ashwin E Homepage"
          >
            <div className="nuance-logo-mark">A</div>
            <div className="nuance-logo-text-block">
              <span className="nuance-logo-title">
                Ashwin E<span className="text-cyan">.</span>
              </span>
              <span className="nuance-logo-sub">Software &amp; AI</span>
            </div>
          </button>

          {/* Desktop Navigation Links with Framer Motion active pill indicator */}
          <nav className="nuance-desktop-nav" aria-label="Main navigation">
            {pages.map((link) => {
              const isActive = currentPage === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`nuance-nav-link ${isActive ? 'active' : ''}`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      className="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="nav-label-text">{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="nuance-header-actions">
            {/* Live Availability Pill */}
            <div className="header-status-indicator" title="Open for job opportunities & internships">
              <span className="radar-dot" style={{ width: '7px', height: '7px' }} />
              <span className="status-label">Available for Hire</span>
            </div>

            {/* Resume Button */}
            <a
              href="/ASHWIN_Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="nuance-btn-ghost header-cta-btn"
              aria-label="Open Ashwin E Resume PDF"
            >
              <span>Resume</span>
              <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>

            {/* Mobile Hamburger Toggle */}
            <button
              ref={toggleBtnRef}
              className="nuance-mobile-toggle"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-menu"
            >
              {menuOpen ? (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              ) : (
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <div
            className="mobile-drawer-backdrop"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              ref={menuRef}
              id="mobile-navigation-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mobile-drawer-sheet nuance-corner-card"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="corner-bracket corner-tl" aria-hidden="true" />
              <div className="corner-bracket corner-tr" aria-hidden="true" />
              <div className="corner-bracket corner-bl" aria-hidden="true" />
              <div className="corner-bracket corner-br" aria-hidden="true" />

              <div className="drawer-header">
                <span className="drawer-title">Navigation Menu</span>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="drawer-close-btn"
                  aria-label="Close menu"
                >
                  ✕
                </button>
              </div>

              <div className="drawer-nav-list">
                {pages.map((link) => {
                  const isActive = currentPage === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleNavClick(link.id)}
                      className={`drawer-link ${isActive ? 'active' : ''}`}
                    >
                      <span>{link.label}</span>
                      <span className="drawer-arrow">↗</span>
                    </button>
                  );
                })}
              </div>

              <div className="drawer-footer-actions">
                <a
                  href="/ASHWIN_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nuance-btn-primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  <span>Download Resume PDF</span>
                  <span className="btn-arrow" aria-hidden="true">↗</span>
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
