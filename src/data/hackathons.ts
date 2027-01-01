export type OperatingStep = {
  step: string
  title: string
  desc: string
  icon: string
}

export type HackathonProject = {
  id: string
  title: string
  hackathon: string
  track: string
  badgeColor: string
  repoUrl: string
  liveDemo?: string
  image?: string
  imageCaption?: string
  tagline: string
  problem: string
  solution: string
  operatingWorkflow: OperatingStep[]
  architectureDAG: string
  keyCapabilities: string[]
  techStack: string[]
  metrics: Array<{ label: string; value: string }>
}

export const hackathons: HackathonProject[] = [
  {
    id: 'autoguard-ai',
    title: 'AutoGuard AI: Autonomous AI Red-Teaming & Prompt Hardening',
    hackathon: 'Google All Things Agentic Hackathon',
    track: 'The Taskmaster Track',
    badgeColor: 'linear-gradient(135deg, #FF8A3D, #FFB27A)',
    repoUrl: 'https://github.com/Bashar-ml-en/Auto_Guard_AI_Agent',
    liveDemo: 'https://autoguard-ai-agent.vercel.app',
    tagline: 'Agent workflow that attacks a system prompt, scores the answers and suggests a safer version.',
    problem: 'Deploying LLMs in production exposes systems to jailbreaks, delimiter escapes, and PII leaks.',
    solution: 'A 6-stage workflow sends a set of attacks to the target prompt with Gemini 3.7 Flash, checks the answers with leak rules and an LLM judge, then rewrites the prompt and tests it again.',
    operatingWorkflow: [
      {
        step: '01',
        title: 'Threat Boundary Ingestion',
        desc: 'Parses target system prompts, business constraints, and confidential variables into an isolated security boundary.',
        icon: '📥'
      },
      {
        step: '02',
        title: 'Adversarial Vector Synthesis',
        desc: 'Combines a fixed set of attacks with extra ones that Gemini writes for the target app.',
        icon: '⚔️'
      },
      {
        step: '03',
        title: 'Parallel Sandboxed Probing',
        desc: 'Dispatches non-blocking async probe batches against the target model in isolated evaluation runtimes.',
        icon: '⚡'
      },
      {
        step: '04',
        title: 'Critic & Leak Analysis',
        desc: 'Checks each answer with leak rules and an LLM judge.',
        icon: '🔍'
      },
      {
        step: '05',
        title: 'Evolutionary Model Armor',
        desc: 'Rewrites the system prompt and runs the same attacks again.',
        icon: '🛡️'
      },
      {
        step: '06',
        title: 'Cloud Run & Passport Delivery',
        desc: 'Saves the run and prepares files for Google Cloud Run.',
        icon: '☁️'
      }
    ],
    architectureDAG: 'Client Console / CLI / GitHub Action ──> FastAPI DAG Engine ──> Gemini 3.7 Flash Red-Team ──> Model Armor Evolutionary Optimizer ──> Google Cloud Run & Firestore',
    keyCapabilities: [
      '⚡ 6-stage workflow with live progress events',
      '🖥️ Web demo that plays sample data',
      '🤖 GitHub Action and command-line tool',
      '🏷️ Attack categories based on the OWASP LLM Top 10'
    ],
    techStack: ['Google Gemini 3.7 Flash', 'Google GenAI SDK', 'FastAPI', 'Google Cloud Run', 'Firestore', 'Tailwind CSS', 'Pytest', 'GitHub Actions'],
    metrics: [
      { label: 'Automated Tests', value: '21' },
      { label: 'Workflow', value: '6 stages' },
      { label: 'Interfaces', value: 'Web, CLI, GitHub Action' }
    ]
  },
  {
    id: 'smartflow-one',
    title: 'SmartFlow One: Financial Report Analysis Prototype',
    hackathon: 'DevLeague 2026 by TalentLabs',
    track: 'Tech+Digital Skills Challenge Series',
    badgeColor: 'linear-gradient(135deg, #FF8A3D, #3B82F6 60%, #6366F1)',
    repoUrl: 'https://github.com/vaiyud/ai-powered-financial-report-analysis',
    liveDemo: 'https://ai-powered-financial-report-analysi.vercel.app',
    image: '/hackathons/smartflow-experian-devleague.jpg',
    imageCaption: 'DevLeague 2026 hackathon team (TalentLabs), SmartFlow One',
    tagline: 'Hackathon prototype with sample data, plus a Python pipeline that extracts, masks some personal data and searches PDF and Excel reports.',
    problem: 'Finance teams spend hours finding figures and risks in long reports, and those reports can contain personal data.',
    solution: 'We built a web interface that shows sample figures, and a separate Python pipeline for PDF and Excel reports. The two parts are not connected yet.',
    operatingWorkflow: [
      {
        step: '01',
        title: 'Report Extraction',
        desc: 'Reads text and tables from PDF and Excel files.',
        icon: '📄'
      },
      {
        step: '02',
        title: 'Personal Data Masking',
        desc: 'Pattern rules mask some personal data: Malaysian NRIC, phone, email and account numbers.',
        icon: '🔒'
      },
      {
        step: '03',
        title: 'Chunking and Search',
        desc: 'Splits the text into parts and searches them with TF-IDF.',
        icon: '🔍'
      },
      {
        step: '04',
        title: 'Figure Extraction',
        desc: 'Collects key figures from the text. This step still makes errors and needs a manual check.',
        icon: '📊'
      },
      {
        step: '05',
        title: 'Dashboard Prototype',
        desc: 'Shows sample figures, charts and risks in a React interface.',
        icon: '🖥️'
      },
      {
        step: '06',
        title: 'Audio Briefing',
        desc: 'Reads a fixed sample summary aloud with the browser’s Web Speech API.',
        icon: '🎙️'
      }
    ],
    architectureDAG: 'PDF / Excel ──> Text Extraction ──> Personal Data Masking ──> TF-IDF Search. Separate: React Dashboard with Sample Data',
    keyCapabilities: [
      '📄 PDF and Excel text extraction in Python',
      '🔒 Pattern rules that mask some personal data',
      '🔍 TF-IDF search over report text',
      '🎙️ What-if simulator and audio briefing with sample data'
    ],
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Recharts', 'Supabase Auth', 'Web Speech API', 'Python', 'scikit-learn'],
    metrics: [
      { label: 'Status', value: 'Prototype' },
      { label: 'Data', value: 'Sample data' },
      { label: 'Report Formats', value: 'PDF / Excel' },
      { label: 'Search', value: 'TF-IDF' }
    ]
  },
  {
    id: 'rakyatos',
    title: 'RakyatOS: Grounded Civic & Anti-Scam Intelligence OS',
    hackathon: 'Claw Collective hackathon at Microsoft',
    track: 'AI Civic Infrastructure & Fraud Defense',
    badgeColor: 'linear-gradient(135deg, #10B981, #FF8A3D 50%, #3B82F6)',
    repoUrl: 'https://github.com/rekthackathon/rakyatos',
    liveDemo: 'https://rakyatos.vercel.app',
    image: '/hackathons/rakyatos-microsoft-rekthackathon.png',
    imageCaption: 'Claw Collective hackathon team at Microsoft, RakyatOS',
    tagline: 'Grounded bilingual intelligence layer helping everyday citizens safely navigate government services while proactively screening impersonation scams.',
    problem: 'Malaysians lost RM2.97B to online scams in 2025 due to fragmented government portals and rampant SMS/message impersonations. Victims usually seek help after being hit.',
    solution: 'Pre-screens messages with ScamShield, anchors every single factual answer to verified official registries (Semak Mule, NSRC 997, MyGOV), and rejects hallucinations before reaching users.',
    operatingWorkflow: [
      {
        step: '01',
        title: 'Bilingual Situation Intake',
        desc: 'Citizens input real-life scenarios (job loss, business permits, suspicious SMS) in Bahasa Melayu or English.',
        icon: '🇲🇾'
      },
      {
        step: '02',
        title: 'ScamShield Threat Screening',
        desc: 'Cross-checks suspicious URLs, phone numbers, and messaging against PDRM Semak Mule and NSRC 997 fraud registries.',
        icon: '🛡️'
      },
      {
        step: '03',
        title: 'Official Source Grounding',
        desc: 'Queries verified registry of official agencies (MyGOV, STR/LHDN, SARA, SSM, SMEinfo) with last-verified timestamps.',
        icon: '🏛️'
      },
      {
        step: '04',
        title: 'Anti-Hallucination Guardrail',
        desc: 'Rejects any generated response containing unverified citations before it can be rendered to the user.',
        icon: '🚫'
      },
      {
        step: '05',
        title: 'Step-by-Step Action Roadmap',
        desc: 'Provides pre-screened eligibility checklists and direct official links to legitimate digital portals.',
        icon: '📋'
      },
      {
        step: '06',
        title: 'Human-in-the-Loop Consent',
        desc: 'Enforces explicit user confirmation before any external agency redirect or data storage occurs.',
        icon: '✅'
      }
    ],
    architectureDAG: 'User Situation (BM/EN) ──> ScamShield Threat Filter ──> Official Sources Registry (sources.json) ──> Anti-Hallucination Gate ──> Grounded Action Plan',
    keyCapabilities: [
      '🛡️ Proactive ScamShield Screening protecting against RM2.97B impersonation fraud',
      '📚 Anti-Hallucination Hard Rules enforcing 100% verified official citation links',
      '🇲🇾 Native Bilingual Processing in Bahasa Melayu and English',
      '⏱️ 90-Day Recency Tagging ensuring all government policies are current',
      '👤 Zero-Compromise Privacy requiring explicit consent before minimum field storage'
    ],
    techStack: ['Python', 'FastAPI', 'Qwen LLM', 'Vector Store', 'React', 'Tailwind CSS', 'Vercel', 'PDRM Semak Mule API'],
    metrics: [
      { label: 'Scam Interception', value: 'Pre-Attack' },
      { label: 'Source Grounding', value: '100% Official' },
      { label: 'Hallucinations', value: '0% (Hard Gate)' },
      { label: 'Language Support', value: 'Bilingual (BM/EN)' }
    ]
  }
]
