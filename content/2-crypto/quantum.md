---
title: What a quantum computer breaks, and what not
lead: It is not a faster computer that tries all keys at once. It is a strange machine that is extremely good at finding rhythms, and RSA has a rhythm.
---
## The wrong picture

"It tries everything at the same time and takes the right one." If that were true, all cryptography would be finished. In truth, when you look at the result, you get **one** random answer. The art is to arrange things so that the wrong answers cancel each other out. That works only for problems with a special structure.

## Find the rhythm of 15

Remember that powers on a clock go round. Look at the powers of 7 on the clock with 15:

```python run type
n, a = 15, 7
x, powers = 1, []
for k in range(1, 13):
    x = x * a % n
    powers.append(x)
print(powers)
```

::: hand From the rhythm to the primes
7, 4, 13, 1, 7, 4, 13, 1 ... The rhythm has length **4**. So 7^4 - 1 is a multiple of 15. Now split it: 7^4 - 1 = (7^2 - 1) × (7^2 + 1). What do these two have in common with 15?
---
7^2 = 49. So 48 × 50. Common divisor of 48 and 15: **3**. Of 50 and 15: **5**. There are the primes.

Whoever finds the rhythm can factor the number, and with that open [RSA](@rsa).
:::

```python run type toy
from math import gcd

def split_by_rhythm(n, a):
    r, x = 1, a % n
    while x != 1:                         # THIS step is what a quantum computer does quickly
        x, r = x * a % n, r + 1
    if r % 2 == 0:
        half = pow(a, r // 2, n)
        p = gcd(half - 1, n)
        if 1 < p < n:
            return r, p, n // p
    return r, None, None

for n in [15, 21, 3233, 1009 * 1013]:
    for a in [2, 3, 5, 7]:
        r, p, q = split_by_rhythm(n, a)
        if p:
            print(f"{n}: powers of {a} repeat after {r:,} steps, so {n} = {p} x {q}")
            break
```

For an ordinary computer, finding the rhythm takes as long as factoring. In 1994, Peter Shor showed that a quantum computer could find it quickly, because waves that fit the rhythm add up, and all others cancel. The same method solves [discrete logarithms](@clock-arithmetic), also on [curves](@elliptic-curves).

```sketch w=600 h=185 alt="RSA, Diffie-Hellman and curves are broken. AES and SHA-2 are only weakened."
box(10,14,270,46,'RSA, Diffie-Hellman, curves',{c:'mut',fill:'mut',tc:'ink',size:18}); arrow([284,37],[336,37],{c:'mut'}); text(344,43,'Shor: broken completely',{size:19,c:'mut'}); box(10,84,270,46,'AES, SHA-256, HMAC',{c:'ok',fill:'ok',tc:'ink',size:18}); arrow([284,107],[336,107],{c:'ok'}); text(344,113,'Grover: a little weaker',{size:19,c:'ok'}); text(10,172,'the meeting problem is in danger, the lock itself is not',{size:18,c:'soft'})
```

## And symmetric keys?

For "try all keys" there is **Grover's** method. It needs only the **square root** of the tries. In theory, AES-128 would drop from 2^128 to 2^64 steps. But these steps have to be done one after another, on a very large, very slow machine. So most experts do not worry about AES. NIST does not expect that it will have to move away from its symmetric standards. [[documented]] ([NIST IR 8547](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf), October 2026) If you want a wide margin, take 256 bits.

## How far away is it?

Nobody has built a machine that can do this. Quantum bits are easily disturbed, so hundreds of real ones are needed for a single reliable one.

But the estimates have become smaller. In March 2026, Google's researchers calculated that a machine with **fewer than 500,000** physical quantum bits could break a 256-bit curve in some minutes, about a twentieth of what was thought before. They say clearly that no such machine exists today. [[assessed]] ([Google Research](https://research.google/blog/safeguarding-cryptocurrency-by-disclosing-quantum-vulnerabilities-responsibly/))

Whoever tells you an exact year is guessing. [[forecast]] So plan in a way that does not need the year:

::: idea Mosca's rule
Add two numbers: how many years must the data stay secret, and how many years will it take you to change your systems? If the sum is longer than the time until such a machine exists, you are **already late**.
:::

::: exercise Apply the rule
Three kinds of data: health records (50 years), a password for a website (until it is changed), a contract for next month (1 year). Changing systems takes 5 years. Suppose the machine comes in 10 years. What is in danger?
---
```python run
for what, secret_for in [("health records", 50), ("website password", 0.5), ("contract", 1)]:
    print(f"{what:<18}", "already late" if secret_for + 5 > 10 else "in time")
```
The health records, because somebody can **record** the encrypted traffic today and open it later. This is called "harvest now, decrypt later", and [part 4](@harvest-now) looks at what is known about it.
:::

::: quiz A shop says: "Our data is safe from quantum computers, because we use AES-256." What do you ask?
- [ ] Why not AES-512?
- [x] How do both sides agree on the AES key?
- [ ] Nothing, that is enough
---
If the key was exchanged with curves or RSA, an attacker opens the exchange and reads the AES key.
:::

::: recap
- Quantum computers find rhythms. RSA, Diffie-Hellman and curves have one.
- Symmetric ciphers and hashes are hardly affected.
- No such machine exists yet, and nobody knows when.
- Data that must stay secret for a long time is in danger today.
:::
