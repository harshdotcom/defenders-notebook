---
title: Dividing on a clock
lead: There are no fractions on a clock, and yet you can undo a multiplication. The method is 2,300 years old, and it runs every time you open a secure page.
---
## Undo a multiplication

On a normal line you undo "times 3" with "divided by 3". On a clock with 7 numbers there is no third. But look: 3 × 5 = 15 → 1. So "times 5" undoes "times 3".

::: hand Check it
Take 4 on the clock with 7. Multiply by 3, then by 5. What do you get?
---
4 × 3 = 12 → 5. 5 × 5 = 25 → 4. Back again.
:::

5 is called the **inverse** of 3. For small clocks you can just try all numbers:

```python run type
def inverse_slow(a, m):
    return next((x for x in range(1, m) if a * x % m == 1), None)

print("mod 7: ", {a: inverse_slow(a, 7) for a in range(1, 7)})
print("mod 12:", {a: inverse_slow(a, 12) for a in range(1, 12)})
```

::: predict Why do some numbers have no inverse on the clock with 12?
---
2, 3, 4, 6, 8, 9 and 10 share a divisor with 12. If you go in steps of 4 on a clock of 12, you visit 4, 8, 0, and never 1. A number has an inverse exactly when it has **no common divisor** with the modulus. On a clock with a **prime** number, every number except 0 has one. Another reason to like primes.
:::

## Euclid's old method

The greatest common divisor of two numbers: divide, keep the remainder, and repeat with the smaller pair. When the remainder is 0, the last number is the answer. Euclid wrote this down around 300 BC.

::: trace Euclid with 60 and 17
```python run
a, b = 60, 17
while b:
    print(f"{a} = {a // b} x {b} + {a % b}")
    a, b = b, a % b
print("greatest common divisor:", a)
```
@ 1 | How often does 17 fit into 60? Three times, and 9 are left.
```sketch w=600 h=100 alt="A bar of 60 is covered by three bars of 17 with 9 left over."
box(10,14,540,30,'60',{c:'ref',fill:'ref',tc:'ink'}); [0,1,2].forEach(i=>box(10+i*153,50,150,30,'17',{c:'heap',fill:'heap',tc:'ink'})); box(472,50,78,30,'9',{c:'own',fill:'own',tc:'ink'})
```
@ 3-4 | Now the same with 17 and 9. Any number that divides 60 and 17 must also divide what is left.
```sketch w=600 h=100 alt="A bar of 17 is covered by one bar of 9 with 8 left."
box(10,14,510,30,'17',{c:'heap',fill:'heap',tc:'ink'}); box(10,50,268,30,'9',{c:'own',fill:'own',tc:'ink'}); box(282,50,238,30,'8',{c:'mut',fill:'mut',tc:'ink'})
```
@ 5 | It ends with 1: the two numbers have nothing in common, so 17 has an inverse on the clock with 60.
```sketch w=600 h=100 alt="A bar of 9 is covered by one bar of 8 with 1 left."
box(10,14,450,30,'9',{c:'own',fill:'own',tc:'ink'}); box(10,50,398,30,'8',{c:'mut',fill:'mut',tc:'ink'}); box(412,50,48,30,'1',{c:'ok',fill:'ok',tc:'ink'})
```
:::

Run the same steps backwards, and you get the inverse. Computers carry the extra numbers along on the way:

```python run type
def inverse(a, m):
    old, new = (a, 1), (m, 0)                    # (remainder, how many a's are in it)
    while new[0]:
        q = old[0] // new[0]
        old, new = new, (old[0] - q * new[0], old[1] - q * new[1])
    if old[0] != 1:
        raise ValueError(f"{a} has no inverse mod {m}")
    return old[1] % m

print(inverse(17, 60), 17 * inverse(17, 60) % 60)
print(inverse(3, 7), pow(3, -1, 7))              # Python can do it too
```

It is quick even for numbers with thousands of digits.

## Fermat's little theorem

Here is a small wonder. Take a prime p and any number a that is not a multiple of p. Then

**a to the power (p - 1) is always 1 (mod p).**

```python run type
p = 13
print([pow(a, p - 1, p) for a in range(1, p)])
print("and if the number is not a prime:")
print([pow(a, 14, 15) for a in range(1, 15)])
```

::: hand Use it
What is 5^100 mod 13? You need no computer.
---
5^12 is 1. And 100 = 8 × 12 + 4. So 5^100 = 5^4 = 625. 625 = 48 × 13 + 1, so the answer is **1**.

**In the exponent you count on a different clock**, one with p - 1 numbers. Remember this sentence. RSA is made of it.
:::

The theorem is also a quick test for primes: if a^(n-1) is not 1, then n is certainly not a prime. With a small improvement, this is how your computer finds primes with hundreds of digits.

::: exercise Find a prime
Find the first prime above one million, using only this test with a = 2, 3, 5 and 7.
---
```python run
n = 1_000_001
while any(pow(a, n - 1, n) != 1 for a in (2, 3, 5, 7)):
    n += 2
print(n, all(n % d for d in range(2, 1001)))
```
The second value checks it the slow way. A few rare numbers fool this simple test, so real programs use the improved version, called Miller-Rabin.
:::

::: quiz When does a number have an inverse mod m?
- [ ] Always
- [x] When it shares no divisor with m except 1
- [ ] When it is a prime
---
9 is not a prime, and it has the inverse 9 on the clock with 10: 81 ends in 1.
:::

::: recap
- An inverse undoes a multiplication on the clock.
- Euclid finds it quickly, if there is no common divisor.
- Fermat: a^(p-1) = 1. In the exponent you count mod p - 1.
:::
