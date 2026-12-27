---
title: Secrets and settings
lead: Many of the biggest leaks needed no attack. A key was in the code, or a door was left as it came from the factory.
---
## A secret in the code is not a secret

A program needs a password for its database, so someone writes it into the file. The file goes into Git, Git goes to GitHub, and Git **never forgets**.

::: predict Deleted, so it is safe now?
```sh run
$ git init -q shop && cd shop && git config user.email a@b.example && git config user.name Asha
$ echo 'PASSWORD = "tea-4417"' > config.py && git add . && git commit -qm "first version"
$ echo 'PASSWORD = read_from_vault()' > config.py && git commit -qam "remove the password"
$ cat config.py
$ git log -p --all | grep '^[-+]PASSWORD'
```
---
The current file is clean, but the history still has the old line, for everyone who has a copy. Programs search public repositories for exactly this, within minutes.
:::

::: idea If a secret was ever visible, it is burnt
Do not try to hide it again. **Change it** first, and clean up afterwards.
:::

## Where secrets belong

1. Best: no secret at all. Let the cloud give the program a short-lived identity.
2. Good: a **secret store** (a vault) that hands it out and writes down who asked.
3. Acceptable for small things: an environment variable or a file outside the project, with [tight permissions](@permissions).
4. Never: in the code, in a chat, in a ticket, in a screenshot, in a question to an AI assistant.

```python run
import os

def database_password():
    try:
        return os.environ["SHOP_DB_PASSWORD"]
    except KeyError:
        raise SystemExit("SHOP_DB_PASSWORD is not set, stopping") from None

os.environ["SHOP_DB_PASSWORD"] = "only for this example"
print(len(database_password()), "characters, and we never print the value")
```

## A small secret finder

Real keys have patterns: a known beginning, or a long random-looking text. You already know a measure for "random looking": entropy.

```python run type
import math, re
from collections import Counter

def entropy(s):
    return -sum(n / len(s) * math.log2(n / len(s)) for n in Counter(s).values())

code = '''
name = "teashop"
api_key = "zQ8vX2mK9pLr4TnW7bYc3HsD6fGj"
greeting = "welcome to the tea shop, friend"
key_file = "/home/asha/keys/shop.pem"
'''
for number, line in enumerate(code.splitlines(), 1):
    for text in re.findall(r'"([^"]{16,})"', line):
        random_looking = entropy(text) > 4.2 and " " not in text and "/" not in text
        print(number, f"{entropy(text):.2f}", "SECRET?" if random_looking else "fine", text[:12] + "...")
```

Run such a check **before** a commit, not after. Good free tools exist, and GitHub has a built-in one that can block the push.

## Settings from the factory

**Security misconfiguration** went up to second place in the [OWASP list of 2025](https://top10.owasp.org/2025/). It is rarely exciting:

- the password is still `admin`,
- a storage folder in the cloud is open to everyone,
- the error page shows the source code,
- a test page from three years ago is still online,
- the database listens to the whole world.

::: case JadePuffer, summer 2026
Researchers at Sysdig described an extortion attack in which an AI agent did the work step by step. How did it get in? Through a program with a known hole, for which an update existed. It went on with default passwords and keys that it found lying on the machine. [[reported]] ([Sysdig](https://www.sysdig.com/blog/agentic-ransomware-for-automated-database-extortion), July 2026)
:::

A very new attacker, and very old doors. We come back to this case in [part 4](@ai-attackers).

::: exercise Check settings by program
Settings that nobody checks drift away. Write a check for this configuration: no default password, not open to the world, no debug mode, logging on.
---
```python run
config = {"admin_password": "admin", "listen": "0.0.0.0", "debug": False, "logging": True}

rules = [
    ("default password", lambda c: c["admin_password"].lower() not in {"admin", "password", "changeme"}),
    ("open to the world", lambda c: c["listen"] != "0.0.0.0"),
    ("debug mode is on", lambda c: not c["debug"]),
    ("logging is off", lambda c: c["logging"]),
]
for name, ok in rules:
    if not ok(config):
        print("PROBLEM:", name)
```
Put checks like this into the same place that builds your program. Then a bad setting stops the release, and not the shop.
:::

::: quiz You find your own cloud key in a public repository, pushed two minutes ago. What is first?
- [ ] Delete the repository
- [ ] Rewrite the history
- [x] Revoke the key at the cloud company, then clean up
---
Copies may already exist. Only the revoked key is harmless. After that, look in the cloud's log to see whether somebody used it.
:::

::: recap
- Git remembers. A visible secret is burnt: change it.
- Prefer short-lived identities to stored secrets.
- Factory settings are for the factory. Check yours by program.
:::
