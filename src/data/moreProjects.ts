// Smaller projects carried over from the original portfolio (Sep 2026),
// shown as a compact list under the main project cards.
export type MoreProject = { title: string; repo?: string; description: string; tech: string[] }

export const moreProjects: MoreProject[] = [
  {
    title: 'VaultPay: B2B Procurement Agent with TEE Guardrails',
    description: 'An agent that never touches payment secrets: an isolated Intel SGX enclave executes each payment with $1,000 per-call caps and vendor allowlists, and a SHA-256 chained ledger records every transaction.',
    tech: ['TypeScript', 'Intel SGX TEE', 'Verifiable Credentials'],
  },
  {
    title: 'Iris-Diabetes AI Diagnostic System',
    repo: 'Iris-Diabetes-AI-system-',
    description: 'Two-stage medical AI pipeline: classification for diabetes presence, then regression for the exact blood sugar level.',
    tech: ['Python', 'Scikit-Learn', 'Pandas'],
  },
  {
    title: 'Amazon Sentiment Analysis',
    repo: 'Amazon-Sentiment-Analysis-',
    description: 'NLP pipeline using TF-IDF and LinearSVC to classify Amazon reviews, with text cleaning and class balancing.',
    tech: ['Python', 'TF-IDF', 'LinearSVC'],
  },
  {
    title: 'Credit Scoring Classification Model',
    repo: 'CodeAlpha_Credit_Scoring.Classification-model',
    description: 'Credit-risk classifier comparing Logistic Regression, Decision Tree and Random Forest.',
    tech: ['Python', 'Scikit-Learn'],
  },
  {
    title: 'Sales Trend Forecasting Analysis',
    repo: 'Salse_Trend_Forcasting_Analysis-',
    description: 'EDA and ARIMA time-series forecasting on retail sales to find seasonal patterns and project revenue.',
    tech: ['Python', 'ARIMA', 'Pandas'],
  },
  {
    title: 'Event Management System',
    repo: 'event-management-system',
    description: 'Full-stack application for organizing, scheduling and managing events.',
    tech: ['Django', 'Tailwind CSS', 'SQL'],
  },
  {
    title: 'Titanic Survival Prediction',
    repo: 'Taitanic-Survival-Prediction-',
    description: 'Survival prediction with Random Forest and Logistic Regression, tuned via Grid Search cross-validation.',
    tech: ['Python', 'Scikit-Learn', 'Grid Search'],
  },
]
