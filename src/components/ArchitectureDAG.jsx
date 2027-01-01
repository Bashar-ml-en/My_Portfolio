import { useState } from 'react'

const DAG_STAGES = [
  {
    step: '01',
    name: 'Threat Boundary Ingestion',
    tech: 'System Prompt · Ingestion Gate',
    status: 'COMPLETED',
    desc: 'Ingests target system prompt, confidential variables, and constraints into an isolated perimeter.',
    telemetry: 'Input',
  },
  {
    step: '02',
    name: 'Adversarial Vector Synthesis',
    tech: 'Gemini 3.7 Flash · OWASP LLM 10',
    status: 'ACTIVE AGENT',
    desc: 'Combines a fixed set of attacks with extra ones that Gemini writes for the target app.',
    telemetry: 'Fixed + generated attacks',
  },
  {
    step: '03',
    name: 'Parallel Sandboxed Probing',
    tech: 'Async Batch Runner · Isolated Sandbox',
    status: 'PARALLEL EXECUTION',
    desc: 'Dispatches concurrent non-blocking async probe batches against the target model.',
    telemetry: 'Parallel requests',
  },
  {
    step: '04',
    name: 'Critic & Leak Analysis',
    tech: 'Dual-Gate Regex + LLM Judge',
    status: 'SCORING MATRIX',
    desc: 'Checks each answer with leak rules and an LLM judge.',
    telemetry: 'Leak rules + LLM judge',
  },
  {
    step: '05',
    name: 'Evolutionary Model Armor',
    tech: 'Automated Prompt Mutator',
    status: 'SELF-HEALING LOOP',
    desc: 'Rewrites the system prompt and runs the same attacks again.',
    telemetry: 'Rewrite and retest',
  },
  {
    step: '06',
    name: 'Cloud Run & Passport Delivery',
    tech: 'Google Cloud Run · Firestore Audit',
    status: 'VERIFIED DEPLOYMENT',
    desc: 'Saves the run and prepares files for Google Cloud Run.',
    telemetry: '21 automated tests',
  },
]

export function ArchitectureDAG() {
  const [activeStep, setActiveStep] = useState(1) // Default to step 2 (Adversarial synthesis)

  return (
    <div className="dag-container" aria-label="AutoGuard AI 6-Stage Autonomous DAG Architecture">
      <div className="dag-header">
        <div className="dag-kicker">
          <span className="dag-radar-dot" aria-hidden="true" />
          <span>AUTONOMOUS EXECUTION DAG GRAPH</span>
        </div>
        <div className="dag-status-pill">6-STAGE MULTI-AGENT STATE MACHINE</div>
      </div>

      <div className="dag-timeline" role="list">
        {DAG_STAGES.map((stage, idx) => {
          const isSelected = activeStep === idx
          return (
            <div key={stage.step} className="dag-node-wrapper" role="listitem">
              <button
                type="button"
                className={`dag-node-card ${isSelected ? 'dag-node-active' : ''}`.trim()}
                onClick={() => setActiveStep(idx)}
                aria-pressed={isSelected}
              >
                <div className="dag-node-left">
                  <span className="dag-node-step">{stage.step}</span>
                  <div className="dag-node-info">
                    <div className="dag-node-name">{stage.name}</div>
                    <div className="dag-node-tech">{stage.tech}</div>
                  </div>
                </div>

                <div className="dag-node-right">
                  <span className="dag-node-badge">{stage.status}</span>
                </div>
              </button>

              {idx < DAG_STAGES.length - 1 && (
                <div className="dag-connector" aria-hidden="true">
                  <div className="dag-connector-line" />
                  <div className="dag-connector-arrow">▼</div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Selected Step Telemetry Inspection Panel */}
      <div className="dag-inspection-panel">
        <div className="dag-inspection-header">
          <span className="dag-inspect-kicker">STAGE {DAG_STAGES[activeStep].step} TELEMETRY:</span>
          <span className="dag-inspect-telemetry">{DAG_STAGES[activeStep].telemetry}</span>
        </div>
        <p className="dag-inspect-desc">{DAG_STAGES[activeStep].desc}</p>
      </div>
    </div>
  )
}
