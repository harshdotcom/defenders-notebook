---
title: When it happens anyway
lead: The first hour decides more than the next month. People who have a plan do ordinary things in a calm order.
---
## The wrong first move

::: predict You find a strange program on the shop's laptop. What is your first impulse, and what does it destroy?
---
Most people delete the program, or restart. Then the traces are gone: how did it get in, where did it connect, what else did it touch? The burglar's friend in the next room gets a warning too.

First **contain** and **record**, then clean.
:::

## Six steps

```sketch w=600 h=190 alt="Six steps in a loop: prepare, notice, contain, remove, restore, learn, and back to prepare."
const s=[['prepare','ref'],['notice','own'],['contain','mut'],['remove','mut'],['restore','ok'],['learn','heap']]; s.forEach(([t,c],i)=>{box(6+i*99,40,86,50,t,{c,fill:c,tc:'ink',size:18}); if(i) arrow([6+i*99-12,65],[6+i*99-1,65])}); arrow([546,96],[50,96],{bend:-.17,c:'heap'}); text(300,172,'what you learn changes how you prepare',{size:18,anchor:'middle',c:'soft'})
```

1. **Prepare.** Names, numbers, rights and backups, written down before.
2. **Notice.** Is it real? What do we know, and since when?
3. **Contain.** Stop the spreading: take the machine off the network, end sessions, lock the account.
4. **Remove.** Close the way in, not only the thing that came in.
5. **Restore.** From clean sources, step by step, while watching closely.
6. **Learn.** What will we change, and who does it by when?

The American standard for this, [NIST SP 800-61](https://csrc.nist.gov/pubs/sp/800/61/r3/final), was rewritten in April 2025. Its main message: this is not a task for one special team after the fact. It belongs into the daily work of the whole organisation.

## The notebook

From the first minute, one person writes: **time, who, what, why**. You will need it for the repair, for the insurance, for the police, and for your own memory at three in the morning.

```python run type
import hashlib

def add(notes, line):
    previous = notes[-1][0] if notes else "start"
    seal = hashlib.sha256((previous + line).encode()).hexdigest()[:12]
    notes.append((seal, line))

def intact(notes):
    copy = []
    for _, line in notes:
        add(copy, line)
    return copy == notes

notes = []
add(notes, "10:02 Ravi: mail login from Riga, nobody of us is there")
add(notes, "10:05 Asha: ended all sessions, new password, passkey added")
add(notes, "10:20 Meera: decided to tell the payment provider")
print(intact(notes))
notes[1] = (notes[1][0], "09:55 Asha: ended all sessions, new password, passkey added")
print(intact(notes))
```

Each line contains the seal of the line before. Nobody can change an old line without breaking the seals after it. It is a **chain of hashes**, and part 2 shows where [the same idea](@merkle-trees) is used on a very large scale.

## Who has to know

- **The people concerned.** If their data is gone, they need to hear it from you, soon and in plain words: what happened, what it means for them, what they can do.
- **The authorities.** In India, many organisations have to report incidents to CERT-In **within 6 hours** of noticing them, and from 13 May 2027 the data protection rules add a duty to tell those concerned and the Data Protection Board. ([overview](https://echai.ventures/startingup/security-compliance/after-a-data-breach-whom-must-i-notify-in-india-and-how-quickly), read in December 2026. Check the official text before you rely on it.)
- **Partners:** bank, payment provider, insurer.

Find out **before** an incident which rules apply to you. At 10:05 on that day, you will not have time to read laws.

::: exercise The one-page plan
Write the plan for Meera's shop. It must fit on one page, and it must work without the computer. What belongs on it?
---
- Who decides: Meera. If she cannot be reached: Ravi.
- Phone numbers on paper: bank, payment provider, internet provider, a technician, the insurer, CERT-In, the helpline 1930.
- How to disconnect: which cable, which switch.
- How to work without computers for a day: paper orders, cash.
- Where the backups are and who can restore them.
- Who writes the notebook, and who speaks to customers.

Print it. A plan on the encrypted laptop is no plan.
:::

::: trap Blame
If the first question is "whose fault was it?", the next incident will be hidden from you. Ask "how could this happen to a careful person?" That leads to changes that help.
:::

::: quiz An attacker used a stolen password. You change the password and stop. Which step did you skip?
- [ ] Contain
- [x] Remove: is there a second account, a forwarding rule, a connected app? And how was the password stolen?
- [ ] Prepare
---
Good attackers build a second door as soon as they are in.
:::

::: recap
- Contain and record before you clean.
- Prepare, notice, contain, remove, restore, learn.
- One page on paper, with names and numbers.
- Know your reporting duties in advance.
:::
