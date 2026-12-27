---
title: From weeks to seconds
lead: How long do you have between a new hole and the first attack? Between the first foothold and the full break-in? The honest answers have become uncomfortable.
---
## Three clocks

::: case Numbers from break-ins that were investigated in 2025
The company Mandiant (Google) publishes each year what it found in its investigations. ([M-Trends 2026](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026)) [[documented]] for its own cases:

- **From a hole to its use:** on average **minus 7 days**. Many holes were used before the repair existed.
- **From the first access to the next group:** in 2022, more than **8 hours** in the middle. In 2025, **22 seconds**.
- **From the break-in to its discovery**, the **dwell time**: 14 days in the middle, up from 11.
:::

::: predict 22 seconds. How can a stolen access change hands that quickly?
---
Nobody sells it in 22 seconds. The first group works **for** the second from the start, or the first program directly loads the second one. The step from "annoying small program on a computer" to "professional attackers inside" is no longer a pause in which you can react.
:::

So a small alarm is no longer small. "Only a bit of adware" on one computer in the office is a reason to look **today**.

## How do they get in?

For the same cases: 32 percent through a **hole in a program**, 11 percent by **telephone**, 10 percent through an **earlier break-in**. And only 6 percent by mail. ([Same source](https://cloud.google.com/blog/topics/threat-intelligence/m-trends-2026))

Another large collection, by Verizon, saw it as well in 2026: for the first time in its 19 years, holes were in front of stolen passwords, with 31 percent. ([Verizon](https://www.verizon.com/about/news/breach-industry-wide-dbir-finds)) Two collections, two methods, the same direction. That is worth more than either number alone.

## A race you can simulate

You have 200 servers and repair a few each day. Attackers need some days until they have a working attack, and then try all servers in the world.

```python run type
import random
random.seed(5)

def lost(repair_days, attack_starts, servers=200, chance_per_day=0.25, rounds=300):
    total = 0
    for _ in range(rounds):
        for _ in range(servers):
            repaired = random.uniform(0, repair_days)
            exposed = max(0, repaired - attack_starts)
            total += random.random() < 1 - (1 - chance_per_day) ** exposed
    return total / rounds

for days in [60, 14, 3, 1]:
    print(f"repaired within {days:>2} days:  attack after 30 days -> {lost(days, 30):>5.1f} lost,"
          f"   after 5 days -> {lost(days, 5):>5.1f},   at once -> {lost(days, 0):>5.1f}")
```

(The numbers are invented. The shape is what matters.)

Twenty years ago, "within two weeks" was very good. In the last column, it loses most of the servers. But look at the last row: when the attack is there **at once**, even one day is too slow for some.

## If you cannot win the race, leave it

Four answers, sorted by how strong they are:

1. **Nothing to attack.** The administration page is not on the internet at all. ([Firewalls](@packets)) No race takes place.
2. **Repair by itself.** Browsers and phones update without asking. Do the same for everything that allows it.
3. **Outside first.** What the internet can reach is repaired within a day or gets a temporary block. The rest follows in the normal rhythm. Orders by the American CISA have used this kind of thinking since June 2026: danger decides, not a fixed number of weeks. ([Vulnerabilities](@patching))
4. **Assume it failed.** [Walls inside](@network-attacks), and an alarm.

::: exercise Your outside
List everything of yours that the internet can reach. For a company: website, mail, remote access, cameras, the router's own page. For each one: who updates it, and would you notice?
---
Usually one thing appears that nobody updates: the camera, the old test page, the router. Take it off the internet, or give it an owner. This one list is worth more than ten reports about new attacks.
:::

::: quiz What does "mean time to exploit is minus 7 days" mean for a defender?
- [ ] Updates are useless
- [x] Updates remain necessary, but for some holes you need protection that works before the repair exists
- [ ] Attackers can travel in time
---
Most attacks still use old, known holes. But things that are open to the internet need a second wall.
:::

::: recap
- Holes are used before or right after they become known.
- A small foothold becomes a big one in seconds.
- Take things off the internet. That beats every race.
- Repair outside first, and automatically.
:::
