---
title: Digital signatures
lead: Only one person can make it, everyone can check it, and it fits exactly one document. That is more than ink ever managed.
---
## The other direction

With a public key you can lock a box for Meera. Turn it around: Meera does something with her **private** key, and everybody can check it with the **public** one.

| | Seal (MAC) | Signature |
|---|---|---|
| Who can make it | Everyone with the shared key | Only the owner of the private key |
| Who can check it | Everyone with the shared key | Everyone |
| Proof for a third person | No | Yes |

::: hand Sign with the toy RSA key
Meera's key is n = 55, e = 3, d = 27. She signs the number 8. Check it.
---
Signature: 8^27 mod 55. 8^2 = 64 → 9. 8^4 = 81 → 26. 8^8 = 676 → 16. 8^16 = 256 → 36. 27 = 16 + 8 + 2 + 1: 36 × 16 = 576 → 26. 26 × 9 = 234 → 14. 14 × 8 = 112 → **2**. Check: 2^3 = 8. It fits. Anyone can do the check, but only Meera could find the 2.
:::

Long documents are hashed first, and the hash is signed. That is why [collisions](@hashes) are so dangerous.

## In practice

```python run type pkg
from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey

meera = Ed25519PrivateKey.generate()
document = b"Meera sells 10 kilos of tea to Ravi for 4000 rupees"
signature = meera.sign(document)
print(len(signature), "bytes")

for text in [document, document.replace(b"4000", b"400")]:
    try:
        meera.public_key().verify(signature, text)
        print("valid:  ", text.decode())
    except InvalidSignature:
        print("INVALID:", text.decode())
```

## How it works inside: Schnorr's idea

How do you prove that you know a secret number without showing it? Work on a clock with a generator g, where the private key is x and the public key is y = g^x.

1. Pick a fresh random number k. Compute r = g^k.
2. Compute c = hash(r, message).
3. Compute s = k + c × x.

The signature is (r, s). To check: is g^s equal to r × y^c?

It must be, because g^s = g^(k + c×x) = g^k × (g^x)^c. The secret x is in s, but **hidden under k**, like under a one-time pad.

```python run type toy
import hashlib

p, q, g = 2267, 103, 354                       # g visits exactly q numbers on the clock p
x = 47                                         # private
y = pow(g, x, p)                               # public

def challenge(r, message):
    return int.from_bytes(hashlib.sha256(f"{r}|{message}".encode()).digest(), "big") % q

def sign(message, k):
    r = pow(g, k, p)
    return r, (k + challenge(r, message) * x) % q

def check(message, signature):
    r, s = signature
    return pow(g, s, p) == r * pow(y, challenge(r, message), p) % p

one = sign("pay 100", k=66)
print(one, check("pay 100", one), check("pay 900", one))
```

## The number that must never repeat

::: predict Somebody signs two messages with the same k. What can you compute?
```python run type
import hashlib
p, q, g, x = 2267, 103, 354, 47

def challenge(r, message):
    return int.from_bytes(hashlib.sha256(f"{r}|{message}".encode()).digest(), "big") % q

def sign(message, k):
    r = pow(g, k, p)
    return r, (k + challenge(r, message) * x) % q

(r1, s1), (r2, s2) = sign("pay 100", 66), sign("pay 250", 66)       # the same k twice
print("same r gives it away:", r1 == r2)
c1, c2 = challenge(r1, "pay 100"), challenge(r2, "pay 250")
print("private key:", (s1 - s2) * pow(c1 - c2, -1, q) % q)
```
---
The **private key**. s1 - s2 = (c1 - c2) × x, because k cancels out. Divide, and there it is. It is the pad used twice, once more.
:::

::: case PlayStation 3, 2010
Sony signed the software for its game console with ECDSA, which has such a k too. Instead of a new random number for each signature, the same one was always used. A group of hackers showed this on a stage and computed the key that was meant to stay secret for ever. ([overview](https://en.wikipedia.org/wiki/PlayStation_3_homebrew))
:::

Ed25519 avoids the trap: it computes k from the message and the key, so no random number is needed and none can repeat.

## What a signature does not say

- **When** it was made. For that, somebody has to add a trusted time.
- Whether the signer **read** it, or was tricked into signing.
- **Whose** key it is. "This public key belongs to Meera" is a claim of its own. Who signs **that**? The [next lesson](@certificates) is about exactly this.

::: exercise An update that goes backwards
A program accepts every update that is correctly signed by its maker. An attacker cannot make signatures, but has kept version 1.2, which has a known hole. What is the attack, and what is the cure?
---
The attacker offers the old, correctly signed version 1.2 again. The signature is valid, and the hole is back. Cure: the version number is part of the signed data, and the program refuses anything older than what it has. It is [freshness](@crypto-goals) once more. This attack is called a **rollback**.
:::

::: quiz Why can Ravi prove to a judge that Meera signed, but not that Asha sealed?
- [ ] Signatures are longer
- [x] Ravi has the seal key himself and could have made the seal. He does not have Meera's private key
- [ ] Seals expire
---
A proof only convinces others if the one who shows it could not have made it.
:::

::: recap
- Sign with the private key, check with the public one.
- The hash of the document is what gets signed.
- A repeated k gives away the private key. Ed25519 avoids it.
- A signature says neither when nor whose key it is.
:::
