import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';

const HERO_PHRASES = [
  'IT Project Coordination',
  'ERP Product Ownership',
  'Stakeholder Management',
  'Requirements Gathering',
  'User Acceptance Testing (UAT)',
  'Client Relationship Management',
  'Project Reporting',
  'Issue Tracking & Resolution',
  'End-User Training',
  'Software Quality Assurance'
];

const principles = [
  {
    icon: '🌉',
    title: 'Bridging Business & Tech',
    desc: 'I translate client goals into clear requirements, keep stakeholders aligned, and help engineering teams focus on building what matters most.'
  },
  {
    icon: '🧭',
    title: 'User-First Adoption',
    desc: 'Delivery does not end at deployment — I prioritize smooth onboarding, clear demos, practical training, and thoughtful feedback loops.'
  },
  {
    icon: '🎯',
    title: 'Structured Execution',
    desc: 'Clear documentation, transparent weekly reporting, and proactive risk tracking keep complex projects steady from kickoff to release.'
  },
  {
    icon: '🌱',
    title: 'Continuous Learning',
    desc: 'From enterprise ERP operations and API integration to applied AI research, I stay curious about how technology solves human problems.'
  }
];

const interestTags = [
  'Project Management',
  'Product Operations',
  'ERP Systems',
  'Stakeholder Alignment',
  'Software Quality',
  'API & Enterprise Integration',
  'Applied AI & ML',
  'Mental Health Tech',
  'Technical Writing',
  'Mindfulness',
  'Community Service'
];

const highlights = [
  {
    label: 'Research',
    title: 'Published AI Research',
    desc: 'Co-authored "AI Powered Depression Monitoring System for Sinhala and Tamil Users," presented at the CICN Conference (2024) with an official Presenter Certificate.',
    link: '/publications',
    linkText: 'View Publications →'
  },
  {
    label: 'Writing',
    title: 'Technical Essays & Reflection',
    desc: 'I share practical writing on WSO2 API Manager, Micro Integrator, AI Gateway, programming languages, and managing stress through mindfulness.',
    link: '/blog',
    linkText: 'Read Articles →'
  },
  {
    label: 'Community',
    title: 'Purpose-Driven Initiatives',
    desc: 'Passionate about social impact — previously leading education, youth music, and blood donation initiatives including The Winner, Miyuru Handewa, and Raktha Jeewa.',
    link: '/experience',
    linkText: 'See Experience →'
  }
];

// Custom hook for numeric stats counting
function useCounter(target, duration = 1500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(target, 10);
    if (isNaN(end)) return;
    if (start === end) return;

    let totalMiliseconds = duration;
    let incrementTime = Math.abs(Math.floor(totalMiliseconds / end));

    let timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start === end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target, duration]);

  return count;
}

