# 🚀 Bashar Ibrahem — Autonomous AI & Agentic Systems Portfolio

<div align="center">

[![Portfolio Status](https://img.shields.io/badge/Portfolio-Live%20Production-00E5FF?style=for-the-badge&logo=vercel&logoColor=black)](https://bashar-my-portfolio.vercel.app)
[![Google Hackathon](https://img.shields.io/badge/Google%20Hackathon-All%20Things%20Agentic-4285F4?style=for-the-badge&logo=google&logoColor=white)](https://github.com/Bashar-ml-en/Auto_Guard_AI_Agent)
[![Framework](https://img.shields.io/badge/Framework-React%2019%20%7C%20Vite%208-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://vitejs.dev/)
[![Language](https://img.shields.io/badge/Language-TypeScript%20%7C%20JSX-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![AutoGuard: 21 automated tests](https://img.shields.io/badge/AutoGuard-21%20automated%20tests-00E5A3?style=for-the-badge&logo=pytest&logoColor=black)](https://github.com/Bashar-ml-en/Auto_Guard_AI_Agent)

<p align="center">
  <strong>Production-grade engineering portfolio showcasing autonomous multi-agent taskmasters, LLM red-teaming SecOps toolchains, and verified predictive machine learning systems.</strong>
</p>

[🌐 **Live Portfolio**](https://bashar-my-portfolio.vercel.app) • [🛡️ **AutoGuard AI Flagship**](https://autoguard-ai-agent.vercel.app) • [📦 **GitHub Profile**](https://github.com/Bashar-ml-en) • [📑 **Download Resume**](https://bashar-my-portfolio.vercel.app/Bashar_Ibrahem_MLEngineer.pdf)

</div>

---

## 📌 Executive Positioning

I am an **Autonomous AI & Machine Learning Engineer** specializing in frontier LLM agent orchestration, automated red-teaming security toolchains, evolutionary prompt hardening, and production-grade full-stack ML architectures.

This portfolio is engineered with a **Recruiter-First hierarchy**: technical decision-makers immediately encounter verifiable code, live interactive deployments, and architectural DAGs without wading through generic text.

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                       RECRUITER-FIRST NAVIGATION FLOW                       │
│                                                                             │
│  Hero  ──>  Proof Stats  ──>  [⭐ PROJECTS (#2)]  ──>  Stack  ──>  Contact  │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 📊 Automated Tests

AutoGuard AI has 21 automated tests. They passed on 30 December 2026, without live Gemini calls.

---

## 🌟 Featured Production Flagships

## 🏆 Hackathon Projects

### 1. 🛡️ AutoGuard AI — Autonomous AI Red-Teaming & Prompt Hardening Agent
> **Event**: Built for the *Google All Things Agentic Global Hackathon* (The Taskmaster Track)  
> **Links**: [⚡ Live Web Console](https://autoguard-ai-agent.vercel.app) • [📦 GitHub Repository](https://github.com/Bashar-ml-en/Auto_Guard_AI_Agent)

* **Autonomous 6-Stage DAG Execution Graph**: Orchestrates multi-agent state machines with **Google Gemini 3.7 Flash** using the `google-genai` SDK.
* **Attack Set**: Combines a fixed set of attacks with extra ones that Gemini writes for the target app. Categories are based on the **OWASP LLM Top 10** (Delimiter Injections, System Prompt Overrides, Roleplay Exploits, PII Probing).
* **Rewrite and Retest**: Rewrites the system prompt and runs the same attacks again. Its safety scores are not measured results yet, so none are shown here.
* **Triple DevSecOps Delivery**:
  - 🖥️ **Web Demo**: Plays sample data.
  - 💻 **Developer CLI Tool**: `python -m backend.app.cli audit --domain fintech --threshold 90`.
  - 🤖 **Native GitHub Action**: [`action.yml`](https://github.com/Bashar-ml-en/Auto_Guard_AI_Agent/blob/main/action.yml) for automated pull-request security gates.

```
Operating Pipeline: Threat Ingestion ──> Adversarial Synthesis (Gemini 3.7 Flash) ──> Sandboxed Batch Probing ──> Vulnerability Critic ──> Evolutionary Model Armor ──> Cloud Run Packaging
```

---

### 2. 📊 SmartFlow One — Financial Report Analysis Prototype
> **Event**: Built for *DevLeague 2026 by TalentLabs* (Tech+Digital Skills Challenge Series)  
> **Links**: [📦 GitHub Repository](https://github.com/vaiyud/ai-powered-financial-report-analysis)

Hackathon prototype with sample data, plus a Python pipeline that extracts, masks some personal data and searches PDF and Excel reports.

* **Personal Data Masking**: Pattern rules mask some personal data: Malaysian NRIC, phone, email and account numbers.
* **Search**: Splits the report text into parts and searches them with TF-IDF.
* **Figure Extraction**: Collects key figures from the text. This step still makes errors and needs a manual check.
* **Web Interface**: Shows sample figures, charts and risks, and reads a fixed sample summary aloud. It is not connected to the pipeline yet.

```
PDF / Excel ──> Text Extraction ──> Personal Data Masking ──> TF-IDF Search. Separate: React Dashboard with Sample Data
```

---

### 3. 🇲🇾 RakyatOS — Grounded Civic & Anti-Scam Intelligence OS
> **Event**: Built for the *Claw Collective hackathon at Microsoft* (AI Civic Infrastructure & Fraud Defense)  
> **Links**: [⚡ Live Web Demo](https://rakyatos.vercel.app) • [📦 GitHub Repository](https://github.com/rekthackathon/rakyatos)

* **Proactive ScamShield Screening**: Identifies fraudulent SMS and messages impersonating government agencies by cross-checking against PDRM Semak Mule and NSRC 997 fraud registries before citizens fall victim to Malaysia's RM2.97B online scam epidemic.
* **Strict Anti-Hallucination Gate**: Every factual answer is anchored to a verified official agency registry (`sources.json`) with timestamps; unverified claims are rejected before reaching users.
* **Bilingual Situational Routing**: Understands natural life situations in Bahasa Melayu and English, routing users to legitimate government assistance portals with human-in-the-loop consent.

```
Operating Pipeline: User Situation (BM/EN) ──> ScamShield Threat Filter ──> Official Sources Registry (sources.json) ──> Anti-Hallucination Gate ──> Grounded Action Plan
```

---

## 🌟 Featured Production ML Systems

### 4. 🌧️ Malaysian Hourly Rain Prediction System
> **Category**: Full-Stack ML Production System  
> **Links**: [⚡ Live Web App](https://rain-today-prediction.vercel.app) • [📦 GitHub Repository](https://github.com/Bashar-ml-en/RainToday-Prediction)

* **End-to-End Predictive Machine Learning**: Real-time hourly rainfall forecasting system serving 7 major Malaysian urban regions.
* **Verified ML Pipeline**: Scikit-Learn Random Forest model with **83.15% Accuracy**, **77.23% F1-Score**, and **88.33% ROC-AUC**.
* **Data Quality Control**: **Pandera** validation gates enforcing tropical meteorology boundary limits on ingestion.
* **Low-Latency Microservice**: **FastAPI** backend with SQLite 60-minute prediction caching to minimize external API overhead.
* **Interactive UI**: React + Vite glassmorphic dashboard with dynamic SVG probability timelines.

---

## 🗂️ Complete Systems Portfolio Matrix

| System / Project | Domain & Category | Key Technologies | Result or status | Code & Live App |
| :--- | :--- | :--- | :--- | :--- |
| **AutoGuard AI** | Autonomous AI Agents / SecOps | Gemini 3.7 Flash, FastAPI, Cloud Run, Firestore, Pytest | **21** automated tests | [App](https://autoguard-ai-agent.vercel.app) • [Code](https://github.com/Bashar-ml-en/Auto_Guard_AI_Agent) |
| **RainToday Prediction** | Full-Stack ML Pipeline | Python, Scikit-Learn, FastAPI, React, SQLite, Pandera | **83.15%** Accuracy / **88.33%** AUC | [App](https://rain-today-prediction.vercel.app) • [Code](https://github.com/Bashar-ml-en/RainToday-Prediction) |
| **Iris-Diabetes AI Diagnostic** | Healthcare Supervised ML | Scikit-Learn, Pandas, NumPy, Classification + Regression | Code and notebook | [Code](https://github.com/Bashar-ml-en/Iris-Diabetes-AI-system-) |
| **Amazon Sentiment Analysis** | NLP & Text Analytics | LinearSVC, TF-IDF Vectorizer, NLTK, Scikit-Learn | Code and notebook | [Code](https://github.com/Bashar-ml-en/Amazon-Sentiment-Analysis-) |
| **Credit Scoring Model** | FinTech Credit Risk | Logistic Regression, Decision Trees, Random Forest | **80.0%** Accuracy | [Code](https://github.com/Bashar-ml-en/CodeAlpha_Credit_Scoring.Classification-model) |
| **Sales Trend Forecasting** | Time Series Forecasting | ARIMA, Statsmodels, Pandas, Matplotlib | ARIMA on a mock dataset | [Code](https://github.com/Bashar-ml-en/Salse_Trend_Forcasting_Analysis-) |
| **Event Management System** | Full-Stack Web Platform | Python, Django ORM, Tailwind CSS, Relational DB | Code | [Code](https://github.com/Bashar-ml-en/event-management-system) |
| **Titanic Survival Pipeline** | Supervised Classification | Scikit-Learn, Grid Search CV, Random Forest | Code and notebook | [Code](https://github.com/Bashar-ml-en/Taitanic-Survival-Prediction-) |
| **KSIS-TEAPS** | Full-Stack Application | Laravel, React, TypeScript, PostgreSQL, Django text service | Final year project, 2026 | [Code](https://github.com/Bashar-ml-en/KSIS-TEAPS) |

---

## 🛠️ Technical Skills & Core Toolchain

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                        CORE ENGINEERING CAPABILITIES                        │
├─────────────────────────────────────────────────────────────────────────────┤
│ 🤖 Autonomous AI & LLMs │ Google Gemini 3.7 Flash, Google GenAI SDK,        │
│                         │ Multi-Agent DAGs, Model Armor, OWASP LLM Top 10   │
├─────────────────────────┼───────────────────────────────────────────────────┤
│ ☁️ Cloud & DevOps        │ Google Cloud Run, Cloud Firestore, Docker,        │
│                         │ GitHub Actions CI/CD, Pytest, Vercel              │
├─────────────────────────┼───────────────────────────────────────────────────┤
│ 🧠 Machine Learning     │ Scikit-Learn, Random Forest, XGBoost, LinearSVC,  │
│                         │ ARIMA, Pandera Data Validation, MLflow, Feature   │
├─────────────────────────┼───────────────────────────────────────────────────┤
│ 💻 Full-Stack & UI      │ Python, FastAPI, React 19, TypeScript, Vite 8,   │
│                         │ Tailwind CSS, Plain CSS Tokens, Glassmorphism     │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 🏆 Verified Certifications

- **IBM Machine Learning with Python** — Coursera Verified Credential
- **KodeKloud DevOps & Container Fundamentals** — Verified Practical Skills

---

## 💻 Local Setup & Development

Clone the repository and install dependencies:

```bash
git clone https://github.com/Bashar-ml-en/My_Portfolio.git
cd My_Portfolio
npm install
```

Start local development server with hot-reload:

```bash
npm run dev
```

Compile and verify production build:

```bash
npm run build
```

Preview production build locally:

```bash
npm run preview
```

---

## ☁️ Continuous Deployment & Vercel Configuration

This portfolio is automatically built and deployed via **Vercel** on every push to the `main` branch.

To deploy manually using the Vercel CLI:

```bash
npx vercel --prod
```

---

## 📬 Contact & Connect

- **Name**: Bashar Ibrahem
- **Location**: Malaysia
- **GitHub**: [@Bashar-ml-en](https://github.com/Bashar-ml-en)
- **LinkedIn**: [linkedin.com/in/bashar-ibrahem-24a8b8296](https://www.linkedin.com/in/bashar-ibrahem-24a8b8296)
- **Email**: [abulithbisha@gmail.com](mailto:abulithbisha@gmail.com)
- **Phone**: `+60179598610`
- **Status**: 🟢 Open to High-Impact Opportunities

---

<div align="center">
  <sub>Designed and engineered by Bashar Ibrahem • Built with React 19, Vite 8, and Google Cloud Ecosystem</sub>
</div>
