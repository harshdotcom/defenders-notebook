---
title: The cloud, where every door is a login
lead: In a rented data centre there are no walls to touch. What you may do is decided by a page of rules, and one star in that page can open everything.
---
## Who is responsible for what

"It is in the cloud, so the provider takes care of security." Half true.

```sketch w=600 h=200 alt="Layers. The provider takes care of buildings, machines and the basic service. You take care of settings, logins, your code and your data."
box(60,10,330,36,'your data, and who may see it',{c:'own',fill:'own',tc:'ink',size:18}); box(60,50,330,36,'your logins and settings',{c:'own',fill:'own',tc:'ink',size:18}); box(60,90,330,36,'your code',{c:'own',fill:'own',tc:'ink',size:18}); box(60,136,330,36,'machines, network, building',{c:'ref',fill:'ref',tc:'ink',size:18}); text(406,74,'your part',{size:22,c:'own'}); text(406,150,"the provider's\npart",{size:22,c:'ref'}); line(40,131,580,131,{dash:true,c:'dim'})
```

The provider keeps its part very well. Most cloud break-ins happen above the line: a stolen login, an open folder, a rule that allows too much. This split is called **shared responsibility**.

## Rules as text

Rights in the cloud are written as rules: **who** may do **what** to **which thing**. A star means "any".

::: predict Which of these rules worries you most?
```python run type
from fnmatch import fnmatch

rules = [
    {"who": "order-page", "do": "read",   "on": "menu/*"},
    {"who": "order-page", "do": "write",  "on": "orders/*"},
    {"who": "report-bot", "do": "*",      "on": "*"},
    {"who": "*",          "do": "read",   "on": "photos/*"},
]

def may(who, do, on):
    return any(fnmatch(who, r["who"]) and fnmatch(do, r["do"]) and fnmatch(on, r["on"]) for r in rules)

print("order page deletes customers:", may("order-page", "delete", "customers/all"))
print("report bot deletes customers:", may("report-bot", "delete", "customers/all"))
print("a stranger reads photos:     ", may("stranger", "read", "photos/tea.png"))
```
---
The third. The report bot only needs to read orders, but somebody was in a hurry and wrote two stars. If its key leaks, everything is gone. The fourth rule is only fine if the photos are really meant for the whole world.
:::

## Find the stars

```python run
rules = [("order-page", "read", "menu/*"), ("report-bot", "*", "*"), ("*", "read", "photos/*"), ("*", "read", "backup/*")]
public_on_purpose = {"photos/*"}

for who, do, on in rules:
    if do == "*" or on == "*":
        print(f"too wide:  {who} may {do} on {on}")
    if who == "*" and on not in public_on_purpose:
        print(f"public:    anyone may {do} {on}")
```

Every large provider has a tool like this built in. Turn it on. It is usually off or unread, not missing.

## The most valuable key

At the top there is one account that owns everything. Protect it like this:

1. A hardware key or passkey, and a second one in a safe place.
2. **Never** use it for daily work.
3. No programs log in with it, ever.
4. An alert whenever anyone uses it.

Give people and programs their own identities with small rights, for a short time. A key that is valid for one hour is worth little to a thief on the second day.

::: case Snowflake customers, 2024
Attackers logged in to the accounts of many companies at the data service Snowflake and copied large amounts of customer data. The service itself was not broken into, according to its own statement and to the investigators at Mandiant. The attackers used passwords that infostealers had collected, some of them years old, on accounts without a second factor. [[documented]] ([Mandiant](https://cloud.google.com/blog/topics/threat-intelligence/unc5537-snowflake-data-theft-extortion), June 2024)
:::

Everything in that story is "above the line". One checkbox, a second factor for everyone, would have changed it.

::: exercise Rights for a backup
A backup program must read all data and write copies. Which right must it **not** have, and why? Think of ransomware.
---
It must not be able to **delete or change** old copies. Otherwise whoever takes over the backup program can destroy the last rescue. Clouds offer storage where files cannot be changed for a set number of days, not even by the owner. We need it in the lesson on [ransomware](@ransomware-backups).
:::

::: quiz A cloud storage folder with customer files is public. Whose task was it to prevent that?
- [ ] The provider's
- [x] The customer's, because it is a setting
- [ ] The visitor's
---
Providers now block public folders by default, because so many people got it wrong. But the setting is still yours.
:::

::: recap
- The provider guards the building, you guard logins, settings, code and data.
- Every star in a rule needs a reason.
- Short-lived, small rights. The top account sleeps in a safe.
:::
