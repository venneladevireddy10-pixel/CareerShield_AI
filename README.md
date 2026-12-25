# CareerShield AI

**AI-Assisted Job Fraud Detection and Recruitment Risk Analysis Platform**

---

\<h2>\<b>1. Project Overview\</b>\</h2>

CareerShield AI is a web-based application developed to identify potential recruitment fraud and suspicious job postings through structured job investigation and risk analysis.

The platform enables users to investigate job opportunities by submitting a job posting URL or manually entering a job description. It evaluates the available information against predefined recruitment fraud indicators, calculates a risk score, and presents the findings through an interactive dashboard.

By integrating rule-based risk analysis, publicly accessible job information, data management, and an optional AI-powered assistant, CareerShield AI aims to support safer and more informed job-search decisions.

\<h2>\<b>2. Business Problem\</b>\</h2>

The growth of online recruitment platforms has made job opportunities more accessible. However, job seekers may encounter fraudulent or misleading recruitment practices, including:

- Requests for upfront registration or application fees.
- Requests for OTPs, passwords, or confidential credentials.
- Unrealistic salary promises.
- Guaranteed job selection claims.
- Artificial urgency and recruitment pressure.
- Requests to communicate through unofficial channels.

These practices can expose job seekers to financial loss and misuse of personal information.

CareerShield AI addresses this challenge by identifying predefined warning signs and presenting a structured risk assessment of submitted job opportunities.

\<h2>\<b>3. Project Objectives\</b>\</h2>

- Investigate job postings through URLs and manually entered descriptions.
- Identify suspicious recruitment indicators.
- Calculate risk scores using predefined detection rules.
- Classify job postings into Low, Medium, and High risk categories.
- Provide a centralized dashboard for investigation analytics.
- Retrieve recent publicly available job listings.
- Maintain investigation history and chat records.
- Provide an AI assistant for recruitment safety-related queries.

\<h2>\<b>4. Application Modules\</b>\</h2>

\<h3>\<b>4.1 User Authentication\</b>\</h3>

Provides user registration and login functionality with session-based access management.

\<h3>\<b>4.2 Job URL Investigation\</b>\</h3>

Allows users to submit job posting URLs. The system attempts to retrieve publicly accessible job information, extract relevant details, and prepare the content for investigation.

\<h3>\<b>4.3 Job Description Investigation\</b>\</h3>

Allows users to manually enter job descriptions when URL-based extraction is unavailable or unsuccessful.

\<h3>\<b>4.4 Risk Detection Engine\</b>\</h3>

Evaluates job content against predefined suspicious recruitment indicators and identifies potential warning signs.

\<h3>\<b>4.5 Risk Classification\</b>\</h3>

Assigns a risk category based on the calculated score.

| Risk Category |  Score Range |
| ------------- | -----------: |
| Low           |     Below 25 |
| Medium        |        25–49 |
| High          | 50 and above |

These categories indicate detected warning signs and do not represent independently verified fraud findings.

\<h3>\<b>4.6 Latest Job Postings\</b>\</h3>

Retrieves recent publicly available job listings through the Remotive public API and displays the available job information.

\<h3>\<b>4.7 AI Assistant\</b>\</h3>

Provides a conversational interface for recruitment safety and job fraud awareness. It supports optional local language model integration through Ollama.

\<h3>\<b>4.8 Dashboard and Analytics\</b>\</h3>

Displays investigation metrics, risk distribution, and analytical visualizations through an interactive dashboard.

\<h3>\<b>4.9 Investigation Records\</b>\</h3>

Maintains previously analyzed job postings and related investigation information using local Excel storage.

\<h2>\<b>5. Technology Stack\</b>\</h2>

| Layer                 | Technology          | Purpose                          |
| --------------------- | ------------------- | -------------------------------- |
| Frontend              | React.js            | Interactive user interface       |
| Build Tool            | Vite                | Frontend development and build   |
| UI Styling            | CSS                 | Dashboard layout and design      |
| Backend               | Python              | Application logic                |
| API Framework         | FastAPI             | REST API development             |
| Data Validation       | Pydantic            | Request and response validation  |
| Data Processing       | Pandas              | Excel data processing            |
| Investigation Storage | Microsoft Excel     | Investigation and chat records   |
| User Database         | SQLite              | User-related data storage        |
| AI Integration        | Ollama              | Local language model integration |
| Job Data Integration  | Remotive Public API | Public job listing retrieval     |
| Version Control       | Git                 | Source code management           |
| Repository Hosting    | GitHub              | Project hosting                  |

\<h2>\<b>6. System Architecture\</b>\</h2>

