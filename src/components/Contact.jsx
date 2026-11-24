import React, { useState, useRef } from 'react';
import SpotlightCard from './SpotlightCard';
import { motion } from 'framer-motion';

const CONTACT_CHANNELS = [
  {
    id: 'email',
    label: 'Email Dispatch',
    value: 'ashwin.e174@gmail.com',
    copyText: 'ashwin.e174@gmail.com',
    actionLabel: 'Write Email',
    href: 'mailto:ashwin.e174@gmail.com',
    subText: 'Primary line for opportunities & contracts',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    )
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp / Direct Call',
    value: '+91 8553058484',
    copyText: '+918553058484',
    actionLabel: 'Message',
    href: 'https://wa.me/918553058484',
    subText: 'Instant messaging & direct technical calls',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    )
  },
  {
    id: 'linkedin',
    label: 'LinkedIn Profile',
    value: 'Ashwin E',
    copyText: 'https://www.linkedin.com/in/ashwin-e-a2a011399',
    actionLabel: 'Connect',
    href: 'https://www.linkedin.com/in/ashwin-e-a2a011399',
    subText: 'Professional network, career updates & endorsements',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    )
  },
  {
    id: 'github',
    label: 'GitHub Codebase',
    value: 'Ashwinash08',
    copyText: 'https://github.com/Ashwinash08',
    actionLabel: 'Explore Repos',
    href: 'https://github.com/Ashwinash08',
    subText: 'Open source repositories, commits & architecture',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    )
  },
  {
    id: 'location',
    label: 'Location & Availability',
    value: 'Bangalore, Karnataka, India',
    copyText: 'Bangalore, India',
    actionLabel: 'View Map',
    href: 'https://maps.google.com/?q=Bangalore,India',
    subText: 'Available for Onsite, Hybrid & Remote Roles Worldwide',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    )
  }
];

