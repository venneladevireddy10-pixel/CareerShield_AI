\# CareerShield AI 🛡️

\### AI-Powered Job Fraud Detection and Risk Analysis Platform



\## 1. Project Overview



CareerShield AI is an AI-powered job investigation platform designed to help job seekers identify suspicious job postings and potential recruitment scams.



Users can submit a job URL or manually enter a job description. The system analyzes the available job information, identifies suspicious indicators, calculates a risk score, and displays a risk classification.



The main goal of this project is to help job seekers make safer and more informed career decisions.



\## 2. Project Objectives



\- Identify suspicious job postings.

\- Analyze job descriptions and job URLs.

\- Detect common recruitment scam indicators.

\- Calculate job risk scores.

\- Classify job postings into Low, Medium, and High risk levels.

\- Provide an easy-to-use dashboard.

\- Maintain investigation records for future reference.



\## 3. Key Features



\### 3.1 User Authentication

\- User registration.

\- Secure login.

\- User session management.



\### 3.2 Job URL Investigation

\- Enter a job posting URL.

\- Fetch publicly accessible job details.

\- Preview the extracted job information.

\- Analyze the job posting.



\### 3.3 Job Description Analysis

\- Manually enter job descriptions.

\- Identify suspicious words and patterns.

\- Generate risk analysis results.



\### 3.4 Risk Detection

The system checks for suspicious indicators such as:

\- Upfront registration fees.

\- Requests for passwords, OTPs, or credentials.

\- Guaranteed job selection promises.

\- Unrealistic salary claims.

\- Urgent recruitment pressure.

\- Requests to communicate outside official platforms.



\### 3.5 Risk Classification



| Risk Level | Score |

|---|---|

| Low | Below 25 |

| Medium | 25–49 |

| High | 50 and above |



The risk score represents warning indicators. It does not independently prove that a job posting is fraudulent.



\### 3.6 Latest Job Postings

\- Retrieve recent job listings from the Remotive public API.

\- Display available job information.

\- Provide access to original job postings.



\### 3.7 AI Assistant

\- Answer questions about job scams.

\- Explain suspicious recruitment practices.

\- Provide general job safety guidance.

\- Uses Ollama with a local language model when configured.



\### 3.8 Dashboard Analytics

\- Display investigation statistics.

\- Show risk distribution.

\- Present investigation metrics through charts.



\### 3.9 Investigation Records

\- Save job investigation results.

\- View previous investigations.

\- Maintain records using Excel storage.

\- Export records as CSV where supported.



\## 4. Technologies Used



| Component | Technology |

|---|---|

| Frontend | React.js |

| Frontend Build Tool | Vite |

| UI Styling | CSS |

| Backend | Python |

| Backend Framework | FastAPI |

| Data Validation | Pydantic |

| Data Processing | Pandas |

| Investigation Storage | Microsoft Excel |

| User Database | SQLite |

| AI Assistant | Ollama |

| Job Data Source | Remotive Public API |

| Version Control | Git |

| Code Hosting | GitHub |



\## 5. System Architecture



The application follows a frontend-backend architecture.



\### Architecture Flow



1\. User interacts with the React dashboard.

2\. React sends API requests to the FastAPI backend.

3\. Backend receives job URLs or job descriptions.

4\. Job information is retrieved when publicly accessible.

5\. Risk detection logic analyzes suspicious indicators.

6\. The system calculates the risk score and classification.

7\. Results are returned to the React frontend.

8\. Investigation records are stored in Excel.



\### System Architecture Diagram



!\[CareerShield AI System Architecture](System\_Architecture.png)



\## 6. Application Screenshots



The following screenshots demonstrate the major application modules.



\### 6.1 Login Page



!\[Login Page](evidence/01\_Login\_Page.png.png)



\### 6.2 Dashboard



!\[CareerShield AI Dashboard](evidence/02\_Dashboard.png.png)



\### 6.3 Latest Job Postings



!\[Latest Job Postings](evidence/03\_Latest\_Job\_Postings.png.png)



\### 6.4 Job URL Investigation



!\[Job URL Investigation](evidence/04\_Job\_URL\_Investigation.png.png)



