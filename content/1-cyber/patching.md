---
title: Holes, scores and updates
lead: Tens of thousands of new weaknesses are published every year. You cannot fix them all at once, so the skill is knowing which one cannot wait until tomorrow.
---
## The life of a hole

```sketch w=600 h=170 alt="A timeline: found, published with an update, attacked by many, updated. The dangerous window is between published and updated."
line(20,80,580,80,{sw:2.4}); [[60,'found','soft'],[220,'published,\nfix is out','ref'],[350,'attacks\nby everyone','mut'],[500,'you\nupdate','ok']].forEach(([x,t,c])=>{dot(x,80,c,14); text(x,106,t,{size:18,anchor:'middle',c})}); line(222,56,498,56,{c:'mut',sw:3}); text(360,44,'the dangerous window',{size:19,anchor:'middle',c:'mut'})
```

A repair for a program is called a **patch**. It tells everyone where the hole was. Anyone can compare the old and the new version. So publishing an update starts a race, and you are in it whether you want to be or not.

A hole that is attacked **before** a fix exists is called a **zero-day**: the maker has had zero days to repair it.

## Three numbers for one hole

| Name | Question it answers | Who |
|---|---|---|
| **CVE** | Which hole are we talking about? | A name, such as CVE-2014-0160 |
| **CVSS** | How bad is it if it is used? 0 to 10 | [FIRST](https://www.first.org/cvss/) |
| **EPSS** | How likely is it that it will be used in the next 30 days? 0 to 1 | [FIRST](https://www.first.org/epss/) |
| **KEV** | Is it **already** being used? Yes or no | [CISA's catalogue](https://www.cisa.gov/known-exploited-vulnerabilities-catalog) |

::: predict Which of these four do you fix first?
```python run
holes = [  # name, CVSS, EPSS, in KEV, reachable from the internet
    ("A: database, inner network", 9.8, 0.02, False, False),
    ("B: remote access gateway",   7.5, 0.60, True,  True),
    ("C: photo viewer",            8.8, 0.01, False, False),
    ("D: order page",              6.1, 0.10, False, True),
]

def urgency(hole):
    name, cvss, epss, kev, outside = hole
    if kev and outside: return 0, "now, and look for signs of a break-in"
    if kev:             return 1, "within days"
    if outside and epss >= 0.05: return 2, "within two weeks"
    return 3, "with the next normal update"

for hole in sorted(holes, key=urgency):
    print(f"{hole[0]:<30}CVSS {hole[1]}   {urgency(hole)[1]}")
```
---
B, although A has the higher score. B is reachable, and attackers use it already. A score says how bad a hole **can** be. It does not say that anyone can reach it in your building, or that anyone is trying.
:::

This way of thinking is now official. In June 2026, CISA told American agencies to stop using one deadline for everything, and to decide by four questions: is it exposed, is it already used, can the attack be automated, does it give full control? The worst combination gets **three days**, and a check whether somebody is already inside. [[documented]] ([directive 26-04](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/41b445a), June 2026)

## Why it is hard in practice

- **You do not know what you have.** You cannot update a machine you forgot. A list of all devices and programs comes before everything else.
- **Updates can break things.** So test on a few machines first, then the rest, and know how to go back.
- **Some things cannot be updated**: old devices, medical machines. Put a wall around them.

::: idea The cheapest security you can buy
Turn on automatic updates everywhere it is possible: phone, browser, laptop, router. For most people that does more than any product.
:::

::: exercise How long are you open?
A hole is published on day 0. Attacks start on day 5. Your team tests for 3 days and updates once a month, on day 30. How many days are you open? What if urgent holes get a fast lane of 4 days?
---
```python run
attacks_start = 5
for name, updated in [("monthly", 30), ("fast lane", 4)]:
    print(name, "- open for", max(0, updated - attacks_start), "days")
```
The fast lane does not have to be used often. It has to **exist**: who decides, who installs, how to test in an hour. Practise it once when it is not urgent.
:::

::: quiz A hole with CVSS 10 is in a program you do not have. What do you do?
- [ ] Emergency meeting
- [x] Check that you really do not have it, also not inside another product, and go on
- [ ] Install the program to be able to update it
---
"Inside another product" is the important part. That is what the [ingredient list](@dependencies) is for.
:::

::: recap
- An update starts a race.
- Severity is not urgency. Ask: reachable? already used? automatic? full control?
- Know what you have, update automatically, and have a fast lane.
:::
