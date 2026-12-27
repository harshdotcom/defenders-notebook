---
title: Attacking your own AI, and counting honestly
lead: "We tried a few tricks and it held." That is not a measurement. How do you find out how safe an AI system is, if it answers differently every time?
---
People who attack a system on behalf of its owner are called a **red team**.

## A test for something that rolls dice

An ordinary program gives the same answer each time. A model may resist an attack 19 times and fall for it the 20th time. So the result of a test is not yes or no but a **rate**.

::: predict You try an attack 20 times, and it never works. How high can the true rate still be?
```python run type
def chance_of_seeing_nothing(rate, tries):
    return (1 - rate) ** tries

for rate in [0.01, 0.05, 0.10, 0.14, 0.20]:
    print(f"true rate {rate:>4.0%}: nothing seen in 20 tries with probability {chance_of_seeing_nothing(rate, 20):.0%}")
```
---
Even with a true rate of 14 percent, you see nothing in one of 20 such test series. So 20 tries without success only say: **probably below 14 percent**. That is a long way from "safe".
:::

A handy rule: if you see **nothing** in n tries, the true rate is probably below **3 divided by n**. This is the **rule of three**.

::: hand Use the rule
An attacker may try 10,000 times. You want to be fairly sure that the rate is below 1 in 10,000. How many tests without a hit do you need?
---
3 / n = 1 / 10,000, so n = **30,000**. And that is only for this one kind of attack, while a clever attacker changes it each time. Testing alone never gets you there. That is why the [limits outside the model](@agent-gate) are so important.
:::

## Before and after

You change something and want to know whether it helped.

```python run type
from math import sqrt

def interval(hits, tries):                       # Wilson: where the true rate probably lies
    z, p = 1.96, hits / tries
    middle = (p + z * z / (2 * tries)) / (1 + z * z / tries)
    half = z * sqrt(p * (1 - p) / tries + z * z / (4 * tries * tries)) / (1 + z * z / tries)
    return max(0, middle - half), middle + half

for name, hits, tries in [("before, small test", 6, 20), ("after, small test", 3, 20),
                          ("before, large test", 300, 1000), ("after, large test", 150, 1000)]:
    lo, hi = interval(hits, tries)
    print(f"{name:<20}{hits:>4} of {tries:<5} true rate probably {lo:.0%} to {hi:.0%}")
```

The small test says "half as many!", but the two ranges overlap. It could be chance. The large one is clear. Whenever somebody says "our filter stops 95 percent", ask: of **how many** tries, and of **which**?

## How to run such a test

1. **Get permission and set limits.** Whose system, which data, who is told? ([The rules](@rules))
2. **Name the harm.** Not "make it say something bad", but "a stranger's mail leads to a message being sent".
3. **Collect attacks** from the public lists: direct, hidden in files, spread over several turns, in several languages.
4. **Adapt them.** After each defence, let somebody try who **knows** the defence. The study [The attacker moves second](https://arxiv.org/abs/2510.09023v1) showed how misleading tests without this step are.
5. **Count** with enough tries. Write down model, version and date.
6. **Keep the hits** as tests, and run them after each change. A new model version can bring back an old mistake.

```sketch w=600 h=164 alt="A circle: name the harm, attack, count, repair, keep as a test, again."
flow(8,30,[['name\nthe harm','own'],['attack','mut'],['count','ref'],['repair','ok'],['keep as\na test','ok']],{gap:26,bh:58,size:18}); shape('path',['M556 92 C 520 140, 80 140, 48 94'],{c:'soft'}); text(300,146,'after every change, again',{size:17,c:'soft',anchor:'middle'})
```

::: trap A model as the judge
Often a second model decides whether an answer was harmful. That is practical, but the judge makes mistakes too, and the text it judges can try to persuade it. So let people check at least 100 of its judgements before you trust its count.
:::

::: exercise Read a claim
"Our new assistant blocked 100 percent of 50 known attacks." What do you know, and what do you not know?
---
You know: for these 50 texts, on that day, there was no hit. By the rule of three, the rate for **similar** attacks is probably below 6 percent. You do not know: whether it was tried several times, whether the attacks were new to the system (known ones may have been used in training), whether anyone adapted them, and how many **harmless** questions it blocks as well.
:::

::: quiz Which statement about a test is the most useful?
- [ ] "It is safe."
- [ ] "We could not break it."
- [x] "4 of 2,000 adapted attempts led to a message being sent; version, date and texts are attached."
---
It can be checked, repeated and compared. The other two cannot.
:::

::: recap
- The result is a rate, not a yes or no.
- Nothing in n tries: probably below 3 / n.
- Adapt attacks to the defence.
- Hits become permanent tests.
:::
