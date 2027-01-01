export type NavItem = {
  label: string
  href: string
}

export type EducationRecord = {
  degree: string
  institution: string
  location: string
  period: string
  cgpa: string
  honors: string
  coursework: string[]
}

export type EnterpriseExperienceRecord = {
  role: string
  company: string
  location: string
  period: string
  summary: string
  bullets: string[]
}

export type LeadershipRecord = {
  role: string
  organization: string
  location: string
  period: string
  bullets: string[]
}

export type Profile = {
  name: string
  title: string
  location: string
  email: string
  phone: string
  github: string
  linkedin: string
  resumePath: string
  bio: string
  hero: {
    statusBadge: string
    eyebrow: string
    headline: string
    headlineAccent: string
    subtitle: string
    intro: string
    typingPhrases: string[]
    primaryCta: string
    secondaryCta: string
    resumeCta: string
    verifiedBadge: string
  }
  nav: NavItem[]
  proofStats: Array<{ value: string; label: string; numeric?: number; suffix?: string; detail?: string }>
  tickerItems: Array<{ icon: string; label: string; highlight: string }>
  capabilities: Array<{ title: string; text: string; icon: string }>
  education: EducationRecord
  experience: EnterpriseExperienceRecord
  contractRoles: Array<{ role: string; company: string; location: string; period: string; bullets: string[] }>
  leadership: LeadershipRecord
  sections: {
    hackathons: { label: string; title: string; text: string }
    about: { label: string; title: string }
    systems: { label: string; title: string }
    stack: { label: string; title: string; text: string }
    projects: { label: string; title: string; text: string }
    publications: { title: string; text: string }
    certificates: { label: string; title: string; text: string }
    contact: { label: string; title: string; text: string }
  }
  ui: {
    brandInitial: string
    brandFull: string
    consoleKicker: string
    consoleTitle: string
    consoleRows: Array<{ term: string; detail: string }>
    viewCodeLabel: string
    liveDemoLabel: string
    expandLabel: string
    collapseLabel: string
    footer: string
    githubStatsAlt: string
  }
}

