---
title: Guests who stay for years
lead: Not everybody wants money at once. Some attackers move in quietly, touch nothing and wait. How do you find someone who does nothing unusual?
---
## Living off the land

The quiet ones bring no harmful programs. They use what is already there: the system's own tools for administrators. This is called **living off the land**. A virus scanner has nothing to find.

::: case Five years unnoticed
In February 2024, American authorities and partners from several countries warned about a group they call **Volt Typhoon**. It had access to networks for energy, water, transport and communication, in some cases for **at least five years**. There was little to steal there. The authorities judge that the aim was to be **in place** for a later conflict. ([Joint warning AA24-038A](https://www.cisa.gov/sites/default/files/2024-02/aa24-038a-jcsa-prc-state-sponsored-actors-compromise-us-critical-infrastructure_1.pdf)) Access [[documented]], aim [[assessed]]
:::

::: predict What do you search for if there is no harmful program?
---
For a normal tool in an **unusual combination**: this account, on this computer, at this time, with this target. Each one alone is fine. Together they are strange. For that you must know what is **normal** at your place, before something happens.
:::

## What is normal here?

```python run type
from collections import Counter

normal_week = [("asha", "desk-2", "report-tool")] * 40 + [("ravi", "desk-1", "backup")] * 7 \
    + [("ravi", "desk-1", "admin-shell")] * 12 + [("robot", "server-1", "backup")] * 70

today = [("asha", "desk-2", "report-tool"), ("ravi", "desk-1", "admin-shell"),
         ("robot", "server-1", "admin-shell"), ("ravi", "server-1", "admin-shell")]

seen, pairs = Counter(normal_week), Counter()
for user, place, tool in normal_week:
    pairs[user, tool] += 1; pairs[user, place] += 1; pairs[place, tool] += 1

for event in today:
    user, place, tool = event
    new = [name for name, key in [("person+tool", (user, tool)), ("person+place", (user, place)), ("place+tool", (place, tool))]
           if not pairs[key]]
    print(f"{' '.join(event):<30}{'normal' if seen[event] else 'NEW: ' + ', '.join(new)}")
```

"robot" is an account for backups. When it suddenly opens a command line, that is a very good alarm. It is rare, and it has almost no innocent explanation. Ravi on the server could be a repair. Ask Ravi.

## Things nobody touches

A nice trick for small teams: put out something that nobody needs in normal work. An account `backup-admin-old`. A file `passwords-2025.xlsx`. A key that opens nothing. If anyone uses it, you ring the bell.

These are **honeytokens**. They cost nothing, make almost no false alarms, and they also work against [AI agents](@agent-attacks), which like to try everything they find.

```sketch w=600 h=170 alt="Many boxes that are used, one glowing box that nobody should touch, with a bell."
['orders','menu','rota'].forEach((t,i)=>box(12+i*106,40,96,46,t,{c:'ref',tc:'ink',size:18})); box(340,40,150,46,'passwords-old',{c:'own',fill:'own',tc:'ink',size:18}); arrow([494,63],[534,63],{c:'mut'}); text(540,70,'ring!',{size:22,c:'mut'}); text(300,116,'nobody needs it. who opens it?',{size:18,c:'soft'}); text(12,116,'used every day',{size:18,c:'soft'})
```

::: trap The attacker reads along
If you find a quiet guest, do not write about it in the company chat. They may be reading it. Talk by telephone or in person, first [understand how far they are](@incident-response), and then close **all** ways in at the same time. If you close one, they notice and use the next.
:::

::: exercise Three traps for Meera
Invent three honeytokens for the tea shop. For each: where is it, why would a thief touch it, and who gets the message?
---
1. A file "supplier bank access.txt" in the shared folder. A message to Meera when it is opened.
2. A customer "Zara Zebrafinch" with a mail address that exists nowhere else. If advertising ever arrives there, the customer list has left the house.
3. An account "till-admin" with no rights at all. Every attempt to log in calls Ravi.

Tell your helpers that there **are** traps, but not which.
:::

::: quiz Why does a virus scanner not help much against "living off the land"?
- [ ] It is too old
- [x] The tools that are used belong to the system and are allowed
- [ ] It only checks mails
---
You look for unusual behaviour, and not for bad files.
:::

::: recap
- Quiet attackers use your own tools.
- Know what is normal, and look for new combinations.
- Honeytokens: cheap, precise alarms.
- Do not warn the guest before you can close all doors.
:::
