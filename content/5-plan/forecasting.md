---
title: Guessing better, and learning from it
lead: Everybody makes forecasts. Few write them down. Those who do become better, because they can see how often they were wrong.
---
## Make it checkable

"AI attacks will increase strongly" cannot be wrong. So it is worthless. A useful forecast has **four parts**: what exactly, by when, how sure, and who decides whether it came true.

> *By 31 December 2027, a national authority will publicly describe a case in which an AI agent carried out an attack on a power or water supplier without human control. I say 35 percent. It counts if CISA, the NCSC, the BSI or CERT-In writes it in a report.*

You may find 35 too high or too low. But at the end of 2027, we will **know**.

## Start from how often things happen

Before you think about the special case, ask: how often has something like this happened so far?

```python run type
def chance_at_least_once(per_year, years):
    return 1 - (1 - per_year) ** years

print("a shop like ours has a serious incident in 1 of 12 years:")
for years in [1, 3, 5, 10]:
    print(f"  within {years:>2} years: {chance_at_least_once(1 / 12, years):.0%}")
```

(The 1 in 12 is an assumption. Use what your trade association or insurer knows.)

::: predict Many people hear "8 percent per year" and think "that will not happen to us". What do they overlook?
---
The years add up. In ten years, it is more likely than not. And a plan is made for years, not for tomorrow.
:::

Then change the number for what is special with you, in **small** steps. New remote access without a second factor: up. Passkeys everywhere: down.

## Keep score

The **Brier score** measures how good your probabilities are. Square the distance between your number and what happened (1 or 0), and take the average. 0 is perfect. Someone who always says 50 percent gets 0.25.

```python run type
forecasts = [  # (I said, it happened)
    (0.9, 1), (0.8, 1), (0.7, 0), (0.6, 1), (0.3, 0), (0.2, 0), (0.9, 0), (0.1, 0), (0.8, 1), (0.4, 1),
]
brier = sum((p - x) ** 2 for p, x in forecasts) / len(forecasts)
print(f"my score {brier:.3f}, always saying 50%: 0.250")
sure = [(p, x) for p, x in forecasts if p >= 0.8]
print(f"when I said 80% or more, it happened in {sum(x for _, x in sure)} of {len(sure)} cases")
```

One forecast cost most of the score: the one with 90 percent that did not happen. **Being very sure and wrong** is expensive. That is right, because in real life it is too.

## Five forecasts to start with

Here are some statements that can be checked at the end of 2028. Write **your** number next to each, before you read what others think.

| By 31 December 2028 | Your number |
|---|---|
| A ransomware attack on critical infrastructure in Britain used malware driven by AI | |
| A quantum computer has broken a real 2048-bit RSA key | |
| More than half of your own accounts use a passkey | |
| In Verizon's yearly report, holes in programs are still ahead of stolen passwords | |
| A widely used model can no longer be fooled by [prompt injection](@prompt-injection), confirmed by independent testers | |

::: exercise What do experts say?
Only now look: for the first one, the NCSC wrote in November 2026 "highly likely" by 2028. That is 80 to 90 percent on its [scale](@reading-claims). ([Report](https://ncsc.gov.uk/report/artificial-intelligence-and-cyber-intrusion)) How far away were you, and why?
---
If you were far off, it need not be your mistake. But find out the reason: do they know something that you do not, or do you doubt how it will be counted? For the last one, the same agency expects that prompt injection may **never** be fully solved. So a high number there needs a very good argument.

Put a reminder into your calendar for 2 January 2029.
:::

::: quiz Which forecast can you learn from?
- [ ] "Cyber attacks will become more dangerous."
- [ ] "Something bad could happen any time."
- [x] "By the end of 2027, our provider will offer passkeys. 70 percent."
---
It has an event, a date, a number and an easy way to check.
:::

::: recap
- What, by when, how sure, who decides.
- First how often, then what is special.
- Write it down and keep score.
- Being sure and wrong costs the most.
:::
