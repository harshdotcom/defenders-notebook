---
title: Eight principles that do not age
lead: Most of what we know about building safe systems was written down in 1975. It still decides who gets hacked today.
---
In 1975, Jerome Saltzer and Michael Schroeder published [The Protection of Information in Computer Systems](https://www.cs.virginia.edu/~evans/cs551/saltzer/). Computers filled rooms then. Their eight principles read as if they were about last week.

## The eight, in plain words

| Principle | Plain words | In the shop |
|---|---|---|
| Economy of mechanism | Keep it small enough to check | One order form, not four |
| Fail-safe defaults | If unsure, say no | A new helper starts with no access |
| Complete mediation | Check every time | The order page checks the owner of each order, not only at login |
| Open design | Safe even if everybody knows how it works | The lock is good, not hidden |
| Separation of privilege | Two keys for the dangerous thing | Ravi enters a payment, Meera approves it |
| Least privilege | Only what the job needs | Asha can see orders, not bank details |
| Least common mechanism | Share as little as possible | The guest Wi-Fi is not the shop's network |
| Psychological acceptability | The safe way must be the easy way | A passkey, not a 30-letter password on paper |

Several of them have one effect: they make the **attack surface** smaller. That is everything an attacker can reach and try. What is not there cannot be attacked.

## Fail-safe defaults in code

::: predict A helper with a new job title. What do the two checks say?
```python run
rights = {"owner": "all", "helper": "orders"}

def may_refund_a(role):
    return not (role == "helper")          # refuse the ones we know are not allowed

def may_refund_b(role):
    return rights.get(role) == "all"       # allow only the ones we know are allowed

for role in ["owner", "helper", "intern"]:
    print(role, may_refund_a(role), may_refund_b(role))
```
---
Nobody thought of an intern. The first check lists what is **forbidden**, so the intern may give refunds. The second lists what is **allowed**, so the unknown case gets a no.
:::

A list of forbidden things is never complete. Prefer lists of allowed things. You will meet this again in every part of the course: file names, web input, tools for AI agents.

## Fail closed

What happens when the check itself breaks?

```python run unsafe
def allowed(user, ask_server):
    try:
        return ask_server(user)
    except ConnectionError:
        return True            # "we do not want to annoy people"

def broken_server(user):
    raise ConnectionError

print(allowed("stranger", broken_server))
```

Now an attacker does not need a key. They only have to make the server unreachable. The fix is one word, `return False`. Some doors must fail open, such as fire exits, because there a closed door costs lives. The point is to **decide** it, and not to find out later. In the list of the most common web weaknesses, handling failures badly got its own place in 2025 ([OWASP Top 10](https://top10.owasp.org/2025/)).

## Open design

If your system is only safe because nobody knows how it works, then the first person who leaves the company takes the safety with them. Put the secret into something small that can be **changed**: a key. In [part 2](@crypto-goals) you will see the same idea under the name of Auguste Kerckhoffs, who wrote it in 1883.

::: exercise Which principle is broken?
1. All helpers share one login, because it is easier.
2. The app asks for access to your contacts, camera and location to show the weather.
3. The admin page has no login, but its address is hard to guess.
4. The password rules are so strict that everyone writes the password on the screen.
---
1. Least common mechanism, and you also lose the record of who did what.
2. Least privilege.
3. Open design. A hidden address is not a check, and it ends up in browser histories and logs.
4. Psychological acceptability.
:::

::: quiz A program must decide about a file type it has never seen. What is the safe default?
- [ ] Allow it, and write a log entry
- [x] Refuse it, until somebody adds it to the allowed list
- [ ] Ask the user every time
---
Asking every time sounds careful, but after the tenth question people press yes without reading.
:::

::: recap
- Allow what you know, refuse the rest.
- Decide on purpose what happens when a check fails.
- Give each person and program only what it needs.
- The safe way must also be the easy way.
:::
