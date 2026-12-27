---
title: Choosing well, and the classic mistakes
lead: You now know why each rule exists. Here they are on one page, for the day when you review somebody's code, or your own.
---
## Which tool for which job?

| I want to | Use | Not |
|---|---|---|
| Encrypt data or files | AES-256-GCM, ChaCha20-Poly1305 | ECB, or any mode without a seal |
| Check that data is unchanged, with a shared key | HMAC-SHA-256 | hash(key + data) |
| Store passwords | Argon2id, scrypt | SHA-256, MD5, encryption |
| Make a key from a password | Argon2id, scrypt | One simple hash |
| Make several keys from one | HKDF | Cutting it into pieces |
| Agree on a key | X25519 with ML-KEM-768 | Bare RSA |
| Sign | Ed25519, ML-DSA | RSA without PSS |
| Random numbers | `secrets`, the system's generator | `random`, the clock |
| Fingerprints | SHA-256, SHA-3, BLAKE2 | MD5, SHA-1 |
| Protect a connection | TLS 1.3 with certificate checks | Something of your own |

## Twelve mistakes, and where you met them

1. Inventing your own cipher. ([Kerckhoffs](@crypto-goals))
2. Encoding taken for encryption. ([Bytes](@bytes))
3. ECB. ([Modes](@modes))
4. A nonce used twice. ([Stream ciphers](@stream-ciphers), [signatures](@signatures))
5. Encryption without a seal. ([One-time pad](@one-time-pad))
6. A plain hash as a seal. ([MAC](@mac))
7. Comparing secrets with `==`. ([MAC](@mac))
8. Predictable randomness. ([Randomness](@randomness))
9. Fast hashes for passwords. ([Password hashing](@password-hashing))
10. Certificate checks switched off. ([TLS](@tls))
11. Error messages that say too much. ([Modes](@modes))
12. The key stored next to the lock. ([Secrets](@secrets-config))

::: exercise Review this code
Find the mistakes. There are at least seven.
```python plain unsafe
import random, hashlib, time
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes

random.seed(time.time())
PASSWORD = "teashop2026"
key = hashlib.md5(PASSWORD.encode()).digest()

def protect(text):
    text = text.ljust((len(text) // 16 + 1) * 16)
    e = Cipher(algorithms.AES(key), modes.ECB()).encryptor()
    return e.update(text.encode()), hashlib.sha256(text.encode()).hexdigest()

def token():
    return str(random.randint(0, 999999))
```
---
1. The password is **in the code**.
2. It is short, and made of the shop's name and a year.
3. A **fast** hash, MD5, turns it into a key.
4. There is **no salt**.
5. **ECB** shows patterns.
6. **No seal:** the hash can be recomputed by anyone, and so it proves nothing.
7. The hash of the **plaintext** goes along openly. If the text can be guessed, it is confirmed.
8. Tokens come from `random`, started with the **clock**.
9. There are only a million tokens.

It would pass every test that asks "does it decrypt again?" That is what makes cryptography so treacherous: broken code works perfectly well.
:::

## A tiny helper for reviews

```python run type
import re

checks = [
    (r"\bECB\b",                         "ECB mode shows patterns"),
    (r"\b(md5|sha1)\b",                  "old hash function"),
    (r"\brandom\.(random|randint|choice|seed)", "random is not for secrets, use the secrets module"),
    (r"verify\s*=\s*False|CERT_NONE",    "certificate check is off"),
    (r"(?i)(password|secret|key)\s*=\s*[\"'][^\"']{6,}", "secret in the code?"),
]
code = '''key = hashlib.md5(b"teashop").digest()
box = Cipher(algorithms.AES(key), modes.ECB())
answer = requests.get(url, verify=False)
PASSWORD = "teashop2026"
total = price * 3'''

for number, line in enumerate(code.splitlines(), 1):
    for pattern, why in checks:
        if re.search(pattern, line):
            print(f"line {number}: {why}")
```

It finds the obvious cases, and that is already useful. It cannot find a repeated nonce, or a missing seal. For those you need a person who knows what to ask. That is you, now.

::: idea The question for every system
**Where is the key, who can use it, and what happens when it has to be changed tomorrow?**
:::

::: quiz A colleague says: "The tests are green, so the encryption is right." What is the answer?
- [ ] Correct
- [x] The tests show that it can be undone with the key. They do not show that it cannot be undone without it
- [ ] Then more tests of the same kind are needed
---
Security is about what must **not** be possible. Compare with published test examples, use known libraries, and let somebody else read it.
:::

::: recap
- Choose from the table, and use a library.
- Broken cryptography looks exactly like working cryptography.
- Always ask where the key is.
:::
