---
title: They do not break in, they log in
lead: Why pick a lock if you can get the key? Much of today's attack is about identity: passwords, sessions, tokens, and the friendly person at the help desk.
---
## Five ways to a stolen identity

| Way | How it works | What stops it |
|---|---|---|
| **Reused password** | Lists from old thefts are tried everywhere | A [password manager](@passwords), one password per site |
| **Spraying** | One common password, tried on thousands of accounts | A second factor, blocking common passwords |
| **False login page** | It passes password and code on at once | [Passkeys](@second-factor). They check the address |
| **Stolen session** | A program takes the cookie out of the browser | Short sessions, bound to the device |
| **The help desk** | "I have lost my phone, please reset it" | A fixed procedure, a call back |

::: predict Someone has a strong password and a code from an app. Which of the five ways still work?
---
The false page (it asks for the code as well and uses it within seconds), the stolen session (it needs neither), and the help desk. That is why this course says **passkey** and not just "second factor".
:::

## Finding a spray

A sprayer is clever: one attempt per account, so that no account is locked. Looking at accounts, you see nothing. You have to turn the table around.

```python run type
from collections import defaultdict
import random
random.seed(4)

log = [(f"10.0.0.{random.randint(1, 40)}", f"user{random.randint(1, 300)}", random.random() < 0.95) for _ in range(900)]
log += [("203.0.113.9", f"user{n}", n == 217) for n in range(1, 251)]
random.shuffle(log)

per_user, per_source = defaultdict(int), defaultdict(lambda: [set(), 0])
for source, user, ok in log:
    per_user[user] += not ok
    if not ok:
        per_source[source][0].add(user); per_source[source][1] += 1

print("most failures on one account:", max(per_user.values()))
for source, (users, fails) in sorted(per_source.items(), key=lambda kv: -len(kv[1][0]))[:3]:
    print(f"{source:<14}{fails:>4} failures on {len(users)} different accounts")
bad = max(per_source, key=lambda s: len(per_source[s][0]))
print("and it got in as:", [u for s, u, ok in log if s == bad and ok])
```

The last line is the important one. It does not matter that 249 attempts failed. **One worked**, and it looks like an ordinary login.

::: trap Locking accounts
"Lock after five wrong tries" sounds good. But then a stranger can lock everybody out. In the December 2026 campaign described [later](@agent-attacks), one automatic attempt locked 129 of 135 accounts. Slow down instead, by source and by account, and let passkeys do the rest.
:::

## Keys that are not people

Most logins today are not made by people but by programs: a tool that reads the calendar, a service that copies data. They have [tokens](@sessions), often with large rights, often forever, and nobody notices when they are used at night.

::: case A chat tool as a master key, August 2025
Many companies had connected a chat service by Drift with their customer database at Salesforce. Attackers stole the tokens of this connection. For at least ten days they copied customer data out of numerous companies, and then searched that data for **further passwords and cloud keys**. The database itself had no mistake. ([Google](https://cloud.google.com/blog/topics/threat-intelligence/data-theft-salesforce-instances-via-salesloft-drift?hl=en)) [[documented]]
:::

Nobody at the victims' companies had made a mistake with their own login. They had trusted a connection.

::: exercise Clean out your connections
Open the page "connected apps" in your main account (Google, Microsoft, Apple, GitHub). What is there? What may each one do? When did you last use it?
---
Remove what you do not know or have not used for three months. If you need it again, connecting takes a minute. In a company, do the same twice a year, with a list that says who each connection belongs to.
:::

::: quiz A company has introduced passkeys for everyone. What is now the most likely way in for somebody who wants to be "logged in"?
- [ ] Guessing passwords
- [x] The recovery procedure, stolen sessions, or keys of programs
- [ ] There is none
---
The strongest door moves the attacker to the next one. Look at recovery first. It is often a phone call.
:::

::: recap
- Identity is the new front door.
- Look at sources, not only at accounts, to see a spray.
- Programs have identities too. List them and limit them.
- After passkeys, secure the recovery.
:::
