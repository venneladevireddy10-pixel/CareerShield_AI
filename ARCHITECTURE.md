# CareerShield AI System Architecture

![Architecture](System_Architecture.png)

## 1. Presentation layer: React + Vite
Mouritech-branded login, registration, sidebar, dashboard, latest jobs, job URL investigation, manual job investigation, chatbot and history.

## 2. API/backend layer: Python + FastAPI
Handles JWT authentication, risk scoring, public JobPosting metadata extraction, job feed access, chat requests and dashboard aggregates.

## 3. Data and services
- Excel (`data/careershield_records.xlsx`): job analyses, risk indicators, chat history.
- SQLite (`data/users.sqlite3`): local user accounts with salted password hashes.
- Ollama: local language-model responses, with a safety fallback when unavailable.
- Remotive: authorized public remote jobs API, cached to avoid excessive requests.
- LinkedIn and Naukri: source search links; public URL metadata may be readable, but there is no guaranteed direct listing API.

## Data flow
1. User signs in through React; FastAPI validates credentials and returns a JWT.
2. React calls protected API endpoints with the token.
3. User submits a job description or selects a retrieved job; FastAPI evaluates rule-based risk indicators.
4. Backend stores the result in Excel; dashboard reads aggregated saved data.
5. User asks a chatbot question; FastAPI calls Ollama if available and saves the response.

**Privacy/limits:** This is a local demo. Logged-in users currently share analysis history; per-user isolation and production security controls are required before public deployment. Risk scores are not fraud probabilities.

Visual in this file was generated with Microsoft Copilot.
