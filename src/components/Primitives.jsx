import { forwardRef } from 'react'

export const GlassCard = forwardRef(function GlassCard(
  { as: Component = 'div', className = '', elevated = false, children, ...props },
  ref,
) {
  return (
    <Component
      ref={ref}
      className={`glass-card ${elevated ? 'glass-card-elevated' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  )
})

export function Badge({ children, variant = 'cyan', className = '' }) {
  return <span className={`badge badge-${variant} ${className}`.trim()}>{children}</span>
}

export function TagChip({ children, icon, className = '', color }) {
  const style = color ? { '--chip-accent': color } : {}
  return (
    <span className={`tag-chip ${className}`.trim()} style={style}>
      {icon && <span className="tag-chip-icon" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </span>
  )
}

export function Pill({ children, className = '', color, icon, style = {}, ...props }) {
  const customStyle = color ? { '--brand-color': color, ...style } : style

  return (
    <span className={`pill ${className}`.trim()} style={customStyle} {...props}>
      {icon && <span className="pill-icon" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </span>
  )
}

export function Button({
  as: Component = 'a',
  variant = 'primary',
  className = '',
  icon,
  children,
  ...props
}) {
  return (
    <Component className={`btn btn-${variant} ${className}`.trim()} {...props}>
      <span>{children}</span>
      {icon && <span className="btn-icon" aria-hidden="true">{icon}</span>}
    </Component>
  )
}

export function SectionHeading({ label, title, text, split = false, className = '' }) {
  return (
    <div className={`section-heading ${split ? 'section-heading-split' : ''} ${className}`.trim()}>
      <div className="section-heading-main">
        {label && <div className="section-kicker-tag">{label}</div>}
        <h2 className="section-title">{title}</h2>
      </div>
      {text && <p className="section-subtitle">{text}</p>}
    </div>
  )
}

export function TelemetryStat({ label, value, detail, highlight = false }) {
  return (
    <div className={`telemetry-stat-card ${highlight ? 'telemetry-stat-highlight' : ''}`.trim()}>
      <div className="telemetry-stat-label">{label}</div>
      <div className="telemetry-stat-value">{value}</div>
      {detail && <div className="telemetry-stat-detail">{detail}</div>}
    </div>
  )
}
