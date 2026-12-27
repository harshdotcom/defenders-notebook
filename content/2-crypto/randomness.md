---
title: Real chance and pretended chance
lead: Every key begins as a random number. If somebody can guess the randomness, the best cipher in the world is a locked door with the key under the mat.
---
## Two kinds of random

Computers do exactly what they are told, so where does chance come from?

**Pretended** chance: start with a number, the **seed**, and compute a long, lively sequence from it. The same seed gives the same sequence. That is perfect for games and simulations.

**Real** chance: the operating system collects small unpredictable things, such as the exact timing of events and noise in the hardware. This is what keys need.

::: predict Meera makes a voucher code with the ordinary random module and the current second. How hard is it to guess?
```python run unsafe
import random

def voucher(second):
    random.seed(second)
    return "".join(random.choice("ABCDEFGHJKLMNPQRSTUVWXYZ23456789") for _ in range(12))

hers = voucher(1_766_800_123)
print(hers, "   looks like one of", 32**12)

for second in range(1_766_800_000, 1_766_803_600):           # she made it within this hour
    if voucher(second) == hers:
        print("found after", second - 1_766_800_000 + 1, "tries")
```
---
It looks like one of a million million million. In truth it is one of 3600, because nothing else went in. The strength of a key is the strength of its **source**, not its length.
:::

## Measure it in bits

If something is picked from N equally likely values, it holds log2(N) bits of **entropy**. One coin is one bit. Each further bit doubles the work of guessing.

```python run type
import math
for what, n in [("a coin", 2), ("a 4-digit PIN", 10**4), ("the second within one hour", 3600),
                ("4 words from a list of 7776", 7776**4), ("a 128-bit key", 2**128)]:
    print(f"{what:<30}{math.log2(n):>6.1f} bits")
```

The PIN is safe only because the card is locked after three tries. The key must survive without such help.

::: hand Dice words
Take five dice, or one die five times. The result, such as 4-1-6-2-2, picks one word from a public list with 6 × 6 × 6 × 6 × 6 = 7776 words. How many words do you need for at least 75 bits?
---
Each word is 12.9 bits. Six words are 77.5 bits. This is the **diceware** method. You can remember "kettle river orange stamp window cloud", and nobody can guess it, although the list and the method are public. Kerckhoffs would like it.
:::

## The right tool

```python run type vary
import secrets

print(secrets.token_bytes(16).hex())          # a 128-bit key
print(secrets.randbelow(6) + 1)               # a fair die
print("-".join(secrets.choice(["kettle", "river", "orange", "stamp", "cloud", "window"]) for _ in range(4)))
```

::: idea One rule
For anything secret, use the system's generator: in Python `secrets`, in Rust the `getrandom` crate or a cryptography library. Never `random`, and never the clock.
:::

::: case Debian, 2006 to 2008
A change in one Linux distribution's version of OpenSSL removed almost all the randomness. Only the process number was left, about 32,768 possibilities for each kind of key. For nearly two years, machines made keys that looked fine and were on a short list. Everyone affected had to make new ones. [[documented]] ([CVE-2008-0166](https://www.tenable.com/cve/CVE-2008-0166))
:::

Nobody could see it by looking at a key. Every single key looks random. Only when people collected **many** of them did the repeats show.

::: exercise The unfair die
A byte has 256 values. Somebody makes a die with `byte % 6`. Is it fair?
---
```python run
from collections import Counter
print(sorted(Counter(b % 6 for b in range(256)).items()))
```
Not quite. 256 is not divisible by 6, so 0 to 3 come up 43 times and 4 and 5 only 42 times. For a die that does not matter. In some signatures, a tiny unfairness like this has been enough to work out private keys from many signatures. `secrets.randbelow(6)` throws away the extra values and tries again.
:::

::: quiz A 256-bit key was made from a 6-digit number typed by the user. How strong is it?
- [ ] 256 bits
- [x] About 20 bits, because there are only a million possible inputs
- [ ] 6 bits
---
Turning a short secret into a long one does not add chance. It only makes it look better.
:::

::: recap
- Pretended chance is repeatable, real chance is not.
- Strength is counted at the source, in bits.
- `secrets` for secrets.
:::