CareerShield AI follows a frontend-backend architecture in which the React frontend communicates with the Python FastAPI backend through API requests.

\<h3>\<b>6.1 Architecture Workflow\</b>\</h3>

1. The user accesses the application through the React dashboard.
2. The user logs in and selects a job investigation module.
3. A job URL or job description is submitted to the backend.
4. The backend retrieves publicly accessible job information when possible.
5. The risk detection engine evaluates the available content.
6. Suspicious indicators are identified and risk scores are calculated.
7. The backend returns the analysis results to the frontend.
8. The dashboard displays the risk classification and investigation details.
9. Investigation records are maintained in local Excel storage.

\<h3>\<b>6.2 System Architecture Diagram\</b>\</h3>

\<p align="center">   \<img src="System_Architecture.png" alt="CareerShield AI System Architecture" width="850"/> \</p>

\<h2>\<b>7. Risk Analysis Methodology\</b>\</h2>

The risk analysis engine uses a configurable rule-based scoring mechanism to identify suspicious recruitment practices.

\<h3>\<b>7.1 Configured Detection Rules\</b>\</h3>

| Detection Indicator         | Configured Score |
| --------------------------- | ---------------: |
| Upfront Fee Request         |               35 |
| Credential or OTP Request   |               35 |
| Guaranteed Job Selection    |               15 |
| Unrealistic Salary Claim    |               10 |
| Urgency or Pressure Tactics |               10 |
| Off-Platform Communication  |               10 |

\<h3>\<b>7.2 Analysis Process\</b>\</h3>

1. Receive the submitted job information.
2. Identify matching suspicious indicators.
3. Assign configured scores to detected indicators.
4. Calculate the combined risk score.
5. Determine the corresponding risk category.
6. Generate an explanation of the detected warning signs.

The scoring mechanism is intended for preliminary screening. It does not independently establish whether an employer or job posting is fraudulent.

\<h2>\<b>8. Application Screenshots\</b>\</h2>

The following screenshots demonstrate the major application modules and investigation workflow.

\<h3>\<b>8.1 Login Page\</b>\</h3>

\<p align="center">
&#x20; \<img src="evidence/01_Login_Page.png.png" alt="CareerShield AI Login Page" width="850"/>
\</p>

\<h3>\<b>8.2 Dashboard\</b>\</h3>

\<p align="center">
&#x20; \<img src="evidence/02_Dashboard.png.png" alt="CareerShield AI Dashboard" width="850"/>
\</p>

**Additional Dashboard View**

\<p align="center">
&#x20; \<img src="evidence/02_Dashboard_02.png.png" alt="Additional Dashboard View" width="850"/>
\</p>

\<h3>\<b>8.3 Latest Job Postings\</b>\</h3>

\<p align="center">
&#x20; \<img src="evidence/03_Latest_Job_Postings.png.png" alt="Latest Job Postings" width="850"/>
\</p>

\<h3>\<b>8.4 Job URL Investigation\</b>\</h3>

\<p align="center">
&#x20; \<img src="evidence/04_Job_URL_Investigation.png.png" alt="Job URL Investigation" width="850"/>
\</p>

\<h3>\<b>8.5 Job Investigation Results\</b>\</h3>

\<p align="center">   \<img src="evidence/05_Job_Investigation_Result.png.png" alt="Job Investigation Results" width="850"/> \</p>

\<h3>\<b>8.6 Risk Analysis\</b>\</h3>

\<p align="center">
&#x20; \<img src="evidence/06_Risk_Analysis.png.png" alt="Risk Analysis" width="850"/>
\</p>

**Additional Risk Analysis View**

\<p align="center">
&#x20; \<img src="evidence/06_Risk_Analysis_02.png.png" alt="Additional Risk Analysis View" width="850"/>
\</p>

\<h3>\<b>8.7 AI Assistant\</b>\</h3>

\<p align="center">
&#x20; \<img src="evidence/07_AI_Assistant.png.png" alt="AI Assistant" width="850"/>
\</p>

**Additional AI Assistant View**

\<p align="center">
&#x20; \<img src="evidence/07_AI_Assistant_02.png.png" alt="Additional AI Assistant View" width="850"/>
\</p>

\<h3>\<b>8.8 Investigation Records\</b>\</h3>

\<p align="center">
&#x20; \<img src="evidence/08_Investigation_Records.png.png" alt="Investigation Records" width="850"/>
\</p>

**Additional Investigation Records View**

\<p align="center">
&#x20; \<img src="evidence/08_Investigation_Records_02.png.png" alt="Additional Investigation Records View" width="850"/>
\</p>

\<h2>\<b>9. Project Directory Structure\</b>\</h2>

