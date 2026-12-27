---
title: Three futures, one page of signs
lead: Instead of betting on one future, describe three. Then look for the signs that tell you which one is arriving.
---
> Everything in this lesson is a [[forecast]] or an [[assessed]] judgement. Nobody knows it. The value lies in being prepared, and not in being right.

## Three pictures of 2028

In November 2026, the British NCSC described three scenarios for its country. ([Report](https://ncsc.gov.uk/report/artificial-intelligence-and-cyber-intrusion)) Retold very briefly, and thought through for a small company:

**A. Fast on both sides.** Attack and defence both use AI. Repairs come more quickly, and attacks do too. Those who repair automatically are quite well off. Those who are slow are hit more often than today.

**B. The attackers run ahead.** Strong models are in everybody's hands, also without protections. Attacks are frequent, clever and hard to attribute. Machines in the real world are affected too.

**C. The defenders catch up.** Progress is slower, rules work, old systems are replaced. Many simple attacks hardly pay any more.

```python run type
steps = {                                # effect in future A, B, C (0 to 5)
    "repair automatically":            (5, 4, 3),
    "passkeys, secure recovery":       (4, 5, 3),
    "tested backup, disconnected":     (4, 5, 3),
    "walls inside, few rights":        (4, 5, 3),
    "gate for our own AI agents":      (4, 5, 3),
    "working by hand for a day":       (2, 5, 1),
    "expensive detector for deepfakes": (1, 1, 1),
    "wait and see":                    (0, 0, 2),
}
print(f"{'':<34} A  B  C   worst   average")
for name, e in sorted(steps.items(), key=lambda kv: (-min(kv[1]), -sum(kv[1]))):
    print(f"{name:<34} {e[0]}  {e[1]}  {e[2]}   {min(e):>5}   {sum(e) / 3:>7.1f}")
```

::: predict The rating is a matter of opinion. But which line would stay at the bottom with almost any rating?
---
"Wait and see". It is only useful in future C, and even there others do the work. The first five steps are at the top in **all three** columns. These are your [always-right steps](@planning-method).
:::

## The page of signs

For the steps that wait, you write down signs. Each sign has a **place where you look** and an **action**.

| Sign | Where to look | Then |
|---|---|---|
| A hole in something we use is on the list of attacked holes | [CISA's list](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) | Repair within a day |
| An attack through our kind of software supplier | News of your supplier, your national CERT | Look at the [key list](@secrets-config), change keys |
| A quantum computer factors a number with more than about 100 bits, without tricks | Scientific news, with doubts | Move the [crypto plan](@crypto-plan) forward by two years |
| A new date from a standards office | [NIST](https://csrc.nist.gov/projects/post-quantum-cryptography) | Change the date in the plan |
| Our own model fails tests that it used to pass | Your [test series](@red-teaming) | Go back to the last version |
| Two false alarms or one real near miss | Your own notebook | An hour of talking: what do we change? |

The last line is the most valuable. **Near misses in your own house** tell you more about your future than any report.

::: exercise A fourth future
Invent a scenario D that nobody talks about. Not more AI, but something ordinary. What would it do to you?
---
For example: your most important supplier goes bankrupt. The one helper who knows all passwords moves away. A flood. A law forbids the service you use. Do the first five steps help here as well? Backup, a list and knowing how to work by hand: yes. That is a good test for a plan.
:::

::: quiz What are the scenarios for?
- [ ] To find out which one is right
- [x] To find steps that help in all of them, and signs that tell you when to do more
- [ ] To frighten the management
---
If a plan only works in one of the futures, it is a bet.
:::

::: recap
- Describe three futures, not one.
- Choose steps by their **worst** column.
- Signs, a place to look, and an action.
- Your own near misses are the best source.
:::
