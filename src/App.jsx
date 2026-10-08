import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatedCounter } from './components/AnimatedCounter.jsx'
import { BackToTop } from './components/BackToTop.jsx'
import { GitHubStats } from './components/GitHubStats.jsx'
import { ProfilePhoto } from './components/ProfilePhoto.jsx'
import { Button, GlassCard, SectionHeading, TelemetryStat, TagChip } from './components/Primitives.jsx'
import { ProjectCard } from './components/ProjectCard.jsx'
import { CertificateCard } from './components/CertificateCard.jsx'
import { CertificateModal } from './components/CertificateModal.jsx'
import { ScrollProgress } from './components/ScrollProgress.jsx'
import { TypeWriter } from './components/TypeWriter.jsx'
import { TelemetryTicker } from './components/TelemetryTicker.jsx'
import { githubStatsUrl, profile } from './data/profile.ts'
import { filters, projects } from './data/projects.ts'
import { skillGroups } from './data/skills.ts'
import { certificateCategories, certificates } from './data/certificates.ts'

/* ── SVG Icons ────────────────────────────────────────────── */
function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
    </svg>
  )
}

function DownloadIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function CopyIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

/* ── Active Section Tracker Hook ──────────────────────────── */
function useActiveSection(sectionIds) {
  const [activeId, setActiveId] = useState(sectionIds[0])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) {
          visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio)
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -50% 0px', threshold: [0, 0.25, 0.5] },
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sectionIds])

  return activeId
}

