\# CareerShield AI



AI-Assisted Job Fraud Detection and Recruitment Risk Analysis Platform



1\. Project Overview



CareerShield AI is a web-based application designed to identify potential recruitment fraud and suspicious job postings through structured job investigation and risk analysis.



The platform enables users to investigate job opportunities by submitting a job posting URL or manually entering a job description. It evaluates the available information against predefined fraud indicators, calculates a risk score, and presents the findings through an interactive dashboard.



By combining rule-based analysis, public job data integration, data storage, and an optional AI-powered assistant, CareerShield AI aims to support informed and safer job-search decisions.



2\. Business Problem



The growth of online recruitment has increased access to employment opportunities. However, job seekers may encounter fraudulent or misleading recruitment practices, including:



\- Requests for upfront registration or application fees.

\- Requests for OTPs, passwords, or confidential credentials.

\- Unrealistic salary promises.

\- Guaranteed job selection claims.

\- Artificial urgency and recruitment pressure.

\- Requests to communicate through unofficial channels.



These practices can expose job seekers to financial loss and misuse of personal information.



CareerShield AI addresses this challenge by identifying predefined warning signs and presenting a structured risk assessment of submitted job opportunities.



3\. Project Objectives



\- Investigate job postings through URLs and manually entered descriptions.

\- Identify suspicious recruitment indicators.

\- Calculate risk scores using predefined detection rules.

\- Classify job postings into Low, Medium, and High risk categories.

\- Provide a centralized dashboard for investigation analytics.

\- Retrieve recent publicly available job listings.

\- Maintain investigation history and chat records.

\- Provide an AI assistant for recruitment safety-related queries.



4\. Application Modules



4.1 User Authentication

Provides user registration and login functionality with session-based access management.



4.2 Job URL Investigation

Accepts job posting URLs and attempts to retrieve publicly accessible job information for further analysis.



4.3 Job Description Investigation

Allows users to manually submit job descriptions when URL-based extraction is unavailable.



4.4 Risk Detection Engine

Evaluates job content against predefined suspicious recruitment indicators and identifies potential warning signs.



4.5 Risk Classification

Assigns a risk category based on the calculated score.



| Risk Category | Score Range |

|---|---:|

| Low | Below 25 |

| Medium | 25â€“49 |

| High | 50 and above |



These categories indicate detected warning signs and do not represent independently verified fraud findings.



4.6 Latest Job Postings

Retrieves recent publicly available job listings through the Remotive public API.



4.7 AI Assistant

Provides a conversational interface for recruitment safety and job fraud awareness. It supports optional local language model integration through Ollama.



4.8 Dashboard and Analytics

Displays investigation metrics, risk distribution, and analytical visualizations.



4.9 Investigation Records

Maintains previously analyzed job postings and related investigation information using local Excel storage.



5\. Technology Stack



| Layer | Technology |

|---|---|

| Frontend | React.js |

| Build Tool | Vite |

| UI Styling | CSS |

| Backend | Python |

| API Framework | FastAPI |

| Data Validation | Pydantic |

| Data Processing | Pandas |

| Investigation Storage | Microsoft Excel |

| User Database | SQLite |

| AI Integration | Ollama |

| Job Data Integration | Remotive Public API |

| Version Control | Git |

| Repository Hosting | GitHub |



6\. System Architecture



CareerShield AI follows a frontend-backend architecture. The React frontend communicates with the FastAPI backend through API requests.



Application Workflow



1\. The user accesses the application through the React dashboard.

2\. The user logs in and selects a job investigation module.

3\. A job URL or job description is submitted to the backend.

4\. The backend retrieves publicly accessible job information when possible.

5\. The risk detection engine evaluates the available content.

6\. Suspicious indicators are identified and risk scores are calculated.

7\. The backend returns the analysis results to the frontend.

8\. The dashboard displays the risk classification and investigation details.

9\. Investigation records are maintained in local Excel storage.



System Architecture Diagram



<p align="center">

&#x20; <img src="System_Architecture.png" alt="CareerShield AI System Architecture" width="850"/>

</p>



7\. Risk Analysis Methodology



The risk analysis engine uses a configurable rule-based scoring mechanism to identify suspicious recruitment practices.



| Detection Indicator | Configured Score |

|---|---:|

| Upfront Fee Request | 35 |

| Credential or OTP Request | 35 |

| Guaranteed Job Selection | 15 |

| Unrealistic Salary Claim | 10 |

| Urgency or Pressure Tactics | 10 |

| Off-Platform Communication | 10 |



Analysis Process



1\. Receive the submitted job information.

2\. Identify matching suspicious indicators.

3\. Assign configured scores to detected indicators.

4\. Calculate the combined risk score.

5\. Determine the corresponding risk category.

6\. Generate an explanation of the detected warning signs.



The scoring mechanism is intended for preliminary screening and does not independently establish whether an employer or job posting is fraudulent.



8\. Application Screenshots



8.1 Login Page



<p align="center">

&#x20; <img src="evidence/01_Login_Page.png.png" alt="Login Page" width="850"/>

</p>



8.2 Dashboard



<p align="center">

&#x20; <img src="evidence/02_Dashboard.png.png" alt="Dashboard" width="850"/>

</p>



<p align="center">

&#x20; <img src="evidence/02_Dashboard_02.png.png" alt="Additional Dashboard View" width="850"/>

</p>



8.3 Latest Job Postings



<p align="center">

&#x20; <img src="evidence/03_Latest_Job_Postings.png.png" alt="Latest Job Postings" width="850"/>

