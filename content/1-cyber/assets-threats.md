---
title: Assets, threats and risk
lead: You cannot protect everything equally. Start with what matters, who might want it, and how likely and how bad it is.
---
## Meera's tea shop

We will use one small business through the whole course. **Meera** runs a tea shop. Customers order through a web page. There is a list of customers with phone numbers, a payment provider, a laptop with the accounts, and two helpers, **Ravi** and **Asha**.

::: predict What should Meera protect first?
She has one free afternoon. Choose one: the shop's logo files, the customer list, the laptop's screen saver password, the order page.
---
There is no single right answer, but there is a wrong way to choose: picking what is easiest or newest. If the order page is down, she earns nothing today. If the customer list leaks, she harms people who trusted her, and that cannot be undone. The logo can be drawn again.
:::

## Five words that everything else needs

| Word | Meaning | In the shop |
|---|---|---|
| **Asset** | Something worth protecting | The customer list |
| **Threat** | Somebody or something that could harm it | A thief who sells phone numbers |
| **Vulnerability** | A weakness that makes harm possible | The list is on a shared link |
| **Control** | Something that reduces the harm | Only two named people can open it |
| **Risk** | How likely the harm is, combined with how bad it would be | Likely, and bad |

```sketch w=600 h=175 alt="A threat uses a vulnerability to reach an asset. A control stands in between."
person(50,120,'threat',{c:'mut'}); arrow([84,90],[200,90],{c:'mut'}); box(204,56,120,68,'weakness',{c:'mut',dash:true,tc:'ink'}); arrow([328,90],[446,90],{c:'mut'}); box(450,56,136,68,'asset',{c:'own',fill:'own',tc:'ink'}); box(376,34,22,112,'',{c:'ok',fill:'ok'}); text(387,166,'control',{size:18,anchor:'middle',c:'ok'})
```

Take away any one of the three on the red line, and nothing happens. A weakness that nobody can reach is not urgent. A threat with no weakness to use goes home.

## Put numbers on it

Rough numbers are better than none, because you can argue about them. One simple way is the **expected yearly loss**: how many times a year you expect it, times what one time costs.

```python run type
risks = [
    # what could happen,              times a year, cost each time in rupees
    ("order page down for a day",      2.0,    8_000),
    ("customer list leaks",            0.05,   600_000),
    ("laptop stolen",                  0.2,    70_000),
    ("fake invoice gets paid",         0.5,    40_000),
    ("logo files lost",                0.3,    3_000),
]
for name, often, cost in sorted(risks, key=lambda r: -r[1] * r[2]):
    print(f"{often * cost:>8,.0f} a year   {name}")
```

A leak happens rarely, yet it leads the list. That is why "it never happened to us" is a poor guide.

::: trap The numbers are guesses
A single average hides a lot. A loss that would close the shop deserves more care than its average says, because Meera cannot live through it even once. Use the list to start the discussion, not to end it.
:::

## Four things you can do with a risk

1. **Reduce it.** Add a control, such as a lock or a backup.
2. **Avoid it.** Stop doing the risky thing. Data that you do not keep cannot leak.
3. **Transfer it.** Insurance, or a payment provider that handles the cards.
4. **Accept it.** Write down who decided, and why.

Doing nothing is also number four, but without the thinking.

Some risk always stays. It is called the **residual risk**, and somebody should know it and say yes to it.

::: exercise Is the control worth it?
A paid backup costs ₹6,000 a year. It would cut the harm of "laptop stolen" from ₹70,000 to ₹45,000, and it would also make "logo files lost" harmless. Is it worth it on average?
---
```python run
before = 0.2 * 70_000 + 0.3 * 3_000
after = 0.2 * 45_000 + 0.3 * 0
print("saved each year:", before - after)
print("costs each year:", 6_000)
```
On average it almost pays for itself, but not quite. She may still buy it, because a year with a stolen laptop and no backup could cost her much more than the average. This is where the numbers stop and a decision begins.
:::

::: quiz A server has a serious weakness, but it is switched off and in a cupboard. What is the risk today?
- [ ] High, because the weakness is serious
- [x] Low, because no threat can reach it now
- [ ] None, for ever
---
Risk needs a threat, a weakness and an asset together. The risk comes back the moment somebody plugs the server in.
:::

::: quiz Which of these *avoids* a risk?
- [ ] Encrypting the birthday list
- [x] Not collecting birthdays at all
- [ ] Insuring against a leak
---
Encryption reduces it, and insurance transfers it. Not having the data removes it.
:::

::: recap
- Risk needs a threat, a weakness and an asset.
- Rough numbers help you put things in order.
- Reduce, avoid, transfer or accept, and write down who decided.
:::
