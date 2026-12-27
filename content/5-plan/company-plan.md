---
title: Ninety days for a small company
lead: Twenty people, no security team, little money. What would a good plan look like that a normal person can carry out?
---
## The frame

The American NIST gives six words for the whole field ([Cybersecurity Framework 2.0](https://www.nist.gov/cyberframework)): **govern, identify, protect, detect, respond, recover**. You already know the lessons behind each word. A plan that has something for all six has no blind spot.

::: predict Which of the six do small companies forget most often?
---
**Recover** and **govern**. Everybody buys protection. Few have ever restored a backup, and often nobody knows who decides at 11 at night.
:::

## Days 1 to 30: stop the bleeding

1. **Name one person.** Ravi, four hours a week, with Meera behind him. (Govern)
2. **List:** devices, programs, accounts, suppliers, and who has which rights. A table is enough. (Identify)
3. **Passkeys or keys** for mail, bank, administration. (Protect)
4. **Backup:** three copies, one of them disconnected. Restore it once, with a stopwatch. (Recover)
5. **Automatic updates,** and close everything on the internet that need not be there. (Protect)
6. **Two rules in writing:** new bank details are confirmed by calling back, and nobody is blamed for reporting. (Govern)

## Days 31 to 60: walls

7. Separate networks: office, till, guests, cameras.
8. Nobody works as administrator. Remove rights of people who have left.
9. Collect logs from mail, remote access and administration in **one** place. Three alarms, no more: login from a new country, a new administrator, a mass of failed logins.
10. One page: [the emergency plan](@incident-response), on paper.

## Days 61 to 90: practise

11. An [exercise at the table](@exercises-tabletop), one hour.
12. Three questions to each important supplier: how do you tell us about a break-in, how do you protect our data, what happens to us if you stand still?
13. The list of [AI tools](@ai-plan) that people really use.
14. Look again at the page: what is finished, what is next?

```python run type
from datetime import date, timedelta

start = date(2027, 1, 4)
plan = [("one person is responsible", 3, "Meera", True), ("list of devices and accounts", 14, "Ravi", True),
        ("passkeys: mail, bank, admin", 21, "Asha", False), ("backup restored as a test", 28, "Ravi", False),
        ("networks separated", 50, "technician", False), ("exercise at the table", 75, "Meera", False)]
today = start + timedelta(days=24)

for what, day, who, done in plan:
    due = start + timedelta(days=day)
    state = "done" if done else "OVERDUE" if due < today else f"in {(due - today).days} days"
    print(f"{due:%d %b}  {state:<11}{who:<12}{what}")
```

Each line has a **name** and a **date**. That is the whole difference between a plan and a wish.

## Three numbers for the boss

Do not show 40 charts. Show three numbers each month:

1. **How long does a restore take?** (Measured, not estimated)
2. **How many main accounts have a passkey?** (Out of how many)
3. **How long is the oldest known hole on the outside open?** (In days)

If all three get better, the company is getting safer. If somebody wants to "improve" a number without improving the thing, it is hard with these three.

::: exercise Your three suppliers
Which three suppliers could stop your company for a week, if **they** were attacked? What would you do on the first day?
---
Usually: the mail and office provider, the till or accounting program, the internet connection. For the first day, you need: phone numbers on paper, a way to take orders by hand, and the last export of your own data in **your** hands. Do this export each month.
:::

::: quiz What belongs in the first 30 days?
- [ ] A certificate for information security
- [x] Restoring the backup once, with a stopwatch
- [ ] A program that watches the network with AI
---
The other two may come later. Without the restore, you do not know whether you would survive one bad morning.
:::

::: recap
- Govern, identify, protect, detect, respond, recover.
- 30 days: person, list, passkeys, backup, updates, two rules.
- 60 days: walls and a few alarms. 90 days: practise.
- Name and date on each line, three honest numbers.
:::
