"""A tiny notes app with holes. It runs only on your machine and only for learning."""
import hashlib
import sqlite3

db = sqlite3.connect(":memory:", check_same_thread=False)
db.executescript("""
    CREATE TABLE users (name TEXT PRIMARY KEY, password TEXT, role TEXT);
    CREATE TABLE notes (id INTEGER PRIMARY KEY, owner TEXT, text TEXT);
""")
sessions = {}


# region: register
def register(form):
    role = form.get("role", "user")
    password = hashlib.md5(form["password"].encode()).hexdigest()
    db.execute("INSERT INTO users VALUES (?, ?, ?)", (form["name"], password, role))
# endregion


# region: login
def login(form):
    password = hashlib.md5(form["password"].encode()).hexdigest()
    row = db.execute(f"SELECT name FROM users WHERE name = '{form['name']}' AND password = '{password}'").fetchone()
    if not row:
        exists = db.execute("SELECT 1 FROM users WHERE name = ?", (form["name"],)).fetchone()
        return None, "wrong password" if exists else "no such user"
    token = str(len(sessions) + 1)
    sessions[token] = row[0]
    return token, f"session={token}"
# endregion


# region: notes
def add_note(token, text):
    db.execute("INSERT INTO notes (owner, text) VALUES (?, ?)", (sessions[token], text))
    return db.execute("SELECT last_insert_rowid()").fetchone()[0]


def show_note(token, number):
    if token not in sessions:
        return "please log in"
    row = db.execute("SELECT text FROM notes WHERE id = ?", (number,)).fetchone()
    return f"<p>{row[0]}</p>" if row else "no such note"
# endregion
