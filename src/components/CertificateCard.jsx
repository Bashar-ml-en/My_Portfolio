import { GlassCard, Pill } from './Primitives.jsx'
import { getTechMeta } from '../data/skills.ts'

export function CertificateCard({ certificate, onOpenModal, index }) {
  return (
    <GlassCard
      as="article"
      className="certificate-card cursor-glow"
      style={{ '--stagger': `${index * 60}ms` }}
    >
      <div className="cert-topline">
        <span className={`issuer-badge issuer-${certificate.issuer.toLowerCase().replace(/[^a-z]/g, '')}`}>
          {certificate.issuer}
        </span>
        <span className="cert-id" title={`ID: ${certificate.id}`}>ID: {certificate.id.length > 14 ? `${certificate.id.slice(0, 8)}…` : certificate.id}</span>
      </div>

      <div className="cert-preview-box" onClick={() => onOpenModal(certificate)} role="button" tabIndex={0}>
        <img
          onError={(e) => { e.currentTarget.style.display = 'none' }}
          src={certificate.imageUrl}
          alt={`${certificate.title} Preview`}
          className="cert-thumbnail"
          loading="lazy"
        />
        <div className="cert-preview-overlay">
          <span>View full certificate</span>
        </div>
      </div>

      <h3 className="cert-title">{certificate.title}</h3>
      <p className="cert-desc">{certificate.description}</p>

      <div className="cert-skill-chips" aria-label="Certificate skills">
        {certificate.skills.map((skill) => {
          const meta = getTechMeta(skill)
          return (
            <Pill key={skill} color={meta.color} icon={meta.icon}>
              {skill}
            </Pill>
          )
        })}
      </div>

      <div className="cert-actions">
        {certificate.verifyUrl ? (
          <a href={certificate.verifyUrl} target="_blank" rel="noreferrer" className="cert-action-link">
            Verify on Coursera <span aria-hidden="true">↗</span>
          </a>
        ) : (
          <a href={certificate.pdfPath} target="_blank" rel="noreferrer" className="cert-action-link">
            Open PDF <span aria-hidden="true">↗</span>
          </a>
        )}
        <button type="button" className="cert-action-link muted" onClick={() => onOpenModal(certificate)}>
          View certificate
        </button>
      </div>
    </GlassCard>
  )
}
