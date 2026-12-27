---
title: Moving to new cryptography
lead: The largest replacement of locks in the history of computing has started. You do not have to do it by hand, but you should know where your locks are.
---
## The dates

| Date | What | How firm |
|---|---|---|
| **End of 2029** | Google wants to have finished ([Google](https://blog.google/innovation-and-ai/technology/safety-security/cryptography-migration-timeline/)) | A company's own goal |
| **End of 2029** | India's banks, proposed by a committee of the central bank ([report](https://thequantuminsider.com/2026/12/09/indian-central-bank-panel-proposes-2029-target-for-quantum-safe-finance/)) | A proposal |
| **2030** | RSA and curves with today's usual strength are **discouraged** in the USA ([NIST IR 8547](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf)) | Final since October 2026 |
| **2035** | They are **forbidden** there | Same document |

NIST announced in December 2026 that it may set earlier dates. ([Statement](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security)) So plan for 2030, and be glad if you are finished before.

## Step 1: find your locks

Most organisations do not know where they use cryptography. Start with a list. A small search program helps for your own code:

```python run type
import re

files = {
    "login.py": "key = rsa.generate_private_key(65537, 2048)\nh = hashlib.md5(data)",
    "backup.sh": "openssl enc -aes-256-gcm -in photos.tar",
    "server.conf": "ssl_protocols TLSv1.2 TLSv1.3; ssl_ecdh_curve X25519MLKEM768:X25519;",
    "deploy.yml": "ssh-keygen -t ed25519",
}
rules = [(r"\brsa\b", "RSA", "replace by 2030"), (r"ed25519|ecdsa", "curve signature", "replace by 2030"),
         (r"mlkem", "ML-KEM", "good, already double"), (r"\bmd5\b|\bsha1\b", "old hash", "replace NOW"),
         (r"aes-256", "AES-256", "stays"), (r"tlsv1\.[01]\b", "old TLS", "replace NOW")]

for name, text in files.items():
    for pattern, what, todo in rules:
        if re.search(pattern, text, re.I):
            print(f"{name:<12}{what:<17}{todo}")
```

Notice the order that appears by itself. **MD5 is a problem today**, without any quantum computer. It is embarrassing to have a plan for 2035 and MD5 in the login.

## Step 2: put them in order

```sketch w=600 h=230 alt="A square with two axes: how long the secret lasts, and how hard the change is. Top right first."
line(80,190,560,190,{c:'soft'}); line(80,190,80,20,{c:'soft'}); text(320,220,'how hard to replace',{size:18,c:'soft',anchor:'middle'}); text(8,40,'secret\nfor long',{size:16,c:'soft'}); box(330,30,220,66,'start now:\nhealth archive, devices',{c:'mut',fill:'mut',tc:'ink',size:17}); box(96,30,220,66,'soon: connections,\noften just an update',{c:'own',fill:'own',tc:'ink',size:17}); box(330,108,220,66,'plan it with the next\nnew device',{c:'ref',fill:'ref',tc:'ink',size:17}); box(96,108,220,66,'comes by itself:\nbrowser, phone',{c:'ok',fill:'ok',tc:'ink',size:17})
```

::: predict Where would you put: (a) the shop's website, (b) a power meter that hangs on the wall for 15 years, (c) chats with a doctor?
---
(a) Bottom left or top left: an update of the server is enough. (b) Right side: it is hard to replace, and so its keys for updates have to be ready for the future **before** it is hung up. (c) Top left: secret for a long time, but the messenger does the change for you. Choose one that has already done it.
:::

## Step 3: make it exchangeable

Whatever you build now: the method must be **one line in a setting**, and the data must say which method was used. You did this in the [vault](@project-vault), with the version at the beginning of the file. This is called **crypto agility**, and it is an always-right step. It helps whether the quantum computer comes in 2032, in 2050 or never.

## Step 4: for most people

1. **Update** browsers, phones, servers. The double method comes with it.
2. **Ask suppliers:** "When will you support ML-KEM and ML-DSA? Can your devices still get new keys by update?"
3. **For new devices** with a long life: no answer, no order.
4. **Do not** build it yourself, and do not buy "quantum encryption" boxes from unknown sellers. NIST, NSA and others recommend the ordinary mathematical methods. ([Post-quantum](@post-quantum))

::: exercise Three questions for one supplier
Choose a device or service that you will still use in ten years. Write a short mail with three questions about cryptography.
---
For example: "Which methods do you use for signatures of your updates? By when do you support ML-DSA or SLH-DSA? Can devices that we buy today be changed over without exchanging the hardware?" The answer "our experts are working on it" is a no.
:::

::: quiz You find MD5 for passwords, RSA-2048 for the website and AES-256 for backups. What do you do first?
- [ ] Replace RSA, because of quantum computers
- [x] Replace MD5, because it is a danger today
- [ ] Replace AES-256
---
Then the connections, usually by an update. AES-256 can stay.
:::

::: recap
- Plan for 2030, and expect dates to move closer.
- List, order, make it exchangeable, ask suppliers.
- Today's weak spots come before tomorrow's.
- Most of it comes by updates, if you install them.
:::
