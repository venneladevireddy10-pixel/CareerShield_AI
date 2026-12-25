
import re

RULES = [
    (
        'upfront_fee',
        'Requests payment before hiring',
        35,
        [
            r'registration fee',
            r'pay.{0,40}(?:fee|deposit|charges)',
            r'processing fee',
            r'training fee',
            r'security deposit',
            r'payment required before joining',
        ],
    ),
    (
        'credentials',
        'Requests passwords, OTPs or banking credentials',
        35,
        [
            r'\botp\b',
            r'password',
            r'bank.{0,20}(?:pin|login|details)',
            r'\bcvv\b',
            r'card details',
        ],
    ),
    (
        'guarantee',
        'Promises guaranteed selection',
        15,
        [
            r'guaranteed.{0,20}(?:job|hiring|selection)',
            r'100%.{0,20}(?:placement|selection)',
            r'direct selection guaranteed',
        ],
    ),
    (
        'salary',
        'Makes an unusually strong salary promise',
        10,
        [
            r'earn.{0,20}(?:lakhs|thousands).{0,15}(?:daily|weekly)',
            r'huge salary no experience',
            r'high salary without interview',
        ],
    ),
    (
        'urgency',
        'Pressures applicants to act immediately',
        10,
        [
            r'act now',
            r'limited slots',
            r'apply immediately or lose',
            r'urgent payment',
        ],
    ),
    (
        'off_platform',
        'Directs applicant to an informal contact channel',
        10,
        [
            r'only whatsapp',
            r'only telegram',
            r'contact on telegram',
            r'whatsapp only',
        ],
    ),
]


def analyze(text):

    if not isinstance(text, str) or not text.strip():
        raise ValueError('Please enter a job description.')

    indicators = []

    for code, description, weight, patterns in RULES:

        for pattern in patterns:

            match = re.search(pattern, text, re.IGNORECASE)

            if match:
                indicators.append({
                    'code': code,
                    'description': description,
                    'weight': weight,
                    'evidence': match.group(0),
                })
                break

    score = min(100, sum(item['weight'] for item in indicators))

    if score >= 50:
        label = 'High'
        verdict = 'High warning signs detected'
    elif score >= 25:
        label = 'Medium'
        verdict = 'Some warning signs detected'
    else:
        label = 'Low'
        verdict = 'No configured warning signs detected'

    explanation = (
        '; '.join(item['description'] for item in indicators)
        if indicators
        else 'No configured warning signs were found.'
    )

    return {
        'score': score,
        'risk_label': label,
        'verdict': verdict,
        'indicators': indicators,
        'explanation': (
            explanation
            + '. This is an automated warning-sign assessment, '
              'not proof of fraud or safety. Verify the employer independently.'
        ),
    }
