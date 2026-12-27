---
title: Hide and seal at once
lead: Hiding without sealing has broken more systems than weak ciphers ever did. Modern tools do both in one step, and that is the one you should use.
---
## In which order?

You have a cipher and a seal. There are three ways to combine them:

| Order | Result |
|---|---|
| Seal the text, then encrypt both | You must decrypt unknown data before you can check it |
| Seal the text, encrypt the text, send both | The seal may tell something about the text |
| **Encrypt, then seal the ciphertext** | Check first. If it is wrong, throw it away unread |

The third is right. It gives you one clear rule: **no unchecked byte is ever touched**.

```python run type toy
import hashlib, hmac, secrets

def stream(key, nonce, n):                       # a simple generator made of hashes
    out, i = b"", 0
    while len(out) < n:
        out += hashlib.sha256(key + nonce + i.to_bytes(8, "big")).digest()
        i += 1
    return out[:n]

def lock(master, text):
    hide, seal = (hmac.digest(master, w, "sha256") for w in (b"hide", b"seal"))    # two separate keys
    nonce = secrets.token_bytes(16)
    body = nonce + bytes(a ^ b for a, b in zip(text, stream(hide, nonce, len(text))))
    return body + hmac.digest(seal, body, "sha256")

def unlock(master, box):
    hide, seal = (hmac.digest(master, w, "sha256") for w in (b"hide", b"seal"))
    body, tag = box[:-32], box[-32:]
    if not hmac.compare_digest(tag, hmac.digest(seal, body, "sha256")):
        raise ValueError("this box was changed")
    nonce, hidden = body[:16], body[16:]
    return bytes(a ^ b for a, b in zip(hidden, stream(hide, nonce, len(hidden))))

key = secrets.token_bytes(32)
box = lock(key, b"pay 100")
print(unlock(key, box))
broken = box[:20] + bytes([box[20] ^ 1]) + box[21:]
try:
    unlock(key, broken)
except ValueError as e:
    print(e)
```

Remember [the attack](@one-time-pad) that turned 100 into 900. It ends here.

## The ready-made tool

This combination is called **AEAD**: authenticated encryption with associated data. Two are used nearly everywhere: **AES-GCM** and **ChaCha20-Poly1305**. In a library it is three lines.

```python run type pkg vary
import os
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

key = AESGCM.generate_key(bit_length=256)
nonce = os.urandom(12)
label = b"order 1001"                                  # readable, but sealed as well
box = AESGCM(key).encrypt(nonce, b"2 tea, 1 coffee", label)
print(box.hex())
print(AESGCM(key).decrypt(nonce, box, label))
```

## What is the "associated data"?

Things that must stay readable but must not be changed or swapped: the order number, the receiver, the version.

::: predict Mallory leaves both boxes alone, but swaps their labels. What happens?
```python run pkg
import os
from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

key = AESGCM.generate_key(bit_length=256)
cipher = AESGCM(key)
n1, n2 = os.urandom(12), os.urandom(12)
rows = {"asha": (n1, cipher.encrypt(n1, b"balance 90", b"asha")),
        "ravi": (n2, cipher.encrypt(n2, b"balance 12", b"ravi"))}

rows["asha"], rows["ravi"] = rows["ravi"], rows["asha"]        # somebody swaps two rows in the database
for name, (nonce, box) in rows.items():
    try:
        print(name, cipher.decrypt(nonce, box, name.encode()))
    except InvalidTag:
        print(name, "refused, this box belongs to somebody else")
```
---
Both are refused. Without the label, both boxes would open perfectly, and Asha would have Ravi's balance. Encryption would have been correct, and the data wrong.
:::

## Rules for the nonce

With AES-GCM, using the same nonce twice under one key is worse than usual. It shows the XOR of the two messages **and** gives an attacker what they need to make false seals.

- **Counter:** simple and sure, if it never goes back.
- **Random, 12 bytes:** fine for up to about four thousand million messages with one key.
- If you cannot promise either, use a kind that forgives repeats, such as AES-GCM-SIV.

::: hand Where does the limit come from?
12 bytes are 96 bits. After how many random nonces do two equal ones become likely? And why is the allowed number much smaller?
---
Birthdays: about 2 to the power 48. That is when it is **likely**. We want it to be practically impossible, so the limit in the standard is 2 to the power 32, where the chance is about one in 8 thousand million.
```python run
n = 2**32
print(f"1 in {1 / (n * n / 2 / 2**96):,.0f}")
```
:::

::: quiz A box fails its check. What should the program tell the sender?
- [ ] Which byte was wrong
- [ ] What came out when it was decrypted anyway
- [x] Only that it was refused
---
Every extra detail is an answer to an attacker's question. Remember the padding oracle from [the last lesson](@modes).
:::

::: recap
- Encrypt, then seal, and check before you touch anything.
- In practice: AES-GCM or ChaCha20-Poly1305 from a library.
- Associated data ties the box to its place.
- One key, one nonce, one time.
:::
