---
title: Seeing it happen
lead: You will not stop everything. So make sure that you notice, and that the alarm is right often enough for people to believe it.
---
## Write down the right things

After a break-in, everyone asks the same questions: who, what, when, from where? Only a **log** can answer. Write down logins that work and logins that fail, changes of rights, access to valuable data, and changes to the log itself.

Do **not** write down passwords, tokens or card numbers. A log is read by many people and often leaks.

And send the log to **another machine**, at once. The first thing a burglar would like to erase is the film.

## From lines to a finding

```python run type
from collections import defaultdict

log = """09:00:01 ok   asha  Pune
09:01:10 fail ravi  Pune
09:01:22 ok   ravi  Pune
09:02:01 fail asha  Riga
09:02:02 fail ravi  Riga
09:02:03 fail meera Riga
09:02:04 fail dev   Riga
09:02:05 fail admin Riga
09:02:06 ok   dev   Riga"""

failed = defaultdict(set)
for line in log.splitlines():
    time, result, user, place = line.split()
    if result == "fail":
        failed[place].add(user)
    elif len(failed[place]) >= 4:
        print(f"{time} ALARM: {place} failed on {len(failed[place])} accounts and then got in as {user}")
```

No single line here is alarming. Ravi mistyped once, and that is normal. The pattern is: one place, many accounts, one try each, then success. It is the [password spraying](@passwords) from before, seen from the other side.

## Say little outside, write much inside

An error message is for two readers. The visitor needs to know what to do now. You need to know what broke. Never give both the same text.

```python run type
import uuid

log = []

def answer(problem):
    number = uuid.UUID(int=len(log) + 1).hex[-6:]          # fixed here, random in real life
    log.append(f"{number} {type(problem).__name__}: {problem}")
    return f"Sorry, that did not work. Please tell us the number {number}."

try:
    open("/srv/shop/secret/pay-2026.csv")
except OSError as e:
    print("visitor sees:", answer(e))
print("we see:      ", log[0])
```

An attacker reads error messages like a map: which database, which folder, which version. The same goes for the login page. "Wrong password" says that the account exists. "Name or password is wrong" says nothing.

## The problem with rare things

::: predict An alarm is right 99 percent of the time. It rings. How likely is it that there really is an attack?
Of 100,000 logins a day, 10 are attacks. The alarm catches 99 percent of the attacks, and it rings wrongly for 1 percent of the honest logins.
```python run
logins, attacks = 100_000, 10
caught = attacks * 0.99
false_alarms = (logins - attacks) * 0.01
print(f"{caught:.0f} real, {false_alarms:.0f} false")
print(f"an alarm is real in {caught / (caught + false_alarms):.1%} of cases")
```
---
One percent. A thousand honest logins are disturbed to catch ten attacks. This surprises almost everyone. It is called the **base rate** problem: when something is rare, even a good test rings mostly for nothing.
:::

```sketch w=600 h=180 alt="A big field of a thousand small false alarms, with ten real ones among them."
for(let r=0;r<6;r++)for(let c=0;c<34;c++){const real=(r===2&&c===20)||(r===4&&c===7);dot(24+c*13,26+r*18,real?'mut':'dim',real?11:7)} text(480,60,'real',{size:20,c:'mut'}); text(480,96,'false',{size:20,c:'dim'}); text(20,166,'if every alarm is checked by hand, people soon stop checking',{size:18,c:'soft'})
```

The ways out:

- **Combine** weak signs. A new country is normal. A new country **and** a new device **and** a mail forwarding rule, within ten minutes, is not.
- **Narrow it down.** Watch the ten most important accounts closely.
- **Set traps**, where honest people never go.

## Traps never cry wolf

Make a fake account called `old-admin`, or a file called `passwords-2024.xlsx`, that nobody has any reason to touch. The alarm rings when somebody does. There are almost no false alarms, because there is no honest use. These are called **honeytokens** or canaries.

```python run
traps = {"old-admin", "backup_root"}

def login(user, place):
    if user in traps:
        return f"ALARM: somebody in {place} tried the trap account {user}"
    return "normal"

print(login("asha", "Pune"))
print(login("old-admin", "Pune"))
```

For a small shop with no security team, three traps are worth more than a big dashboard.

::: exercise Move the threshold
Take the first program. What happens if you change `>= 4` to `>= 1`? And to `>= 6`?
---
With 1, the alarm also rings for Ravi's typing mistake: 09:01:22, one failure from Pune and then success. With 6, the real attack passes in silence. There is no perfect number. There is only a decision about which mistake costs you more, and it should be written down.
:::

::: quiz Which record is the most useful one to keep for later?
- [ ] The password that was typed wrongly
- [x] Time, account, place, device and result of each login
- [ ] Only successful logins
---
A wrongly typed password is often one letter away from the right one. Never store it.
:::

::: recap
- Log who, what, when, from where, and store it on another machine.
- Patterns show attacks that single lines do not.
- For rare events, most alarms are false. Combine signs, narrow down, set traps.
:::