const Contact = () => {
  const [copiedId, setCopiedId] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'Full-Stack Software Engineering',
    message: ''
  });
  const [honeypot, setHoneypot] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle'); // 'idle' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('');
  const lastSubmitRef = useRef(0);

  const handleCopy = (id, text, e) => {
    e.preventDefault();
    e.stopPropagation();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2200);
      }).catch(() => {
        // Fallback handled silently
      });
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    // 1. Anti-bot honeypot check
    if (honeypot) {
      setSubmitStatus('success');
      setStatusMessage('Transmission dispatched successfully.');
      return;
    }

    // 2. Client-side validation
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMessage = formState.message.trim();

    if (trimmedName.length < 2) {
      setSubmitStatus('error');
      setStatusMessage('Please enter your full name (at least 2 characters).');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(trimmedEmail)) {
      setSubmitStatus('error');
      setStatusMessage('Please enter a valid email address.');
      return;
    }

    if (trimmedMessage.length < 5) {
      setSubmitStatus('error');
      setStatusMessage('Please enter a detailed message (at least 5 characters).');
      return;
    }

    // 3. Rate limiting (20s)
    const now = Date.now();
    if (now - lastSubmitRef.current < 20000) {
      setSubmitStatus('error');
      setStatusMessage('Please wait a moment before sending another transmission.');
      return;
    }

    const mailtoUrl = `mailto:ashwin.e174@gmail.com?subject=${encodeURIComponent(`[Portfolio] ${formState.subject} from ${trimmedName}`)}&body=${encodeURIComponent(`Name: ${trimmedName}\nEmail: ${trimmedEmail}\nInquiry Type: ${formState.subject}\n\nMessage:\n${trimmedMessage}`)}`;
    const formId = import.meta.env.VITE_FORMSPREE_FORM_ID;

    if (formId && formId.trim() !== '') {
      try {
        setIsSubmitting(true);
        setSubmitStatus('idle');
        setStatusMessage('');

        const response = await fetch(`https://formspree.io/f/${formId.trim()}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            subject: formState.subject,
            message: trimmedMessage
          })
        });

        if (response.ok) {
          lastSubmitRef.current = Date.now();
          setSubmitStatus('success');
          setStatusMessage('Thank you! Your inquiry has been sent directly to Ashwin. Expect a reply soon.');
          setFormState({
            name: '',
            email: '',
            subject: 'Full-Stack Software Engineering',
            message: ''
          });
        } else {
          throw new Error('Endpoint response error');
        }
      } catch {
        lastSubmitRef.current = Date.now();
        setSubmitStatus('error');
        setStatusMessage('Endpoint busy. Launching your email client with your prefilled message...');
        setTimeout(() => {
          window.location.href = mailtoUrl;
        }, 1200);
      } finally {
        setIsSubmitting(false);
      }
    } else {
      // Direct mailto protocol dispatch
      lastSubmitRef.current = Date.now();
      window.location.href = mailtoUrl;
      setSubmitStatus('success');
      setStatusMessage('Opening default mail client. You can also write directly to ashwin.e174@gmail.com.');
      setTimeout(() => {
        setFormState({
          name: '',
          email: '',
          subject: 'Full-Stack Software Engineering',
          message: ''
        });
      }, 2500);
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-title" className="nuance-section">
      <div className="nuance-section-container">
        {/* Nuance Section Header */}
        <div className="nuance-section-header">
          <div className="nuance-badge-wrap">
            <span className="nuance-micro-badge">CONTACT &amp; INQUIRIES</span>
          </div>
          <h2 id="contact-title" className="nuance-editorial-title">
            Let&apos;s architect something <em>impactful</em>.
          </h2>
          <p className="nuance-editorial-sub">
            Open for full-stack engineering roles, AI product development, and technical problem-solving. Reach out through my direct lines or dispatch an inquiry below.
          </p>
        </div>

        {/* 2-Column Architectural Layout */}
        <div className="nuance-contact-layout">
          {/* Left Column: Direct Communication Channels */}
          <div className="contact-channels-column">
            <div className="bento-column-header">
              <span className="bento-bullet">◆</span>
              <h3 className="bento-title-text">Direct Channels</h3>
            </div>

            <div className="contact-channel-stack">
              {CONTACT_CHANNELS.map((ch, idx) => (
                <motion.div
                  key={ch.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                >
                  <SpotlightCard
                    className="contact-channel-card"
                    spotlightColor="var(--card-hover-glow)"
                  >
                    <div className="corner-bracket corner-tl" aria-hidden="true" />
                    <div className="corner-bracket corner-tr" aria-hidden="true" />
                    <div className="corner-bracket corner-bl" aria-hidden="true" />
                    <div className="corner-bracket corner-br" aria-hidden="true" />

                    <div className="channel-card-body">
                      <div className="channel-icon-box" aria-hidden="true">
                        {ch.icon}
                      </div>

                      <div className="channel-content">
                        <span className="channel-type-label">{ch.label}</span>
                        <h4 className="channel-value-heading">{ch.value}</h4>
                        <span className="channel-sub-info">{ch.subText}</span>
                      </div>

                      <div className="channel-actions-row">
                        {ch.id !== 'location' && (
                          <button
                            type="button"
                            onClick={(e) => handleCopy(ch.id, ch.copyText, e)}
                            className="channel-action-btn secondary"
                            aria-label={`Copy ${ch.label}`}
                          >
                            {copiedId === ch.id ? '✓ Copied' : 'Copy'}
                          </button>
                        )}
                        <a
                          href={ch.href}
                          target={ch.href.startsWith('mailto:') ? '_self' : '_blank'}
                          rel="noopener noreferrer"
                          className="channel-action-btn primary"
                          aria-label={`Open ${ch.label}`}
                        >
                          <span>{ch.actionLabel}</span>
                          <span className="cta-arrow" aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Architectural Transmission Form */}
          <div className="contact-form-column">
            <div className="bento-column-header">
              <span className="bento-bullet">◆</span>
              <h3 className="bento-title-text">Direct Dispatch</h3>
            </div>

            <div className="contact-form-card">
              <div className="corner-bracket corner-tl" aria-hidden="true" />
              <div className="corner-bracket corner-tr" aria-hidden="true" />
              <div className="corner-bracket corner-bl" aria-hidden="true" />
              <div className="corner-bracket corner-br" aria-hidden="true" />

              <div className="form-card-intro">
                <span className="form-eyebrow">TRANSMISSION PROTOCOL</span>
                <h4 className="form-headline">Send a Structured Inquiry</h4>
                <p className="form-sub-desc">
                  Messages are sent directly to my personal developer inbox. I prioritize technical engineering inquiries and responses are typically within 24 hours.
                </p>
              </div>

              <form onSubmit={handleFormSubmit} noValidate className="nuance-inquiry-form">
                {/* Honeypot Spam Field */}
                <div style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', height: 0, overflow: 'hidden' }} aria-hidden="true">
                  <input
                    type="text"
                    name="_trap"
                    tabIndex="-1"
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="form-row-dual">
                  <div className="nuance-form-group">
                    <label htmlFor="inquiry-name" className="nuance-form-label">
                      Full Name <span className="req-star">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="nuance-form-input"
                    />
                  </div>

                  <div className="nuance-form-group">
                    <label htmlFor="inquiry-email" className="nuance-form-label">
                      Email Address <span className="req-star">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      required
                      placeholder="alex@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="nuance-form-input"
                    />
                  </div>
                </div>

                <div className="nuance-form-group">
                  <label htmlFor="inquiry-subject" className="nuance-form-label">
                    Inquiry Topic
                  </label>
                  <select
                    id="inquiry-subject"
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="nuance-form-select"
                  >
                    <option value="Full-Stack Software Engineering">Full-Stack Software Engineering Role</option>
                    <option value="AI / ML Product Development">AI / ML Product Development</option>
                    <option value="React & Django Application">React &amp; Django Application</option>
                    <option value="Contract / Freelance Collaboration">Contract / Freelance Collaboration</option>
                    <option value="Technical Consultation & General">Technical Consultation &amp; General</option>
                  </select>
                </div>

                <div className="nuance-form-group">
                  <label htmlFor="inquiry-message" className="nuance-form-label">
                    Your Message <span className="req-star">*</span>
                  </label>
                  <textarea
                    id="inquiry-message"
                    rows={5}
                    required
                    placeholder="Describe your project, engineering role, timeline, or requirements..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="nuance-form-textarea"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="nuance-form-submit-btn"
                >
                  <span>{isSubmitting ? 'Transmitting Message...' : 'Transmit Inquiry'}</span>
                  <span className="cta-arrow" aria-hidden="true">↗</span>
                </button>

                {statusMessage && (
                  <motion.div
                    role="status"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`form-status-alert ${submitStatus}`}
                  >
                    {submitStatus === 'success' ? '✓ ' : '⚠️ '}
                    {statusMessage}
                  </motion.div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