</p>



8.4 Job URL Investigation



<p align="center">

&#x20; <img src="evidence/04_Job_URL_Investigation.png.png" alt="Job URL Investigation" width="850"/>

</p>



8.5 Job Investigation Results



<p align="center">

&#x20; <img src="evidence/05_Job_Investigation_Result.png.png" alt="Job Investigation Results" width="850"/>

</p>



8.6 Risk Analysis



<p align="center">

&#x20; <img src="evidence/06_Risk_Analysis.png.png" alt="Risk Analysis" width="850"/>

</p>



<p align="center">

&#x20; <img src="evidence/06_Risk_Analysis_02.png.png" alt="Additional Risk Analysis" width="850"/>

</p>



8.7 AI Assistant



<p align="center">

&#x20; <img src="evidence/07_AI_Assistant.png.png" alt="AI Assistant" width="850"/>

</p>



<p align="center">

&#x20; <img src="evidence/07_AI_Assistant_02.png.png" alt="Additional AI Assistant View" width="850"/>

</p>



8.8 Investigation Records



<p align="center">

&#x20; <img src="evidence/08_Investigation_Records.png.png" alt="Investigation Records" width="850"/>

</p>



<p align="center">

&#x20; <img src="evidence/08_Investigation_Records_02.png.png" alt="Additional Investigation Records" width="850"/>

</p>



9\. Project Directory Structure



```text

CareerShield_AI/

â”‚

â”œâ”€â”€ backend/

â”‚   â”œâ”€â”€ main.py

â”‚   â”œâ”€â”€ auth.py

â”‚   â”œâ”€â”€ job_sources.py

â”‚   â”œâ”€â”€ scoring.py

â”‚   â””â”€â”€ storage.py

â”‚

â”œâ”€â”€ react_frontend/

â”‚   â”œâ”€â”€ public/

â”‚   â”œâ”€â”€ src/

â”‚   â”‚   â”œâ”€â”€ main.jsx

â”‚   â”‚   â”œâ”€â”€ style.css

â”‚   â”‚   â””â”€â”€ templates/

â”‚   â””â”€â”€ package.json

â”‚

â”œâ”€â”€ data/

â”‚   â”œâ”€â”€ careershield_records.xlsx

â”‚   â””â”€â”€ users.sqlite3

â”‚

â”œâ”€â”€ evidence/

â”‚   â”œâ”€â”€ Application Screenshots

â”‚   â””â”€â”€ EVIDENCE_CHECKLIST.md

â”‚

â”œâ”€â”€ tests/

â”œâ”€â”€ BRD.docx

â”œâ”€â”€ ARCHITECTURE.md

â”œâ”€â”€ System_Architecture.png

â”œâ”€â”€ README.md

â”œâ”€â”€ README_REACT.md

â”œâ”€â”€ requirements.txt

â””â”€â”€ .gitignore

```



10\. Installation and Execution



Prerequisites



\- Python 3.10 or later

\- Node.js and npm

\- Git

\- Visual Studio Code



Step 1: Clone the Repository



```bash

git clone https://github.com/venneladevireddy10-pixel/CareerShield_AI.git

cd CareerShield_AI

```



Step 2: Install Backend Dependencies



```bash

py -m pip install -r requirements.txt

```



Step 3: Start the Backend Server



Run from the project root directory:



```bash

py -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000

```



Backend URL:



http://127.0.0.1:8000/



Step 4: Install Frontend Dependencies



Open a second terminal:



```bash

cd react_frontend

npm install

```



Step 5: Start the Frontend Server



```bash

npm run dev

```



Frontend URL:



http://127.0.0.1:5173/



Open the frontend URL in a browser to access CareerShield AI.



11\. Data Management



The application uses local storage mechanisms for maintaining investigation and user-related information.



\*\*Excel Storage\*\*

\- Job investigation records.

\- Chat history.

\- Rule catalog.



\*\*SQLite Database\*\*

\- User-related information.

\- Authentication data.



Local database files and investigation records are excluded from the public GitHub repository to avoid exposing user information.



12\. Limitations and Considerations



\- URL extraction depends on the public accessibility of the source website.

\- Some websites restrict automated content retrieval.

\- The application does not bypass login requirements or CAPTCHA restrictions.

\- Ollama requires a compatible local model to be installed and configured.

\- Risk classifications are based on configured warning indicators, not verified fraud determinations.

\- Users should independently verify employers and job offers before sharing sensitive information or making payments.



13\. Future Enhancements



\- Integration with additional job portals.

\- Advanced AI-based recruitment fraud detection.

\- Company and employer verification integrations.

\- Improved contextual risk analysis.

\- Automated suspicious-job notifications.

\- Enhanced analytics and downloadable reports.

\- Expanded recruitment fraud detection rules.



14\. Project Documentation



| Document | Description |

|---|---|

| BRD.docx | Business requirements and project scope |

| ARCHITECTURE.md | Technical architecture documentation |

| System_Architecture.png | System architecture diagram |

| evidence/ | Application screenshots and evidence checklist |



15\. Repository Information



\*\*Project Name:\*\* CareerShield AI



\*\*Organization:\*\* Mouritech



\*\*Project Category:\*\* Artificial Intelligence | Web Application | Recruitment Risk Analysis



\*\*GitHub Repository:\*\*  

https://github.com/venneladevireddy10-pixel/CareerShield_AI







\*\*CareerShield AI\*\*  

\*Supporting safer and more informed recruitment decisions.\*


