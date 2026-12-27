---
title: Certificates, who says that this is you?
lead: A public key without a name is worth little. A certificate ties the two together, and somebody you already trust has signed the knot.
---
## The missing link

You have a public key. Does it belong to your bank, or to [Mallory in the middle](@diffie-hellman)? You cannot see it in the numbers.

A **certificate** is a small document: "The key 3f9a... belongs to teashop.example. Valid until 1 March." It is **signed** by a **certificate authority**, a CA.

But whose key signed that? Another certificate says so, and so on, until you reach a key that is **already in your device**. Your phone and your browser came with a list of a hundred or more of these **roots**.

```sketch w=600 h=175 alt="A chain: the root in your device signs an intermediate, which signs the certificate of the shop."
flow(10,36,[['root,\nin your device','ok'],['middle\nauthority','ref'],['teashop\n.example','own']],{gap:70,bh:66,size:19}); text(170,28,'signs',{size:17,anchor:'middle',c:'soft'}); text(410,28,'signs',{size:17,anchor:'middle',c:'soft'}); text(12,150,'trust runs from left to right, and the first link decides',{size:18,c:'soft'})
```

## Build your own authority

```python run type pkg vary
import datetime as dt
from cryptography import x509
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
from cryptography.x509.oid import NameOID

def certificate(name, public_key, issuer, issuer_key, is_ca, days):
    now = dt.datetime.now(dt.timezone.utc)
    who = lambda n: x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, n)])
    return (x509.CertificateBuilder()
            .subject_name(who(name)).issuer_name(who(issuer)).public_key(public_key)
            .serial_number(x509.random_serial_number())
            .not_valid_before(now - dt.timedelta(minutes=5)).not_valid_after(now + dt.timedelta(days=days))
            .add_extension(x509.BasicConstraints(ca=is_ca, path_length=None), critical=True)
            .add_extension(x509.SubjectAlternativeName([x509.DNSName(name)]), critical=False)
            .sign(issuer_key, None))

root_key, shop_key, mallory_key = (Ed25519PrivateKey.generate() for _ in range(3))
root = certificate("my-root", root_key.public_key(), "my-root", root_key, True, 365)
shop = certificate("teashop.example", shop_key.public_key(), "my-root", root_key, False, 47)
fake = certificate("teashop.example", mallory_key.public_key(), "my-root", mallory_key, False, 47)

for name, c in [("shop", shop), ("fake", fake)]:
    try:
        c.verify_directly_issued_by(root)
        print(name, "is signed by our root")
    except Exception as e:
        print(name, "is refused:", type(e).__name__)
```

Mallory can write any name into a certificate, also that of the shop. What Mallory cannot do is sign it with the key of the root.

::: idea What the browser checks
1. Is the **name** in the certificate the name in the address bar?
2. Does the **chain** of signatures end at a root I trust?
3. Is it **still valid**, and not withdrawn?
4. Does the server really **have** the private key? It must sign something fresh.
:::

## What the padlock does not say

::: predict A page has a padlock and a valid certificate for `bank-secure-login.test`. Is it your bank?
---
The padlock says: you are really talking to **bank-secure-login.test**, and nobody is listening. It says nothing about who that is. Criminals get valid certificates too, for their own names, free of charge. So read [the name](@dns).
:::

## When an authority fails

There are many authorities, and your browser trusts **each one** for **every** name. One bad link anywhere is enough.

::: case DigiNotar, 2011
Attackers got into a Dutch certificate authority and issued certificates for hundreds of names, among them Google. For weeks, these were used to read the mail of people in Iran. The logs showed about 300,000 requests from there. The company told the public late, had no complete list of the false certificates, and weak passwords and no virus protection were found. All browsers removed its root. It went bankrupt. [[documented]] ([ENISA](https://www.enisa.europa.eu/media/news-items/operation-black-tulip))
:::

What was learned from it:

- **Certificate Transparency.** Every new certificate has to go into public lists that nobody can secretly change. You can look up which certificates exist for **your** name. How such a list works is in [Hash trees](@merkle-trees).
- **Shorter life.** Since March 2026 the maximum has been going down in steps, from 398 days to **47 days** in March 2029. A stolen key then does harm for a shorter time. [[documented]] ([CA/Browser Forum](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/))

::: exercise Renew in time
With 47 days, nobody can renew by hand any more. Write a check that says which certificates need to be renewed, if a third or less of their life is left.
---
```python run
import datetime as dt
today = dt.date(2027, 1, 10)
certificates = {"teashop.example": (dt.date(2026, 12, 1), dt.date(2027, 1, 17)),
                "orders.teashop.example": (dt.date(2027, 1, 2), dt.date(2027, 2, 18))}

for name, (start, end) in certificates.items():
    left, life = (end - today).days, (end - start).days
    print(f"{name:<24}{left:>3} of {life} days left", "RENEW" if left <= life / 3 else "")
```
In practice, a program does both, the check and the renewal, with a protocol called ACME. The free authority Let's Encrypt made it common.
:::

::: quiz Why does a browser trust a certificate from an authority you have never heard of?
- [ ] It asks the government
- [x] Its root is in the list that came with the browser or the system
- [ ] It does not, it asks you
---
The makers of browsers and systems decide who is in the list, by published rules, and they throw authorities out.
:::

::: recap
- A certificate ties a name to a key, and an authority signs it.
- The chain ends at a root in your device.
- A padlock confirms the name, not the intentions.
- Public lists and short lives limit the damage when an authority fails.
:::
