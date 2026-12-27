---
title: Counting on a clock
lead: Everything about pairs of keys rests on one kind of arithmetic. You have used it all your life to read the time.
---
## Going round

It is 9 o'clock. In 5 hours it is 2, not 14. You added, and then you took away 12.

Mathematicians write 9 + 5 ≡ 2 (**mod** 12). In Python it is `(9 + 5) % 12`. The result is always the **remainder** after dividing.

```sketch w=600 h=230 alt="A clock with 12 numbers. Starting at 9 and going 5 steps ends at 2."
clock(130,116,92,12,{9:'ref',2:'ok'},{size:17}); arrow([40,86],[196,56],{bend:.42,c:'own'}); text(270,90,'9 + 5 = 14',{size:24}); text(270,126,'14 = 12 + 2',{size:24}); text(270,162,'so it is 2 o\'clock',{size:24,c:'ok'}); text(270,206,'the number of hours is the modulus',{size:18,c:'soft'})
```

You can take the remainder at any time, also in the middle. The result stays the same. That keeps numbers small.

::: hand Practise with 7 hours
Work on a clock with 7 numbers, 0 to 6. What is 5 + 4? What is 5 × 4? What is 5 × 5 × 5 × 5? (Take the remainder after each step.)
---
5 + 4 = 9 → **2**. 5 × 4 = 20 → **6**. And: 5 × 5 = 25 → 4. 4 × 5 = 20 → 6. 6 × 5 = 30 → **2**.
```python run
print((5 + 4) % 7, (5 * 4) % 7, 5**4 % 7)
```
:::

## Powers jump around

On an ordinary line, powers grow and grow: 3, 9, 27, 81. If I tell you that some power of 3 is about a million, you can feel your way to the answer. On a clock they jump.

```python run type
p = 17
x = 1
for k in range(1, 17):
    x = x * 3 % p
    print(f"3^{k:<2} = {x:>2}  {'.' * x}#")
```

::: predict Look at the list. For which k is 3^k equal to 11? Is there a rule that tells you without the list?
---
k = 7. And no, nobody knows a quick rule. Neighbouring powers have nothing to do with each other. If the modulus has 17 values, you look through the list. If it has 600 digits, there is no list.
:::

This is the first **one-way street** of this part:

- **Forward:** given k, compute 3^k. Easy.
- **Backward:** given 3^k, find k. Nobody knows an efficient way with ordinary computers.

The backward question is called the **discrete logarithm**.

## Forward is really easy

How do you compute 3 to the power of a number with 600 digits? Not by multiplying that many times. **Square** instead: from x² you get x⁴, from that x⁸, and so on. Each step doubles.

```python run type
def power(base, exponent, mod):
    result, steps = 1, 0
    while exponent:
        if exponent % 2:                     # this bit is needed
            result = result * base % mod
        base = base * base % mod             # the next doubling
        exponent //= 2
        steps += 1
    return result, steps

print(power(3, 7, 17))
big = 2**2048 - 123456789
print(power(3, big, 2**2203 - 1)[1], "doublings, for a number with", len(str(big)), "digits")
print(power(3, big, 2**2203 - 1)[0] == pow(3, big, 2**2203 - 1))
```

Python has this built in, as `pow(base, exponent, mod)`.

::: hand Square and multiply on paper
Compute 3^13 mod 17. Hint: 13 = 8 + 4 + 1.
---
3^1 = 3. 3^2 = 9. 3^4 = 81 → 81 - 68 = 13. 3^8 = 169 → 169 - 153 = 16. So 3^13 = 16 × 13 × 3 = 624 → 624 - 612 = **12**. Look at the list above: right.
:::

## Not every clock is equally good

On a clock with 17 numbers, the powers of 3 visit **every** number from 1 to 16 before they repeat. 3 is called a **generator**. The powers of 2 visit only half. Primes such as 17 make this work well, and that is why prime numbers appear everywhere from here on.

::: exercise Find the generators
Which numbers from 2 to 10 are generators on the clock with 11?
---
```python run
p = 11
for g in range(2, 11):
    visited = {pow(g, k, p) for k in range(1, p)}
    print(g, "generator" if len(visited) == p - 1 else f"visits only {len(visited)}")
```
If the powers visit only a few numbers, an attacker needs to search only among those. So real systems choose their numbers with care, and you should take theirs, not your own.
:::

::: quiz Why is the discrete logarithm hard on a clock, but easy on an ordinary line?
- [x] On a line the powers grow steadily, so you can feel your way. On a clock they jump without any visible order
- [ ] The clock has more numbers
- [ ] Clocks use prime numbers
---
"Too high, too low" does not help you if the next value may be anywhere.
:::

::: recap
- mod means: keep only the remainder.
- Powers by squaring: a few thousand steps, even for giant numbers.
- Backwards, the discrete logarithm, has no known quick way.
:::
