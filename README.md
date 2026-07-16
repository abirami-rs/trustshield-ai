# TrustShield AI — Cybersecurity Platform for Banking Fraud Prevention

TrustShield AI is a full-stack, production-grade cybersecurity and fraud correlation platform designed for financial institutions. It combines network security telemetry with real-time transactional behaviour to proactively detect, explain, and mitigate banking scams.

---

## 🚀 Key Features

1. **AI Context Correlation Engine**: Correlates device fingerprints, geolocation changes, caller ID reputations, network IPs, and transaction frequency.
2. **Fraud Simulation Arena**: Interactive sandbox with 8 step-by-step social engineering scenarios (Digital Arrest, KYC Expiry, Paytm Fake Refund, WhatsApp Impersonation, etc.).
3. **Graph Intelligence Syndicate Map**: Interactive network topology representing suspect communication rings, burner phones, money mule routing, and victim paths.
4. **Live Speech NLP Risk Scorer**: Simulates microphone/voice recording transcript feeds to analyze psychological coercion, urgency language, and financial threats.
5. **Fake SMS & Refund Auditor**: Cross-references SMS text metadata with actual database transaction ledger records to expose mock-credit fraud instantly.
6. **Unknown Caller Reputation Scanner**: Verifies Caller ID details and spam reports against national directories and Jamtara fraud registries.
7. **Quantum Cryptographic Risk Monitor**: Heatmap matrices auditing RSA/ECC vulnerability levels of core banking modules with migration roadmaps to post-quantum algorithms (ML-KEM, CRYSTALS-Dilithium).
8. **Multi-Scanner Hub**: Integrated scanning tools for QR codes, Link Safety (TLD registries), and UPI IDs.
9. **Emergency Shake Mode**: Simulates mobile accelerometer shake events to trigger global outward transaction freezes.
10. **Family Shield Dashboard**: Allows users to link and monitor elderly relatives to broadcast threat warnings.
11. **Explainable AI outputs**: Renders horizontal SHAP-value feature contributions explaining risk scoring models.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Recharts, Framer Motion
- **Backend**: FastAPI, Python 3.11, SQLAlchemy
- **Database**: SQLite (zero-setup ORM, PG-compatible schemas)
- **Deployment**: Docker, Docker Compose, Nginx

---

## 📂 Project Structure

```
trustshield-ai/
├── frontend/                    # Vite + React App
│   ├── src/
│   │   ├── components/          # Reusable Layout & Common UI elements
│   │   ├── data/                # Extensive fallback/offline demo datasets (64KB)
│   │   ├── pages/               # All 15 platform pages (Dashboard, Graph, Quantum, etc.)
│   │   ├── services/            # Axios API client connection wrappers
│   │   ├── store/               # Zustand state manager
│   │   └── types/               # Full TypeScript interface definitions
│   ├── Dockerfile
│   └── nginx.conf
├── backend/                     # Python FastAPI Core
│   ├── app/
│   │   ├── api/                 # API endpoint routers (Dashboard, Graph, Scanners, etc.)
│   │   ├── core/                # Database connections, JWT security utilities
│   │   ├── models/              # SQLAlchemy models (User, Threat, FraudCase, etc.)
│   │   ├── schemas/             # Pydantic v2 schemas
│   │   ├── seed/                # Auto-seeding script (500+ items)
│   │   └── services/            # AI Services (Correlation, NLP Scorer, NetworkX Graph)
│   ├── requirements.txt
│   └── Dockerfile
├── docker-compose.yml           # Unified services deployment
└── README.md
```

---

## ⚡ Quick Start

### Method 1: Local Development (Recommended for fast dev)

#### 1. Start the Backend:
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
*Note: The backend will automatically create the database and seed it on first boot.*

#### 2. Start the Frontend:
```bash
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

### Method 2: Docker Compose Deployment
From the root directory, run:
```bash
docker-compose up --build
```
Open `http://localhost` to view the platform.

---

## 🔑 Demo Access Credentials
- **Email**: `admin@trustshield.ai`
- **Password**: `admin123`