\### 6.5 Job Investigation Result



!\[Job Investigation Result](evidence/05\_Job\_Investigation\_Result.png.png)



\### 6.6 Risk Analysis



!\[Risk Analysis](evidence/06\_Risk\_Analysis.png.png)



\### 6.7 AI Assistant



!\[AI Assistant](evidence/07\_AI\_Assistant.png.png)



\### 6.8 Investigation Records



!\[Investigation Records](evidence/08\_Investigation\_Records.png.png)



\## 7. Project Folder Structure



```text

CareerShield\_AI/

│

├── backend/

│   ├── main.py

│   ├── auth.py

│   ├── job\_sources.py

│   ├── scoring.py

│   └── storage.py

│

├── react\_frontend/

│   ├── public/

│   │   └── mouritech-logo.png

│   ├── src/

│   │   ├── main.jsx

│   │   ├── style.css

│   │   └── templates/

│   └── package.json

│

├── data/

│   ├── careershield\_records.xlsx

│   └── users.sqlite3

│

├── evidence/

│   ├── 01\_Login\_Page.png.png

│   ├── 02\_Dashboard.png.png

│   ├── 03\_Latest\_Job\_Postings.png.png

│   ├── 04\_Job\_URL\_Investigation.png.png

│   ├── 05\_Job\_Investigation\_Result.png.png

│   ├── 06\_Risk\_Analysis.png.png

│   ├── 07\_AI\_Assistant.png.png

│   ├── 08\_Investigation\_Records.png.png

│   └── EVIDENCE\_CHECKLIST.md

│

├── tests/

├── BRD.docx

├── ARCHITECTURE.md

├── System\_Architecture.png

├── README.md

├── README\_REACT.md

├── requirements.txt

└── .gitignore

```



Note: Local Excel records and SQLite database files are excluded from GitHub to avoid publishing user data.



\## 8. Installation and Execution



\### Prerequisites



Install the following software:



\- Python 3.10 or above

\- Node.js and npm

\- Git

\- Visual Studio Code



\### Step 1: Clone the Repository



```bash

git clone https://github.com/venneladevireddy10-pixel/CareerShield\_AI.git

cd CareerShield\_AI

```



\### Step 2: Install Backend Dependencies



```bash

py -m pip install -r requirements.txt

```



\### Step 3: Start the Backend Server



```bash

py -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000

```



Backend URL:



http://127.0.0.1:8000/



\### Step 4: Install Frontend Dependencies



Open a second terminal:



```bash

cd react\_frontend

npm install

```



\### Step 5: Start the Frontend



```bash

npm run dev

```



Frontend URL:



http://127.0.0.1:5173/



Open the frontend URL in your browser to access CareerShield AI.



\## 9. Data Storage



The project uses two local storage systems:



\*\*Excel Storage\*\*

\- Job investigation records.

\- Chat history.

\- Rule catalog.



\*\*SQLite Database\*\*

\- User registration details.

\- Authentication-related data.



These files are generated and maintained locally by the application.



\## 10. Important Notes and Limitations



\- Job URL extraction depends on public website accessibility.

\- Some websites may restrict automated public retrieval.

\- The application does not bypass login pages or CAPTCHA restrictions.

\- Ollama is optional and requires a compatible local model to be configured.

\- Risk classifications are based on configured warning indicators and should not be treated as verified fraud verdicts.

\- Users should independently verify companies and job offers before sharing personal information or making payments.



\## 11. Future Enhancements



\- Advanced AI-based job verification.

\- Integration with additional job portals.

\- Company verification services.

\- Improved fraud detection models.

\- Automated suspicious-job alerts.

\- Advanced analytics and reporting.

\- Additional recruitment scam detection rules.



\## 12. Project Information



\*\*Project Name:\*\* CareerShield AI



\*\*Project Category:\*\* Artificial Intelligence | Web Application | Job Fraud Detection



\*\*Organization:\*\* Mouritech



\*\*Repository:\*\* https://github.com/venneladevireddy10-pixel/CareerShield\_AI



\---



\*CareerShield AI – Helping job seekers identify suspicious recruitment practices and make safer career decisions.\*

