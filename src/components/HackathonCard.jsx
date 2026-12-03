import { useEffect, useState } from 'react'

/* Photo-led hackathon story: event + photo on one side, the build on the other.
   Without a photo, the interactive workflow takes the media slot. */
export function HackathonCard({ hackathon, index }) {
  const [activeStep, setActiveStep] = useState(0)
  const [expanded, setExpanded] = useState(false)
  const [photoOpen, setPhotoOpen] = useState(false)
  const detailsId = `hackathon-details-${hackathon.id}`
  const steps = hackathon.operatingWorkflow
  const current = steps[activeStep]

  useEffect(() => {
    if (!photoOpen) return undefined
    const onKey = (e) => e.key === 'Escape' && setPhotoOpen(false)
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [photoOpen])

  const workflow = (
    <div className="hk-workflow">
      <div className="hk-workflow-head">
        <span>Pipeline</span>
        <span className="hk-mono">
          {current?.step} / {String(steps.length).padStart(2, '0')}
        </span>
      </div>
      <div className="hk-steps" role="tablist" aria-label={`${hackathon.title} pipeline stages`}>
        {steps.map((step, i) => (
          <button
            key={step.step}
            type="button"
            role="tab"
            aria-selected={i === activeStep}
            className="hk-step"
            onClick={() => setActiveStep(i)}
          >
            <span className="hk-mono">{step.step}</span>
            <span>{step.title}</span>
          </button>
        ))}
      </div>
      {current && (
        <p className="hk-step-desc" aria-live="polite">
          {current.desc}
        </p>
      )}
    </div>
  )

  return (
    <article className={`hk-card ${index % 2 ? 'hk-card-flip' : ''}`}>
      <div className="hk-media">
        {hackathon.image ? (
          <button
            type="button"
            className="hk-photo"
            onClick={() => setPhotoOpen(true)}
            aria-label={`View full event photo: ${hackathon.hackathon}`}
          >
            <img src={hackathon.image} alt={hackathon.imageCaption || hackathon.title} loading="lazy" decoding="async" />
            <span className="hk-photo-hint">View photo</span>
          </button>
        ) : (
          workflow
        )}
      </div>

      <div className="hk-body">
        <p className="hk-event">
          <span className="hk-event-name">{hackathon.hackathon}</span>
          <span className="hk-event-track">{hackathon.track}</span>
        </p>
        <h3 className="hk-title">{hackathon.title}</h3>
        <p className="hk-tagline">{hackathon.tagline}</p>

        <dl className="hk-metrics">
          {hackathon.metrics.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>

        <div className="hk-ps">
          <div>
            <h4>Problem</h4>
            <p>{hackathon.problem}</p>
          </div>
          <div>
            <h4>What we built</h4>
            <p>{hackathon.solution}</p>
          </div>
        </div>

        {hackathon.image && workflow}

        <ul className="hk-tech" aria-label="Technologies used">
          {hackathon.techStack.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="hk-actions">
          {hackathon.liveDemo && (
            <a className="btn-stitch-primary" href={hackathon.liveDemo} target="_blank" rel="noreferrer">
              Open live demo <span aria-hidden="true">↗</span>
            </a>
          )}
          <a className="btn-stitch-secondary" href={hackathon.repoUrl} target="_blank" rel="noreferrer">
            View code <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            className="hk-more"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded((v) => !v)}
          >
            {expanded ? 'Hide architecture' : 'Show architecture'}
          </button>
        </div>

        {expanded && (
          <div className="hk-details" id={detailsId}>
            <h4>Architecture</h4>
            <code>{hackathon.architectureDAG}</code>
            <h4>Key capabilities</h4>
            <ul>
              {hackathon.keyCapabilities.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {photoOpen && (
        <div className="hk-lightbox" role="dialog" aria-modal="true" aria-label={`${hackathon.hackathon} event photo`} onClick={() => setPhotoOpen(false)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={hackathon.image} alt={hackathon.imageCaption || hackathon.title} />
            {hackathon.imageCaption && <figcaption>{hackathon.imageCaption}</figcaption>}
            <button type="button" className="hk-lightbox-close" onClick={() => setPhotoOpen(false)} autoFocus>
              Close
            </button>
          </figure>
        </div>
      )}
    </article>
  )
}
