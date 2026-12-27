---
title: Copied today, read in ten years
lead: Some attackers collect data that they cannot read. They are waiting for a machine that does not exist yet. For whom is that a problem already today?
---
## The idea

You learned in part 2 that a large [quantum computer](@quantum) would break RSA and elliptic curves. Nobody has one. But whoever **records** an encrypted connection today can keep it.

```sketch w=600 h=180 alt="Timeline: recorded in 2026, quantum computer perhaps in the 2030s, secret still matters until 2045. The red part is after the machine and before the secret expires."
line(20,70,580,70,{sw:2.5}); dot(60,70,'ink',11); text(60,44,'2026 copied',{size:17,anchor:'middle'}); dot(330,70,'mut',12); text(330,44,'the machine exists?',{size:17,c:'mut',anchor:'middle'}); dot(540,70,'own',12); text(520,44,'secret until',{size:17,c:'own',anchor:'middle'}); shape('line',[336,92,536,92],{c:'mut',sw:8}); text(436,124,'can be read, and still matters',{size:18,c:'mut',anchor:'middle'}); shape('line',[64,92,322,92],{c:'ok',sw:4}); text(193,124,'safe so far',{size:18,c:'ok',anchor:'middle'}); text(20,164,'nobody knows where the red point is',{size:18,c:'soft'})
```

This is called **harvest now, decrypt later**. How often does it really happen? It leaves no trace, so there are **no numbers**. That states store large amounts of traffic has been public knowledge for years. That they do it for this purpose is a judgement by several agencies. [[assessed]]

## For whom does it matter?

You need three numbers. ([Mosca's rule](@quantum))

- **How long** must it stay secret?
- **How long** does your change take?
- **When** might the machine come?

```python run type
from datetime import date

def judge(secret_years, change_years, machine_year, now=2026):
    late = now + change_years + secret_years - machine_year
    return "fine" if late <= 0 else f"too late by {late} years"

things = {"card number": (3, 2), "a business plan": (5, 3), "health records": (60, 5),
          "names of sources": (40, 3), "a chat about lunch": (0, 1)}
print(f"{'':<20}{'machine in 2032':<24}{'machine in 2040'}")
for name, (secret, change) in things.items():
    print(f"{name:<20}{judge(secret, change, 2032):<24}{judge(secret, change, 2040)}")
```

::: predict Look at the health records. Does it help to know the year of the machine more exactly?
---
Hardly. It is late in both columns. That is the useful thing about such a table: for some data the decision does **not depend** on the unknown number. So you can decide now, and stop arguing about the year.
:::

## Not everything is urgent in the same way

- **Encryption** is urgent, because of the copies.
- **Signatures** are less urgent: a signature that is forged in 2035 cannot change a login of 2026. The exception is things that must be trusted for a long time and are hard to replace: the key in a satellite, in a car, in a power meter.
- **Symmetric encryption** such as AES-256 stays. Only the way in which the key is agreed must change.

## The good news

For your browser it has mostly already happened. Large services and browsers agree on keys with a **double** method, one old and one new. ([Post-quantum](@post-quantum)) If one fails, the other holds. You did not have to do anything.

The rest has dates. The American NIST decided in October 2026 on the end of the old methods: discouraged after 2030, forbidden after 2035. A committee of India's central bank has proposed that banks finish by the end of 2029. It is a proposal, not yet a rule. Google wants to be finished by 2029 as well. All dates and sources are in the [crypto plan](@crypto-plan).

::: exercise What of yours will still matter in 2045?
Think of data about you that somebody could copy today. What would you still want to keep secret in twenty years?
---
Typical answers: health, family conflicts, political views, where you lived and with whom, the things you wrote when you were 19. For these the best protection is the oldest: do not send or store them if it is not necessary. **Data that does not exist cannot be harvested.**
:::

::: quiz Why is encryption more urgent than signatures when it comes to quantum computers?
- [ ] It is weaker
- [x] A recorded message can be decrypted later, but a forged signature cannot change the past
- [ ] Signatures do not use mathematics
---
Which is also why browsers started with the key agreement.
:::

::: recap
- Copies can wait. Encryption of long-lived secrets is urgent.
- Three numbers decide: secret for, change takes, machine comes.
- Much is already protected in two ways.
- That ends the part on attackers. Now we [make a plan](@planning-method).
:::
