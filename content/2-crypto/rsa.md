---
title: RSA with pencil and paper
lead: A lock that everyone may close and only one person can open. You will build one from the primes 5 and 11.
---
## A padlock for the world

Meera hands out open padlocks. Anyone can put a letter into a box and snap the lock shut. Only she has the key. The padlock is her **public key**, and the key is her **private key**.

In 1977, Ron Rivest, Adi Shamir and Leonard Adleman found a way to do this with numbers.

## Build one

::: trace From two primes to a pair of keys
```python run type toy
p, q = 5, 11
n = p * q
phi = (p - 1) * (q - 1)
e = 3
d = pow(e, -1, phi)
print("public:", (n, e), " private:", d)

secret = pow(9, e, n)
print("9 becomes", secret)
print("and back:", pow(secret, d, n))
```
@ 1-2 | Choose two primes and multiply them. **n = 55** is public. The two primes stay secret.
```sketch w=600 h=120 alt="Two secret primes 5 and 11 are multiplied to the public number 55."
box(20,30,80,50,'5',{c:'own',fill:'own',tc:'ink',size:26}); text(116,62,'x',{size:24}); box(142,30,80,50,'11',{c:'own',fill:'own',tc:'ink',size:26}); arrow([228,55],[290,55]); box(296,30,100,50,'55',{c:'ref',fill:'ref',tc:'ink',size:26}); text(20,108,'secret',{size:18,c:'own'}); text(296,108,'public. going back is hard',{size:18,c:'ref'})
```
@ 3 | Count (5 - 1) × (11 - 1) = **40**. In the lesson on [inverses](@inverses) you saw that the exponent lives on a clock of its own. For n = 55, it is this one with 40 numbers.
```sketch w=600 h=120 alt="Two clocks: numbers live mod 55, exponents live mod 40."
box(20,30,230,50,'numbers: mod 55',{c:'ref',fill:'ref',tc:'ink'}); box(300,30,260,50,'exponents: mod 40',{c:'own',fill:'own',tc:'ink'}); text(20,108,'everyone can see it',{size:18,c:'ref'}); text(300,108,'only who knows 5 and 11',{size:18,c:'own'})
```
@ 4-5 | Choose **e = 3**. Its inverse on the clock with 40 is **d = 27**, because 3 × 27 = 81 = 2 × 40 + 1.
```sketch w=600 h=120 alt="e is 3, d is 27, and 3 times 27 is 81, which is 1 mod 40."
box(20,30,120,50,'e = 3',{c:'ref',fill:'ref',tc:'ink'}); box(180,30,120,50,'d = 27',{c:'own',fill:'own',tc:'ink'}); text(330,62,'3 x 27 = 81 = 1 (mod 40)',{size:22}); text(20,108,'public',{size:18,c:'ref'}); text(180,108,'private',{size:18,c:'own'})
```
@ 8-10 | Closing: 9^3 = 729 → **14**. Opening: 14^27 → **9**. Together they are 9^81, and 81 counts as 1.
```sketch w=600 h=120 alt="9 to the power 3 gives 14. 14 to the power 27 gives 9 again."
box(20,30,80,50,'9',{c:'heap',fill:'heap',tc:'ink',size:26}); arrow([106,55],[250,55],{c:'ref',label:'power 3'}); box(256,30,80,50,'14',{c:'soft',tc:'ink',size:26}); arrow([342,55],[486,55],{c:'own',label:'power 27'}); box(492,30,80,50,'9',{c:'heap',fill:'heap',tc:'ink',size:26})
```
:::

::: hand Close a box yourself
Meera's public key is (55, 3). Send her the number 7. What do you send? And check that 27 opens it.
---
7^3 = 343 = 6 × 55 + 13, so you send **13**. Opening: 13^27 mod 55. 13^2 = 169 → 4. 13^4 = 16. 13^8 = 256 → 36. 13^16 = 1296 → 31. 27 = 16 + 8 + 2 + 1: 31 × 36 = 1116 → 16. 16 × 4 = 64 → 9. 9 × 13 = 117 → **7**.
:::

## Why nobody else can open it

To compute d you need 40. To get 40 you need 5 and 11. And to get them from 55 you must **factor** it. For 55 you do that in your head. For a number with 617 digits, which is 2048 bits, nobody can do it with today's computers and known methods.

```python run type vary
import time

def factor(n):
    d = 3
    while n % d:
        d += 2
    return d, n // d

for n in [1009 * 1013, 100_003 * 100_019, 10_000_019 * 10_000_079]:
    start = time.perf_counter()
    print(n, "=", "%d x %d" % factor(n), "in under", 10 ** max(0, len(str(int((time.perf_counter() - start) * 1000)))), "ms")
```

Two more digits in each prime, and this simple search takes a hundred times as long. There are much better methods. In February 2020, a hard RSA number with 250 digits was factored with about 2,700 years of processor time ([Schneier on Security](https://www.schneier.com/blog/archives/2020/04/rsa-250_factore.html)). In September 2026 one with **260** digits followed, on graphics cards. The two factors were checked by others, the computing time is the author's own figure. ([PostQuantum](https://postquantum.com/security-pqc/sa-260-factored-gpu-devin/)) A normal RSA key today has 617 digits.

## Real keys

```python run type pkg
from cryptography.hazmat.primitives.asymmetric import rsa, padding
from cryptography.hazmat.primitives import hashes

private = rsa.generate_private_key(public_exponent=65537, key_size=3072)
public = private.public_key()
oaep = padding.OAEP(mgf=padding.MGF1(hashes.SHA256()), algorithm=hashes.SHA256(), label=None)
box = public.encrypt(b"the safe code is 4417", oaep)
print(len(str(public.public_numbers().n)), "digits in n,", len(box), "bytes in the box")
print(private.decrypt(box, oaep))
```

What is `OAEP`? It is there because the pure numbers, as we used them, are **not** safe, not even with huge primes. The next lesson shows four ways to break them.

::: note RSA is for small things
RSA is slow, and it can only take a message shorter than n. So people encrypt a random AES key with it, and the message with AES. Today even that is rare: for agreeing on keys, [Diffie-Hellman on curves](@elliptic-curves) has taken over. RSA lives on mainly in signatures.
:::

::: quiz What would let you compute the private key from the public one?
- [ ] A long list of messages
- [x] The two primes of n
- [ ] The number e
---
e is public anyway. All of RSA's safety is in the fact that multiplying is easy and factoring is hard.
:::

::: recap
- n = p × q is public, p and q are secret.
- d is the inverse of e on the clock with (p-1)(q-1).
- Closing: m^e. Opening: c^d. Together m^1.
- Never use the bare numbers for real data.
:::
