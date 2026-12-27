---
title: Project, repair the notes app
lead: A small app with nine holes, and nine attacks written as tests. Your job is to make every attack fail while the app still works.
---
## The app

It stores private notes. You can register, log in, add a note and read it. It runs only on your machine and uses a database in memory. Make a folder `notes` and create `notes_unsafe.py`. Start with these lines:

```python plain file=notes_unsafe.py unsafe
import hashlib
import sqlite3

db = sqlite3.connect(":memory:", check_same_thread=False)
db.executescript("""
    CREATE TABLE users (name TEXT PRIMARY KEY, password TEXT, role TEXT);
    CREATE TABLE notes (id INTEGER PRIMARY KEY, owner TEXT, text TEXT);
""")
sessions = {}
```

Then the three parts. Read them slowly. How many holes do you find before you scroll on?

```python plain src=notes/notes_unsafe.py region=register unsafe
```
```python plain src=notes/notes_unsafe.py region=login unsafe
```
```python plain src=notes/notes_unsafe.py region=notes unsafe
```

::: hand Make your own list first
Take ten minutes and a sheet of paper. For each function ask: who wrote this input? What does it reach? What do I tell a stranger?
---
1. `register` lets the visitor choose their own **role**.
2. Passwords use a **fast hash without a salt**.
3. `login` glues the name into the question: **SQL injection**.
4. It says whether a **name exists**.
5. It allows **endless guessing**.
6. The session token is **1, 2, 3...**
7. The cookie has **no protection**.
8. `show_note` never asks **whose** note it is.
9. The text goes into the page **without escaping**.

All nine are lessons you have already done.
:::

## The attacks

An attack that is written down as a test never gets forgotten. Each function returns `True` if the attack works. Three of them:

```python plain
GOOD = "kettle river orange stamp"

def login_by_injection(app):
    name, _ = newcomer(app)                     # registers a fresh user and logs in
    return app.login({"name": f"{name}' --", "password": "x"})[0] is not None

def notes_of_others(app):
    _, asha = newcomer(app)
    _, ravi = newcomer(app)
    number = app.add_note(asha, "the safe code is 4417")
    return "4417" in app.show_note(ravi, number)

def script_in_a_note(app):
    _, token = newcomer(app)
    return "<script>" in app.show_note(token, app.add_note(token, "<script>x</script>"))
```

In SQL, `--` starts a comment. So the first attack logs in without a password, because the rest of the question is ignored. 
::: deep All nine, the whole file attacks.py
```python plain src=notes/attacks.py
```
:::

Run all nine:

```python run use=notes file=run.py
import attacks, notes_unsafe

for attack in attacks.ALL:
    print(f"{attack.__name__:<24}{'WORKS' if attack(notes_unsafe) else 'fails'}")
```

## Repair it

Try it yourself first, one hole at a time, and run the attacks after each step. Here is one good solution. Registration takes only the fields it expects:

```python plain src=notes/notes.py region=register
```

The login does the same amount of slow work for a name that does not exist. Otherwise a stranger could measure the **time** and learn which names are real, even if the words are the same.

```python plain src=notes/notes.py region=passwords
```
```python plain src=notes/notes.py region=login
```
```python plain src=notes/notes.py region=notes
```

The file starts with the same tables, but with two columns, `salt BLOB` and `hash BLOB`, in place of `password`, and with `sessions, failures = {}, {}`.

The ownership check is inside the question to the database. So there is no moment in which the program holds somebody else's note.

```python run use=notes file=run.py
import attacks, notes

for attack in attacks.ALL:
    print(f"{attack.__name__:<24}{'WORKS' if attack(notes) else 'fails'}")

_, token = attacks.newcomer(notes)
print(notes.show_note(token, notes.add_note(token, "2 < 3, still works")))
```

::: exercise What is still missing?
The repaired app is much better, and it is not finished. Name three weaknesses that remain.
---
- After five wrong tries, **anyone** can lock Asha out by guessing wrongly on purpose. Limit by place as well, and let her in with a second factor.
- Sessions never end on the **server**. `Max-Age` only asks the browser to forget.
- There is no second factor, no log, and no form token against [CSRF](@csrf-ssrf).
- Notes are stored in readable form. If the database file is stolen, so are they. That is your [project in part 2](@project-vault).
:::

::: recap
- You found nine holes with one question: who wrote this input, and what does it reach?
- Attacks written as tests protect you from repeating the mistake.
- Repairs must keep the app working. Test both.
- Part 1 is done. Next: the mathematics that made half of these repairs possible.
:::
