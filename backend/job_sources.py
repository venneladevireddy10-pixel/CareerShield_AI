
"""Public, permission-aware job retrieval.
No login/CAPTCHA bypass. Remotive URLs use its public API.
"""

import re
import json
import time
import html
from datetime import datetime, timezone, timedelta
from urllib.parse import urlparse, urlencode
from html.parser import HTMLParser

import requests
from fastapi import HTTPException


ALLOWED = {
    'www.linkedin.com': 'LinkedIn',
    'linkedin.com': 'LinkedIn',
    'www.naukri.com': 'Naukri',
    'naukri.com': 'Naukri',
    'remotive.com': 'Remotive',
    'www.remotive.com': 'Remotive'
}

CACHE = {'at': 0, 'jobs': []}

HEADERS = {
    'User-Agent': 'CareerShieldAI/1.0 (public job metadata reader)'
}

REMOTIVE_API = 'https://remotive.com/api/remote-jobs'


# -------------------- HTML EXTRACTION --------------------

class Extractor(HTMLParser):

    def __init__(self):
        super().__init__()
        self.scripts = []
        self.in_ld = False
        self.parts = []
        self.title = ''
        self.in_title = False

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)

        if (
            tag == 'script'
            and attrs.get('type', '').lower() == 'application/ld+json'
        ):
            self.in_ld = True
            self.parts = []

        if tag == 'title':
            self.in_title = True

    def handle_data(self, data):
        if self.in_ld:
            self.parts.append(data)

        if self.in_title:
            self.title += data

    def handle_endtag(self, tag):
        if tag == 'script' and self.in_ld:
            self.scripts.append(''.join(self.parts))
            self.in_ld = False

        if tag == 'title':
            self.in_title = False


# -------------------- HELPERS --------------------

def flatten_jsonld(node):

    if isinstance(node, list):
        for item in node:
            yield from flatten_jsonld(item)

    elif isinstance(node, dict):

        node_type = node.get('@type')

        if (
            node_type == 'JobPosting'
            or (
                isinstance(node_type, list)
                and 'JobPosting' in node_type
            )
        ):
            yield node

        if '@graph' in node:
            yield from flatten_jsonld(node['@graph'])


def clean(value):
    if value is None:
        return ''

    if isinstance(value, (dict, list)):
        return ''

    return re.sub(
        r'\s+',
        ' ',
        html.unescape(
            re.sub(r'<[^>]+>', ' ', str(value))
        )
    ).strip()


def safe_date(value):
    return str(value or '')


# -------------------- URL VALIDATION --------------------

def validate_url(url):

    if not isinstance(url, str) or not url.strip() or len(url) > 1500:
        raise HTTPException(422, 'Invalid or excessively long URL.')

    try:
        parsed = urlparse(url.strip())
        hostname = parsed.hostname

        if (
            parsed.scheme.lower() != 'https'
            or hostname not in ALLOWED
            or parsed.username
            or parsed.password
            or parsed.port
        ):
            raise HTTPException(
                422,
                'Use a public HTTPS LinkedIn, Naukri or Remotive job URL.'
            )

        if not parsed.path or parsed.path == '/':
            raise HTTPException(
                422,
                'Please provide an individual job listing URL.'
            )

        return ALLOWED[hostname]

    except ValueError:
        raise HTTPException(422, 'Invalid URL.')


# -------------------- REMOTIVE PUBLIC API --------------------

def get_remotive_jobs():

    now = time.time()

    if CACHE['jobs'] and now - CACHE['at'] <= 21600:
        return CACHE['jobs']

    try:
        response = requests.get(
            REMOTIVE_API,
            timeout=15,
            headers=HEADERS
        )

        response.raise_for_status()
        data = response.json()

        if not isinstance(data, dict):
            raise ValueError('Invalid API response.')

        jobs = data.get('jobs', [])

        if not isinstance(jobs, list):
            raise ValueError('Invalid jobs data.')

        jobs = [
            job for job in jobs
            if isinstance(job, dict)
        ]

        CACHE.update(at=now, jobs=jobs)

        return jobs

    except (requests.RequestException, ValueError) as exc:

        if CACHE['jobs']:
            return CACHE['jobs']

        raise HTTPException(
            503,
            'Remotive public job API is unavailable. Please try again later.'
        ) from exc


def normalize_job_url(url):

    try:
        parsed = urlparse(str(url or ''))
        return (
            (parsed.hostname or '').lower(),
            parsed.path.rstrip('/').lower()
        )
    except ValueError:
        return '', ''


def find_remotive_job(url):

    jobs = get_remotive_jobs()

    requested_host, requested_path = normalize_job_url(url)
    requested_id = re.search(r'-(\d+)/?$', requested_path)

    for job in jobs:

        job_url = job.get('url', '')
        job_host, job_path = normalize_job_url(job_url)

        if (
            requested_host == job_host
            and requested_path == job_path
        ):
            return job

        if (
            requested_id
            and str(job.get('id', '')) == requested_id.group(1)
        ):
            return job

    return None


def remotive_job_preview(job, original_url):

    if not isinstance(job, dict):
        raise HTTPException(422, 'Invalid job information received.')

    description = clean(job.get('description', ''))

    if len(description) < 35:
        raise HTTPException(
            422,
            'The public API did not provide a usable job description.'
        )

    return {
        'source': 'Remotive',
        'source_url': job.get('url') or original_url,
        'job_title': clean(job.get('title', ''))[:250],
        'company_name': clean(job.get('company_name', ''))[:250],
        'job_text': description[:18000],
        'location': clean(
            job.get('candidate_required_location', 'Remote')
        ),
        'posted_at': safe_date(job.get('publication_date')),
        'salary': clean(job.get('salary', '')),
        'retrieval': 'Remotive public API',
        'extraction_status': 'Public API metadata retrieved',
        'attribution': 'Job listing from Remotive.com'
    }


