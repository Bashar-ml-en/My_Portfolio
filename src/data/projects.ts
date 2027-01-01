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
      'Built as a FastAPI app, a command-line tool and a GitHub Action. It combines a fixed set of attacks with extra ones that Gemini writes for the target app. The project has 21 automated tests.',
    problemStatement:
      'Deploying LLMs in production exposes systems to prompt injection, delimiter escapes, and PII leaks.',
    approachStatement:
      'A 6-stage workflow sends a set of attacks to the target prompt with Gemini 3.7 Flash, checks the answers with leak rules and an LLM judge, then rewrites the prompt and tests it again.',
    resultStatement:
      'A working prototype with 21 automated tests. Its safety scores are not measured results yet, so none are shown here.',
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
      { label: 'Automated Tests', value: '21' },
      { label: 'Workflow', value: '6 stages' },
      { label: 'Interfaces', value: 'Web, CLI, GitHub Action' }
    ],
    features: [
      '⚡ 6-stage workflow with live progress events',
      '🖥️ Web demo that plays sample data',
      '🤖 GitHub Action and command-line tool',
      '🏷️ Attack categories based on the OWASP LLM Top 10'
    ],
    architecture:
      'Client Console / CLI / GitHub Action ──> FastAPI DAG Engine ──> Gemini 3.7 Flash Red-Team ──> Evolutionary Prompt Optimizer ──> Google Cloud Run & Firestore'
  },
  {
    id: 'smartflow-one',
    title: 'SmartFlow One: Financial Report Analysis Prototype',
    repo: 'ai-powered-financial-report-analysis',
    repoUrl: 'https://github.com/vaiyud/ai-powered-financial-report-analysis',
    liveDemo: 'https://ai-powered-financial-report-analysi.vercel.app',
    badge: 'DEVLEAGUE 2026 BUILD',
    category: 'Financial Report Prototype',
    filter: 'Hackathon Builds',
    image: '/hackathons/smartflow-experian-devleague.jpg',
    imageCaption: 'DevLeague 2026 hackathon team (TalentLabs), SmartFlow One',
    description:
      'Hackathon prototype with sample data, plus a Python pipeline that extracts, masks some personal data and searches PDF and Excel reports.',
    details:
      'We built a web interface that shows sample figures, and a separate Python pipeline for PDF and Excel reports. The two parts are not connected yet.',
    tech: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Recharts',
      'Supabase Auth',
      'Web Speech API',
      'Python',
      'scikit-learn'
    ],
    metrics: [
      { label: 'Status', value: 'Prototype' },
      { label: 'Data', value: 'Sample data' },
      { label: 'Report Formats', value: 'PDF / Excel' },
      { label: 'Search', value: 'TF-IDF' }
    ],
    features: [
      '📄 PDF and Excel text extraction in Python',
      '🔒 Pattern rules that mask some personal data',
      '🔍 TF-IDF search over report text',
      '🎙️ What-if simulator and audio briefing with sample data'
    ],
    architecture:
      'PDF / Excel ──> Text Extraction ──> Personal Data Masking ──> TF-IDF Search. Separate: React Dashboard with Sample Data'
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
    badge: 'CLAW COLLECTIVE HACKATHON BUILD',
    category: 'Civic AI Infrastructure & Fraud Defense',
    filter: 'Hackathon Builds',
    image: '/hackathons/rakyatos-microsoft-rekthackathon.png',
    imageCaption: 'Claw Collective hackathon team at Microsoft, RakyatOS',
    description:
      'Grounded bilingual civic intelligence layer helping citizens safely navigate Malaysian government services while proactively screening SMS and impersonation scams against official fraud registries.',
    details:
      'Built for the Claw Collective hackathon at Microsoft. Integrates ScamShield pre-screening cross-referencing PDRM Semak Mule and NSRC 997, backed by strict anti-hallucination hard gates requiring verified citations.',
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
      'Final year project (2026): a full-stack teacher evaluation and performance system with a Laravel backend, a React and TypeScript frontend, and a small Django service that scores the sentiment of written feedback.',
    details:
      'Built weighted KPI scoring with audit logs, an appraisal workflow where teachers can dispute a score and the principal upholds or revises it, attendance and training records, live notifications, and role-based access with Google sign-in.',
    tech: [
      'Laravel',
      'React',
      'TypeScript',
      'PostgreSQL',
      'Python',
      'Django',
      'TextBlob',
      'OAuth & RBAC'
    ],
    metrics: [
      { label: 'Build Duration', value: '6 Months' },
      { label: 'NLP Engine', value: 'TextBlob' },
      { label: 'Access Control', value: 'Role-Based' },
      { label: 'Backend', value: 'Laravel + Django' }
    ],
    features: [
      '🧠 Django text service for feedback sentiment and keyword extraction (TextBlob)',
      '⚖️ Weighted KPI scoring with a dispute and review workflow',
      '📡 Live notifications over WebSockets, plus attendance tracking',
      '🔒 Role-based access with Google sign-in, and audit logs'
    ],
    architecture:
      'React App ──> Laravel API ──> KPI Scoring ──> PostgreSQL, with written feedback sent to the Django Text Service'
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