```text
CareerShield_AI/
│
├── backend/
│   ├── main.py
│   ├── auth.py
│   ├── job_sources.py
│   ├── scoring.py
│   └── storage.py
│
├── react_frontend/
│   ├── public/
│   ├── src/
│   │   ├── main.jsx
│   │   ├── style.css
│   │   └── templates/
│   └── package.json
│
├── data/
│   ├── careershield_records.xlsx
│   └── users.sqlite3
│
├── evidence/
│   ├── 01_Login_Page.png.png
│   ├── 02_Dashboard.png.png
│   ├── 02_Dashboard_02.png.png
│   ├── 03_Latest_Job_Postings.png.png
│   ├── 04_Job_URL_Investigation.png.png
│   ├── 05_Job_Investigation_Result.png.png
│   ├── 06_Risk_Analysis.png.png
│   ├── 06_Risk_Analysis_02.png.png
│   ├── 07_AI_Assistant.png.png
│   ├── 07_AI_Assistant_02.png.png
│   ├── 08_Investigation_Records.png.png
│   ├── 08_Investigation_Records_02.png.png
│   └── EVIDENCE_CHECKLIST.md
│
├── tests/
├── BRD.docx
├── ARCHITECTURE.md
├── System_Architecture.png
├── README.md
├── README_REACT.md
├── requirements.txt
└── .gitignore
```

\<h2>\<b>10. Installation and Execution\</b>\</h2>

\<h3>\<b>10.1 Prerequisites\</b>\</h3>

Ensure that the following software is installed:

- Python 3.10 or later
- Node.js and npm
- Git
- Visual Studio Code

\<h3>\<b>10.2 Clone the Repository\</b>\</h3>

```bash
git clone https://github.com/venneladevireddy10-pixel/CareerShield_AI.git
cd CareerShield_AI
```

\<h3>\<b>10.3 Install Backend Dependencies\</b>\</h3>

```bash
py -m pip install -r requirements.txt
```

\<h3>\<b>10.4 Start the Backend Server\</b>\</h3>

Run from the project root directory:

```bash
py -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

Backend URL:

[http://127.0.0.1:8000/](http://127.0.0.1:8000/)

\<h3>\<b>10.5 Install Frontend Dependencies\</b>\</h3>

Open a second terminal:

```bash
cd react_frontend
npm install
```

\<h3>\<b>10.6 Start the Frontend Server\</b>\</h3>

```bash
npm run dev
```

Frontend URL:

[http://127.0.0.1:5173/](http://127.0.0.1:5173/)

Open the frontend URL in a browser to access CareerShield AI.

\<h2>\<b>11. Data Management\</b>\</h2>

The application uses local storage mechanisms for maintaining investigation and user-related information.

**Excel Storage**

- Job investigation records.
- Chat history.
- Rule catalog.

**SQLite Database**

- User-related information.
- Authentication data.

Local database files and investigation records are excluded from the public GitHub repository to avoid exposing user information.

\<h2>\<b>12. Limitations and Considerations\</b>\</h2>

- Job URL extraction depends on the public accessibility of the source website.
- Some websites restrict automated content retrieval.
- The application does not bypass login requirements or CAPTCHA restrictions.
- Ollama requires a compatible local model to be installed and configured.
- Risk classifications are based on configured warning indicators, not verified fraud determinations.
- Users should independently verify employers and job offers before sharing sensitive information or making payments.

\<h2>\<b>13. Future Enhancements\</b>\</h2>

- Integration with additional job portals.
- Advanced AI-based recruitment fraud detection.
- Company and employer verification integrations.
- Improved contextual risk analysis.
- Automated suspicious-job notifications.
- Enhanced analytics and downloadable reports.
- Expanded recruitment fraud detection rules.

\<h2>\<b>14. Project Documentation\</b>\</h2>

| Document                | Description                                    |
| ----------------------- | ---------------------------------------------- |
| BRD.docx                | Business requirements and project scope        |
| ARCHITECTURE.md         | Technical architecture documentation           |
| System_Architecture.png | System architecture diagram                    |
| evidence/               | Application screenshots and evidence checklist |

\<h2>\<b>15. Repository Information\</b>\</h2>

**Project Name:** CareerShield AI

**Organization:** Mouritech

**Project Category:** Artificial Intelligence | Web Application | Recruitment Risk Analysis

**GitHub Repository:**
[https://github.com/venneladevireddy10-pixel/CareerShield_AI](https://github.com/venneladevireddy10-pixel/CareerShield_AI)

---

**CareerShield AI**
*Supporting safer and more informed recruitment decisions.*
