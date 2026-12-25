# **CareerShield AI**

## **PROJECT OVERVIEW**

CareerShield AI is an AI-assisted job verification platform designed to help job seekers identify suspicious job opportunities. Users can submit a job URL or job description, and the system analyzes the available information to identify potential warning signs.

The application provides a professional dashboard to view job analysis results, risk levels, investigation history, latest job postings, and an AI assistant.

## **BUSINESS PROBLEM**

Many job seekers come across suspicious job postings on online platforms. Some fraudulent recruiters may ask for registration fees, personal credentials, OTPs, or payments by promising guaranteed employment.

It can be difficult for job seekers to identify these warning signs manually. CareerShield AI helps users examine job information and understand possible risks before proceeding.

## **PROJECT OBJECTIVES**

Identify suspicious job postings.

Analyze job descriptions and publicly accessible job URLs.

Detect warning signs such as upfront fees, credential requests, unrealistic guarantees, and urgency.

Display risk levels with clear explanations.

Maintain investigation records.

Provide an AI assistant for job-related queries.

Display recent job opportunities through available public sources.

## **APPLICATION MODULES**

### **USER AUTHENTICATION**

Users can register and log in to access the application securely.

### **DASHBOARD**

Displays an overview of job investigations, risk analysis information, and application statistics.

### **LATEST JOB POSTINGS**

Displays recently available job opportunities retrieved through supported public job sources.

### **JOB URL INVESTIGATION**

Users can enter a job URL to retrieve publicly accessible job information for analysis.

### **JOB INVESTIGATION**

Users can submit job descriptions and receive a risk assessment with warning signs and explanations.

### **RISK ANALYSIS**

The system evaluates job information using predefined rules and assigns a risk score and risk category.

### **AI ASSISTANT**

Provides an interface where users can ask questions related to job opportunities and job safety.

### **INVESTIGATION RECORDS**

Stores previous job investigations in an Excel workbook for future reference.

### **THREAT ANALYTICS**

Displays visual insights about investigated jobs and their risk categories.

## **TECHNOLOGY STACK**

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend development server |
| HTML, CSS, JavaScript | User interface |
| Python | Backend programming |
| FastAPI | REST API development |
| Pydantic | Data validation |
| Pandas | Data processing |
| Excel | Investigation record storage |
| SQLite | User authentication storage |
| Recharts | Dashboard charts |
| Lucide React | Icons |
| Remotive Public API | Latest job postings |
| Ollama | Local AI assistant integration, when configured |
| Git | Version control |
| GitHub | Source code management |

## **SYSTEM ARCHITECTURE**

The application follows a frontend and backend architecture.

React.js provides the user interface. FastAPI handles API requests and application logic. The analysis module evaluates job information using predefined risk detection rules. Pandas manages investigation records in Excel, while SQLite stores user authentication information.

**System Architecture Diagram**

![System Architecture](System_Architecture.png)

## **APPLICATION WORKFLOW**

User Registration and Login

User enters a job URL or job description.

Backend receives the submitted information.

Job information is retrieved when publicly accessible.

Risk analysis rules examine the available information.

The system calculates a risk score and assigns a risk category.

The result is returned to the React dashboard.

Investigation details are stored for future reference.

## **RISK ANALYSIS METHODOLOGY**

CareerShield AI uses predefined rules to identify suspicious job-related warning signs.

| Warning Sign | Score |
|---|---:|
| Upfront Fee Request | 35 |
| Credentials or OTP Request | 35 |
| Guaranteed Job Selection | 15 |
| Unrealistic Salary | 10 |
| Urgent Payment or Action | 10 |
| Off-Platform Communication | 10 |

### **RISK CATEGORIES**

Low Risk: Score below 25

Medium Risk: Score from 25 to 49

High Risk: Score 50 or above

The risk score represents detected warning signs. It does not prove that a job is fraudulent or represent a verified probability of fraud.

