export type ProjectMetric = {
  label: string
  value: string | number
  suffix?: string
}

export type Project = {
  id: string
  title: string
  repo: string
  repoUrl?: string
  noRepo?: boolean
  liveDemo?: string
  description: string
  details: string
  badge: string
  tech: string[]
  metrics?: ProjectMetric[]
  category: string
  filter: string
  flagship?: boolean
  image?: string
  imageCaption?: string
  problemStatement?: string
  approachStatement?: string
  resultStatement?: string
  features: string[]
  architecture?: string
}

export const filters = [
  'All',
  'Autonomous AI Agents',
  'Production ML & Data',
  'Hackathon Builds',
]

export const projects: Project[] = [
  {
    id: 'autoguard-ai',
    title: 'AutoGuard AI: Autonomous AI Red-Teaming & Prompt Hardening Agent',
    repo: 'Auto_Guard_AI_Agent',
    repoUrl: 'https://github.com/Bashar-ml-en/Auto_Guard_AI_Agent',
    liveDemo: 'https://autoguard-ai-agent.vercel.app',
    badge: 'GOOGLE AGENTIC HACKATHON BUILD',
    category: 'Autonomous AI Agents & SecOps',
    filter: 'Autonomous AI Agents',
    flagship: true,
    description:
      'Autonomous SecOps Taskmaster agent engineered for the Google All Things Agentic Hackathon. Features a 6-stage DAG state machine that red-teams LLMs, executes parallel sandboxed probing with Gemini 3.7 Flash, and self-heals system prompts via evolutionary Model Armor.',
    details:
      'Engineered an enterprise DevSecOps toolchain combining a reactive web console, standalone developer CLI, and native GitHub Action. Automatically synthesizes 50+ adversarial attack vectors mapped directly to OWASP LLM Top 10 standards, lifting safety resilience from 28.4% to 98.6% (Grade A+) with 100% automated test coverage (21/21 tests passing).',
    problemStatement:
      'Deploying LLMs in production exposes systems to prompt injection, delimiter escapes, and PII leaks. Manual red-teaming takes weeks and creates security regressions.',
    approachStatement:
      'Automated 6-stage DAG state machine running non-blocking async probe batches with Gemini 3.7 Flash, dual-gate LLM judge scoring, and evolutionary prompt mutation.',
    resultStatement:
      'Lifts resilience from 28.4% to 98.6% (Grade A+), eliminates human bottlenecks with <30s execution speed, and packages hardened microservices for Google Cloud Run.',
    tech: [
      'Python',
      'Google Gemini 3.7 Flash',
      'Google GenAI SDK',
      'FastAPI',
      'Google Cloud Run',
      'Google Cloud Firestore',
      'Tailwind CSS',
      'GitHub Actions',
      'Pytest',
      'OWASP LLM Top 10'
    ],
    metrics: [
      { label: 'Safety Resilience', value: '28.4% → 98.6%' },
      { label: 'Vulnerability Delta', value: '+70.2%' },
      { label: 'Automated Tests', value: '21/21 (100%)' },
      { label: 'Execution Speed', value: '<30s' }
    ],
    features: [
      '⚡ Autonomous 6-Stage DAG Execution Graph with Google laser sweep streaming',
      '💥 Live Red-Team vs Model Armor Combat Duel Arena with measured confidence',
      '📜 Real Git-Style Prompt Diff Viewer tracking redlined deletions (-3) and additions (+12)',
      '🤖 Native CI/CD GitHub Action (action.yml) & CLI (python -m backend.app.cli audit)',
      '🏷️ OWASP LLM Top 10 automated threat vector synthesis and clearance passport'
    ],
    architecture:
      'Client Console / CLI / GitHub Action ──> FastAPI DAG Engine ──> Gemini 3.7 Flash Red-Team ──> Evolutionary Prompt Optimizer ──> Google Cloud Run & Firestore'
  },
  {
    id: 'smartflow-one',
    title: 'SmartFlow One: AI-Powered Financial Document Intelligence',
    repo: 'ai-powered-financial-report-analysis',
    repoUrl: 'https://github.com/vaiyud/ai-powered-financial-report-analysis',
    liveDemo: 'https://ai-powered-financial-report-analysi.vercel.app',
    badge: 'EXPERIAN HACKATHON BUILD',
    category: 'Enterprise AI & Privacy Ops',
    filter: 'Hackathon Builds',
    image: '/hackathons/smartflow-experian-devleague.jpg',
    imageCaption: 'DevLeague 2026 Hackathon Team — Experian AI Financial Document Intelligence (TalentLabs)',
    description:
      'Enterprise financial document intelligence platform engineered for the Experian Digital Transformation Hackathon. Scrubs PII for 100% PDPA compliance before indexing and synthesizing CFO-level executive insights.',
    details:
      'Ingests multi-format financial reports (PDF, XLSX, CSV), detects and scrubs NRICs and payment details client-side, creates dense semantic embeddings with FAISS vector indices, and synthesizes risk matrices with Gemini 2.5 Flash and Web Speech audio narration.',
    tech: [
      'Next.js',
      'React',
      'Google Gemini 2.5 Flash',
      'FAISS Vector Index',
      'Supabase Auth',
      'Recharts',
      'Tailwind CSS',
      'Web Speech API'
    ],
    metrics: [
      { label: 'PII Protection', value: '100% PDPA' },
      { label: 'Analysis Turnaround', value: '<15s' },
      { label: 'Doc Formats', value: 'PDF / XLSX / CSV' },
      { label: 'Audio Briefing', value: '~30s Voice' }
    ],
    features: [
      '🛡️ Zero-PII Leakage Engine with partial masking preserving audit provenance',
      '📈 Deterministic Financial Metrics (Revenue, Opex, Net Profit, Cash Flow)',
      '📑 Page-level citation linking for audit compliance and source grounding',
      '🎙️ Instant Web Speech API audio executive briefing narrated in ~30 seconds'
    ],
    architecture:
      'Document Drag & Drop ──> Regex PII Masking (PDPA) ──> FAISS Vector Index ──> Gemini 2.5 Flash ──> Risk Severity Matrix ──> Voice Briefing'
  },
  {
    id: 'raintoday-ml',
    title: 'Malaysian Hourly Rain Prediction System',
    repo: 'RainToday-Prediction',
    repoUrl: 'https://github.com/Bashar-ml-en/RainToday-Prediction',
    liveDemo: 'https://rain-today-prediction.vercel.app',
    badge: 'PRODUCTION ML PIPELINE',
    category: 'Full-Stack Machine Learning',
    filter: 'Production ML & Data',
    description:
      'Production-grade hourly rainfall forecasting system for 7 Malaysian cities powered by a leakage-safe Scikit-Learn ColumnTransformer pipeline, Random Forest model, FastAPI backend, and React + Vite dashboard.',
    details:
      'Demonstrates an end-to-end production ML lifecycle: automated Open-Meteo climate data ingestion, Pandera boundary quality gates, leakage-safe feature engineering, cross-validated model evaluation (83.15% accuracy, 77.23% F1-score, 88.33% ROC-AUC), and 60-minute SQLite caching.',
    tech: [
      'Python',
      'Scikit-Learn',
      'FastAPI',
      'React',
      'Vite',
      'SQLite',
      'Pandera',
      'MLflow',
      'Open-Meteo API'
    ],
    metrics: [
      { label: 'Accuracy', value: '83.15%' },
      { label: 'ROC-AUC Score', value: '88.33%' },
      { label: 'F1-Score', value: '77.23%' },
      { label: 'Cities Monitored', value: '7 Malaysian Hubs' }
    ],
    features: [
      '⚡ Real-Time Hourly Rainfall Probability for 7 Malaysian Cities',
      '🛠️ Modular FastAPI REST Backend Service with Uvicorn worker pool',
      '🔒 Pandera Quality Control Layer enforcing strict boundary values',
      '💾 60-Minute SQLite Prediction Caching preventing external API rate limits',
      '🎨 React + Vite Glassmorphic Dashboard with SVG Probability Timelines'
    ],
    architecture:
      'Client Dashboard (React/Vite) ──> FastAPI Service ──> Pandera Quality Gate ──> Random Forest ML Model ──> SQLite Cache'
  },
  {
    id: 'rakyatos',
    title: 'RakyatOS: Grounded Civic & Anti-Scam Intelligence OS',
    repo: 'rakyatos',
    repoUrl: 'https://github.com/rekthackathon/rakyatos',
    liveDemo: 'https://rakyatos.vercel.app',
    badge: 'MICROSOFT REKTHACKATHON BUILD',
    category: 'Civic AI Infrastructure & Fraud Defense',
    filter: 'Hackathon Builds',
    image: '/hackathons/rakyatos-microsoft-rekthackathon.png',
    imageCaption: 'RektHackathon 2026 Team at Microsoft — RakyatOS Grounded Civic AI & Anti-Scam Platform (Claw Collective)',
    description:
      'Grounded bilingual civic intelligence layer helping citizens safely navigate Malaysian government services while proactively screening SMS and impersonation scams against official fraud registries.',
    details:
      'Engineered for RektHackathon 2026 at Microsoft. Integrates ScamShield pre-screening cross-referencing PDRM Semak Mule and NSRC 997, backed by strict anti-hallucination hard gates requiring verified citations.',
    tech: [
      'Python',
      'FastAPI',
      'Qwen LLM',
      'Vector Store',
      'React',
      'Tailwind CSS',
      'PDRM Semak Mule API'
    ],
    metrics: [
      { label: 'Scam Interception', value: 'Pre-Attack' },
      { label: 'Source Grounding', value: '100% Official' },
      { label: 'Hallucinations', value: '0% (Hard Gate)' },
      { label: 'Languages', value: 'Bilingual (BM/EN)' }
    ],
    features: [
      '🛡️ Proactive ScamShield Screening cross-checking PDRM Semak Mule & NSRC 997',
      '📚 Anti-Hallucination Hard Rules enforcing 100% verified official citation links',
      '🇲🇾 Native Bilingual Processing in Bahasa Melayu and English',
      '⏱️ 90-Day Recency Tagging ensuring government policies remain current'
    ],
    architecture:
      'User Situation (BM/EN) ──> ScamShield Threat Filter ──> Official Sources Registry ──> Anti-Hallucination Gate ──> Grounded Action Plan'
  },
  {
    id: 'ksis-teaps',
    title: 'KSIS-TEAPS: Teacher Evaluation & Performance System',
    repo: 'KSIS-TEAPS',
    badge: 'FINAL YEAR PROJECT · 2026',
    category: 'Enterprise Data Platform & NLP',
    filter: 'Production ML & Data',
    description:
      'Final year project (2026): a full-stack teacher evaluation and performance system with a Django backend and React frontend, plus a DistilBERT model that analyses evaluation feedback for performance insights.',
    details:
      'Engineered an enterprise data architecture featuring a weighted KPI scoring engine with immutable audit logging, a formal dispute-recalibration state machine, event-driven WebSocket broadcasting, geofenced attendance tracking, and deterministic RBAC with OAuth authentication.',
    tech: [
      'Python',
      'DistilBERT (Transformers)',
      'Django',
      'WebSocket Architecture',
      'OAuth & RBAC',
      'React',
      'PostgreSQL',
      'Docker'
    ],
    metrics: [
      { label: 'Build Duration', value: '6 Months' },
      { label: 'NLP Engine', value: 'DistilBERT Transformer' },
      { label: 'Audit Logging', value: '100% Immutable' },
      { label: 'Architecture', value: 'Event-Driven WebSocket' }
    ],
    features: [
      '🧠 DistilBERT Transformer Microservice for real-time sentiment & keyword extraction',
      '⚖️ Weighted KPI Scoring Engine with dispute-recalibration state machine',
      '📡 Event-Driven WebSocket Architecture with geofenced attendance streams',
      '🔒 Deterministic RBAC with OAuth authentication enforcing data access governance'
    ],
    architecture:
      'Unstructured Feedback ──> DistilBERT Transformer ──> KPI Scoring Engine ──> WebSocket Broadcaster ──> Audit Ledger'
  },
  {
    id: 'predictive-maintenance',
    title: 'Predictive Maintenance & Automated Anomaly Detection',
    repo: 'Predictive-Maintenance-ML',
    noRepo: true,
    badge: 'ML PIPELINE BUILD',
    category: 'Industrial IoT & Anomaly Detection',
    filter: 'Production ML & Data',
    description:
      'End-to-end ML data pipeline for system performance monitoring, replacing reactive manual inspection with automated, always-on anomaly detection at 83% precision.',
    details:
      'Built statistical validation workflows, automated error analysis reporting, and model monitoring dashboards for continuous performance tracking and engineering maintenance handoff.',
    tech: [
      'Python',
      'Scikit-Learn',
      'Pandas',
      'NumPy',
      'Statistical Modeling',
      'Matplotlib'
    ],
    metrics: [
      { label: 'Anomaly Precision', value: '83%' },
      { label: 'Monitoring Mode', value: 'Always-On' },
      { label: 'Inspection Cycle', value: 'Automated' }
    ],
    features: [
      '🔍 Statistical Anomaly Detection across industrial telemetry streams',
      '📊 Automated Error Classification & Performance Degradation Alerts',
      '🛠️ Leakage-Safe Cross-Validation & Outlier Detection'
    ],
    architecture:
      'Telemetry Data Stream ──> Statistical Profiler ──> Anomaly Classifier ──> Maintenance Alert System'
  }
]
