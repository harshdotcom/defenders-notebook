---
title: Planning when you cannot know the future
lead: Nobody can say what will happen in three years. You can still plan well. The trick is to look for steps that are right in every future.
---
## Two kinds of steps

```sketch w=600 h=220 alt="One path leads to a fork with three futures. The steps before the fork help in all three. A signpost shows when to decide."
line(20,110,250,110,{c:'ok',sw:5}); dot(70,110,'ok',14); dot(130,110,'ok',14); dot(190,110,'ok',14); text(20,80,'right in every future: do now',{size:18,c:'ok'}); dot(250,110,'own',16); text(196,150,'wait for a sign',{size:18,c:'own'}); arrow([262,104],[430,40]); arrow([262,110],[430,110]); arrow([262,116],[430,180]); text(440,46,'future A',{size:19}); text(440,116,'future B',{size:19}); text(440,186,'future C',{size:19})
```

- **Always-right steps** (planners say "no-regret moves"): backups that were tested, a list of what you have, fewer rights, passkeys. They help against today's thieves and against tomorrow's.
- **Steps that wait for a sign:** a large rebuild, an expensive product, a new team. Here you write down **now** what sign you are waiting for, and what you will do then.

The mistake most plans make is to talk about the second kind for months and to forget the first kind.

## Which step first?

You cannot do everything at once. So estimate: how much danger does a step remove, and what does it cost?

```python run type
steps = [  # name, yearly damage it removes (guess), days of work, right in every future?
    ("tested backup, disconnected", 9_000, 2, True),
    ("passkeys for the main accounts", 7_000, 1, True),
    ("list of all devices and services", 3_000, 1, True),
    ("close the old remote access", 5_000, 0.5, True),
    ("AI system that watches everything", 4_000, 40, False),
    ("separate network for the cameras", 1_500, 1, True),
]
done, left = 0, 5.0
for name, helps, days, always in sorted(steps, key=lambda s: -s[1] / s[2]):
    take = days <= left
    if take: left -= days; done += helps
    print(f"{'DO NOW ' if take else 'later  '} {helps / days:>8,.0f} per day   {name}")
print(f"five days of work remove about {done:,} of yearly damage; {left} days left")
```

The numbers are guesses. That is fine, as long as the **order** is stable. Change a guess by half and look: does the order change? If not, stop calculating and start.

::: predict Halve the 9,000 for the backup. Does it drop out of the plan?
---
4,500 for 2 days is 2,250 per day. It falls behind "list of devices" but stays within the five days. The decision is **robust**. That is worth more than an exact number.
:::

## A good plan fits on one page

1. **What do I want to protect?** Three things, not thirty. ([Assets](@assets-threats))
2. **From whom, realistically?** ([Threat model](@threat-model))
3. **What do I do in the next 30 days?** With a name and a date.
4. **What do I do this year?**
5. **Which signs am I watching, and what do I do when I see them?**
6. **When do I look at this page again?**

::: trap The plan with 80 points
A plan with 80 measures and no order is a wish list. It makes people tired, and it gives the feeling of having done something. Better five steps that are **finished** than eighty that are "in progress".
:::

::: hand Your first five
Write five steps for yourself. Next to each: does it help in every future? What does it cost in hours? Then number them.
---
If "write a list of my accounts" and "make a backup and restore one file" are not among them, look once more. For almost everybody, they belong in the first five.
:::

::: quiz Which step is always right, whatever happens in three years?
- [ ] Buy the newest AI protection
- [x] Restore a backup as a test
- [ ] Wait until there are clear standards
---
It helps against ransomware, broken disks, fire, bad updates and your own clumsiness.
:::

::: recap
- Separate: right in every future, and waiting for a sign.
- Order by effect per effort, and check whether the order is stable.
- One page, names, dates, and a day to look again.
:::