## **APPLICATION SCREENSHOTS**

### **LOGIN PAGE**

![Login Page](evidence/01_Login_Page.png.png)

### **DASHBOARD**

![Dashboard](evidence/02_Dashboard.png.png)

![Dashboard Overview](evidence/02_Dashboard_02.png.png)

### **LATEST JOB POSTINGS**

![Latest Job Postings](evidence/03_Latest_Job_Postings.png.png)

### **JOB URL INVESTIGATION**

![Job URL Investigation](evidence/04_Job_URL_Investigation.png.png)

### **JOB INVESTIGATION RESULT**

![Job Investigation Result](evidence/05_Job_Investigation_Result.png.png)

### **RISK ANALYSIS**

![Risk Analysis](evidence/06_Risk_Analysis.png.png)

![Risk Analysis Details](evidence/06_Risk_Analysis_02.png.png)

### **AI ASSISTANT**

![AI Assistant](evidence/07_AI_Assistant.png.png)

![AI Assistant Conversation](evidence/07_AI_Assistant_02.png.png)

### **INVESTIGATION RECORDS**

![Investigation Records](evidence/08_Investigation_Records.png.png)

![Investigation Records Details](evidence/08_Investigation_Records_02.png.png)

## **PROJECT DIRECTORY STRUCTURE**

```text
CareerShield_AI/
    backend/
        main.py
        auth.py
        job_sources.py
        scoring.py
        storage.py

    react_frontend/
        src/
            main.jsx
            style.css
            templates/

    data/
        careershield_records.xlsx

    evidence/
        Application screenshots
        EVIDENCE_CHECKLIST.md

    BRD.docx
    ARCHITECTURE.md
    System_Architecture.png
    README.md
    requirements.txt
    .gitignore
```

## **INSTALLATION AND EXECUTION**

### **PREREQUISITES**

Python installed

Node.js and npm installed

Git installed

### **BACKEND SETUP**

Open PowerShell and navigate to the project folder.

```powershell
cd C:\Users\vennelad\Documents\CareerShield_AI
```

Install Python dependencies.

```powershell
py -m pip install -r requirements.txt
```

Start the backend server.

```powershell
py -m uvicorn backend.main:app --reload --host 127.0.0.1 --port 8000
```

Backend URL:

http://127.0.0.1:8000/

### **FRONTEND SETUP**

Open another PowerShell terminal.

```powershell
cd C:\Users\vennelad\Documents\CareerShield_AI\react_frontend
```

Install frontend dependencies.

```powershell
npm install
```

Start the frontend application.

```powershell
npm run dev
```

Frontend URL:

http://127.0.0.1:5173/

## **DATA MANAGEMENT**

Excel is used to maintain job investigation records and chat history.

SQLite is used to store user authentication information.

The Excel workbook contains investigation-related records and supporting rule information.

Local database and data files are excluded from GitHub using `.gitignore`.

## **LIMITATIONS AND CONSIDERATIONS**

Job URL extraction depends on public website accessibility.

Some websites may restrict automated access or require login.

The application does not bypass CAPTCHA, login restrictions, or website security controls.

Risk results are based on predefined rules and available job information. Users should independently verify recruiters and employers before making payments or sharing personal information.

## **FUTURE ENHANCEMENTS**

Integration with additional trusted job portals.

Advanced machine learning-based fraud detection.

Improved recruiter and company verification.

More comprehensive threat analytics.

Additional AI-powered investigation capabilities.

## **PROJECT DOCUMENTATION**

Business Requirements Document: `BRD.docx`

System Architecture Document: `ARCHITECTURE.md`

System Architecture Diagram: `System_Architecture.png`

Application Evidence: `evidence/`

## **REPOSITORY INFORMATION**

GitHub Repository:

https://github.com/venneladevireddy10-pixel/CareerShield_AI

Project Name: CareerShield AI

Project Type: AI-Assisted Job Verification and Risk Analysis Platform