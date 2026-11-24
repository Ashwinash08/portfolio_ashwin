import React from 'react';
import { motion } from 'framer-motion';
import SpotlightCard from './SpotlightCard';

const SERVICES = [
  {
    num: '01',
    title: 'Full-Stack Web Engineering',
    category: 'Architecture & Development',
    description:
      'Designing and developing end-to-end web applications with modular React frontends, high-throughput RESTful APIs, and secure authentication pipelines grounded in software engineering best practices.',
    tags: ['React.js', 'Python & Django', 'TypeScript', 'Tailwind CSS', 'Next.js'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    )
  },
  {
    num: '02',
    title: 'AI & Machine Learning Solutions',
    category: 'Intelligent Systems',
    description:
      'Building predictive modeling pipelines, deep learning neural networks, computer vision trackers, and real-time inference systems that convert raw data into actionable decision-making tools.',
    tags: ['TensorFlow', 'Computer Vision', 'LSTM Forecasting', 'MediaPipe', 'Scikit-learn'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2a4 4 0 0 0-4 4v1a4 4 0 0 0 8 0V6a4 4 0 0 0-4-4z" />
        <path d="M18 9v2a6 6 0 0 1-12 0V9" />
        <circle cx="12" cy="18" r="3" />
      </svg>
    )
  },
  {
    num: '03',
    title: 'Backend & RESTful API Architecture',
    category: 'Scalable Services',
    description:
      'Architecting resilient server-side microservices, optimized SQL/NoSQL schemas, rate-limiting, and high-performance endpoints ready for production traffic and zero data corruption.',
    tags: ['Django REST Framework', 'PostgreSQL', 'MongoDB', 'FastAPI', 'JWT Auth'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    )
  },
  {
    num: '04',
    title: 'DevOps, Cloud & System Optimization',
    category: 'Reliability & Deployment',
    description:
      'Streamlining developer workflows with Docker containerization, Git version workflows, automated testing, and web vitals optimization for sub-second page loads and seamless cloud deployment.',
    tags: ['Docker', 'Git & GitHub', 'Linux Shell', 'Vercel / Cloud', 'Performance Tuning'],
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    )
  }
];

const Services = () => {
  return (
    <section id="services" aria-labelledby="services-title" className="nuance-section">
      <div className="nuance-section-container">
        {/* Nuance Section Header */}
        <div className="nuance-section-header">
          <div className="nuance-badge-wrap">
            <span className="nuance-micro-badge">WHAT I DO</span>
          </div>
          <h2 id="services-title" className="nuance-editorial-title">
            Services I offer to bring your <em>vision</em> to life.
          </h2>
          <p className="nuance-editorial-sub">
            From architecture to production deployment, I engineer robust systems designed for performance, reliability, and human usability.
          </p>
        </div>

        {/* 2x2 Architectural Grid */}
        <div className="nuance-services-grid">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.45, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
              style={{ height: '100%' }}
            >
              <SpotlightCard
                className="nuance-service-card"
                spotlightColor="rgba(0, 168, 37, 0.08)"
              >
                <div className="corner-bracket corner-tl" aria-hidden="true" />
                <div className="corner-bracket corner-tr" aria-hidden="true" />
                <div className="corner-bracket corner-bl" aria-hidden="true" />
                <div className="corner-bracket corner-br" aria-hidden="true" />

                <div className="service-card-body">
                  <div className="service-card-top-row">
                    <span className="service-number-id">{service.num}</span>
                    <div className="service-icon-container">{service.icon}</div>
                  </div>

                  <span className="service-sub-category">{service.category}</span>
                  <h3 className="service-heading-title">{service.title}</h3>
                  <p className="service-lead-text">{service.description}</p>

                  <div className="service-pills-row">
                    {service.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="service-pill-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
