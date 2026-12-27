---
title: Post-quantum cryptography in practice
lead: The replacements exist, they are standardised, and they are already running in your browser. What is left is the long work of changing everything else.
---
## The new tools

| Standard | Name | Job | Built on |
|---|---|---|---|
| [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final) | ML-KEM | Agree on a key | Structured lattices |
| [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final) | ML-DSA | Sign | Structured lattices |
| [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final) | SLH-DSA | Sign, very cautious | Only hashes |

All three were published on 13 August 2024. Two more are on their way: a compact signature called FN-DSA, still in development in December 2026, and **HQC**, chosen in March 2025 as a reserve for agreeing on keys. It rests on a different problem, in case lattices disappoint. [[documented]] ([NIST](https://csrc.nist.gov/Projects/post-quantum-cryptography/post-quantum-cryptography-standardization))

## A KEM is a little different

In Diffie-Hellman, both sides contribute. With a **key encapsulation mechanism**, one side makes a pair of keys. The other side uses the public key to create a random secret **and** a box that contains it.

```python run type pkg vary
from cryptography.hazmat.primitives.asymmetric.mlkem import MLKEM768PrivateKey

asha = MLKEM768PrivateKey.generate()
public = asha.public_key()

ravis_secret, box = public.encapsulate()            # Ravi: a secret, and a box to send
ashas_secret = asha.decapsulate(box)                # Asha opens the box

print("equal:", ravis_secret == ashas_secret, ravis_secret.hex()[:24])
print("public key:", len(public.public_bytes_raw()), "bytes, box:", len(box), "bytes")
```

::: predict With curves, public key and answer are 32 bytes each. What does the larger size change?
---
For a web page, almost nothing: about two kilobytes more. For a small sensor that sends ten bytes a day by radio, a lot. And some old network boxes had never seen such a large first message and stumbled over it. **Size**, not speed, is the cost.
:::

## Belt and braces

ML-KEM is young. Curves are old, but in danger from quantum computers. So use **both** and mix the two secrets. An attacker then has to break both.

```sketch w=600 h=185 alt="Two secrets, one from X25519 and one from ML-KEM, go into a key derivation function. One key comes out."
box(10,20,180,50,'X25519',{c:'ref',fill:'ref',tc:'ink'}); box(10,100,180,50,'ML-KEM-768',{c:'heap',fill:'heap',tc:'ink'}); arrow([194,45],[266,74]); arrow([194,125],[266,96]); box(270,58,120,54,'mix (KDF)',{c:'soft',tc:'ink'}); arrow([394,85],[446,85]); box(450,58,130,54,'one key',{c:'own',fill:'own',tc:'ink'}); text(12,178,'safe as long as at least one of them holds',{size:18,c:'ok'})
```

```python run type pkg vary
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.asymmetric.mlkem import MLKEM768PrivateKey
from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey
from cryptography.hazmat.primitives.kdf.hkdf import HKDF

def mix(first, second, conversation):
    return HKDF(hashes.SHA256(), 32, None, b"hybrid example v1" + conversation).derive(first + second)

asha_x, asha_m = X25519PrivateKey.generate(), MLKEM768PrivateKey.generate()          # Asha sends both public keys
ravi_x = X25519PrivateKey.generate()                                                 # Ravi answers
secret_m, box = asha_m.public_key().encapsulate()

seen = box + ravi_x.public_key().public_bytes_raw() + asha_x.public_key().public_bytes_raw()
key_ravi = mix(secret_m, ravi_x.exchange(asha_x.public_key()), seen)
key_asha = mix(asha_m.decapsulate(box), asha_x.exchange(ravi_x.public_key()), seen)
print(key_ravi == key_asha, key_asha.hex()[:24])
```

This shows the principle. Browsers use a carefully specified version of it, with the name **X25519MLKEM768**. You do not have to do anything: a current browser and a current server agree on it by themselves.

## The dates

- **27 October 2026:** NIST's plan for the change became final. RSA and curves are to be **deprecated after 2030** and **disallowed after 2035** for American agencies. [[documented]] ([NIST IR 8547](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf))
- **22 June 2026:** an American executive order set earlier dates for the most important government systems: the end of **2030** for agreeing on keys, the end of **2031** for signatures. ([Cloudflare's summary](https://blog.cloudflare.com/post-quantum-eo-2026))
- **3 December 2026:** NIST announced that a "more aggressive" timeline will follow soon. When this page was written, it had not been published. ([NIST](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security))
- **India:** a committee of the Reserve Bank proposed on 9 December 2026 that banks finish the change by the end of **2029**. It is a proposal, not a rule. [[reported]] ([Quantum Insider](https://thequantuminsider.com/2026/12/09/indian-central-bank-panel-proposes-2029-target-for-quantum-safe-finance/))

## Which first?

Agreeing on keys comes first, because recordings from today can be opened later. Signatures come second: nobody can forge a signature **in the past**. The exceptions are things that must be trusted for a very long time, such as the key that a machine uses to check its own updates for twenty years.

::: idea Crypto agility
Assume that you will have to change again. Write your programs so that the algorithm is **a setting in one place**, and that data says which algorithm it was protected with.
:::

::: exercise A box with a label
Write `protect` and `open_box` so that old data can still be read after you change the algorithm. Use the hash-based toy ciphers below as stand-ins.
```python run toy
import hashlib
def toy(name, key, data):
    pad = hashlib.new(name, key).digest() * (len(data) // 20 + 1)
    return bytes(a ^ b for a, b in zip(data, pad))
print(toy("sha256", b"k", toy("sha256", b"k", b"tea")))
```
---
```python run toy
import hashlib

def toy(name, key, data):
    pad = hashlib.new(name, key).digest() * (len(data) // 20 + 1)
    return bytes(a ^ b for a, b in zip(data, pad))

suites = {1: "sha256", 2: "sha3_256"}           # the number travels with the data
current = 2
allowed = {1, 2}                                # take 1 out when all old data is converted

def protect(key, data, suite=None):
    suite = suite or current
    return bytes([suite]) + toy(suites[suite], key, data)

def open_box(key, box):
    if box[0] not in allowed:
        raise ValueError("this method is no longer accepted")
    return toy(suites[box[0]], key, box[1:])

old = protect(b"k", b"from 2020", suite=1)
print(open_box(b"k", old), open_box(b"k", protect(b"k", b"from today")))
```
The list `allowed` is as important as the label. Without it, an attacker could relabel a message and force the weakest old method. This is a **downgrade attack**. Real systems also put the label under the seal.
:::

::: quiz Why combine a curve with ML-KEM, and not use ML-KEM alone?
- [ ] It is faster
- [x] If a weakness is found in the younger one, the older one still protects against today's computers
- [ ] The law demands it everywhere
---
For high-security government systems, some authorities prefer the new one alone. For most others, the combination is the usual advice today.
:::

::: recap
- ML-KEM for keys, ML-DSA and SLH-DSA for signatures.
- Combine old and new until the new one has grown up.
- Keys first, then signatures.
- Label your data, keep a list of allowed methods, and expect the next change.
:::
