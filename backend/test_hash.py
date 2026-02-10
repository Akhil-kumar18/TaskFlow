from passlib.context import CryptContext

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

try:
    hashed = pwd_context.hash("testpassword")
    print(f"Hashing successful: {hashed}")
    verified = pwd_context.verify("testpassword", hashed)
    print(f"Verification successful: {verified}")
except Exception as e:
    print(f"Hashing failed: {e}")
