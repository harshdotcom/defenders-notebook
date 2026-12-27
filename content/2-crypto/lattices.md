---
title: Hiding in noise
lead: A set of simple equations, each one slightly wrong on purpose. This is the new foundation on which much of the internet is being rebuilt.
---
## Equations with small mistakes

Two unknown numbers, two equations. You learned at school how to solve this.

- 3s + 5t = 21
- 2s + 1t = 7

Now somebody adds a small error to each right side: sometimes +1, sometimes -1, sometimes 0. The errors are secret. On a clock with 97 numbers, with hundreds of unknowns, nobody knows an efficient way to find s and t, not even with a quantum computer. The problem is called **learning with errors**, LWE. Oded Regev described it in 2005.

::: predict Why does the school method not simply give an answer that is almost right?
---
The school method multiplies equations and subtracts them from each other, many times. Each time the small errors are multiplied as well. After a few steps they are as large as the clock, and the answer is pure noise.
:::

```sketch w=600 h=200 alt="A grid of points, a lattice. A target lies near one of the points. Finding the nearest is easy in two dimensions, hard in hundreds."
for(let i=0;i<7;i++)for(let j=0;j<4;j++)dot(40+i*46+j*18,30+j*44,(i===4&&j===2)?'ok':'dim',(i===4&&j===2)?15:9); dot(272,130,'mut',12); text(286,140,'target',{size:18,c:'mut'}); text(400,60,'which grid point\nis nearest?',{size:20}); text(400,130,'easy on paper,\nhopeless in 700\ndimensions',{size:18,c:'soft'})
```

You can also see it as a picture: a regular grid of points, a **lattice**, and a target near one of them. That is why people speak of lattice cryptography.

## Encrypt one bit

::: trace How the noise hides a bit
```python run
q = 97
bit = 1
shifted = bit * (q // 2)
noise = 5
print((shifted + noise) % q, "is nearer to", q // 2, "than to 0, so the bit is 1")
```
@ 1-3 | Put the bit far apart on the clock: 0 stays at 0, and 1 goes to the other side, to 48.
```sketch w=600 h=170 alt="A clock with 0 at the top and 48 at the bottom."
oval(60,14,140,140,'',{c:'soft'}); dot(130,14,'ref',14); dot(130,154,'own',14); text(142,18,'bit 0',{size:19,c:'ref'}); text(146,164,'bit 1',{size:19,c:'own'}); text(300,80,'as far apart as possible',{size:20})
```
@ 4 | Add small noise. It moves a little away.
```sketch w=600 h=170 alt="The point moved a little from the bottom."
oval(60,14,140,140,'',{c:'soft'}); dot(130,14,'ref',14); dot(130,154,'dim',10); dot(104,148,'mut',14); text(60,166,'53',{size:19,c:'mut'}); text(300,80,'a little noise',{size:20})
```
@ 5 | Whoever can remove everything **except** the small noise only asks: nearer to the top or to the bottom? The noise does no harm, as long as it is smaller than a quarter of the circle.
```sketch w=600 h=170 alt="The circle is split into an upper half for 0 and a lower half for 1."
oval(60,14,140,140,'',{c:'soft'}); line(50,84,210,84,{dash:true,c:'dim'}); text(130,60,'0',{size:26,anchor:'middle',c:'ref'}); text(130,130,'1',{size:26,anchor:'middle',c:'own'}); dot(104,148,'mut',12); text(300,80,'rounding gives the bit back',{size:20,c:'ok'})
```
:::

Now the whole system, small enough to read:

```python run type toy
import random
random.seed(4417)                                  # fixed, so that you see the same numbers

q, n, m = 97, 4, 12                                # clock, unknowns, equations
s = [random.randrange(q) for _ in range(n)]                             # private key
A = [[random.randrange(q) for _ in range(n)] for _ in range(m)]         # public
e = [random.choice([-1, 0, 1]) for _ in range(m)]                       # small errors
b = [(sum(x * y for x, y in zip(row, s)) + err) % q for row, err in zip(A, e)]    # public

def encrypt(bit):
    rows = [i for i in range(m) if random.random() < 0.5]               # add up a random half
    u = [sum(A[i][j] for i in rows) % q for j in range(n)]
    v = (sum(b[i] for i in rows) + bit * (q // 2)) % q
    return u, v

def decrypt(box):
    u, v = box
    rest = (v - sum(x * y for x, y in zip(u, s))) % q                   # noise, or 48 + noise
    return int(q // 4 < rest < 3 * q // 4)

print("one public equation:", A[0], "->", b[0])
for bit in [1, 0]:
    print("bit", bit, "becomes", encrypt(bit))
assert all(decrypt(encrypt(bit)) == bit for bit in [0, 1] * 2000)
print("4000 bits, all came back")
```

At most 12 small errors add up, so the noise is at most 12, and a quarter of the clock is 24. That is why it never fails here.

## From toy to standard

The real scheme is called **ML-KEM**, standardised as [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final) in August 2024. It uses the clock with 3329 numbers. Its private key is made of several hundred small numbers. To save space, the big table has extra structure, so that it can be computed from a short seed.

That structure makes it fast. It is also the place where researchers look for weaknesses.

::: case A new idea against structured lattices, 30 November 2026
Anthropic published four papers with a quantum method against exactly this kind of structured lattice. They say that an unreleased AI model found it. For the sizes that are in use, the method is hopelessly slow: a review group of cryptographers estimated far more than 2 to the power 1000 steps against the smallest standard size. So nothing is broken. But it is a step in a direction where nobody had made one before, and the review had only just begun. [[assessed]] ([analysis and links](https://postquantum.com/post-quantum/anthropic-lattice-attack-ml-kem/))

NIST said on 3 December that it "remains confident" in its standards. It asked organisations to move to them **faster**, not slower. [[documented]] ([NIST](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security))
:::

It is a good example of how to read such news. Three questions: Which problem exactly? For which sizes? Who has checked it?

::: exercise Break the small one
With n = 4 and q = 97 there are 97^4 = 88,529,281 possible keys. Is this toy safe? What would make the search harder: a larger q or a larger n?
---
No. A normal computer tries them all within minutes. A larger n helps far more, because it stands in the exponent. With n = 256 it would be 97^256. Clever methods are better than trying, so the real sizes come from estimating **those**.
:::

::: quiz What is the job of the small errors?
- [ ] They make the program random
- [x] Without them, the school method would find the key from the public equations
- [ ] They correct mistakes in transmission
---
Take the noise away, and the whole scheme is an exercise for the tenth class.
:::

::: recap
- LWE: simple equations plus small secret errors.
- The bit is put far apart on the clock, so that small noise can be rounded away.
- ML-KEM is the standard built on it.
- News about "broken" schemes: which problem, which size, who checked?
:::
