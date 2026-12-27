---
title: Slow on purpose
lead: A person chooses a password once. A thief guesses billions of times. So make each guess expensive, in time and above all in memory.
---
## Turning a password into a key

A password is not a key. It is too short, and it has a pattern. A **key derivation function** turns it into one, and charges a price for each try.

The simplest price is **time**: hash again and again. That is **PBKDF2**.

```python run type
import hashlib, hmac

def pbkdf2(password, salt, rounds):                  # one block of 32 bytes
    u = hmac.digest(password, salt + b"\x00\x00\x00\x01", "sha256")
    out = int.from_bytes(u, "big")
    for _ in range(rounds - 1):
        u = hmac.digest(password, u, "sha256")
        out ^= int.from_bytes(u, "big")
    return out.to_bytes(32, "big")

mine = pbkdf2(b"kettle", b"salt", 5000)
print(mine.hex()[:32])
print(mine == hashlib.pbkdf2_hmac("sha256", b"kettle", b"salt", 5000))
```

A user waits a fraction of a second. A guesser has to do 5000 times the work. Real settings use hundreds of thousands of rounds.

## Why memory is better than time

The thief does not use a computer like yours. A graphics card has thousands of small calculators. For PBKDF2, each of them can work on its own guess.

But they share the **memory**. If each guess needs 64 megabytes, then a card with 24 gigabytes can only do a few hundred at the same time.

```sketch w=600 h=180 alt="Left: a card filled with many tiny guesses. Right: the same card with only six guesses, because each needs much memory."
box(20,34,240,110,'',{c:'mut'}); for(let i=0;i<5;i++)for(let j=0;j<11;j++)dot(40+j*20,52+i*18,'mut',9); text(20,22,'only time: thousands at once',{size:18,c:'soft'}); box(330,34,240,110,'',{c:'ok'}); for(let i=0;i<2;i++)for(let j=0;j<3;j++)box(340+j*76,42+i*50,68,42,'',{c:'ok',fill:'ok'}); text(330,22,'time and memory: a handful',{size:18,c:'soft'}); text(20,172,'the same thief, the same graphics card',{size:18,c:'soft'})
```

Functions that need a lot of memory are called **memory-hard**: **scrypt** and **Argon2id**. Here is a toy that shows the trick. It fills a table and then jumps around in it, so nobody can leave parts of the table out.

```python run toy type
import hashlib

def memory_hard(password, salt, size):
    table = [hashlib.sha256(password + salt).digest()]
    for _ in range(size - 1):
        table.append(hashlib.sha256(table[-1]).digest())
    x = table[-1]
    for _ in range(size):
        place = int.from_bytes(x[:4], "big") % size          # the next jump depends on the last result
        x = hashlib.sha256(x + table[place]).digest()
    return x.hex()[:24]

print(memory_hard(b"kettle", b"salt", 20_000))
```

Whoever keeps only half of the table has to recompute the missing entries again and again.

## What to use

[OWASP's advice](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html) for storing passwords, in order:

1. **Argon2id**, with at least 19 megabytes of memory and 2 passes.
2. **scrypt**, if there is no Argon2id.
3. **bcrypt**, for old systems.
4. **PBKDF2** with several hundred thousand rounds, if a rule demands it.

```python run type pkg
from cryptography.hazmat.primitives.kdf.argon2 import Argon2id

salt = bytes(range(16))                      # fixed only for this example; use a random one
key = Argon2id(salt=salt, length=32, iterations=2, lanes=1, memory_cost=19 * 1024).derive(b"kettle river orange")
print(key.hex())
```

Store the settings next to the salt and the hash. Then you can raise them later: when a user logs in, you know the password for a moment and can hash it again with the new settings.

::: predict A password from a list of the 10,000 most common ones. How much does Argon2id help?
---
Not enough. At one second per guess, the thief is through in three hours. A slow function multiplies the work. It does not create work that was not there. So both are needed: a slow function **and** passwords that are not on the list.
:::

::: exercise Choose your price
Your server has 4 processors, and at busy times 20 people log in per second. How long may one hash take at most? What should you do if you want more?
---
4 processors give 4 seconds of work per second. For 20 logins that is 0.2 seconds each, with nothing left for anything else. So plan for about 0.1 seconds. If you want more, add a machine for logins only, or let people log in less often. And limit the attempts, because otherwise the slow function itself is a good way to [flood](@network-attacks) your server.
:::

::: quiz What does a memory-hard function make more expensive?
- [ ] The honest user's login only
- [x] Trying many guesses at the same time on special hardware
- [ ] Storing the hash
---
The honest server does one at a time and hardly notices.
:::

::: recap
- A password is not a key. Derive one, with a salt and a price.
- Memory costs a thief more than time.
- Argon2id first, scrypt next.
- No function rescues a password that everyone uses.
:::