export default function Home() {
  // Typing Effect State
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    const handleType = () => {
      const i = loopNum % HERO_PHRASES.length;
      const fullText = HERO_PHRASES[i];

      if (isDeleting) {
        setText(fullText.substring(0, text.length - 1));
        setTypingSpeed(30);
      } else {
        setText(fullText.substring(0, text.length + 1));
        setTypingSpeed(100);
      }

      if (!isDeleting && text === fullText) {
        setTimeout(() => setIsDeleting(true), 1500);
      } else if (isDeleting && text === '') {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  const countProjects = useCounter(20);

  return (
    <div className="editorial-home">
      {/* ═══ EDITORIAL HERO ═══ */}
      <section className="editorial-hero">
        <div className="editorial-hero-arc" aria-hidden="true"></div>
        <div className="editorial-hero-inner">
          <div className="editorial-hero-content">
            <p className="editorial-greeting">Hello, I'm</p>

            <h1 className="editorial-name">
              Sashini<br />
              Sewwandi
            </h1>

            <p className="editorial-role">
              <span className="editorial-role-dash" aria-hidden="true">—</span>
              <span className="hero-typing">{text}</span>
              <span className="cursor"></span>
            </p>

            <div className="editorial-socials" aria-label="Social profiles">
              <a href="https://github.com/shashi2024" target="_blank" rel="noopener noreferrer" className="editorial-social-btn" title="GitHub" aria-label="GitHub">
                <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="editorial-social-btn" title="LinkedIn" aria-label="LinkedIn">
                <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
              <a href="https://shashisblogs2000.blogspot.com/" target="_blank" rel="noopener noreferrer" className="editorial-social-btn" title="Blog" aria-label="Blog">
                <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24"><path d="M19.2 3H4.8C3.81 3 3 3.81 3 4.8v14.4c0 .99.81 1.8 1.8 1.8h14.4c.99 0 1.8-.81 1.8-1.8V4.8c0-.99-.81-1.8-1.8-1.8zM16.5 14.2c0 1.55-1.25 2.8-2.8 2.8h-3.4c-1.55 0-2.8-1.25-2.8-2.8V9.8C7.5 8.25 8.75 7 10.3 7h2.4c1.55 0 2.8 1.25 2.8 2.8v.2c0 .44.36.8.8.8.66 0 1.2.54 1.2 1.2v2.2h-1zm-6.1-5.2c-.39 0-.7.31-.7.7v.3c0 .39.31.7.7.7h2c.39 0 .7-.31.7-.7v-.3c0-.39-.31-.7-.7-.7h-2zm3.2 4.3h-3.2c-.39 0-.7.31-.7.7v.3c0 .39.31.7.7.7h3.2c.39 0 .7-.31.7-.7V14c0-.39-.31-.7-.7-.7z"/></svg>
              </a>
              <a href="https://scholar.google.com" target="_blank" rel="noopener noreferrer" className="editorial-social-btn" title="Google Scholar" aria-label="Google Scholar">
                <svg width="17" height="17" fill="currentColor" viewBox="0 0 24 24"><path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.838 3.94A8 8 0 0 1 12 10a8 8 0 0 1 7.162 3.44L24 9.5z"/></svg>
              </a>
            </div>

            <div className="editorial-hero-links">
              <a href="#about-section" className="editorial-link-primary" id="hero-about-me">
                About Me <span aria-hidden="true">↓</span>
              </a>
              <Link to="/contact" className="editorial-link-subtle" id="hero-hire-me">
                Hire Me <span aria-hidden="true">→</span>
              </Link>
              <Link to="/projects" className="editorial-link-subtle" id="hero-view-projects">
                Projects <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          <div className="editorial-hero-visual">
            <div className="editorial-portrait-frame">
              <img src="/images/image.png" alt="Sashini Sewwandi" />
            </div>
          </div>
        </div>
        <div className="editorial-hero-slant" aria-hidden="true"></div>
      </section>

      {/* ═══ EDITORIAL ABOUT SECTION ═══ */}
      <section id="about-section" className="editorial-about" style={{ scrollMarginTop: '96px' }}>
        <div className="container">
          <div className="editorial-about-grid">
            <ScrollReveal className="editorial-about-visual">
              <div className="editorial-snapshot-wrap">
                <div className="editorial-snapshot-slab" aria-hidden="true"></div>
                <div className="editorial-snapshot-card">
                  <div className="editorial-snapshot-badge">
                    <span className="dot" aria-hidden="true"></span>
                    Available for Project Management &amp; Product Ops
                  </div>

                  <div className="editorial-snapshot-lead">
                    <div className="editorial-snapshot-num">4+</div>
                    <div className="editorial-snapshot-lbl">Years of<br />Experience</div>
                  </div>

                  <div className="editorial-snapshot-divider"></div>

                  <div className="editorial-snapshot-grid">
                    <div className="editorial-mini-stat">
                      <span className="val">3</span>
                      <span className="lbl">Live ERP Systems Owned</span>
                    </div>
                    <div className="editorial-mini-stat">
                      <span className="val">{countProjects}+</span>
                      <span className="lbl">Projects Built</span>
                    </div>
                    <div className="editorial-mini-stat">
                      <span className="val">1 Paper</span>
                      <span className="lbl">CICN 2024 Published</span>
                    </div>
                    <div className="editorial-mini-stat">
                      <span className="val">Kalutara</span>
                      <span className="lbl">Sri Lanka · Relocatable</span>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="editorial-about-content" delayClass="reveal-delay-2">
              <span className="editorial-accent-bar" aria-hidden="true"></span>
              <h2 className="editorial-about-title">About Me</h2>
              <p>An IT graduate and technology professional passionate about managing projects, coordinating teams, and delivering impactful digital solutions that truly serve the people who use them.</p>
              <p>I bring together technical understanding, leadership, and clear communication to bridge the gap between business expectations and technology teams — ensuring every initiative moves forward with clarity and accountability.</p>
              <p>Beyond day-to-day delivery across live ERP systems and software quality assurance, I explore applied AI research, write about modern software and enterprise integration, and contribute to community initiatives focused on education and well-being.</p>

              <div className="editorial-about-actions">
                <Link to="/contact" className="btn btn-primary" id="about-contact-btn">Get In Touch</Link>
                <Link to="/experience" className="btn btn-outline" id="about-exp-btn">Experience &amp; Skills →</Link>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ═══ APPROACH & VALUES ═══ */}
      <section style={{ padding: '4.5rem 2rem' }}>
        <div className="container">
          <SectionHeader
            chapter="How I Work"
            title="Approach & Values"
            subtitle="The principles that guide how I lead collaboration, communicate, and deliver outcomes."
          />

          <div className="skills-grid" style={{ marginTop: '2.5rem' }}>
            {principles.map((item, idx) => (
              <ScrollReveal
                key={item.title}
                className="card skill-card"
                delayClass={`reveal-delay-${idx + 1}`}
              >
                <div className="skill-icon">{item.icon}</div>
                <div className="skill-name">{item.title}</div>
                <p className="skill-desc">{item.desc}</p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ BEYOND WORK & INTERESTS ═══ */}
      <section style={{ background: 'var(--bg-secondary)', padding: '4.5rem 2rem' }}>
        <div className="container">
          <SectionHeader
            chapter="Beyond Work"
            title="Impact & Interests"
            subtitle="A closer look at the research, writing, and community efforts that shape my perspective."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '1.5rem',
              marginTop: '2.5rem'
            }}
          >
            {highlights.map((item, idx) => (
              <ScrollReveal
                key={item.title}
                className="card"
                delayClass={`reveal-delay-${idx + 1}`}
                style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', padding: '2rem' }}
              >
                <span className="section-tag" style={{ width: 'fit-content', fontSize: '0.72rem' }}>
                  {item.label}
                </span>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.35rem', color: 'var(--text-primary)' }}>
                  {item.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', lineHeight: '1.7', flex: 1 }}>
                  {item.desc}
                </p>
                <Link
                  to={item.link}
                  style={{ color: 'var(--accent-gold-light)', fontSize: '0.88rem', fontWeight: 600, marginTop: '0.25rem' }}
                >
                  {item.linkText}
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal style={{ marginTop: '3rem', textAlign: 'center' }}>
            <p
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                color: 'var(--accent-gold-light)',
                marginBottom: '1rem'
              }}
            >
              Areas of Interest
            </p>
            <div className="pub-keyword-cloud" style={{ justifyContent: 'center', maxWidth: '820px', margin: '0 auto' }}>
              {interestTags.map((tag) => (
                <span key={tag} className="pub-keyword">{tag}</span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ═══ CTA BANNER ═══ */}
      <section style={{ padding: '5rem 2rem 5.5rem' }}>
        <div className="container">
          <ScrollReveal className="cta-card-upgraded">
            <div className="cta-badge">✦ Epilogue ✦</div>
            <h2 className="cta-title">
              Ready to Build Something <span className="gradient-text">Meaningful?</span>
            </h2>
            <p className="cta-desc">
              I'm open to project management, product operations, QA engineering, and research collaborations — and happy to relocate for the right opportunity.
            </p>
            <div className="hero-actions" style={{ justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <Link to="/contact" className="btn btn-primary btn-cta-glow" id="cta-contact-btn">
                Get In Touch
                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </Link>
              <a
                href="https://shashi2024.github.io/CV/"
                className="btn btn-outline"
                target="_blank"
                rel="noopener noreferrer"
                id="cta-cv-btn"
              >
                Download CV
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