export const profile: Profile = {
  name: 'Bashar Ibrahem',
  title: 'AI & Machine Learning Engineer | Full-Stack Developer',
  location: 'Kuala Lumpur, Malaysia',
  email: 'abulithbisha@gmail.com',
  phone: '+60 17-959-8610',
  github: 'https://github.com/Bashar-ml-en',
  linkedin: 'https://www.linkedin.com/in/bashar-ibrahem-24a8b8296',
  resumePath: '/Bashar_Ibrahem_MLEngineer.pdf',
  bio: 'Machine Learning Engineer with end-to-end production experience building ML systems, automated data pipelines, and AI-powered applications. Computer Science (Data Science) graduate from Albukhary International University with Dean’s List recognition (CGPA 3.48/4.00). Proven ability to design leakage-safe Scikit-Learn pipelines, integrate NLP services, and build autonomous multi-agent taskmasters.',
  hero: {
    statusBadge: 'Available · Full-time ML/AI roles · Malaysia & remote',
    eyebrow: 'Autonomous AI & Machine Learning Engineer',
    headline: 'I build AI agents & ML systems you can',
    headlineAccent: 'trust in production.',
    subtitle: 'Hi, I’m Bashar — Autonomous AI & Machine Learning Engineer.',
    intro:
      'Computer Science (Data Science) graduate from Albukhary International University. I architect autonomous multi-agent taskmasters, leakage-safe Scikit-Learn pipelines, and enterprise data architectures with verified reproducible metrics.',
    typingPhrases: [
      'I build Autonomous Multi-Agent DAGs',
      'I architect Leakage-Safe ML Pipelines',
      'I build Google Cloud Run Microservices',
      'I ship End-to-End Production ML Systems'
    ],
    primaryCta: 'See my hackathon builds',
    secondaryCta: 'GitHub Profile',
    resumeCta: 'Download Resume / CV',
    verifiedBadge: 'Verified Production Architectures',
  },
  nav: [
    { label: 'Hackathons', href: '#hackathons' },
    { label: 'Projects', href: '#projects' },
    { label: 'Publications', href: '#publications' },
    { label: 'Capabilities', href: '#capabilities' },
    { label: 'Certifications', href: '#certificates' },
    { label: 'Experience', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
  proofStats: [
    {
      value: '21',
      label: 'Automated tests in AutoGuard AI',
      detail: 'AutoGuard AI test suite',
    },
    {
      value: '83.15%',
      label: 'Production ML Accuracy',
      detail: 'RainToday hourly rain model',
    },
    {
      value: '3.48 / 4.00',
      label: 'Academic CGPA · Dean’s List',
      detail: 'Albukhary International University (Data Science)',
    },
  ],
  tickerItems: [
    {
      icon: '🏢',
      label: 'Software Development & Data Engineer Intern',
      highlight: 'Tradewinds M Berhad (Kuala Lumpur, Malaysia)',
    },
    {
      icon: '🎓',
      label: 'B.Sc. Computer Science (Data Science)',
      highlight: 'Albukhary International University · CGPA 3.48 (Dean’s List)',
    },
    {
      icon: '🚀',
      label: 'Autonomous Agentic Systems',
      highlight: 'Google All Things Agentic Hackathon Build (AutoGuard AI)',
    },
    {
      icon: '👥',
      label: 'Student Community Leadership',
      highlight: 'President, Sudanese Student Community (500+ Members)',
    },
    {
      icon: '⚡',
      label: 'Enterprise Hackathon Builds',
      highlight: 'DevLeague 2026 (SmartFlow One) & Claw Collective hackathon at Microsoft (RakyatOS)',
    },
  ],
  capabilities: [
    {
      title: 'Autonomous Agentic Layer',
      text: 'Multi-agent DAG state machines, Gemini 3.7 Flash reasoning, parallel sandboxed probing, and evolutionary prompt self-healing.',
      icon: '🤖',
    },
    {
      title: 'Modeling & ML Layer',
      text: 'Predictive modeling, classification, time-series forecasting, NLP pipelines, and metric-driven evaluation.',
      icon: '🧠',
    },
    {
      title: 'Serving & Cloud Layer',
      text: 'Google Cloud Run, FastAPI REST services, Docker microservices, Firestore persistence, and automated CI/CD GitHub Actions.',
      icon: '⚡',
    },
    {
      title: 'Experience Layer',
      text: 'React + Vite dashboards, glassmorphic interfaces, live SSE telemetry streams, and recruiter-friendly project proof.',
      icon: '🎨',
    },
  ],
  education: {
    degree: 'Bachelor of Computer Science (Data Science)',
    institution: 'Albukhary International University (AIU)',
    location: 'Alor Setar, Kedah, Malaysia',
    period: 'Nov 2026',
    cgpa: '3.48 / 4.00',
    honors: 'Dean’s List; full scholarship for outstanding academic performance',
    coursework: [
      'Machine Learning',
      'Deep Neural Networks',
      'Distributed Systems',
      'Algorithms & Data Structures',
      'Relational Database Systems'
    ],
  },
  experience: {
    role: 'Software Development & Data Engineer Intern',
    company: 'Tradewinds M Berhad',
    location: 'Kuala Lumpur, Malaysia (Malaysia’s largest integrated agribusiness group)',
    period: 'Apr 2026 – Oct 2026',
    summary:
      'Built a full-stack talent management system and Azure ETL pipelines for a legacy data migration, and ran penetration tests across internal systems.',
    bullets: [
      'Designed and built a full-stack Talent Management System (React + TypeScript frontend, Django backend) to manage internal talent data.',
      'Built Azure ETL pipelines for a legacy data migration, moving and reconciling historical data into a modern platform with a teammate.',
      'Performed penetration testing and vulnerability assessments, supporting security and control improvements.',
      'Worked embedded with business and IT stakeholders under a senior mentor, delivering across three parallel work streams.',
    ],
  },
  // newest first
  contractRoles: [
    {
      role: 'Software & AI Reviewer',
      company: 'Mercor',
      location: 'Remote · contract',
      period: 'Nov 2026 – Dec 2026',
      bullets: ['Reviewed the quality of software and AI tasks made by other contributors.'],
    },
    {
      role: 'Writer (Generalist), AI Training',
      company: 'Mercor',
      location: 'Remote · contract',
      period: 'Oct 2026 – Nov 2026',
      bullets: [
        'Designed and wrote machine learning tasks used to train and evaluate AI models.',
        'Recorded video walkthroughs of my problem-solving, step by step; every deliverable went through a multi-stage quality review.',
      ],
    },
  ],
  leadership: {
    role: 'President, Sudanese Student Community (500+ Members)',
    organization: 'Sudanese Student Community',
    location: 'Kuala Lumpur, Malaysia',
    period: 'Nov 2024 – Nov 2025',
    bullets: [
      'Led cross-functional technical coordination with university IT teams on data and systems initiatives.',
      'Managed structured reporting, knowledge transfer sessions, and operational data-driven planning across a large multicultural organization.',
    ],
  },
  sections: {
    hackathons: {
      label: 'PRODUCTION HACKATHON BUILDS & INNOVATIONS',
      title: 'Built under the clock: Google, DevLeague and Claw Collective hackathons',
      text: 'I built projects for four AI hackathons: Google All Things Agentic, DevLeague by TalentLabs, Claw Collective at Microsoft and AI Tinkerers KL. Three of the builds are below, two with event photos.',
    },
    about: {
      label: 'About The Engineer',
      title: 'Bridging frontier autonomous AI models with verified enterprise production systems.',
    },
    systems: {
      label: 'System Strengths',
      title: 'Scalable architecture for autonomous AI agents, MLOps, and full-stack delivery.',
    },
    stack: {
      label: 'System Stack',
      title: 'Core Technical Capabilities Across 5 Production Competencies',
      text: 'Engineered across modern AI workflows: from multi-agent DAG orchestration and model reasoning to API delivery, cloud containers, and glassmorphic dashboards.',
    },
    projects: {
      label: 'REAL-WORLD DEPLOYED · PRODUCTION-READY AGENTS',
      title: 'More engineering projects',
      text: 'Production ML pipelines, my final year project and earlier builds, beyond the hackathons above.',
    },
    publications: {
      title: 'Publications',
      text: 'Independent research, with the report, code and results open on Zenodo.',
    },
    certificates: {
      label: 'VERIFIED CREDENTIALS · CONTINUOUS LEARNING',
      title: 'Audited Certifications & Credentials',
      text: 'Verified professional certifications covering Machine Learning, Deep Learning & Keras, MLOps Model Tracking, Data Engineering, and SQL Databases.',
    },
    contact: {
      label: 'Direct Recruiter Reach',
      title: 'Open to full-time ML & AI Engineer roles, remote or on-site.',
      text: 'Let’s build reliable, production-ready AI agent systems together. Based in Kuala Lumpur, Malaysia · Open to remote or on-site roles, Malaysia or global relocation.',
    },
  },
  ui: {
    brandInitial: 'BI',
    brandFull: 'BASHAR IBRAHEM // AI ENG',
    consoleKicker: '> system.telemetry()',
    consoleTitle: 'Engineer Live Signal',
    consoleRows: [
      { term: 'FOCUS', detail: 'Autonomous AI Agents & Production ML' },
      { term: 'EDUCATION', detail: 'Albukhary Int University (CGPA 3.48 / Dean’s List)' },
      { term: 'ENTERPRISE', detail: 'Tradewinds M Berhad (Software Development & Data Engineer Intern)' },
      { term: 'LOCATION', detail: 'Kuala Lumpur, Malaysia (Open to Global Roles)' },
      { term: 'STATUS', detail: '● Available for Full-Time Roles' },
    ],
    viewCodeLabel: 'View Code',
    liveDemoLabel: 'Live Demo',
    expandLabel: 'Expand details ↓',
    collapseLabel: 'Collapse details ↑',
    footer: '© 2026 Bashar Ibrahem',
    githubStatsAlt: 'GitHub stats for Bashar-ml-en',
  },
}

export const githubStatsUrl =
  'https://github-readme-stats.vercel.app/api?username=Bashar-ml-en&show_icons=true&theme=tokyonight'
