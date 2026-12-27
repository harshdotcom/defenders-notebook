---
title: One break-in, ten thousand victims
lead: Why attack every house if all of them buy their locks from the same shop? Attacks on suppliers have become faster, and now they spread by themselves.
---
## Why it pays

```sketch w=600 h=210 alt="Left: an attacker attacks many houses one by one. Right: the attacker changes one supplier, and arrows go from there to all houses."
person(30,120,'',{c:'mut'}); for(let i=0;i<4;i++){box(190,14+i*46,40,32,'',{c:'ref'}); arrow([48,96],[184,30+i*46],{c:'dim'})}; text(110,206,'four attacks',{size:18,c:'soft',anchor:'middle'}); line(292,10,292,190,{c:'dim'}); person(326,120,'',{c:'mut'}); arrow([344,96],[386,96],{c:'mut',sw:3}); box(390,70,76,52,'supplier',{c:'mut',fill:'mut',tc:'ink',size:17}); for(let i=0;i<4;i++){box(540,14+i*46,40,32,'',{c:'mut'}); arrow([470,96],[534,30+i*46],{c:'mut'})}; text(446,206,'one attack',{size:18,c:'mut',anchor:'middle'})
```

In the 2026 collection by Verizon, a third party was involved in **48 percent** of the break-ins, 60 percent more than the year before. ([Verizon](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds)) [[reported]]

## Five cases, five ways

| Case | The way in |
|---|---|
| **XZ**, 2021 to 2024 | Years of friendly help, until the helper had the rights ([overview](https://en.wikipedia.org/wiki/XZ_Utils_backdoor)) |
| **Shai-Hulud**, September 2025 | A program in npm packages steals keys, and uses them to infect further packages ([CISA](https://www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem)) |
| **axios**, March 2026 | The maintainer was invited to a false video call and installed a "repair". The harmful versions were online for about three hours ([BleepingComputer](https://www.bleepingcomputer.com/news/security/axios-npm-hack-used-fake-teams-error-fix-to-hijack-maintainer-account/)) |
| **TanStack packages**, May 2026 | The attackers took over the **automatic build**. 42 packages in about six minutes, all with a **valid** certificate of origin ([Cloud Security Alliance](https://labs.cloudsecurityalliance.org/research/csa-research-note-shai-hulud-megalodon-supply-chain-cascade/)) |
| **Drift**, August 2025 | Not the code but the [connection](@logins) |

::: predict The TanStack packages had a valid certificate of origin. What had it promised, and what not?
---
It promised: "this package was built by this project's machine from this source". That was **true**. The attackers had taken over exactly this machine. A [signature](@signatures) proves who, and not that it is good.
:::

## Six minutes against three hours

People find harmful versions quickly, often within hours. So a very simple rule helps against most of these cases: **do not take anything that is younger than a few days**.

```python run type
from datetime import datetime, timedelta

now = datetime(2026, 12, 27, 12)
versions = {"tea-tools 4.1.0": datetime(2026, 9, 2), "tea-tools 4.1.1": datetime(2026, 12, 27, 10),
            "leaf 2.0.3": datetime(2026, 12, 25, 9), "cup 1.9.0": datetime(2026, 11, 30)}
security_fix = {"leaf 2.0.3"}                             # a person has read the notice

for name, published in versions.items():
    age = now - published
    if age >= timedelta(days=7):   verdict = "take it"
    elif name in security_fix:     verdict = "take it now, checked by hand"
    else:                          verdict = f"wait until {published + timedelta(days=7):%d %B}"
    print(f"{name:<17}{age.days:>4} days old   {verdict}")
```

Several package tools now have such a waiting time built in. It has a price, and the third line shows it: a repair for a hole should **not** wait. So you need both: a brake for ordinary news, and a fast lane for repairs that somebody has checked.

## What else helps

1. **Lock file and fingerprints.** Your build takes exactly what you tested. ([Dependencies](@dependencies))
2. **No programs during installation,** if your tool allows switching them off. Many of these attacks ran there.
3. **Build machines are treasure chambers.** Few keys, short-lived, and no key for publishing in a job that also runs strangers' code. ([Pipelines](@dependencies))
4. **A list of what you use,** so that you can answer the question "are we affected?" in minutes.
5. **Fewer packages.** The one you do not use cannot be poisoned.

::: exercise The question at 9 o'clock
In the news: "axios versions 1.14.1 and 0.30.4 contained harmful code." How do you find out within five minutes whether you are affected? And what do you do if you are?
---
Search all lock files for the two versions, and the logs of the build machines for the hours in question. If you find a hit, repairing the version is **not enough**. The program ran on that machine. So treat every key that was on it as stolen: change them all, and look at what they were used for since. Rebuild the machine.
:::

::: quiz Which measure would have helped against most of the package cases in the table?
- [ ] Only packages with a valid signature
- [x] Waiting a few days before taking new versions, with a fast lane for checked repairs
- [ ] A stronger password for your own account
---
It uses the fact that others look too. It does not help against patient cases like XZ.
:::

::: recap
- A supplier is one door to many houses.
- A signature shows who built it, not what is inside.
- Wait a few days, but have a fast lane for repairs.
- After a hit, change every key on that machine.
:::
