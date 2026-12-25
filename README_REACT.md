# CareerShield AI | Mouritech-branded React edition

This edition **replaces Streamlit with React + Vite**. It retains Python/FastAPI, rule-based risk scoring, Ollama integration, Excel analysis storage and dashboard data. The supplied Mouritech logo is shown on the login page and sidebar.

## Requirements
- Windows with Python 3.12, Node.js (npm) and VS Code.
- Optional: Ollama with `llama3.2:3b` pulled for AI-generated chatbot answers.

## Run step by step (PowerShell)
1. Extract ZIP, open the `CareerShield_AI` root folder in VS Code.
2. Terminal 1 (backend):

    py -m venv venv
    .\venv\Scripts\python.exe -m pip install -r requirements.txt
    .\venv\Scripts\python.exe -m uvicorn backend.main:app --reload

3. Terminal 2 (React frontend):

    cd react_frontend
    npm install
    npm run dev

4. Open `http://127.0.0.1:5173`. Choose **Create account**, enter your name, email and a password of at least 8 characters. Then sign in.
5. Analyze a sample job and inspect the dashboard, chatbot, and records. Data is saved to `data/careershield_records.xlsx`.

## Important
- This is a **local demonstration prototype**. Auth users are saved in `data/users.sqlite3` with salted PBKDF2 hashes. Analysis data remains in Excel.
- Login is required to access API routes, but **all logged-in users currently share analysis records**. Do not deploy as a public multi-user service without per-user record isolation, rate limiting, HTTPS, persistent JWT secret, audit logging and security review.
- For a stable JWT secret across backend restarts, set `CAREERSHIELD_JWT_SECRET` as a secure environment variable. If not set, sessions expire on backend restart.
- Existing Streamlit frontend has been removed from this React edition. Do not run the old Streamlit command.
- The logo is a user-provided asset. The project does not imply company endorsement.
- Evidence screenshots should be captured from your actual running app; none are fabricated.

## UI templates and sidebar
The React UI uses reusable components in `react_frontend/src/templates/index.jsx` for Mouritech-branded sidebar, page headers, KPI cards, risk badges, and empty states. The sidebar contains Overview, Job Investigation, AI Assistant, Threat Analytics, Investigation Records and Logout.

## New job-source features
- **Latest Job Postings:** Search a real Remotive remote-job feed, filter to 1/3/7 days, inspect actual publication dates, open original source links, and analyze selected jobs. Feed requires internet and can be delayed by 24 hours. No fabricated jobs.
- **LinkedIn/Naukri:** The app opens recent-search links on those sites. It does not automatically import their search results because access may be restricted. Select freshness filters on the source site and copy a public job URL.
- **Job URL Investigation:** Accepts public HTTPS LinkedIn/Naukri/Remotive URLs, extracts available JSON-LD `JobPosting` metadata without login bypass, and analyzes the description. If a site blocks access or lacks metadata, paste the job description in the manual investigation page.
- **Excel:** Saves source URL, source, posting date and location alongside the risk result. Older workbook files will acquire new columns when a new analysis is saved.
