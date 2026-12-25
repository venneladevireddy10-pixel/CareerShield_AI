from unittest.mock import patch
from fastapi import HTTPException
from backend.job_sources import preview_url,search_links,recent_jobs,CACHE

def test_reject_unsafe_host():
    try:preview_url('http://127.0.0.1/private')
    except HTTPException as e:assert e.status_code==422
    else:assert False

def test_extract_public_jobposting():
    page='''<html><script type="application/ld+json">{"@context":"https://schema.org","@type":"JobPosting","title":"Python Intern","datePosted":"2026-12-23","hiringOrganization":{"name":"Sample Employer"},"description":"We are hiring Python interns to develop API projects and write clean Python applications."}</script></html>'''
    class Response:
        status_code=200
        headers={'Content-Type':'text/html'}
        text=page
        content=page.encode()
    with patch('backend.job_sources.requests.get',return_value=Response()):
        job=preview_url('https://www.linkedin.com/jobs/view/123')
    assert job['job_title']=='Python Intern' and job['source']=='LinkedIn'

def test_recent_links():
    links=search_links('Python Developer','Hyderabad',1)
    assert 'f_TPR=r86400' in links['linkedin'] and 'naukri.com' in links['naukri']
