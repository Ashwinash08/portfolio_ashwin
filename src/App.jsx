import React, { useState, useEffect, lazy, Suspense } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import BackgroundAura from './components/BackgroundAura';
import { motion, AnimatePresence } from 'framer-motion';

// Code-split below-the-fold sections for instant initial paint & optimal performance
const About = lazy(() => import('./components/About'));
const Services = lazy(() => import('./components/Services'));
const Projects = lazy(() => import('./components/Projects'));
const Education = lazy(() => import('./components/Education'));
const Skills = lazy(() => import('./components/Skills'));
const Experience = lazy(() => import('./components/Experience'));
const FAQ = lazy(() => import('./components/FAQ'));
const Contact = lazy(() => import('./components/Contact'));

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'What I Do' },
  { id: 'projects', label: 'Works' },
  { id: 'education', label: 'Education' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' }
];

const SectionFallback = () => (
  <div
    style={{
      minHeight: '240px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'var(--text-muted)',
      fontSize: 'var(--fs-sm)',
      fontFamily: 'var(--font-mono)'
    }}
    aria-hidden="true"
  >
    <div className="radar-dot" style={{ width: '8px', height: '8px', marginRight: '8px' }} />
    Loading section...
  </div>
);

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Enforce Electric Cyber Blue Dark Theme permanently
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
    document.documentElement.style.colorScheme = 'dark';
    try {
      localStorage.setItem('portfolio-theme', 'dark');
    } catch {
      // Ignore storage errors in private browsing
    }
  }, []);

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
    <>
      {/* Skip to Main Content Link for Keyboard and Screen Reader Accessibility */}
      <a href="#main-content" className="skip-to-content">
        Skip to main content
      </a>

      <CustomCursor />
      <BackgroundAura />

      {/* Nuance Clean Top Navigation */}
      <Header
        currentPage={activeSection}
        onNavigate={navigateTo}
        pages={SECTIONS}
      />

      <main id="main-content" tabIndex="-1" style={{ position: 'relative', zIndex: 1, outline: 'none' }}>
        {/* Editorial Split Hero Section */}
        <Hero onNavigate={navigateTo} />

        {/* Continuous Flowing Marquee Ticker */}
        <MarqueeTicker />

        <Suspense fallback={<SectionFallback />}>
          {/* About Section */}
          <About />

          {/* What I Do / Services Grid */}
          <Services />

          {/* Selected Works / Projects Showcase */}
          <Projects />

          {/* Academic Journey & Engineering Process Bento */}
          <Education />

          {/* Technical Skills & Expertise (Zero Percentages) */}
          <Skills />

          {/* Internship & Experience */}
          <Experience />

          {/* Frequently Asked Questions */}
          <FAQ />

          {/* Contact / Inquiries */}
          <Contact />
        </Suspense>
      </main>

      {/* Editorial Footer */}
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
    </>
  );
}

export default App;
