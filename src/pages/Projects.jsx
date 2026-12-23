import React, { useState } from 'react';
import ScrollReveal from '../components/ScrollReveal';
import SectionHeader from '../components/SectionHeader';
import ProjectCard from '../components/ProjectCard';
import {
  personalProjects,
  productOwnerProjects,
  productOwnerResponsibilities,
  companyProjects
} from '../data/projects';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const pmPillars = [
    {
      icon: '📋',
      title: 'Planning & Scope',
      desc: 'Requirements gathering, clarification, documentation & milestone tracking.'
    },
    {
      icon: '🤝',
      title: 'Stakeholder Alignment',
      desc: 'Client updates, system demos, end-user training & dev-team liaison.'
    },
    {
      icon: '🔄',
      title: 'Agile & Issue Tracking',
      desc: 'Scrum coordination, Jira tracking, defect follow-up & weekly reporting.'
    },
    {
      icon: '✅',
      title: 'Quality & Delivery',
      desc: 'UAT coordination, release readiness & performance validation.'
    }
  ];

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'ml', label: 'Machine Learning' },
    { id: 'research', label: 'Research' },
    { id: 'robotics', label: 'Robotics' },
    { id: 'dl', label: 'Deep Learning' },
    { id: 'web', label: 'Web Development' },
    { id: 'app', label: 'App Development' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? personalProjects 
    : personalProjects.filter(project => project.category === activeFilter);

  return (
    <div>
      {/* Page Hero */}
      <div className="page-hero">
        <div className="container">
          <p className="chapter-label">Chapter III — The Work</p>
          <ScrollReveal>
            <span className="section-tag">Portfolio</span>
          </ScrollReveal>
          <ScrollReveal>
            <h1 className="section-title" style={{ marginTop: '0.4rem' }}>All Projects</h1>
          </ScrollReveal>
          <ScrollReveal>
            <div className="chapter-divider"><span className="ornament">✦</span></div>
          </ScrollReveal>
          <ScrollReveal>
            <p className="section-subtitle">
              Project coordination, product ownership, and end-to-end delivery across enterprise ERP, research, and software engineering initiatives.
            </p>
          </ScrollReveal>
        </div>
      </div>

      <section style={{ padding: '0.5rem 2rem 5rem' }}>
        <div className="container">
          {/* Project Management Skills Highlight */}
          <ScrollReveal className="pm-showcase-panel visible">
            <div className="pm-showcase-top">
              <span className="company-subsection-eyebrow" style={{ marginBottom: 0 }}>
                Delivery Lens · Project Management
              </span>
              <h2 className="pm-showcase-title">How I Manage Projects End-to-End</h2>
            </div>
            <div className="pm-pillars-grid">
              {pmPillars.map((pillar) => (
                <div key={pillar.title} className="pm-pillar-item">
                  <div className="pm-pillar-icon" aria-hidden="true">{pillar.icon}</div>
                  <div>
                    <div className="pm-pillar-title">{pillar.title}</div>
                    <p className="pm-pillar-desc">{pillar.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Category Filter Buttons */}
          <ScrollReveal className="filter-row">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-btn ${activeFilter === cat.id ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </ScrollReveal>

          {/* Projects Grid */}
          <div className="projects-grid">
            {filteredProjects.map((project, idx) => (
              <ProjectCard 
                key={project.title + idx} 
                project={project} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Company / Professional Projects */}
      <section className="company-projects-section">
        <div className="container">
          <SectionHeader
            chapter="Enterprise Delivery"
            title="Professional Projects"
            subtitle="Company & client engagements delivered at Zincat Technology Pvt Ltd · Jan 2025 – Present"
          />

          <ScrollReveal className="company-meta-strip">
            <div className="company-meta-item">
              <span className="company-meta-value">{productOwnerProjects.length}</span>
              <span className="company-meta-label">Live ERP Systems Owned</span>
            </div>
            <div className="company-meta-divider" aria-hidden="true"></div>
            <div className="company-meta-item">
              <span className="company-meta-value">{productOwnerProjects.length + companyProjects.length}</span>
              <span className="company-meta-label">Total Company Projects</span>
            </div>
            <div className="company-meta-divider" aria-hidden="true"></div>
            <div className="company-meta-item">
              <span className="company-meta-value">Jan 2025 – Present</span>
              <span className="company-meta-label">Zincat Technology Pvt Ltd</span>
            </div>
          </ScrollReveal>

          {/* Featured: Live Client ERP Systems (Product Owner) */}
          <ScrollReveal className="company-subsection-header">
            <span className="company-subsection-eyebrow">Featured · Product Ownership</span>
            <h3 className="company-subsection-title">Live Client ERP Systems</h3>
          </ScrollReveal>

          <div className="po-projects-grid">
            {productOwnerProjects.map((project, idx) => (
              <ScrollReveal
                key={project.title}
                className="company-project-card po-project-card"
                delayClass={`reveal-delay-${(idx % 3) + 1}`}
              >
                <div className="company-card-top">
                  <span className="po-live-badge">
                    <span className="po-live-dot" aria-hidden="true"></span>
                    {project.status}
                  </span>
                  <div className="company-card-badges">
                    <span className="po-role-badge">{project.role}</span>
                    {project.location && (
                      <span className="company-location-badge">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        {project.location}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="company-card-title po-card-title">{project.title}</h3>
                <p className="company-card-desc">{project.description}</p>

                <div className="company-card-tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="company-tag po-tag">{tag}</span>
                  ))}
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="po-responsibilities-card">
            <div className="po-resp-header">
              <span className="po-role-badge">Role Overview · Product Owner</span>
              <h4>Key Responsibilities Across All Three ERP Systems</h4>
            </div>
            <ul className="po-resp-list">
              {productOwnerResponsibilities.map((item) => (
                <li key={item}>
                  <span className="po-resp-check" aria-hidden="true">✦</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </ScrollReveal>

          {/* Additional Company & Client Engagements */}
          <ScrollReveal className="company-subsection-header" style={{ marginTop: '4rem' }}>
            <span className="company-subsection-eyebrow">Additional Engagements</span>
            <h3 className="company-subsection-title">QA, Testing &amp; Delivery Projects</h3>
          </ScrollReveal>

          <div className="company-projects-grid">
            {companyProjects.map((project, idx) => (
              <ScrollReveal
                key={project.title}
                className="company-project-card"
                delayClass={`reveal-delay-${(idx % 4) + 1}`}
              >
                <div className="company-card-top">
                  <span className="company-card-index">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <div className="company-card-badges">
                    <span className="company-scope-badge">{project.scope}</span>
                    {project.location && (
                      <span className="company-location-badge">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                          <circle cx="12" cy="10" r="3" />
                        </svg>
                        {project.location}
                      </span>
                    )}
                  </div>
                </div>

                <h3 className="company-card-title">{project.title}</h3>
                <p className="company-card-desc">{project.description}</p>

                {project.tags && (
                  <div className="company-card-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="company-tag">{tag}</span>
                    ))}
                  </div>
                )}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