/* ── Main App ─────────────────────────────────────────────── */
export default function App() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeCertCategory, setActiveCertCategory] = useState('All')
  const [selectedCertModal, setSelectedCertModal] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copyStatus, setCopyStatus] = useState(null)

  const sectionIds = useMemo(() => ['hero', 'projects', 'capabilities', 'certificates', 'about', 'contact'], [])
  const activeSection = useActiveSection(sectionIds)

  const visibleProjects = useMemo(() => {
    if (activeFilter === 'All') return projects
    return projects.filter((project) => project.filter === activeFilter)
  }, [activeFilter])

  const visibleCertificates = useMemo(() => {
    return activeCertCategory === 'All'
      ? certificates
      : certificates.filter((cert) => cert.category === activeCertCategory)
  }, [activeCertCategory])

  /* Reveal-on-scroll with resilient immediate activation */
  useEffect(() => {
    const revealItems = Array.from(document.querySelectorAll('.reveal'))
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('visible'))
      return undefined
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' },
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [visibleProjects, visibleCertificates])

  /* Copy Email handler */
  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopyStatus('copied')
      setTimeout(() => setCopyStatus(null), 2500)
    } catch {
      setCopyStatus('error')
      setTimeout(() => setCopyStatus(null), 2500)
    }
  }, [])

  return (
    <div className="portfolio-app">
      <ScrollProgress />
      <BackToTop />

      {/* ── 1. Navbar (Stitch Autonomous Neural Engineering) ── */}
      <header className="navbar-header" role="banner">
        <div className="navbar-container">
          <a href="#hero" className="navbar-brand" aria-label="Bashar Ibrahem Home">
            <span className="navbar-logo-symbol" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5" stroke="#00f2fe" strokeWidth="2" fill="rgba(0, 242, 254, 0.1)" />
                <circle cx="12" cy="12" r="3" fill="#00f2fe" />
              </svg>
            </span>
            <span className="navbar-brand-text">BASHAR IBRAHEM // AI ENG</span>
          </a>

          <nav className="navbar-desktop-nav" aria-label="Main Navigation">
            {profile.nav.map((item) => {
              const targetId = item.href.replace('#', '')
              const isActive = activeSection === targetId
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`nav-link ${isActive ? 'nav-link-active' : ''}`}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="navbar-actions">
            <a
              href={profile.resumePath}
              download="Bashar_Ibrahem_MLEngineer.pdf"
              className="navbar-cv-btn"
            >
              <span>BROWSE CODE / CV</span>
              <span className="btn-glyph" aria-hidden="true">↗</span>
            </a>

            <button
              type="button"
              className="navbar-menu-btn"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {menuOpen && (
          <div className="mobile-nav-drawer" role="dialog" aria-modal="true">
            <nav className="mobile-nav-list">
              {profile.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="mobile-nav-link"
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <a
                href={profile.resumePath}
                download="Bashar_Ibrahem_MLEngineer.pdf"
                className="mobile-nav-cv-btn"
                onClick={() => setMenuOpen(false)}
              >
                <span>DOWNLOAD RESUME / CV 📄</span>
              </a>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content">
        {/* ── 2. Hero Section ──────────────────────────────── */}
        <section id="hero" className="hero-section" aria-label="Introduction">
          <div className="hero-ambient-glow" aria-hidden="true" />
          <div className="hero-container">
            {/* Top Status Radar Pill */}
            <div className="hero-status-strip reveal">
              <span className="status-radar-beacon" aria-hidden="true">
                <span className="radar-ping" />
                <span className="radar-core" />
              </span>
              <span className="status-strip-text">{profile.hero.statusBadge}</span>
            </div>

            {/* Split Grid: Left Narrative + Right Profile Console */}
            <div className="hero-grid">
              <div className="hero-narrative-col reveal">
                <h1 className="hero-display-headline">
                  {profile.hero.headline}{' '}
                  <span className="hero-cyan-gradient">{profile.hero.headlineAccent}</span>
                </h1>

                <p className="hero-intro-text">{profile.hero.intro}</p>

                {/* Animated Typing Specifier */}
                <div className="hero-typing-box" aria-label="Engineering specialties">
                  <span className="typing-prompt-symbol" aria-hidden="true">&gt;</span>
                  <TypeWriter phrases={profile.hero.typingPhrases} />
                </div>

                {/* CTA Cluster */}
                <div className="hero-cta-cluster">
                  <a href="#projects" className="btn-stitch-primary">
                    <span>{profile.hero.primaryCta}</span>
                    <span className="btn-arrow" aria-hidden="true">↗</span>
                  </a>

                  <a
                    href={profile.resumePath}
                    download="Bashar_Ibrahem_MLEngineer.pdf"
                    className="btn-stitch-secondary"
                  >
                    <DownloadIcon />
                    <span>{profile.hero.resumeCta}</span>
                  </a>

                  <button
                    type="button"
                    className="btn-stitch-copy"
                    onClick={handleCopyEmail}
                    title="Click to copy email address"
                  >
                    {copyStatus === 'copied' ? <CheckIcon /> : <CopyIcon />}
                    <span>{copyStatus === 'copied' ? 'Copied to Clipboard!' : profile.email}</span>
                  </button>
                </div>

                <div className="hero-verification-tag">
                  <span className="tag-check" aria-hidden="true">✓</span>
                  <span>{profile.hero.verifiedBadge} · Albukhary International University (Dean’s List)</span>
                </div>
              </div>

              {/* Right Column: Profile Photo + Live Signal Telemetry Console */}
              <div className="hero-visual-col reveal">
                <ProfilePhoto src="/profile-photo.jpeg" alt={`${profile.name} — ${profile.title}`} />

                <GlassCard className="hero-signal-console" aria-label="Engineer live signal console">
                  <div className="console-titlebar">
                    <div className="console-dots" aria-hidden="true">
                      <span className="dot red" />
                      <span className="dot yellow" />
                      <span className="dot green" />
                    </div>
                    <span className="console-kicker-text">{profile.ui.consoleKicker}</span>
                  </div>

                  <div className="console-rows">
                    {profile.ui.consoleRows.map((row) => (
                      <div key={row.term} className="console-row">
                        <span className="console-term">{row.term}:</span>
                        <span className="console-detail">{row.detail}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            </div>

            {/* 4 Hero Telemetry Metrics Grid (Stitch Design Target) */}
            <div className="hero-telemetry-grid reveal">
              {profile.proofStats.map((stat, idx) => (
                <TelemetryStat
                  key={stat.label}
                  label={`0${idx + 1} / ${stat.label}`}
                  value={stat.value}
                  detail={stat.detail}
                  highlight={idx === 0}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ── 3. Live Telemetry Ticker ─────────────────────── */}
        <TelemetryTicker />

        {/* ── 4. Featured Engineering Projects ─────────────── */}
        <section id="projects" className="projects-section" aria-label="Featured Engineering Projects">
          <div className="section-container">
            <SectionHeading
              label={profile.sections.projects.label}
              title={profile.sections.projects.title}
              text={profile.sections.projects.text}
              split
            />

            {/* Filter Tabs */}
            <div className="project-filter-tabs" role="tablist" aria-label="Project category filters">
              {filters.map((filter) => {
                const isActive = activeFilter === filter
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`filter-tab-btn ${isActive ? 'filter-tab-active' : ''}`}
                    onClick={() => setActiveFilter(filter)}
                  >
                    <span>{filter}</span>
                  </button>
                )
              })}
            </div>

            {/* Projects Grid */}
            <div className="projects-stream">
              {visibleProjects
                .filter((p) => p.flagship)
                .map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    labels={profile.ui}
                    index={idx}
                  />
                ))}

              {visibleProjects.some((p) => !p.flagship) && (
                <div className="project-card-secondary-grid">
                  {visibleProjects
                    .filter((p) => !p.flagship)
                    .map((project, idx) => (
                      <ProjectCard
                        key={project.id}
                        project={project}
                        labels={profile.ui}
                        index={idx}
                      />
                    ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ── 5. Core Technical Capabilities ──────────────── */}
        <section id="capabilities" className="capabilities-section" aria-label="Core Technical Capabilities">
          <div className="section-container">
            <SectionHeading
              label={profile.sections.stack.label}
              title={profile.sections.stack.title}
              text={profile.sections.stack.text}
              split
            />

            <div className="capabilities-matrix-grid">
              {skillGroups.map((group, gIdx) => (
                <GlassCard key={group.category} className="capability-card reveal">
                  <div className="capability-card-header">
                    <span className="capability-matrix-num">0{gIdx + 1}</span>
                    <div>
                      <h3 className="capability-category-title">{group.category}</h3>
                      <span className="capability-spec-label">{group.spec}</span>
                    </div>
                  </div>

                  <div className="capability-chips-wrap">
                    {group.items.map((skill) => (
                      <TagChip key={skill.name} color={skill.color} icon={skill.icon}>
                        {skill.name}
                      </TagChip>
                    ))}
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>

        {/* ── 6. Audited Certifications ────────────────────── */}
        <section id="certificates" className="certificates-section" aria-label="Audited Certifications">
          <div className="section-container">
            <SectionHeading
              label={profile.sections.certificates.label}
              title={profile.sections.certificates.title}
              text={profile.sections.certificates.text}
              split
            />

            {/* Category Filter */}
            <div className="cert-filter-tabs" role="tablist" aria-label="Certificate category filters">
              {certificateCategories.map((cat) => {
                const isActive = activeCertCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`cert-tab-btn ${isActive ? 'cert-tab-active' : ''}`}
                    onClick={() => setActiveCertCategory(cat)}
                  >
                    <span>{cat}</span>
                  </button>
                )
              })}
            </div>

            <div className="certificates-grid">
              {visibleCertificates.map((cert, index) => (
                <CertificateCard
                  key={cert.id}
                  certificate={cert}
                  index={index}
                  onOpenModal={(c) => setSelectedCertModal(c)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* ── 7. Experience, Education & Leadership ───────── */}
        <section id="about" className="experience-education-section" aria-label="Experience and Education">
          <div className="section-container">
            <SectionHeading
              label={profile.sections.about.label}
              title={profile.sections.about.title}
              split
            />

            <div className="experience-education-grid">
              {/* Education Card */}
              <GlassCard elevated className="ee-card education-card reveal">
                <div className="ee-card-header">
                  <span className="ee-icon-badge" aria-hidden="true">🎓</span>
                  <div>
                    <span className="ee-card-kicker">ACADEMIC EXCELLENCE</span>
                    <h3 className="ee-card-title">{profile.education.degree}</h3>
                    <p className="ee-institution">{profile.education.institution}</p>
                  </div>
                </div>

                <div className="ee-highlights-strip">
                  <div className="ee-highlight-item">
                    <span className="ee-highlight-val">{profile.education.cgpa}</span>
                    <span className="ee-highlight-lbl">CGPA Standing</span>
                  </div>
                  <div className="ee-highlight-item">
                    <span className="ee-highlight-val">Dean’s List</span>
                    <span className="ee-highlight-lbl">Academic Honors</span>
                  </div>
                  <div className="ee-highlight-item">
                    <span className="ee-highlight-val">{profile.education.period}</span>
                    <span className="ee-highlight-lbl">Study Period</span>
                  </div>
                </div>

                <div className="ee-coursework-box">
                  <span className="box-label">&gt; RELEVANT CORE COURSEWORK</span>
                  <div className="coursework-chips">
                    {profile.education.coursework.map((c) => (
                      <span key={c} className="coursework-chip">{c}</span>
                    ))}
                  </div>
                </div>
              </GlassCard>

              {/* Enterprise Experience Card */}
              <GlassCard elevated className="ee-card experience-card reveal">
                <div className="ee-card-header">
                  <span className="ee-icon-badge" aria-hidden="true">🏢</span>
                  <div>
                    <span className="ee-card-kicker">ENTERPRISE PRODUCTION EXPERIENCE</span>
                    <h3 className="ee-card-title">{profile.experience.role}</h3>
                    <p className="ee-institution">{profile.experience.company} · {profile.experience.location}</p>
                    <span className="ee-period-tag">{profile.experience.period}</span>
                  </div>
                </div>

                <p className="ee-summary-text">{profile.experience.summary}</p>

                <ul className="ee-bullets-list">
                  {profile.experience.bullets.map((bullet, idx) => (
                    <li key={idx}>
                      <span className="bullet-arrow" aria-hidden="true">▸</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>

              {/* Leadership Card */}
              <GlassCard className="ee-card leadership-card reveal">
                <div className="ee-card-header">
                  <span className="ee-icon-badge" aria-hidden="true">👥</span>
                  <div>
                    <span className="ee-card-kicker">LEADERSHIP & COMMUNITY IMPACT</span>
                    <h3 className="ee-card-title">{profile.leadership.role}</h3>
                    <p className="ee-institution">{profile.leadership.organization} · {profile.leadership.location}</p>
                    <span className="ee-period-tag">{profile.leadership.period}</span>
                  </div>
                </div>

                <ul className="ee-bullets-list">
                  {profile.leadership.bullets.map((bullet, idx) => (
                    <li key={idx}>
                      <span className="bullet-arrow" aria-hidden="true">▸</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </div>

            {/* GitHub Stats */}
            <div className="github-stats-wrapper reveal">
              <GitHubStats
                src={githubStatsUrl}
                alt={profile.ui.githubStatsAlt}
                fallbackTitle={profile.ui.githubStatsAlt}
                fallbackText="Review active commits and repository builds on GitHub."
                githubUrl={profile.github}
              />
            </div>
          </div>
        </section>

        {/* ── 8. Call To Action & Recruiter Contact ─────────── */}
        <section id="contact" className="contact-cta-section" aria-label="Contact and Recruiter Action">
          <div className="section-container">
            <GlassCard elevated className="contact-cta-card reveal">
              <div className="contact-cta-ambient" aria-hidden="true" />

              <div className="contact-cta-status">
                <span className="status-radar-beacon" aria-hidden="true">
                  <span className="radar-ping" />
                  <span className="radar-core" />
                </span>
                <span>OPEN TO FULL-TIME ML & AI ENGINEER ROLES</span>
              </div>

              <h2 className="contact-cta-headline">
                Open to full-time ML / AI Engineer roles, <br className="break-desktop" />
                <span className="hero-cyan-gradient">remote or on-site.</span>
              </h2>

              <p className="contact-cta-subtitle">
                Let’s build reliable, production-ready AI agent systems together. Whether you are scaling an autonomous agent platform or need an experienced ML engineer for generative AI products. Based in Kuala Lumpur, Malaysia · Open to remote or on-site roles, Malaysia or global relocation.
              </p>

              {/* Action Buttons */}
              <div className="contact-cta-actions">
                <button
                  type="button"
                  className="btn-stitch-primary lg"
                  onClick={handleCopyEmail}
                >
                  <MailIcon />
                  <span>{copyStatus === 'copied' ? 'Email Copied to Clipboard!' : `Email Me: ${profile.email}`}</span>
                </button>

                <a
                  href={`tel:${profile.phone.replace(/[^0-9+]/g, '')}`}
                  className="btn-stitch-secondary lg"
                >
                  <PhoneIcon />
                  <span>Direct / WhatsApp: {profile.phone}</span>
                </a>

                <a
                  href={profile.resumePath}
                  download="Bashar_Ibrahem_MLEngineer.pdf"
                  className="btn-stitch-ghost lg"
                >
                  <DownloadIcon />
                  <span>Download Verified Resume (PDF)</span>
                </a>
              </div>

              {/* Social Channels */}
              <div className="contact-social-pills">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                >
                  <LinkedInIcon />
                  <span>LinkedIn Profile</span>
                </a>

                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="social-pill"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub (Bashar-ml-en)</span>
                </a>
              </div>
            </GlassCard>
          </div>
        </section>
      </main>

      {/* ── 9. Footer ────────────────────────────────────── */}
      <footer className="footer-bar" role="contentinfo">
        <div className="footer-container">
          <div className="footer-brand">
            <span className="footer-brand-title">BASHAR IBRAHEM</span>
            <span className="footer-brand-subtitle">AUTONOMOUS NEURAL ENGINEERING · KUALA LUMPUR, MALAYSIA</span>
          </div>

          <div className="footer-links">
            <a href="#hero">Back to Top ↑</a>
            <a href={profile.resumePath} download="Bashar_Ibrahem_MLEngineer.pdf">Download Resume</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>

        <div className="footer-bottom-note">
          <p>{profile.ui.footer}</p>
        </div>
      </footer>

      {/* Certificate Modal */}
      {selectedCertModal && (
        <CertificateModal
          certificate={selectedCertModal}
          onClose={() => setSelectedCertModal(null)}
        />
      )}
    </div>
  )
}
