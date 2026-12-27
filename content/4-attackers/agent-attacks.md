---
title: Autumn 2026, attack by agent
lead: In the last months of 2026, free tools appeared that let AI agents test whole networks. What is known about them, and what works against them? This lesson describes the state of 27 December 2026.
---
> This is the youngest lesson of the course. Some of these numbers will be corrected. The dates and sources are there so that you can check.

## What happened

::: case Almost 300 organisations, one operator
In December 2026, CrowdStrike described a campaign with a free tool called ARTEX. In the data they found: about **290 organisations** in nearly 60 countries, more than **9,000** agent sessions, and only about **200** short messages by a person, most likely a single one. The cost of the models was estimated at **1,400 to 2,800 dollars**. Finding a weakness took between 11 minutes and two and a half hours. ([CrowdStrike](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/), 10 December 2026) [[reported]]
:::

- **CISA** warned on 30 November about these tools: no new tactics, but greater speed and scale. ([Warning](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks))
- **Unit 42** counted 38 such platforms, and more than twice as many detectable servers with them in December as in October. ([21 December](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/)) [[reported]]
- **Microsoft** read the conversations on hundreds of the attackers' own badly protected servers. In one case, a leading agent directed 14 others, for an estimated 30 dollars in five days. ([23 December](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/)) [[reported]]

"Tested" does not mean "broken into". Most reports do not say how many attempts succeeded.

## Their weaknesses

The same conversations show how agents fail:

- They **invent** successes and then build on them.
- They misunderstand instructions, and they go on when a person would stop.
- They are **loud**. They try everything, quickly. One login attempt locked 129 of 135 accounts, which nobody can overlook.
- They believe what they read. An [error message](@logging-detection) guides them, and so does a false one.

::: predict What follows for the defender from "loud", "quick" and "believes everything"?
---
Loud: a limit and an alarm on bursts find them early. Quick: the answer must also be quick, and partly without people. Believes everything: a [honeytoken](@quiet-access) is nearly irresistible for an agent.
:::

## See it in the log

```python run type
import random, statistics
random.seed(9)

def person():
    t, out = 0.0, []
    for _ in range(40):
        t += random.lognormvariate(1.8, 1.1); out.append((t, random.choice(["/menu", "/order", "/help"])))
    return out

def agent():
    t, out = 0.0, []
    for n in range(40):
        t += random.uniform(0.15, 0.6); out.append((t, random.choice(["/menu", "/admin", "/.env", "/api/v1/users", f"/backup{n}.zip"])))
    return out

def signs(events):
    gaps = [b[0] - a[0] for a, b in zip(events, events[1:])]
    paths = {p for _, p in events}
    return statistics.median(gaps), len(paths), "/.env" in paths or "/admin" in paths

for name, events in [("person", person()), ("agent", agent())]:
    gap, different, trap = signs(events)
    points = (gap < 1) * 2 + (different > 10) * 2 + trap * 5
    print(f"{name:<7} pause {gap:5.2f} s   {different:>2} different pages   touched a trap: {str(trap):<5} -> {points} points")
```

An agent can also pretend to be slow. Then it loses the thing that makes it dangerous. That is already a success.

## What the agencies recommend

CISA's list from 30 November, in plain words:

| Do this | Lesson |
|---|---|
| Take things off the internet | [Firewalls](@packets) |
| Repair quickly, outside first | [Speed](@speed) |
| Logins that cannot be passed on | [Passkeys](@second-factor) |
| Few rights | [Access](@access-control) |
| Walls inside | [Zero trust](@network-attacks) |
| Collect logs in one protected place, watch for bursts | [Logs](@logging-detection) |
| Limit ways out | [Firewalls](@packets) |
| Agree beforehand which quick countermeasures are allowed | [Incidents](@incident-response) |

Do you see something new? The last one is the most interesting. If the attack takes 20 minutes and the meeting takes two hours, the decision must be made **before** the attack.

::: hand Decide now
Complete the sentence for your company or family: "If ___ happens, then ___ may do ___ **without asking anybody**, and tells ___ afterwards."
---
For example: "If one source tries more than 50 accounts within 10 minutes, the system may block it for an hour by itself, and tells Ravi afterwards." And: "If the till behaves strangely, every helper may pull the network cable. Nobody will be blamed, even if it was a false alarm."
:::

Two further details from the reports: attackers looked for **test pages and forgotten copies** more than for the main page. And one false installation file was offered to those who wanted to try the attack tool themselves. It attacked **them**. ([The Hacker News](https://thehackernews.com/2026/11/backdoored-docker-image-for-artex-ai.html))

::: exercise Look for your forgotten copy
Is there an old test version, a former website, a trial server of yours on the internet? How would you find out?
---
Look into the list of your domain names, at the bill of your hosting company, and into the public logs of certificates ([certificates](@certificates)): every name for which a certificate was ever issued is listed there. Attackers read this list too. Switch off what nobody needs, and protect the rest like the main page.
:::

::: quiz Which measure loses the least value when the attacker is an agent?
- [ ] An unusual port for the administration page
- [x] The administration page cannot be reached from the internet
- [ ] A complicated error message
---
Agents have endless patience for hiding places. They have no answer to a door that does not exist.
:::

::: recap
- Agents test hundreds of targets for little money.
- They are loud, make mistakes and believe much.
- The defences are known. They have to be quicker and complete.
- Decide beforehand what may happen without asking.
:::
