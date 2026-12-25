from backend.scoring import analyze
def test_fee():
    r=analyze('Pay a registration fee before interview')
    assert r['score']>=35 and any(x['code']=='upfront_fee' for x in r['indicators'])
def test_clean():
    r=analyze('Software developer role. Apply via official careers portal.')
    assert r['score']==0 and 'not proof' in r['explanation']
def test_empty():
    import pytest
    with pytest.raises(ValueError):analyze(' ')