# -------------------- JOB URL PREVIEW --------------------

def preview_url(url):

    source = validate_url(url)

    if source == 'Remotive':

        job = find_remotive_job(url)

        if job:
            return remotive_job_preview(job, url)

    try:
        response = requests.get(
            url,
            timeout=12,
            allow_redirects=False,
            headers=HEADERS
        )

    except requests.RequestException as exc:
        raise HTTPException(
            502,
            'Job page could not be reached. Paste the description instead.'
        ) from exc

    if response.status_code in (301, 302, 303, 307, 308):
        raise HTTPException(
            422,
            'The job page redirected. Open its final public job URL and try again.'
        )

    if response.status_code != 200:
        raise HTTPException(
            422,
            'This site did not allow public retrieval. Paste the description instead.'
        )

    content_type = response.headers.get('Content-Type', '').lower()

    if 'text/html' not in content_type:
        raise HTTPException(
            422,
            'The URL did not return a public HTML job page.'
        )

    if len(response.content) > 2_000_000:
        raise HTTPException(
            422,
            'Job page is too large to process safely.'
        )

    try:
        parser = Extractor()
        parser.feed(response.text)

        for raw in parser.scripts:

            try:
                documents = list(
                    flatten_jsonld(json.loads(raw))
                )
            except (ValueError, TypeError):
                continue

            for job in documents:

                org = job.get('hiringOrganization') or {}
                if not isinstance(org, dict):
                    org = {}

                location = job.get('jobLocation') or {}

                if isinstance(location, list):
                    location = location[0] if location else {}

                address = (
                    location.get('address', {})
                    if isinstance(location, dict)
                    else {}
                )

                if not isinstance(address, dict):
                    address = {}

                description = clean(job.get('description'))[:18000]

                if len(description) < 35:
                    continue

                return {
                    'source': source,
                    'source_url': url,
                    'job_title': clean(job.get('title'))[:250],
                    'company_name': clean(org.get('name'))[:250],
                    'job_text': description,
                    'location': clean(
                        address.get('addressLocality')
                    ),
                    'posted_at': safe_date(job.get('datePosted')),
                    'retrieval': 'Public JobPosting structured metadata',
                    'extraction_status': 'Public metadata retrieved'
                }

    except Exception as exc:
        raise HTTPException(
            422,
            'Unable to read this public job page. Please paste the job description.'
        ) from exc

    raise HTTPException(
        422,
        'No public job description metadata available. '
        'The listing may be expired, unavailable or blocked. '
        'Please paste the job text instead.'
    )


# -------------------- RECENT JOBS --------------------

def recent_jobs(query='', days=7, limit=20):

    try:
        days = max(1, min(int(days), 30))
        limit = max(1, min(int(limit), 100))
    except (ValueError, TypeError):
        raise HTTPException(422, 'Invalid days or limit value.')

    query = str(query or '').strip().lower()
    jobs = get_remotive_jobs()

    cutoff = (
        datetime.now(timezone.utc)
        - timedelta(days=days)
    )

    results = []

    for job in jobs:

        date = safe_date(job.get('publication_date'))

        try:
            posted = datetime.fromisoformat(
                date.replace('Z', '+00:00')
            )

            if posted.tzinfo is None:
                posted = posted.replace(tzinfo=timezone.utc)

            if posted < cutoff:
                continue

        except (ValueError, TypeError):
            continue

        job_text = clean(job.get('description'))

        searchable = (
            clean(job.get('title'))
            + ' '
            + job_text
            + ' '
            + clean(job.get('company_name'))
        ).lower()

        if query and query not in searchable:
            continue

        results.append({
            'source': 'Remotive',
            'source_url': job.get('url', ''),
            'job_title': clean(job.get('title')),
            'company_name': clean(job.get('company_name')),
            'job_text': job_text[:18000],
            'location': clean(
                job.get('candidate_required_location', 'Remote')
            ),
            'posted_at': date,
            'salary': clean(job.get('salary', '')),
            'attribution': 'Remotive.com'
        })

        if len(results) >= limit:
            break

    return {
        'source': 'Remotive',
        'attribution': (
            'Job listings from Remotive.com public API. '
            'Postings may be delayed by 24 hours. '
            'Always link to the original Remotive listing.'
        ),
        'jobs': results,
        'cache_age_minutes': round(
            (time.time() - CACHE['at']) / 60
        )
    }


# -------------------- EXTERNAL SEARCH LINKS --------------------

def search_links(query='', location='', days=7):

    query = str(query or '').strip()[:100]
    location = str(location or '').strip()[:100]

    try:
        days = int(days)
    except (ValueError, TypeError):
        raise HTTPException(422, 'Invalid date filter.')

    if days not in (1, 3, 7):
        raise HTTPException(
            422,
            'Date filter must be 1, 3 or 7 days.'
        )

    seconds = {
        1: 86400,
        3: 259200,
        7: 604800
    }[days]

    linkedin = (
        'https://www.linkedin.com/jobs/search/?'
        + urlencode({
            'keywords': query,
            'location': location,
            'f_TPR': 'r' + str(seconds),
            'sortBy': 'DD'
        })
    )

    naukri = (
        'https://www.naukri.com/jobs-in-india?'
        + urlencode({
            'k': query,
            'l': location
        })
    )

    return {
        'linkedin': linkedin,
        'naukri': naukri,
        'note': (
            'These links open source websites. '
            'LinkedIn/Naukri results are not ingested automatically. '
            'Use their own date filters and copy a public job URL.'
        )
    }
