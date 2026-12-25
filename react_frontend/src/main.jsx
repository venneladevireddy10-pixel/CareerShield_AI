
import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';

import {
    JobUrlTemplate,
    RecentJobsTemplate
} from './templates/JobSources';

import {
    SidebarTemplate,
    PageHeaderTemplate,
    MetricTemplate,
    RiskBadgeTemplate,
    EmptyStateTemplate
} from './templates';

import {
    LayoutDashboard,
    Search,
    MessageSquare,
    ChartNoAxesCombined,
    Files,
    AlertTriangle,
    Download
} from 'lucide-react';

import {
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Tooltip,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    AreaChart,
    Area,
    Legend
} from 'recharts';

import './style.css';

const colors = {
    Low: '#29d6b0',
    Medium: '#ffbe5b',
    High: '#ff647c'
};

function App() {

    const [token, setToken] = useState(
        sessionStorage.getItem('cs_token') || ''
    );

    const [name, setName] = useState(
        sessionStorage.getItem('cs_name') || ''
    );

    const [register, setRegister] = useState(false);

    const [authLoading, setAuthLoading] = useState(false);

    const [auth, setAuth] = useState({
        name: '',
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [page, setPage] = useState('Overview');
    const [records, setRecords] = useState([]);
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(false);

    const [job, setJob] = useState({
        job_title: '',
        company_name: '',
        job_text: '',
        source: 'Manual'
    });

    const [result, setResult] = useState(null);
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [riskFilter, setRiskFilter] = useState('All');
    const [search, setSearch] = useState('');

    // API REQUEST HANDLER
    async function request(path, options = {}) {

        const response = await fetch('/api' + path, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...(token
                    ? { Authorization: 'Bearer ' + token }
                    : {}),
                ...options.headers
            }
        });

        const raw = await response.text();

        let data = {};

        try {
            data = raw ? JSON.parse(raw) : {};
        } catch {
            throw new Error(
                `Server returned ${response.status}: ${raw.slice(0, 300)}`
            );
        }

        if (!response.ok) {

            if (response.status === 401 && path !== '/auth/login') {
                sessionStorage.removeItem('cs_token');
                sessionStorage.removeItem('cs_name');
                setToken('');
                setName('');
                throw new Error('Session expired. Please login again.');
            }

            throw new Error(
                typeof data.detail === 'string'
                    ? data.detail
                    : `Request failed (${response.status})`
            );
        }

        return data;
    }

    // LOGIN AND REGISTRATION
    async function authSubmit(e) {

        if (e) e.preventDefault();

        if (authLoading) return;

        setError('');

        if (!auth.email.trim() || !auth.password) {
            setError('Please enter your email and password.');
            return;
        }

        if (register && !auth.name.trim()) {
            setError('Please enter your full name.');
            return;
        }

        if (auth.password.length < 8) {
            setError('Password must contain at least 8 characters.');
            return;
        }

        setAuthLoading(true);

        try {

            if (register) {

                await request('/auth/register', {
                    method: 'POST',
                    body: JSON.stringify({
                        name: auth.name.trim(),
                        email: auth.email.trim(),
                        password: auth.password
                    })
                });

                setRegister(false);

                setAuth({
                    name: '',
                    email: auth.email.trim(),
                    password: ''
                });

                setError('Account created successfully. Please sign in.');

                return;
            }

            const response = await request('/auth/login', {
                method: 'POST',
                body: JSON.stringify({
                    email: auth.email.trim(),
                    password: auth.password
                })
            });

            if (!response.access_token) {
                throw new Error('Login failed: access token not received.');
            }

            sessionStorage.setItem('cs_token', response.access_token);
            sessionStorage.setItem(
                'cs_name',
                response.name || auth.email.trim()
            );

            setName(response.name || auth.email.trim());
            setToken(response.access_token);
            setError('');

        } catch (err) {

            setError(
                err.message || 'Unable to sign in. Please try again.'
            );

        } finally {
            setAuthLoading(false);
        }
    }

    // LOAD DASHBOARD AND HISTORY
    async function load() {

        try {

            const [historyData, dashboardData] =
                await Promise.all([
                    request('/history'),
                    request('/dashboard')
                ]);

            setRecords(
                Array.isArray(historyData) ? historyData : []
            );

            setDashboard(dashboardData);

        } catch (err) {
            setError(err.message);
        }
    }

    useEffect(() => {

        if (token) {
            load();
        }

    }, [token, page]);

    // LOGOUT
    function logout() {

        sessionStorage.removeItem('cs_token');
        sessionStorage.removeItem('cs_name');

        setToken('');
        setName('');
        setRecords([]);
        setResult(null);
        setDashboard(null);
        setError('');
        setAnswer('');
    }

    // MANUAL JOB ANALYSIS
    async function analyze(e) {

        e.preventDefault();

        setLoading(true);
        setError('');

        try {

            const response = await request('/analyze', {
                method: 'POST',
                body: JSON.stringify(job)
            });

            setResult(response);

            await load();

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    // ANALYZE FETCHED JOB
    async function analyzeFetchedJob(item) {

        setError('');
        setLoading(true);

        try {

            const response = await request('/analyze', {
                method: 'POST',
                body: JSON.stringify({
                    job_title: item.job_title || '',
                    company_name: item.company_name || '',
                    job_text: item.job_text || '',
                    source_url: item.source_url || '',
                    source: item.source || 'Remotive',
                    posted_at: item.posted_at || '',
                    location: item.location || ''
                })
            });

            setResult(response);

            setJob({
                job_title: item.job_title || '',
                company_name: item.company_name || '',
                job_text: item.job_text || '',
                source: item.source || 'Remotive'
            });

            setPage('Job Investigation');

            await load();

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    // AI ASSISTANT
    async function chat(e) {

        e.preventDefault();

        if (!question.trim()) return;

        setLoading(true);
        setError('');

        try {

            const response = await request('/chat', {
                method: 'POST',
                body: JSON.stringify({
                    question,
                    analysis_id: result?.analysis_id || ''
                })
            });

            setAnswer(response.answer);

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    // FILTERED RECORDS
    const filtered = records.filter(record => {

        const matchesRisk =
            riskFilter === 'All' ||
            record.risk_label === riskFilter;

        const matchesSearch = [
            record.job_title || '',
            record.company_name || ''
        ].join(' ').toLowerCase().includes(search.toLowerCase());

        return matchesRisk && matchesSearch;
    });

    // CSV EXPORT
    function exportCsv() {

        const cols = [
            'analysis_id',
            'created_at',
            'job_title',
            'company_name',
            'score',
            'risk_label',
            'verdict'
        ];

        const rows = [
            cols,
            ...filtered.map(record =>
                cols.map(column => record[column] ?? '')
            )
        ];

        const csv = '\uFEFF' + rows.map(row =>
            row.map(value =>
                '"' + String(value).replaceAll('"', '""') + '"'
            ).join(',')
        ).join('\r\n');

        const url = URL.createObjectURL(
            new Blob([csv], { type: 'text/csv;charset=utf-8;' })
        );

        const link = document.createElement('a');

        link.href = url;
        link.download = 'careershield_records.csv';
        link.click();

        URL.revokeObjectURL(url);
    }

    // TOTAL DASHBOARD COUNTS
    const totalInvestigations = records.length;

    const totalHigh = records.filter(
        record => record.risk_label === 'High'
    ).length;

    const totalMedium = records.filter(
        record => record.risk_label === 'Medium'
    ).length;

    const totalLow = records.filter(
        record => record.risk_label === 'Low'
    ).length;

    // FILTERED COUNTS
    const count = key =>
        filtered.filter(record => record.risk_label === key).length;

    const avg = filtered.length
        ? filtered.reduce(
            (sum, record) => sum + Number(record.score || 0),
            0
        ) / filtered.length
        : 0;

    const pie = ['Low', 'Medium', 'High'].map(key => ({
        name: key,
        value: count(key)
    }));

    // WARNING PATTERNS
    const patternCounts = {};

    filtered.forEach(record => {

        try {

            const indicators = Array.isArray(record.indicators)
                ? record.indicators
                : JSON.parse(record.indicators || '[]');

            indicators.forEach(item => {

                patternCounts[item.description] =
                    (patternCounts[item.description] || 0) + 1;

            });

        } catch {
            // Ignore invalid stored indicator data.
        }
    });

    const patterns = Object.entries(patternCounts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);

    // DAILY ACTIVITY
    const daily = {};

    filtered.forEach(record => {

        const day = String(record.created_at || '').slice(0, 10);

        if (day) {
            daily[day] = (daily[day] || 0) + 1;
        }
    });

    const trends = Object.entries(daily)
        .sort()
        .map(([date, count]) => ({ date, count }));

    // LOGIN SCREEN
    if (!token) {

        return (
            <div className="authPage">

                <div className="authCard">

                    <img
                        src="/mouritech-logo.png"
                        alt="Mouritech logo"
                    />

                    <div className="eyebrow">
                        SECURE CAREER INTELLIGENCE
                    </div>

                    <h1>Welcome to CareerShield AI</h1>

                    <p>
                        Identify recruitment warning signs with clarity.
                    </p>

                    <form
                        onSubmit={authSubmit}
                        noValidate
                    >

                        {register && (
                            <label>
                                Full name

                                <input
                                    required
                                    type="text"
                                    value={auth.name}
                                    onChange={e =>
                                        setAuth({
                                            ...auth,
                                            name: e.target.value
                                        })
                                    }
                                />
                            </label>
                        )}

                        <label>
                            Email address

                            <input
                                required
                                type="email"
                                value={auth.email}
                                onChange={e =>
                                    setAuth({
                                        ...auth,
                                        email: e.target.value
                                    })
                                }
                                placeholder="Enter your email"
                            />
                        </label>

                        <label>
                            Password

                            <input
                                required
                                type="password"
                                minLength={8}
                                value={auth.password}
                                onChange={e =>
                                    setAuth({
                                        ...auth,
                                        password: e.target.value
                                    })
                                }
                                placeholder="Enter your password"
                            />
                        </label>

                        <button
                            type="button"
                            className="primary"
                            disabled={authLoading}
                            onClick={authSubmit}
                        >
                            {authLoading
                                ? 'Please wait...'
                                : register
                                    ? 'Create account'
                                    : 'Sign in securely'}
                        </button>

                    </form>

                    {error && (
                        <div className="notice">
                            {error}
                        </div>
                    )}

                    <button
                        type="button"
                        className="link"
                        disabled={authLoading}
                        onClick={() => {
                            setRegister(!register);
                            setError('');
                            setAuth({
                                name: '',
                                email: auth.email,
                                password: ''
                            });
                        }}
                    >
                        {register
                            ? 'Already registered? Sign in'
                            : 'New user? Create account'}
                    </button>

                </div>
            </div>
        );
    }

    const menus = [
        ['Overview', LayoutDashboard],
        ['Latest Job Postings', Files],
        ['Job URL Investigation', Search],
        ['Job Investigation', Search],
        ['AI Assistant', MessageSquare],
        ['Threat Analytics', ChartNoAxesCombined],
        ['Investigation Records', Files]
    ];

    // MAIN DASHBOARD
    return (

        <div className="shell">

            <SidebarTemplate
                menus={menus}
                active={page}
                onNavigate={label => {
                    setPage(label);
                    setError('');
                }}
                name={name}
                onLogout={logout}
            />

            <main>

                <PageHeaderTemplate
                    title={
                        page === 'Overview'
                            ? 'Security Command Center'
                            : page
                    }
                />

                {error && (
                    <div className="notice">{error}</div>
                )}

                {(page === 'Overview' ||
                    page === 'Threat Analytics') && (

                    <>

                        <div className="metrics">

                            <MetricTemplate
                                label="Total investigations"
                                value={totalInvestigations}
                                description="All saved assessments"
                            />

                            <MetricTemplate
                                label="High-risk alerts"
                                value={totalHigh}
                                description="Require review"
                                tone="red"
                            />

                            <MetricTemplate
                                label="Average risk score"
                                value={avg.toFixed(1) + '/100'}
                                description="Based on selected records"
                            />

                            <MetricTemplate
                                label="Low-risk share"
                                value={
                                    (totalInvestigations
                                        ? (
                                            totalLow /
                                            totalInvestigations * 100
                                        ).toFixed(1)
                                        : '0.0'
                                    ) + '%'
                                }
                                description="Not verified safe"
                                tone="green"
                            />

                        </div>

                        <div className="filters">

                            <label>
                                Risk level

                                <select
                                    value={riskFilter}
                                    onChange={e =>
                                        setRiskFilter(e.target.value)
                                    }
                                >
                                    {['All', 'Low', 'Medium', 'High'].map(key => (
                                        <option key={key}>{key}</option>
                                    ))}
                                </select>
                            </label>

                            <label>
                                Company or job search

                                <input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Search saved records"
                                />
                            </label>

                        </div>

                        <div className="grid2">

                            <section className="panel">

                                <h2>Risk distribution</h2>

                                {filtered.length ? (

                                    <ResponsiveContainer width="100%" height={270}>

                                        <PieChart>

                                            <Pie
                                                data={pie}
                                                dataKey="value"
                                                nameKey="name"
                                                innerRadius={72}
                                                outerRadius={100}
                                                paddingAngle={4}
                                            >

                                                {pie.map(item => (
                                                    <Cell
                                                        key={item.name}
                                                        fill={colors[item.name]}
                                                    />
                                                ))}

                                            </Pie>

                                            <Tooltip />
                                            <Legend />

                                        </PieChart>

                                    </ResponsiveContainer>

                                ) : (
                                    <EmptyStateTemplate>
                                        No investigations yet
                                    </EmptyStateTemplate>
                                )}

                            </section>

                            <section className="panel">

                                <h2>Most common warning signs</h2>

                                {patterns.length ? (

                                    <ResponsiveContainer width="100%" height={270}>

                                        <BarChart
                                            data={patterns.slice(0, 5)}
                                            layout="vertical"
                                            margin={{ left: 20, right: 20 }}
                                        >

                                            <CartesianGrid strokeDasharray="3 3" />

                                            <XAxis type="number" />

                                            <YAxis
                                                type="category"
                                                dataKey="name"
                                                width={140}
                                            />

                                            <Tooltip />

                                            <Bar
                                                dataKey="count"
                                                fill="#778dff"
                                                radius={[0, 6, 6, 0]}
                                            />

                                        </BarChart>

                                    </ResponsiveContainer>

                                ) : (
                                    <EmptyStateTemplate>
                                        No detected indicators
                                    </EmptyStateTemplate>
                                )}

                            </section>

                        </div>

                        <div className="grid2">

                            <section className="panel">

                                <h2>Investigation activity</h2>

                                {trends.length ? (

                                    <ResponsiveContainer width="100%" height={260}>

                                        <AreaChart data={trends}>

                                            <CartesianGrid strokeDasharray="3 3" />

                                            <XAxis dataKey="date" />

                                            <YAxis allowDecimals={false} />

                                            <Tooltip />

                                            <Area
                                                type="monotone"
                                                dataKey="count"
                                                stroke="#5dd8c4"
                                                fill="#1d655f"
                                            />

                                        </AreaChart>

                                    </ResponsiveContainer>

                                ) : (
                                    <EmptyStateTemplate>
                                        No activity yet
                                    </EmptyStateTemplate>
                                )}

                            </section>

                            <section className="panel">

                                <h2>Security insights</h2>

                                <div className="insight">

                                    <AlertTriangle size={22} />

                                    <p>
                                        {totalHigh} out of {totalInvestigations}
                                        {' '}total postings are labeled high risk.
                                    </p>

                                </div>

                                <p>
                                    Risk scores represent configured warning signs,
                                    not verified fraud probabilities. Independently
                                    check employer details before applying.
                                </p>

                                <div className="legend">

                                    {[
                                        { name: 'Low', value: totalLow },
                                        { name: 'Medium', value: totalMedium },
                                        { name: 'High', value: totalHigh }
                                    ].map(item => (
                                        <span key={item.name}>
                                            <i style={{
                                                background: colors[item.name]
                                            }} />
                                            {item.name}: {item.value}
                                        </span>
                                    ))}

                                </div>

                            </section>

                        </div>

                    </>
                )}

                {page === 'Latest Job Postings' && (

                    <RecentJobsTemplate
                        request={request}
                        onAnalyze={analyzeFetchedJob}
                    />

                )}

                {page === 'Job URL Investigation' && (

                    <JobUrlTemplate
                        request={request}
                        onAnalyze={analyzeFetchedJob}
                    />

                )}

                {page === 'Job Investigation' && (

                    <div className="grid2 investigation">

                        <section className="panel">

                            <h2>Analyze a job offer</h2>

                            <p>
                                Paste the recruitment advertisement.
                                Do not include passwords, OTPs or bank details.
                            </p>

                            <form onSubmit={analyze}>

                                <label>
                                    Job title

                                    <input
                                        value={job.job_title}
                                        onChange={e =>
                                            setJob({
                                                ...job,
                                                job_title: e.target.value
                                            })
                                        }
                                        placeholder="e.g. Data Analyst"
                                    />
                                </label>

                                <label>
                                    Company name

                                    <input
                                        value={job.company_name}
                                        onChange={e =>
                                            setJob({
                                                ...job,
                                                company_name: e.target.value
                                            })
                                        }
                                        placeholder="Enter employer name"
                                    />
                                </label>

                                <label>
                                    Job advertisement

                                    <textarea
                                        required
                                        rows={9}
                                        value={job.job_text}
                                        onChange={e =>
                                            setJob({
                                                ...job,
                                                job_text: e.target.value
                                            })
                                        }
                                        placeholder="Paste job description here"
                                    />

                                </label>

                                <button
                                    type="submit"
                                    className="primary"
                                    disabled={loading}
                                >
                                    {loading
                                        ? 'Analyzing...'
                                        : 'Run risk investigation'}
                                </button>

                            </form>

                        </section>

                        <section className="panel">

                            <h2>Investigation report</h2>

                            {result ? (

                                <>

                                    <div className="score">

                                        <strong>
                                            {result.score}
                                            <small>/100</small>
                                        </strong>

                                        <RiskBadgeTemplate
                                            level={result.risk_label}
                                        />

                                    </div>

                                    <h3>Verdict</h3>

                                    <div className="indicator">

                                        <strong>
                                            {result.verdict || 'Inconclusive'}
                                        </strong>

                                        <p>
                                            {result.verification_status ||
                                                'Not independently verified'}
                                        </p>

                                    </div>

                                    <p>{result.explanation}</p>

                                    <h3>Detected warning signs</h3>

                                    {result.indicators?.length ? (

                                        result.indicators.map(item => (

                                            <div
                                                className="indicator"
                                                key={item.code}
                                            >

                                                <strong>
                                                    {item.description}
                                                </strong>

                                                <small>
                                                    Matched: {item.evidence}
                                                    {' '}• Weight: {item.weight}
                                                </small>

                                            </div>

                                        ))

                                    ) : (

                                        <div className="notice">
                                            No configured warning signs found.
                                            This is not proof of safety.
                                        </div>

                                    )}

                                    <h3>Recommended actions</h3>

                                    <ul>
                                        <li>Check the official employer website.</li>
                                        <li>Never pay recruitment fees.</li>
                                        <li>Do not share passwords or OTPs.</li>
                                        <li>Confirm the recruiter independently.</li>
                                    </ul>

                                    <div className="success">
                                        Saved to Excel
                                    </div>

                                </>

                            ) : (

                                <div className="empty">
                                    Submit a job advertisement to see the report.
                                </div>

                            )}

                        </section>

                    </div>

                )}

                {page === 'AI Assistant' && (

                    <section className="panel chatPanel">

                        <h2>AI Career Safety Assistant</h2>

                        <p>
                            Ask about recruitment risks or your latest investigation.
                        </p>

                        <form onSubmit={chat}>

                            <label>
                                Your question

                                <textarea
                                    rows={4}
                                    value={question}
                                    onChange={e => setQuestion(e.target.value)}
                                    placeholder="Why are registration fees suspicious?"
                                    required
                                />

                            </label>

                            <button
                                type="submit"
                                className="primary"
                                disabled={loading}
                            >
                                {loading ? 'Thinking...' : 'Ask assistant'}
                            </button>

                        </form>

                        {answer && (

                            <div className="chatAnswer">

                                <strong>Assistant response</strong>
                                <p>{answer}</p>

                            </div>

                        )}

                        <small>
                            Ollama must be running for generated AI responses.
                            Otherwise the backend provides fallback safety guidance.
                        </small>

                    </section>

                )}

                {page === 'Investigation Records' && (

                    <section className="panel">

                        <div className="row">

                            <h2>Saved investigations</h2>

                            <button
                                type="button"
                                className="secondary"
                                onClick={exportCsv}
                            >
                                <Download size={16} />
                                Export CSV
                            </button>

                        </div>

                        <div className="filters">

                            <label>
                                Risk level

                                <select
                                    value={riskFilter}
                                    onChange={e =>
                                        setRiskFilter(e.target.value)
                                    }
                                >
                                    {['All', 'Low', 'Medium', 'High'].map(key => (
                                        <option key={key}>{key}</option>
                                    ))}
                                </select>

                            </label>

                            <label>
                                Search

                                <input
                                    value={search}
                                    onChange={e => setSearch(e.target.value)}
                                    placeholder="Company or title"
                                />

                            </label>

                        </div>

                        <div className="tableWrap">

                            <table>

                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Job title</th>
                                        <th>Company</th>
                                        <th>Score</th>
                                        <th>Risk</th>
                                        <th>Verdict</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {filtered.map(record => (

                                        <tr key={record.analysis_id}>

                                            <td>
                                                {String(record.created_at || '').slice(0, 16)}
                                            </td>

                                            <td>
                                                {record.job_title || 'Not provided'}
                                            </td>

                                            <td>
                                                {record.company_name || 'Not provided'}
                                            </td>

                                            <td>{record.score}/100</td>

                                            <td>
                                                <span className={
                                                    'pill ' +
                                                    String(record.risk_label).toLowerCase()
                                                }>
                                                    {record.risk_label}
                                                </span>
                                            </td>

                                            <td>
                                                {record.verdict || 'Inconclusive'}
                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                            {!filtered.length && (
                                <EmptyStateTemplate>
                                    No matching records
                                </EmptyStateTemplate>
                            )}

                        </div>

                    </section>

                )}

                <footer>
                    CareerShield AI • Mouritech branding • Warning-sign screening
                    only, not proof of fraud or safety
                </footer>

            </main>

        </div>
    );
}

createRoot(
    document.getElementById('root')
).render(<App />);
