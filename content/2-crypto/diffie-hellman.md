---
title: Agreeing on a secret in public
lead: Two people who have never met call to each other across a full market square. Everyone hears every word. At the end they share a secret that nobody else knows.
---
## It sounds impossible

For thousands of years, everybody believed that two people have to share a secret **first** in order to talk in secret. In 1976, Whitfield Diffie and Martin Hellman showed that this is wrong.

First with paint. Mixing is easy, separating is not.

```sketch w=600 h=270 alt="Asha and Ravi each mix a public colour with their own secret colour, exchange the mixtures, and add their secret again. Both end up with the same colour."
text(80,20,'Asha',{size:20,anchor:'middle'}); text(300,20,'the whole square hears',{size:18,anchor:'middle',c:'soft'}); text(520,20,'Ravi',{size:20,anchor:'middle'});
box(230,32,140,36,'yellow, public',{c:'own',fill:'own',tc:'ink',size:17}); box(10,82,140,36,'+ secret red',{c:'mut',fill:'mut',tc:'ink',size:17}); box(450,82,140,36,'+ secret blue',{c:'ref',fill:'ref',tc:'ink',size:17}); arrow([226,52],[154,86]); arrow([374,52],[446,86]);
box(10,150,140,36,'orange',{c:'own',fill:'own',tc:'ink',size:17}); box(450,150,140,36,'green',{c:'ok',fill:'ok',tc:'ink',size:17}); arrow([80,120],[80,146]); arrow([520,120],[520,146]); arrow([154,166],[446,222],{c:'own'}); arrow([446,166],[154,222],{c:'ok'});
box(10,214,140,42,'+ red: brown',{c:'heap',fill:'heap',tc:'ink',size:17}); box(450,214,140,42,'+ blue: brown',{c:'heap',fill:'heap',tc:'ink',size:17})
```

Both have yellow + red + blue. The square has seen yellow, orange and green, and cannot take the secret colours out again.

## Now with numbers

"Mixing" is taking a power on a clock. "Cannot take it out" is the [discrete logarithm](@clock-arithmetic).

::: hand Do it with a pencil
Public: the clock p = 23 and the start g = 5. Asha's secret is a = 6. Ravi's secret is b = 15.

1. Asha sends A = 5^6 mod 23.
2. Ravi sends B = 5^15 mod 23.
3. Asha computes B^6 mod 23. Ravi computes A^15 mod 23.
---
1. 5^2 = 25 → 2. 5^4 = 4. 5^6 = 4 × 2 = **8**.
2. 5^8 = 16. 5^15 = 5^8 × 5^4 × 5^2 × 5^1 = 16 × 4 × 2 × 5 = 640 → 640 - 621 = **19**.
3. Asha: 19^6. 19^2 = 361 → 16. 19^4 = 256 → 3. 3 × 16 = 48 → **2**. Ravi: 8^15 is also **2**.

They share the number 2. The square heard 23, 5, 8 and 19.
:::

```python run type toy
p, g = 23, 5
a, b = 6, 15                       # the two secrets
A, B = pow(g, a, p), pow(g, b, p)  # what everybody hears
print("heard on the square:", p, g, A, B)
print("Asha:", pow(B, a, p), " Ravi:", pow(A, b, p))
```

Why is it the same? Asha has (g^b)^a and Ravi has (g^a)^b. Both are g^(a×b). The order does not matter.

## The listener's work

```python run
p, g, A, B = 23, 5, 8, 19
for guess in range(1, p):
    if pow(g, guess, p) == A:
        print("Asha's secret is", guess, "so the shared number is", pow(B, guess, p))
```

With 23 this takes no time. With a number of 2048 bits, nobody on Earth can do it today. In real life, this exchange now mostly runs on [elliptic curves](@elliptic-curves), where 256 bits do the same job.

```python run type pkg vary
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey
from cryptography.hazmat.primitives.kdf.hkdf import HKDF
from cryptography.hazmat.primitives import hashes

asha, ravi = X25519PrivateKey.generate(), X25519PrivateKey.generate()
shared_1 = asha.exchange(ravi.public_key())
shared_2 = ravi.exchange(asha.public_key())
key = HKDF(algorithm=hashes.SHA256(), length=32, salt=None, info=b"tea talk v1").derive(shared_1)
print(shared_1 == shared_2, key.hex())
```

Do not use the shared number directly as a key. A **key derivation function** (HKDF) turns it into clean keys, one for each purpose.

## The hole in it

::: predict Mallory does not only listen, but sits in the middle. What can Mallory do?
---
Mallory does the exchange **twice**: once with Asha, saying "I am Ravi", and once with Ravi, saying "I am Asha". Both have a perfectly secret line, to Mallory.

```python run toy
p, g = 23, 5
a, b, m = 6, 15, 13
A, B, M = (pow(g, x, p) for x in (a, b, m))
print("Asha's key:", pow(M, a, p), " Mallory has it:", pow(A, m, p))
print("Ravi's key:", pow(M, b, p), " Mallory has it:", pow(B, m, p))
```
:::

The exchange gives you a secret, but **not with whom**. You need a proof of identity on top: a [signature](@signatures) and, for strangers, a [certificate](@certificates).

::: idea Forward secrecy
If both sides make new secrets for each conversation and throw them away afterwards, then even somebody who steals a long-term key later cannot read old recordings. This is one of the best properties of modern connections, and it costs almost nothing.
:::

::: exercise Three people
Asha, Ravi and Meera want one shared secret. Can the same trick do it?
---
Yes, with one more round: each passes on what they received, raised to their own secret.
```python run
p, g = 23, 5
a, b, c = 6, 15, 9
print(pow(pow(pow(g, a, p), b, p), c, p),       # Meera, last
      pow(pow(pow(g, b, p), c, p), a, p),       # Asha, last
      pow(pow(pow(g, c, p), a, p), b, p))       # Ravi, last
```
All get g^(a×b×c). For large groups this takes many rounds, so real messengers use smarter arrangements in the form of a tree.
:::

::: quiz What does a listener have to solve to get the shared number?
- [ ] Multiply A and B
- [x] Find a from g^a, the discrete logarithm
- [ ] Guess the prime
---
Multiplying gives g^(a+b), and that is not g^(a×b).
:::

::: recap
- Both compute g^(ab), and the public only sees g^a and g^b.
- Feed the result into a key derivation function.
- Without proof of identity, a middle person can sit between you.
- Fresh secrets each time give forward secrecy.
:::
