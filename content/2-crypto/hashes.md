---
title: Hashes, fingerprints for data
lead: Any amount of data goes in, a short fixed value comes out. Nobody can go back, and nobody can find a second input that fits.
---
## What it does

```python run type
import hashlib

for text in ["tea", "teA", "tea " * 1_000_000]:
    print(hashlib.sha256(text.encode()).hexdigest()[:32], f"from {len(text):,} letters")
```

**SHA-256** always gives 256 bits, which are 64 hex digits (half of them are shown here). The same input always gives the same value. A tiny change gives a completely different one. This is called the **avalanche** effect.

A good hash makes three things practically impossible:

1. **Going back:** from the value to an input.
2. **A second one:** another input with the same value as a given input.
3. **A collision:** any two inputs with the same value.

::: predict Do collisions exist at all?
---
They must. There are endlessly many inputs and only 2 to the power 256 values. So somewhere there are two inputs with the same value. The promise is not that none exist, but that nobody can **find** any.
:::

## Birthdays

How many people have to be in a room until two of them probably share a birthday? Most people say 183. The answer is 23.

::: hand Why so few?
The question is not "does somebody share **my** birthday?" but "is there **any** pair?" How many pairs are there among 23 people?
---
23 × 22 / 2 = **253** pairs. Each pair has a chance of 1 in 365. With 253 chances, more than half of all rooms have a match.
:::

For hashes this means: to find some collision among N values, you do not need N tries, but roughly the **square root** of N. A hash with 256 bits gives 128 bits of strength against collisions.

Let us see it with a hash that we cut down to 32 bits:

```python run type
import hashlib

def short(n):
    return hashlib.sha256(str(n).encode()).hexdigest()[:8]      # only 32 bits

seen = {}
n = 0
while short(n) not in seen:
    seen[short(n)] = n
    n += 1
print(f"{n} and {seen[short(n)]} both give {short(n)}")
print(f"found after {n:,} tries, out of {2**32:,} possible values")
```

```sketch w=600 h=165 alt="Bars: 32-bit hash falls after about 65 thousand tries, 64-bit after 4 thousand million, 160-bit SHA-1 was broken in 2017, 256-bit needs 2 to the 128."
bars(10,10,[['32 bits',16,'65 thousand tries','mut'],['64 bits',32,'4 thousand million','mut'],['160 bits',80,'2 to the 80','own'],['256 bits',128,'2 to the 128','ok']],{lw:90,bw:300})
```

## Old hashes die

- **MD5** (1992): collisions take less than a second on a laptop. Do not use it for security.
- **SHA-1** (1995): in February 2017, researchers from Google and the CWI in Amsterdam showed two different PDF files with the same SHA-1 value. It took about 9 million million million hash steps, a hundred thousand times fewer than the birthday method. [[documented]] ([Google](https://security.googleblog.com/2017/02/announcing-first-sha1-collision.html))
- **SHA-256** and **SHA-3**: no practical attack is known.

Why is a collision bad? If you **sign** a harmless contract, you really sign its hash. A second contract with the same hash then carries your signature too.

::: trap Fast is not always good
SHA-256 is made to be quick. For passwords that is exactly the wrong thing, because the guesser is quick as well. Use a [slow hash](@password-hashing) there.
:::

## What hashes are good for

- **Is this the file I wanted?** Compare the value from the maker's page with your own.
- **Has anything changed?** Store the values today, compare tomorrow.
- **Do I have this already?** Equal value, equal file. Git names every version this way.
- As a building block for seals, signatures and [trees](@merkle-trees).

```python run
import hashlib
from pathlib import Path

Path("menu.txt").write_text("tea 20\ncoffee 35\n")
before = hashlib.sha256(Path("menu.txt").read_bytes()).hexdigest()
Path("menu.txt").write_text("tea 20\ncoffee 3.5\n")
print("unchanged" if hashlib.sha256(Path("menu.txt").read_bytes()).hexdigest() == before else "somebody changed the menu")
```

::: exercise Hide a phone number?
A company publishes data and replaces each phone number by its SHA-256, "so that it is anonymous". Is it?
---
No. There are only about ten thousand million possible numbers with ten digits. A thief hashes all of them and compares. Here with a short range:
```python run
import hashlib
hidden = hashlib.sha256(b"9800004417").hexdigest()
print(next(n for n in range(9_800_000_000, 9_800_100_000) if hashlib.sha256(str(n).encode()).hexdigest() == hidden))
```
Going back is impossible only if there are too many inputs to try. Names, dates and numbers are never too many.
:::

::: quiz Why does a 256-bit hash have only 128 bits of strength against collisions?
- [ ] Half of the bits are wasted
- [x] Any pair is enough, and the number of pairs grows with the square of the number of tries
- [ ] Because of quantum computers
---
The birthday effect. For "find an input for **this** value", it still has 256 bits.
:::

::: recap
- Same input, same value. Small change, new value. No way back.
- Birthdays: collisions come after the square root of all values.
- MD5 and SHA-1 are finished. Use SHA-256 or SHA-3.
- Hashing guessable data hides nothing.
:::
