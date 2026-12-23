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
    <div>
      {/* ═══ HERO — Book Cover ═══ */}
      <section className="hero">
        <div>
          <div className="hero-badge">
            <span className="dot"></span>
            Available for Project Management & Coordination
          </div>

          <p className="hero-eyebrow">Chapter I — Introduction</p>

          <h1 className="hero-title">
            Building the Future<br />with <span className="gradient-text">Intelligent Systems</span>
          </h1>

          <p className="hero-subtitle">
            <span className="hero-typing">{text}</span><span className="cursor"></span>
          </p>

          <div className="hero-actions">
            <a href="#about-section" className="btn btn-primary" id="hero-about-me">About Me</a>
            <Link to="/experience" className="btn btn-outline" id="hero-experience">Experience</Link>
            <Link to="/projects" className="btn btn-outline" id="hero-view-projects">Projects</Link>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">1</div>
              <div className="stat-label">Research Paper</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">4+ yrs</div>
              <div className="stat-label">Experience</div>
            </div>
            <div className="stat-divider"></div>
            <div className="stat-item">
              <div className="stat-number">{countProjects}+</div>
              <div className="stat-label">Projects Built</div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ ABOUT SECTION (Merged from About page) ═══ */}
      <section id="about-section" style={{ padding: '5rem 2rem', background: 'var(--bg-secondary)', scrollMarginTop: '96px' }}>
        <div className="container">
          <SectionHeader
            chapter="Chapter II — The Author"
            title="About Me"
            subtitle="Turning ideas into meaningful, well-delivered technology solutions."
          />

          <div className="about-grid" style={{ marginTop: '3rem' }}>
            <ScrollReveal className="about-visual">
              <div className="about-avatar" style={{ animation: 'float 5s ease-in-out infinite' }}>
                <img src="/images/photo.jpg" alt="Sashini Sewwandi" />
              </div>
              <div className="experience-badge">
                <div className="num">4+</div>
                <div className="lbl">Years Exp.</div>
              </div>
            </ScrollReveal>

            <ScrollReveal className="about-content" delayClass="reveal-delay-2">
              <h2>Project Management &amp;<br /><span className="gradient-text">Product Operations</span></h2>
              <p>An IT graduate and technology professional passionate about managing projects, coordinating teams, and delivering impactful digital solutions that truly serve the people who use them.</p>
              <p>I bring together technical understanding, leadership, and clear communication to bridge the gap between business expectations and technology teams — ensuring every initiative moves forward with clarity and accountability.</p>
              <p>Beyond day-to-day delivery, I enjoy exploring applied AI research, writing about modern software and enterprise integration, and contributing to initiatives centered on education and community well-being.</p>
              <div className="about-info">
                <div className="info-item">
                  <span className="info-label">Location</span>
                  <span className="info-value">Kalutara, Sri Lanka (Willing to Relocate)</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Focus</span>
                  <span className="info-value">Project Management &amp; Product Ops</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Research</span>
                  <span className="info-value">1 Conference Paper (CICN 2024)</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Availability</span>
                  <span className="info-value" style={{ color: 'var(--accent-teal-light)' }}>● Open to Work &amp; Relocation</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Target Roles</span>
                  <span className="info-value">PM, Product Owner, QA &amp; Research</span>
                </div>
              </div>
              <div className="hero-actions" style={{ justifyContent: 'flex-start', marginTop: '1.5rem' }}>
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
