"""The same notes app with the holes closed."""
import hashlib
import hmac
import secrets
import sqlite3
from html import escape

db = sqlite3.connect(":memory:", check_same_thread=False)
db.executescript("""
    CREATE TABLE users (name TEXT PRIMARY KEY, salt BLOB, hash BLOB, role TEXT);
    CREATE TABLE notes (id INTEGER PRIMARY KEY, owner TEXT, text TEXT);
""")
sessions, failures = {}, {}


# region: passwords
def slow_hash(password, salt):
    return hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)


DUMMY_SALT = secrets.token_bytes(16)
DUMMY_HASH = slow_hash("nobody has this password", DUMMY_SALT)
# endregion


# region: register
def register(form):
    if set(form) != {"name", "password"}:
        raise ValueError("unexpected fields")
    name, password = form["name"], form["password"]
    if not (name.isascii() and name.isalnum() and 1 <= len(name) <= 30):
        raise ValueError("letters and digits only")
    if not 15 <= len(password) <= 128:
        raise ValueError("use 15 to 128 characters")
    salt = secrets.token_bytes(16)
    db.execute("INSERT INTO users VALUES (?, ?, ?, 'user')", (name, salt, slow_hash(password, salt)))
# endregion


# region: login
def login(form):
    name = form["name"]
    if failures.get(name, 0) >= 5:
        return None, "wait a while"
    row = db.execute("SELECT salt, hash FROM users WHERE name = ?", (name,)).fetchone()
    salt, stored = row or (DUMMY_SALT, DUMMY_HASH)          # do the same work for unknown names
    if not hmac.compare_digest(slow_hash(form["password"][:128], salt), stored) or row is None:
        failures[name] = failures.get(name, 0) + 1
        return None, "name or password is wrong"
    failures.pop(name, None)
    token = secrets.token_urlsafe(32)
    sessions[token] = name
    return token, f"session={token}; HttpOnly; Secure; SameSite=Lax; Max-Age=28800"
# endregion


# region: notes
def add_note(token, text):
    cursor = db.execute("INSERT INTO notes (owner, text) VALUES (?, ?)", (sessions[token], text[:10_000]))
    return cursor.lastrowid


def show_note(token, number):
    user = sessions.get(token)
    if user is None:
        return "please log in"
    row = db.execute("SELECT text FROM notes WHERE id = ? AND owner = ?", (number, user)).fetchone()
    return f"<p>{escape(row[0])}</p>" if row else "no such note"
# endregion
