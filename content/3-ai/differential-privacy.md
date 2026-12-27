---
title: Useful numbers without giving anyone away
lead: You can publish statistics about people so that nobody can find out anything about a single one of them. The trick is a coin, thrown honestly.
---
## The embarrassing question

You want to know how many helpers have ever taken money from the till. Nobody will admit it. So let each person throw a coin, secretly:

- **Heads:** answer truthfully.
- **Tails:** throw again, and say "yes" for heads and "no" for tails.

A "yes" now proves nothing. It may be the coin. And still you can work out the total.

::: hand Work it out
Of 1000 people, 330 say "yes". How many really did it, roughly?
---
About half, 500, answered by coin, and half of those said yes: 250. So 330 - 250 = **80** true yes answers came from the other 500 people. That is 16 percent, so about **160** of 1000.
:::

```python run type
import random
random.seed(8)

truth = [random.random() < 0.16 for _ in range(100_000)]

def answer(real):
    if random.random() < 0.5:
        return real
    return random.random() < 0.5

yes = sum(answer(t) for t in truth) / len(truth)
print(f"said yes: {yes:.1%}   estimate of the truth: {2 * yes - 0.5:.1%}   real: {sum(truth) / len(truth):.1%}")
```

This is 60 years old and is called **randomised response**. It was the seed of a large idea.

## The promise, exactly

::: predict A report says: "average salary of the 10 employees: 52,000". Next month Asha joins, and it says: "average of the 11: 50,000". What do you know now?
---
Asha's salary: 11 × 50,000 - 10 × 52,000 = **30,000**. Each report alone looked harmless. The **difference** gives her away.
:::

**Differential privacy** promises exactly this: the result looks almost the same whether **you** are in the data or not. "Almost" has a number, **epsilon** (ε). Small ε means strong protection and more noise.

For counting, you add random noise of size 1/ε:

```python run type
import math, random
random.seed(1)

def noise(scale):                                   # the Laplace distribution
    u = random.random() - 0.5
    return -scale * math.copysign(math.log(1 - 2 * abs(u)), u)

with_asha, without_asha = 120, 119
for eps in [0.1, 1, 10]:
    a = [round(with_asha + noise(1 / eps)) for _ in range(6)]
    b = [round(without_asha + noise(1 / eps)) for _ in range(6)]
    print(f"epsilon {eps:<4} with Asha {a}   without {b}")
```

With ε = 0.1, nobody can say from the numbers whether Asha is included. With ε = 10, it is nearly plain to see.

```sketch w=600 h=170 alt="Two wide overlapping bell shapes for small epsilon, two narrow separate ones for large epsilon."
const hill=(cx,s,c)=>{let d='';for(let x=-90;x<=90;x+=6){const y=120-86*Math.exp(-Math.abs(x)/s);d+=(d?'L':'M')+(cx+x)+' '+y+' '}shape('path',[d],{c,sw:2.4,r:.3})}; hill(120,46,'ref'); hill(138,46,'own'); hill(420,10,'ref'); hill(456,10,'own'); text(30,150,'small epsilon: with or without me?',{size:18,c:'ok'}); text(352,150,'large: easy to tell',{size:18,c:'mut'})
```

## The budget runs out

Each answer gives away a little. If somebody asks the same question a thousand times and takes the average, the noise disappears.

```python run
import math, random
random.seed(2)
def noise(scale):
    u = random.random() - 0.5
    return -scale * math.copysign(math.log(1 - 2 * abs(u)), u)

for n in [1, 100, 100_000]:
    print(f"{n:>7} questions, average {sum(120 + noise(10) for _ in range(n)) / n:.2f}")
```

So there is a **privacy budget**. The epsilons of all answers add up, and when the budget is used up, there are no more answers.

## In machine learning

While a model learns, each example pushes the weights a little. Limit how strongly any single example may push, and add noise to the sum. This is called DP-SGD. The model then learns what many people have in common and hardly anything about one of them, which is exactly what [the last lesson](@memorisation) asked for. The price: less accuracy, above all for small groups, and more computing time.

::: exercise Choose the number
A town publishes how many people use each of 200 bus stops per day. The counts lie between 5 and 5000. With ε = 1 for each count, how strong is the effect of the noise on a stop with 5 people, and on one with 5000?
---
The noise is about ±1 to 3. For 5000 people nobody notices. For 5, it may say 3 or 8. Small groups are both **the hardest to protect and the hardest to count**. A usual answer is to publish small numbers only as "fewer than 10".
:::

::: quiz Why is it not enough to remove the names from a data set?
- [ ] Names are easy to guess
- [x] A combination of ordinary facts, such as postcode, birthday and job, often fits only one person
- [ ] It is enough
---
Differential privacy makes no assumption about what the attacker already knows. That is its real strength.
:::

::: recap
- Noise lets each person deny, and the total is still right.
- Epsilon says how much one person can change the result.
- Every answer uses up some of the budget.
:::
