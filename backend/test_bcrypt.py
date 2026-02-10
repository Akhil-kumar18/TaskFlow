import bcrypt

password = b"supersecretpassword"
hashed = bcrypt.hashpw(password, bcrypt.gensalt())
print(f"Hashed: {hashed}")

check = bcrypt.checkpw(password, hashed)
print(f"Check: {check}")
