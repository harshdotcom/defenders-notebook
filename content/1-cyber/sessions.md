---
title: Sessions and stolen logins
lead: After you log in, a small random value speaks for you. Whoever has a copy of it is you, without a password and without a second factor.
---
## The wristband

At a festival you show your ticket once and get a wristband. After that, everyone only looks at the wristband.

The web works the same way. After the login, the server sends a cookie with a random value, the **session token**. If somebody copies the wristband, they do not need the ticket.

```sketch w=600 h=190 alt="Asha shows password and code once and gets a token. A thief copies the token and enters without password and code."
person(40,100,'Asha'); arrow([66,56],[236,56],{label:'password + code'}); arrow([236,84],[66,84],{c:'own',label:'token',ly:28}); box(240,36,120,66,'server',{c:'ref',fill:'ref',tc:'ink'}); person(520,100,'thief',{c:'mut'}); arrow([494,70],[364,70],{c:'mut'}); text(376,58,'same token',{size:18,c:'mut'}); text(376,150,'no password asked,\nno code asked',{size:18,c:'mut'})
```

## A token must be impossible to guess

::: predict Somebody made tokens like this. How would you guess Asha's?
```python run unsafe
import hashlib

def bad_token(user, second):
    return hashlib.md5(f"{user}{second}".encode()).hexdigest()

ashas = bad_token("asha", 1_700_000_042)
print(ashas)

for second in range(1_700_000_000, 1_700_000_100):        # she logged in some time in these 100 seconds
    if bad_token("asha", second) == ashas:
        print("found after", second - 1_700_000_000 + 1, "tries")
```
---
It **looks** random, 32 signs long. But it is made from things that others know: the name and the time. There are only as many tokens as there are seconds.
:::

A good token comes from the system's own source of randomness. Then it means nothing at all, and that is the point.

```python run vary
import secrets
print(secrets.token_urlsafe(32))
```

## Keep it on the wrist

The cookie itself can carry instructions for the browser:

```http
Set-Cookie: session=2nX...; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=28800
```

| Word | It prevents |
|---|---|
| `HttpOnly` | that a script on the page can read it |
| `Secure` | that it travels without encryption |
| `SameSite=Lax` | that other sites can send most kinds of request with it |
| `Max-Age` | that it lives for ever |

## Two kinds of token

**A random number** that the server looks up. The server can forget it at any time, and then it is dead.

**A signed note**, such as a JWT: "this is asha, until 18:00", with a seal. The server does not have to look anything up. But it also cannot easily take the note back before 18:00.

```python run type
import hmac, json, base64

key = b"only the server knows this"

def make(data):
    body = base64.urlsafe_b64encode(json.dumps(data).encode())
    return body + b"." + base64.urlsafe_b64encode(hmac.digest(key, body, "sha256"))

def read(token, now):
    body, seal = token.split(b".")
    if not hmac.compare_digest(base64.urlsafe_b64encode(hmac.digest(key, body, "sha256")), seal):
        return "seal is broken"
    data = json.loads(base64.urlsafe_b64decode(body))
    return data["user"] if now < data["until"] else "too old"

token = make({"user": "asha", "until": 1800})
print(read(token, now=1000), "|", read(token, now=2000))
forged = base64.urlsafe_b64encode(b'{"user": "meera", "until": 99999}') + b"." + token.split(b".")[1]
print(read(forged, now=1000))
```

::: trap Do not believe the note about itself
Real tokens of this kind say which method was used to seal them. Some old programs obeyed when a note said "method: none". Decide the method in your own code, and use a well-known library.
:::

## The big theft

Infostealers copy all the cookies out of a browser. No guessing, no second factor. That is why a stolen session is worth money on criminal markets, and why your defences need a part **after** the login:

- **Short life** for important sessions, and a fresh login before dangerous steps such as changing the mail address.
- **Bind it to the device**, so that a copy does not work elsewhere. Browsers have begun to support this.
- **Watch for jumps:** the same token from two countries within five minutes.
- **"Sign out everywhere"** has to really kill every session. Changing the password alone often does not.

::: exercise An impossible journey
Write a check that raises an alarm when one token appears in two places too far apart. Use 900 kilometres an hour as the limit.
---
```python run
uses = [("asha", 0, "Pune", (18.5, 73.9)), ("asha", 40, "Mumbai", (19.1, 72.9)), ("asha", 55, "Oslo", (59.9, 10.8))]

def distance(a, b):                         # rough: 111 km for each degree
    return 111 * ((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2) ** 0.5

for (u, t1, c1, p1), (_, t2, c2, p2) in zip(uses, uses[1:]):
    speed = distance(p1, p2) / ((t2 - t1) / 60)
    print(f"{c1} to {c2}: {speed:,.0f} km/h", "ALARM" if speed > 900 else "fine")
```
The distance formula is crude, and a VPN makes honest people jump too. So the right reaction is "log in again", not "account closed".
:::

::: quiz You notice malware on your laptop, clean it and change your mail password. Why may the thief still be reading your mail?
- [ ] They guessed the new password
- [x] They still hold a valid session, until all sessions are ended
- [ ] Mail cannot be protected
---
End all sessions, from a clean device. Then check forwarding rules and connected apps, because attackers leave those behind too.
:::

::: recap
- After the login, the token is you.
- Tokens must come from real randomness.
- `HttpOnly`, `Secure` and `SameSite` are three words worth typing every time.
- After an infection: change passwords **and** end all sessions.
:::
