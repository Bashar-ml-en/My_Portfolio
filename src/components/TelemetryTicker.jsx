import { profile } from '../data/profile.ts'

export function TelemetryTicker() {
  const items = profile.tickerItems || []

  return (
    <section className="telemetry-ticker-section" aria-label="Live Career & Academic Signals">
      <div className="telemetry-ticker-container">
        <div className="telemetry-ticker-badge">
          <span className="telemetry-radar-dot" aria-hidden="true" />
          <span className="telemetry-radar-text">LIVE SIGNAL</span>
        </div>
        <div className="telemetry-ticker-viewport">
          <div className="telemetry-ticker-track">
            {/* Double mapped for seamless CSS infinite marquee */}
            {[...items, ...items].map((item, index) => (
              <div key={index} className="telemetry-ticker-item">
                <span className="ticker-item-icon" aria-hidden="true">{item.icon}</span>
                <span className="ticker-item-label">{item.label}:</span>
                <span className="ticker-item-highlight">{item.highlight}</span>
                <span className="ticker-item-divider" aria-hidden="true">•</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
