import { useState } from 'react'
import { Badge, Button, GlassCard, TagChip } from './Primitives.jsx'
import { ArchitectureDAG } from './ArchitectureDAG.jsx'
import { getTechMeta } from '../data/skills.ts'

export function ProjectCard({ project, labels = {} }) {
  const [expanded, setExpanded] = useState(false)
  const isFlagship = Boolean(project.flagship)
  const repoUrl = project.repoUrl || `https://github.com/Bashar-ml-en/${project.repo}`

  /* ── 1. Flagship Hero Layout (AutoGuard AI) ────────────────── */
  if (isFlagship) {
    return (
      <GlassCard as="article" elevated className="project-card-flagship" id={`project-${project.id}`}>
        <div className="flagship-top-strip">
          <div className="flagship-badge-group">
            <span className="flagship-live-dot" aria-hidden="true" />
            <span className="flagship-kicker">{project.badge}</span>
            <span className="flagship-divider">|</span>
            <span className="flagship-meta">LLM: GEMINI 3.7 FLASH</span>
            <span className="flagship-divider">|</span>
            <span className="flagship-meta">SECOPS AGENT</span>
          </div>

          <div className="flagship-quick-links">
            {project.liveDemo && (
              <a
                href={project.liveDemo}
                target="_blank"
                rel="noreferrer"
                className="flagship-link-btn primary"
              >
                <span>Live Web App</span>
                <span aria-hidden="true">↗</span>
              </a>
            )}
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer"
              className="flagship-link-btn"
            >
              <span>GitHub Code</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="flagship-body-grid">
          {/* Left Column: Narrative & 3-Tier Telemetry */}
          <div className="flagship-content-col">
            <h3 className="flagship-title">{project.title}</h3>
            <p className="flagship-desc">{project.description}</p>

            {/* 3 Telemetry Columns from Stitch */}
            <div className="flagship-telemetry-grid">
              <div className="telemetry-block">
                <span className="telemetry-block-label">THE PROBLEM</span>
                <p className="telemetry-block-text">
                  {project.problemStatement ||
                    'Production LLMs are vulnerable to adversarial jailbreaks, prompt injection, and PII leakage.'}
                </p>
              </div>

              <div className="telemetry-block">
                <span className="telemetry-block-label">THE APPROACH</span>
                <p className="telemetry-block-text">
                  {project.approachStatement ||
                    'Autonomous 6-stage DAG with parallel sandboxed probing, dual-gate LLM judge, and evolutionary prompt mutation.'}
                </p>
              </div>

              <div className="telemetry-block highlight">
                <span className="telemetry-block-label">THE RESULT</span>
                <p className="telemetry-block-text">
                  {project.resultStatement ||
                    'Resilience lifted from 28.4% to 98.6% (Grade A+), zero manual pen-test bottlenecks, <30s execution speed.'}
                </p>
              </div>
            </div>

            {/* Metrics Ribbon */}
            {project.metrics && (
              <div className="flagship-metrics-ribbon">
                {project.metrics.map((m) => (
                  <div key={m.label} className="flagship-metric-chip">
                    <span className="metric-chip-value">{m.value}</span>
                    <span className="metric-chip-label">{m.label}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Tech Badges */}
            <div className="flagship-tech-wrap">
              {project.tech.map((item) => {
                const meta = getTechMeta(item)
                return (
                  <TagChip key={item} color={meta.color} icon={meta.icon}>
                    {item}
                  </TagChip>
                )
              })}
            </div>
          </div>

          {/* Right Column: Interactive 6-Stage DAG */}
          <div className="flagship-dag-col">
            <ArchitectureDAG />
          </div>
        </div>
      </GlassCard>
    )
  }

  /* ── 2. Secondary Project Cards (2x2 Grid) ─────────────────── */
  return (
    <GlassCard as="article" className="project-card-secondary" id={`project-${project.id}`}>
      <div className="card-secondary-header">
        <div className="card-badge-row">
          <Badge variant="cyan">{project.category}</Badge>
          {project.badge && <span className="card-tag-pill">{project.badge}</span>}
        </div>

        <div className="card-header-actions">
          <a
            href={repoUrl}
            target="_blank"
            rel="noreferrer"
            className="card-icon-action"
            title="View GitHub Repository"
            aria-label={`View ${project.title} on GitHub`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>
          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noreferrer"
              className="card-icon-action active"
              title="View Live Web Demo"
              aria-label={`View ${project.title} live demo`}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
              </svg>
            </a>
          )}
        </div>
      </div>

      {/* Preserved Project / Team Image */}
      {project.image && (
        <div className="card-team-image-wrapper">
          <img
            src={project.image}
            alt={project.imageCaption || project.title}
            className="card-team-image"
            loading="lazy"
          />
          {project.imageCaption && (
            <span className="card-team-image-caption">{project.imageCaption}</span>
          )}
        </div>
      )}

      <h3 className="card-secondary-title">{project.title}</h3>
      <p className="card-secondary-desc">{project.description}</p>

      {/* Quantitative Metric Pills */}
      {project.metrics && (
        <div className="card-metrics-grid">
          {project.metrics.map((m) => (
            <div key={m.label} className="metric-pill">
              <span className="metric-pill-value">{m.value}</span>
              <span className="metric-pill-label">{m.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Tech Chips */}
      <div className="card-tech-chips">
        {project.tech.slice(0, 5).map((item) => {
          const meta = getTechMeta(item)
          return (
            <TagChip key={item} color={meta.color} icon={meta.icon}>
              {item}
            </TagChip>
          )
        })}
        {project.tech.length > 5 && (
          <span className="tech-overflow-badge">+{project.tech.length - 5} more</span>
        )}
      </div>

      {/* Action Footer */}
      <div className="card-secondary-footer">
        <button
          type="button"
          className="card-expand-btn"
          onClick={() => setExpanded((curr) => !curr)}
          aria-expanded={expanded}
        >
          <span>{expanded ? 'Hide Architecture & Proof' : 'View Architecture & Features'}</span>
          <span className="btn-arrow" aria-hidden="true">{expanded ? '▴' : '▾'}</span>
        </button>
      </div>

      {/* Expandable Details Drawer */}
      {expanded && (
        <div className="card-expanded-drawer">
          <p className="drawer-details-text">{project.details}</p>

          {project.architecture && (
            <div className="drawer-architecture-box">
              <span className="drawer-label">&gt; SYSTEM ARCHITECTURE DAG</span>
              <code>{project.architecture}</code>
            </div>
          )}

          {project.features && (
            <div className="drawer-features-box">
              <span className="drawer-label">&gt; KEY CAPABILITIES</span>
              <ul>
                {project.features.map((feat) => (
                  <li key={feat}>{feat}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </GlassCard>
  )
}
