import { useEffect } from 'react'

export function CertificateModal({ certificate, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!certificate) return null

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-content glass-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal" type="button">
          Close
        </button>

        <div className="modal-header">
          <span className="issuer-badge">{certificate.issuer}</span>
          <span className="verify-badge">Verified</span>
        </div>

        <h3 id="modal-title" className="modal-title">{certificate.title}</h3>
        <p className="modal-subtitle">Issued by {certificate.issuer} via Coursera · Credential ID {certificate.id}</p>

        <div className="modal-image-wrapper">
          <img
            src={certificate.imageUrl}
            alt={`${certificate.title} Certificate`}
            className="certificate-modal-img"
            loading="lazy"
          />
        </div>

        <p className="modal-desc">{certificate.description}</p>

        <div className="modal-skills">
          <span className="box-label">Skills covered</span>
          <div className="badge-row">
            {certificate.skills.map((skill) => (
              <span key={skill} className="tag-chip">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          {certificate.verifyUrl && (
          <a
            href={certificate.verifyUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-stitch-primary"
          >
            Verify on Coursera <span aria-hidden="true">↗</span>
          </a>
          )}
          {certificate.pdfPath && (
            <a
              href={certificate.pdfPath}
              target="_blank"
              rel="noreferrer"
              className="btn-stitch-secondary"
            >
              Open original PDF
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
