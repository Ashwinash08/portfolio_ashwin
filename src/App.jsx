import React, { useState, useEffect, lazy, Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import BackgroundAura from './components/BackgroundAura';
import { motion, AnimatePresence } from 'framer-motion';

// Code-split below-the-fold sections
const About = lazy(() => import('./components/About'));
const Services = lazy(() => import('./components/Services'));
const Projects = lazy(() => import('./components/Projects'));
const Education = lazy(() => import('./components/Education'));
const Skills = lazy(() => import('./components/Skills'));
const Contact = lazy(() => import('./components/Contact'));

const SECTIONS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'What I Do' },
  { id: 'bento', label: 'Education' },
  { id: 'design-tools', label: 'Skills' },
  { id: 'works', label: 'Projects' },
  { id: 'contact', label: 'Contact' }
];

const SectionFallback = () => (
  <div
    style={{
      minHeight: '220px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--text-muted, #767777)',
      fontSize: '0.88rem',
      fontFamily: 'var(--font-mono)'
    }}
    aria-hidden="true"
  >
    <div className="nuance-green-dot" style={{ marginRight: '8px' }} />
    Loading section...
  </div>
);

function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });

  // Apply theme to document
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.style.colorScheme = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore in private browsing
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'dark' ? 'light' : 'dark'));
  };

  // Scroll spy to highlight active nav link based on scroll position
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);

      const scrollPosition = window.scrollY + 200;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="nuance-app-wrapper">
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <CustomCursor />
      <BackgroundAura />

      {/* Nuance Sticky Header with Dark Theme Toggle */}
      <Header
        currentPage={activeSection}
        onNavigate={navigateTo}
        pages={SECTIONS}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" tabIndex="-1" className="nuance-main-canvas" style={{ outline: 'none' }}>
        {/* Exact Nuance Hero with Typewriter & Tile Reveal */}
        <Hero onNavigate={navigateTo} />

        {/* Marquee Ticker */}
        <MarqueeTicker />

        <Suspense fallback={<SectionFallback />}>
          {/* About Section */}
          <About />

          {/* What I Do / Services Grid */}
          <Services />

          {/* Redesigned Education & Process Section (Education First) */}
          <Education />

          {/* Technical Skills & Expertise (Then Skills) */}
          <Skills />

          {/* Selected Projects (Then Projects) */}
          <Projects />

          {/* Contact Section */}
          <Contact />
        </Suspense>
      </main>

      {/* Nuance Footer */}
      <Footer onNavigate={navigateTo} />

      {/* Floating Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            className="floating-actions-container"
          >
            <button
              onClick={scrollToTop}
              className="floating-btn"
              title="Back to Top"
              aria-label="Back to top"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="18 15 12 9 6 15" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
