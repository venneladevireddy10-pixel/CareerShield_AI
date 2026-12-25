import os,sqlite3,secrets,hashlib,hmac
from pathlib import Path
from datetime import datetime,timedelta,timezone
import jwt
from fastapi import HTTPException,Depends
from fastapi.security import HTTPBearer,HTTPAuthorizationCredentials
DB=Path(__file__).resolve().parents[1]/'data'/'users.sqlite3'
SECRET=os.getenv('CAREERSHIELD_JWT_SECRET','')
if not SECRET:
    SECRET=secrets.token_urlsafe(48)  # local dev: resets on backend restart
bearer=HTTPBearer()
def conn():
    DB.parent.mkdir(exist_ok=True,parents=True)
    c=sqlite3.connect(DB)
    c.execute('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT NOT NULL, salt TEXT NOT NULL, password_hash TEXT NOT NULL)')
    c.commit()
    return c
def password_hash(password,salt):return hashlib.pbkdf2_hmac('sha256',password.encode(),bytes.fromhex(salt),310000).hex()
def register(name,email,password):
    email=email.strip().lower();name=name.strip()
    if not name or '@' not in email or len(password)<8:raise HTTPException(422,'Provide name, valid email, and password of at least 8 characters')
    salt=secrets.token_hex(16)
    with conn() as c:
        try:c.execute('INSERT INTO users(email,name,salt,password_hash) VALUES(?,?,?,?)',(email,name,salt,password_hash(password,salt)))
        except sqlite3.IntegrityError:raise HTTPException(409,'Email already registered')
    return {'message':'Account created'}
def login(email,password):
    with conn() as c:row=c.execute('SELECT id,name,salt,password_hash FROM users WHERE email=?',(email.strip().lower(),)).fetchone()
    if not row or not hmac.compare_digest(password_hash(password,row[2]),row[3]):raise HTTPException(401,'Invalid email or password')
    token=jwt.encode({'sub':str(row[0]),'name':row[1],'exp':datetime.now(timezone.utc)+timedelta(hours=8)},SECRET,algorithm='HS256')
    return {'access_token':token,'token_type':'bearer','name':row[1]}
def current_user(creds:HTTPAuthorizationCredentials=Depends(bearer)):
    try:
        payload=jwt.decode(creds.credentials,SECRET,algorithms=['HS256'])
        return {'id':int(payload['sub']),'name':payload['name']}
    except (jwt.PyJWTError,KeyError,ValueError):raise HTTPException(401,'Invalid or expired session')
