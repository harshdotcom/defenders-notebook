---
title: Four ways to break textbook RSA
lead: The mathematics is fine, and yet the simple version falls in an afternoon. This is the lesson about the distance between a formula and a safe system.
---
All keys here are small, so that you can watch. The first three attacks also work against **large** keys if RSA is used without its proper wrapping.

## 1. Try all likely messages

The public key is public. So everyone can encrypt a guess and compare.

```python run type toy
n, e = 3233, 17
hidden = pow(1, e, n), pow(0, e, n)
print("yes and no become", hidden)

n = 1000003 * 1000033
secret_vote = pow(4417, e, n)                         # somebody's 4-digit PIN, "encrypted"
print("the PIN is", next(g for g in range(10_000) if pow(g, e, n) == secret_vote))
```

The same message always gives the same box. It is the ECB problem again.

## 2. A small message with a small exponent

::: predict e is 3, n has 600 digits, and the message is the number 4417. What is wrong?
---
4417^3 = 86,175,179,713. That is **smaller than n**, so the clock never went round. An ordinary cube root, which any calculator can do, brings the message back.
```python run
hidden = pow(4417, 3, 10**600 + 7)
print(hidden, round(hidden ** (1 / 3)))
```
:::

## 3. Change a box without opening it

RSA keeps multiplication: (a^e) × (b^e) = (a × b)^e. So Mallory can multiply a hidden bid by 2.

```python run type toy
p, q, e = 1009, 1013, 5
n, d = p * q, pow(5, -1, (p - 1) * (q - 1))
bid = pow(700, e, n)                        # Asha's secret bid
double = bid * pow(2, e, n) % n             # Mallory does not know 700
print("the auctioneer reads", pow(double, d, n))
```

This is the same illness as with the [one-time pad](@one-time-pad): hidden, but not sealed.

## 4. Two keys that share a prime

Suppose two devices chose their primes with [bad randomness](@randomness), and one prime is the same. Each n is hard to factor. But the greatest common divisor of **both** is found by [Euclid](@inverses) at once.

```python run type
from math import gcd

shared, q1, q2 = 1000003, 1000033, 1000037
n1, n2 = shared * q1, shared * q2           # two public keys on the internet
p = gcd(n1, n2)
print("common prime:", p, "so", n1 // p, "and", n2 // p)
```

::: case A look at millions of keys, 2012
Two research groups collected millions of public keys from the internet and computed common divisors. Tens of thousands of devices, mostly routers and other small boxes, had keys that could be broken this way. The cause was the same as always: little devices with no real randomness when they are first switched on. [[documented]] ([factorable.net](https://factorable.net/))
:::

## The wrapping

**Padding** fills the message up to full size with structure and fresh randomness, before the power is taken. It cures the first three:

| Attack | Why padding stops it |
|---|---|
| Guessing | The same message gives a different box each time |
| Small message | The padded number is always about as large as n |
| Changing the box | The structure is destroyed, and the receiver refuses |

For encryption the name is **OAEP**, for signatures **PSS**. An older padding, PKCS #1 v1.5, had a weakness that Daniel Bleichenbacher described in 1998: servers that answer differently for "badly padded" can be questioned until they give away a message. Variants of this attack were still found on large websites twenty years later ([ROBOT, 2017](https://robotattack.org/)).

```python run pkg
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives import hashes

public = rsa.generate_private_key(public_exponent=65537, key_size=2048).public_key()
oaep = padding.OAEP(mgf=padding.MGF1(hashes.SHA256()), algorithm=hashes.SHA256(), label=None)
print("same message, same box?", public.encrypt(b"yes", oaep) == public.encrypt(b"yes", oaep))
```

::: exercise Close primes
Someone picks two primes right next to each other. Why is that bad? Hint: what is the square root of n?
---
If p and q are close, both are close to the square root of n. So start searching there. Pierre de Fermat knew this in the 17th century.
```python run
from math import isqrt
n = 10_000_019 * 10_000_079
a = isqrt(n) + 1
while isqrt(a * a - n) ** 2 != a * a - n:
    a += 1
b = isqrt(a * a - n)
print(a - b, "x", a + b, "after", a - isqrt(n), "step")
```
Real keys of this kind were found in printers in 2022 ([Fermat attack](https://fermatattack.secvuln.info/)). Libraries pick primes that are far apart. Let them.
:::

::: idea The lesson behind the lesson
"RSA is secure" says something about a mathematical problem. A **system** needs the padding, the randomness, the error messages, the key storage and the update plan as well. Attackers read the whole list.
:::

::: quiz Why must encryption with a public key contain randomness?
- [ ] To make it faster
- [x] Otherwise anyone can encrypt guesses and compare
- [ ] To make n larger
---
With a secret key, only the owner can encrypt a guess. With a public key, everybody can.
:::

::: recap
- Bare RSA can be guessed, cube-rooted and changed.
- Shared or close primes fall to Euclid and Fermat.
- Use OAEP and PSS from a library, or modern curves.
:::
