export type SkillItem = {
  name: string
  color: string
  icon?: string
}

export type SkillGroup = {
  category: string
  spec: string
  items: SkillItem[]
}

export const techMetaMap: Record<string, { color: string; icon: string }> = {
  'Python': { color: '#3776AB', icon: '🐍' },
  'Scikit-Learn': { color: '#F7931E', icon: '🤖' },
  'FastAPI': { color: '#009688', icon: '⚡' },
  'React': { color: '#FF8A3D', icon: '⚛️' },
  'TypeScript': { color: '#3178C6', icon: '🔷' },
  'Vite': { color: '#646CFF', icon: '⚡' },
  'SQLite': { color: '#003B57', icon: '💾' },
  'Pandera': { color: '#FF6B6B', icon: '🛡️' },
  'MLflow': { color: '#0194E2', icon: '📊' },
  'Pandas': { color: '#E70488', icon: '🐼' },
  'NumPy': { color: '#4DABCF', icon: '📐' },
  'Jupyter': { color: '#F37626', icon: '🪐' },
  'Tailwind CSS': { color: '#FF8A3D', icon: '🎨' },
  'SQL': { color: '#00758F', icon: '🗄️' },
  'Docker': { color: '#2496ED', icon: '🐳' },
  'GitHub Actions': { color: '#2088FF', icon: '⚙️' },
  'Google Cloud Run': { color: '#4285F4', icon: '☁️' },
  'Google Cloud Firestore': { color: '#FBBC05', icon: '🔥' },
  'Google Gemini 3.7 Flash': { color: '#FF8A3D', icon: '✨' },
  'Google GenAI SDK': { color: '#34A853', icon: '🤖' },
  'Autonomous AI Agents': { color: '#FF8A3D', icon: '⚡' },
  'OWASP LLM Top 10': { color: '#EA4335', icon: '🛡️' },
  'Model Armor': { color: '#10b981', icon: '🔒' },
  'Pytest': { color: '#10b981', icon: '🧪' },
  'TextBlob': { color: '#E0A458', icon: '🧠' },
  'Laravel': { color: '#FF2D20', icon: '🧱' },
  'TensorFlow & Keras': { color: '#FF6F00', icon: '🔥' },
  'Microsoft Azure': { color: '#0089D6', icon: '☁️' },
  'WebSocket Architecture': { color: '#FFB27A', icon: '🔌' },
  'FAISS Vector Index': { color: '#E0A458', icon: '🔍' },
}

export function getTechMeta(techName: string) {
  return techMetaMap[techName] || { color: '#FF8A3D', icon: '⚡' }
}

export const skillGroups: SkillGroup[] = [
  {
    category: 'Agentic AI & LLMs',
    spec: 'AUTONOMOUS MULTI-AGENT DAGS · REASONING · MODEL ARMOR',
    items: [
      { name: 'Google Gemini 3.7 Flash', color: '#FF8A3D', icon: '✨' },
      { name: 'Google GenAI SDK', color: '#34A853', icon: '🤖' },
      { name: 'Multi-Agent DAG State Machines', color: '#FF8A3D', icon: '⚡' },
      { name: 'OWASP LLM Top 10 Red-Teaming', color: '#EA4335', icon: '🛡️' },
      { name: 'Model Armor (Evolutionary Prompt Hardening)', color: '#10b981', icon: '🔒' },
      { name: 'Tool Calling & Function Probing', color: '#FFB27A', icon: '🔧' },
    ],
  },
  {
    category: 'Machine Learning & MLOps',
    spec: 'LEAKAGE-SAFE PIPELINES · STATISTICAL EVALUATION · MODEL TRACKING',
    items: [
      { name: 'Scikit-Learn ColumnTransformer', color: '#F7931E', icon: '🤖' },
      { name: 'Random Forest (83.15% Accuracy)', color: '#10b981', icon: '🌲' },
      { name: 'Supervised Classification & Regression', color: '#38BDF8', icon: '⚖️' },
      { name: 'Pandera Data Validation Quality Gates', color: '#FF6B6B', icon: '🛡️' },
      { name: 'MLflow Model Tracking & Experiment Logging', color: '#0194E2', icon: '📊' },
      { name: 'Automated Anomaly Detection', color: '#E0A458', icon: '📈' },
    ],
  },
  {
    category: 'NLP & Deep Learning',
    spec: 'SENTIMENT ANALYSIS · TEXT CLASSIFICATION · NEURAL NETWORKS',
    items: [
      { name: 'TextBlob Sentiment Analysis (NLP Service)', color: '#E0A458', icon: '🧠' },
      { name: 'TensorFlow & Keras (Neural Networks)', color: '#FF6F00', icon: '🔥' },
      { name: 'TF-IDF Text Search (FAISS optional)', color: '#FF8A3D', icon: '🔍' },
      { name: 'Real-Time Sentiment & Noun-Chunk Extraction', color: '#FFB27A', icon: '💬' },
      { name: 'TF-IDF & LinearSVC', color: '#EC4899', icon: '🔤' },
    ],
  },
  {
    category: 'Data Engineering & Cloud',
    spec: 'ENTERPRISE ETL · CLOUD RUN · AZURE MIGRATION · MICROSERVICES',
    items: [
      { name: 'SQL (100k+ Records, Joins, Normalization)', color: '#00758F', icon: '🗄️' },
      { name: 'Python (Pandas, NumPy)', color: '#3776AB', icon: '🐼' },
      { name: 'Google Cloud Run (Container Microservices)', color: '#4285F4', icon: '☁️' },
      { name: 'Microsoft Azure Data Migration & Pipelines', color: '#0089D6', icon: '☁️' },
      { name: 'FastAPI REST Services & Uvicorn', color: '#009688', icon: '⚡' },
      { name: 'Docker & GitHub Actions CI/CD', color: '#2496ED', icon: '🐳' },
    ],
  },
  {
    category: 'Frontend & Telemetry',
    spec: 'GLASSMORPHIC UIS · WEBSOCKET BROADCASTING · LIVE SIGNAL METRICS',
    items: [
      { name: 'React & Vite', color: '#FF8A3D', icon: '⚛️' },
      { name: 'TypeScript', color: '#3178C6', icon: '🔷' },
      { name: 'Tailwind CSS & Glassmorphism', color: '#FF8A3D', icon: '🎨' },
      { name: 'WebSocket Real-Time Data Streams', color: '#FFB27A', icon: '🔌' },
      { name: 'SVG Telemetry & Interactive Timeline Dashboards', color: '#F43F5E', icon: '📊' },
    ],
  },
]
