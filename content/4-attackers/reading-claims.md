---
title: How to read an alarming headline
lead: "Attacks up 3,000 percent!" Is it true? Before we look at how attackers are changing, you need a tool to separate what is known from what is feared.
---
## Four labels

In this part, every important claim has a label. We use four:

| Label | It means |
|---|---|
| [[documented]] | Shown by an investigation or a primary source, with details that can be checked |
| [[reported]] | Published by a serious source, but the details rest on that one source |
| [[assessed]] | An expert judgement, with words like "likely" |
| [[forecast]] | About the future. Nobody can know it yet |

A forecast by a good agency is still a forecast. A documented case is still only **one** case.

## Five questions

1. **Who counts?** A company that sells protection sees the world of its customers, and it wants to sell. That does not make it wrong. But ask.
2. **What exactly?** "Attacks" may be anything from a single knock on a port to a stolen database.
3. **Out of how many?** A large number without a total says little.
4. **Compared to when?** And did the way of counting change?
5. **Is there a second, independent source?**

::: predict "The number of blocked attacks rose from 1 million to 3 million." Name three explanations in which the danger did not rise.
---
The company has three times as many customers. It now counts things it did not count before. It got better at blocking. One single program knocks a million times. A number like this is only useful together with the number of customers and an unchanged way of counting.
:::

```python run type
years = {"last year": {"attacks": 1_000_000, "customers": 10_000, "real break-ins": 40},
         "this year": {"attacks": 3_000_000, "customers": 32_000, "real break-ins": 45}}

for name, y in years.items():
    print(f"{name}: {y['attacks'] / y['customers']:>6.1f} attacks per customer, "
          f"{1000 * y['real break-ins'] / y['customers']:.1f} break-ins per 1,000 customers")
```

"Three times as many attacks" becomes: each customer sees about the same, and break-ins per customer went **down** by two thirds.

## Practise on a real one

::: case "3,000 percent more calls", December 2026
On 22 December 2026, the company Cloudflare wrote that calls for urgent help had risen by 3,000 percent since 1 December. [[reported]] ([Cloudflare](https://blog.cloudflare.com/defending-against-ai-powered-cyber-attacks))
:::

Go through the questions. **Who counts?** Cloudflare, about its own calls. **What?** Calls for help, not break-ins. **Out of how many?** The text does not say. From 2 to 62 per day would also be 3,000 percent. **Compared to when?** Three weeks. **A second source?** For this number, no. For the direction, yes: Microsoft, CrowdStrike, Unit 42 and CISA describe a real rise in attacks with AI agents in the same weeks.

So a fair sentence is: *"Several independent sources see more attacks by AI agents in late 2026. One large company reports very many more calls for help. How many attacks succeeded is not known."*

That is less exciting, and you can plan with it.

## Words that measure

Agencies use fixed words for probabilities. The British ones, for example, mean roughly this ([the scale](https://www.gov.uk/government/publications/explaining-uncertainty-in-uk-intelligence-assessment/explaining-uncertainty-in-uk-intelligence-assessment)):

| Word | Probability |
|---|---|
| Remote chance | up to 5% |
| Highly unlikely | 10 to 20% |
| Unlikely | 25 to 35% |
| Realistic possibility | 40 to 50% |
| Likely | 55 to 75% |
| Highly likely | 80 to 90% |
| Almost certain | 95% and more |

"Could" and "may" are not on the list. They say almost nothing. Sentences with "could" are where headlines are born.

::: exercise Repair three sentences
1. "Hackers could shut down the whole country at any time."
2. "95 percent of all attacks start with a mail."
3. "AI has made passwords useless."
---
1. Who says so, how likely, and by which way? There are cases in which plants were attacked, and there are reasons why "the whole country" is much harder. ([Critical systems](@critical-systems))
2. Of which attacks, counted by whom, in which year? One large investigation counted only **6 percent** of break-ins beginning with a mail in 2025. ([Speed](@speed)) Such a sentence is often years old and is copied from slide to slide.
3. Long, unique passwords are as hard to guess as before. ([The arithmetic](@passwords)) What has changed is stealing and tricking.
:::

::: quiz A study says that it is "highly likely" that something will happen by 2028. What may you write?
- [ ] It will happen by 2028
- [x] The authors judge it as highly likely, about 80 to 90 percent, by 2028
- [ ] It could happen
---
Say who, how sure, and by when. Then the reader can check it in 2028.
:::

::: recap
- Documented, reported, assessed, forecast: keep them apart.
- Who counts, what, out of how many, since when, who else?
- Fair sentences are less exciting and more useful.
:::
