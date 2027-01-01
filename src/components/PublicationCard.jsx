import { useState } from 'react'
import { GlassCard } from './Primitives.jsx'

const COPY_LABEL = { idle: 'Copy citation', copied: 'Copied', error: 'Copy failed, select the text' }

export function PublicationCard({ publication: p }) {
  const [copyStatus, setCopyStatus] = useState('idle')

  const copyCitation = async () => {
    try {
      await navigator.clipboard.writeText(p.citation)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
    setTimeout(() => setCopyStatus('idle'), 2500)
  }

  return (
    <GlassCard as="article" className="pub-card" id={`publication-${p.id}`}>
      <div className="pub-lead">
        <h3 className="hk-title">{p.title}</h3>
        <p className="pub-byline">
          {p.author} {p.type}, {p.date}. {p.status}
        </p>
        <p className="pub-text">{p.summary}</p>
        <div className="hk-actions">
          <a className="btn-stitch-primary" href={p.reportUrl} target="_blank" rel="noreferrer">
            Read the report <span aria-hidden="true">↗</span>
          </a>
          <a className="btn-stitch-secondary" href={p.pdfUrl} target="_blank" rel="noreferrer">
            Download the PDF <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>

      <div className="pub-tested">
        <h4>What I tested</h4>
        <p className="pub-text">{p.tested}</p>
      </div>

      <div className="pub-found">
        <h4>What I found</h4>
        <ul>
          {p.findings.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <figure>
          {/* keyboard users can scroll the graph sideways on a narrow screen */}
          <div className="pub-graph" tabIndex={0} role="group" aria-label="Graph of the results">
            <img src={p.figure.src} width={p.figure.width} height={p.figure.height} alt={p.figure.alt} loading="lazy" decoding="async" />
          </div>
          <p className="pub-graph-hint">Scroll the graph sideways to see all of it.</p>
          <figcaption>{p.figure.caption}</figcaption>
        </figure>
      </div>

      <div className="pub-notes">
        {p.notes.map((n) => (
          <div key={n.title}>
            <h4>{n.title}</h4>
            <p className="pub-text">{n.text}</p>
          </div>
        ))}
      </div>

      <div className="pub-cite">
        <h4>Citation</h4>
        <p className="pub-text">{p.citation}</p>
        <div className="pub-cite-row">
          <button type="button" className="hk-more" onClick={copyCitation}>
            <span aria-live="polite">{COPY_LABEL[copyStatus]}</span>
          </button>
          <span>{p.licences}</span>
        </div>
      </div>
    </GlassCard>
  )
}
