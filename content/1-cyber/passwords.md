---
title: Passwords, seen from both sides
lead: A password has two enemies: people who guess, and people who steal the list. Each needs a different defence.
---
## Enemy one: guessing at the door

An online service can slow guesses down. If it allows 5 tries and then waits, a guesser will not get far with one account. So guessers turn it around: **one** very common password, tried on ten thousand accounts. This is called **password spraying**. Each account sees only a single failure.

Another trick uses lists from other break-ins: the same mail and password, tried elsewhere. This is **credential stuffing**. It works because people use the same password twice.

::: idea The rule that matters most
**Never use the same password twice.** Then a leak at one place stays at one place. No person can remember a hundred of them, so let a password manager do it.
:::

## Enemy two: guessing at home

If somebody steals the server's password file, there is no door and no limit. They can guess on their own machines, day and night.

How long does that take? Count the possibilities and divide by the speed.

```python run type
def how_long(symbols, length, per_second):
    seconds = symbols ** length / per_second / 2          # on average half of them
    for name, size in [("years", 31_536_000), ("days", 86_400), ("hours", 3600)]:
        if seconds >= size:
            return f"{seconds / size:,.0f} {name}"
    return f"{seconds:,.0f} seconds"

speed = 10_000_000_000             # ten billion fast hashes a second: a few graphics cards
for name, symbols, length in [("8 small letters", 26, 8), ("8 of all signs", 95, 8),
                              ("12 small letters", 26, 12), ("16 small letters", 26, 16)]:
    print(f"{name:<18}{how_long(symbols, length, speed)}")
```

Twelve plain letters beat eight signs of every kind, and four more letters turn days into thousands of years. **Length beats decoration.** Each letter multiplies the work again.

::: trap These numbers are for random passwords
"Meera1987!" has 10 signs, but nobody guesses it sign by sign. Guessers try names, words, years and the usual endings first. People believe they are being original, and they do the same things.
:::

## How a server should keep them

Never the password itself. Not encrypted either, because then there is a key that can be stolen. It keeps a **hash**: a value that is easy to compute forwards and practically impossible to turn back.

::: predict Two people have the same password. What does the thief see?
```python run unsafe
import hashlib
for name, password in [("asha", "monsoon"), ("ravi", "monsoon"), ("meera", "teapot")]:
    print(name, hashlib.sha256(password.encode()).hexdigest()[:20])
```
---
Asha and Ravi have the same hash, so the thief knows at once that they chose the same password. Worse, one table with the hashes of millions of common passwords works for every user of every such server.
:::

The cure has two parts. A **salt** is a random value for each user that is mixed in, so equal passwords look different. And a **slow** hash makes each guess cost real time and memory.

```python run vary
import hashlib, os, time

def store(password):
    salt = os.urandom(16)
    return salt, hashlib.scrypt(password.encode(), salt=salt, n=2**14, r=8, p=1)

for name in ["asha", "ravi"]:
    salt, h = store("monsoon")
    print(name, salt.hex()[:8], h.hex()[:20])

start = time.perf_counter()
store("monsoon")
print(f"one guess takes about {(time.perf_counter() - start) * 1000:.0f} thousandths of a second")
```

For a user who logs in, that delay is nothing. For somebody who wants ten billion guesses, it is the end of the plan. How such functions work inside comes in [Slow on purpose](@password-hashing).

## What the rules say today

The American standards office rewrote its advice. The current text ([NIST SP 800-63B-4](https://pages.nist.gov/800-63-4/sp800-63b/authenticators)) asks services to:

- require at least **15** characters where the password is the only factor, and at least 8 where a second factor is used,
- allow at least 64 characters,
- **not** demand special mixtures of signs,
- **not** demand a change every few months, only after signs of a leak,
- compare new passwords with a list of common and leaked ones,
- limit failed attempts.

If your office still asks for a new password every 60 days, you can now show them the standard.

::: exercise A fair password check
Write `check(password)` that follows these rules for a service without a second factor. Use a small list of common passwords.
---
```python run
common = {"passwordpassword", "123456789012345", "qwertyuiopasdfgh"}

def check(password):
    if len(password) < 15:
        return "too short: use at least 15 characters, for example four words"
    if len(password) > 128:
        return "too long"
    if password.lower() in common:
        return "this one is on every guesser's list"
    return "ok"

for p in ["Tr0ub4dor&3", "passwordpassword", "kettle river orange stamp"]:
    print(f"{p:<28}{check(p)}")
```
Give reasons, not only a no. There is an upper limit as well, because hashing a text of ten million letters is work, and somebody would try it.
:::

::: quiz Why is a salt stored next to the hash, where a thief can read it?
- [ ] It is a mistake that everyone makes
- [x] It does not have to be secret. Its job is to make every user's hash different
- [ ] It is encrypted
---
The thief now has to attack each user separately, and cannot use a table made in advance.
:::

::: recap
- One password per place, from a password manager.
- Length beats decoration.
- Servers store a slow, salted hash, never the password.
- Modern rules: long, not leaked, no forced changes.
:::
