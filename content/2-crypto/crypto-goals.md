---
title: What cryptography promises
lead: Hiding a message is only one of its jobs. Start with the four promises, and with the rule that has held since 1883.
---
## Four promises

Asha sends a message to Ravi. Between them sits **Mallory**, who can read, change, delay and repeat everything on the line.

| Promise | The question | The tool |
|---|---|---|
| **Confidentiality** | Can Mallory read it? | Encryption |
| **Integrity** | Can Mallory change it without being noticed? | Seals (MACs), signatures |
| **Authenticity** | Is it really from Asha? | Seals, signatures, certificates |
| **Freshness** | Is it from now, or a copy from yesterday? | Counters, random challenges |

```sketch w=600 h=185 alt="Asha and Ravi talk over a line. Mallory sits on the line and can read, change, delay and repeat."
person(50,120,'Asha'); person(550,120,'Ravi'); arrow([80,80],[250,80],{c:'heap'}); arrow([350,80],[520,80],{c:'heap'}); person(300,130,'Mallory',{c:'mut'}); text(300,30,'read, change, delay, repeat',{size:19,anchor:'middle',c:'mut'}); text(300,176,'assume all four, always',{size:18,anchor:'middle',c:'soft'})
```

They are **separate** promises. A message can be perfectly hidden and still be changed by somebody who cannot read it. You will do exactly that in [the one-time pad](@one-time-pad).

::: predict A locked box arrives. Only Ravi has the key. Which promise is missing?
---
Several. Who put the letter into the box? Is it the same letter that Asha wrote, or did somebody swap the whole box? Is it the box from last week, delivered again? A lock on its own only answers "who can read it".
:::

## The words you need

- **Plaintext:** the readable message.
- **Ciphertext:** what it looks like after encryption.
- **Key:** the secret that decides **how** it is turned.
- **Algorithm** or **cipher:** the public recipe.

## Kerckhoffs's rule

::: idea The enemy knows the system
A system must stay safe even if everything about it is public, **except the key**. Auguste Kerckhoffs wrote this in 1883 about military ciphers.
:::

Why not keep the recipe secret as well? Because a recipe is in every program, in every phone, in the head of every person who worked on it. You cannot change it on Friday evening after it leaks. A key you can.

And there is a second reason. If the recipe is public, thousands of people try to break it. What survives that for twenty years has earned some trust. What was designed in secret has only convinced its designer.

::: trap Do not invent your own
In this part you will build many ciphers yourself. They are for learning, and each one is marked as a toy. For real data, use a known library with its recommended settings. The people who break ciphers for a living say the same about their **own** designs.
:::

## The two families

```sketch w=600 h=185 alt="One key: both sides hold the same key. Two keys: a public key to lock and a private key to open."
text(12,24,'one shared key',{size:20}); box(12,40,110,46,'same key',{c:'own',fill:'own',tc:'ink'}); box(160,40,110,46,'same key',{c:'own',fill:'own',tc:'ink'}); text(12,120,'fast, for all data.\nbut how do both sides get it?',{size:17,c:'soft'});
text(330,24,'a pair of keys',{size:20}); box(330,40,110,46,'public',{c:'ref',fill:'ref',tc:'ink'}); box(476,40,110,46,'private',{c:'own',fill:'own',tc:'ink'}); text(330,120,'slow, for small things.\nsolves the meeting problem',{size:17,c:'soft'})
```

Real systems use both: a pair of keys to agree on a shared one, and the shared one for everything after that. We go through them in the same order.

::: quiz A company sells "unbreakable encryption with a secret algorithm that nobody has ever seen". What does Kerckhoffs say?
- [ ] Good, secret is safer
- [x] The secrecy of the algorithm is a warning sign, because nobody could check it
- [ ] It depends on the price
---
"Nobody has broken it" and "nobody was able to look at it" are different sentences.
:::

::: recap
- Confidentiality, integrity, authenticity, freshness: four separate promises.
- Public recipe, secret key.
- One shared key for speed, a pair of keys for people who never met.
:::
